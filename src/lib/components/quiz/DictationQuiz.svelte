<script lang="ts">
	import BookChip from './BookChip.svelte';
	import { t } from '$lib/i18n/t';
	import type { QuestionRef } from '$lib/domain/forum';
	// Dictation: hear a line, type what you heard. The text is never shown
	// until the line is answered or given up on — that is the whole exercise.
	//
	// Played in runs of RUN_LENGTH lines, like the fill-in and the flashcards:
	// the same chevron bar above, the same end-of-run card. Its medal is the
	// run's score: 8 of 10 heard right is bronze, 9 silver, all 10 gold. Lines come from the shuffle bag, so a
	// quiz with more lines than a run hands out a different ten each time, and
	// a line that went wrong comes back round inside the same run.
	//
	// The check is graded, not pass/fail: the typed line is aligned against
	// the real one word by word (see domain/dictation.ts). Word for word is
	// perfect; a dropped umlaut or a typo is "nearly" and still counts right;
	// half the words is "half of it" and counts as a miss, with the words to
	// listen for again marked in the line. One missing comma no longer wipes
	// out an otherwise heard sentence.
	import Burst from '../Burst.svelte';
	import HistoryDots from './HistoryDots.svelte';
	import { questionKey, type Verdict } from '$lib/domain/questionHistory';
	import { inDialog } from './keys';
	import Icon from '$lib/icons/Icon.svelte';
	import SpeakButton from '../SpeakButton.svelte';
	import SayIt from '../SayIt.svelte';
	import GermanText from '../GermanText.svelte';
	import EnglishLine from '$lib/components/EnglishLine.svelte';
	import RunSummary from './RunSummary.svelte';
	import FixStrip from './FixStrip.svelte';
	import { FixRound } from '$lib/state/fixRound.svelte';
	import RunTracker from './RunTracker.svelte';
	import { freshen, pop, rise } from '$lib/motion';
	import { celebrateMedal, react, shakeOn } from '$lib/motion/fx.svelte';
	import {
		BAND_LABELS,
		bandNote,
		dictationGaps,
		gradeDictation,
		gradeGaps,
		lineTokens,
		type DictationGrade
	} from '$lib/domain/dictation';
	import {
		RUN_LENGTH,
		RUN_PASS_MARK,
		runPassed,
		scoreMedal,
		STREAK_LAP_SIZE,
		TIER_LABELS,
		type RibbonTier
	} from '$lib/domain/progress';
	import { drawFromShuffleBag } from '$lib/domain/shuffleBag';
	import { progress } from '$lib/state/progress.svelte';
	import { clearSpot, loadSpot, saveSpot } from '$lib/state/resume';
	import { tts } from '$lib/services/speech';
	import { announce } from '$lib/a11y.svelte';
	import { tick, untrack } from 'svelte';
	import type { DictationQuiz, SpokenLine } from '$lib/content/types';

	let {
		quiz,
		locale,
		onRunFinished,
		onQuestion,
		onFixed,
		onLearn,
		onFixing
	}: {
		quiz: DictationQuiz;
		locale: string;
		/** A run of RUN_LENGTH lines is over — the exercise counts as done. */
		onRunFinished: (passed: boolean, right: number, total: number) => void;
		/** The line on screen, for "Report a problem". */
		onQuestion?: (q: QuestionRef | null) => void;
		/** A fix round got every missed line of a 6–7 run: the exercise now has its tick. */
		onFixed?: () => void;
		/** Opens the exercise's notes, for a run with too many mistakes to fix. */
		onLearn?: () => void;
		/** A fix round started (true) or ended (false): the page folds its finish bar meanwhile. */
		onFixing?: (on: boolean) => void;
	} = $props();

	/** Where this run saves its place, so leaving mid-run costs nothing. */
	type Spot = { results: ('right' | 'wrong')[]; bestInRun: number; missed?: string[]; gapped?: boolean };

	let pool: readonly SpokenLine[] = untrack(() => quiz.items);
	/** The bag the run draws from, and the lines to come back to. */
	let bag: SpokenLine[] = [];
	let retry: SpokenLine[] = [];
	let sinceRetry = 0;
	/** Lines missed on an earlier day, opening this run (domain/questionHistory: dueComebacks). */
	let comeback: SpokenLine[] = [];
	/** This visit's comebacks, for the "From last time" label. */
	let comebacks = $state.raw<SpokenLine[]>([]);

	// Raw, not deep state: the shuffle bag compares by identity, and a proxy
	// never equals the item the pool holds.
	let item = $state.raw<SpokenLine | undefined>(untrack(() => quiz.items[0]));
	let answer = $state('');

	// -- gaps: the easier way in (domain/dictation, gap dictation) -------------
	// The line shown with one or two words missing; only those are typed. On by
	// default in A1, a switch away everywhere. Medals stay for whole lines: a
	// run with any gapped line earns the tick, not a medal.
	const gapKey = () => `lq_dict_gaps_${quiz.storageKeyPrefix}`;
	function savedGapMode(): boolean {
		try {
			const v = localStorage.getItem(gapKey());
			if (v === '1' || v === '0') return v === '1';
		} catch {
			/* no storage: the level's default */
		}
		return (quiz.level ?? '').startsWith('A1');
	}
	let gapMode = $state(untrack(() => (quiz.level ?? '').startsWith('A1')));
	$effect(() => {
		quiz.id;
		gapMode = untrack(savedGapMode);
	});
	/** What is typed into each gap. */
	let gapAnswers = $state<string[]>([]);
	let gapEls = $state<HTMLInputElement[]>([]);
	/** A line of this run was answered with gaps: no medal for the run. */
	let gappedInRun = $state(false);
	const tokens = $derived(item ? lineTokens(item.text) : []);
	const gaps = $derived(item ? dictationGaps(item.text, item.id ?? item.text) : []);
	/** Something is typed: Check, rather than Skip. */
	/** Gaps are on and this line has one (a line of only short words has none: whole-line field). */
	const gapped = $derived(gapMode && gaps.length > 0);
	const typedAny = $derived(gapped ? gapAnswers.some((a) => a?.trim()) : !!answer.trim());

	function setGapMode(on: boolean) {
		if (grade !== null || on === gapMode) return;
		gapMode = on;
		gapAnswers = [];
		try {
			localStorage.setItem(gapKey(), on ? '1' : '0');
		} catch {
			/* kept for this visit only */
		}
		void tick().then(() => (on ? gapEls[0] : inputEl)?.focus());
	}

	function onGapKey(event: KeyboardEvent, at: number) {
		if (event.key !== 'Enter') return;
		event.preventDefault();
		if (grade !== null) {
			next();
			return;
		}
		const empty = gaps.findIndex((_, i) => i !== at && !gapAnswers[i]?.trim());
		if (empty >= 0 && !gapAnswers[at]?.trim()) return;
		if (empty >= 0) gapEls[empty]?.focus();
		else if (typedAny) void check();
	}

	$effect(() => {
		const i = item;
		onQuestion?.(i ? { number: quiz.items.indexOf(i) + 1, total: quiz.items.length, text: i.text } : null);
	});
	/** null while typing; then how the line was graded. */
	let grade = $state<DictationGrade | null>(null);
	let streak = $state(0);
	let best = $state(0);
	// The run: lines answered (the bar), the longest streak inside it, the
	// medal it crossed into, and the lines that went wrong.
	let results = $state<('right' | 'wrong')[]>([]);
	const answered = $derived(results.length);
	const right = $derived(results.filter((r) => r === 'right').length);
	let bestInRun = $state(0);
	let earned = $state<RibbonTier | null>(null);
	let missed = $state<string[]>([]);
	let runDone = $state(false);
	/** The fix round (domain/fixRound): the lines missed this run, heard once more. */
	const newFix = () =>
		new FixRound<SpokenLine>({
			quizId: () => quiz.id,
			prefix: () => quiz.storageKeyPrefix,
			onFixed: () => onFixed?.()
		});
	let fix = $state.raw(untrack(newFix));
	/**
	 * A fix round is on. Derived, so the autoplay below re-runs only when a
	 * round starts or ends, not on every answer inside it.
	 */
	const fixing = $derived(fix.active);
	$effect(() => onFixing?.(fixing));
	let burst = $state(0);
	let burstSize = $state(12);
	/** The line's card, for the praise to rise from; `missKey` shakes it. */
	let cardEl = $state<HTMLElement>();
	let missKey = $state(0);
	let inputEl = $state<HTMLInputElement>();

	/** Past verdicts on the line now playing; empty until loaded or when new. */
	let verdicts = $state<Verdict[]>([]);
	$effect(() => {
		const text = item?.text;
		verdicts = [];
		if (!text) return;
		let live = true;
		void untrack(() => progress.verdictsFor(quiz.storageKeyPrefix, questionKey(text))).then((v) => {
			if (live) verdicts = v;
		});
		return () => {
			live = false;
		};
	});
	/** The line shown before answering — only offered with "Show transcripts" on. */
	let peek = $state(false);
	/** Bumped per line so the card freshens even when a line comes back round. */
	let dealt = $state(0);

	const passed = $derived(runPassed(right, RUN_LENGTH));

	// Navigating between two dictation quizzes reuses this component, so the
	// run has to reset when the quiz prop changes — otherwise the new quiz
	// inherits the old one's bar and score. Then, if the learner left this one
	// part-way through a run, it picks the run up where they stopped.
	$effect(() => {
		const id = quiz.id;
		// Everything below runs untracked, and the quiz id above is the only
		// dependency. Without this the effect also subscribes to `progress.stats`:
		// `statsFor` reads that state synchronously, before its first await, so
		// the read lands inside this effect's tracking scope. Every answer then
		// writes those stats, re-runs this effect, and `restart()` puts the run
		// back to its first line — the bar kept climbing (the saved spot restored
		// it) while the audio replayed line one forever.
		untrack(() => {
			restart();
			(async () => {
				const stats = await progress.statsFor(quiz.storageKeyPrefix);
				// Freezes a medal the old streak rule gave: kept, never re-earned by it.
				await progress.openLadder(quiz.storageKeyPrefix);
				if (id !== quiz.id) return;
				streak = stats.streak;
				best = stats.bestStreakAbsolute;
				const spot = await loadSpot<Spot>(quiz.storageKeyPrefix);
				if (id !== quiz.id || answered > 0) return;
				const saved = Array.isArray(spot?.results) ? spot.results : [];
				if (saved.length > 0 && saved.length < RUN_LENGTH) {
					results = saved.filter((r) => r === 'right' || r === 'wrong');
					bestInRun = spot?.bestInRun ?? 0;
					missed = Array.isArray(spot?.missed) ? spot.missed.filter((m) => typeof m === 'string') : [];
					// A run that used the gaps before the reload still earns no medal.
					gappedInRun = spot?.gapped === true;
				}
				// A fresh run opens on what went wrong on an earlier day.
				if (results.length === 0) {
					const due = new Set(
						await progress.comebacksFor(quiz.storageKeyPrefix, new Set(quiz.items.map((x) => questionKey(x.text))))
					);
					if (id !== quiz.id || answered > 0) return;
					comeback = quiz.items.filter((x) => due.has(questionKey(x.text)));
					comebacks = [...comeback];
					if (comeback.length && grade === null) pose(comeback.shift());
				}
			})();
		});
	});

	function play(rate = 1) {
		if (item) tts.speak(item.text, { locale, rate });
	}

	// Each new line plays itself once; the learner can replay at will.
	$effect(() => {
		dealt;
		if (item && (!runDone || untrack(() => fixing))) play();
	});

	async function check() {
		// An empty check is a skip: the line is shown and counts as wrong.
		if (!item || grade !== null) return;
		const result = gapped
			? gradeGaps(item.text, gaps, gaps.map((_, i) => gapAnswers[i] ?? ''), progress.relaxedCorrection, quiz.strictDiacritics === true)
			: gradeDictation(answer, item.text, progress.relaxedCorrection, quiz.strictDiacritics === true);
		grade = result;
		// The line answered, held: Next (Enter, or a tap) can deal the next one
		// while the record below is still on its way, and the bookkeeping must
		// land on this line, in the run or the round it was answered in.
		const line = item;
		const inFix = fix.active;
		if (gapped && !inFix) gappedInRun = true;
		const typed = result.right
			? undefined
			: (gapped ? gapAnswers.map((a) => a?.trim()).filter(Boolean).join(' … ') : answer.trim()) || undefined;
		// A fix round's lines stay out of the run: its bar, score and saved place.
		if (inFix) fix.answer(result.right, typed);
		else results = [...results, result.right ? 'right' : 'wrong'];
		if (!result.right) {
			missKey += 1;
			if (!inFix) {
				missed = [...missed, line.text];
				fix.noteMiss(line, typed);
				// A missed line comes back after two others, so the correction is
				// still fresh but not the very next thing on screen.
				retry.push(line);
			}
		}
		if (!inFix) saveSpot<Spot>(quiz.storageKeyPrefix, { results, bestInRun, missed, gapped: gappedInRun });

		const stats = await progress.recordAnswer(
			quiz.storageKeyPrefix,
			result.right,
			undefined,
			questionKey(line.text)
		);
		const lapCompleted = result.right && stats.streak > 0 && stats.streak % STREAK_LAP_SIZE === 0;
		streak = stats.streak;
		best = stats.bestStreakAbsolute;
		if (!inFix) {
			bestInRun = Math.max(bestInRun, stats.streak);
			saveSpot<Spot>(quiz.storageKeyPrefix, { results, bestInRun, missed, gapped: gappedInRun });
		}
		react(result.right, cardEl, stats.streak);
		if (result.right) {
			burstSize = lapCompleted ? 30 : 12;
			burst += 1;
		}

		// Back in the field (a click on Check took focus away), where Enter
		// moves on. Not on a touch screen: there the keyboard would spring back
		// over the line just revealed, so it is put away instead.
		if (window.matchMedia('(pointer: coarse)').matches) inputEl?.blur();
		else inputEl?.focus();

		announce([
			{ text: `${BAND_LABELS[result.band]}, ${result.score} percent. The line was:` },
			{ text: item.text, lang: locale }
		]);
	}

	function next() {
		if (fix.active) {
			void fix.advance().then((line) => line && pose(line));
			return;
		}
		if (answered >= RUN_LENGTH) {
			finishRun();
			return;
		}
		if (comeback.length) {
			item = comeback.shift();
		} else if (retry.length && sinceRetry >= 2 && retry[0] !== item) {
			item = retry.shift();
			sinceRetry = 0;
		} else {
			item = drawFromShuffleBag(bag, pool, { avoidRepeat: item });
			sinceRetry++;
		}
		pose(item);
	}

	/** Puts `line` up to be heard, with a clean field. */
	function pose(line: SpokenLine | undefined) {
		item = line;
		answer = '';
		gapAnswers = [];
		grade = null;
		peek = false;
		dealt += 1;
		void tick().then(() => (gapped ? gapEls[0] : inputEl)?.focus());
	}

	/** The run is over: log it, mark the exercise, show the card. */
	function finishRun() {
		runDone = true;
		void progress.recordRun(quiz.storageKeyPrefix, {
			right,
			total: RUN_LENGTH,
			bestStreak: bestInRun
		});
		clearSpot(quiz.storageKeyPrefix);
		// A run resumed after a reload knows its earlier misses only by their text.
		fix.finish(right, RUN_LENGTH, missed.flatMap((m) => quiz.items.filter((x) => x.text === m).slice(0, 1)));
		onRunFinished(passed, right, RUN_LENGTH);
		// The medal is the run's score; a better one than before is a medal moment.
		// Medals are for whole lines: a run that used the gaps earns the tick only.
		const medal = gappedInRun ? null : scoreMedal(right, RUN_LENGTH, RUN_PASS_MARK / RUN_LENGTH);
		const line = t('{right} of {n} heard right', { right, n: RUN_LENGTH });
		announce(
			t('Run finished: {line} — {result}.', { line, result: passed ? t('exercise done') : t('not this time') }) +
				(medal ? ' ' + t('{tier} medal.', { tier: t(TIER_LABELS[medal]) }) : '')
		);
		if (medal) {
			void progress.recordScoreMedal(quiz.storageKeyPrefix, medal).then((better) => {
				if (!better) return;
				earned = medal;
				celebrateMedal(medal, 0, null, line);
			});
		}
	}

	function onKey(event: KeyboardEvent) {
		if (event.key !== 'Enter') return;
		// Handled here, so the window listener below leaves this one alone.
		event.preventDefault();
		// Enter needs something typed, so a stray keypress never skips a line.
		if (grade === null) {
			if (typedAny) void check();
		} else next();
	}

	/**
	 * Enter goes on to the next line from anywhere once the answer is shown —
	 * after a click on Check, focus is no longer in the field. A focused
	 * button keeps its own Enter.
	 */
	function onWindowKey(event: KeyboardEvent) {
		if (event.key !== 'Enter' || event.repeat || event.defaultPrevented) return;
		if ((runDone && !fix.active) || grade === null || inDialog(event.target)) return;
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, textarea, select')) return;
		event.preventDefault();
		next();
		inputEl?.focus();
	}

	function restart() {
		bag = [];
		retry = [];
		comeback = [];
		comebacks = [];
		sinceRetry = 0;
		pool = quiz.items;
		item = quiz.items[0];
		answer = '';
		grade = null;
		results = [];
		bestInRun = 0;
		earned = null;
		missed = [];
		gappedInRun = false;
		fix = newFix();
		runDone = false;
		peek = false;
		dealt = 0;
	}

	/** The words of the line, marked up — only the ones worth marking are. */
	const marks = $derived(grade?.marks ?? []);
	const isLast = $derived(fix.round ? fix.round.i + 1 >= fix.round.items.length : answered >= RUN_LENGTH);

	function startFix() {
		const first = fix.start();
		if (!first) return;
		pose(first);
		// The card mounts in place of the summary first; then the field takes focus.
		void tick().then(() => inputEl?.focus());
	}
</script>

<svelte:window onkeydown={onWindowKey} />

{#if fix.round}
	<FixStrip
		i={fix.round.i}
		n={fix.round.items.length}
		last={item ? (fix.lastTyped.get(item) ?? null) : null}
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
		{earned}
		medal={progress.medalFor(quiz.storageKeyPrefix)}
		{missed}
		{locale}
		passed={passed || fix.fixed}
		fix={fix.summary(startFix, onLearn)}
		medalRule={gappedInRun
			? t('Medals are for whole lines: turn the gaps off and a run earns one.')
			: 'Bronze for 8 of 10 heard right, silver for 9, gold for all 10.'}
	/>
{:else if item}
	<section class="card" bind:this={cardEl} use:freshen={dealt} use:shakeOn={missKey} in:rise>
		{#if item && comebacks.includes(item) && !fix.active}
			<p class="comeback"><Icon name="repeat" size="0.95em" /> {t('From last time')}</p>
		{/if}
		<div class="controls">
			<Burst trigger={burst} count={burstSize} />
			<button type="button" class="btn-ghost chip" onclick={() => play()}>
				<Icon name="play" size="0.95em" /> {t('Play')}
			</button>
			<button type="button" class="btn-ghost chip" onclick={() => play(0.6)}>
				<Icon name="slow" size="0.95em" /> {t('Slower')}
			</button>
			<button
				type="button"
				class="btn-ghost chip"
				aria-pressed={gapMode}
				disabled={grade !== null}
				title={gapMode ? t('Type the whole line') : t('Show the line with a word or two missing')}
				onclick={() => setGapMode(!gapMode)}
			>
				<Icon name="pen" size="0.95em" /> {t('With gaps')}
			</button>
			<!-- Always offered (see PassageQuiz): with the sound off, copying the
			     sentence from sight still trains its spelling. -->
			{#if grade === null}
				<button
					type="button"
					class="btn-ghost chip"
					aria-expanded={peek}
					aria-controls="dictation-transcript"
					onclick={() => (peek = !peek)}
				>
					<Icon name="book" size="0.95em" /> {peek ? t('Hide the text') : progress.showTranscripts ? t('Show the text') : t('No sound? Read the text')}
				</button>
			{/if}
			<BookChip />
			<HistoryDots {verdicts} />
		</div>

		{#if peek && grade === null}
			<p class="reveal" id="dictation-transcript" lang={locale}><GermanText text={item.text} /></p>
		{/if}

		{#if gapped && grade === null}
			<!-- The line with its gaps: type what is missing, as heard. -->
			<p class="gapline" lang={locale}>
				{#each tokens as tok, i (i)}{#if gaps.includes(i)}{tok.pre}<input
							class="gap"
							bind:this={gapEls[gaps.indexOf(i)]}
							bind:value={gapAnswers[gaps.indexOf(i)]}
							onkeydown={(e) => onGapKey(e, gaps.indexOf(i))}
							size={Math.max(tok.word.length, 4)}
							aria-label={t('Missing word {i} of {n}', { i: gaps.indexOf(i) + 1, n: gaps.length })}
							autocomplete="off"
							autocapitalize="off"
							spellcheck="false"
						/>{tok.post}{' '}{:else}{tok.pre}{tok.word}{tok.post}{' '}{/if}{/each}
			</p>
		{:else if !gapped}
			<!-- Read-only rather than disabled once answered: a disabled field
			     drops focus, and Enter would then have nowhere to go. -->
			<input
				bind:this={inputEl}
				bind:value={answer}
				onkeydown={onKey}
				enterkeyhint="go"
				readonly={grade !== null}
				aria-invalid={grade && !grade.right ? 'true' : undefined}
				aria-label={fix.round
					? t('Type what you hear, line {i} of {n}', { i: fix.round.i + 1, n: fix.round.items.length })
					: t('Type what you hear, line {i} of {n}', { i: Math.min(answered + 1, RUN_LENGTH), n: RUN_LENGTH })}
				placeholder={t('Type what you hear')}
				lang={locale}
				autocomplete="off"
				autocapitalize="sentences"
				spellcheck="false"
			/>
		{/if}

		{#if grade === null}
			<button type="button" class="btn" class:btn-ghost={!typedAny} onclick={check}>
				{#if typedAny}
					<Icon name="check" size="1em" /> {t('Check')}
				{:else}
					{t('Skip this line')} <Icon name="arrowRight" size="1em" />
				{/if}
			</button>
		{:else}
			<!-- The verdict is a grade, with the score beside it: how much of
			     the line landed, not merely whether all of it did. -->
			<p class="feedback" data-band={grade.band} in:pop={{ from: 0.88 }}>
				<Icon name={grade.right ? 'check' : 'close'} size="1.05em" />
				<span class="band">{BAND_LABELS[grade.band]}</span>
				<span class="score tnum">{grade.score}%</span>
			</p>

			<!-- The line itself is the correction: each word carries how it
			     came out, so the eye lands straight on what to fix. -->
			<p class="reveal marked" lang={locale} in:rise>
				{#each marks as mark, i (i)}
					{#if mark.state === 'extra'}
						<span class="word extra" title={t('Not in the line')}>{mark.typed}</span>
					{:else}
						<span class="word {mark.state}">
							{mark.target}
							{#if mark.state === 'slip' && mark.typed}
								<span class="was">{t('you wrote {typed}', { typed: mark.typed })}</span>
							{/if}
						</span>
					{/if}
				{/each}
				<SpeakButton text={item.text} {locale} />
			</p>
			<p class="note">{bandNote(grade.band)}</p>
			<!-- Heard it, wrote it: now say it. The mic is optional and never
			     touches the run's score. -->
			<div class="say">
				<SayIt text={item.text} {locale} where="dictation" />
			</div>
			{#if item.translation}
				<p class="translation"><EnglishLine text={item.translation} level={quiz.level} /></p>
			{/if}
			<button type="button" class="btn" onclick={next}>
				{isLast ? t('Finish the run') : t('Next line')}
				<Icon name="arrowRight" size="1em" />
			</button>
		{/if}
	</section>
{/if}

<style>
	.comeback {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		margin: 0 0 0.5rem;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.card {
		position: relative;
		padding: 1.75rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.controls {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		margin-bottom: 1.1rem;
	}
	/* The dots keep to the right end of the chip row, on their own line if it wraps. */
	.controls > :global(.dots) {
		margin-inline-start: auto;
	}

	/* A compact pill for the transport controls, sized off the button base. */
	.chip {
		padding: 0.48rem 0.95rem;
		border-radius: 6px;
		border: 1px solid var(--line-strong);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	.chip:hover {
		border-color: var(--accent);
		color: var(--accent-ink);
		transform: translateY(-1px);
	}

	input {
		width: 100%;
		padding: 0.68rem 0.9rem;
		margin-bottom: 1.1rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--bg);
		font: inherit;
		font-size: var(--step-1);
		transition:
			border-color var(--fast) var(--ease-out),
			box-shadow var(--fast) var(--ease-out);
	}

	input:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 3px var(--accent-soft);
	}

	.feedback {
		display: flex;
		align-items: center;
		gap: 0.42rem;
		margin: 0 0 0.7rem;
		font-weight: 700;
		color: var(--wrong);
	}

	/* Word for word and "nearly" are both right answers, so both read green;
	   half of it is amber — heard, not written — and the rest is a miss. */
	.feedback[data-band='perfect'],
	.feedback[data-band='close'] {
		color: var(--right);
	}

	.feedback[data-band='partial'] {
		color: var(--accent-ink);
	}

	.score {
		margin-inline-start: auto;
		font-size: var(--step--1);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}

	/* The revealed line is the answer key — set in the serif, like the prompts. */
	.chip[aria-pressed='true'] {
		border-color: var(--accent);
		background: var(--surface-alt);
		color: var(--accent-ink);
	}

	.gapline {
		margin: 0.4rem 0 0.9rem;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 2;
		color: var(--ink);
	}

	.gapline .gap {
		width: auto;
		min-width: 0;
		margin: 0 0.15em;
		padding: 0.1em 0.35em;
		border: none;
		border-bottom: 2px solid var(--accent);
		border-radius: 4px 4px 0 0;
		background: var(--surface-alt);
		font: inherit;
		color: var(--heading);
	}

	.reveal {
		margin: 0 0 0.45rem;
		max-width: none;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 600;
		color: var(--ink);
	}

	.marked {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.1rem 0.42rem;
	}

	.word {
		border-radius: var(--radius-sm);
		padding: 0 0.12rem;
	}

	/* A word that landed stays plain: only what needs attention is marked. */
	.word.slip {
		background: var(--accent-soft);
		color: var(--accent-ink);
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
	}

	.word.wrong,
	.word.miss {
		color: var(--wrong);
		text-decoration: underline wavy;
		text-underline-offset: 0.2em;
	}

	.word.extra {
		color: var(--ink-muted);
		text-decoration: line-through;
	}

	/* What they actually typed, small, right where the slip is. */
	.was {
		margin-inline-start: 0.2rem;
		font-family: inherit;
		font-size: 0.68em;
		font-weight: 600;
		font-style: italic;
		white-space: nowrap;
		opacity: 0.85;
	}

	.note,
	.translation {
		margin: 0 0 1.1rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.note {
		margin-bottom: 0.4rem;
	}
</style>
