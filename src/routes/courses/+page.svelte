<script lang="ts">
	// Every course on one page: the two doors, what is inside, the offer side
	// by side. Reached from the course picker's "All courses" line.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import WelcomeHome from '$lib/components/WelcomeHome.svelte';
	import { absoluteUrl } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="All courses: German A1–C2 and English for Spanish speakers"
	description="Two free courses: German from your first Hallo to C2, explained in six languages, and English A1–B2 for Spanish speakers. No account, no ads."
	path="/courses"
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: 'Language Quiz courses',
			url: absoluteUrl('/courses'),
			itemListElement: [
				{ '@type': 'ListItem', position: 1, item: { '@type': 'Course', name: 'German A1–C2', url: absoluteUrl('/course/de_cert_a1'), isAccessibleForFree: true, inLanguage: 'de' } },
				{ '@type': 'ListItem', position: 2, item: { '@type': 'Course', name: 'Inglés A1–B2', url: absoluteUrl('/es/ingles'), isAccessibleForFree: true, inLanguage: 'en' } }
			]
		}
	]}
/>

<SiteNav courseHref="/course/de_cert_a1" />
<WelcomeHome showcase={data.showcase} app={data.app} />
<SiteFooter />
