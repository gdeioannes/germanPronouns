<script lang="ts">
	// The site's footer, on every page: the main sections and the disclaimer. It is the one place a reader (or a crawler) on any page
	// can reach every part of the site from, so no page is a dead end.
	import { page } from '$app/state';
	import Logo from '$lib/components/Logo.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { t } from '$lib/i18n/t';
	import { lang } from '$lib/i18n/lang.svelte';
	import ShareNudge from '$lib/components/ShareNudge.svelte';
	import NewsletterSignup from '$lib/components/NewsletterSignup.svelte';
	import { englishHere, myCourses } from '$lib/state/courses.svelte';
	import { ENGLISH_BOOKS_PATH, ENGLISH_COURSE, ENGLISH_HOME, ENGLISH_NEWS_PATH, onlyLang } from '$lib/i18n/paths';
	import { enHref, tes } from '$lib/i18n/tes';
	import InstaCard from '$lib/components/InstaCard.svelte';

	// The course and its version come from the root layout's
	// load (see +layout.server.ts), so every page shows the same footer
	// without having to pass anything down.
	const site = $derived(page.data.site);
	// The course the learner is on (state/courses); the default one until that is read.
	const courseHref = $derived(
		onlyLang(page.url.pathname) ? enHref(`/course/${ENGLISH_COURSE}`) : myCourses.loaded && myCourses.list.length > 1 ? myCourses.href : (site?.courseHref ?? '/')
	);
	const version = $derived(site?.version);
	/** On the English course the German course's sections (its library, games, newsletter, Instagram) are left out. */
	const english = $derived(englishHere(page.url.pathname));

	/**
	 * `compact`: one slim row, for pages that must fit a phone screen without
	 * scrolling (the swipe-deck home). The disclaimer shrinks to a line.
	 */
	/** `share`: off where the page around the footer already offers it (an exercise's More panel). */
	let { compact = false, share = true }: { compact?: boolean; share?: boolean } = $props();

	// The band above the links: on a phone the top bar has no room for a share
	// button, so this is where a reader who got to the end of a page finds it.
	const NO_SHARE = new Set(['/settings', '/backoffice', '/backoffice/analytics', '/backoffice/analytics/analysis', '/legal', '/contact', '/credits', '/forum/new']);
	const canShare = $derived(share && !compact && !NO_SHARE.has(page.route.id ?? ''));
</script>

<footer class="foot" class:compact>
	{#if canShare}
		<div class="pass-on"><ShareNudge where="footer" {english} /></div>
	{/if}
	<!-- In every interface language; the form says where the emails are in English.
	     The newsletter and the Instagram post are the German course's: not on the English one. -->
	{#if !compact && !english && !page.route.id?.startsWith('/newsletter') && page.route.id !== '/changelog'}
		<div class="newsletter"><NewsletterSignup where="footer" band /></div>
	{/if}
	<!-- Today's Instagram post in one row; the home page shows it big instead. -->
	{#if !compact && !english && page.route.id !== '/'}
		<div class="insta-row"><InstaCard where="footer" slim /></div>
	{/if}
	<div class="about">
		<a class="brand" href="/">
			<Logo tile size="1.75rem" />
			<span>Language Quiz</span>
		</a>
		<p class="legal">
			<!-- Compact (the swipe-deck home): only the imprint link stays; the
			     disclaimer is in the full footer on every other page and on /legal. -->
			{#if !compact}
				{t('Language Quiz is an independent study aid, not affiliated with or endorsed by any examination body.')}
				{t('Part of')} <a href="https://www.100words.org/en/" rel="noopener">100words.org</a>.
			{/if}
			<a href="/legal">{t('Imprint and privacy notice')}</a>.{#if version}{' '}<span class="version">{t('Content version {version}.', { version })}</span>{/if}
		</p>
	</div>
	<nav class="quick" aria-label={t('Footer')}>
		<div class="group">
			<h2>{t('Learn')}</h2>
			<a href={courseHref}>{t('The course')}</a>
			{#if lang.es && !english}<a href={enHref(ENGLISH_HOME)}>{tes('Curso de inglés')}</a>{/if}
			{#if !english}<a href="/level-check">{t('Your level')}</a>{/if}
			{#if !lang.limited}
				<a href="/words">Word library</a>
				<a href="/words/nouns">German nouns</a>
				<a href="/words/verbs">German verbs</a>
				<a href="/german-faq">German FAQ</a>
			{/if}
		</div>
		<div class="group">
			<h2>{t('Read')}</h2>
			<a href={english ? enHref(ENGLISH_BOOKS_PATH) : '/books'}>{t('The books')}</a>
			{#if !lang.limited}
				<a href="/literature">Literature</a>
				<a href="/charts">Grammar charts</a>
				<a href="/stories">Stories</a>
			{/if}
		</div>
		<!-- Turkish mode: the games are English-only for now. -->
		{#if !lang.limited}
		<div class="group">
			<h2>Play</h2>
			<a href="/play/schreib-mir" lang="de">Schreib mir!</a>
			<a href="/play/ja-nein" lang="de">Ja oder Nein?</a>
			<a href="/play/wortbloecke" lang="de">Wortblöcke</a>
		</div>
		{/if}
		<div class="group">
			<h2>{t('Site')}</h2>
			<a href="/about">{t('About')}</a>
			<a href="/about#accessibility">{t('Accessibility')}</a>
			<!-- The German course's changes, in its languages; the English course has its own below. -->
			{#if !lang.limited || (!english && !lang.pt)}<a href="/changelog">{t("What's new")}</a>{/if}
			{#if !lang.limited}<a href="/forum">Forum</a>{/if}
			<!-- The English course's own two, in Spanish or Portuguese: what changed, and its room of the forum. -->
			{#if english}
				<a href={enHref(ENGLISH_NEWS_PATH)}>{tes('Novedades')}</a>
				<a href="/forum">{tes('Foro')}</a>
			{/if}
			{#if !english}<a href="/newsletter">{t('Newsletter')}</a>{/if}
			<a href="/contact">{t('Contact')}</a>
			<a href="/legal">{t('Legal & privacy')}</a>
			<a href="/credits">{t('Picture credits')}</a>
			<a href="/settings" rel="nofollow">{t('Settings')}</a>
		</div>
	</nav>
</footer>

<style>
	.foot {
		max-width: 72rem;
		margin: 3rem auto 0;
		padding: 2.5rem 1.25rem 3rem;
		border-top: 1px solid var(--line);
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.foot:not(.compact) {
		display: grid;
		grid-template-columns: minmax(15rem, 1.3fr) 3.2fr;
		gap: 2rem 3rem;
		align-items: start;
	}

	.pass-on,
	.newsletter,
	.insta-row {
		grid-column: 1 / -1;
		font-size: 1rem;
	}

	/* Until the post is picked in the browser, the row takes no gap. */
	.insta-row:not(:has(:global(a))) {
		display: none;
	}

	.about {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		width: fit-content;
		font-weight: 800;
		font-size: var(--step-0);
		color: var(--heading);
		text-decoration: none;
	}

	.quick {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem 2rem;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.quick h2 {
		margin: 0 0 0.25rem;
		font-family: inherit;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--heading);
	}

	.quick a {
		overflow-wrap: anywhere;
		color: var(--ink-muted);
		text-decoration: none;
		font-weight: 600;
		width: fit-content;
	}

	.quick a:hover {
		color: var(--heading);
	}

	@media (max-width: 48rem) {
		/* minmax(0, …): a long word (French, Ukrainian) wraps instead of
		   widening the page past a 320 px screen. */
		.foot:not(.compact) {
			grid-template-columns: minmax(0, 1fr);
		}
		.about {
			order: 2;
		}
		.quick {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.foot p {
		margin: 0;
		max-width: 60ch;
		line-height: 1.55;
	}

	/* -- compact: a single slim row ---------------------------------------- */
	.foot.compact {
		margin-top: 0;
		padding: 0.75rem 1.25rem 0.9rem;
		font-size: 0.74rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem 1.5rem;
	}

	/* Compact: the top bar already carries the brand; the legal line stays. */
	.foot.compact .about {
		display: contents;
	}

	.foot.compact .brand {
		display: none;
	}

	/* Links first, the legal line after, as in the single-row design. */
	.foot.compact .legal {
		order: 2;
	}

	/* Compact: the groups dissolve into one flat row, headings hidden. */
	.foot.compact .quick {
		display: flex;
		flex-wrap: wrap;
		margin: 0;
		gap: 0.4rem 1rem;
		font-size: 0.78rem;
	}

	.foot.compact .group {
		display: contents;
	}

	.foot.compact .quick h2 {
		display: none;
	}

	/* On a phone the links go: the compact top bar already carries home (the
	   logo), the word library and settings. Only the imprint link stays. */
	@media (max-width: 36rem) {
		.foot.compact .quick {
			display: none;
		}
		.foot.compact {
			justify-content: center;
			padding: 0.4rem 1.25rem calc(0.6rem + env(safe-area-inset-bottom));
			border-top: 0;
			font-size: 0.66rem;
			text-align: center;
		}
		/* The version is for support questions, not for every phone screen. */
		.foot.compact .version {
			display: none;
		}
	}

	.foot.compact p {
		max-width: none;
		line-height: 1.35;
	}
</style>
