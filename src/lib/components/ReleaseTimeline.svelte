<script lang="ts">
	// A list of releases as a timeline: a rail on the left, a card per release.
	// The changelog page of each course lays its own entries out with it
	// (content/changelog germanChangelog / englishChangelog).
	import Icon from '$lib/icons/Icon.svelte';
	import type { ShownEntry } from '$lib/i18n/changelog.svelte';
	import { t } from '$lib/i18n/t';

	let {
		entries,
		/** The locale the dates are written in ("2 October 2026", "2 de octubre de 2026"). */
		locale = 'en-GB'
	}: { entries: ShownEntry[]; locale?: string } = $props();

	// In a second language the older entries were never translated: one line
	// says so where they begin (0 = nothing to say).
	const englishFrom = $derived(entries.findLastIndex((e) => !e.english) + 1);

	// A written-out date reads better than an ISO one, and <time> keeps the
	// machine-readable form for crawlers.
	const formatter = $derived(new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }));
	const pretty = (date: string) => formatter.format(new Date(`${date}T00:00:00`));

	// An Instagram name in an entry ("@language.quiz", a learner we thank) links to that profile.
	// Not an e-mail address: the @ must open a word.
	const handles = (item: string): { text: string; name?: string }[] =>
		item.split(/((?<![\w.])@[A-Za-z0-9_](?:[A-Za-z0-9_.]*[A-Za-z0-9_])?)/).map((text, i) => (i % 2 ? { text, name: text.slice(1) } : { text }));
</script>

<ol class="timeline">
	{#each entries as entry, i (entry.date + entry.title)}
		{#if i === englishFrom && i > 0}<li class="older">{t('Earlier entries are in English.')}</li>{/if}
		<li class="release" class:highlight={entry.highlight}>
			<time datetime={entry.date}>{pretty(entry.date)}</time>
			<h2 lang={entry.english ? 'en' : undefined} dir={entry.english ? 'ltr' : undefined}>
				{#if entry.highlight}<Icon name="star" size="1em" />{/if}
				{entry.title}
			</h2>
			<ul lang={entry.english ? 'en' : undefined} dir={entry.english ? 'ltr' : undefined}>
				{#each entry.items as item (item)}
					<li>{#each handles(item) as part, k (k)}{#if part.name}<a href="https://www.instagram.com/{part.name}/" rel="noopener" dir="ltr">{part.text}</a>{:else}{part.text}{/if}{/each}</li>
				{/each}
			</ul>
			{#if entry.link}<p class="more" lang={entry.english ? 'en' : undefined}><a href={entry.link.href}>{entry.link.label} <Icon name="arrowRight" size="1em" /></a></p>{/if}
		</li>
	{/each}
</ol>

<style>
	.more {
		margin: 0.75rem 0 0;
		font-weight: 700;
	}
	.more a {
		color: var(--accent-ink);
	}
	/* -- the timeline: a rail on the left, a card per release -------------- */

	.timeline {
		position: relative;
		margin: 0;
		padding-block: 0;
		padding-inline: 1.4rem 0;
		list-style: none;
	}

	.timeline::before {
		content: '';
		position: absolute;
		top: 0.6rem;
		bottom: 0.6rem;
		inset-inline-start: 0.3rem;
		width: 2px;
		background: var(--line);
	}

	.older {
		margin: 1.75rem 0 1.1rem;
		color: var(--ink-muted);
		font-weight: 600;
	}

	.release {
		position: relative;
		padding: 1.35rem 1.6rem;
		margin-bottom: 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	/* The dot that ties each card to the rail. */
	.release::before {
		content: '';
		position: absolute;
		top: 1.75rem;
		inset-inline-start: -1.4rem;
		width: 10px;
		height: 10px;
		transform: translateX(calc(-4px * var(--flip)));
		border-radius: 50%;
		background: var(--ink-muted);
		border: 2px solid var(--bg);
	}

	.release.highlight {
		border-color: var(--line-strong);
	}

	.release.highlight::before {
		background: var(--heading);
	}

	.release time {
		font-size: var(--step--1);
		font-weight: 600;
		color: var(--ink-muted);
	}

	.release h2 {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		margin: 0.25rem 0 0.6rem;
		font-size: 1.15rem;
	}

	.release ul {
		margin: 0;
		padding-inline-start: 1.1rem;
	}

	.release ul li {
		margin: 0.35rem 0;
		line-height: 1.55;
	}

	@media (max-width: 36rem) {
		.timeline {
			padding-inline-start: 1.1rem;
		}
		.release {
			padding: 1.1rem 1.2rem;
		}
		.release::before {
			inset-inline-start: -1.1rem;
		}
	}
</style>
