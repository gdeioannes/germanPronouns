import { error } from '@sveltejs/kit';
import { catalog } from '$lib/content';
import { GERMAN_BOOK_COURSE, bookSlug, booksOf, type BookEntry } from '$lib/content/books';
import { loadBook2 } from '$lib/domain/book2';

/** The slugs of a course's own book pages: every book of the German shelf, only the printed ones of another course. */
export function bookSlugs(courseId: string): string[] {
	return shelfOf(courseId).map(bookSlug);
}

/** The books a course lists: the twelve German ones, the English ones once printed (mb > 0). */
export function shelfOf(courseId: string): BookEntry[] {
	return booksOf(courseId).filter((b) => courseId === GERMAN_BOOK_COURSE || b.mb > 0);
}

/**
 * What one book's own page prints: its cover wording, the table of contents,
 * the neighbours on the shelf. The page prints the book's own table of
 * contents, so only that summary is sent, not the book. `cover` and each
 * chapter keep the field names the book file has ("cover.lede", "subtitle",
 * "canDo[0]"): the second languages' overlays translate by path.
 */
export function bookPageData(courseId: string, slug: string) {
	const shelf = shelfOf(courseId);
	const i = shelf.findIndex((b) => bookSlug(b) === slug);
	if (i < 0) error(404, 'No such book');
	const entry = shelf[i];
	const german = courseId === GERMAN_BOOK_COURSE;
	const book = loadBook2(german ? catalog.defaultCourseId : courseId, entry.level);
	if (!book) error(404, 'No such book');
	return {
		slug,
		// The layout and <Seo> read this as the page's level (i18n/pageLevel.ts); the English pages have one language and need none.
		...(german ? { bookLevel: entry.level } : {}),
		// A1.1 has no cover wording in its file: the page uses the printed default.
		cover: { badge: book.cover?.badge ?? null, lede: book.cover?.lede ?? null, real: book.cover?.real ?? null, ...(german ? {} : { places: book.cover?.places ?? null }) },
		words: book.chapters.reduce((n, c) => n + c.words.groups.reduce((m, g) => m + g.items.length, 0), 0),
		extras: book.extras?.length ?? 0,
		chapters: book.chapters.map((c) => ({
			id: c.id,
			n: c.n,
			title: c.title,
			subtitle: c.subtitle,
			world: c.world,
			photo: c.opener.photo,
			grammar: c.grammar.map((g) => g.heading),
			story: c.reading.title,
			canDo: c.canDo
		})),
		prev: i > 0 ? { slug: bookSlug(shelf[i - 1]), level: shelf[i - 1].level, sub: shelf[i - 1].sub } : null,
		next: i < shelf.length - 1 ? { slug: bookSlug(shelf[i + 1]), level: shelf[i + 1].level, sub: shelf[i + 1].sub } : null
	};
}
