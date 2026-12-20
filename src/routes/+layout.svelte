<script lang="ts">
	import { afterNavigate, beforeNavigate, goto, onNavigate, replaceState } from '$app/navigation';
	import { DEFAULT_COURSE, GERMAN_LANGS, hasTwin, onlyLang, pageCourse, pathLang, sharedPage, stripLang, withLang } from '$lib/i18n/paths';
	import { page } from '$app/state';
	import { cubicOut } from 'svelte/easing';
	import { fade } from 'svelte/transition';
	import { navDirection, prefersReducedMotion } from '$lib/motion';
	import { takeCampaignTags, trackScreenView } from '$lib/services/analytics';
	import { account } from '$lib/state/account.svelte';
	import { forum } from '$lib/state/forum.svelte';
	import { myCourses } from '$lib/state/courses.svelte';
	import { ENGLISH_COURSE } from '$lib/i18n/paths';
	import { tts } from '$lib/services/speech';
	import { noteVisit } from '$lib/state/returnTo.svelte';
	import FxLayer from '$lib/components/FxLayer.svelte';
	import VoiceNotice from '$lib/components/VoiceNotice.svelte';
	import Announcer from '$lib/components/Announcer.svelte';
	import MergePanel from '$lib/components/MergePanel.svelte';
	import SignInSheet from '$lib/components/SignInSheet.svelte';
	import SharePanel from '$lib/components/SharePanel.svelte';
	import NotInLanguage from '$lib/components/NotInLanguage.svelte';
	import FeedbackCard from '$lib/components/FeedbackCard.svelte';
	import ReleaseBanner from '$lib/components/ReleaseBanner.svelte';
	import { feedback } from '$lib/state/feedback.svelte';
	import { progress } from '$lib/state/progress.svelte';
	import { onMount } from 'svelte';
	import { startup } from '$lib/domain/startup';
	import { lang, setLang, startLang } from '$lib/i18n/lang.svelte';
	import { routeOpenAsIs, routeTranslated } from '$lib/i18n/available';
	import { t } from '$lib/i18n/t';
	import { loadOverlay } from '$lib/i18n/content.svelte';
	import { autoBidi } from '$lib/i18n/bidi';
	// Self-hosted fonts: no third-party request blocks the first paint, and the
	// files ship from the same origin as the page.
	import '@fontsource-variable/inter';
	import '@fontsource-variable/source-serif-4';
	// The two font files the first paint needs, preloaded so text does not
	// swap fonts after the CSS has been parsed and discovered them.
	import interUrl from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
	import serifUrl from '@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2?url';
	import '../app.css';
	// Arabic letters (joined to the same font families) and right-to-left rules.
	import '$lib/i18n/arabic.css';

	let { children, data } = $props();

	// The learner's language (English, Turkish or Arabic), applied after
	// hydration. In a second language, once the page's overlay is in, the page
	// is mounted afresh (still hidden): hydration patches text written through
	// t(), but not {@html} or text that differs in structure, so a fresh render
	// is the one sure way the first screen is all translated.
	let remount = $state(0);
	onMount(
		() =>
			void startLang(
				async () => {
					await loadOverlay(pageLevel, pageCourse(location.pathname));
					remount++;
				},
				// A learner with progress in the German course who opens an English
				// (Spanish-only) page keeps their own language for everything else.
				() => progress.hasProgressIn(DEFAULT_COURSE)
			)
	);

	// In Turkish or Arabic, a page that has its own address in the language
	// (/tr/…, /ar/…) is opened there, wherever the link came from: the address
	// then says the language, and a shared link opens in it. The back button
	// is left alone.
	beforeNavigate((nav) => {
		const to = nav.to?.url;
		if (!to || nav.type === 'leave' || to.origin !== location.origin) return;
		// The English course is read in Spanish or Portuguese: going in turns the
		// site into the learner's of those two (Spanish for anyone else).
		const only = onlyLang(to.pathname, lang.current);
		if (only) {
			if (lang.current !== only) setLang(only);
			if (pathLang(to.pathname) === only || nav.type === 'popstate') return;
			nav.cancel();
			void goto(withLang(only, stripLang(to.pathname)) + to.search + to.hash);
			return;
		}
		// Back from a look at the English course: the learner's own language
		// returns, with a fresh load so every text comes in it.
		const own = lang.visitorOf;
		if (own) {
			nav.cancel();
			const bare = stripLang(to.pathname);
			location.assign((hasTwin(bare, own) ? withLang(own, bare) : bare) + to.search + to.hash);
			return;
		}
		const l = lang.local;
		if (!l || nav.type === 'popstate') return;
		if (pathLang(to.pathname) || !hasTwin(to.pathname, l)) return;
		nav.cancel();
		void goto(withLang(l, to.pathname) + to.search + to.hash);
	});

	// Right to left (Arabic): German text keeps running left to right.
	$effect(() => {
		if (!lang.rtl) return;
		return autoBidi(document.body);
	});

	// A second language shows only the pages that exist in it: any other page
	// gives way to a short note with the way back. Every level is open on those
	// pages: A1–A2 in the language, B1–C2 as they are (German explanations with
	// the English button), so a learner past A2 is never locked out.
	// (loadOverlay does nothing for a level with no overlay.)
	const pageLevel = $derived(
		page.params.levelId ??
			(page.data as { quiz?: { level?: string } }).quiz?.level ??
			(page.data as { bookLevel?: string }).bookLevel ??
			null
	);
	// The forum is English in every second language but one: a learner of the
	// English course reads their course's room in Spanish (domain/forumWording),
	// so for them its pages open. Until the course is known the page is let
	// through, not flashed away; the forum page itself waits for the course.
	// The same for the page the emailed sign-in link lands on: they sign in in
	// Spanish (domain/accountWording).
	const englishRoom = $derived(
		(lang.es || lang.pt || lang.ar) &&
			(!!page.route.id?.startsWith('/forum') || page.route.id === '/signin') &&
			(!myCourses.loaded || myCourses.active === ENGLISH_COURSE)
	);
	// A language that explains only the English course (Portuguese) has none
	// of the German course's own pages: they give way to the same note.
	const germanOnly = $derived(
		lang.limited &&
			!(GERMAN_LANGS as readonly string[]).includes(lang.current) &&
			page.route.id !== '/courses' &&
			!routeOpenAsIs(page.route.id) &&
			!sharedPage(page.url.pathname) &&
			pageCourse(page.url.pathname) === DEFAULT_COURSE
	);
	const hiddenInLanguage = $derived(
		lang.limited &&
			page.status < 400 &&
			((!routeTranslated(page.route.id) && !routeOpenAsIs(page.route.id) && !englishRoom) || (germanOnly && !englishRoom))
	);
	// An untranslated page in a second language is English: marked so, so a
	// screen reader reads it in an English voice and Arabic keeps it left to right.
	const asIs = $derived(lang.limited && routeOpenAsIs(page.route.id));

	// Each page renders its own <main>; the skip link finds whichever one is
	// showing and hands it focus, so the next Tab starts inside the content.
	function skipToMain(event: MouseEvent) {
		const main = document.querySelector<HTMLElement>('main') ?? document.getElementById('main');
		if (!main) return;
		event.preventDefault();
		if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
		main.focus();
	}

	// Restores an optional account's session, if this browser has one, and keeps
	// its progress reconciled with the cloud. Does nothing — and downloads no
	// Firebase code — for a learner who has never signed in.
	$effect(() => {
		void account.start();
		// A learner who closes the tab mid-run shouldn't lose the last few
		// answers to the push debounce. `pagehide` fires on tab close and on
		// mobile backgrounding, where `beforeunload` is unreliable.
		const flush = () => void account.flush();
		window.addEventListener('pagehide', flush);
		return () => window.removeEventListener('pagehide', flush);
	});

	// Signed in, the forum inbox is checked once per visit: a reply to one of
	// the learner's topics puts a dot on the forum link in the nav.
	$effect(() => {
		if (account.signedIn) void forum.refresh();
	});

	// One screen_view per navigation, the same signal the Flutter router
	// reported. Cookieless and no-op when no ingestion key is configured, which
	// is why there is no consent banner to show.
	$effect(() => {
		trackScreenView(page.url.pathname);
	});

	// A visit tagged with utm_* (a printed book's code, a campaign link) is read
	// once, then the tags leave the address bar: a link copied from there and
	// shared would otherwise count as another visit from the same source.
	// The router only counts as running once the first load has settled, so
	// the address is cleaned a tick after the navigation, not during it.
	afterNavigate(() => {
		// A visit from a printed book's code: the book question may ask later.
		if (page.url.searchParams.get('utm_source') === 'book') {
			feedback.noteBookVisit(page.url.searchParams.get('utm_campaign') ?? '');
		}
		const clean = takeCampaignTags();
		if (!clean) return;
		setTimeout(() => {
			try {
				replaceState(clean, page.state);
			} catch {
				// The router was not ready: the tags stay visible, nothing breaks.
			}
		});
	});

	// Counts real use for the feedback card (five minutes before it may ask).
	onMount(() => feedback.start());
	// From here on an error may replace the page (see $lib/domain/startup).
	onMount(() => void (startup.done = true));

	// Remembers the last non-menu page, so a menu page's back arrow returns
	// there (home or the deck) rather than always home.
	$effect(() => {
		noteVisit(page.url.pathname, page.url.search);
	});

	// Where the browser supports the View Transitions API, a navigation
	// cross-fades the old page into the new one with a short slide in the
	// direction of travel (deeper = forward), so the learner can tell where
	// they went. The sticky nav bar is named in SiteNav so it holds still.
	// Browsers without it fall back to the keyed fade below.
	const viewTransitions = typeof document !== 'undefined' && 'startViewTransition' in document;

	onNavigate((navigation) => {
		// Leaving a page silences whatever it was saying: a clip or passage
		// must not follow the learner out of the quiz.
		if (navigation.from?.url.pathname !== navigation.to?.url.pathname) void tts.stop();

		if (!viewTransitions || prefersReducedMotion()) return;
		// Same page, new query/hash (e.g. a level pick): let the page animate
		// its own change rather than sliding the whole screen.
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		const direction = navDirection(
			navigation.from?.url.pathname,
			navigation.to?.url.pathname,
			navigation.type,
			navigation.delta
		);
		document.documentElement.dataset.nav = direction;

		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
			transition.finished.finally(() => {
				delete document.documentElement.dataset.nav;
			});
		});
	});
</script>

<svelte:head>
	<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" href={interUrl} />
	<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" href={serifUrl} />
	<!-- The SVG goes first for browsers that take one, and the PNG stays as the
	     fallback for those that do not. Both come out of `npm run logo`. -->
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
	<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
	<link rel="manifest" href="/manifest.json" />
	<meta name="theme-color" content="#1F3A5F" />
</svelte:head>

<a class="skip-link" href="#main" onclick={skipToMain}>{t('Skip to content')}</a>

<!-- After a content release: one closable line, hidden on the printed book pages. -->
<ReleaseBanner />

<!-- Fallback for browsers without view transitions: fades the new page in so
     a client-side navigation reads as a change of content rather than a
     flash. Off where view transitions already animate the swap. -->
{#key `${page.url.pathname}|${remount}`}
	<!-- id="main" is the skip link's target, so it lands even before JavaScript
	     runs (and the prerenderer can check the link); with JavaScript, focus
	     goes to the page's own <main>. -->
	<div id="main" in:fade={{ duration: viewTransitions ? 0 : 220, easing: cubicOut }}>
		{#if hiddenInLanguage}
			<NotInLanguage courseHref={data.site.courseHref} />
		{:else if asIs}
			<div lang="en" dir="ltr" style="display: contents">{@render children()}</div>
		{:else}
			{@render children()}
		{/if}
	</div>
{/key}

<FxLayer />
<VoiceNotice />
<!-- Asked once, at the first sign-in on this browser, when two devices'
     progress meet. Silent every other time. -->
<MergePanel />
<SignInSheet />
<FeedbackCard />
<SharePanel />
<Announcer />
