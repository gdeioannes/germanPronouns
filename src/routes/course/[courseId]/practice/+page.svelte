<script lang="ts">
	// "Practice made for you": one round at a time (?set=mistakes), or the list
	// of them. Opened from the board on the home page.
	import Seo from '$lib/components/Seo.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import PageHelp from '$lib/components/PageHelp.svelte';
	import SpeakButton from '$lib/components/SpeakButton.svelte';
	import PracticeRound, { type Outcome } from '$lib/components/board/PracticeRound.svelte';
	import RoundList from '$lib/components/board/RoundList.svelte';
	import { buildRounds, orderRounds, ROUND_IDS, type PracticeItem, type PracticeRound as Round, type RoundId } from '$lib/domain/practiceRounds';
	import { fullForm } from '$lib/domain/flashcards';
	import { roundText } from '$lib/domain/roundText';
	import { filledSentence, forSpeech, revealedParts } from '$lib/domain/spoken';
	import { loadLearnerRoute, loadPractice, markRound, roundLog } from '$lib/state/learner';
	import { ENGLISH_COURSE } from '$lib/i18n/paths';
	import { enHref } from '$lib/i18n/tes';
	import { t } from '$lib/i18n/t';
	import { lang } from '$lib/i18n/lang.svelte';
	import { celebrate } from '$lib/motion/fx.svelte';
	import { playSound } from '$lib/services/sounds';
	import { track } from '$lib/services/analytics';
	import { afterNavigate } from '$app/navigation';
	import { tick, untrack } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const english = $derived(data.courseId === ENGLISH_COURSE);
	const here = $derived(english ? enHref(`/course/${data.courseId}/practice`) : `/course/${data.courseId}/practice`);
	const home = $derived(english ? enHref('/ingles') : '/');
	const hrefOf = (id: string) => `${here}?set=${id}`;

	let phase = $state<'loading' | 'ready' | 'failed'>('loading');
	let rounds = $state.raw<(Round & { doneToday: boolean })[]>([]);
	let asked = $state<RoundId | null>(null);
	let playing = $state.raw<Round | null>(null);
	let outcomes = $state.raw<Outcome[] | null>(null);
	let attempt = $state(0);
	let doneEl = $state<HTMLElement>();

	async function refresh() {
		const learner = await loadLearnerRoute(data.courseId);
		rounds = orderRounds(buildRounds(await loadPractice(data.courseId, learner)), await roundLog(data.courseId));
	}

	/** Opens the round the address asks for. The last call wins: a remount and a navigation can overlap. */
	let opening = 0;
	async function openRound() {
		const mine = ++opening;
		const set = new URLSearchParams(location.search).get('set');
		asked = ROUND_IDS.find((id) => id === set) ?? null;
		outcomes = null;
		playing = null;
		try {
			await refresh();
			if (mine !== opening) return;
			playing = rounds.find((r) => r.id === asked) ?? null;
			attempt += 1;
			phase = 'ready';
			if (playing) track('practice_round', { course: data.courseId, set: playing.id, action: 'start', items: playing.items.length });
		} catch (cause) {
			console.error('[practice]', cause);
			phase = 'failed';
		}
	}
	// On mount, and again when the language is known: a page opened by its
	// address mounts before the root layout applies the learner's language,
	// and the round's translations are read while it is built.
	$effect(() => {
		void lang.current;
		untrack(() => void openRound());
	});
	afterNavigate(({ type }) => {
		if (type !== 'enter') void openRound();
	});

	async function finished(result: Outcome[]) {
		const round = playing!;
		outcomes = result;
		const right = result.filter((o) => o.first).length;
		if (right === result.length) celebrate(english ? 'Well done!' : undefined);
		else playSound('complete');
		track('practice_round', { course: data.courseId, set: round.id, action: 'done', items: result.length, right });
		await markRound(data.courseId, round.id);
		// The offers below are made from the answers just given.
		await refresh();
		await tick();
		doneEl?.focus();
	}

	const right = $derived(outcomes?.filter((o) => o.first).length ?? 0);
	const slips = $derived(outcomes?.filter((o) => !o.first).map((o) => o.item) ?? []);
	const offers = $derived(rounds.filter((r) => !r.doneToday));
	const answerOf = (item: PracticeItem) =>
		item.kind === 'sentence' ? filledSentence(item.sentence.sentence, revealedParts(item.sentence, item.quiz.strictDiacritics === true)) : fullForm(item.card);
	// Some translations carry the gap too; beside the finished sentence that only confuses.
	const meaningOf = (item: PracticeItem) => {
		const text = item.kind === 'sentence' ? item.sentence.english : item.card.en;
		return text?.includes('__') ? '' : text;
	};
	const title = $derived(playing ? roundText(playing, data.courseId).title : t('Practice made for you'));
</script>

<Seo title="Practice made for you — Language Quiz" description="Short practice rounds built from your own answers." path="/course/{data.courseId}/practice" noindex />

<div class="screen">
	<header>
		<a class="back-link" href={home}><Icon name="arrowLeft" size="1em" /> {t('Your route')}</a>
		<span class="help"><PageHelp topic="/course/[courseId]/practice" /></span>
		<h1>{title}</h1>
		{#if playing && !outcomes}<p class="sub">{roundText(playing, data.courseId).why}</p>
		{:else if !playing && phase === 'ready' && rounds.length}<p class="sub">{t('Short rounds built from your own answers.')}</p>{/if}
	</header>

	<main>
		{#if phase === 'loading'}
			<p class="status">{t('Loading…')}</p>
		{:else if phase === 'failed'}
			<p class="status">{t('This did not load. Check your connection and try again.')}</p>
			<button type="button" class="btn" onclick={() => location.reload()}>{t('Try again')}</button>
		{:else if playing && outcomes}
			<section class="done" bind:this={doneEl} tabindex="-1">
				<p class="score"><b class="tnum" dir="ltr">{right} / {outcomes.length}</b> <span>{t('right the first time')}</span></p>
				{#if slips.length}
					<h2>{t('Worth another look')}</h2>
					<ul class="slips">
						{#each slips as item (item.key)}
							<li>
								<SpeakButton text={forSpeech(answerOf(item))} locale={data.learnLocale} label={t('Listen')} />
								<span><b lang={data.learnLocale}>{answerOf(item)}</b>{#if meaningOf(item)}<small>{meaningOf(item)}</small>{/if}</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="clean">{t('Not one mistake.')}</p>
				{/if}
				<div class="ways">
					<a class="btn" href={home}>{t('Back to your route')} <Icon name="arrowRight" size="1em" /></a>
				</div>
			</section>
			{#if offers.length}
				<section class="more">
					<h2>{t('Another round?')}</h2>
					<RoundList rounds={offers.slice(0, 2)} courseId={data.courseId} locale={data.learnLocale} {hrefOf} suggest={false} />
				</section>
			{/if}
		{:else if playing}
			{#key attempt}
				<PracticeRound round={playing} courseId={data.courseId} locale={data.learnLocale} ondone={finished} />
			{/key}
		{:else if rounds.length}
			{#if asked}<p class="status">{t('Nothing left in that round for now. These are ready:')}</p>{/if}
			<RoundList {rounds} courseId={data.courseId} locale={data.learnLocale} {hrefOf} />
		{:else}
			<p class="status">{t('Finish an exercise or two first: the rounds are made from your own answers.')}</p>
			<a class="btn" href={home}>{t('Back to your route')} <Icon name="arrowRight" size="1em" /></a>
		{/if}
	</main>
</div>

<style>
	.screen {
		max-width: 46rem;
		min-height: 100dvh;
		margin: 0 auto;
		padding: 0.9rem 1.25rem calc(1.5rem + env(safe-area-inset-bottom));
	}

	header {
		position: relative;
		margin-bottom: 1.1rem;
	}

	.back-link {
		margin-bottom: 0.5rem;
	}

	.help {
		position: absolute;
		inset-block-start: 0;
		inset-inline-end: 0;
	}

	h1 {
		margin: 0;
		font-size: var(--step-3);
	}

	h2 {
		margin: 0 0 0.6rem;
		font-size: var(--step-1);
	}

	.sub,
	.status {
		margin: 0.25rem 0 0;
		color: var(--ink-muted);
	}

	.status {
		margin: 0 0 1rem;
	}

	.done {
		outline: none;
	}

	.score {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		margin: 0 0 1.2rem;
	}

	.score b {
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-4);
		line-height: 1;
		color: var(--heading);
	}

	.score span,
	.clean {
		color: var(--ink-muted);
	}

	.slips {
		display: grid;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.slips li {
		display: flex;
		gap: 0.8rem;
		align-items: center;
		padding: 0.6rem 0;
		border-bottom: 1px solid var(--line);
	}

	.slips li > :global(button) {
		flex: none;
	}

	.slips li > span {
		flex: 1;
		min-width: 0;
	}

	:global(html[dir='rtl']) .slips li > span,
	:global(html[dir='rtl']) .slips b,
	:global(html[dir='rtl']) .slips small {
		text-align: right;
	}

	.slips b {
		display: block;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-0);
		font-weight: 600;
		color: var(--ink);
	}

	.slips small {
		display: block;
		color: var(--ink-muted);
	}

	.ways {
		margin-top: 1.4rem;
	}

	.more {
		margin-top: 2.2rem;
	}
</style>
