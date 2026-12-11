<script lang="ts">
	// One German book's own page: the page itself is components/BookPage.svelte,
	// shared with the English books' pages (/es/ingles/libros/a1-1).
	import BookPage from '$lib/components/BookPage.svelte';

	let { data } = $props();
</script>

<BookPage {data} />
