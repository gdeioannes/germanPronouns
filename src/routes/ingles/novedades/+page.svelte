<script lang="ts">
	// What changed in the English course, in Spanish, at an address of its own:
	// /es/ingles/novedades (the bare /ingles/novedades is the same page and
	// points there). Its entries are the English course's releases and the
	// whole site's (content/changelog englishChangelog); the German course's
	// changelog is /changelog. The notice at the top of the course's pages
	// (ReleaseBanner) links here.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import ReleaseTimeline from '$lib/components/ReleaseTimeline.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { englishChangelog } from '$lib/content/changelog';
	import { levelEdition } from '$lib/content/books';
	import { ENGLISH_COURSE, ENGLISH_HOME, ENGLISH_NEWS_PATH } from '$lib/i18n/paths';
	import { ENGLISH_IMAGE, ENGLISH_IMAGE_ALT, ORGANIZATION, absoluteUrl, breadcrumbLd } from '$lib/seo';

	const entries = englishChangelog();
	const updated = entries[0]
		? new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${entries[0].date}T00:00:00`))
		: '';
</script>

<Seo
	title="Novedades del curso de inglés | Language Quiz"
	description="Qué ha cambiado en el curso de inglés gratis para hispanohablantes: contenido nuevo, correcciones y nuevas ediciones de los libros, versión por versión."
	path={ENGLISH_NEWS_PATH}
	only="es"
	image={ENGLISH_IMAGE}
	imageAlt={ENGLISH_IMAGE_ALT}
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: 'Novedades del curso de inglés',
			inLanguage: 'es',
			url: absoluteUrl(`/es${ENGLISH_NEWS_PATH}`),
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
			{ name: 'Inicio', path: '/' },
			{ name: 'Curso de inglés', path: ENGLISH_HOME },
			{ name: 'Novedades', path: ENGLISH_NEWS_PATH }
		])
	]}
/>

<SiteNav courseHref="/course/{ENGLISH_COURSE}" />

<main class="page">
	<a class="back-link" href="/es{ENGLISH_HOME}"><Icon name="arrowLeft" size="1em" /> Curso de inglés</a>
	<h1>Novedades</h1>
	<p class="version">Actualizado el {updated} · libros: {levelEdition('A1.1', ENGLISH_COURSE).label}</p>
	<p class="lede">
		Todo lo que ha cambiado en el curso de inglés, lo más reciente primero: contenido nuevo,
		correcciones y nuevas ediciones de los libros.
	</p>

	<ReleaseTimeline {entries} locale="es" />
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
	.lede {
		margin: 0 0 2rem;
		max-width: 56ch;
		color: var(--ink-muted);
	}
</style>
