<script lang="ts">
	// A chapter's word cards (book2/WordCards, the very ones a page code opens
	// in the app) outside the book: on the course picker's showcase, inside a
	// phone, next to the page they come from. The course's book wording is set
	// here, as the chapter page sets it, so English cards say "Show the English"
	// in Spanish and German ones carry der, die, das.
	import { setContext } from 'svelte';
	import WordCards from '$lib/components/book2/WordCards.svelte';
	import { BOOK_CTX, bookWording, readerT } from '$lib/domain/bookWording';

	interface Word {
		de: string;
		en: string;
		pl?: string;
		image?: string;
	}

	let { courseId, level, words }: { courseId: string; level: string; words: Word[] } = $props();

	const W = $derived(bookWording(courseId));
	const t = $derived(readerT(W));
	setContext(BOOK_CTX, {
		get w() {
			return W;
		},
		get t() {
			return t;
		}
	});
</script>

<WordCards {words} {level} course={courseId} />
