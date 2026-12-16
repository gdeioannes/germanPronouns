// The learner's progress: per-quiz stats and the completion sets behind the
// deck's done ticks. One module-level rune store, loaded once at startup.
//
// Reads and writes the same keys the Flutter build used (see domain/keys.ts),
// so a learner's existing scores, streaks and unlocked levels carry over.

import { quizStatsKeys, SettingsKeys } from '$lib/domain/keys';
import {
	betterMedal,
	emptyLadder,
	ladderMedal,
	legacyStreakDone,
	medalCrossed,
	medalForStreak,
	parseLadder,
	parseMedal,
	recordLadderPass,
	runPassed,
	type LadderRecord,
	STREAK_LAP_SIZE,
	type QuizMark,
	type RibbonTier
} from '$lib/domain/progress';
import {
	dueComebacks,
	parseQuestionHistory,
	withVerdict,
	type QuestionHistory,
	type Verdict
} from '$lib/domain/questionHistory';
import { applyCalmEffects } from '$lib/motion/fx.svelte';
import { setAutoSpeak, setMuted } from '$lib/services/mute';
import { setSoundEffects } from '$lib/services/sounds';
import { setVoiceOfflineOnly, tts } from '$lib/services/speech';
import { storage } from '$lib/services/storage';
import { progressCourse } from '$lib/domain/learning';
import type { QuizType } from '$lib/content/types';

/**
 * How long a revealed answer stays on screen before the next question.
 * Values match the Dart `AnswerRevealMode` enum, and are persisted under the
 * same key, so the setting carries over.
 */
export type AnswerRevealMode = 'quick' | 'normal' | 'slow' | 'manual';

/** The pause, in ms, for each mode — the Dart durations verbatim. */
/**
 * The shortest time an answered question stays on screen, even when Enter
 * asks to skip ahead — long enough for the verdict to register.
 */
export const MIN_SHOW = 450;

export const REVEAL_PAUSE: Record<Exclude<AnswerRevealMode, 'manual'>, number> = {
	quick: 500,
	normal: 1500,
	slow: 3000
};

/**
 * The pause before moving on by itself, or null in 'manual' mode — web-only,
 * for anyone who needs as long as it takes (a screen reader finishing the
 * verdict, a slow reader): the answer stays until Next or Enter.
 */
export function revealPause(mode: AnswerRevealMode): number | null {
	return mode === 'manual' ? null : REVEAL_PAUSE[mode];
}

/** What a checked answer turned out to be, for how long its reveal stays. */
export type RevealOutcome = 'right' | 'spelling' | 'wrong';

/** The two "wait for Next" switches that sit beside the speed. */
export interface RevealHolds {
	waitAfterMiss: boolean;
	waitAfterSpelling: boolean;
}

/**
 * The pause before moving on by itself, or null to wait for Next or Enter:
 * always in 'manual'; after a miss unless the learner turned that off (on by
 * default — the point is to read why); after a right answer with a spelling
 * note only when they asked for it.
 */
export function revealPauseFor(
	mode: AnswerRevealMode,
	outcome: RevealOutcome,
	holds: RevealHolds
): number | null {
	if (outcome === 'wrong' && holds.waitAfterMiss) return null;
	if (outcome === 'spelling' && holds.waitAfterSpelling) return null;
	return revealPause(mode);
}

/** How many answers the per-quiz history keeps; enough to rank weak spots. */
const ANSWER_HISTORY_LIMIT = 200;
/** How many of the latest answers say how the learner is doing *now*. */
const RECENT_WINDOW = 20;
/** How many finished runs the per-quiz run log keeps. */
const RUN_LOG_LIMIT = 50;

export interface QuizStats {
	score: number;
	/** Right answers in a row, carried across runs and visits; a miss zeroes it. */
	streak: number;
	bestStreakLap: number;
	bestStreakAbsolute: number;
}

/** What one answer did to the stats, and the medal it crossed into, if any. */
export interface AnswerResult extends QuizStats {
	earned: RibbonTier | null;
}

/** One finished run of a drill, as the run log records it. */
export interface RunRecord {
	at: number;
	right: number;
	total: number;
	bestStreak: number;
	/** Every mistake fixed afterwards in a fix round that earns the tick (domain/fixRound). */
	fixed?: boolean;
}

const EMPTY_STATS: QuizStats = {
	score: 0,
	streak: 0,
	bestStreakLap: 0,
	bestStreakAbsolute: 0
};

/**
 * Which completion set a quiz kind records into. The drills (fill-in,
 * flashcards) have none of their own: a finished run writes the quest set,
 * which is what this returning null means.
 */
function completionKeyFor(type: QuizType): string | null {
	switch (type) {
		case 'reading':
			return SettingsKeys.completedReadingQuizzes;
		case 'listening':
			return SettingsKeys.completedListeningQuizzes;
		case 'dictation':
			return SettingsKeys.completedDictationQuizzes;
		case 'speaking':
		case 'speakRepeat':
			return SettingsKeys.completedSpeakQuizzes;
		case 'writing':
			return SettingsKeys.completedWritingQuizzes;
		case 'fillBlank':
		case 'vocabulary':
		case 'suchbild':
			// Run-driven: finishing a run marks the quest set, nothing else.
			return null;
	}
}

/**
 * The kinds played in runs of ten and scored by streak — so their mark is
 * the streak's medal, not a bronze for turning up. Dictation keeps a
 * completion set of its own (the Flutter build wrote one) but is otherwise
 * a drill like the fill-in.
 */
function isDrill(type: QuizType): boolean {
	return type === 'fillBlank' || type === 'vocabulary' || type === 'suchbild' || type === 'dictation';
}

class ProgressStore {
	/** Per-quiz stats, keyed by storageKeyPrefix. */
	private stats = $state<Record<string, QuizStats>>({});
	/** Completion sets, keyed by the settings key that holds them. */
	private completed = $state<Record<string, string[]>>({});
	/** Each drill's finished runs, loaded with its stats so the mark reads synchronously. */
	private runs = $state<Record<string, RunRecord[]>>({});
	/** The medal ladders, for the drills that climb one; absent until first played that way. */
	private ladders = $state<Record<string, LadderRecord>>({});
	/** The best medal each scored exercise has earned. */
	private scoreMedals = $state<Record<string, RibbonTier>>({});
	/**
	 * The finished quest exercises as a set. isQuestCompleted runs once per
	 * exercise on the course page, and searching the list each time made that
	 * page quadratic in the number of exercises.
	 */
	private questDone = $derived(new Set(this.completed[SettingsKeys.completedQuestQuizzes] ?? []));

	/**
	 * On by default: a missing umlaut or full stop is a keyboard problem, not a
	 * German one, and marking it wrong teaches nothing. Only an explicit "false"
	 * in storage turns it off, so a learner who opted out keeps their choice.
	 */
	relaxedCorrection = $state(true);
	showFirstLetterHint = $state(false);
	/**
	 * Word help: recognised nouns coloured by gender and tappable for their
	 * article and meaning. The Dart build defaulted this off and hid it in
	 * settings; on is the point of the feature, so only an explicit "false"
	 * turns it off — and it keeps the Dart key, so a learner who switched it on
	 * there still has it on.
	 */
	wordHelp = $state(true);
	/** Skip the cloud neural voice and use the on-device one only. */
	voiceOfflineOnly = $state(false);
	/** Calm effects: no confetti, praise, glows, shakes or flicker. */
	calmEffects = $state(false);
	/** Chimes on right, wrong, streak milestones and a finished quiz. */
	soundEffects = $state(true);
	/** Mute the app: no sound effects and no read-aloud voice. */
	muted = $state(false);
	/** Surprises in the deck: stories, Ja oder Nein? and Wortblöcke. */
	surprises = $state(true);
	/** Translations stay visible from B1 too, instead of waiting behind a tap. */
	alwaysEnglish = $state(false);
	/**
	 * Listening exercises (dictation, listen-and-answer) offer a "Show the
	 * text" button, for a learner who can't hear the audio. Off by default:
	 * for everyone else the hidden text is the exercise.
	 */
	showTranscripts = $state(false);
	/**
	 * The voice says questions and answers by itself. On by default; a
	 * screen-reader user turns it off so two voices don't talk at once.
	 */
	autoSpeak = $state(true);
	/** How long the answer stays revealed before the next question. */
	answerRevealMode = $state<AnswerRevealMode>('normal');
	/** A wrong answer stays until Next or Enter. On by default. */
	waitAfterMiss = $state(true);
	/** A right answer with a spelling note stays until Next or Enter. Off by default. */
	waitAfterSpelling = $state(false);
	loaded = $state(false);

	private pending: Promise<void> | null = null;

	/**
	 * Loads once, for a component that needs the settings on a page that may
	 * not have loaded them (a chat or story opened from a link). Every caller
	 * shares the one read.
	 */
	ensureLoaded(): Promise<void> {
		if (this.loaded) return Promise.resolve();
		this.pending ??= this.load().finally(() => (this.pending = null));
		return this.pending;
	}

	async load(): Promise<void> {
		// A fresh read of storage: any stats cached from before are stale.
		this.stats = {};
		this.runs = {};
		this.ladders = {};
		this.scoreMedals = {};
		const sets = [
			SettingsKeys.completedQuestQuizzes,
			SettingsKeys.completedSpeakQuizzes,
			SettingsKeys.completedReadingQuizzes,
			SettingsKeys.completedListeningQuizzes,
			SettingsKeys.completedDictationQuizzes,
			SettingsKeys.completedWritingQuizzes
		];
		const loaded: Record<string, string[]> = {};
		for (const key of sets) loaded[key] = await this.readList(key);
		this.completed = loaded;
		this.relaxedCorrection = (await storage.get(SettingsKeys.relaxedCorrection)) !== 'false';
		this.showFirstLetterHint =
			(await storage.get(SettingsKeys.showFirstLetterHint)) === 'true';
		this.wordHelp = (await storage.get(SettingsKeys.colorNouns)) !== 'false';
		this.voiceOfflineOnly = (await storage.get(SettingsKeys.voiceOfflineOnly)) === 'true';
		// The TTS chain reads a plain flag rather than this store, so it stays
		// free of framework imports and ports to Capacitor untouched.
		setVoiceOfflineOnly(this.voiceOfflineOnly);
		this.calmEffects = (await storage.get(SettingsKeys.calmEffects)) === 'true';
		applyCalmEffects(this.calmEffects);
		this.soundEffects = (await storage.get(SettingsKeys.soundEffects)) !== 'false';
		setSoundEffects(this.soundEffects);
		this.muted = (await storage.get(SettingsKeys.muted)) === 'true';
		this.surprises = (await storage.get(SettingsKeys.surprises)) !== 'false';
		this.alwaysEnglish = (await storage.get(SettingsKeys.alwaysEnglish)) === 'true';
		setMuted(this.muted);
		this.showTranscripts = (await storage.get(SettingsKeys.showTranscripts)) === 'true';
		this.autoSpeak = (await storage.get(SettingsKeys.autoSpeak)) !== 'false';
		setAutoSpeak(this.autoSpeak);
		const mode = await storage.get(SettingsKeys.answerRevealMode);
		if (mode === 'quick' || mode === 'normal' || mode === 'slow' || mode === 'manual') {
			this.answerRevealMode = mode;
		}
		this.waitAfterMiss = (await storage.get(SettingsKeys.waitAfterMiss)) !== 'false';
		this.waitAfterSpelling = (await storage.get(SettingsKeys.waitAfterSpelling)) === 'true';
		this.loaded = true;
	}

	/**
	 * Whether this browser holds any progress at all — an answer given or an
	 * exercise finished. Reads keys only, so the landing page can ask without
	 * loading the course.
	 */
	async hasAnyProgress(): Promise<boolean> {
		for (const key of await storage.keys()) {
			if (key.endsWith('quiz_answer_history')) return true;
			if (key.endsWith('_completed_quizzes') && (await this.readList(key)).length > 0) return true;
		}
		return false;
	}

	/**
	 * The same question for one course: has the learner answered or finished
	 * anything in it? The home page's "Continue learning" and the course a
	 * returning learner lands in go by this, so one course's progress never
	 * speaks for the other.
	 */
	async hasProgressIn(courseId: string): Promise<boolean> {
		for (const key of await storage.keys()) {
			if (key.endsWith('quiz_answer_history') && progressCourse(key) === courseId) return true;
			if (key.endsWith('_completed_quizzes') && (await this.readList(key)).some((id) => progressCourse(id) === courseId)) return true;
		}
		return false;
	}

	private async readList(key: string): Promise<string[]> {
		const raw = await storage.get(key);
		if (!raw) return [];
		try {
			const parsed = JSON.parse(raw);
			return Array.isArray(parsed) ? parsed.map(String) : [];
		} catch {
			return [];
		}
	}

	private async writeList(key: string, values: string[]): Promise<void> {
		await storage.set(key, JSON.stringify(values));
	}

	// -- stats ---------------------------------------------------------------

	/** Stats for one quiz, loading them from storage the first time they're asked for. */
	async statsFor(prefix: string): Promise<QuizStats> {
		const cached = this.stats[prefix];
		if (cached) return cached;
		await this.loadStats([prefix]);
		return this.stats[prefix];
	}

	/** Everything stored for one quiz's stats, read without touching reactive state. */
	private async readStats(prefix: string) {
		const keys = quizStatsKeys(prefix);
		const read = async (key: string) => Number(await storage.get(key)) || 0;
		const stats: QuizStats = {
			score: await read(keys.score),
			streak: await read(keys.streak),
			bestStreakLap: await read(keys.bestStreakLap),
			bestStreakAbsolute: await read(keys.bestStreakAbsolute)
		};
		return {
			stats,
			runs: await this.readRuns(prefix),
			ladder: parseLadder(await this.readJson(keys.ladder)),
			scored: parseMedal(await storage.get(keys.scoreMedal))
		};
	}

	/**
	 * Loads the stats of every prefix not loaded yet, then publishes them in
	 * one assignment per field. Each field is a reactive proxy: spreading it
	 * once per quiz (403 of them on the course page) read every entry through
	 * the proxy each time, which made the page's first load quadratic.
	 */
	private async loadStats(prefixes: string[]): Promise<void> {
		const missing = [...new Set(prefixes)].filter((prefix) => !this.stats[prefix]);
		if (!missing.length) return;
		const stats: Record<string, QuizStats> = {};
		const runs: Record<string, RunRecord[]> = {};
		const ladders: Record<string, LadderRecord> = {};
		const medals: Record<string, RibbonTier> = {};
		for (const prefix of missing) {
			const read = await this.readStats(prefix);
			stats[prefix] = read.stats;
			runs[prefix] = read.runs;
			if (read.ladder) ladders[prefix] = read.ladder;
			if (read.scored) medals[prefix] = read.scored;
		}
		// Another caller may have loaded some of these meanwhile; theirs stay.
		this.stats = { ...stats, ...this.stats };
		this.runs = { ...runs, ...this.runs };
		if (Object.keys(ladders).length) this.ladders = { ...ladders, ...this.ladders };
		if (Object.keys(medals).length) this.scoreMedals = { ...medals, ...this.scoreMedals };
	}

	/**
	 * A scored attempt earned `tier`. Kept when it beats the best so far;
	 * returns whether it did, so a new best can be a medal moment.
	 */
	async recordScoreMedal(prefix: string, tier: RibbonTier): Promise<boolean> {
		await this.statsFor(prefix);
		const before = this.scoreMedals[prefix] ?? null;
		if (betterMedal(before, tier) === before) return false;
		this.scoreMedals = { ...this.scoreMedals, [prefix]: tier };
		await storage.set(quizStatsKeys(prefix).scoreMedal, tier);
		return true;
	}

	/**
	 * A drill's medal ladder. One never climbed starts empty, carrying the
	 * medal the old streak rule had already given, so nobody loses one.
	 */
	ladderFor(prefix: string): LadderRecord {
		return (
			this.ladders[prefix] ?? emptyLadder(medalForStreak(this.peekStats(prefix).bestStreakAbsolute))
		);
	}

	/**
	 * Opens a drill's medal ladder, saving it the first time. The medal the
	 * old streak rule had given is frozen into it now: that streak keeps
	 * counting for the praise, and left live it would hand out medals the
	 * learner never passed a run for.
	 */
	async openLadder(prefix: string): Promise<LadderRecord> {
		await this.statsFor(prefix);
		const existing = this.ladders[prefix];
		if (existing) return existing;
		const record = this.ladderFor(prefix);
		this.ladders = { ...this.ladders, [prefix]: record };
		await storage.set(quizStatsKeys(prefix).ladder, JSON.stringify(record));
		return record;
	}

	/** A run passed on one ladder step; reports the medal it first earned. */
	async recordLadderPass(
		prefix: string,
		step: number
	): Promise<{ record: LadderRecord; earned: RibbonTier | null }> {
		await this.statsFor(prefix);
		const result = recordLadderPass(this.ladderFor(prefix), step);
		this.ladders = { ...this.ladders, [prefix]: result.record };
		await storage.set(quizStatsKeys(prefix).ladder, JSON.stringify(result.record));
		return result;
	}

	/** Synchronous peek — returns zeros until `statsFor` has run for this prefix. */
	peekStats(prefix: string): QuizStats {
		return this.stats[prefix] ?? EMPTY_STATS;
	}

	async saveStats(prefix: string, next: QuizStats): Promise<void> {
		this.stats = { ...this.stats, [prefix]: next };
		const keys = quizStatsKeys(prefix);
		await storage.set(keys.score, String(next.score));
		await storage.set(keys.streak, String(next.streak));
		await storage.set(keys.bestStreakLap, String(next.bestStreakLap));
		await storage.set(keys.bestStreakAbsolute, String(next.bestStreakAbsolute));
	}

	/**
	 * One quiz's answer history: how much was answered, how much of it was
	 * wrong, and which categories the mistakes landed on. Only the worksheet's
	 * weak-spot mode reads this, so it goes straight to storage rather than
	 * into the rune state — and it reads the Flutter keys, so history earned
	 * in the old build still ranks the sheet.
	 */
	async historyFor(prefix: string): Promise<{
		answered: number;
		mistakeRate: number;
		/** Mistake share over the last RECENT_WINDOW answers only. */
		recentMistakeRate: number;
		/** Epoch ms of the last answer or finish; null when never played or before timestamps existed. */
		lastPlayedAt: number | null;
		mistakesByCategory: Record<string, number>;
		/** Finished runs of a drill (zero for the other kinds). */
		runs: number;
	}> {
		const keys = quizStatsKeys(prefix);
		const history = await this.readJson(keys.answerHistory);
		const entries = Array.isArray(history) ? history : [];
		const isCorrect = (entry: unknown) => (entry as { correct?: unknown })?.correct === true;
		const correct = entries.filter(isCorrect).length;
		const recent = entries.slice(-RECENT_WINDOW);
		const recentCorrect = recent.filter(isCorrect).length;
		// Entries written before timestamps existed have no `at`; the play-through
		// kinds write only the lastPlayed key. Take whichever is latest.
		let lastPlayedAt = Number(await storage.get(keys.lastPlayed)) || null;
		for (const entry of entries) {
			const at = Number((entry as { at?: unknown })?.at);
			if (at && (!lastPlayedAt || at > lastPlayedAt)) lastPlayedAt = at;
		}
		const mistakes = await this.readJson(keys.mistakesByCase);
		const mistakesByCategory: Record<string, number> = {};
		if (mistakes && typeof mistakes === 'object' && !Array.isArray(mistakes)) {
			for (const [label, count] of Object.entries(mistakes)) {
				mistakesByCategory[label] = Number(count) || 0;
			}
		}
		return {
			answered: entries.length,
			mistakeRate: entries.length === 0 ? 0 : 1 - correct / entries.length,
			recentMistakeRate: recent.length === 0 ? 0 : 1 - recentCorrect / recent.length,
			lastPlayedAt,
			mistakesByCategory,
			runs: (await this.runsFor(prefix)).length
		};
	}

	/** The finished runs of one drill, oldest first. */
	async runsFor(prefix: string): Promise<RunRecord[]> {
		return this.runs[prefix] ?? (await this.readRuns(prefix));
	}

	private async readRuns(prefix: string): Promise<RunRecord[]> {
		const raw = await this.readJson(quizStatsKeys(prefix).runLog);
		if (!Array.isArray(raw)) return [];
		return raw.flatMap((entry) => {
			const r = entry as Partial<RunRecord> | null;
			return r && typeof r.at === 'number' && typeof r.right === 'number' && typeof r.total === 'number'
				? [
						{
							at: r.at,
							right: r.right,
							total: r.total,
							bestStreak: Number(r.bestStreak) || 0,
							// A run fixed afterwards keeps its tick across reloads.
							...(r.fixed === true ? { fixed: true } : {})
						}
					]
				: [];
		});
	}

	/**
	 * Logs a finished run — how many of its answers were right and the best
	 * streak inside it — so the deck can tell a drill that needs more
	 * repetitions from one that is held. Capped like the answer history.
	 */
	async recordRun(prefix: string, run: Omit<RunRecord, 'at'>): Promise<void> {
		const runs = [...(await this.runsFor(prefix)), { ...run, at: Date.now() }].slice(-RUN_LOG_LIMIT);
		this.runs = { ...this.runs, [prefix]: runs };
		await storage.set(quizStatsKeys(prefix).runLog, JSON.stringify(runs));
	}

	/**
	 * Whether the last finished run passed. True with no run on record: an
	 * exercise finished under the old rules, or a kind without runs, is not
	 * sent back for a retry.
	 */
	lastRunPassed(prefix: string): boolean {
		const runs = this.runs[prefix] ?? [];
		const last = runs[runs.length - 1];
		return !last || last.fixed === true || runPassed(last.right, last.total);
	}

	/**
	 * The last run's mistakes were all fixed in a fix round that earns the
	 * tick: the run counts as passed from now on. Its medals are untouched.
	 */
	async markRunFixed(prefix: string): Promise<void> {
		const runs = [...(await this.runsFor(prefix))];
		const last = runs[runs.length - 1];
		if (!last || last.fixed) return;
		runs[runs.length - 1] = { ...last, fixed: true };
		this.runs = { ...this.runs, [prefix]: runs };
		await storage.set(quizStatsKeys(prefix).runLog, JSON.stringify(runs));
	}

	private async readJson(key: string): Promise<unknown> {
		const raw = await storage.get(key);
		if (!raw) return null;
		try {
			return JSON.parse(raw);
		} catch {
			return null;
		}
	}

	/**
	 * Appends to the answer history and, for a wrong answer, to the per-category
	 * mistake counts. The history is capped: it exists to rank weak spots, not
	 * to be a full log, and an uncapped list in localStorage grows forever.
	 */
	private async recordHistory(
		prefix: string,
		correct: boolean,
		categoryLabel?: string
	): Promise<void> {
		const keys = quizStatsKeys(prefix);
		const previous = await this.readJson(keys.answerHistory);
		const entries = Array.isArray(previous) ? previous : [];
		entries.push({ correct, at: Date.now() });
		await storage.set(
			keys.answerHistory,
			JSON.stringify(entries.slice(-ANSWER_HISTORY_LIMIT))
		);

		if (correct || !categoryLabel) return;
		const stored = await this.readJson(keys.mistakesByCase);
		const mistakes: Record<string, number> =
			stored && typeof stored === 'object' && !Array.isArray(stored)
				? (stored as Record<string, number>)
				: {};
		mistakes[categoryLabel] = (Number(mistakes[categoryLabel]) || 0) + 1;
		await storage.set(keys.mistakesByCase, JSON.stringify(mistakes));
	}

	/**
	 * The last few verdicts on one question of a quiz, oldest first — empty
	 * when the learner has never answered it. Backs the dots on the card.
	 */
	async verdictsFor(prefix: string, questionKey: string): Promise<Verdict[]> {
		const history = await this.questionHistory(prefix);
		return history[questionKey] ?? [];
	}

	/**
	 * Questions of a quiz (`valid` = the keys it has now) last answered wrong,
	 * long enough ago to come back at the start of a run (domain/questionHistory:
	 * dueComebacks).
	 */
	async comebacksFor(prefix: string, valid: ReadonlySet<string>): Promise<string[]> {
		return dueComebacks(await this.questionHistory(prefix), valid);
	}

	/** Every question of a quiz with its last verdicts, for the practice rounds. */
	historyOf(prefix: string): Promise<QuestionHistory> {
		return this.questionHistory(prefix);
	}

	/**
	 * One question answered outside its exercise (a practice round): filed
	 * under the question, so a mistake put right there is put right in the
	 * exercise too. The exercise's streak, medal, run and answer count stay as
	 * they were: none of them were played.
	 */
	recordQuestion(prefix: string, questionKey: string, correct: boolean): Promise<void> {
		return this.recordVerdict(prefix, questionKey, correct);
	}

	private async questionHistory(prefix: string): Promise<QuestionHistory> {
		return parseQuestionHistory(await this.readJson(quizStatsKeys(prefix).questionHistory));
	}

	private async recordVerdict(prefix: string, questionKey: string, correct: boolean): Promise<void> {
		const history = await this.questionHistory(prefix);
		await storage.set(
			quizStatsKeys(prefix).questionHistory,
			JSON.stringify(withVerdict(history, questionKey, correct))
		);
	}

	/**
	 * Logs a checked passage — a big text's gaps, a reading's questions — into
	 * the answer history, so its misses rank weak spots and review like a
	 * drill's. The streak is left alone: a passage earns its medal by score.
	 */
	async recordPassage(
		prefix: string,
		outcomes: readonly { correct: boolean; categoryLabel?: string }[]
	): Promise<void> {
		for (const { correct, categoryLabel } of outcomes) {
			await this.recordHistory(prefix, correct, categoryLabel);
		}
	}

	/**
	 * Records one answer and returns the updated stats. A right answer grows
	 * the streak; a miss starts it again at zero — it costs nothing else. The
	 * answer that lands the streak exactly on a medal boundary reports the
	 * medal in `earned`, so the quiz can celebrate the crossing. With a
	 * `questionKey` the verdict is also filed under that question, for the
	 * dots that show how the learner has done on it before.
	 */
	async recordAnswer(
		prefix: string,
		correct: boolean,
		categoryLabel?: string,
		questionKey?: string
	): Promise<AnswerResult> {
		await this.recordHistory(prefix, correct, categoryLabel);
		if (questionKey) await this.recordVerdict(prefix, questionKey, correct);
		const current = await this.statsFor(prefix);
		const streak = correct ? current.streak + 1 : 0;
		const next: QuizStats = {
			score: correct ? current.score + 1 : current.score,
			streak,
			bestStreakLap: Math.max(current.bestStreakLap, streak % STREAK_LAP_SIZE),
			bestStreakAbsolute: Math.max(current.bestStreakAbsolute, streak)
		};
		await this.saveStats(prefix, next);
		return { ...next, earned: correct ? medalCrossed(streak) : null };
	}

	/**
	 * Stamps "played now" on a quiz. Answered kinds get it with every answer;
	 * the play-through kinds (reading, speaking) call it on finish, since they
	 * keep no answer history for the deck's spaced review to date from.
	 */
	async markPlayed(prefix: string): Promise<void> {
		await storage.set(quizStatsKeys(prefix).lastPlayed, String(Date.now()));
	}

	// -- completion ----------------------------------------------------------

	isCompleted(type: QuizType, id: string, prefix: string): boolean {
		const key = completionKeyFor(type);
		if (key === null) {
			// A drill has no set of its own: a finished run writes the quest set,
			// and that is the durable record. The streak fallback is for progress
			// earned in the Flutter build, which never wrote that set — it lives in
			// per-quiz stats that load lazily, so a page that hasn't called
			// `hydrateStats` only sees the quest set.
			return this.isQuestCompleted(id) || legacyStreakDone(this.peekStats(prefix).bestStreakAbsolute);
		}
		return (this.completed[key] ?? []).includes(id);
	}

	/**
	 * Loads the stats for many quizzes at once. Any view that reads `peekStats`
	 * for quizzes the learner hasn't just played — the ladder's ribbons, the
	 * progress ring — must await this first, or it renders zeros.
	 */
	async hydrateStats(prefixes: string[]): Promise<void> {
		await this.loadStats(prefixes);
	}

	async markCompleted(type: QuizType, id: string): Promise<void> {
		const key = completionKeyFor(type);
		if (key === null) return;
		const current = this.completed[key] ?? [];
		if (current.includes(id)) return;
		const next = [...current, id];
		this.completed = { ...this.completed, [key]: next };
		await this.writeList(key, next);
	}

	/** How many exercises have been finished so far. */
	get questCount(): number {
		return this.questDone.size;
	}

	isQuestCompleted(key: string): boolean {
		return this.questDone.has(key);
	}

	async markQuestCompleted(key: string): Promise<void> {
		const current = this.completed[SettingsKeys.completedQuestQuizzes] ?? [];
		if (current.includes(key)) return;
		const next = [...current, key];
		this.completed = { ...this.completed, [SettingsKeys.completedQuestQuizzes]: next };
		await this.writeList(SettingsKeys.completedQuestQuizzes, next);
	}

	/**
	 * The ribbon a finished quiz shows, or null when it isn't finished or has
	 * no medal. A drill's tier is its streak's medal, nothing less; a
	 * play-through kind has no streak and shows bronze for the finish.
	 */
	ribbonFor(type: QuizType, id: string, prefix: string): RibbonTier | null {
		if (!this.isCompleted(type, id, prefix)) return null;
		if (isDrill(type)) return this.medalFor(prefix);
		// A scored kind: the best its scores have earned. One finished before
		// scores were kept still has its bronze for the finish.
		const scored = this.scoreMedals[prefix];
		if (scored) return scored;
		// A play-through kind earns its bronze by turning up — unless it recorded
		// how the attempt went and it went badly. Only writing does that today:
		// a text that came back under its pass mark is marked for another go,
		// not given a medal. The kinds that record nothing are unaffected,
		// because `lastRunPassed` is true when there is nothing to judge.
		return this.lastRunPassed(prefix) ? 'bronze' : null;
	}

	/**
	 * The mark a finished quiz carries, or null when it isn't finished: its
	 * medal if the streak has earned one, else a done tick when the last run
	 * passed, else "try again".
	 */
	markFor(type: QuizType, id: string, prefix: string): QuizMark | null {
		if (!this.isCompleted(type, id, prefix)) return null;
		const ribbon = this.ribbonFor(type, id, prefix);
		if (ribbon) return ribbon;
		return this.lastRunPassed(prefix) ? 'done' : 'retry';
	}

	/**
	 * The medal earned so far, finished or not: the ladder's, once the drill
	 * has been climbed that way, else the streak's.
	 */
	medalFor(prefix: string): RibbonTier | null {
		const ladder = this.ladders[prefix];
		const base = ladder
			? ladderMedal(ladder)
			: medalForStreak(this.peekStats(prefix).bestStreakAbsolute);
		return betterMedal(base, this.scoreMedals[prefix] ?? null);
	}

	// -- settings ------------------------------------------------------------

	async setRelaxedCorrection(value: boolean): Promise<void> {
		this.relaxedCorrection = value;
		await storage.set(SettingsKeys.relaxedCorrection, String(value));
	}

	async setWordHelp(value: boolean): Promise<void> {
		this.wordHelp = value;
		await storage.set(SettingsKeys.colorNouns, String(value));
	}

	async setShowFirstLetterHint(value: boolean): Promise<void> {
		this.showFirstLetterHint = value;
		await storage.set(SettingsKeys.showFirstLetterHint, String(value));
	}

	async setVoiceOfflineOnly(value: boolean): Promise<void> {
		this.voiceOfflineOnly = value;
		setVoiceOfflineOnly(value);
		await storage.set(SettingsKeys.voiceOfflineOnly, String(value));
	}

	async setCalmEffects(value: boolean): Promise<void> {
		this.calmEffects = value;
		applyCalmEffects(value);
		await storage.set(SettingsKeys.calmEffects, String(value));
	}

	async setSurprises(value: boolean): Promise<void> {
		this.surprises = value;
		await storage.set(SettingsKeys.surprises, String(value));
	}

	async setAlwaysEnglish(value: boolean): Promise<void> {
		this.alwaysEnglish = value;
		await storage.set(SettingsKeys.alwaysEnglish, String(value));
	}

	async setShowTranscripts(value: boolean): Promise<void> {
		this.showTranscripts = value;
		await storage.set(SettingsKeys.showTranscripts, String(value));
	}

	async setAutoSpeak(value: boolean): Promise<void> {
		this.autoSpeak = value;
		setAutoSpeak(value);
		await storage.set(SettingsKeys.autoSpeak, String(value));
	}

	async setSoundEffects(value: boolean): Promise<void> {
		this.soundEffects = value;
		setSoundEffects(value);
		await storage.set(SettingsKeys.soundEffects, String(value));
	}

	async setMuted(value: boolean): Promise<void> {
		this.muted = value;
		setMuted(value);
		// Cut off a sentence that is already being read.
		if (value) void tts.stop();
		await storage.set(SettingsKeys.muted, String(value));
	}

	async setAnswerRevealMode(value: AnswerRevealMode): Promise<void> {
		this.answerRevealMode = value;
		await storage.set(SettingsKeys.answerRevealMode, value);
	}

	async setWaitAfterMiss(value: boolean): Promise<void> {
		this.waitAfterMiss = value;
		await storage.set(SettingsKeys.waitAfterMiss, String(value));
	}

	async setWaitAfterSpelling(value: boolean): Promise<void> {
		this.waitAfterSpelling = value;
		await storage.set(SettingsKeys.waitAfterSpelling, String(value));
	}

	/** The pause after an answer, or null to wait for Next — speed and switches together. */
	pauseFor(outcome: RevealOutcome): number | null {
		return revealPauseFor(this.answerRevealMode, outcome, this);
	}

	/**
	 * Wipes every trace of progress in ONE course — the "start over" path. The
	 * other course's scores, streaks and medals are not touched.
	 */
	async reset(courseId: string): Promise<void> {
		for (const key of await storage.keys()) {
			if (key.endsWith('_completed_quizzes')) {
				// One list holds both courses' finished exercises: this course's leave it.
				const kept = (await this.readList(key)).filter((id) => progressCourse(id) !== courseId);
				if (kept.length) await this.writeList(key, kept);
				else await storage.remove(key);
			} else if (key.includes('quiz_') && progressCourse(key) === courseId) {
				await storage.remove(key);
			}
		}
		// Nothing reads this any more — levels are never locked — but a learner
		// who used the gated build still has it, and "start over" should leave
		// nothing behind. It matches neither filter above, hence by name.
		// (The gated build had the German course only.)
		if (progressCourse('') === courseId) await storage.remove(SettingsKeys.placementUnlockedQuizzes);
		// What is left is read again, so the other course's ribbons stay lit.
		await this.load();
	}
}

export const progress = new ProgressStore();
