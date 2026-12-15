<script lang="ts">
	// What a book's PDF button says: its usual words, or "Downloaded" once that
	// very PDF was started in this browser (state/feedback). The button still
	// downloads, and `again` says so where there is room.
	import type { Snippet } from 'svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { t } from '$lib/i18n/t';
	import { tes } from '$lib/i18n/tes';
	import { feedback } from '$lib/state/feedback.svelte';

	let {
		href,
		en = false,
		again = false,
		size = '1.05em',
		children
	}: {
		/** The PDF's address, as the button links to it. */
		href: string;
		/** On the English course's pages: its own wording. */
		en?: boolean;
		again?: boolean;
		size?: string;
		children: Snippet;
	} = $props();
</script>

{#if feedback.hasDownloaded(href)}
	<Icon name="check" {size} /> {en ? tes('Descargado') : t('Downloaded')}{#if again}{' · '}{en ? tes('descargar otra vez') : t('download again')}{/if}
{:else}
	<Icon name="download" {size} /> {@render children()}
{/if}
