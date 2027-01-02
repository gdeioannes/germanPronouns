<script lang="ts">
	import { lang } from '$lib/i18n/lang.svelte';
	import { t } from '$lib/i18n/t';
	import { bookContext } from './bookContext';
	// One exercise of the printed book, to check in the app: the reader puts in
	// what they wrote on paper and the app marks it against the book's key
	// (domain/bookStudy). Typed answers are marked leniently (spaces, closing
	// full stop, the euro sign); a typed answer the key does not know can be
	// the reader's own good one, so it can be counted right by hand.
	import Icon from '$lib/icons/Icon.svelte';
	import { rich, plain, type Exercise } from '$lib/domain/companion';
	import { markExercise, scoreOf, type Answers, type ItemResult } from '$lib/domain/bookStudy';

	// The course's labels (domain/bookWording); German outside a book.
	const bk = bookContext();
	let {
		ex,
		n,
		was = null,
		paper = false,
		german = false,
		saved = null,
		listenHref = null,
		onchecked
	}: {
		ex: Exercise;
		n: number;
		/** The number this exercise had in the edition before the newest, when it differs: shown small, with that edition. */
		was?: { n: number; edition: number } | null;
		/** Only paper can check this one (a word search): its number and instruction, and where the answers are. */
		paper?: boolean;
		german?: boolean;
		/** The last result, shown until the reader checks again. */
		saved?: { right: number; total: number } | null;
		/** The recording a listening exercise is about (its code on paper). */
		listenHref?: string | null;
		onchecked?: (score: { right: number; total: number }) => void;
	} = $props();
	// The heading's id: unique on the page and free of spaces (aria-labelledby
	// reads a space as a list of ids, and titles repeat between pages).
	const uid = $props.id();

	let answers = $state<Answers>({});
	let results = $state<ItemResult[] | null>(null);
	/** Items the reader counted right by hand. */
	let ownRight = $state<Set<number>>(new Set());

	const typed = $derived(ex.kind === 'write' || ex.kind === 'gaps' || ex.kind === 'tags' || ex.kind === 'clocks');
	const score = $derived(
		results ? scoreOf(results.map((r, i) => (ownRight.has(i) ? { ...r, mark: 'right' as const } : r))) : null
	);

	function check() {
		results = markExercise(ex, answers);
		ownRight = new Set();
		if (results.length) onchecked?.(scoreOf(results));
	}

	function again() {
		results = null;
		ownRight = new Set();
	}

	function countRight(i: number) {
		ownRight = new Set([...ownRight, i]);
		if (results) onchecked?.(scoreOf(results.map((r, j) => (ownRight.has(j) ? { ...r, mark: 'right' as const } : r))));
	}

	const markOf = (i: number) => (results ? (ownRight.has(i) ? 'right' : results[i]?.mark) : null);
	/** Short lines stand in two columns on a wide screen, as printed; a long one would break in half there. */
	/** A full stop or comma sits right after the gap, as written; a word gets its space. */
	const glued = (s: string) => /^[.,;:!?…)»“”"'’]/.test(plain(s));
	const short = $derived(ex.kind === 'circle' && ex.items.every((it) => plain(`${it.before}${it.options.join('')}${it.after ?? ''}`).length <= 31));
	const label = (s: string) => plain(s).replace(/\s+/g, ' ').trim();
</script>

{#snippet after(text?: string)}{#if text}{#if !glued(text)}{' '}{/if}{@html rich(text)}{/if}{/snippet}

{#snippet verdict(i: number)}
	{@const m = markOf(i)}
	{#if m && m !== 'open'}
		<span class="verdict {m}">
			{#if m === 'right'}
				<Icon name="check" size="1em" stroke={2.5} /><span class="sr">{t('Right')}</span>
			{:else if m === 'capitals'}
				<Icon name="check" size="1em" stroke={2.5} /> <span>{t('Mind the capitals:')} <b lang={bk.w.lang}>{results![i].expected}</b></span>
			{:else}
				<Icon name="close" size="0.9em" stroke={2.5} />
				<span><span class="sr">{t('Not quite.')} </span>{german ? 'Lösung' : t('Answer')}: <b lang={bk.w.lang}>{results![i].expected}</b></span>
				{#if typed && results![i].given}
					<button type="button" class="own" onclick={() => countRight(i)}>{german ? 'Meine war auch richtig' : t('Mine was right too')}</button>
				{/if}
			{/if}
		</span>
	{:else if m === 'open'}
		{@const eg = results![i].eg}
		<span class="verdict open">{#if eg}<span>{german ? 'Zum Beispiel:' : t('For example:')} <b lang={bk.w.lang}>{eg}</b></span>{:else}{german ? 'Deine eigene Antwort' : t('Your own answer')}{/if}</span>
	{/if}
{/snippet}

<section class="ex" aria-labelledby="{uid}-n {uid}-title">
	<header>
		<span class="num"><span class="n" id="{uid}-n">{n}</span>{#if was}<small class="was" dir="ltr">Ed. {was.edition}: {was.n}</small>{/if}</span>
		<div>
			<h3 id="{uid}-title" lang={bk.w.lang}>{ex.title}</h3>
			<p class="how">{@html rich(ex.instruction)}</p>
		</div>
		{#if score?.total}
			<span class="score" class:full={score.right === score.total}>{score.right}/{score.total}</span>
		{:else if saved?.total}
			<span class="score last" title="Last time">{saved.right}/{saved.total}</span>
		{/if}
	</header>

	<!-- A new tab: the answers typed so far stay on this page. -->
	{#if ex.listen && listenHref}
		<a class="listen" href={listenHref} target="_blank" rel="noopener"><Icon name="volume" size="1.1em" /> {german ? bk.w.L.listen : bk.t('Listen')}</a>
	{/if}

	{#if ex.image}<img class="ex-img" src="/img/{ex.image}.webp" alt="" loading="lazy" />{/if}

	<!-- What the printed exercise gives to read first: a chat, a short text, the word box. -->
	{#if ex.intro?.length}
		<div class="intro" class:one={ex.intro.length === 1} lang={bk.w.lang}>{#each ex.intro as line, j (j)}<p>{@html rich(line)}</p>{/each}</div>
	{/if}

	<ol class="items {ex.kind}" class:short class:checked={!!results} lang={bk.w.lang}>
		{#if ex.kind === 'write'}
			{#each ex.items as it, i (i)}
				<li>
					{#if !it.answer && it.eg}
						<!-- A sentence to say aloud: nothing to type, one good answer after the check. -->
						<span class="prompt">{@html rich(it.prompt)}</span>
					{:else}
						<label><span class="prompt">{@html rich(it.prompt)}</span>
							<input type="text" bind:value={answers[i]} disabled={!!results} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label={label(it.prompt)} />
						</label>
					{/if}
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'gaps'}
			{#each ex.items as it, i (i)}
				<li>
					<span class="line">{@html rich(it.before)}
						<input class="gap" type="text" bind:value={answers[i]} disabled={!!results} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap: {label(it.before)} … {label(it.after ?? '')}" />{@render after(it.after)}</span>
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'tags'}
			{#each ex.items as it, i (i)}
				<li class="tag">
					<img src="/img/{it.image}.webp" alt="" loading="lazy" />
					<span class="line">{#if it.label}<span>{it.label}</span>{/if}
						<input type="text" bind:value={answers[i]} disabled={!!results} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Picture {i + 1}{it.label ? `: ${it.label}` : ''}" />{#if ex.unit}&nbsp;{ex.unit}{/if}</span>
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'clocks'}
			{#each ex.items as it, i (i)}
				<li>
					<label><span class="prompt">{ex.draw ? it.de : it.time}</span>
						<input type="text" bind:value={answers[i]} disabled={!!results} placeholder={ex.draw ? '00:00' : ''} autocomplete="off" aria-label={ex.draw ? t('The time for {de}', { de: it.de }) : bk.t('The German for {time}', { time: it.time })} />
					</label>
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'circle'}
			{#each ex.items as it, i (i)}
				<li>
					<span class="line">{@html rich(it.before)}
						<span class="options" class:lead={!it.before.trim()} class:glued={!!it.after && glued(it.after)} role="radiogroup" aria-label="Choose">
							{#each it.options as o, k (o)}
								{#if k}<i class="or" aria-hidden="true">/</i>{/if}<button type="button" role="radio" aria-checked={answers[i] === o} class:picked={answers[i] === o} class:no={answers[i] === o && markOf(i) === 'wrong'} disabled={!!results} onclick={() => (answers[i] = o)}>{o}</button>
							{/each}
						</span>{@render after(it.after)}</span>
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'match'}
			{#each ex.left as l, i (i)}
				<li>
					<label><span class="prompt">{@html rich(l)}</span>
						<select bind:value={answers[i]} disabled={!!results}>
							<option value="">…</option>
							{#each ex.right as r, j (j)}<option value={String(j)}>{plain(r)}</option>{/each}
						</select>
					</label>
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'sort'}
			{#each ex.words as w, i (i)}
				<li>
					<span class="line"><span class="prompt">{w}</span>
						<span class="options" role="radiogroup" aria-label={t('Column for {w}', { w })}>
							{#each ex.columns as col, j (j)}
								{#if j}<i class="or" aria-hidden="true">/</i>{/if}<button type="button" role="radio" aria-checked={answers[i] === String(j)} class:picked={answers[i] === String(j)} class:no={answers[i] === String(j) && markOf(i) === 'wrong'} disabled={!!results} onclick={() => (answers[i] = String(j))}>{col}</button>
							{/each}
						</span></span>
					{@render verdict(i)}
				</li>
			{/each}
		{:else if ex.kind === 'colour'}
			{#each ex.sentences as s (s)}<li>{@html rich(s)}</li>{/each}
		{/if}
	</ol>

	{#if paper}
		<p class="note" lang={lang.current}>{german ? 'Das prüft nur das Papier: Vergleich mit den Lösungen hinten in deinem Buch.' : t('Only paper can mark this one: check it with the answers at the back of your book.')}</p>
	{:else if ex.kind === 'colour'}
		<p class="note" lang={lang.current}>{t('Check your picture against each sentence: this one only paper can mark.')}</p>
	{:else if results}
		{#if ex.kind === 'gaps' && ex.model && results.every((r) => r.mark === 'open')}
			<p class="note model"><span>{german ? 'Zum Beispiel:' : t('For example:')}</span> <b lang={bk.w.lang}>{ex.model}</b></p>
		{/if}
		<button type="button" class="btn ghost" onclick={again}><Icon name="repeat" size="1em" /> {german ? 'Noch einmal' : t('Try again')}</button>
	{:else}
		<button type="button" class="btn" onclick={check}>{german ? 'Prüfen' : t('Check')}</button>
	{/if}
</section>

<style>
	/* One exercise as the book prints it (companion/ExerciseBlock): the number
	   in a navy disc, a serif title, words to circle, lines to write on. What
	   the reader puts in is in ink; the check is done in red and green pen. */
	.ex {
		--pen: #2450a8;
	}
	.ex + :global(.ex) {
		margin-top: 2.2rem;
	}

	header {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 0.7rem;
		align-items: start;
	}
	.num {
		display: grid;
		justify-items: center;
		gap: 0.2rem;
	}
	.was {
		font-size: 0.68rem;
		line-height: 1.2;
		color: var(--ink-muted);
		white-space: nowrap;
	}
	.n {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		border-radius: 50%;
		background: var(--navy);
		color: #fff;
		font-weight: 800;
		font-size: 0.9rem;
	}
	h3 {
		margin: 0;
		font-family: var(--serif, inherit);
		font-size: 1.25rem;
		line-height: 1.35;
		color: var(--navy);
	}
	.how {
		margin: 0.05rem 0 0;
		color: var(--ink-muted);
		font-size: var(--step--1);
	}
	.score {
		padding: 0.1rem 0.6rem;
		border: 2px solid var(--wrong);
		border-radius: 999px;
		color: var(--wrong);
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		transform: rotate(-4deg);
	}
	.score.full {
		border-color: var(--right);
		color: var(--right);
	}
	.score.last {
		border-color: var(--line-strong);
		color: var(--ink-muted);
		font-weight: 600;
		transform: none;
	}

	.listen {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.75rem;
		margin: 0.8rem 0 0;
		padding: 0 1.1rem;
		border-radius: 999px;
		background: var(--navy);
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}
	.ex-img {
		display: block;
		max-width: 16rem;
		margin: 0.8rem 0 0;
		border-radius: 6px;
	}

	.items {
		display: grid;
		gap: 0.35rem 2rem;
		margin: 0.8rem 0 1rem;
		padding: 0;
		list-style: none;
	}
	.items li {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		min-width: 0;
		padding: 0.3rem 0;
	}

	label {
		display: grid;
		gap: 0.1rem 1rem;
		align-items: end;
	}
	.prompt {
		font-weight: 700;
	}
	.line {
		display: inline;
		line-height: 2.5;
	}

	/* A line to write on, not a box to fill in. */
	input,
	select {
		box-sizing: border-box;
		min-height: 2.75rem;
		padding: 0.3rem 0.3rem 0.1rem;
		border: 0;
		border-bottom: 1.5px solid var(--navy);
		border-radius: 0;
		background: transparent;
		color: var(--pen);
		font: inherit;
		/* Under 16px an iPhone zooms the page in when the line is tapped. */
		font-size: max(1rem, 16px);
		font-weight: 600;
		opacity: 1;
	}
	input:disabled {
		-webkit-text-fill-color: var(--pen);
	}
	input:focus,
	select:focus {
		outline: none;
		border-bottom: 3px solid var(--accent-ink);
		background: var(--accent-tint, var(--accent-soft));
	}
	label input,
	label select {
		width: 100%;
	}
	input.gap {
		width: 9rem;
		max-width: 100%;
		min-height: 2.2rem;
		line-height: 1.4;
	}

	/* The picture check: pictures with a line each, side by side. */
	.items.tags {
		grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
		gap: 1.1rem 1rem;
	}
	.tag img {
		align-self: center;
		width: 6rem;
		height: 6rem;
		object-fit: contain;
		border-radius: 8px;
		background: #fbf5e4;
	}
	.tag .line {
		display: flex;
		align-items: baseline;
		gap: 0.35rem;
		line-height: 1.4;
	}
	.tag input {
		flex: 1;
		width: 100%;
		min-width: 0;
		text-align: center;
	}

	/* Words to circle, divided by a stroke as on paper. */
	.options {
		display: inline;
		margin: 0 0.15rem;
	}
	/* A line that starts with its choice starts at the margin like the others. */
	.options.lead {
		margin-inline-start: -0.5rem;
	}
	/* The circle's padding is no space: the full stop sits close. */
	.options.glued {
		margin-inline-end: -0.45rem;
	}
	.or {
		margin: 0 0.2rem;
		color: var(--ink-muted);
		font-style: normal;
	}
	.options button {
		min-height: 2.5rem;
		padding: 0.1rem 0.5rem;
		border: 2px solid transparent;
		border-radius: 999px;
		background: none;
		color: var(--navy);
		font: inherit;
		font-weight: 700;
		line-height: 1.3;
		cursor: pointer;
	}
	.options button:hover:not(:disabled) {
		background: var(--accent-tint, var(--accent-soft));
	}
	/* The pen's circle: not quite round, not quite level. */
	.options button.picked {
		border-color: var(--pen);
		border-radius: 52% 48% 55% 45% / 60% 52% 48% 40%;
		color: var(--pen);
		rotate: -1deg;
		animation: circle 0.18s var(--ease-out);
	}
	.checked .options button.picked {
		border-color: var(--right);
		color: var(--right);
	}
	.checked .options button.picked.no {
		border-color: var(--wrong);
		color: var(--wrong);
		text-decoration: line-through;
	}
	.options button:focus-visible {
		outline: 2px solid var(--accent-ink);
		outline-offset: 2px;
	}
	.options button:disabled {
		cursor: default;
	}
	@keyframes circle {
		from {
			scale: 1.15;
			opacity: 0.4;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.options button.picked {
			animation: none;
		}
	}

	/* The teacher's pen. */
	.verdict {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.3rem 0.5rem;
		align-items: center;
		font-size: var(--step--1);
		font-weight: 600;
	}
	.verdict.right {
		color: var(--right);
	}
	.verdict.capitals {
		color: var(--ochre-ink);
	}
	.verdict.wrong {
		color: var(--wrong);
	}
	.verdict.open {
		color: var(--ink-muted);
	}
	.verdict b {
		color: var(--ink);
	}
	.own {
		min-height: 2rem;
		padding: 0.1rem 0.6rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		background: none;
		color: var(--ink-muted);
		font: inherit;
		font-size: 0.8rem;
		cursor: pointer;
	}
	/* What the paper gives to read first: the chat's lines, a short text, the word box. */
	.intro {
		margin: 0.7rem 0 0.2rem 2.45rem;
		padding: 0.6rem 0.8rem;
		border-inline-start: 3px solid var(--accent, var(--navy));
		background: var(--accent-tint, #f4f1ea);
		border-radius: 0 6px 6px 0;
		font-family: var(--serif, inherit);
		line-height: 1.5;
	}
	.intro p {
		margin: 0;
	}
	.intro p + p {
		margin-top: 0.3rem;
	}
	.intro.one {
		font-family: inherit;
		font-weight: 600;
	}
	@media (max-width: 43.99rem) {
		.intro {
			margin-inline-start: 0;
		}
	}
	.note.model b {
		font-weight: 600;
		color: var(--ink);
	}
	.note {
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 2.75rem;
		padding: 0 1.6rem;
		border: 2px solid var(--accent-ink);
		border-radius: 999px;
		background: var(--accent-ink);
		color: #fff;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}
	.btn.ghost {
		background: transparent;
		color: var(--accent-ink);
	}
	.btn:focus-visible,
	.listen:focus-visible {
		outline: 2px solid var(--navy);
		outline-offset: 2px;
	}

	/* Two columns where the printed page has them; the text under its title. */
	@media (min-width: 44rem) {
		.ex > :not(header) {
			margin-inline-start: 2.45rem;
		}
		.items.short {
			grid-template-columns: 1fr 1fr;
		}
		.items.write label,
		.items.match label,
		.items.clocks label {
			grid-template-columns: fit-content(50%) minmax(0, 1fr);
		}
		.items.tags {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	.sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
	}
</style>
