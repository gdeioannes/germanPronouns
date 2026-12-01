// The twelve books (Book v2): one free PDF per sub-level, A1.1 to C2.2. The
// home page shows A1.1 big and the rest as a shelf; /books lists them all.
// `mb` is the PDF's size on disk, rounded; update it when a book is reprinted
// (`node tool/gen-book2.mjs <Level> --web`). `local` holds the second-language
// editions (A1–A2) by language, each its PDF's size:
// `node tool/gen-book2.mjs <Level> --web --lang <tr|ar|uk|fr|es>`, cover via tool/turkish/covers.mjs.

import type { UiLang, LocalLang } from '$lib/i18n/lang.svelte';
import { levelTranslated } from '$lib/i18n/available';
import { mediaUrl } from '$lib/media';
import { BOOK_EDITION } from '$lib/version';
import { tk } from '$lib/i18n/t';

export interface BookEntry {
	/** The level as printed on the cover, e.g. "B1.1". */
	level: string;
	/** The content file stem (assets/content/book2/<course>/<file>.json). The PDF is static/books/v2/<level>/<lang>.pdf. */
	file: string;
	/** The cover image stem: /img/book-<cover>-front.webp. */
	cover: string;
	/** The German subtitle on the cover. */
	sub: string;
	/** PDF size in megabytes. */
	mb: number;
	/** Second-language editions' sizes in megabytes, once printed (…_<file>_<lang>.pdf). */
	local?: Partial<Record<LocalLang, number>>;
	/** Page count, when the book is not BOOK_PAGES long (the guided editions). */
	pages?: number;
	/** Its own edition, when the book was reprinted after the set (BOOK_EDITION). */
	edition?: typeof BOOK_EDITION & { note: string };
	/** Its own editions before `edition`, oldest first (a book reprinted more than once after the set). */
	earlier?: BookPrinting[];
}

/** One printing of a book, as its page lists it. */
export interface BookPrinting {
	n: number;
	date: string;
	pages: number;
	/** What changed, an English t() key. */
	note: string;
}

// The printings every book went through together. A book reprinted on its own
// adds one more (`edition` on its entry). The file each printing replaced is kept
// in books-archive/ by tool/gen-book2.mjs; the download is always the newest.
const SET_PRINTINGS: BookPrinting[] = [
	{ n: 1, date: '2026-11-06', pages: 131, note: tk('First printing.') },
	{ n: BOOK_EDITION.n, date: BOOK_EDITION.date, pages: 131, note: tk('The German reviewed and corrected.') }
];

/** The guided edition of A1.1 and A1.2: a fifth day per chapter (docs/a1_1_second_edition.md). */
const GUIDED = {
	n: 3,
	label: '3. Auflage, November 2026',
	date: '2026-11-29',
	note: tk('Guided edition: a five-day plan and a fifth day in every chapter, with more words, writing and review.')
};

/** A1.1 and A1.2 again: the layout corrections found while the A2 books were checked (docs/a2_guided_edition.md). */
const A1_LAYOUT = {
	n: 4,
	label: '4. Auflage, Dezember 2026',
	date: '2026-12-01',
	note: tk('Layout corrected: nothing cut off on the last answers page, room above the fact boxes, clean listening transcripts.')
};
const A1_EARLIER: BookPrinting[] = [{ n: GUIDED.n, date: GUIDED.date, pages: 172, note: GUIDED.note }];

/** The guided edition of A2.1 and A2.2: the same five days per chapter (docs/a2_guided_edition.md). */
// Spelled out, not spread from GUIDED: tool/book-pdf-meta.mjs reads n and date from this text.
const GUIDED_A2 = { n: 3, label: '3. Auflage, Dezember 2026', date: '2026-12-01', note: GUIDED.note };

export const BOOKS: BookEntry[] = [
	{ level: 'A1.1', file: 'a1_1', cover: 'a1-1', sub: 'Erste Schritte', mb: 52, pages: 172, edition: A1_LAYOUT, earlier: A1_EARLIER, local: { tr: 52, ar: 55, uk: 53, fr: 52, es: 52 } },
	{ level: 'A1.2', file: 'a1_2', cover: 'a1-2', sub: 'Im Alltag', mb: 49, pages: 172, edition: A1_LAYOUT, earlier: A1_EARLIER, local: { tr: 49, ar: 52, uk: 50, fr: 50, es: 49 } },
	{ level: 'A2.1', file: 'a2_1', cover: 'a2-1', sub: 'Erlebnisse', mb: 47, pages: 172, edition: GUIDED_A2, local: { tr: 47, ar: 50, uk: 48, fr: 47, es: 47 } },
	{ level: 'A2.2', file: 'a2_2', cover: 'a2-2', sub: 'Beschreiben & Planen', mb: 47, pages: 172, edition: GUIDED_A2, local: { tr: 48, ar: 50, uk: 48, fr: 47, es: 47 } },
	{ level: 'B1.1', file: 'b1_1', cover: 'b1-1', sub: 'Meinungen & Wünsche', mb: 32 },
	{ level: 'B1.2', file: 'b1_2', cover: 'b1-2', sub: 'Erzählen & Begründen', mb: 33 },
	{ level: 'B2.1', file: 'b2_1', cover: 'b2-1', sub: 'Berichten & Argumentieren', mb: 30 },
	{ level: 'B2.2', file: 'b2_2', cover: 'b2-2', sub: 'Was wäre, wenn?', mb: 34 },
	{ level: 'C1.1', file: 'c1_1', cover: 'c1-1', sub: 'Verdichten & Verbinden', mb: 31 },
	{ level: 'C1.2', file: 'c1_2', cover: 'c1-2', sub: 'Andeuten & Formulieren', mb: 31 },
	{ level: 'C2.1', file: 'c2_1', cover: 'c2-1', sub: 'Stil & Register', mb: 27 },
	{ level: 'C2.2', file: 'c2_2', cover: 'c2-2', sub: 'Zwischen den Zeilen', mb: 27 }
];

/** The length of a book that names no `pages` of its own. */
export const BOOK_PAGES = 131;

/** The edition in `l`, when it is printed; else null (English). */
const edition = (book: BookEntry, l: UiLang): LocalLang | null =>
	l !== 'en' && book.local?.[l] !== undefined ? l : null;
/** The PDF in `l` (English when that edition is not printed). */
export const bookPdf = (book: BookEntry, l: UiLang = 'en') => {
	const e = edition(book, l);
	return mediaUrl(`/books/v2/${book.level}/${e ?? 'en'}.pdf`);
};
/** The page count of the PDF bookPdf() gives (every language edition of a book is reprinted together). */
export const bookPages = (book: BookEntry, _l: UiLang = 'en') => book.pages ?? BOOK_PAGES;
/** The edition of the PDF bookPdf() gives. */
export const bookEdition = (book: BookEntry, _l: UiLang = 'en') => book.edition ?? BOOK_EDITION;
/** Every printing of the PDF bookPdf() gives, oldest first. */
export const bookPrintings = (book: BookEntry, _l: UiLang = 'en'): BookPrinting[] =>
	book.edition
		? [...SET_PRINTINGS, ...(book.earlier ?? []), { n: book.edition.n, date: book.edition.date, pages: book.pages ?? BOOK_PAGES, note: book.edition.note }]
		: SET_PRINTINGS;
/** The edition printed in the book of `level`, as the reader shows it. */
export const levelEdition = (level: string) => BOOKS.find((b) => b.level === level)?.edition ?? BOOK_EDITION;
/** The size of the PDF bookPdf() gives. */
export const bookMb = (book: BookEntry, l: UiLang = 'en') => {
	const e = edition(book, l);
	return e ? book.local![e]! : book.mb;
};
/** The front cover picture, of the `l` edition when printed (tool/turkish/covers.mjs). */
export const bookCover = (book: BookEntry, l: UiLang = 'en') => {
	const e = edition(book, l);
	return `/img/book-${book.cover}-front${e ? `-${e}` : ''}.webp`;
};
/** Has this book an edition in `l` to download? */
export const hasLocalPdf = (book: BookEntry, l: UiLang) => edition(book, l) !== null;
/**
 * Is there a PDF to offer in `l`? English always; a second language its own
 * edition for A1–A2, and for B1–C2 (never translated) the book as it is.
 */
export const pdfOffered = (book: BookEntry, l: UiLang) =>
	l === 'en' || hasLocalPdf(book, l) || !levelTranslated(book.level);
/** The reader; `from` tells its back link where to return (the books list). */
export const bookReadHref = (courseHref: string, book: BookEntry, from?: 'books') =>
	`${courseHref}/book2/${book.level}${from ? `?from=${from}` : ''}`;
/** The book's own page: /books/a1-1 (its slug is the level, "a1-1"). */
export const bookSlug = (book: BookEntry) => book.level.toLowerCase().replace('.', '-');
export const bookPageHref = (book: BookEntry) => `/books/${bookSlug(book)}`;
