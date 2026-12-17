<script lang="ts">
	import BookChip from './BookChip.svelte';
	import { t } from '$lib/i18n/t';
	import type { QuestionRef } from '$lib/domain/forum';
	// Listen and repeat. Speech recognition is *optional* by design: it is
	// Chrome-leaning on the web and absent in some browsers entirely, so the
	// quiz never demands a pass. It does ask for the phrase to be said: Next
	// opens once it passes, or after TRIES tries (a wrong one and one where
	// nothing was heard both count). Where there is no microphone or no
	// recognition it opens anyway, so this quiz can sit in a gated chain
	// without trapping anyone. The microphone itself
	// is the shared SayIt control: word-by-word marks where recognition
	// exists, record-and-compare everywhere else. A phrase said at PASS_MARK
	// or better counts as passed, and the last screen adds them up.
	import Burst from '../Burst.svelte';
	import { inDialog } from './keys';
	import Icon from '$lib/icons/Icon.svelte';
	import SpeakButton from '../SpeakButton.svelte';
	import SayIt from '../SayIt.svelte';
	import RunTracker from './RunTracker.svelte';
	import GermanText from '../GermanText.svelte';
	import EnglishLine from '$lib/components/EnglishLine.svelte';
	import { freshen, pop, rise } from '$lib/motion';
	import { tts } from '$lib/services/speech';
	import { clearSpot, loadSpot, saveSpot } from '$lib/state/resume';
	import type { SpokenGrade } from '$lib/domain/spokenWords';
	import type { SpeakRepeatQuiz } from '$lib/content/types';

	let {
		quiz,
		locale,
		onFinish,
		onQuestion
	}: {
		quiz: SpeakRepeatQuiz;
		locale: string;
		onFinish: () => void;
		/** Which phrase is up, for "Report a problem". */
		onQuestion?: (q: QuestionRef | null) => void;
	} = $props();

	let index = $state(0);
	let done = $state(false);
	const total = $derived(quiz.phrases.length);
	/** Phrase number → passed, for every phrase the microphone graded. */
	let results = $state<Record<number, boolean>>({});
	const graded = $derived(Object.keys(results).length);
	const passed = $derived(Object.values(results).filter(Boolean).length);

	/** The numbered line: green passed, red not yet, grey never graded. */
	const marks = $derived(
		Array.from({ length: total }, (_, i) => (i in results ? (results[i] ? ('right' as const) : ('wrong' as const)) : null))
	);

	/** One good attempt is enough: a later slip does not take the pass back. */
	function onSaid(grade: SpokenGrade | null, how: 'heard' | 'recorded' | 'nothing') {
		if (how === 'recorded') recorded = true;
		else noMic = false;
		// Out of tries: more practice is welcome, the mark stands.
		if (tries >= TRIES && !results[index]) return;
		if (how !== 'recorded' && !grade?.ok) tries += 1;
		if (!grade) return;
		results[index] = results[index] || grade.ok;
		saveSpot(quiz.storageKeyPrefix, spot());
	}

	/** This phrase was said, but nothing here can grade it. */
	let recorded = $state(false);
	/** Tries on this phrase that did not pass. */
	let tries = $state(0);
	/** There is no microphone to speak into, for any phrase. */
	let noMic = $state(false);
	const TRIES = 3;
	const mayGoOn = $derived(results[index] === true || recorded || noMic || tries >= TRIES);
	/** What to do before (or instead of) going on; null once the phrase passed. */
	const hint = $derived.by(() => {
		if (results[index] || recorded || noMic) return null;
		if (tries === 0) return t('Tap “Say it” and say the phrase to go on.');
		if (tries < TRIES) return t('Not yet. Say it again: try {i} of {n}.', { i: tries + 1, n: TRIES });
		return t('That was the last try. Go on to the next phrase.');
	});

	$effect(() => {
		index;
		recorded = false;
		tries = 0;
	});

	const spot = () => ({ index, results: $state.snapshot(results) });

	const phrase = $derived(quiz.phrases[index]);

	$effect(() => {
		onQuestion?.(phrase ? { number: index + 1, total, text: phrase.text } : null);
	});

	// Reset when the component is reused for a different quiz, then carry on
	// from the phrase the learner stopped at, if they left part-way.
	$effect(() => {
		const id = quiz.id;
		restart();
		void loadSpot<{ index: number; results?: Record<number, boolean> }>(quiz.storageKeyPrefix).then((spot) => {
			if (!spot || id !== quiz.id || index !== 0) return;
			if (spot.index > 0 && spot.index < quiz.phrases.length) index = spot.index;
			if (graded === 0) results = spot.results ?? {};
		});
	});

	$effect(() => {
		if (phrase && !done) tts.speak(phrase.text, { locale });
	});

	function next() {
		if (!mayGoOn) return;
		if (index + 1 >= total) {
			done = true;
			clearSpot(quiz.storageKeyPrefix);
			// Every phrase said is completion, whatever passed: no gate.
			onFinish();
			return;
		}
		index += 1;
		saveSpot(quiz.storageKeyPrefix, spot());
	}

	/** Enter goes on to the next phrase; a focused button keeps its own Enter. */
	function onWindowKey(event: KeyboardEvent) {
		if (event.key !== 'Enter' || event.repeat || event.defaultPrevented || done) return;
		if (inDialog(event.target)) return;
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, textarea, select')) return;
		event.preventDefault();
		next();
	}

	function restart() {
		index = 0;
		done = false;
		results = {};
		recorded = false;
		tries = 0;
	}
</script>

<svelte:window onkeydown={onWindowKey} />

<RunTracker
	results={marks}
	{total}
	at={done ? total : index}
	label={t('Phrase {i} of {n}', { i: index + 1, n: total })}
	streak={0}
	best={0}
	showStreak={false}
/>

{#if done}
	<section class="card" in:pop>
		<Burst trigger={1} count={30} />
		<p class="verdict pass">
			<Icon name="trophy" size="1.1em" />
			{#if graded}
				{t('{n} of {total} phrases passed.', { n: passed, total })}
			{:else}
				{t('All {total} phrases practised.', { total })}
			{/if}
		</p>
		<button class="btn" onclick={restart}>
			<Icon name="repeat" size="1em" /> {t('Go again')}
		</button>
	</section>
{:else if phrase}
	<section class="card" use:freshen={index} in:rise>
		<BookChip float />
		<p class="phrase" lang={locale}>
			<GermanText text={phrase.text} />
			<SpeakButton text={phrase.text} {locale} />
		</p>
		{#if phrase.translation}
			<p class="translation"><EnglishLine text={phrase.translation} level={quiz.level} /></p>
		{/if}

		<div class="controls">
			<button class="chip" onclick={() => tts.speak(phrase.text, { locale })}>
				<Icon name="play" size="0.95em" /> {t('Hear it')}
			</button>
			<button class="chip" onclick={() => tts.speak(phrase.text, { locale, rate: 0.6 })}>
				<Icon name="slow" size="0.95em" /> {t('Slower')}
			</button>
		</div>

		<div class="say">
			<SayIt text={phrase.text} {locale} where="repeat" onresult={onSaid} onunable={() => (noMic = true)} />
		</div>

		<p class="hint" id="say-first" role="status">{hint ?? ''}</p>
		<button class="btn" onclick={next} disabled={!mayGoOn} aria-describedby={mayGoOn ? undefined : 'say-first'}>
			{index + 1 >= total ? t('Finish') : t('Next phrase')}
			<Icon name="arrowRight" size="1em" />
		</button>
	</section>
{/if}

<style>
	.card {
		position: relative;
		padding: 1.75rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	/* The phrase is the whole exercise — set it large, in the serif. */
	.phrase {
		margin: 0;
		max-width: none;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-3);
		font-variation-settings: 'opsz' 32;
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.012em;
		color: var(--heading);
	}

	.translation {
		margin: 0.35rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin: 1.4rem 0 1.1rem;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.48rem 0.95rem;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	.chip:hover:not(:disabled) {
		border-color: var(--accent);
		color: var(--accent-ink);
		transform: translateY(-1px);
	}

	.say {
		margin: 0 0 1.1rem;
	}

	.hint:empty {
		margin: 0;
	}

	.hint {
		margin: 0 0 0.6rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.verdict {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin: 0 0 1.1rem;
		font-size: var(--step-1);
		font-weight: 700;
	}

	.verdict.pass {
		color: var(--right);
	}
</style>
