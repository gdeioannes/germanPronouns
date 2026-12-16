<script lang="ts">
	// The practice rounds on offer, as the board and the practice page list
	// them. The first one still to do is framed: that is the suggestion, and
	// there is only ever one.
	import Icon from '$lib/icons/Icon.svelte';
	import type { PracticeRound } from '$lib/domain/practiceRounds';
	import { roundText } from '$lib/domain/roundText';
	import { t } from '$lib/i18n/t';

	let {
		rounds,
		courseId,
		locale,
		hrefOf,
		suggest = true,
		short = false,
		onopen
	}: {
		rounds: (PracticeRound & { doneToday: boolean })[];
		courseId: string;
		locale: string;
		hrefOf: (id: string) => string;
		/** Frame the first round still to do. */
		suggest?: boolean;
		/** On a phone, only the first three. */
		short?: boolean;
		onopen?: (id: string) => void;
	} = $props();
</script>

<ul class:short>
	{#each rounds as round, i (round.id)}
		{@const text = roundText(round, courseId)}
		{@const german = courseId.startsWith('de') ? 'de' : undefined}
		<li class:top={suggest && i === 0 && !round.doneToday} class:done={round.doneToday}>
			<a href={hrefOf(round.id)} onclick={() => onopen?.(round.id)}>
				<span class="n"><b class="tnum">{round.items.length}</b><small>{text.unit}</small></span>
				<span class="what">
					<b lang={text.titleIsExercise || round.id === 'articles' ? german : undefined}>{text.title}</b>
					{#if text.sample?.length}
						<span class="sample" lang={locale}>{text.sample.join(' · ')}{round.items.length > text.sample.length ? ' …' : ''}</span>
					{:else}
						<span>{text.why}</span>
					{/if}
				</span>
				<span class="go">
					{#if round.doneToday}<Icon name="check" size="1em" /> {t('Done today')}
					{:else}{t('{n} min', { n: round.minutes })} <Icon name="arrowRight" size="1em" />{/if}
				</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		gap: 0.6rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: grid;
		grid-template-columns: 4.2rem minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.2rem 0.9rem;
		min-height: 4.4rem;
		padding: 0.65rem 1rem 0.65rem 0.6rem;
		padding-inline: 0.6rem 1rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--ink);
		text-decoration: none;
		transition:
			border-color var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	a:hover {
		border-color: var(--accent);
		transform: translateY(-1px);
	}

	.top a {
		border-color: var(--navy);
		box-shadow: inset 0 0 0 1px var(--navy);
	}

	.n {
		display: grid;
		justify-items: center;
		text-align: center;
	}

	.n b {
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: 1.9rem;
		font-weight: 700;
		line-height: 1.05;
		color: var(--heading);
	}

	.n small {
		font-size: 0.72rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.what {
		display: grid;
		gap: 0.1rem;
		min-width: 0;
	}

	.what b {
		font-size: var(--step-0);
		line-height: 1.3;
	}

	.what span {
		font-size: var(--step--1);
		line-height: 1.4;
		color: var(--ink-muted);
	}

	.what .sample {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: 0.98rem;
		color: var(--ink);
	}

	.go {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		font-size: var(--step--1);
		font-weight: 700;
		white-space: nowrap;
		color: var(--accent-ink);
	}

	.done a {
		background: transparent;
	}

	.done .n b,
	.done .what b {
		color: var(--ink-muted);
	}

	.done .go {
		color: var(--right);
	}

	:global(html[dir='rtl']) .what b,
	:global(html[dir='rtl']) .what .sample {
		text-align: right;
	}

	@media (max-width: 36rem) {
		.short li:nth-child(n + 4) {
			display: none;
		}
	}

	@media (max-width: 30rem) {
		a {
			grid-template-columns: 3.6rem minmax(0, 1fr);
			gap: 0.15rem 0.7rem;
		}

		.n {
			grid-row: span 2;
		}
	}
</style>
