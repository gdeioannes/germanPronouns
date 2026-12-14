<script lang="ts">
	// The English course's front page at an address of its own, for search and
	// for links: /es/ingles (the bare /ingles is the same page and points
	// there). The home page shows the same once English is picked there.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import EnglishHome from '$lib/components/EnglishHome.svelte';
	import { ENGLISH_COURSE } from '$lib/content/englishHome';
	import { ENGLISH_IMAGE, ENGLISH_IMAGE_ALT, courseLd } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Curso de inglés gratis A1–B1 con audio | Language Quiz"
	description="Inglés gratis para hispanohablantes, niveles A1, A2 y B1: {data.total} lecciones y ejercicios cortos con audio, explicados en español. Gramática, lectura, escucha y conversación. Sin registro."
	path="/ingles"
	only="es"
	image={ENGLISH_IMAGE}
	imageAlt={ENGLISH_IMAGE_ALT}
	jsonLd={[courseLd({ id: ENGLISH_COURSE, name: data.name, tagline: data.tagline }, { numberOfLessons: data.total })]}
/>

<SiteNav courseHref="/course/{ENGLISH_COURSE}" />
<EnglishHome counts={data.counts} />
<SiteFooter />
