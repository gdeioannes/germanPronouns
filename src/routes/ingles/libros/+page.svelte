<script lang="ts">
	// The English books' shelf, at a Spanish-only address: /es/ingles/libros
	// (the bare /ingles/libros is the same page and points there).
	import BookShelfPage from '$lib/components/BookShelfPage.svelte';
	import { ENGLISH_COURSE } from '$lib/content/englishHome';
</script>

<BookShelfPage course={ENGLISH_COURSE} />
