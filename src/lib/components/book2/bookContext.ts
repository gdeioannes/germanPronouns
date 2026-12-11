import { getContext } from 'svelte';
import { t } from '$lib/i18n/t';
import { BOOK_CTX, bookWording, type BookCtx } from '$lib/domain/bookWording';

/**
 * The wording of the book a component sits in (Book2.svelte and the chapter
 * page set it): the course's labels and its reader-language t(). Outside a
 * book, the German wording and the interface t(), so the components behave
 * as before wherever the companion draws them.
 */
export function bookContext(): BookCtx {
	const ctx = getContext<BookCtx | undefined>(BOOK_CTX);
	if (ctx) return ctx;
	const w = bookWording(null);
	return { w, t };
}
