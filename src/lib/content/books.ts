// The twelve books (Book v2): one free PDF per sub-level, A1.1 to C2.2. The
// home page shows A1.1 big and the rest as a shelf; /books lists them all.
// `mb` is the PDF's size on disk, rounded; update it when a book is reprinted
// (`node tool/gen-book2.mjs <Level> --web`). `local` holds the second-language
// editions (A1–A2) by language, each its PDF's size:
// `node tool/gen-book2.mjs <Level> --web --lang <tr|ar|uk|fr|es>`, cover via tool/turkish/covers.mjs.

import type { UiLang, LocalLang } from '$lib/i18n/lang.svelte';
import { levelTranslated } from '$lib/i18n/available';
import { MEDIA_BASE, mediaUrl } from '$lib/media';
import { BOOK_EDITION } from '$lib/version';
import { tk } from '$lib/i18n/t';
import { ENGLISH_BOOKS_PATH } from '$lib/i18n/paths';

export interface BookEntry {
	/** The course whose book it is; the German course when left out. */
	course?: string;
	/** The level as printed on the cover, e.g. "B1.1". */
	level: string;
	/** The content file stem (assets/content/book2/<course>/<file>.json). The PDF is static/books/v2/<level>/<lang>.pdf. */
	file: string;
	/** The cover image stem: /img/book-<cover>-front.webp. */
	cover: string;
	/** Raised when the cover picture is redrawn under the same name, so browsers and the CDN fetch the new one (?v=N). */
	coverV?: number;
	/** The German subtitle on the cover. */
	sub: string;
	/** PDF size in megabytes. */
	mb: number;
	/** Second-language editions' sizes in megabytes, once printed (…_<file>_<lang>.pdf). */
	local?: Partial<Record<LocalLang, number>>;
	/** Page count, when the book is not BOOK_PAGES long (the guided editions). */
	pages?: number;
	/** A second-language edition's page count, where it differs from `pages` (longer words can move a page). */
	localPages?: Partial<Record<LocalLang, number>>;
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
	{ n: BOOK_EDITION.n, date: BOOK_EDITION.date, pages: 148, note: tk('The German checked and corrected with AI (Claude).') }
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

/** Every book again: an Instagram page and a notes page at the end (two pages more). */
const INSTA_NOTE = tk('Two new pages at the end: our Instagram, where new books, new editions and new content show first, and a page for your notes.');
// Spelled out per group, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const INSTA_A1 = { n: 5, label: '5. Auflage, Dezember 2026', date: '2026-12-01', note: INSTA_NOTE };
const INSTA_A2 = { n: 4, label: '4. Auflage, Dezember 2026', date: '2026-12-01', note: INSTA_NOTE };
const INSTA_BC = { n: 3, label: '3. Auflage, Dezember 2026', date: '2026-12-01', note: INSTA_NOTE };
const A1_EARLIER_5: BookPrinting[] = [...A1_EARLIER, { n: A1_LAYOUT.n, date: A1_LAYOUT.date, pages: 172, note: A1_LAYOUT.note }];
const A2_EARLIER: BookPrinting[] = [{ n: GUIDED_A2.n, date: GUIDED_A2.date, pages: 172, note: GUIDED_A2.note }];
/** The guided edition of B1.1 and B1.2: the same five days per chapter, its new parts in German (docs/b1_guided_edition.md). */
// Spelled out, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const GUIDED_B1 = { n: 4, label: '4. Auflage, Dezember 2026', date: '2026-12-02', note: GUIDED.note };
const B1_EARLIER: BookPrinting[] = [{ n: INSTA_BC.n, date: INSTA_BC.date, pages: 150, note: INSTA_BC.note }];

/** Every book again, 2 December 2026: the page number on the photo pages sits on a label, small layout corrections. */
const LABEL_NOTE = tk('Layout: the page number on the big photo pages sits on a dark label, so it reads on every photo; titles in reading intros print in italics.');
// Spelled out per group, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const LABEL_A1 = { n: 6, label: '6. Auflage, Dezember 2026', date: '2026-12-02', note: LABEL_NOTE };
const LABEL_A2 = { n: 5, label: '5. Auflage, Dezember 2026', date: '2026-12-02', note: LABEL_NOTE };
const LABEL_BC = { n: 4, label: '4. Auflage, Dezember 2026', date: '2026-12-02', note: LABEL_NOTE };
const A1_EARLIER_6: BookPrinting[] = [...A1_EARLIER_5, { n: INSTA_A1.n, date: INSTA_A1.date, pages: 174, note: INSTA_A1.note }];
const A2_EARLIER_5: BookPrinting[] = [...A2_EARLIER, { n: INSTA_A2.n, date: INSTA_A2.date, pages: 174, note: INSTA_A2.note }];
const BC_EARLIER: BookPrinting[] = [{ n: INSTA_BC.n, date: INSTA_BC.date, pages: 150, note: INSTA_BC.note }];
/** The guided edition of B2.1 and B2.2: the same five days per chapter, its new parts in German (docs/b2_guided_edition.md). */
// Spelled out, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const GUIDED_B2 = { n: 5, label: '5. Auflage, Dezember 2026', date: '2026-12-03', note: GUIDED.note };
const B2_EARLIER: BookPrinting[] = [...BC_EARLIER, { n: LABEL_BC.n, date: LABEL_BC.date, pages: 150, note: LABEL_NOTE }];
/** The guided edition of C1.1 and C1.2: the same five days per chapter, its new parts in German (docs/c1_guided_edition.md). */
// Spelled out, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const GUIDED_C1 = { n: 5, label: '5. Auflage, Dezember 2026', date: '2026-12-04', note: GUIDED.note };
const C1_EARLIER: BookPrinting[] = [...BC_EARLIER, { n: LABEL_BC.n, date: LABEL_BC.date, pages: 150, note: LABEL_NOTE }];
/** The guided edition of C2.1 and C2.2: the same five days per chapter, its new parts in German (docs/c2_guided_edition.md). */
// Spelled out, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const GUIDED_C2 = { n: 5, label: '5. Auflage, Dezember 2026', date: '2026-12-05', note: GUIDED.note };
const C2_EARLIER: BookPrinting[] = [...BC_EARLIER, { n: LABEL_BC.n, date: LABEL_BC.date, pages: 150, note: LABEL_NOTE }];

/** Every book from A1.1 to C1.2 again, 8 December 2026: the whole text read again and revised (C2.1 and C2.2 carry it in their 5th edition). */
const REVISED_NOTE = tk('Read again from cover to cover and revised with AI (Claude Fable 5.2).');
// Spelled out per group, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const REVISED_A1 = { n: 7, label: '7. Auflage, Dezember 2026', date: '2026-12-08', note: REVISED_NOTE };
const REVISED_A2 = { n: 6, label: '6. Auflage, Dezember 2026', date: '2026-12-08', note: REVISED_NOTE };
const REVISED_B1 = { n: 5, label: '5. Auflage, Dezember 2026', date: '2026-12-08', note: REVISED_NOTE };
const REVISED_B2 = { n: 6, label: '6. Auflage, Dezember 2026', date: '2026-12-08', note: REVISED_NOTE };
/** B2.1 alone, 9 December 2026: Max works from Portugal for a few weeks in the home-office comic (he lives in Hamburg in every other book). */
const MAX_B2_1 = { n: 7, label: '7. Auflage, Dezember 2026', date: '2026-12-09', note: tk('One comic corrected so that Max’s story matches the other books.') };
const REVISED_C1 = { n: 6, label: '6. Auflage, Dezember 2026', date: '2026-12-08', note: REVISED_NOTE };
const A1_EARLIER_7: BookPrinting[] = [...A1_EARLIER_6, { n: LABEL_A1.n, date: LABEL_A1.date, pages: 174, note: LABEL_A1.note }];
const A2_EARLIER_6: BookPrinting[] = [...A2_EARLIER_5, { n: LABEL_A2.n, date: LABEL_A2.date, pages: 174, note: LABEL_A2.note }];
const B1_EARLIER_5: BookPrinting[] = [...B1_EARLIER, { n: GUIDED_B1.n, date: GUIDED_B1.date, pages: 174, note: GUIDED_B1.note }];
const B2_EARLIER_6: BookPrinting[] = [...B2_EARLIER, { n: GUIDED_B2.n, date: GUIDED_B2.date, pages: 174, note: GUIDED_B2.note }];
const B2_1_EARLIER_7: BookPrinting[] = [...B2_EARLIER_6, { n: REVISED_B2.n, date: REVISED_B2.date, pages: 174, note: REVISED_B2.note }];
const C1_EARLIER_6: BookPrinting[] = [...C1_EARLIER, { n: GUIDED_C1.n, date: GUIDED_C1.date, pages: 174, note: GUIDED_C1.note }];

/** B1.1 to C2.2, 9 December 2026: the old documents in Fraktur, handwriting or tiny print are typed out under their photo. */
const TRANSCRIPT_NOTE = tk('Old documents in Fraktur or handwriting are now typed out under the photo.');
// Spelled out per group, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const TRANSCRIPT_B1 = { n: 6, label: '6. Auflage, Dezember 2026', date: '2026-12-09', note: TRANSCRIPT_NOTE };
const TRANSCRIPT_B2_1 = { n: 8, label: '8. Auflage, Dezember 2026', date: '2026-12-09', note: TRANSCRIPT_NOTE };
const TRANSCRIPT_B2_2 = { n: 7, label: '7. Auflage, Dezember 2026', date: '2026-12-09', note: TRANSCRIPT_NOTE };
const TRANSCRIPT_C1 = { n: 7, label: '7. Auflage, Dezember 2026', date: '2026-12-09', note: TRANSCRIPT_NOTE };
const TRANSCRIPT_C2 = { n: 6, label: '6. Auflage, Dezember 2026', date: '2026-12-09', note: TRANSCRIPT_NOTE };
const B1_EARLIER_6: BookPrinting[] = [...B1_EARLIER_5, { n: REVISED_B1.n, date: REVISED_B1.date, pages: 174, note: REVISED_B1.note }];
const B2_1_EARLIER_8: BookPrinting[] = [...B2_1_EARLIER_7, { n: MAX_B2_1.n, date: MAX_B2_1.date, pages: 174, note: MAX_B2_1.note }];
const B2_2_EARLIER_7: BookPrinting[] = [...B2_EARLIER_6, { n: REVISED_B2.n, date: REVISED_B2.date, pages: 174, note: REVISED_B2.note }];
const C1_EARLIER_7: BookPrinting[] = [...C1_EARLIER_6, { n: REVISED_C1.n, date: REVISED_C1.date, pages: 174, note: REVISED_C1.note }];
const C2_EARLIER_6: BookPrinting[] = [...C2_EARLIER, { n: GUIDED_C2.n, date: GUIDED_C2.date, pages: 174, note: GUIDED_C2.note }];

/** Every German book, 1 January 2027: the new design and about thirteen new pen-and-paper exercises per chapter (tool/book3). */
const REDESIGN_NOTE = tk('New design and new exercises: every chapter rebuilt over twelve pages, with about thirteen new exercises for pen and paper.');
// Spelled out per group, not spread: tool/book-pdf-meta.mjs reads n and date from this text.
const REDESIGN_A1 = { n: 8, label: '8. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const REDESIGN_A2 = { n: 7, label: '7. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const REDESIGN_B1 = { n: 7, label: '7. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const REDESIGN_B2_1 = { n: 9, label: '9. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const REDESIGN_B2_2 = { n: 8, label: '8. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const REDESIGN_C1 = { n: 8, label: '8. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const REDESIGN_C2 = { n: 7, label: '7. Auflage, Januar 2027', date: '2027-01-01', note: REDESIGN_NOTE };
const A1_EARLIER_8: BookPrinting[] = [...A1_EARLIER_7, { n: REVISED_A1.n, date: REVISED_A1.date, pages: 174, note: REVISED_A1.note }];
const A2_EARLIER_7: BookPrinting[] = [...A2_EARLIER_6, { n: REVISED_A2.n, date: REVISED_A2.date, pages: 174, note: REVISED_A2.note }];
const B1_EARLIER_7: BookPrinting[] = [...B1_EARLIER_6, { n: TRANSCRIPT_B1.n, date: TRANSCRIPT_B1.date, pages: 174, note: TRANSCRIPT_B1.note }];
const B2_1_EARLIER_9: BookPrinting[] = [...B2_1_EARLIER_8, { n: TRANSCRIPT_B2_1.n, date: TRANSCRIPT_B2_1.date, pages: 174, note: TRANSCRIPT_B2_1.note }];
const B2_2_EARLIER_8: BookPrinting[] = [...B2_2_EARLIER_7, { n: TRANSCRIPT_B2_2.n, date: TRANSCRIPT_B2_2.date, pages: 174, note: TRANSCRIPT_B2_2.note }];
const C1_EARLIER_8: BookPrinting[] = [...C1_EARLIER_7, { n: TRANSCRIPT_C1.n, date: TRANSCRIPT_C1.date, pages: 174, note: TRANSCRIPT_C1.note }];
const C2_EARLIER_7: BookPrinting[] = [...C2_EARLIER_6, { n: TRANSCRIPT_C2.n, date: TRANSCRIPT_C2.date, pages: 174, note: TRANSCRIPT_C2.note }];

export const BOOKS: BookEntry[] = [
	{ level: 'A1.1', file: 'a1_1', cover: 'a1-1', coverV: 2, sub: 'Erste Schritte', mb: 59, pages: 171, edition: REDESIGN_A1, earlier: A1_EARLIER_8, local: { tr: 59, ar: 62, uk: 60, fr: 59, es: 59 } },
	{ level: 'A1.2', file: 'a1_2', cover: 'a1-2', coverV: 2, sub: 'Im Alltag', mb: 54, pages: 171, edition: REDESIGN_A1, earlier: A1_EARLIER_8, local: { tr: 54, ar: 57, uk: 54, fr: 53, es: 53 }, localPages: { ar: 170 } },
	{ level: 'A2.1', file: 'a2_1', cover: 'a2-1', coverV: 2, sub: 'Erlebnisse', mb: 52, pages: 170, edition: REDESIGN_A2, earlier: A2_EARLIER_7, local: { tr: 52, ar: 54, uk: 53, fr: 52, es: 52 } },
	{ level: 'A2.2', file: 'a2_2', cover: 'a2-2', coverV: 2, sub: 'Beschreiben & Planen', mb: 50, pages: 171, edition: REDESIGN_A2, earlier: A2_EARLIER_7, local: { tr: 51, ar: 54, uk: 51, fr: 51, es: 50 } },
	{ level: 'B1.1', file: 'b1_1', cover: 'b1-1', coverV: 2, sub: 'Meinungen & Wünsche', mb: 49, pages: 171, edition: REDESIGN_B1, earlier: B1_EARLIER_7 },
	{ level: 'B1.2', file: 'b1_2', cover: 'b1-2', coverV: 2, sub: 'Erzählen & Begründen', mb: 49, pages: 171, edition: REDESIGN_B1, earlier: B1_EARLIER_7 },
	{ level: 'B2.1', file: 'b2_1', cover: 'b2-1', coverV: 2, sub: 'Berichten & Argumentieren', mb: 45, pages: 172, edition: REDESIGN_B2_1, earlier: B2_1_EARLIER_9 },
	{ level: 'B2.2', file: 'b2_2', cover: 'b2-2', coverV: 2, sub: 'Was wäre, wenn?', mb: 47, pages: 173, edition: REDESIGN_B2_2, earlier: B2_2_EARLIER_8 },
	{ level: 'C1.1', file: 'c1_1', cover: 'c1-1', coverV: 2, sub: 'Verdichten & Verbinden', mb: 45, pages: 177, edition: REDESIGN_C1, earlier: C1_EARLIER_8 },
	{ level: 'C1.2', file: 'c1_2', cover: 'c1-2', coverV: 2, sub: 'Andeuten & Formulieren', mb: 43, pages: 176, edition: REDESIGN_C1, earlier: C1_EARLIER_8 },
	{ level: 'C2.1', file: 'c2_1', cover: 'c2-1', coverV: 2, sub: 'Stil & Register', mb: 42, pages: 175, edition: REDESIGN_C2, earlier: C2_EARLIER_7 },
	{ level: 'C2.2', file: 'c2_2', cover: 'c2-2', coverV: 2, sub: 'Zwischen den Zeilen', mb: 43, pages: 176, edition: REDESIGN_C2, earlier: C2_EARLIER_7 }
];

/** The course the twelve German books above belong to. */
export const GERMAN_BOOK_COURSE = 'de_cert_a1';

/**
 * The English books (English for Spanish speakers, course en_cert_a1): printed
 * by the same engine from the page under /es/, one PDF per level at
 * static/books/v2/en_cert_a1/<level>/es.pdf. Kept apart from BOOKS so no page
 * of the German shelf, the sitemap or llms.txt lists them; the English course's
 * own pages ask for them with booksOf('en_cert_a1'). `mb` and `pages` are
 * placeholders until a level is printed (node tool/gen-book2.mjs --course
 * en_cert_a1 <Level> --web).
 */
const ENGLISH_FIRST = { n: 1, label: '1.ª edición, diciembre 2026', date: '2026-12-11', note: tk('First printing.') };
/** B1.1 and B1.2, 29 December 2026: the 254 words that printed as a plain list got their picture cards (228 new drawings). */
const ENGLISH_B1 = { n: 2, label: '2.ª edición, diciembre 2026', date: '2026-12-29', note: tk('Every word on the word pages now has a picture card.') };
const ENGLISH_B1_EARLIER: BookPrinting[] = [{ n: 1, date: '2026-12-15', pages: 198, note: tk('First printing.') }];
/** B2.1 and B2.2, 20 December 2026: app and books read again line by line and corrected, in Spanish and Portuguese. */
const ENGLISH_B2 = { n: 2, label: '2.ª edición, diciembre 2026', date: '2026-12-20', note: REVISED_NOTE };
const ENGLISH_B2_EARLIER: BookPrinting[] = [{ n: 1, date: '2026-12-19', pages: 198, note: tk('First printing.') }];
/** A2.1 and B2.1 again: small corrections found while the Arabic edition was read (a doubled name, a grammar note). */
const ENGLISH_A2_1 = { n: 2, label: '2.ª edición, diciembre 2026', date: '2026-12-20', note: REVISED_NOTE };
const ENGLISH_A2_1_EARLIER: BookPrinting[] = [{ n: 1, date: '2026-12-11', pages: 174, note: tk('First printing.') }];
const ENGLISH_B2_1 = { n: 3, label: '3.ª edición, diciembre 2026', date: '2026-12-20', note: REVISED_NOTE };
const ENGLISH_B2_1_EARLIER: BookPrinting[] = [...ENGLISH_B2_EARLIER, { n: 2, date: '2026-12-20', pages: 198, note: REVISED_NOTE }];
/** 2 January 2027: every link from a book page to its exercise was checked; labels and notes that named the wrong task were corrected (A1.1 to B2.1). */
const LINKS_NOTE = tk('Every link from a page to its exercise checked; labels and notes that named the wrong task corrected.');
const ENGLISH_LINKS_A = { n: 2, label: '2.ª edición, enero 2027', date: '2027-01-02', note: LINKS_NOTE };
const ENGLISH_LINKS_A_EARLIER: BookPrinting[] = [{ n: ENGLISH_FIRST.n, date: ENGLISH_FIRST.date, pages: 174, note: ENGLISH_FIRST.note }];
const ENGLISH_LINKS_A2_1 = { n: 3, label: '3.ª edición, enero 2027', date: '2027-01-02', note: LINKS_NOTE };
const ENGLISH_LINKS_A2_1_EARLIER: BookPrinting[] = [...ENGLISH_A2_1_EARLIER, { n: ENGLISH_A2_1.n, date: ENGLISH_A2_1.date, pages: 174, note: ENGLISH_A2_1.note }];
const ENGLISH_LINKS_B1 = { n: 3, label: '3.ª edición, enero 2027', date: '2027-01-02', note: LINKS_NOTE };
const ENGLISH_LINKS_B1_EARLIER: BookPrinting[] = [...ENGLISH_B1_EARLIER, { n: ENGLISH_B1.n, date: ENGLISH_B1.date, pages: 198, note: ENGLISH_B1.note }];
const ENGLISH_LINKS_B2_1 = { n: 4, label: '4.ª edición, enero 2027', date: '2027-01-02', note: LINKS_NOTE };
const ENGLISH_LINKS_B2_1_EARLIER: BookPrinting[] = [...ENGLISH_B2_1_EARLIER, { n: ENGLISH_B2_1.n, date: ENGLISH_B2_1.date, pages: 198, note: ENGLISH_B2_1.note }];
export const ENGLISH_BOOKS: BookEntry[] = [
	{ course: 'en_cert_a1', level: 'A1.1', file: 'a1_1', cover: 'en-a1-1', coverV: 2, sub: 'First Steps', mb: 58, pages: 174, local: { pt: 58, ar: 61 }, edition: ENGLISH_LINKS_A, earlier: ENGLISH_LINKS_A_EARLIER },
	{ course: 'en_cert_a1', level: 'A1.2', file: 'a1_2', cover: 'en-a1-2', coverV: 2, sub: 'Every Day', mb: 53, pages: 174, local: { pt: 53, ar: 56 }, edition: ENGLISH_LINKS_A, earlier: ENGLISH_LINKS_A_EARLIER },
	{ course: 'en_cert_a1', level: 'A2.1', file: 'a2_1', cover: 'en-a2-1', sub: 'Stories', mb: 50, pages: 174, local: { pt: 50, ar: 53 }, edition: ENGLISH_LINKS_A2_1, earlier: ENGLISH_LINKS_A2_1_EARLIER },
	{ course: 'en_cert_a1', level: 'A2.2', file: 'a2_2', cover: 'en-a2-2', sub: 'Plans and People', mb: 56, pages: 174, local: { pt: 56, ar: 59 }, edition: ENGLISH_LINKS_A, earlier: ENGLISH_LINKS_A_EARLIER },
	{ course: 'en_cert_a1', level: 'B1.1', file: 'b1_1', cover: 'en-b1-1', sub: 'Life Stories', mb: 59, pages: 198, local: { pt: 60, ar: 62 }, edition: ENGLISH_LINKS_B1, earlier: ENGLISH_LINKS_B1_EARLIER },
	{ course: 'en_cert_a1', level: 'B1.2', file: 'b1_2', cover: 'en-b1-2', sub: 'Opinions and the News', mb: 60, pages: 198, local: { pt: 60, ar: 64 }, edition: ENGLISH_LINKS_B1, earlier: ENGLISH_LINKS_B1_EARLIER },
	{ course: 'en_cert_a1', level: 'B2.1', file: 'b2_1', cover: 'en-b2-1', sub: 'Turning Points', mb: 60, pages: 198, local: { pt: 60, ar: 64 }, edition: ENGLISH_LINKS_B2_1, earlier: ENGLISH_LINKS_B2_1_EARLIER },
	{ course: 'en_cert_a1', level: 'B2.2', file: 'b2_2', cover: 'en-b2-2', sub: 'Ideas and Arguments', mb: 51, pages: 198, local: { pt: 51, ar: 54 }, edition: ENGLISH_B2, earlier: ENGLISH_B2_EARLIER }
];

// Which book files exist (keys only, nothing loaded): another course's shelf lists a level once its JSON is there.
const BOOK_FILES = new Set(Object.keys(import.meta.glob('/assets/content/book2/*/*.json')));

/** The books of one course (the German ones unless another course is named). */
export const booksOf = (courseId: string = GERMAN_BOOK_COURSE): BookEntry[] =>
	courseId === GERMAN_BOOK_COURSE ? BOOKS : ENGLISH_BOOKS.filter((b) => b.course === courseId && BOOK_FILES.has(`/assets/content/book2/${courseId}/${b.file}.json`));

/** The entry of a course's book at a level. */
export const bookEntry = (courseId: string, level: string): BookEntry | undefined => booksOf(courseId).find((b) => b.level === level);

/** The length of a book that names no `pages` of its own. */
export const BOOK_PAGES = 131;
/** The shortest German book today: what "N pages or more" may say of the twelve. */
export const germanBookMinPages = (): number => Math.min(...BOOKS.map((b) => b.pages ?? BOOK_PAGES));

/** The edition in `l`, when it is printed; else null (English). */
const edition = (book: BookEntry, l: UiLang): LocalLang | null =>
	l !== 'en' && book.local?.[l] !== undefined ? l : null;
/**
 * The PDF in `l` (English when that edition is not printed). The edition rides
 * along as ?v=N: the file keeps its address, but the CDN in front of the bucket
 * caches by full URL for a day, so without it a reprint stayed hidden behind
 * the old copy (B2, 2026-12-03). Added after mediaUrl(), whose routing to the
 * bucket matches paths that end in .pdf.
 */
export const bookPdf = (book: BookEntry, l: UiLang = 'en') => `${bookPdfCanonical(book, l)}?v=${bookEdition(book, l).n}`;
/**
 * The same PDF at its plain, permanent address, for what other sites and AI
 * assistants read and link to (llms.txt, structured data): ChatGPT answers
 * send many readers there, so that address never changes shape.
 */
export const bookPdfCanonical = (book: BookEntry, l: UiLang = 'en') => {
	// Another course's books sit in a folder of their own: Spanish, or the reader's edition where one is printed (Portuguese A1–A2).
	if (book.course && book.course !== GERMAN_BOOK_COURSE) return mediaUrl(`/books/v2/${book.course}/${book.level}/${edition(book, l) ?? 'es'}.pdf`);
	const e = edition(book, l);
	return mediaUrl(`/books/v2/${book.level}/${e ?? 'en'}.pdf`);
};
/**
 * The previous edition's PDF, kept for download beside the newest: a reader in
 * the middle of a printout can fetch the file that matches it (the January 2027
 * redesign changed every page). German books only, and only the one edition
 * before the newest (GDI, 2027-01-02: no long history of files): the file is
 * the one tool/gen-book2.mjs kept in books-archive/, sent to the bucket as
 * <lang>_e<N>.pdf by tool/media-sync.mjs. Null for every other edition.
 * It exists only in the bucket (never under static/), so the link is always
 * the bucket's address, in a local build too.
 */
/** Where the older editions are when this build has no PUBLIC_MEDIA_BASE of its own (a local build): the live bucket. */
const ARCHIVE_BASE = 'https://media.languagequiz.org';
export const bookOldPdf = (book: BookEntry, l: UiLang, n: number): string | null =>
	isGermanBook(book) && n >= 2 && n === book.earlier?.at(-1)?.n ? `${MEDIA_BASE || ARCHIVE_BASE}/books/v2/${book.level}/${edition(book, l) ?? 'en'}_e${n}.pdf` : null;
/** The edition before the newest, with its file: the one most readers with a printout hold. */
export const bookPreviousPdf = (book: BookEntry, l: UiLang = 'en'): (BookPrinting & { href: string }) | null => {
	const last = book.earlier?.at(-1);
	const href = last && bookOldPdf(book, l, last.n);
	return last && href ? { ...last, href } : null;
};
/** The page count of the PDF bookPdf() gives (every language edition of a book is reprinted together; one may be a page shorter or longer). */
export const bookPages = (book: BookEntry, l: UiLang = 'en') => {
	const e = edition(book, l);
	return (e && book.localPages?.[e]) || (book.pages ?? BOOK_PAGES);
};
/** The edition of the PDF bookPdf() gives. */
export const bookEdition = (book: BookEntry, _l: UiLang = 'en') => book.edition ?? BOOK_EDITION;
/** Every printing of the PDF bookPdf() gives, oldest first. */
export const bookPrintings = (book: BookEntry, _l: UiLang = 'en'): BookPrinting[] =>
	book.edition
		? [...(isGermanBook(book) ? SET_PRINTINGS : []), ...(book.earlier ?? []), { n: book.edition.n, date: book.edition.date, pages: book.pages ?? BOOK_PAGES, note: book.edition.note }]
		: SET_PRINTINGS;
/** The edition printed in the book of `level`, as the reader shows it. */
export const levelEdition = (level: string, courseId: string = GERMAN_BOOK_COURSE) => bookEntry(courseId, level)?.edition ?? BOOK_EDITION;
/** The size of the PDF bookPdf() gives. */
export const bookMb = (book: BookEntry, l: UiLang = 'en') => {
	const e = edition(book, l);
	return e ? book.local![e]! : book.mb;
};
/** The front cover picture, of the `l` edition when printed (tool/turkish/covers.mjs). */
export const bookCover = (book: BookEntry, l: UiLang = 'en') => {
	const e = edition(book, l);
	return `/img/book-${book.cover}-front${e ? `-${e}` : ''}.webp${book.coverV ? `?v=${book.coverV}` : ''}`;
};
/** Has this book an edition in `l` to download? */
export const hasLocalPdf = (book: BookEntry, l: UiLang) => edition(book, l) !== null;
/**
 * Is there a PDF to offer in `l`? English always; a second language its own
 * edition for A1–A2, and for B1–C2 (never translated) the book as it is.
 */
export const pdfOffered = (book: BookEntry, l: UiLang) =>
	(!!book.course && book.course !== GERMAN_BOOK_COURSE) || l === 'en' || hasLocalPdf(book, l) || !levelTranslated(book.level);
/** The reader; `from` tells its back link where to return (the books list). */
export const bookReadHref = (courseHref: string, book: BookEntry, from?: 'books') =>
	`${courseHref}/book2/${book.level}${from ? `?from=${from}` : ''}`;
/** The book's own page: /books/a1-1 (its slug is the level, "a1-1"). */
export const bookSlug = (book: BookEntry) => book.level.toLowerCase().replace('.', '-');
/** Is this one of the twelve German books (the default course's)? */
export const isGermanBook = (book: BookEntry) => !book.course || book.course === GERMAN_BOOK_COURSE;
/**
 * The book's page: /books/a1-1 for a German book; an English book's lives in
 * the English course's languages, /es/ingles/libros/a1-1 or (`l` 'pt', 'ar')
 * /pt/ingles/libros/a1-1 (paths.ts onlyLang).
 */
export const bookPageHref = (book: BookEntry, l: 'es' | 'pt' | 'ar' = 'es') =>
	isGermanBook(book) ? `/books/${bookSlug(book)}` : `/${l}${ENGLISH_BOOKS_PATH}/${bookSlug(book)}`;
/** The books of a course that are printed, i.e. have a PDF, a page and a place on the shelf. */
export const printedBooksOf = (courseId: string = GERMAN_BOOK_COURSE): BookEntry[] => booksOf(courseId).filter((b) => courseId === GERMAN_BOOK_COURSE || b.mb > 0);
/** The English book a downloader's `book` name ("English A1.1") stands for, or undefined. */
export const englishBookNamed = (name: string | undefined): BookEntry | undefined => {
	const m = /^English ([ABC][12].[12])$/.exec(name ?? '');
	return m ? printedBooksOf('en_cert_a1').find((b) => b.level === m[1]) : undefined;
};
