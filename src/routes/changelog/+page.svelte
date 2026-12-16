<script lang="ts">
	// What's new: the changelog, rendered as a timeline of releases. The list
	// itself lives in $lib/content/changelog.ts — this page only lays it out.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import NewsletterSignup from '$lib/components/NewsletterSignup.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { returnTo, returnLabel } from '$lib/state/returnTo.svelte';
	import ReleaseTimeline from '$lib/components/ReleaseTimeline.svelte';
	import { germanChangelog } from '$lib/content/changelog';
	import { ORGANIZATION, absoluteUrl, breadcrumbLd } from '$lib/seo';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { changelogInLang } from '$lib/i18n/changelog.svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import { withLang } from '$lib/i18n/paths';
	import { t } from '$lib/i18n/t';
	import { markWhatsNewSeen } from '$lib/state/whatsNew.svelte';
	import { APP_VERSION, BOOK_EDITION } from '$lib/version';

	// Opening the changelog puts out the "something new" dot in the nav.
	onMount(markWhatsNewSeen);

	// The German course's releases and the whole site's; the English course
	// has its own page, in Spanish (/es/ingles/novedades). In a second
	// language, from November 2026 on in that language.
	const entries = $derived(changelogInLang(germanChangelog()));
</script>

<Seo
	title={t("What's new — Language Quiz")}
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: t("What's new in Language Quiz"),
			inLanguage: lang.current,
			url: absoluteUrl(withLang(lang.local, '/changelog')),
			dateModified: entries[0]?.date,
			publisher: ORGANIZATION,
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: entries.slice(0, 10).map((release, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name: release.title,
					description: release.items.join(' ')
				}))
			}
		},
		breadcrumbLd([
			{ name: t('Home'), path: '/' },
			{ name: t("What's new"), path: '/changelog' }
		])
	]}
	description={t('The Language Quiz changelog: new features, content and improvements to the free German course, release by release.')}
	path="/changelog"
/>

<SiteNav courseHref={page.data.site?.courseHref ?? '/'} />

<main class="page">
	<a class="back-link" href={returnTo.path}><Icon name="arrowLeft" size="1em" /> {returnLabel(returnTo.path)}</a>
	<h1>{t("What's new")}</h1>
	<p class="version">{t('Version {version}', { version: APP_VERSION })} · {t('Books')}: <span lang="de">{BOOK_EDITION.label}</span></p>
	<p class="lede">
		{t("Everything that has changed in Language Quiz, newest first. The app keeps improving — check back here to see what's arrived since your last visit.")}
	</p>

	<div class="newsletter">
		<NewsletterSignup where="changelog" />
	</div>

	<ReleaseTimeline {entries} locale={lang.limited ? lang.locale : 'en-GB'} />
</main>

<SiteFooter />

<style>
	.version {
		margin: -0.5rem 0 1.25rem;
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}
	h1 {
		margin: 0 0 0.5rem;
	}

	.newsletter {
		margin: 0 0 2.5rem;
	}

	.lede {
		margin: 0 0 2rem;
		max-width: 56ch;
		color: var(--ink-muted);
	}
</style>
