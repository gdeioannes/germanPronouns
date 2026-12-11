import { GERMAN_BOOK_COURSE } from '$lib/content/books';
import { bookPageData, bookSlugs } from '$lib/server/bookPage';
import type { EntryGenerator, PageServerLoad } from './$types';

// One page per book (/books/a1-1 … /books/c2-2): what a search or an AI answer
// for "free German A1 textbook PDF" should land on (the shared builder is
// server/bookPage.ts; the English books' pages use it too).
export const entries: EntryGenerator = () => bookSlugs(GERMAN_BOOK_COURSE).map((book) => ({ book }));

export const load: PageServerLoad = ({ params }) => bookPageData(GERMAN_BOOK_COURSE, params.book);
