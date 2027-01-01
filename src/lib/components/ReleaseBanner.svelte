<script lang="ts">
	// A one-line notice at the top of every page after a release that changed
	// the content: the German was reviewed, the app and the books carry the
	// corrections, a downloaded book should be fetched again. It is closed
	// with one tap and stays closed for this version; the next release brings
	// it back. Never on the book pages themselves (they are printed to PDF)
	// or the dev pages; nor on an exercise, a game or a book code's landing,
	// where it took the top fifth of a phone from someone who came to do one
	// thing. They meet it on the next page that is about the site.
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { t } from '$lib/i18n/t';
	import { APP_VERSION } from '$lib/version';
	import { bannerRelease, englishBannerRelease } from '$lib/content/changelog';
	import { track } from '$lib/services/analytics';
	import { englishHere, myCourses } from '$lib/state/courses.svelte';
	import { ENGLISH_COURSE, ENGLISH_NEWS_PATH } from '$lib/i18n/paths';
	import { enHref, enLang, tes } from '$lib/i18n/tes';
	// The newest release that says in one line what it changed; without one
	// the generic line stands in.
	const release = bannerRelease();

	const KEY = 'releaseBannerSeen';
	let shown = $state(false);

	// The English course has a notice of its own instead: the banner line of
	// its newest release (content/changelog, course 'en_cert_a1'), in Spanish
	// or Portuguese, the languages that course is read in, with a link to its
	// page of changes. Closed once, it stays closed until a newer release brings one.
	const englishRelease = $derived(englishBannerRelease(enLang()));
	const ENGLISH_KEY = 'englishNoticeSeen';
	let englishShown = $state(false);

	onMount(() => {
		if (!browser) return;
		try {
			// Versions are dates (2026.12.09, then 2026.12.09b), so they compare as text.
			// "Not the same" brought the banner back whenever a page still ran an older
			// build than the one it was closed on (a cached page, a second preview):
			// it stays closed for the version it was closed on and every older one.
			shown = (localStorage.getItem(KEY) ?? '') < APP_VERSION;
		} catch {
			shown = true;
		}
		try {
			// Releases are dated, so they compare as text.
			englishShown = !!englishRelease && (localStorage.getItem(ENGLISH_KEY) ?? '') < englishRelease.date;
		} catch {
			englishShown = !!englishRelease;
		}
	});

	// Nor on the English course, nor anywhere for someone whose course is
	// English: these notes and these books are the German course's.
	const learnsEnglish = $derived(myCourses.loaded && myCourses.active === ENGLISH_COURSE);
	const english = $derived(learnsEnglish || englishHere(page.url.pathname));
	const quietPage = $derived(/\/book2\/|\/quiz\/|\/(b|play)\/|^\/dev\b/.test(page.url.pathname));
	const hiddenHere = $derived(english || quietPage);

	function closeEnglish() {
		englishShown = false;
		try {
			localStorage.setItem(ENGLISH_KEY, englishRelease?.date ?? '');
		} catch {
			// Blocked storage: the notice just comes back next time.
		}
		track('english_notice_close', { release: englishRelease?.date ?? '' });
	}

	function close() {
		shown = false;
		try {
			const seen = localStorage.getItem(KEY) ?? '';
			localStorage.setItem(KEY, seen > APP_VERSION ? seen : APP_VERSION);
		} catch {
			// Blocked storage: the banner just comes back next time.
		}
		track('release_banner_close', { version: APP_VERSION });
	}
</script>

{#if shown && !hiddenHere}
	<aside class="release" aria-label={t('News about this release')}>
		<p>
			<strong>{t(release?.banner?.title ?? 'Content review')}</strong>
			<span class="more">
				{t(
					release?.banner?.text ??
						'The German in the app and in the books has been checked and corrected. If you downloaded a book, download the new edition.'
				)}
			</span>
			<a href="/changelog" onclick={() => track('release_banner_click', { to: 'changelog' })}>{t('What changed')}</a>
			<a href="/books" onclick={() => track('release_banner_click', { to: 'books' })}>{t('New editions')}</a>
		</p>
		<button type="button" class="close" onclick={close} aria-label={t('Close')}><Icon name="close" size="1em" /></button>
	</aside>
{:else if english && englishShown && !quietPage && englishRelease?.banner}
	<aside class="release" lang={enLang()} aria-label={tes('Aviso sobre este curso')}>
		<p>
			<strong>{englishRelease.banner.title}</strong>
			<span>{englishRelease.banner.text}</span>
			{#if !page.url.pathname.endsWith(ENGLISH_NEWS_PATH)}
				<a href={enHref(ENGLISH_NEWS_PATH)} onclick={() => track('english_notice_click', { to: 'novedades' })}>{tes('Novedades')}</a>
			{/if}
		</p>
		<button type="button" class="close" onclick={closeEnglish} aria-label={tes('Cerrar')}><Icon name="close" size="1em" /></button>
	</aside>
{/if}

<style>
	.release {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.55rem 0.9rem 0.55rem 1.1rem;
		background: var(--accent-soft, #fff3c4);
		color: var(--ink, #1f2328);
		border-bottom: 1px solid var(--rule, rgba(0, 0, 0, 0.1));
		font-size: 0.92rem;
		line-height: 1.4;
	}
	p {
		margin: 0 auto;
		flex: 1;
		max-width: 72rem;
		text-align: center;
		text-wrap: balance;
	}
	p > * + * {
		margin-inline-start: 0.6rem;
	}
	strong {
		font-weight: 800;
	}
	a {
		font-weight: 700;
		color: var(--accent-ink, #1f3a5f);
		text-decoration: underline;
		text-underline-offset: 0.15em;
		white-space: nowrap;
	}
	.close {
		flex: none;
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: inherit;
		cursor: pointer;
	}
	.close:hover,
	.close:focus-visible {
		background: rgba(0, 0, 0, 0.08);
	}
	/* On a phone the strip is one line: what is new and where to get it. The
	   sentence took four lines, a fifth of the screen, above every page. */
	@media (max-width: 40rem) {
		.more {
			display: none;
		}
	}
	@media print {
		.release {
			display: none;
		}
	}
</style>
