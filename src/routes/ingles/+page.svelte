<script lang="ts">
	// The English course's front page at an address of its own, for search and
	// for links: /es/ingles and /pt/ingles (the bare /ingles is the same page
	// and points to the reader's). The home page shows the same once English is picked there.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import EnglishHome from '$lib/components/EnglishHome.svelte';
	import { ENGLISH_COURSE } from '$lib/content/englishHome';
	import { ENGLISH_IMAGE, ENGLISH_IMAGE_ALT, courseLd } from '$lib/seo';
	import { tes } from '$lib/i18n/tes';
	import { progress } from '$lib/state/progress.svelte';
	import { afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	/** Already learning English here: the page opens on their route (board/CourseTop). */
	let returning = $state(false);
	const readReturning = async () => {
		returning = await progress.hasProgressIn(ENGLISH_COURSE);
	};
	// On mount as well: in a second language the page is mounted afresh once its
	// texts are in (root layout), and afterNavigate does not run again for that.
	onMount(readReturning);
	afterNavigate(readReturning);
</script>

<Seo
	title={tes('Curso de inglés gratis A1–B2 con audio | Language Quiz')}
	description={tes('Inglés gratis para hispanohablantes, niveles A1, A2 y B1: {n} lecciones y ejercicios cortos con audio, explicados en español. Gramática, lectura, escucha y conversación. Sin registro.', { n: data.total })}
	path="/ingles"
	only
	image={ENGLISH_IMAGE}
	imageAlt={tes(ENGLISH_IMAGE_ALT)}
	jsonLd={[courseLd({ id: ENGLISH_COURSE, name: data.name, tagline: data.tagline }, { numberOfLessons: data.total })]}
/>

<SiteNav courseHref="/course/{ENGLISH_COURSE}" />
<EnglishHome {returning} counts={data.counts} />
<SiteFooter />
