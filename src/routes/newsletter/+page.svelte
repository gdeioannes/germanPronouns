<script lang="ts">
	// The newsletter's own page: the sign-up form and what to expect. This is
	// the address the quiet mentions link to (the download panel, a book's
	// page, the tip after a few finished exercises) and the one to print or
	// share: languagequiz.org/newsletter. `?from=` says which mention brought
	// the reader, so the statistics show which placement earns its place.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import NewsletterSignup from '$lib/components/NewsletterSignup.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { returnTo, returnLabel } from '$lib/state/returnTo.svelte';
	import { breadcrumbLd } from '$lib/seo';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { t } from '$lib/i18n/t';
	import { track } from '$lib/services/analytics';
	import { lang } from '$lib/i18n/lang.svelte';
	import { ISSUES } from '$lib/content/newsletter';

	const FROM = new Set(['download', 'book-page', 'results', 'book']);
	let where = $state('page');
	// Read in the browser: the page is prerendered, so the query is not known before.
	onMount(() => {
		const from = new URLSearchParams(location.search).get('from') ?? '';
		// A book's own mentions say book, spot and wording: pdf-a1-1-ch03-weekly (Book2.svelte NEWS).
		if (FROM.has(from) || /^(pdf|reader|qr)-[a-z0-9-]{1,40}$/.test(from)) where = from;
		// The arrival itself, so a wording's clicks can be set against its sign-ups.
		if (where !== 'page') track('newsletter_open', { where });
	});
</script>

<Seo
	title="Newsletter: what's new in Language Quiz, once a week"
	description="One short email a week about the free German course: new lessons, new reading and listening texts, new book editions and what was fixed. Unsubscribe with one click."
	path="/newsletter"
	jsonLd={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Newsletter', path: '/newsletter' }])]}
/>

<SiteNav courseHref={page.data.site?.courseHref ?? '/'} />

<main class="page">
	<a class="back-link" href={returnTo.path}><Icon name="arrowLeft" size="1em" /> {returnLabel(returnTo.path)}</a>
	<h1>{t('The weekly update')}</h1>
	<p class="lede">
		{t('The course and its books keep changing: new lessons, new texts, corrected editions. One short email a week tells you what arrived, so you do not have to come and look.')}
	</p>

	{#key where}
		<NewsletterSignup {where} />
	{/key}

	<section>
		<h2>{t('What you get')}</h2>
		<ul>
			<li>{t('New in the course: lessons, exercises, reading and listening texts.')}</li>
			<li>{t('New book editions: when a book you downloaded has been corrected or extended.')}</li>
			<li>{t('What was fixed: mistakes found and put right.')}</li>
		</ul>
		<p>
			{t('Nothing else: no advertising, and your address is never passed on. Every email ends with a link that unsubscribes you with one click.')}
			<a href="/legal#newsletter">{t('Privacy notice')}</a>
		</p>
	</section>

	<!-- The issues so far, each with its stories at full length. English only, like the newsletter. -->
	{#if !lang.limited && ISSUES.length}
		<section>
			<h2>Past issues</h2>
			<ul class="issues">
				{#each ISSUES as issue (issue.slug)}
					<li>
						<a href="/newsletter/{issue.slug}">
							<span class="when">{issue.number} · {issue.month}</span>
							<strong>{issue.headlineEn}</strong>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</main>

<SiteFooter />

<style>
	h1 {
		margin: 0 0 0.5rem;
	}

	.lede {
		margin: 0 0 1.75rem;
		max-width: 56ch;
		color: var(--ink-muted);
	}

	section {
		margin: 2.5rem 0 0;
		max-width: 62ch;
	}

	h2 {
		margin: 0 0 0.6rem;
	}

	ul {
		margin: 0 0 1rem;
		padding-inline-start: 1.2rem;
		line-height: 1.6;
	}

	.issues {
		list-style: none;
		padding: 0;
	}

	.issues a {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.25rem 0.9rem;
		padding: 0.8rem 0;
		border-top: 1px solid var(--line);
		text-decoration: none;
		color: var(--heading);
	}

	.issues .when {
		font-size: var(--step--1);
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}
</style>
