<script lang="ts">
	// The English placement test, in Spanish: the shared test (PlacementTest)
	// with the English course's words, items and lines, A1.1 to B1.2. The
	// result sets the English deck's level (deckLevelKey), never the German one.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import PlacementTest, { type PlacementWording } from '$lib/components/PlacementTest.svelte';
	import { ENGLISH_COURSE, ENGLISH_HOME, ENGLISH_LEVEL_TEST } from '$lib/i18n/paths';
	import { ENGLISH_IMAGE, ENGLISH_IMAGE_ALT, breadcrumbLd } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const courseHref = `/es/course/${ENGLISH_COURSE}`;

	/** What each level means for the learner, said as what they can do next. */
	const MEANING: Record<string, string> = {
		'A1.1': 'Estás empezando: saludar, presentarte, los números, la familia y pedir algo en un café. Aquí cada palabra nueva cuenta el doble.',
		'A1.2': 'Ya tienes lo básico. Ahora toca tu día a día: la rutina, la semana, el tiempo, las compras y lo que te gusta hacer.',
		'A2.1': 'Te defiendes con frases sencillas en presente. Lo siguiente es contar lo que pasó: el pasado, los viajes y cómo era todo antes.',
		'A2.2': 'Cuentas historias y te haces entender. Te faltan los planes, los consejos, el médico, las compras con problemas y los correos bien escritos.',
		'B1.1': 'Te manejas bien en lo cotidiano. Ahora vienen las historias largas: lo que llevas tiempo haciendo, lo que había pasado antes, lo que harías si pudieras y lo que otros dijeron.',
		'B1.2': 'Sigues una noticia y das tu opinión. Te falta pulir lo fino: la pasiva, lo que debió haber pasado, lo que habría sido distinto y cómo contrastar ideas.'
	};

	const wording: PlacementWording = {
		wordsHint: 'Toca las palabras en inglés que conoces. Algunas son inventadas: déjalas sin tocar.',
		meaning: (level) => MEANING[level] ?? '',
		share: (level) => `Mi nivel de inglés: ${level}. Descubre el tuyo en diez minutos, gratis:`,
		sharePath: `/es${ENGLISH_LEVEL_TEST}`
	};
</script>

<Seo
	title="Prueba de nivel de inglés gratis | Language Quiz"
	description="Una prueba de nivel de inglés gratis para hispanohablantes, de A1 a B1: palabras, gramática, lectura y comprensión auditiva en unos diez minutos, y el nivel por el que empezar."
	path={ENGLISH_LEVEL_TEST}
	only="es"
	image={ENGLISH_IMAGE}
	imageAlt={ENGLISH_IMAGE_ALT}
	jsonLd={[
		breadcrumbLd([
			{ name: 'Inicio', path: '/' },
			{ name: 'Curso de inglés', path: ENGLISH_HOME },
			{ name: 'Prueba de nivel', path: ENGLISH_LEVEL_TEST }
		])
	]}
/>

<SiteNav {courseHref} compact />

<PlacementTest {data} {wording} {courseHref} />
