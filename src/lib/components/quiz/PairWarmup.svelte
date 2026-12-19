<script lang="ts">
	// The matching game (domain/pairWarmup): a drill's words in two columns,
	// the learner's language beside German, to read and hear first. "GO!"
	// shuffles the German column; the learner taps a word on one side and its
	// partner on the other. A found pair slides back into its row, so the
	// finished board is the table they started from. A miss shakes.
	//
	// It is the first (bronze) step of its drill's medal ladder (see
	// FillBlankQuiz): it opens on "the idea" of the exercise, and every try at
	// a pair is one answer on the drill's run, right or wrong, as a sentence
	// is. A board cleared before the run is over is dealt again; the drill
	// says when the run is over. A wrong try is listed under the word picked
	// first: that is the one the learner was trying to place.
	import { t } from '$lib/i18n/t';
	import { flip } from 'svelte/animate';
	import { cubicOut } from 'svelte/easing';
	import { untrack } from 'svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { pairMatches, placeTile, shuffleTiles, type WarmupPair } from '$lib/domain/pairWarmup';
	import { effectsCalm, react, shakeOn } from '$lib/motion/fx.svelte';
	import { playSound } from '$lib/services/sounds';
	import { tts } from '$lib/services/speech';
	import { announce } from '$lib/a11y.svelte';
	import { track } from '$lib/services/analytics';
	import { learning } from '$lib/domain/learning';

	let {
		quizId,
		pairs,
		locale,
		idea,
		onTry,
		onNext,
		onLesson,
		skipLabel
	}: {
		quizId: string;
		pairs: WarmupPair[];
		locale: string;
		/** The exercise's idea in one line, the first thing on the board. */
		idea?: string;
		/**
		 * A try at a pair: the pair it was for (the word picked first) and
		 * whether it was right. Returns false once the run is over.
		 */
		onTry: (id: string, right: boolean) => boolean;
		/** On to the sentences: skipped (`I know these`). */
		onNext: () => void;
		/** Opens the full lesson instead. */
		onLesson?: () => void;
		/** The skip link while playing; a drill skips to its sentences. */
		skipLabel?: string;
	} = $props();

	const all = untrack(() => pairs);
	/**
	 * At most this many pairs on the board, so it fits one screen without
	 * scrolling. A longer list is played in turns: each new deal starts where
	 * the last one stopped, so every word comes up.
	 */
	const BOARD = 8;
	function boardAt(deal: number): WarmupPair[] {
		if (all.length <= BOARD) return all;
		const start = (deal * BOARD) % all.length;
		return Array.from({ length: BOARD }, (_, i) => all[(start + i) % all.length]);
	}
	let dealt = 0;
	let rows = $state<WarmupPair[]>(boardAt(0));
	/** The language taught: German, or English in the English course. */
	const taught = untrack(() => learning(locale));
	const ids = $derived(rows.map((p) => p.id));
	const byId = Object.fromEntries(all.map((p) => [p.id, p]));

	let phase = $state<'learn' | 'shuffle' | 'play' | 'done'>('learn');
	/** The German column, top to bottom. */
	let order = $state<string[]>(untrack(() => rows.map((p) => p.id)));
	/** English rows found, and the German tiles that found them. */
	let foundRows = $state<string[]>([]);
	let foundTiles = $state<string[]>([]);
	let pick = $state<{ side: 'en' | 'de'; id: string } | null>(null);
	let shakes = $state<Record<string, number>>({});
	let misses = $state(0);
	let started = 0;
	let flash = $state<string | null>(null);

	let timers: ReturnType<typeof setTimeout>[] = [];
	$effect(() => () => timers.forEach(clearTimeout));

	const calm = effectsCalm();
	const MOVE = calm ? 0 : 420;

	function say(de: string) {
		void tts.speak(de, { locale, skipCloud: true });
	}

	function go() {
		started = Date.now();
		track('warmup_start', { quiz: quizId });
		deal();
	}

	/** Shuffles the German column and starts play; again for a cleared board. */
	function deal() {
		foundRows = [];
		foundTiles = [];
		pick = null;
		rows = boardAt(dealt++);
		order = rows.map((p) => p.id);
		if (calm) {
			order = shuffleTiles(ids);
			phase = 'play';
			return;
		}
		// Mixed like cards: three quick passes, then the deal.
		phase = 'shuffle';
		playSound('right');
		for (let pass = 0; pass < 3; pass++) {
			timers.push(setTimeout(() => (order = shuffleTiles(order)), pass * 330));
		}
		timers.push(
			setTimeout(() => {
				order = shuffleTiles(ids);
				phase = 'play';
			}, 3 * 330 + 120)
		);
	}

	function tap(side: 'en' | 'de', id: string) {
		if (phase === 'learn' || phase === 'done') return say(byId[id].de);
		if (phase !== 'play') return;
		if (side === 'en' ? foundRows.includes(id) : foundTiles.includes(id)) return;
		if (side === 'de') say(byId[id].de);
		if (!pick || pick.side === side) {
			pick = pick?.side === side && pick.id === id ? null : { side, id };
			return;
		}
		const row = side === 'en' ? id : pick.id;
		const tile = side === 'de' ? id : pick.id;
		const first = pick.id;
		pick = null;
		if (pairMatches(all, row, tile)) {
			const more = onTry(row, true);
			foundRows = [...foundRows, row];
			foundTiles = [...foundTiles, tile];
			if (side === 'en') say(byId[tile].de);
			react(true, document.querySelector(`[data-tile="${tile}"]`), foundRows.length);
			flash = row;
			order = placeTile(order, tile, ids.indexOf(row));
			announce(t('{en} is {de}', { en: byId[row].en, de: byId[tile].de }));
			if (!more) finish();
			// Cleared with tries still to go: the board is dealt again.
			else if (foundRows.length === rows.length) timers.push(setTimeout(deal, MOVE + 250));
		} else {
			misses += 1;
			if (!onTry(first, false)) finish();
			playSound('wrong');
			shakes = { ...shakes, [row]: (shakes[row] ?? 0) + 1, [tile]: (shakes[tile] ?? 0) + 1 };
		}
	}

	function finish() {
		const seconds = Math.round((Date.now() - started) / 1000);
		track('warmup_done', { quiz: quizId, misses, seconds });
		// The drill's run summary brings its own sound and takes the board.
		timers.push(setTimeout(() => (phase = 'done'), MOVE + 250));
	}

	function skip() {
		track('warmup_skipped', { quiz: quizId, at: phase });
		onNext();
	}
</script>

<section class="warmup" aria-labelledby="warmup-title">
	<header class="head">
		{#if phase === 'learn'}
			{#if idea}
				<p class="kicker">{t('The idea')}</p>
				<h2 id="warmup-title" class="idea">{idea}</h2>
			{:else}
				<p class="kicker">{t('Warm-up · {n} words', { n: rows.length })}</p>
				<h2 id="warmup-title">{t('Meet the words')}</h2>
			{/if}
			<p class="say">{taught.ui?.pairMix ?? t('Tap a word to hear it. When you are ready, the German side gets mixed up.')}</p>
		{:else if phase === 'done'}
			<h2 id="warmup-title">{t('Done!')}</h2>
		{:else}
			<p class="kicker">{t('{n} of {total} pairs', { n: foundRows.length, total: rows.length })}</p>
			<h2 id="warmup-title">{t('Find the pairs')}</h2>
			<p class="say">{t('Tap a word, then its partner.')}</p>
		{/if}
	</header>

	<div class="board" class:mixing={phase === 'shuffle'}>
		<ul class="col en" aria-label={t('Meaning')}>
			{#each rows as p (p.id)}
				{@const found = foundRows.includes(p.id)}
				<li>
					<button
						type="button"
						class="tile"
						class:found
						class:picked={pick?.side === 'en' && pick.id === p.id}
						class:flash={flash === p.id}
						aria-pressed={pick?.side === 'en' && pick.id === p.id}
						disabled={phase === 'shuffle' || (phase === 'play' && found)}
						use:shakeOn={shakes[p.id] ?? 0}
						onclick={() => tap('en', p.id)}>{p.en}</button
					>
				</li>
			{/each}
		</ul>
		<ul class="col de" aria-label={taught.selfName} lang={taught.code}>
			{#each order as id (id)}
				{@const found = foundTiles.includes(id)}
				<li animate:flip={{ duration: phase === 'shuffle' ? 300 : MOVE, easing: cubicOut }}>
					<button
						type="button"
						class="tile"
						class:found
						class:picked={pick?.side === 'de' && pick.id === id}
						class:hidden-word={phase === 'shuffle'}
						data-tile={id}
						aria-pressed={pick?.side === 'de' && pick.id === id}
						disabled={phase === 'shuffle' || (phase === 'play' && found)}
						use:shakeOn={shakes[id] ?? 0}
						onclick={() => tap('de', id)}
					>
						{#if phase === 'learn'}<Icon name="volume" size="0.85em" />{/if}
						<span>{byId[id].de}</span>
					</button>
				</li>
			{/each}
		</ul>
	</div>

	<footer class="actions">
		{#if phase === 'learn'}
			<button type="button" class="btn go" onclick={go}>{t('GO!')}</button>
			<button type="button" class="link" onclick={skip}>{t('I know these')}</button>
		{:else if phase === 'done'}
			<!-- The drill's run summary takes the board a moment later. -->
		{:else}
			<button type="button" class="link" onclick={skip} disabled={phase === 'shuffle'}>{skipLabel ?? t('Skip to the sentences')}</button>
		{/if}
		{#if onLesson && phase !== 'shuffle'}
			<button type="button" class="link" onclick={onLesson}>
				<Icon name="book" size="1em" />{t('Read the lesson')}
			</button>
		{/if}
	</footer>
</section>

<style>
	.warmup {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding: 1.1rem 1.1rem 1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--paper);
	}

	.head h2 {
		margin: 0.1rem 0 0.2rem;
		font-size: var(--step-2);
		line-height: 1.15;
	}
	.head h2.idea {
		font-size: var(--step-1);
		line-height: 1.3;
	}
	.kicker {
		margin: 0;
		color: var(--accent-ink);
		font-size: var(--step--1);
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	.say {
		margin: 0;
		color: var(--ink-muted);
	}

	.board {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
	}
	.col {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.tile {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		width: 100%;
		min-height: 2.75rem;
		padding: 0.35rem 0.6rem;
		border: 2px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--paper);
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		line-height: 1.15;
		text-align: center;
		cursor: pointer;
		transition:
			background-color 0.2s,
			border-color 0.2s,
			color 0.2s,
			transform 0.12s;
	}
	.de .tile {
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 700;
	}
	.tile:hover:not(:disabled) {
		border-color: var(--accent);
	}
	.tile:active:not(:disabled) {
		transform: scale(0.97);
	}
	.tile.picked {
		border-color: var(--navy);
		background: var(--navy);
		color: var(--paper);
	}
	.tile.found {
		border-color: var(--right);
		background: var(--right-bg);
		color: var(--right);
		cursor: default;
	}
	.tile.found:hover {
		border-color: var(--right);
	}
	.tile:disabled {
		opacity: 1;
	}
	.tile.flash {
		animation: pop 0.35s ease-out;
	}
	@keyframes pop {
		50% {
			transform: scale(1.06);
		}
	}

	/* While the cards are mixed, the words are face down. */
	.mixing .de .tile {
		background: var(--accent);
		border-color: var(--accent);
	}
	.tile.hidden-word span {
		visibility: hidden;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 1rem;
	}
	.go {
		min-width: 9rem;
		font-size: var(--step-1);
		font-weight: 800;
		letter-spacing: 0.04em;
	}
	.link {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.3rem 0;
		border: 0;
		background: none;
		color: var(--accent-ink);
		font: inherit;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.2em;
		cursor: pointer;
	}
	.link:disabled {
		visibility: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		.tile.flash {
			animation: none;
		}
	}
</style>
