<script lang="ts">
	// The fix round's strip, in place of the run's bar: which question of the
	// round this is, and what went wrong on it before (domain/fixRound).
	import { t } from '$lib/i18n/t';

	let {
		i,
		n,
		last = null,
		fresh = false,
		locale
	}: {
		i: number;
		n: number;
		/** What was typed on this one last time. */
		last?: string | null;
		/** A new question on the same point, not the one missed. */
		fresh?: boolean;
		locale: string;
	} = $props();
</script>

<div class="fix-strip" role="status">
	<strong>{t('Fix round')}</strong>
	<span class="tnum">{t('{i} of {n}', { i: i + 1, n })}</span>
	{#if last}
		<span class="was">{t('Last time:')} <s lang={locale}>{last}</s></span>
	{:else if fresh}
		<span class="was">{t('A new sentence on the same point.')}</span>
	{/if}
</div>

<style>
	.fix-strip {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.3rem 0.8rem;
		margin: 0 0 0.75rem;
		padding: 0.55rem 0.9rem;
		border-radius: var(--radius-sm);
		background: var(--surface-alt);
		font-size: var(--step--1);
	}

	strong {
		color: var(--accent-ink);
	}

	.was {
		color: var(--ink-muted);
	}
</style>
