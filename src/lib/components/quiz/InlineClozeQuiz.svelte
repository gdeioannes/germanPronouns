<script lang="ts">
	import BookChip from './BookChip.svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import { t } from '$lib/i18n/t';
	import type { QuestionRef } from '$lib/domain/forum';
	import GermanText from '../GermanText.svelte';
	// The "big text" cloze: a whole passage with inline blanks typed in place.
	//
	// These reuse `type: "reading"` in the content bundle rather than having a
	// type of their own — they are told apart by carrying `inlineBlanks` and an
	// `inlineTemplate` instead of `questions`. That's inherited from the Dart
	// app, where the same trick avoided adding a QuizKind.
	//
	// A long text runs as pages that each fit the screen (see Steps), with the
	// check as the last section.
	//
	// The medal ladder gives it three steps: every gap a choice of four (the
	// authored wrong options beside the answer), every gap typed with its
	// hint, or typed with no hint at all. Four in five right on a step passes
	// it and, the first time, earns its medal.
	import Burst from '../Burst.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import EnglishToggle from '../EnglishToggle.svelte';
	import EnglishPanel from '../EnglishPanel.svelte';
	import Sheet from '../Sheet.svelte';
	import SpeakButton from '../SpeakButton.svelte';
	import Steps, { type StepMark } from './Steps.svelte';
	import { pop } from '$lib/motion';
	import { matchesAccepted } from '$lib/domain/answers';
	import { seededShuffle } from '$lib/domain/lesson';
	import { LADDER_PASS, RUN_LENGTH, TIER_LABELS } from '$lib/domain/progress';
	import { LadderRun, type ClimbOffer } from '$lib/state/ladderRun.svelte';
	import MedalLadder from './MedalLadder.svelte';
	import RibbonBadge from '../RibbonBadge.svelte';
	import { paginateCloze, type ClozePart } from '$lib/domain/paginate';
	import { clozeMisses } from '$lib/domain/clozeReview';
	import { gapCategory } from '$lib/domain/worksheet';
	import { fitOnResize, fitPages, type PageFit } from './fit';
	import { tick, untrack } from 'svelte';
	import { progress } from '$lib/state/progress.svelte';
	import { announce } from '$lib/a11y.svelte';
	import { clearSpot, loadSpot, saveSpot } from '$lib/state/resume';
	import type { InlineBlank, InlineClozeQuiz } from '$lib/content/types';

	let {
		quiz,
		locale,
		onFinish,
		onQuestion,
		onTryAgain,
		onClimbOffer
	}: {
		quiz: InlineClozeQuiz;
		locale: string;
		onFinish: (passed: boolean, correct: number, total: number) => void;
		/** Which page of gaps is on screen, for "Report a problem". */
		onQuestion?: (q: QuestionRef | null) => void;
		/** Starts the exercise afresh, as the finish bar's "Try again" does. */
		onTryAgain?: () => void;
		/** A checked text's next medal, for the finish bar's "Try for silver". */
		onClimbOffer?: (offer: ClimbOffer | null) => void;
	} = $props();

	/**
	 * Splits the template on its `{{n}}` markers into alternating literal text
	 * and blank indices, so the passage renders as one flowing paragraph with
	 * inputs sitting inside it.
	 */
	const parts = $derived.by(() => {
		const out: ClozePart[] = [];
		const pattern = /\{\{(\d+)\}\}/g;
		let last = 0;
		let match: RegExpExecArray | null;
		while ((match = pattern.exec(quiz.inlineTemplate)) !== null) {
			if (match.index > last) {
				out.push({ text: quiz.inlineTemplate.slice(last, match.index) });
			}
			out.push({ blank: Number(match[1]) });
			last = match.index + match[0].length;
		}
		if (last < quiz.inlineTemplate.length) {
			out.push({ text: quiz.inlineTemplate.slice(last) });
		}
		return out;
	});

	/** Characters per page for a 390×844 phone; measured to fit (see fit.ts). */
	const BASE_BUDGET = 320;
	let fit = $state<PageFit>({ budget: BASE_BUDGET, lineWidth: 0 });
	/** The passage as screen-sized pages; a blank weighs its answer plus hint. */
	const pages = $derived(paginateCloze(parts, fit.budget, 24, fit.lineWidth || undefined));

	let root = $state<HTMLElement>();
	$effect(() => {
		if (!root) return;
		quiz.id;
		const el = root;
		return fitOnResize(() =>
			fitPages(el, '.cloze', (f) => (fit = f))
		);
	});

	// Re-paging (a resize) moves the check section: keep it in view if it was.
	let seenPages = -1;
	$effect(() => {
		const now = pages.length;
		untrack(() => {
			if (seenPages >= 0 && now !== seenPages) {
				index = index >= seenPages ? now : Math.min(index, now - 1);
			}
			seenPages = now;
		});
	});
	/** Which blanks sit on each page. */
	const pageBlanks = $derived(
		pages.map((page) => page.flatMap((part) => ('blank' in part ? [part.blank] : [])))
	);

	// Empty from the first render on: the ladder counts right answers, so the
	// check runs on the server too.
	let answers = $state<string[]>(untrack(() => quiz.inlineBlanks.map(() => '')));
	let checked = $state(false);
	let index = $state(0);

	/** The ladder, easiest first: the step's index is its medal's. */
	const STEPS = [
		{ label: t('Choose'), hint: t('pick each gap from four.') },
		{ label: t('Type'), hint: t('type each gap, with its hint.') },
		{ label: t('No help'), hint: t('type each gap from its bare word, with no grammar note.') }
	];
	const run = new LadderRun(untrack(() => quiz.storageKeyPrefix), STEPS);
	$effect(() => {
		quiz.id;
		untrack(() => void run.open());
	});
	/** The share of gaps right that passes a step: the drills' eight in ten. */
	const PASS_SHARE = LADDER_PASS / RUN_LENGTH;

	/**
	 * A gap's four choices for the choose step, in a seeded order: the
	 * authored wrong options, or else other gaps' answers from the passage.
	 */
	function choicesFor(i: number): string[] {
		const blank = quiz.inlineBlanks[i];
		const right = new Set(accepted(blank).map((a) => a.toLowerCase()));
		let wrong = (blank.kind === 'select' ? (blank.options ?? []).filter((o) => o !== blank.answer) : (blank.options ?? []))
			.filter((o) => !right.has(o.toLowerCase()));
		if (wrong.length < 3) {
			const others = seededShuffle(
				quiz.inlineBlanks.map((b) => b.answer).filter((a) => !right.has(a.toLowerCase())),
				`${quiz.id}#${i}`
			);
			wrong = [...new Set([...wrong, ...others])];
		}
		return seededShuffle([blank.answer, ...wrong.slice(0, 3)], `${quiz.id}|${i}`);
	}
	const choices = $derived(quiz.inlineBlanks.map((_, i) => choicesFor(i)));

	// The page of gaps on screen, named by the gaps it holds, for a report.
	$effect(() => {
		const blanks = pageBlanks[index];
		if (!blanks) {
			onQuestion?.(null);
			return;
		}
		const gaps = blanks.map((b) => quiz.inlineBlanks[b]?.answer).filter(Boolean).join(', ');
		onQuestion?.({ number: index + 1, total: pages.length, text: gaps ? `Gaps: ${gaps}` : t('Page') });
	});

	/** False until a saved spot has been looked for, so a fresh start never overwrites it. */
	let restored = false;

	// Reset when the component is reused for a different quiz, then bring back
	// what the learner had typed on a visit they left part-way, on the page
	// with the first empty gap.
	$effect(() => {
		const id = quiz.id;
		retry();
		restored = false;
		void loadSpot<{ answers: string[] }>(quiz.storageKeyPrefix).then((spot) => {
			if (id !== quiz.id) return;
			const saved = spot?.answers;
			if (Array.isArray(saved) && saved.length === quiz.inlineBlanks.length && saved.some((a) => a?.trim())) {
				answers = saved.map((a) => (typeof a === 'string' ? a : ''));
				const firstEmpty = answers.findIndex((a) => !a.trim());
				const page = firstEmpty < 0 ? pages.length : pageBlanks.findIndex((blanks) => blanks.includes(firstEmpty));
				index = Math.max(0, page);
			}
			restored = true;
		});
	});

	// Typed answers are saved as they change, until they are checked.
	$effect(() => {
		const typed = $state.snapshot(answers);
		if (!restored || checked) return;
		if (typed.some((a) => a.trim())) saveSpot(quiz.storageKeyPrefix, { answers: typed });
	});
	let showTranslation = $state(false);

	function accepted(blank: InlineBlank): string[] {
		return [blank.answer, ...(blank.accepted ?? [])];
	}

	const results = $derived(
		quiz.inlineBlanks.map((blank, i) =>
			matchesAccepted(answers[i] ?? '', accepted(blank), progress.relaxedCorrection, quiz.strictDiacritics === true)
		)
	);
	const correctCount = $derived(results.filter(Boolean).length);
	const total = $derived(quiz.inlineBlanks.length);
	// Same bar as the other passage quizzes: two thirds right marks it done.
	const passed = $derived(correctCount / total >= 2 / 3);
	/** Four in five: the step's medal. */
	const stepPassed = $derived(correctCount / total >= PASS_SHARE);
	const allFilled = $derived(answers.every((a) => a.trim().length > 0));

	const count = $derived(pages.length + 1);
	const labels = $derived([
		...pages.map((_, i) => (pages.length > 1 ? t('Text {n}', { n: i + 1 }) : t('Text'))),
		t('Check')
	]);
	const marks = $derived<StepMark[]>([
		...pageBlanks.map((blanks): StepMark => {
			if (checked) return blanks.every((b) => results[b]) ? 'right' : 'wrong';
			return blanks.length && blanks.every((b) => answers[b]?.trim()) ? 'done' : null;
		}),
		null
	]);
	const filledCount = $derived(answers.filter((a) => a.trim().length > 0).length);

	/** The correction: every missed gap in its sentence, with why. */
	const misses = $derived(
		checked ? clozeMisses(quiz.inlineTemplate, quiz.inlineBlanks, answers, results) : []
	);
	let showCorrected = $state(false);
	/** Which German reasons in the correction show their English, by gap. */
	let whyEnOpen = $state<Record<number, boolean>>({});

	/** The result panel: the Check button it replaces held focus. */
	let resultEl = $state<HTMLElement>();

	function check() {
		checked = true;
		clearSpot(quiz.storageKeyPrefix);
		// Every gap into the history, each under its own key: the weak-spot sheet
		// and the review schedule read big texts the way they read drills.
		void progress.recordPassage(
			quiz.storageKeyPrefix,
			results.map((correct, i) => ({ correct, categoryLabel: gapCategory(i) }))
		);
		onFinish(passed, correctCount, total);
		announce(
			t('{n} of {total} correct', { n: correctCount, total }) + '. ' + (passed ? t('Passed.') : t('Not quite yet: two thirds right passes.'))
		);
		// After the page's own finish, so the medal's stamp is the one that shows.
		if (stepPassed) void run.pass(t("{n} of {total} on {step}", { n: correctCount, total, step: STEPS[run.step].label }));
		void tick().then(() => resultEl?.focus({ preventScroll: true }));
	}

	/** A new step: the passage starts over, answered its way. */
	function setStep(to: number) {
		if (to === run.step) return;
		run.setStep(to);
		retry();
	}

	/** The step above this one, once this one's medal is won. */
	const up = $derived(run.nextUp);

	// A checked text tells the page which medal is next, so its finish bar
	// offers that instead of the same step again.
	$effect(() => onClimbOffer?.(checked ? run.offer(onTryAgain) : null));

	function retry() {
		answers = quiz.inlineBlanks.map(() => '');
		checked = false;
		index = 0;
	}

	/** Enter jumps to the page's next gap, and from its last to the next page. */
	function onKey(event: KeyboardEvent, page: number, blank: number) {
		if (event.key !== 'Enter') return;
		event.preventDefault();
		const at = pageBlanks[page].indexOf(blank);
		const field = (event.currentTarget as HTMLElement)
			.closest('.cloze')
			?.querySelectorAll<HTMLInputElement>('input')[at + 1];
		if (field) field.focus();
		else index = page + 1;
	}
</script>

<div class="ladder-row">
	<MedalLadder
		steps={STEPS}
		record={run.record}
		active={run.step}
		right={checked ? correctCount : 0}
		onpick={setStep}
	/>
	<BookChip compact />
</div>

<div class="reading-fit" bind:this={root}>
<Steps {count} bind:index {labels} {marks}>
	{#snippet step(p)}
		{#if p < pages.length}
			<article class="passage" class:pictured={quiz.image && p === 0}>
				{#if quiz.image && p === 0}
					<!-- The scene sets the stage; the page budget is measured below it. -->
					<img class="scene" src="/img/{quiz.image}.webp" alt="" width="1024" height="768" />
				{/if}
				<header>
					<h2>{quiz.passageTitle}</h2>
					<SpeakButton text={quiz.passage} {locale} label={t('Play the passage')} />
					{#if quiz.passageTranslation}
						<button type="button" class="reading-chip" onclick={() => (showTranslation = true)}>
							{t('Translation')}
						</button>
					{/if}
				</header>

				<p class="cloze" lang={locale}>
					{#each pages[p] as part, i (i)}
						{#if 'text' in part}<GermanText text={part.text} help={run.step !== 2 || checked} />{:else}
							{@const blank = quiz.inlineBlanks[part.blank]}
							<span class="slot">
								{#if run.step === 0}
									<select
										bind:value={answers[part.blank]}
										disabled={checked}
										class:right={checked && results[part.blank]}
										class:wrong={checked && !results[part.blank]}
										aria-label={t('Gap {i} of {n}', { i: part.blank + 1, n: total })}
									>
										<option value="" disabled>…</option>
										{#each choices[part.blank] as option (option)}
											<option value={option}>{option}</option>
										{/each}
									</select>
								{:else}
								<input
									bind:value={answers[part.blank]}
									onkeydown={(event) => onKey(event, p, part.blank)}
									enterkeyhint="next"
									disabled={checked}
									class:right={checked && results[part.blank]}
									class:wrong={checked && !results[part.blank]}
									aria-invalid={checked && !results[part.blank] ? 'true' : undefined}
									size={Math.max(blank.answer.length, 4)}
									aria-label={t('Gap {i} of {n}', { i: part.blank + 1, n: total })}
									aria-describedby={!checked && ((blank.hint && run.step === 1) || (blank.cue && run.step === 2)) ? `${quiz.id}-hint-${part.blank}` : undefined}
									autocomplete="off"
									autocapitalize="off"
									spellcheck="false"
								/>
								{/if}
								{#if checked && !results[part.blank]}
									<span class="fix"><span class="sr-only" lang={lang.current}>{t('Correct answer:')} </span>{blank.answer}</span>
								{/if}
								{#if !checked && blank.hint && run.step === 1}
									<span class="hint" id="{quiz.id}-hint-{part.blank}">{blank.hint}</span>
								{:else if !checked && blank.cue && run.step === 2}
									<!-- No help still names what the gap asks for (the lemma, a
									     gloss): the step drops the grammar note, not the question. -->
									<span class="hint" id="{quiz.id}-hint-{part.blank}">{blank.cue}</span>
								{/if}
							</span>
						{/if}
					{/each}
				</p>
			</article>
		{:else}
			<div class="reading-check" class:reviewing={misses.length > 0} tabindex="-1" data-focus-target bind:this={resultEl}>
				{#if checked}
					<Burst trigger={passed ? 1 : 0} count={26} />
					<p class="reading-verdict" class:pass={passed} in:pop={{ from: 0.9 }}>
						<Icon name={passed ? 'trophy' : 'close'} size="1.3em" />
						<span class="tnum">{t('{n} of {total} correct', { n: correctCount, total })}</span>
					</p>
					<p class="reading-sub">
						{passed ? t('Passed — well done.') : t('Not quite yet: two thirds right passes.')}
					</p>
					{#if up !== null}
						<!-- This step's medal is won: the next one up, one tap away. -->
						<div class="climb">
							<p>
								<RibbonBadge tier={up === 1 ? 'silver' : 'gold'} width={12} />
								<span><strong>{TIER_LABELS[up === 1 ? 'silver' : 'gold']} is next:</strong> {STEPS[up].hint}</span>
							</p>
							{#if !passed}
								<!-- A pass brings up the page's finish bar, which offers it. -->
								<button type="button" class="btn" onclick={() => setStep(up!)}>
									Try for {up === 1 ? 'silver' : 'gold'}
								</button>
							{/if}
						</div>
					{:else if !stepPassed}
						<p class="reading-sub">
							{t('{n} of {total} right on {step} earns its medal.', { n: Math.ceil(PASS_SHARE * total), total, step: t(STEPS[run.step].label) })}
						</p>
					{/if}
					<div class="actions">
						{#if !passed || !stepPassed}
							<button type="button" class="btn" class:btn-ghost={up !== null} onclick={retry}>
								<Icon name="repeat" size="1em" /> {t('Try again')}
							</button>
						{/if}
						{#if misses.length}
							<button type="button" class="btn btn-ghost" onclick={() => (showCorrected = true)}>
								<Icon name="book" size="1em" /> {t('Read the corrected text')}
							</button>
						{/if}
					</div>
					{#if misses.length}
						<!-- The correction, under the score and the buttons: a miss in its
						     own sentence, what was written struck through beside the answer,
						     and why — so a bad score is something to learn from. It is part
						     of the page, not a box of its own: one scrollbar, not two. -->
						<section class="review" aria-labelledby="{quiz.id}-review">
							<h3 class="review-title" id="{quiz.id}-review">{t('Your mistakes ({n})', { n: misses.length })}</h3>
							<ol class="misses">
								{#each misses as miss (miss.index)}
									<li class="miss">
										<p class="miss-line" lang={locale}>
											{miss.before}
											{#if miss.given}<s class="given"><span class="sr-only" lang={lang.current}>{t('You wrote:')} </span>{miss.given}</s>{:else}<span class="given empty" lang={lang.current}>empty</span>{/if}
											<strong class="answer"><span class="sr-only" lang={lang.current}>{t('Correct:')} </span>{miss.answer}</strong>{miss.after}
										</p>
										{#if miss.why}
											{#if miss.whyEn}
												<!-- From B1 the reason is German, its English behind the button. -->
												<div class="miss-why-row">
													<p class="miss-why" lang={locale}>{miss.why}</p>
													<EnglishToggle bind:open={whyEnOpen[miss.index]} />
												</div>
												{#if whyEnOpen[miss.index]}<EnglishPanel lines={[miss.whyEn]} />{/if}
											{:else}
												<p class="miss-why" lang={lang.current}>{miss.why}</p>
											{/if}
										{:else if miss.hint}
											<p class="miss-why">{miss.hint}</p>
										{/if}
									</li>
								{/each}
							</ol>
						</section>
					{/if}
				{:else}
					<p class="reading-verdict neutral tnum">{t('{n} of {total} gaps filled', { n: filledCount, total })}</p>
					<!-- Checkable at any point: an empty gap simply counts as wrong
					     and gets its correction like any other miss. -->
					<button type="button" class="btn" onclick={check}>
						<Icon name="check" size="1em" /> {t('Check the text')}
					</button>
					{#if !allFilled}
						<p class="reading-sub">{t('Empty gaps count as wrong — you\'ll see their answers.')}</p>
					{/if}
				{/if}
			</div>
		{/if}
	{/snippet}
</Steps>
</div>

<!-- The whole text the right way, the gaps that were missed marked. -->
<Sheet bind:open={showCorrected} title={t('The corrected text')} id="corrected-{quiz.id}">
	<div class="corrected-head">
		<SpeakButton text={quiz.passage} {locale} label={t('Play the corrected text')} />
	</div>
	<p class="corrected" lang={locale}>{#each parts as part, i (i)}{#if 'text' in part}{part.text}{:else}<strong
				class="filled"
				class:missed={!results[part.blank]}>{quiz.inlineBlanks[part.blank].answer}</strong
			>{/if}{/each}</p>
</Sheet>

{#if quiz.passageTranslation}
	<Sheet bind:open={showTranslation} title={t('Translation')} id="translation-{quiz.id}">
		<p class="reading-translation">{quiz.passageTranslation}</p>
	</Sheet>
{/if}

<style>
	.passage {
		flex: 1;
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.passage header {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-bottom: 0.75rem;
	}

	.passage h2 {
		margin: 0;
		font-size: var(--step-1);
	}

	/* The first page carries the exercise's photo, on the card's own white. */
	.scene {
		display: block;
		border-radius: 6px;
		width: min(100%, 22rem);
		height: auto;
		max-height: min(11rem, 24dvh);
		margin: -0.25rem auto 0.8rem;
		object-fit: cover;
		user-select: none;
		-webkit-user-drag: none;
	}

	/* The cloze is a reading passage with holes in it: serif, and leaded wide
	   enough for a gap and its hint to sit between two lines of prose. */
	.cloze {
		margin: 0;
		max-width: var(--measure);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-variation-settings: 'opsz' 16;
		line-height: 2.4;
		white-space: pre-wrap;
		color: var(--ink);
	}

	/* A column: the gap, then its hint underneath. Both are in normal flow, so
	   a long hint makes its own slot taller instead of being absolutely
	   positioned and landing on top of the line above. `vertical-align:
	   baseline` on an inline-flex box takes the baseline of its FIRST item —
	   the input — so the gap still sits on the sentence's baseline while the
	   hint hangs below it. */
	.slot {
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		vertical-align: baseline;
		white-space: normal;
	}

	/* With a correction on it the check page starts at the top and grows:
	   the section scrolls as a whole, so there is one scrollbar. */
	.reading-check.reviewing {
		margin: 0;
		padding-bottom: 1rem;
		gap: 0.75rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.6rem;
	}

	.review {
		width: min(100%, 36rem);
		text-align: start;
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		background: var(--surface);
	}

	.review-title {
		margin: 0;
		padding: 0.6rem 0.9rem;
		border-bottom: 1px solid var(--line);
		font-size: var(--step-0);
		color: var(--heading);
	}

	.misses {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.miss {
		padding: 0.65rem 0.9rem;
	}

	.miss + .miss {
		border-top: 1px solid var(--line);
	}

	.miss-line {
		margin: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-0);
		line-height: 1.5;
		color: var(--ink);
	}

	.given {
		color: var(--wrong);
		text-decoration-thickness: 2px;
	}

	.given.empty {
		font-family: 'Inter Variable', 'Inter', sans-serif;
		font-size: 0.8em;
		font-style: italic;
	}

	.answer {
		padding: 0 0.2em;
		border-radius: 4px;
		background: var(--right-bg);
		color: var(--right);
	}

	.miss-why-row {
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
	}
	.miss-why-row .miss-why {
		flex: 1;
	}
	.miss-why {
		margin: 0.25rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.corrected-head {
		display: flex;
		margin-bottom: 0.5rem;
	}

	.corrected {
		margin: 0;
		max-width: var(--measure);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.7;
		white-space: pre-wrap;
		color: var(--ink);
	}

	.filled {
		color: var(--right);
	}

	.filled.missed {
		padding: 0 0.15em;
		border-radius: 4px;
		background: var(--right-bg);
		box-shadow: inset 0 -2px 0 var(--right);
	}

	.ladder-row {
		display: flex;
		margin-bottom: 0.6rem;
	}

	.climb {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.6rem 1rem;
		margin: 0.4rem 0 0.8rem;
		padding: 0.75rem 0.95rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface-alt);
	}

	.climb p {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin: 0;
	}

	/* The choose step's gap: a dropdown set in the passage's own type. */
	.slot select {
		padding: 0.05em 0.25em;
		border: 0;
		border-bottom: 2px solid var(--accent);
		border-radius: 5px 5px 0 0;
		background: var(--surface-alt);
		font: inherit;
		font-size: 0.95em;
		color: var(--ink);
	}

	.slot select.right {
		border-bottom-color: var(--right);
		background: var(--right-bg);
		color: var(--right);
	}

	.slot select.wrong {
		border-bottom-color: var(--wrong);
		background: var(--wrong-bg);
		color: var(--wrong);
	}

	.slot input {
		min-width: 4ch;
		padding: 0.1rem 0.4rem;
		border: 0;
		border-bottom: 2px solid var(--accent);
		border-radius: 4px 4px 0 0;
		background: var(--surface-alt);
		font: inherit;
		font-size: 0.94em;
		text-align: center;
		transition:
			background var(--fast) var(--ease-out),
			border-color var(--fast) var(--ease-out);
	}

	.slot input:focus {
		outline: none;
		background: var(--accent-soft);
		/* A heavier, darker underline: the tint alone is too faint to find. */
		border-bottom-color: var(--accent-ink);
		box-shadow: inset 0 -2px 0 var(--accent-ink);
	}

	.slot input.right {
		border-bottom-color: var(--right);
		background: var(--right-bg);
	}

	.slot input.wrong {
		border-bottom-color: var(--wrong);
		background: var(--wrong-bg);
	}

	/* Hints run long — "nett · ... Nachbarn (Akk, Plural, kein Artikel)" — so
	   they wrap within a sane measure rather than running under the neighbouring
	   words. Sans-serif and small, to read as an annotation on the prose. */
	.fix,
	.hint {
		max-width: 18ch;
		font-family: 'Inter Variable', 'Inter', sans-serif;
		font-size: 0.66rem;
		line-height: 1.25;
		text-align: center;
		text-wrap: balance;
	}

	/* The right answer under a missed gap: a green pill at reading size, so
	   the correction is the first thing the eye finds, not a footnote. */
	.fix {
		max-width: none;
		margin-top: 0.15rem;
		padding: 0.08rem 0.5rem 0.12rem;
		border: 1px solid color-mix(in srgb, var(--right) 45%, transparent);
		border-radius: 999px;
		background: var(--right-bg);
		font-size: 0.85rem;
		font-weight: 700;
		line-height: 1.3;
		white-space: nowrap;
		color: var(--right);
		animation: reveal 260ms var(--ease-out) both;
	}

	.fix::before {
		content: '✓ ' / '';
		font-weight: 800;
	}

	@keyframes reveal {
		from {
			opacity: 0;
			transform: translateY(-3px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.hint {
		color: var(--ink-muted);
	}

	@media (max-width: 36rem) {
		.passage {
			padding: 1rem 1.05rem;
		}
		.cloze {
			font-size: var(--step-0);
			line-height: 2.3;
		}
	}
</style>
