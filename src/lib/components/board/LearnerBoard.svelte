<script lang="ts">
	// The first part of a course's home page for someone already learning:
	// where they are on the way through the level, with the one thing to do
	// next, and beside it the rounds built from their own answers.
	//
	// It answers "what do I do now?", so there are no figures to read beyond
	// how far the level is, one Start button, and one framed round.
	import Icon from '$lib/icons/Icon.svelte';
	import { QUIZ_TYPE_ICONS } from '$lib/icons/paths';
	import DoneMark from '$lib/components/DoneMark.svelte';
	import ProgressPanel from '$lib/components/ProgressPanel.svelte';
	import RoundList from './RoundList.svelte';
	import { deckLevel, typeLabel } from '$lib/domain/deck';
	import { fullForm, wordKey } from '$lib/domain/flashcards';
	import { forSpeech } from '$lib/domain/spoken';
	import type { VocabCard } from '$lib/content/types';
	import { tts } from '$lib/services/speech';
	import { deckLevelKey } from '$lib/domain/learning';
	import { buildRounds, orderRounds, wordPictures, wordStrengths, type PracticeRound } from '$lib/domain/practiceRounds';
	import { boardLevel, hereOn, nearbyParts, type RoutePart } from '$lib/domain/route';
	import { progressStats } from '$lib/domain/stats';
	import { frameText } from '$lib/i18n/content.svelte';
	import { ENGLISH_COURSE } from '$lib/i18n/paths';
	import { enHref } from '$lib/i18n/tes';
	import { t, tn } from '$lib/i18n/t';
	import { track } from '$lib/services/analytics';
	import { storage } from '$lib/services/storage';
	import { loadLearnerRoute, loadPractice, roundLog, type LearnerRoute } from '$lib/state/learner';
	import { lastOpened } from '$lib/state/resume';
	import { prefersReducedMotion } from '$lib/motion';
	import { onMount, tick } from 'svelte';

	let {
		courseId,
		onfail
	}: {
		courseId: string;
		/** The data did not come (offline, first visit after an update): the page shows its usual top instead. */
		onfail?: () => void;
	} = $props();

	const english = $derived(courseId === ENGLISH_COURSE);
	const at = (path: string) => (english ? enHref(path) : path);
	const courseHref = $derived(at(`/course/${courseId}`));
	const german = $derived(english ? undefined : 'de');

	let learner = $state.raw<LearnerRoute | null>(null);
	let rounds = $state.raw<(PracticeRound & { doneToday: boolean })[] | null>(null);
	let words = $state.raw<ReturnType<typeof wordStrengths> | null>(null);
	let pictures = $state.raw<ReturnType<typeof wordPictures>>([]);
	let picked = $state<string | null>(null);
	let opened = $state<string | null>(null);
	let whole = $state(false);
	/** Parts the learner folded or unfolded themselves, by id. */
	let folds = $state<Record<string, boolean>>({});
	let panelOpen = $state(false);
	let hereEl = $state<HTMLElement>();
	let wide = $state(false);

	onMount(async () => {
		wide = matchMedia('(min-width: 60.01rem)').matches;
		try {
			[picked, opened] = await Promise.all([storage.get(deckLevelKey(courseId)), lastOpened(courseId)]);
			learner = await loadLearnerRoute(courseId);
		} catch (cause) {
			console.error('[board]', cause);
			onfail?.();
			return;
		}
		track('learner_board', { course: courseId, level, done: doneIn });
		try {
			const source = await loadPractice(courseId, learner);
			words = wordStrengths(source);
			pictures = wordPictures(source);
			rounds = orderRounds(buildRounds(source), await roundLog(courseId));
		} catch (cause) {
			// The route alone is still worth having.
			console.error('[board practice]', cause);
			rounds = [];
		}
	});

	const facts = $derived(learner?.facts ?? {});
	const quizzes = $derived(learner?.route.quizzes ?? []);
	const byId = $derived(new Map(quizzes.map((q) => [q.id, q])));
	const isDone = (id: string) => facts[id]?.done ?? false;
	const level = $derived(
		learner
			? boardLevel(learner.route, { picked, lastOpened: opened, isDone, estimate: deckLevel(learner.route.quizzes, learner.facts, null) })
			: ''
	);
	const route = $derived(learner?.route.levels.find((l) => l.level === level) ?? null);
	const stops = $derived(route?.parts.flatMap((p) => p.stops) ?? []);
	const doneIn = $derived(stops.filter(isDone).length);
	const here = $derived(route ? hereOn(route, { isDone, lastOpened: opened }) : null);
	const nextLevel = $derived.by(() => {
		const levels = learner?.route.levels ?? [];
		return levels[levels.findIndex((l) => l.level === level) + 1]?.level ?? null;
	});
	/** What the next level opens with, for the card that leads there. */
	const nextPhoto = $derived(learner?.route.levels.find((l) => l.level === nextLevel)?.parts[0]?.photo ?? null);
	const parts = $derived(route ? (whole ? route.parts : nearbyParts(route.parts, here?.id ?? null, isDone)) : []);
	const stats = $derived(learner ? progressStats(learner.route.quizzes, learner.facts, Object.fromEntries(learner.route.levels.map((l) => [l.level, l.level]))) : null);

	const doneOf = (p: RoutePart) => p.stops.filter(isDone).length;
	const isHere = (p: RoutePart) => !!here && p.stops.includes(here.id);
	/** Open: the learner's part, and on a wide screen the one before it, with what they earned there. */
	const unfolded = (p: RoutePart) => folds[p.id] ?? (isHere(p) || (wide && !whole && p === parts[0] && doneOf(p) > 0));
	const title = (id: string) => frameText(byId.get(id)?.title ?? '', courseId);
	const href = (id: string) => `${courseHref}/quiz/${id}`;
	const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

	async function pickLevel(to: string) {
		picked = to;
		folds = {};
		await storage.set(deckLevelKey(courseId), to);
		track('deck_level_picked', { course: courseId, level: to, from: 'board' });
	}

	async function showWhole() {
		whole = !whole;
		folds = {};
		await tick();
		if (!whole) hereEl?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
	}

	const open = (what: string) => track('board_open', { course: courseId, what });
	function say(card: VocabCard) {
		open('word_picture');
		void tts.speak(forSpeech(fullForm(card)), { locale: learner!.route.learnLocale });
	}
	const pct = (n: number) => (words?.total ? (n / words.total) * 100 : 0);
</script>

<!-- The place this part of the course is about. Decoration: the words beside it say it all. -->
{#snippet place(photo: RoutePart['photo'])}
	{#if photo}
		<div class="place">
			<img src="/img/deck/{photo.id}.webp" alt="" width="1000" height="667" decoding="async" />
			<small dir="ltr">{photo.credit}</small>
		</div>
	{/if}
{/snippet}

<section class="board" class:waiting={!learner} aria-label={t('Your course')} aria-busy={!learner}>
	<div class="half route">
		<header>
			<h1>{t('Your route')}</h1>
			{#if learner}
				<label class="level">
					<span class="sr-only">{t('Level')}</span>
					<select value={level} onchange={(e) => pickLevel(e.currentTarget.value)}>
						{#each learner.route.levels as l (l.level)}<option value={l.level}>{l.level}</option>{/each}
					</select>
					<Icon name="chevronDown" size="0.8em" />
				</label>
				<button type="button" class="count" aria-haspopup="dialog" aria-controls="progress-panel" title={t('Your progress')} onclick={() => { panelOpen = true; open('numbers'); }}>
					<span class="long">{t('{done} of {total} done', { done: doneIn, total: stops.length })}</span>
					<span class="short tnum" dir="ltr" aria-hidden="true">{doneIn} / {stops.length}</span>
				</button>
			{/if}
		</header>

		{#if learner && route}
			<!-- The whole level at a glance, one piece per part: what is done shows
			     wherever on the way it was done. -->
			<div class="meter" aria-hidden="true">
				{#each route.parts as part (part.id)}
					<span class:here={isHere(part)} style:flex-grow={part.stops.length}><i style:width="{(doneOf(part) / part.stops.length) * 100}%"></i></span>
				{/each}
			</div>

			{#each parts as part (part.id)}
				{@const openPart = unfolded(part)}
				{@const done = doneOf(part)}
				<section class="part" class:past={done === part.stops.length} class:here={isHere(part)}>
					<h2>
						<button type="button" aria-expanded={openPart} aria-controls="part-{part.id}" onclick={() => (folds[part.id] = !openPart)}>
							<span class="knob" class:full={done === part.stops.length}>
								{#if done === part.stops.length}<Icon name="check" size="0.8em" stroke={3} />{:else}<span class="tnum">{part.n}</span>{/if}
							</span>
							<span class="name" lang={german}>{part.title}</span>
							<span class="spring"></span>
							<span class="tally tnum" dir="ltr">{done} / {part.stops.length}</span>
							<span class="turn" class:down={openPart}><Icon name="chevronRight" size="0.85em" /></span>
						</button>
					</h2>
					{#if openPart}
						<ol id="part-{part.id}">
							{#each part.stops as id (id)}
								{@const quiz = byId.get(id)!}
								{@const mark = facts[id]?.mark}
								{#if id === here?.id}
									<li class="now" bind:this={hereEl}>
										<i aria-hidden="true"></i>
										<div class="card">
											{@render place(part.photo)}
											<div class="say">
												<p class="kicker">{here.resumed ? t('Carry on here') : t('You are here')}</p>
												<h3 lang={german}>{title(id)}</h3>
												<p class="meta">{cap(t(typeLabel(quiz.type)))} · {t('{n} min', { n: quiz.minutes })}</p>
											</div>
											<a class="btn" href={href(id)} aria-label="{here.resumed ? t('Continue') : t('Start')}: {title(id)}" onclick={() => open(here.resumed ? 'resume' : 'next')}>
												{here.resumed ? t('Continue') : t('Start')} <Icon name="arrowRight" size="1em" />
											</a>
										</div>
									</li>
								{:else}
									<li class:done={isDone(id)}>
										<i aria-hidden="true">{#if isDone(id)}<Icon name="check" size="0.8em" stroke={3} />{/if}</i>
										<a class="stop" href={href(id)} onclick={() => open(isDone(id) ? 'done' : 'ahead')}>
											<span class="icon-box"><Icon name={QUIZ_TYPE_ICONS[quiz.type]} size="1em" /></span>
											<b lang={german}>{title(id)}</b>
											<span class="spring"></span>
											{#if mark === 'retry'}<span class="kind again">{t('Try again')}</span>
											{:else if mark && mark !== 'done'}<span class="mark"><DoneMark {mark} width={12} /></span>
											{:else if !isDone(id)}<span class="kind">{t('{n} min', { n: quiz.minutes })}</span>{/if}
										</a>
									</li>
								{/if}
							{/each}
						</ol>
						{#if part.rules && (isHere(part) || folds[part.id])}
							<a class="rules" href={part.rules} onclick={() => open('rules')}><Icon name="book" size="1em" /> {t('The rules of this part')}</a>
						{/if}
					{/if}
				</section>
			{/each}

			{#if !here}
				<div class="card finished">
					{@render place(nextPhoto)}
					<div class="say">
						<p class="kicker">{t('{level} finished', { level })}</p>
						{#if nextLevel}
							<h3>{t('On to {level}', { level: nextLevel })}</h3>
							<p class="meta">{t('You can come back to any exercise here whenever you like.')}</p>
						{:else}
							<h3>{t('You have finished the whole course')}</h3>
						{/if}
					</div>
					{#if nextLevel}
						<button type="button" class="btn" onclick={() => pickLevel(nextLevel)}>{t('Start {level}', { level: nextLevel })} <Icon name="arrowRight" size="1em" /></button>
					{/if}
				</div>
			{/if}

			<p class="ways">
				<button type="button" onclick={showWhole} aria-expanded={whole}>{whole ? t('Show less') : t('Show the whole route')}</button>
				<a href={courseHref} onclick={() => open('deck')}>{t('Or let the card deck choose')} <Icon name="arrowRight" size="0.9em" /></a>
			</p>
		{:else}
			<div class="ghost" aria-hidden="true"><span></span><span></span><span></span></div>
		{/if}
	</div>

	<div class="half practice">
		<h2 class="title">{t('Practice made for you')}</h2>
		{#if rounds?.length}
			<p class="lead">{t('Short rounds built from your own answers.')}</p>
			<RoundList {rounds} {courseId} locale={learner!.route.learnLocale} hrefOf={(id) => `${courseHref}/practice?set=${id}`} onopen={(id) => open(`round_${id}`)} short />
			{#if rounds.length > 3}<a class="all-rounds" href="{courseHref}/practice" onclick={() => open('rounds')}>{t('All {n} rounds', { n: rounds.length })} <Icon name="arrowRight" size="0.9em" /></a>{/if}
		{:else if rounds}
			<p class="lead">{t('Once you have answered a few questions, this is where your mistakes and your words come back as short rounds.')}</p>
		{:else}
			<div class="ghost" aria-hidden="true"><span></span><span></span></div>
		{/if}

		{#if words && words.weak + words.known}
			<section class="words" aria-labelledby="board-words">
				<h3 id="board-words">{t('Your words')} <span>{t('{n} met so far', { n: words.total })}</span></h3>
				{#if pictures.length}
					<!-- Some of them as the flashcards draw them; a tap says the word. -->
					<div class="pictures">
						{#each pictures as card (wordKey(card))}
							<button type="button" title={t('Listen')} onclick={() => say(card)}>
								<img src="/img/{card.image}.webp" alt="" width="512" height="512" loading="lazy" decoding="async" />
								<b lang={learner!.route.learnLocale}>{wordKey(card)}</b>
							</button>
						{/each}
					</div>
				{/if}
				<div class="bar" aria-hidden="true">
					{#if words.weak}<i class="weak" style:width="{pct(words.weak)}%"></i>{/if}
					{#if words.known}<i class="known" style:width="{pct(words.known)}%"></i>{/if}
					{#if words.unchecked}<i class="unchecked" style:width="{pct(words.unchecked)}%"></i>{/if}
				</div>
				<ul>
					{#if words.weak}<li><i class="weak"></i>{t('{n} to repeat', { n: words.weak })}</li>{/if}
					{#if words.known}<li><i class="known"></i>{tn(words.known, '{n} known', '{n} known')}</li>{/if}
					{#if words.unchecked}<li><i class="unchecked"></i>{t('{n} not checked yet', { n: words.unchecked })}</li>{/if}
				</ul>
			</section>
		{/if}
	</div>
</section>

{#if stats}
	<ProgressPanel bind:open={panelOpen} {stats} current={stats.levels.find((l) => l.level === level)} />
{/if}

<style>
	.board {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		min-height: 34rem;
		border-bottom: 1px solid var(--line);
		background: linear-gradient(90deg, var(--surface) 50%, #fbf5e4 50%);
	}

	.board:dir(rtl) {
		background: linear-gradient(270deg, var(--surface) 50%, #fbf5e4 50%);
	}

	.half {
		padding-block: 2.2rem 2.4rem;
	}

	/* Each half keeps the page's outer edge: 72rem, like the sections below. */
	.route {
		padding-inline: max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem)) 2.5rem;
		background: var(--surface);
	}

	.practice {
		padding-inline: 2.5rem max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem));
		border-inline-start: 1px solid #e9dfc6;
		background: #fbf5e4;
	}

	h1,
	.title {
		margin: 0;
		font-size: var(--step-3);
		line-height: 1.15;
	}

	.route header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 0.9rem;
	}

	.level {
		position: relative;
		display: inline-flex;
		align-items: center;
	}

	.level select {
		min-height: 2.25rem;
		padding-inline: 0.8rem 1.9rem;
		padding-block: 0.25rem;
		appearance: none;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--heading);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		cursor: pointer;
	}

	.level select:hover {
		border-color: var(--accent);
	}

	.level :global(.icon) {
		position: absolute;
		inset-inline-end: 0.65rem;
		color: var(--ink-muted);
		pointer-events: none;
	}

	.count {
		position: relative;
		margin-inline-start: auto;
		padding: 0.4rem 0;
		border: 0;
		background: none;
		color: var(--ink-muted);
		font: inherit;
		font-size: var(--step--1);
		cursor: pointer;
	}

	.count .short {
		display: none;
	}

	.count:hover {
		color: var(--accent-ink);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.meter {
		display: flex;
		gap: 3px;
		margin: 0.9rem 0 1.1rem;
	}

	.meter span {
		position: relative;
		flex-basis: 0;
		height: 8px;
		overflow: hidden;
		border-radius: 3px;
		background: var(--paper-high);
	}

	.meter i {
		display: block;
		height: 100%;
		background: var(--navy);
	}

	.meter .here {
		background: #efc6b0;
	}

	/* -- a part ------------------------------------------------------------- */
	.part {
		position: relative;
	}

	.part h2 {
		margin: 0;
		font: inherit;
	}

	.part h2 button {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		width: 100%;
		min-height: 3rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--heading);
		font: inherit;
		text-align: start;
		cursor: pointer;
	}

	.knob,
	li > i {
		position: relative;
		z-index: 1;
		display: grid;
		place-items: center;
		flex: none;
		border-radius: 50%;
		font-style: normal;
	}

	.knob {
		width: 2rem;
		height: 2rem;
		border: 2px solid var(--navy);
		background: var(--surface);
		font-size: 0.85rem;
		font-weight: 800;
	}

	.knob.full {
		background: var(--navy);
		color: #fff;
	}

	.part:not(.here):not(.past) .knob {
		border-color: var(--line-strong);
		color: var(--ink-muted);
	}

	.name {
		font-weight: 700;
	}

	.part:not(.here) .name {
		font-weight: 600;
	}

	/* Pushes what follows to the row's end. A spacer, not an auto margin: in
	   Arabic the German beside it runs left to right, and its margins with it. */
	.spring {
		flex: 1;
	}

	.tally {
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.turn {
		display: inline-flex;
		color: var(--ink-muted);
		transition: transform var(--fast) var(--ease-out);
	}

	.turn.down {
		transform: rotate(90deg);
	}

	/* Icon mirrors its arrows in Arabic, so the quarter turn goes the other way. */
	.turn.down:dir(rtl) {
		transform: rotate(-90deg);
	}

	.part h2 button:hover .name {
		text-decoration: underline;
		text-decoration-color: var(--accent);
		text-underline-offset: 4px;
	}

	/* The line the parts hang on. */
	.part::before {
		position: absolute;
		inset-block: 1.5rem -1.5rem;
		inset-inline-start: calc(1rem - 1px);
		width: 2px;
		background: var(--line-strong);
		content: '';
	}

	.part.past::before {
		background: var(--navy);
	}

	.part:last-of-type::before {
		inset-block-end: 1.5rem;
	}

	/* -- the stops ------------------------------------------------------------ */
	ol {
		margin: 0;
		padding: 0.1rem 0 0;
		list-style: none;
	}

	li {
		position: relative;
	}

	ol li {
		display: flex;
		align-items: center;
		gap: 1.15rem;
		padding-inline-start: 0.5rem;
	}

	li > i {
		width: 1rem;
		height: 1rem;
		border: 2px solid var(--line-strong);
		background: var(--surface);
	}

	li.done > i {
		border-color: var(--navy);
		background: var(--navy);
		color: #fff;
	}

	li.now > i {
		border-color: var(--terracotta);
		background: var(--terracotta);
		box-shadow: 0 0 0 5px rgb(201 104 59 / 0.2);
	}

	.stop {
		display: flex;
		flex: 1;
		align-items: center;
		gap: 0.6rem;
		min-width: 0;
		min-height: 2.75rem;
		padding-block: 0.3rem;
		border-bottom: 1px solid var(--line);
		color: var(--heading);
		text-decoration: none;
	}

	.stop b {
		min-width: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: 1.1rem;
		font-weight: 600;
		line-height: 1.25;
	}

	.stop:hover b {
		color: var(--accent-ink);
	}

	.icon-box {
		display: inline-flex;
		flex: none;
		color: var(--ink-muted);
	}

	.kind {
		flex: none;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.kind.again {
		font-weight: 600;
		color: var(--accent-ink);
	}

	.mark {
		display: inline-flex;
		flex: none;
	}

	/* German titles in an Arabic page keep to the page's start edge. */
	:global(html[dir='rtl']) .card h3,
	:global(html[dir='rtl']) .stop b,
	:global(html[dir='rtl']) .name {
		text-align: right;
	}

	.card {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.9rem 1rem;
		min-width: 0;
		margin-block: 0.5rem 0.7rem;
		padding: 0.95rem 1.1rem;
		overflow: hidden;
		border: 2px solid var(--terracotta);
		border-radius: var(--radius);
		background: #fffaf0;
		box-shadow: 0 10px 24px -14px rgb(122 62 26 / 0.45);
	}

	.say {
		flex: 1;
		min-width: 0;
	}

	/* Across the card, to its edges. */
	.place {
		position: relative;
		flex: 0 0 calc(100% + 2.2rem);
		height: 10.5rem;
		margin: -0.95rem -1.1rem 0;
		background: #efe2c4;
	}

	.place img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.place small {
		position: absolute;
		right: 0.6rem;
		bottom: 0.3rem;
		max-width: 80%;
		overflow: hidden;
		font-size: 0.62rem;
		color: rgb(255 255 255 / 0.92);
		text-overflow: ellipsis;
		text-shadow: 0 1px 2px rgb(0 0 0 / 0.85);
		white-space: nowrap;
	}

	.kicker {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--accent-ink);
	}

	.card h3 {
		margin: 0.1rem 0 0.15rem;
		font-size: var(--step-2);
		line-height: 1.15;
	}

	.meta {
		margin: 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.card .btn {
		flex: none;
		min-height: 3.1rem;
		padding-inline: 1.6rem;
		font-size: 1.05rem;
		font-weight: 700;
	}

	.finished {
		margin-top: 1.2rem;
	}

	.rules {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.75rem;
		margin-inline-start: 2.65rem;
		font-size: var(--step--1);
		font-weight: 600;
		color: var(--accent-ink);
		text-decoration: none;
	}

	.rules:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.ways {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 1.5rem;
		max-width: none;
		margin: 0.9rem 0 0;
		font-size: var(--step--1);
	}

	.ways a,
	.ways button {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 2.75rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--accent-ink);
		font: inherit;
		font-weight: 700;
		text-decoration: none;
		cursor: pointer;
	}

	.ways a:hover,
	.ways button:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	/* -- practice ------------------------------------------------------------ */
	.lead {
		margin: 0.35rem 0 1.1rem;
		color: var(--ink-muted);
	}

	/* A phone shows the first three; the rest are on their own page. */
	.all-rounds {
		display: none;
		align-items: center;
		gap: 0.35rem;
		min-height: 2.75rem;
		margin-top: 0.4rem;
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--accent-ink);
		text-decoration: none;
	}

	@media (max-width: 36rem) {
		.all-rounds {
			display: inline-flex;
		}
	}

	.words {
		margin-top: 1.6rem;
	}

	.words h3 {
		margin: 0 0 0.55rem;
		font-family: inherit;
		font-size: var(--step-0);
		color: var(--ink);
	}

	.words h3 span {
		margin-inline-start: 0.4rem;
		font-size: var(--step--1);
		font-weight: 400;
		color: var(--ink-muted);
	}

	/* The drawings' own paper is this half's cream, so they have no edges. */
	.pictures {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.5rem;
		margin-bottom: 0.8rem;
	}

	.pictures button {
		display: grid;
		align-content: start;
		justify-items: center;
		gap: 0.15rem;
		min-width: 0;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}

	.pictures img {
		width: 100%;
		max-width: 6.2rem;
		height: auto;
		aspect-ratio: 1;
		object-fit: contain;
		transition: transform var(--fast) var(--ease-out);
	}

	.pictures button:hover img {
		transform: translateY(-2px);
	}

	.pictures b {
		max-width: 100%;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: 0.92rem;
		font-weight: 600;
		line-height: 1.2;
		text-align: center;
		overflow-wrap: anywhere;
	}

	.bar {
		display: flex;
		gap: 2px;
		height: 0.75rem;
		overflow: hidden;
		border-radius: 6px;
	}

	.bar i {
		display: block;
		min-width: 5px;
	}

	.weak {
		background: var(--terracotta);
	}

	.known {
		background: var(--navy);
	}

	.unchecked {
		background: #d9ccab;
	}

	.words ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 1.1rem;
		margin: 0.6rem 0 0;
		padding: 0;
		list-style: none;
		font-size: var(--step--1);
	}

	.words li {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.words li i {
		width: 0.65rem;
		height: 0.65rem;
		border: 0;
	}

	.words li .weak {
		background: var(--terracotta);
	}

	.words li .known {
		background: var(--navy);
	}

	.words li .unchecked {
		background: #d9ccab;
	}

	/* -- while it loads: the shape of what is coming ------------------------- */
	.ghost {
		display: grid;
		gap: 0.7rem;
		margin-top: 1.2rem;
	}

	.ghost span {
		height: 3.6rem;
		border-radius: var(--radius);
		background: rgb(31 58 95 / 0.06);
	}

	@media (max-width: 60rem) {
		.board {
			grid-template-columns: minmax(0, 1fr);
			background: none;
		}

		.half {
			padding: 1.5rem 1.25rem 1.6rem;
		}

		.practice {
			border-inline-start: 0;
			border-top: 1px solid #e9dfc6;
		}
	}

	@media (max-width: 36rem) {
		/* The sentence would fall onto a line of its own in the longer languages. */
		.count .long {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		.count .short {
			display: inline;
		}

		.card {
			flex-direction: column;
			flex-wrap: nowrap;
			align-items: stretch;
			gap: 0.8rem;
		}

		.say {
			flex: none;
		}

		.place {
			flex: none;
			height: 8.5rem;
		}

		.part h2 button {
			gap: 0.7rem;
		}

		ol li {
			gap: 0.95rem;
		}
	}
</style>
