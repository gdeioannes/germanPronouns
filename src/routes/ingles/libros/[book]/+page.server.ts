import { ENGLISH_COURSE } from '$lib/content/englishHome';
import { bookPageData, bookSlugs } from '$lib/server/bookPage';
import type { EntryGenerator, PageServerLoad } from './$types';

// One page per printed English book (/es/ingles/libros/a1-1): the same page as
// the German books' (components/BookPage.svelte), in Spanish. A book that is
// not printed yet has no page: the load answers 404.
export const entries: EntryGenerator = () => bookSlugs(ENGLISH_COURSE).map((book) => ({ book }));

export const load: PageServerLoad = ({ params }) => bookPageData(ENGLISH_COURSE, params.book);
