<script lang="ts">
	import BookChip from './BookChip.svelte';
	import { labelGloss } from '$lib/domain/labelGloss';
	import { hidesEnglish, courseOfQuiz } from '$lib/domain/germanFirst';
	import { labelLang, t } from '$lib/i18n/t';
	import type { QuestionRef } from '$lib/domain/forum';
	// The fill-in-the-blank engine — most of the course's exercises. Played
	// in runs of RUN_LENGTH answers: the bar only fills, finishing a run marks
	// the exercise done. The medals come from the ladder above the sentence
	// (domain/fillLadder.ts): pass a run choosing the answer, typing it with
	// its cue, or typing it with no help at all, for bronze, silver and gold.
	//
	// Ported from lib/widgets/quiz_page.dart. The interaction is the Dart one:
	//
	//   * the field sits INSIDE the sentence, where the blank is, set in the
	//     same type — you answer in the gap, not in a box underneath it;
	//   * on submit a right answer simply turns green (a relaxed-mode slip is
	//     swapped for the proper spelling, with a note saying what changed);
	//     a wrong one is typed over in red, one letter at a time — the
	//     correction lands exactly where the eye already is;
	//   * then it advances on its own. There is no "next" button, so a run
	//     keeps its rhythm and the keyboard never has to be left.
	//
	// Questions come from the shuffle bag, so the whole pool is seen once per
	// cycle and the same question never repeats back to back. A missed one
	// comes back round a few questions later, inside the same run.
	//
	// An item with `tiles` is a word-order item: the gap is built by tapping
	// tiles into it (tap a placed one to take it back) instead of typed. The
	// built text goes through the very same check, reveal and stats.
	import Burst from '../Burst.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import SpeakButton from '../SpeakButton.svelte';
	import GermanText from '../GermanText.svelte';
	import { page } from '$app/state';
	import { learning } from '$lib/domain/learning';
	import { BLANK, canonicalGapAnswer, gapCount, matchesGaps } from '$lib/domain/answers';
	import { filledSentence, fillBlankPool, revealedParts } from '$lib/domain/spoken';
	import { answerTileIds, joinTiles, tileBank, type Tile } from '$lib/domain/tiles';
	import EnglishLine from '$lib/components/EnglishLine.svelte';
	import EnglishToggle from '$lib/components/EnglishToggle.svelte';
	import EnglishPanel from '$lib/components/EnglishPanel.svelte';
	import { choicesFor, cueParts, goldSentence, stepPool } from '$lib/domain/fillLadder';
	import { dictionary } from '$lib/state/dictionary.svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import { splitGapAnswer } from '$lib/domain/answers';
	import { LadderRun, type ClimbOffer } from '$lib/state/ladderRun.svelte';
	import MedalLadder from './MedalLadder.svelte';
	import PairWarmup from './PairWarmup.svelte';
	import { warmupPairs } from '$lib/domain/pairWarmup';
	import QuizChoices from './QuizChoices.svelte';
	import { tick, untrack } from 'svelte';
	import { drawFromShuffleBag } from '$lib/domain/shuffleBag';
	import { RUN_LENGTH, runPassed, STREAK_LAP_SIZE } from '$lib/domain/progress';
	import { MIN_SHOW, progress } from '$lib/state/progress.svelte';
	import { clearSpot, loadSpot, saveSpot } from '$lib/state/resume';
	import { announce } from '$lib/a11y.svelte';
	import { freshen, prefersReducedMotion } from '$lib/motion';
	import { react, shakeOn } from '$lib/motion/fx.svelte';
	import RunSummary from './RunSummary.svelte';
	import { FixRound } from '$lib/state/fixRound.svelte';
	import FixStrip from './FixStrip.svelte';
	import RunTracker from './RunTracker.svelte';
	import HistoryDots from './HistoryDots.svelte';
	import { questionKey, type Verdict } from '$lib/domain/questionHistory';
	import type { FillBlankQuiz, QuizSentence } from '$lib/content/types';

	let {
		quiz,
		locale,
		onAnswer,
		onRunFinished,
		onQuestion,
		onTryAgain,
		onClimbOffer,
		onFixed,
		onLearn,
		onFixing
	}: {
		quiz: FillBlankQuiz;
		locale: string;
		onAnswer: (correct: boolean) => void;
		/** A run of RUN_LENGTH answers is over — the exercise counts as done. */
		onRunFinished: (passed: boolean, right: number, total: number) => void;
		/** The sentence on screen, for "Report a problem". */
		onQuestion?: (q: QuestionRef | null) => void;
		/** Starts a fresh run, as the finish bar's "Try again" does. */
		onTryAgain?: () => void;
		/** A finished run's next medal, for the finish bar's "Try for silver". */
		onClimbOffer?: (offer: ClimbOffer | null) => void;
		/** A fix round fixed every mistake of a 6–7 run: the exercise now has its tick. */
		onFixed?: () => void;
		/** Opens the exercise's lesson or notes, for a run with too many mistakes to fix. */
		onLearn?: () => void;
		/** A fix round started (true) or ended (false): the page folds its finish bar meanwhile. */
		onFixing?: (on: boolean) => void;
	} = $props();

	/**
	 * A drill with a matching game (QuizBase.warmup) plays it as its first,
	 * bronze step instead of choosing from four: the words of the exercise,
	 * heard, shuffled and paired. Only on drills whose content is a short list
	 * of one-to-one pairs (words, forms, chunks), never on sentence grammar.
	 */
	const pairs = untrack(() => warmupPairs(quiz));
	const matching = pairs.length > 0;

	/** The ladder, easiest first: the step's index is its medal's. */
	const STEPS = [
		matching
			? { label: t('Match'), hint: learning(quiz.id).ui?.matchHint ?? t('match each German word to its meaning.') }
			: { label: t('Choose'), hint: t('pick the answer from four.') },
		{ label: t('Type'), hint: t('type it, with the word in brackets to help.') },
		{ label: t('No help'), hint: t('type it with no brackets and no hint, on the harder sentences.') }
	];
	const run = new LadderRun(untrack(() => quiz.storageKeyPrefix), STEPS);
	/** The step in play: 0 choose, 1 type, 2 no help. */
	const step = $derived(run.step as 0 | 1 | 2);

	// Built once: the page is keyed by quiz id, so a new quiz mounts a new component.
	const allSentences = untrack(() => fillBlankPool(quiz));
	/** Template-driven (no authored sentences): its category label names the answer. */
	const generated = untrack(() => !quiz.sentences?.length);
	/** What the step draws on: the hard sentences for "no help", else the whole drill. */
	const pool = $derived(stepPool(allSentences, step));
	let bag: QuizSentence[] = [];
	let bagStep = untrack(() => run.step);
	/** Sentences missed this run, replayed before the run moves on. */
	let retry: QuizSentence[] = [];
	/**
	 * Sentences missed on an earlier day, opening this run (domain/
	 * questionHistory: dueComebacks): spaced, so the fix is recalled.
	 */
	let comeback: QuizSentence[] = [];
	/** The comebacks of this visit, for the "From last time" label. */
	const comebacks = new Set<QuizSentence>();
	let sinceRetry = 0;

	/** Where this run saves its place, so leaving mid-run costs nothing. */
	type Spot = LadderRun['saved'];

	// The first question is chosen up front rather than in an effect, so the
	// prerendered page already shows a real sentence instead of an empty card.
	// Raw, not deep state: the shuffle bag compares by identity, and a proxy
	// never equals the pool's own object.
	let current = $state.raw<QuizSentence | undefined>(untrack(() => pool[0]));
	let started = false;

	// The sentence's place in the authored pool, so a report names one line of
	// content rather than its (shuffled) turn in the run.
	$effect(() => {
		const c = current;
		onQuestion?.(
			c ? { number: allSentences.indexOf(c) + 1, total: allSentences.length, text: c.sentence } : null
		);
	});
	/**
	 * What the learner has typed, one entry per gap. Most sentences have one
	 * gap; "je … desto" or "hatte … verlassen" have two, and the key for those
	 * is split on its ellipsis so each gap is checked against its own part.
	 */
	let answers = $state<string[]>(['']);
	/** null while answering; then how it went, which colours the field. */
	let verdict = $state<'right' | 'wrong' | null>(null);
	/** Gaps a relaxed check accepted but spelled differently from the key. */
	let fixes = $state<{ typed: string; proper: string }[]>([]);
	/** Why the miss was a miss — a matched common-mistake note, or the hint. */
	let missWhy = $state<{ text: string; en?: string; german: boolean } | null>(null);
	let whyEnOpen = $state(false);

	const normAnswer = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();

	/**
	 * The reason to show under a wrong answer, best source first:
	 *
	 *   1. the sentence's authored `why` — the rule applied to this very gap
	 *      (assets/content/whys, folded in by tool/apply-whys.mjs);
	 *   2. a common-mistakes note matched against what was actually typed:
	 *      the exact pair, then the classic wrong form, then this answer;
	 *   3. the rule card (help tip) whose text or examples carry the answer —
	 *      for sentences not yet authored;
	 *   4. the hint — the grammar cue that used to vanish exactly when it
	 *      would have helped.
	 */
	function whyForMiss(typed: string[], canonical: string[]): typeof missWhy {
		const german = quiz.help?.german === true;
		if (current?.why) return { text: current.why, en: german ? current.whyEn : undefined, german };

		const entries = quiz.help?.mistakes ?? [];
		const note = (m: { why: string; whyEn?: string }) => ({
			text: m.why,
			en: german ? m.whyEn : undefined,
			german
		});
		for (let i = 0; i < canonical.length; i++) {
			const t = normAnswer(typed[i] ?? '');
			const c = normAnswer(canonical[i] ?? '');
			if (!t || t === c) continue;
			const pair = entries.find((m) => normAnswer(m.wrong) === t && normAnswer(m.right) === c);
			const found =
				pair ??
				entries.find((m) => normAnswer(m.wrong) === t) ??
				entries.find((m) => normAnswer(m.right) === c);
			if (found) return note(found);
		}

		// The rule card that names this answer, e.g. "ihm" in the card on
		// dative endings. Whole-word, so "er" never matches inside "der".
		const answer = normAnswer(canonical[0] ?? '');
		if (answer && !/[ ]/.test(answer)) {
			const word = new RegExp(`(^|[^a-zäöüß])${answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-zäöüß]|$)`, 'i');
			const tip = (quiz.help?.tips ?? []).find(
				(t) =>
					word.test(t.text) ||
					(t.title && word.test(t.title)) ||
					t.examples?.some((e) => word.test(e.de))
			);
			if (tip) return { text: tip.title ? `${tip.title}: ${tip.text}` : tip.text, german };
		}

		const hint = current?.hint;
		return hint ? { text: hint, german: false } : null;
	}
	let streak = $state(0);
	/** The answer card, for the praise to rise from; `missKey` shakes it. */
	let cardEl = $state<HTMLElement>();
	let missKey = $state(0);
	let best = $state(0);
	// The run on the step in play — each step keeps its own: answers given
	// (the bar), how many were right, the longest streak inside it, and the
	// slips to show.
	const results = $derived(run.current.results);
	const answered = $derived(results.length);
	const right = $derived(results.filter((r) => r === 'right').length);
	const bestInRun = $derived(run.current.bestInRun);
	const missed = $derived(run.current.missed);
	let runDone = $state(false);

	// -- the fix round (domain/fixRound) ---------------------------------------
	// After the run, the summary offers a short round of just its mistakes: a
	// new sentence on the same point where the drill has one, else the same
	// sentence. Its answers go into the history like any other, but not into
	// the run, its score or the ladder.
	/** The rule card under a fix question, opened on request. */
	let ruleOpen = $state(false);

	const norm1 = (s: string | undefined) => (s ?? '').toLowerCase().trim();
	/** The same point: same category, same answer, same way of answering. */
	const samePoint = (a: QuizSentence, b: QuizSentence) =>
		a.categoryLabel === b.categoryLabel &&
		norm1(a.acceptedAnswers[0]) === norm1(b.acceptedAnswers[0]) &&
		!!a.tiles?.length === !!b.tiles?.length;

	const fix = new FixRound<QuizSentence>({
		quizId: () => quiz.id,
		prefix: () => quiz.storageKeyPrefix,
		pool: () => allSentences,
		same: samePoint,
		onFixed: () => onFixed?.()
	});
	$effect(() => onFixing?.(fix.active));

	/**
	 * Misses known only as filled-in text: a run resumed after a reload has
	 * its earlier misses that way. Matched back to their sentences exactly.
	 */
	function savedMisses(): QuizSentence[] {
		return missed.flatMap((text) =>
			allSentences.filter((x) => filledSentence(x.sentence, revealedParts(x, strict)) === text).slice(0, 1)
		);
	}

	/**
	 * The summary's slips with their sentence's why, keyed by the filled-in
	 * text the run keeps: what the card said after the miss, again at the end.
	 */
	const missReasons = $derived.by(() => {
		if (!runDone) return {};
		const german = quiz.help?.german === true;
		const out: Record<string, { text: string; en?: string; german: boolean }> = {};
		for (const text of missed) {
			const s = allSentences.find((x) => filledSentence(x.sentence, revealedParts(x, strict)) === text);
			if (s?.why) out[text] = { text: s.why, en: german ? s.whyEn : undefined, german };
		}
		return out;
	});

	function startFix() {
		const first = fix.start();
		if (!first) return;
		pose(first);
		// The card mounts in place of the summary first; then its field takes focus.
		void tick().then(() => {
			if (tiled) bankEls[0]?.focus();
			else if (!choosing) inputEls[0]?.focus();
		});
	}

	async function advanceFix() {
		const nextItem = await fix.advance();
		if (nextItem) pose(nextItem);
	}

	/** The rule card that names this answer: the quiz's own notes, as a hint. */
	function ruleFor(item: QuizSentence | undefined) {
		const answer = norm1(item?.acceptedAnswers[0]);
		if (!answer || /\s/.test(answer)) return null;
		const word = new RegExp(`(^|[^a-zäöüß])${answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-zäöüß]|$)`, 'i');
		return (
			(quiz.help?.tips ?? []).find(
				(tip) => word.test(tip.text) || (tip.title && word.test(tip.title)) || tip.examples?.some((e) => word.test(e.de))
			) ?? null
		);
	}
	const rule = $derived(fix.active ? ruleFor(current) : null);
	let inputEls = $state<HTMLInputElement[]>([]);
	let burst = $state(0);
	let burstSize = $state(12);
	/** Pending reveal/advance timers, cancelled if the component goes away. */
	let timers: ReturnType<typeof setTimeout>[] = [];

	const locked = $derived(verdict !== null);

	/** A word-order item: built from tiles, not typed — except with no help, where it is typed. */
	const tiled = $derived(!!current?.tiles?.length && step < 2);
	/** The choose step on an ordinary item: four answers to pick from. */
	const choosing = $derived(step === 0 && !tiled);
	/** The four choices, in a seeded order. */
	const choices = $derived(current && choosing ? choicesFor(current, allSentences) : []);
	let chosen = $state<string | null>(null);

	/**
	 * The tiles on offer, in their seeded order (stable from prerender to
	 * hydration). The choose step offers only the ones the answer needs.
	 */
	function bankFor(item: QuizSentence | undefined, onStep: number): Tile[] {
		if (!item?.tiles?.length) return [];
		const tiles = tileBank(item);
		if (onStep !== 0) return tiles;
		const needed = answerTileIds(item);
		return tiles.filter((t) => needed.has(t.id));
	}
	let bank = $state.raw<Tile[]>(untrack(() => bankFor(pool[0], run.step)));
	/** Ids of the tiles placed in the gap, in order. */
	let built = $state<number[]>([]);
	let bankEls = $state<HTMLButtonElement[]>([]);
	let checkEl = $state<HTMLButtonElement>();

	const tileText = (id: number) => bank.find((t) => t.id === id)?.text ?? '';

	function setBuilt(ids: number[]) {
		built = ids;
		answers = [joinTiles(ids.map(tileText))];
	}

	/** Places a tile, then hands focus to the next free one (or Check). */
	function place(tile: Tile) {
		if (locked || built.includes(tile.id)) return;
		setBuilt([...built, tile.id]);
		announce(t('Your sentence:'), answers[0], locale);
		const free = bankEls.find((el, i) => el && !built.includes(bank[i].id));
		(free ?? checkEl)?.focus();
	}

	function unplace(id: number) {
		if (locked) return;
		setBuilt(built.filter((b) => b !== id));
		announce(built.length ? t('Your sentence:') : 'Gap empty.', built.length ? answers[0] : '', locale);
	}

	/**
	 * Keys for a tile item, where there is no field to type in: Enter checks
	 * (or moves on), Backspace takes the last tile back, 1–9 place a tile.
	 */
	function onTileKey(event: KeyboardEvent) {
		if (!(tiled || choosing) || event.ctrlKey || event.metaKey || event.altKey) return;
		// After the run, the summary's buttons (Fix your mistakes, Try for
		// silver) take Enter themselves; so does any button that is not a tile.
		if (runDone && !fix.active) return;
		const target = event.target as HTMLElement | null;
		if (target?.closest('input, textarea, select, [contenteditable="true"], dialog, button:not(.tile)')) return;
		if (choosing) {
			// 1–4 pick a choice; Enter moves on once it is answered.
			if (event.key === 'Enter' && locked && !event.repeat) {
				event.preventDefault();
				skip?.();
			} else if (/^[1-4]$/.test(event.key) && !locked) {
				const option = choices[Number(event.key) - 1];
				if (option) {
					event.preventDefault();
					pick(option);
				}
			}
			return;
		}
		if (event.key === 'Enter') {
			// Enter on a tile places it — the button's own click does that.
			if (!locked && target?.closest('.tile')) return;
			event.preventDefault();
			if (locked) {
				if (!event.repeat) skip?.();
			} else if (filled) submit();
		} else if (event.key === 'Backspace' && !locked && built.length) {
			event.preventDefault();
			unplace(built[built.length - 1]);
		} else if (/^[1-9]$/.test(event.key) && !locked) {
			const tile = bank[Number(event.key) - 1];
			if (tile) {
				event.preventDefault();
				place(tile);
			}
		}
	}

	/**
	 * The subject label above the sentence — shown only when it adds something.
	 * A template-driven quiz already carries the subject inside the sentence,
	 * and repeating it is the duplicate-information problem the Dart app
	 * deliberately avoided.
	 */
	const subject = $derived.by(() => {
		// A word-order item's subject ("weil … bin") would say where the verb goes.
		if (!current || tiled) return null;
		// With no help, the subject is a cue like the bracket, and goes with it.
		if (step === 2 && !current.keepCue) return null;
		const found = quiz.subjects?.find((s) => s.key === current!.subjectKey);
		if (!found) return null;
		return current.sentence.includes(found.display) ? null : found.display;
	});

	/** The sentence as this step shows it: with no help, its trailing cue is gone. */
	const shown = $derived(current ? (step === 2 ? goldSentence(current) : current.sentence) : '');

	/** How many gaps the current sentence has. */
	const gaps = $derived(current ? Math.max(1, gapCount(current.sentence)) : 1);

	/**
	 * The sentence split around its blanks: `segments[i]` is the text before
	 * gap i, and the last segment is what follows the final gap. A field sits in
	 * each gap so the answer is typed where the word belongs.
	 */
	const segments = $derived.by(() => {
		const text = shown;
		const split = text.split(BLANK);
		return split.length > 1 ? split : [text, ''];
	});

	/**
	 * Each segment cut around its bracketed cue: an English cue ("(be
	 * understood better)") stays out of word help, which glossed "be" as the
	 * letter Be. Before the dictionary loads nothing counts as known, and word
	 * help has nothing to tap yet anyway.
	 */
	const segmentParts = $derived(
		segments.map((segment) => cueParts(segment, (word) => dictionary.lookup(word) !== null))
	);

	/** Umlaut-strict quizzes never fold ä→a, whatever the learner's setting. */
	const strict = $derived(quiz.strictDiacritics === true);

	/** The first usable key, split per gap — what a reveal writes in. */
	const canonicalParts = $derived(current ? revealedParts(current, strict) : ['']);

	/** The sentence with its blanks filled, so audio reads a natural sentence. */
	const spokenForm = $derived(current ? filledSentence(current.sentence, canonicalParts) : '');

	/** Grows a field to fit either the typing or the answer being revealed. */
	function fieldSize(gap: number): number {
		return Math.max((answers[gap] ?? '').length + 1, (canonicalParts[gap] ?? '').length, 6);
	}

	/** The first-letter hint, pre-filled into every gap — on the "type" step only. */
	function hintFill(): string[] {
		if (tiled) return [''];
		if (step !== 1) return new Array(gaps).fill('');
		return canonicalParts.map((part) => (progress.showFirstLetterHint ? part.charAt(0) : ''));
	}

	function clearTimers() {
		for (const t of timers) clearTimeout(t);
		timers = [];
	}

	function wait(ms: number) {
		return new Promise<void>((resolve) => {
			timers.push(setTimeout(resolve, ms));
		});
	}

	function next() {
		if (pool.length === 0) return;
		// A step with its own pool (no help draws on the hard sentences) starts
		// its own cycle; a missed sentence from the other pool is let go.
		if (bagStep !== step) {
			bag = [];
			retry = retry.filter((s) => pool.includes(s));
			bagStep = step;
		}
		comeback = comeback.filter((s) => pool.includes(s));
		// A missed sentence comes back after two others, so the correction is
		// still fresh but not the very next thing on screen.
		if (comeback.length) {
			current = comeback.shift();
		} else if (retry.length && sinceRetry >= 2 && retry[0] !== current) {
			current = retry.shift();
			sinceRetry = 0;
		} else {
			current = drawFromShuffleBag(bag, pool, { avoidRepeat: current });
			sinceRetry++;
		}
		pose(current);
	}

	/** Puts `item` on the card with a clean answer slot. */
	function pose(item: QuizSentence | undefined) {
		current = item;
		ruleOpen = false;
		bank = bankFor(current, step);
		built = [];
		chosen = null;
		// The first-letter hint pre-fills the gap rather than sitting beside it.
		answers = hintFill();
		verdict = null;
		fixes = [];
		missWhy = null;
		whyEnOpen = false;
		// The bank is re-rendered for the new item before its first tile can take focus.
		if (tiled) tick().then(() => bankEls[0]?.focus());
		else if (!choosing) inputEls[0]?.focus();
	}

	$effect(() => {
		if (!started) {
			started = true;
			// Apply the first-letter hint now that settings are readable. The
			// next draw avoids this question, so it never repeats back to back.
			if (current) answers = hintFill();
			else next();
		}
		return clearTimers;
	});

	// Load the persisted streak, and the run's saved place, so a returning
	// learner carries on where they were.
	$effect(() => {
		// Untracked for the same reason as the dictation's: `statsFor` reads
		// `progress.stats` before its first await, so without this the effect
		// re-runs on every answer and restores the run from its saved spot.
		untrack(() => {
			(async () => {
				const stats = await progress.statsFor(quiz.storageKeyPrefix);
				streak = stats.streak;
				best = stats.bestStreakAbsolute;
				const before = run.step;
				await run.open();
				// Opened on another step than the page was drawn for: deal for it.
				if (run.step !== before && !locked) next();
				run.restore(await loadSpot<Spot>(quiz.storageKeyPrefix));
				// The matching game always starts on a fresh board: a saved bronze
				// run is from the old choose step, or a game left half-way.
				if (matching) run.runs = run.runs.map((r, i) => (i === 0 ? { results: [], counted: 0, bestInRun: 0, missed: [] } : r));
				// A fresh run opens on what went wrong on an earlier day.
				if (run.current.results.length === 0) {
					// Only sentences this step's pool plays can come back.
					const keys = new Set(stepPool(allSentences, step).map((s) => questionKey(s.sentence)));
					const due = new Set(await progress.comebacksFor(quiz.storageKeyPrefix, keys));
					comeback = allSentences.filter((s) => due.has(questionKey(s.sentence)));
					for (const s of comeback) comebacks.add(s);
					if (comeback.length && !locked && !runDone) next();
				}
			})();
		});
	});

	/** The matching game is on the stage: the bronze step of a drill that has one. */
	const onMatch = $derived(matching && step === 0);

	/**
	 * A try in the matching game is one answer on the run, as a sentence is:
	 * right or wrong, ten to a run, eight right for the medal (mid-run, as on
	 * every step). A wrong try is listed under its word, "du — you (friend)".
	 * Returns false once the run is over.
	 */
	let matchStreak = 0;
	function matchTry(id: string, correct: boolean): boolean {
		if (runDone) return false;
		const pair = pairs.find((p) => p.id === id);
		matchStreak = correct ? matchStreak + 1 : 0;
		void run.answer(correct, matchStreak, { miss: pair ? `${pair.de} — ${pair.en}` : id });
		if (run.current.results.length < RUN_LENGTH) return true;
		// The last pair slides home first; then the summary takes the board.
		timers.push(setTimeout(finishRun, 700));
		return false;
	}

	/** The run is over: log it, mark the exercise done, show the card. */
	function finishRun() {
		runDone = true;
		void progress.recordRun(quiz.storageKeyPrefix, {
			right,
			total: RUN_LENGTH,
			bestStreak: bestInRun
		});
		// This step starts over; the other steps keep their runs.
		const left = run.afterFinish();
		if (left) saveSpot<Spot>(quiz.storageKeyPrefix, left);
		else clearSpot(quiz.storageKeyPrefix);
		const passed = runPassed(right, RUN_LENGTH);
		// The matching game has no sentences to fix.
		if (!onMatch) fix.finish(right, RUN_LENGTH, savedMisses(), run.step);
		onRunFinished(passed, right, RUN_LENGTH);
		announce(
			t('Run finished: {right} of {n} right — {result}. Your streak is {streak}.', { right, n: RUN_LENGTH, result: passed ? t('exercise done') : t('not this time'), streak })
		);
	}


	/**
	 * Types `text` into the field one letter at a time, as the Dart page did —
	 * 70ms a character. Slow enough to read as a correction being written,
	 * fast enough not to be a wait.
	 */
	async function typeOut(parts: string[]) {
		if (prefersReducedMotion()) {
			answers = [...parts];
			return;
		}
		for (let gap = 0; gap < parts.length; gap++) {
			const text = parts[gap];
			for (let i = 1; i <= text.length; i++) {
				await wait(70);
				answers[gap] = text.slice(0, i);
			}
		}
	}

	/** Past verdicts on the sentence now showing; empty until loaded or when new. */
	let verdicts = $state<Verdict[]>([]);
	$effect(() => {
		const sentence = current?.sentence;
		verdicts = [];
		if (!sentence) return;
		let live = true;
		void untrack(() => progress.verdictsFor(quiz.storageKeyPrefix, questionKey(sentence))).then((v) => {
			if (live) verdicts = v;
		});
		return () => {
			live = false;
		};
	});

	async function submit() {
		if (!current || locked || answers.some((a) => !a.trim())) return;

		const accepted = current.acceptedAnswers;
		const typed = [...answers];
		const correct = matchesGaps(typed, accepted, progress.relaxedCorrection, strict);

		verdict = correct ? 'right' : 'wrong';

		// The category travels with the answer so a wrong one lands in the
		// per-category mistake counts the worksheet's weak-spot sheet ranks by.
		const stats = await progress.recordAnswer(
			quiz.storageKeyPrefix,
			correct,
			current.categoryLabel,
			questionKey(current.sentence)
		);
		const lapCompleted = correct && stats.streak > 0 && stats.streak % STREAK_LAP_SIZE === 0;
		streak = stats.streak;
		best = stats.bestStreakAbsolute;
		const canonical = canonicalGapAnswer(typed, accepted, progress.relaxedCorrection, strict);
		// The ladder: the LADDER_PASSth right answer on a step in this run
		// passes it and, the first time, earns its medal — celebrated now.
		const medalWon = fix.active
			? null
			: await run.answer(correct, stats.streak, {
					miss: filledSentence(current.sentence, canonical)
				});
		react(correct, cardEl, stats.streak);
		if (!correct) {
			missKey += 1;
			if (!fix.active) {
				retry.push(current);
				fix.noteMiss(current, typed.join(' … '), run.step);
			}
			// The right one and why: never just red.
			missWhy = whyForMiss(typed, canonical);
		}
		if (fix.active) fix.answer(correct, correct ? undefined : typed.join(' … '));
		else {
			onAnswer(correct);
			saveSpot<Spot>(quiz.storageKeyPrefix, run.saved);
		}

		if (correct) {
			burstSize = lapCompleted ? 30 : 12;
			burst += 1;
		}
		// A right answer is never retyped: it just turns green. If relaxed mode let
		// a slip through ("schon" for "schön"), the proper spelling drops straight
		// in and a note under the sentence says what changed.
		// Tiles are spelled right by construction; only a typed slip gets a note.
		fixes = correct && !tiled
			? typed.flatMap((t, i) =>
					t.trim() === canonical[i] ? [] : [{ typed: t.trim(), proper: canonical[i] }]
				)
			: [];

		// Enter moves on without waiting out the reveal: shortly after a right
		// answer, once the correction is written in after a wrong one. Never
		// instantly — a double-tapped Enter would swap the sentence before the
		// green ever showed, which reads as a glitch rather than a result.
		// The run's last answer moves on to the summary card instead.
		const moveOn = () => {
			skip = null;
			clearTimers();
			if (fix.active) void advanceFix();
			else if (answered >= RUN_LENGTH) finishRun();
			else next();
		};
		if (correct) wait(MIN_SHOW).then(() => (skip ??= moveOn));
		// One announcement per answer: a second call replaces the first, so a
		// medal is said inside it rather than after it.
		const medal = medalWon ? ` ${run.announcement(medalWon)}` : '';
		if (correct) announce(t('Correct.{medal}', { medal }));
		else
			announce([
				{ text: t('Not quite. The answer is:') },
				{ text: filledSentence(current.sentence, canonical), lang: locale },
				...(missWhy ? [{ text: missWhy.text, lang: missWhy.german ? locale : undefined }] : []),
				...(medal ? [{ text: medal }] : [])
			]);
		if (correct) {
			answers = [...canonical];
		} else {
			answers = new Array(gaps).fill('');
			await typeOut(canonical);
		}
		skip = moveOn;
		// A miss waits for Next by default, so the why gets read; a spelling
		// note only if the learner asked for it in Settings.
		const pause = progress.pauseFor(!correct ? 'wrong' : fixes.length ? 'spelling' : 'right');
		if (pause === null) return;
		// A spelling note, or a why under a miss, needs reading time of its own.
		await wait(fixes.length || missWhy ? Math.max(pause * 2, 2500) : pause);
		if (skip === moveOn) moveOn();
	}

	/** Set while an answer is on show: skips straight to the next question. */
	let skip = $state<(() => void) | null>(null);

	/** The choose step: the picked answer goes into the gap(s) and is checked like a typed one. */
	function pick(option: string) {
		if (!current || locked) return;
		chosen = option;
		answers = splitGapAnswer(option, gaps) ?? [option];
		submit();
	}

	/** A new step: its own way of answering from the next sentence on. */
	function setStep(to: number) {
		if (to === run.step || locked) return;
		const wasGold = run.step === 2;
		run.setStep(to);
		// No help draws on its own sentences; any other change re-poses this one.
		if (wasGold || to === 2) next();
		else {
			bank = bankFor(current, to);
			built = [];
			chosen = null;
			answers = hintFill();
			verdict = null;
			fixes = [];
			missWhy = null;
			whyEnOpen = false;
		}
	}

	/** "Try for silver/gold": a fresh run, one step up the ladder. */
	function climb(to: number) {
		run.climb(to);
		onTryAgain?.();
	}

	// A finished run tells the page which medal is next, so its finish bar
	// offers that instead of the same step again.
	$effect(() => onClimbOffer?.(runDone ? run.offer(onTryAgain) : null));

	/** Every gap has something in it, so the answer can be checked. */
	const filled = $derived(answers.every((a) => a.trim().length > 0));

	/**
	 * The Check button. A tap closes the phone keyboard first, so the verdict
	 * and the written-in answer are not hidden behind it.
	 */
	function checkTap() {
		(document.activeElement as HTMLElement | null)?.blur();
		submit();
	}

	/**
	 * Keeps a tap on the buttons from blurring the field before the click
	 * lands: the keyboard folding away would shift the layout and the tap
	 * would miss.
	 */
	function holdFocus(event: PointerEvent) {
		event.preventDefault();
	}

	/**
	 * Enter moves to the next empty gap, submits from the last one, and —
	 * with the answer on show — goes straight on to the next question.
	 */
	function onKey(event: KeyboardEvent, gap: number) {
		if (event.key !== 'Enter') return;
		if (locked) {
			event.preventDefault();
			if (!event.repeat) skip?.();
			return;
		}
		const nextEmpty = answers.findIndex((a, i) => i !== gap && !a.trim());
		if (nextEmpty >= 0) {
			event.preventDefault();
			inputEls[nextEmpty]?.focus();
			return;
		}
		submit();
	}
</script>

<svelte:window onkeydown={onTileKey} />

<div class="ladder-row">
	<MedalLadder
		steps={STEPS}
		record={run.record}
		active={run.step}
		right={run.current.counted}
		disabled={locked || runDone}
		onpick={setStep}
	/>
</div>

{#if fix.round}
	<FixStrip
		i={fix.round.i}
		n={fix.round.items.length}
		last={current ? (fix.lastTyped.get(current) ?? null) : null}
		fresh={fix.isNew(current)}
		{locale}
	/>
{:else}
	<RunTracker {results} total={RUN_LENGTH} {streak} {best} showStreak={false} />
{/if}

{#if runDone && !fix.active}
	<RunSummary
		{right}
		total={RUN_LENGTH}
		{bestInRun}
		{streak}
		earned={run.earned}
		medal={run.medal}
		{missed}
		reasons={missReasons}
		{locale}
		passed={runPassed(right, RUN_LENGTH) || fix.fixed}
		ladder={run.summary(true, climb)}
		fix={onMatch ? null : fix.summary(startFix, onLearn)}
	/>
{:else if onMatch}
	<PairWarmup
		quizId={quiz.id}
		{pairs}
		{locale}
		idea={quiz.help?.hook}
		onTry={matchTry}
		onNext={() => climb(1)}
		onLesson={onLearn}
	/>
{:else if current}
	<section class="card" bind:this={cardEl} use:freshen={current} use:shakeOn={missKey}>
		<Burst trigger={burst} count={burstSize} />

		<!-- The word-help switch sits with the sentence it changes, not away in
		     settings where the Dart build hid it. The no-help step has none:
		     a noun's colour is its gender, which would answer the gap. -->
		<div class="corner">
			<HistoryDots {verdicts} />
		<BookChip />
		{#if step !== 2 && learning(page.params.courseId).code === 'de'}
		<button
			type="button"
			class="word-help"
			aria-pressed={progress.wordHelp}
			title={progress.wordHelp
				? t('Turn word help off')
				: t('Tap any word for its meaning, and colour the nouns by gender')}
			onclick={() => progress.setWordHelp(!progress.wordHelp)}
		>
			<Icon name="book" size="1em" />
			<span>{t('Word help')}</span>
		</button>
		{/if}
		</div>

		<!-- A generated drill's category label is its answer key ("können → konnte"):
		     with no help it goes, as the cue does. -->
		{#if !(step === 2 && generated)}
			{#if comebacks.has(current) && !fix.active}
				<p class="comeback"><Icon name="repeat" size="0.95em" /> {t('From last time')}</p>
			{/if}
			<p class="prompt-label" lang={labelLang(current.categoryLabel)}>{current.categoryLabel}</p>
			<!-- The label is German grammar shorthand; A1–A2 get its meaning under it. -->
			{#if !hidesEnglish(quiz.level, courseOfQuiz(quiz.id)) && labelGloss(current.categoryLabel)}
				<p class="label-gloss">{t(labelGloss(current.categoryLabel)!)}</p>
			{/if}
		{/if}
		{#if subject}
			<p class="subject">{subject}</p>
		{/if}

		<!-- The sentence, with a field standing in for each blank — or, for a
		     word-order item, the tiles placed so far (tap one to take it back). -->
		<p class="sentence" lang={locale}>
			{#each segments as _segment, i (i)}{#each segmentParts[i] as part, p (p)}{#if part.german}<GermanText text={part.text} help={step !== 2 || locked} />{:else}<span lang={lang.current}>{part.text}</span>{/if}{/each}{#if i < gaps && tiled}<span
						class="build"
						class:right={verdict === 'right'}
						class:wrong={verdict === 'wrong'}
						class:empty={!locked && !built.length}
						role="group"
						aria-label={t('Your sentence')}
						>{#if locked}{answers[0]}{:else if built.length}{#each built as id (id)}<button
									type="button"
									class="tile placed"
									onclick={() => unplace(id)}
									aria-label="{tileText(id)}, take back">{tileText(id)}</button
								>{/each}{:else}<span class="placeholder">{t('tap the words below')}</span>{/if}</span
					>{:else if i < gaps}<span
						class="slot"
						><input
							bind:this={inputEls[i]}
							bind:value={answers[i]}
							onkeydown={(event) => onKey(event, i)}
							readonly={locked || choosing}
							tabindex={choosing ? -1 : undefined}
							class:right={verdict === 'right'}
							class:wrong={verdict === 'wrong'}
							aria-invalid={verdict === 'wrong' ? 'true' : undefined}
							size={fieldSize(i)}
							lang={locale}
							aria-label={gaps > 1 ? t('Your answer, gap {i}', { i: i + 1 }) : t('Your answer')}
							enterkeyhint={i < gaps - 1 ? 'next' : 'go'}
							autocomplete="off"
							autocapitalize="off"
							autocorrect="off"
							spellcheck="false"
						/></span
					>{/if}{/each}
			<SpeakButton text={spokenForm} {locale} />
		</p>

		{#if current.english}
			<!-- "No help" has dropped the cue, so the English is the question: it stays. -->
			<p class="english"><EnglishLine text={current.english} level={quiz.level} shown={step === 2 || locked} /></p>
		{/if}

		{#if choosing}
			<!-- The choose step: four answers, one right. 1–4 pick from the keyboard. -->
			<QuizChoices
				{choices}
				{locale}
				{locked}
				right={current?.acceptedAnswers[0] ?? null}
				wrong={verdict === 'wrong' ? chosen : null}
				onpick={(option) => option !== null && pick(option)}
			/>
		{/if}

		{#if tiled}
			<!-- The tiles keep their places once used, so the bank never reflows
			     under the thumb. -->
			<div class="bank" role="group" aria-label={t('Words to place')} lang={locale}>
				{#each bank as tile, i (tile.id)}
					<button
						type="button"
						class="tile"
						bind:this={bankEls[i]}
						disabled={locked || built.includes(tile.id)}
						onclick={() => place(tile)}>{tile.text}</button
					>
				{/each}
			</div>
		{/if}

		{#if verdict === 'wrong' && missWhy}
			<!-- The promise on the front page: the right one, and why. -->
			<div class="why" data-focus-target>
				<Icon name="book" size="1em" />
				<p lang={missWhy.german ? locale : undefined}>{missWhy.text}</p>
				{#if missWhy.en}
					<EnglishToggle bind:open={whyEnOpen} />
				{/if}
			</div>
			{#if missWhy.en && whyEnOpen}
				<EnglishPanel lines={[missWhy.en]} />
			{/if}
		{/if}

		{#if fix.active && rule && !locked}
			<!-- The fix round's hint: the quiz's own rule card, never the answer alone. -->
			{#if ruleOpen}
				<div class="fix-rule">
					{#if rule.title}<p class="fix-rule-title">{rule.title}</p>{/if}
					<p>{rule.text}</p>
					{#if rule.examples?.length}
						<ul lang={locale}>
							{#each rule.examples.slice(0, 4) as ex (ex.de)}<li>{ex.de}</li>{/each}
						</ul>
					{/if}
				</div>
			{:else}
				<button type="button" class="rule-btn" onpointerdown={holdFocus} onclick={() => (ruleOpen = true)}>
					<Icon name="book" size="1em" /> {t('Show the rule')}
				</button>
			{/if}
		{/if}

		<!-- One fixed row under the sentence: the hint while answering, the
		     verdict once checked, and the button that does what Enter does —
		     Check, then Next. Same slot, so nothing jumps. -->
		<div class="status-row">
		<p class="status" class:right={verdict === 'right'} class:wrong={verdict === 'wrong'}>
			{#if verdict === 'right' && fixes.length}
				<Icon name="check" size="1.05em" />
				<span>
					{t('Correct — mind the spelling:')}
					{#each fixes as fix, i (i)}{#if i},
						{/if}<s class="slip">{fix.typed}</s> → <strong lang={locale}>{fix.proper}</strong>{/each}
				</span>
			{:else if verdict === 'right'}
				<Icon name="check" size="1.05em" /> Correct
			{:else if verdict === 'wrong'}
				<Icon name="close" size="1.05em" /> {t('The answer is written in')}
			{:else if current.hint && step < 2}
				{current.hint}
			{:else}
				&nbsp;
			{/if}
		</p>
		{#if locked}
			<button type="button" class="act next" disabled={!skip} onpointerdown={holdFocus} onclick={() => skip?.()}>
				{t('Next')} <Icon name="arrowRight" size="1em" />
			</button>
		{:else if !choosing}
			<button type="button" class="act" bind:this={checkEl} disabled={!filled} onpointerdown={holdFocus} onclick={checkTap}>
				{t('Check')}
			</button>
		{/if}
		</div>
	</section>

{:else}
	<p class="empty">{t('This quiz has no questions yet.')}</p>
{/if}

<style>
	.comeback {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		margin: 0 0 0.35rem;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.rule-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin: 0.9rem 0 0;
		padding: 0.3rem 0.7rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: none;
		color: var(--ink-muted);
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	.fix-rule {
		margin: 0.9rem 0 0;
		padding: 0.7rem 0.9rem;
		border-radius: var(--radius-sm);
		background: var(--surface-alt);
		font-size: var(--step--1);
	}

	.fix-rule p {
		margin: 0;
	}

	.fix-rule-title {
		font-weight: 700;
	}

	.fix-rule ul {
		margin: 0.35rem 0 0;
		padding-inline-start: 1.1rem;
	}

	.card {
		position: relative;
		padding: 1.75rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	/* The card's top-right corner: the history dots and the word-help switch,
	   floated as one so the label and sentence wrap under them, never beneath. */
	.corner {
		float: inline-end;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		margin-block: 0 0.4rem;
		margin-inline: 0.75rem 0;
	}

	/* Quiet until wanted: it is a preference, not part of the exercise. */
	.word-help {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.25rem 0.6rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: none;
		color: var(--ink-muted);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out);
	}

	.word-help[aria-pressed='true'] {
		border-color: var(--accent);
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.prompt-label {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.label-gloss {
		margin: 0.1rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.subject {
		margin: 0.4rem 0 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 700;
		color: var(--heading);
	}

	/* The sentence is the whole exercise. Leaded wide enough that the inline
	   field never collides with the line above it. */
	.sentence {
		margin: 0.6rem 0 0;
		max-width: none;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-2);
		font-variation-settings: 'opsz' 28;
		font-weight: 600;
		line-height: 2;
		color: var(--ink);
	}

	.slot {
		display: inline-block;
		white-space: nowrap;
	}

	/* The field inherits the sentence's type, so what you write looks like part
	   of the sentence rather than data entered about it. */
	.slot input {
		width: auto;
		padding: 0.05em 0.3em;
		border: 0;
		border-bottom: 2px solid var(--accent);
		border-radius: 5px 5px 0 0;
		background: var(--surface-alt);
		font: inherit;
		font-size: 0.95em;
		color: var(--ink);
		text-align: center;
		transition:
			background var(--fast) var(--ease-out),
			border-color var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out);
	}

	.slot input:focus {
		outline: none;
		background: var(--accent-soft);
		/* A heavier, darker underline: the tint alone is too faint to find. */
		border-bottom-color: var(--accent-ink);
		box-shadow: inset 0 -2px 0 var(--accent-ink);
	}

	/* The verdict colours the answer itself. Green is the brand forest, which
	   is the Dart page's kSectionAccentColors[2]. */
	.slot input.right {
		border-bottom-color: var(--right);
		background: var(--right-bg);
		color: var(--right);
		font-weight: 700;
	}

	.slot input.wrong {
		border-bottom-color: var(--wrong);
		background: var(--wrong-bg);
		color: var(--wrong);
		font-weight: 700;
	}

	/* A word-order gap: the placed tiles sit in the sentence, in its type. */
	.build {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.3em;
		min-width: 6em;
		padding: 0.05em 0.3em;
		border-bottom: 2px solid var(--accent);
		border-radius: 5px 5px 0 0;
		background: var(--surface-alt);
		vertical-align: baseline;
	}

	.build.right {
		border-bottom-color: var(--right);
		background: var(--right-bg);
		color: var(--right);
	}

	.build.wrong {
		border-bottom-color: var(--wrong);
		background: var(--wrong-bg);
		color: var(--wrong);
	}

	.placeholder {
		font-family: Inter, ui-sans-serif, system-ui, sans-serif;
		font-size: var(--step--1);
		font-weight: 500;
		color: var(--ink-muted);
	}

	.bank {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 1rem 0 0;
	}

	/* The story's tiles: raised cards that press in. */
	.tile {
		min-height: 2.75rem;
		padding: 0.5rem 0.95rem;
		border: 1.5px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		box-shadow:
			0 2px 0 var(--paper-highest),
			0 4px 10px rgb(31 58 95 / 0.08);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-0);
		font-weight: 600;
		color: var(--heading);
		cursor: pointer;
		transition:
			transform 110ms ease,
			border-color 110ms ease,
			box-shadow 110ms ease,
			opacity 110ms ease;
	}

	.tile:hover:not(:disabled) {
		transform: translateY(-2px);
		border-color: var(--accent);
	}

	.tile:active:not(:disabled) {
		transform: translateY(1px);
		box-shadow: none;
	}

	.tile:disabled {
		opacity: 0.3;
		cursor: default;
	}

	/* In the gap a tile reads as part of the sentence, not as a button. */
	.tile.placed {
		min-height: 0;
		padding: 0 0.35em;
		border: 0;
		border-radius: 4px;
		background: var(--accent-soft);
		box-shadow: none;
		font-size: 0.95em;
		color: var(--ink);
		line-height: 1.5;
	}

	.english {
		margin: 0.5rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	/* A German label in a right-to-left page runs left to right (lang="de")
	   but sits at the page's start edge, like the Arabic around it. */
	.prompt-label:dir(rtl) {
		text-align: right;
	}

	.ladder-row {
		display: flex;
		margin-bottom: 0.6rem;
	}

	/* The choose step's four answers live in QuizChoices, shared app-wide. */

	/* One fixed row: hint while answering, verdict after. Reserving the space
	   stops the card resizing between the two states. */
	.status-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		margin: 0.9rem 0 0;
	}

	.status {
		display: flex;
		align-items: center;
		gap: 0.42rem;
		min-height: 1.6em;
		margin: 0;
		font-size: var(--step--1);
		font-weight: 600;
		color: var(--ink-muted);
	}

	.status.right {
		color: var(--right);
	}

	.status.wrong {
		color: var(--wrong);
	}

	.slip {
		color: var(--ink-muted);
		font-weight: 500;
	}

	/* The why under a miss: a quiet note in the accent's soft tint, so the
	   correction reads as teaching rather than as more red. */
	.why {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		margin: 0.9rem 0 0;
		padding: 0.6rem 0.8rem;
		border-radius: var(--radius-sm);
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.why p {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 600;
		line-height: 1.5;
	}

	/* Check / Next: what Enter does, for thumbs. Faint until there is
	   something to check, so it never looks like the next step too early. */
	.act {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		flex: none;
		min-height: 2.6rem;
		padding: 0.5rem 1.2rem;
		border: 0;
		border-radius: 6px;
		background: var(--heading);
		color: var(--surface);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 800;
		cursor: pointer;
		transition:
			opacity var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out);
	}

	.act:hover:not(:disabled) {
		background: var(--accent-ink);
	}

	.act:disabled {
		opacity: 0.3;
		cursor: default;
	}

	.act.next {
		background: var(--right);
	}

	.empty {
		color: var(--ink-muted);
	}
	@media (max-width: 36rem) {
		.card {
			padding: 1.1rem 1rem 1rem;
		}
		.sentence {
			font-size: var(--step-1);
			line-height: 1.9;
		}
	}
	/* On a phone the chips take a row of their own: floated beside the label
	   they broke it into "(DER/DIE/DA" and "S)". */
	@media (max-width: 36rem) {
		.corner {
			float: none;
			display: flex;
			justify-content: flex-end;
			margin: 0 0 0.5rem;
		}
	}
</style>
