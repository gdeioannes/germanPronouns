<script lang="ts">
	// Draft: the front page for a visitor who has not picked a course yet.
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import WelcomeHome from '$lib/components/WelcomeHome.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Draft: newcomer home</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<SiteNav courseHref="/course/de_cert_a1" />
<WelcomeHome german={data.german} english={data.english} />
<SiteFooter />
