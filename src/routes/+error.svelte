<script lang="ts">
	import { t } from '$lib/i18n/t';
	// Shown for unknown addresses (GitHub Pages serves the 404.html fallback,
	// which renders this). A missing page is never indexed. Any other error is a
	// passing one on a real address, so it must not tell a crawler to drop it.
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? t('Page not found — Language Quiz') : t('Something went wrong')}</title>
	{#if page.status === 404}<meta name="robots" content="noindex" />{/if}
</svelte:head>

<main class="page">
	<h1>{page.status === 404 ? t('Page not found') : t('Something went wrong')}</h1>
	<p>{page.status === 404 ? t('This address does not lead to an exercise.') : page.error?.message}</p>
	<p><a href="/">{t('Back to the start')}</a></p>
</main>
