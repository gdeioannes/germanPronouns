<script lang="ts">
	// One English book's own page, at a Spanish-only address:
	// /es/ingles/libros/a1-1 (components/BookPage.svelte, the German books' page).
	import BookPage from '$lib/components/BookPage.svelte';
	import { ENGLISH_COURSE } from '$lib/content/englishHome';

	let { data } = $props();
</script>

<BookPage {data} course={ENGLISH_COURSE} />
