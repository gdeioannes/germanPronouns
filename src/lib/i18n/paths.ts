// The second languages' own addresses. Every page that exists in Turkish or
// Arabic is also published under its language prefix, already in that
// language, so a search engine can find it:
//
//   /course/de_cert_a1/quiz/x       English (and, in the browser, whatever the visitor picked)
//   /tr/course/de_cert_a1/quiz/x    Turkish, prerendered in Turkish
//   /ar/course/de_cert_a1/quiz/x    Arabic, prerendered in Arabic, right to left
//
// The prefixed addresses are the same routes (src/hooks.ts reroutes them),
// so nothing is copied. Kept free of $lib and $app imports: vite.config.ts
// reads localPages() to list the pages to prerender.

import { LOCAL_LEVELS } from './available';

export const PREFIX_LANGS = ['tr', 'ar', 'uk', 'fr', 'es', 'pt'] as const;
export type PrefixLang = (typeof PREFIX_LANGS)[number];

/**
 * The languages each course is explained in, besides English for German.
 * A prefix language need not explain both: Portuguese explains only the
 * English course, so the German pages have no /pt/ twins.
 */
export const GERMAN_LANGS = ['tr', 'ar', 'uk', 'fr', 'es'] as const satisfies readonly PrefixLang[];
/** The English course's languages: Spanish (its source) first, then its overlays (content.svelte.ts). */
export const ENGLISH_LANGS = ['es', 'pt', 'ar'] as const satisfies readonly PrefixLang[];
export type EnglishLang = (typeof ENGLISH_LANGS)[number];
/** English-course languages whose pages search engines are told about (the rest are noindex until translated). */
export const ENGLISH_INDEXED: readonly EnglishLang[] = ['es', 'pt', 'ar'];

export const isEnglishLang = (l: unknown): l is EnglishLang => (ENGLISH_LANGS as readonly unknown[]).includes(l);

/**
 * The prefix languages search engines are told about: the sitemap, hreflang
 * and og:locale:alternate list only these. A language joins once its
 * overlays cover every LOCAL_LEVEL and its interface strings are written;
 * until then its /xx/ pages still build (the language picker leads there)
 * but carry noindex, so English text never goes out labelled as that
 * language. i18n.test.ts fails both ways: indexed but unfinished, and
 * finished but still left out.
 */
export const INDEXED_LANGS: readonly PrefixLang[] = ['tr', 'ar', 'uk', 'fr', 'es'];

export function langIndexed(l: string | null | undefined): boolean {
	return !!l && (INDEXED_LANGS as readonly string[]).includes(l);
}

/** "/tr/about" → "tr"; a path with no language prefix → null. */
export function pathLang(pathname: string): PrefixLang | null {
	const m = pathname.match(/^\/(tr|ar|uk|fr|es|pt)(?=\/|$)/);
	return m ? (m[1] as PrefixLang) : null;
}

/** "/tr/about" → "/about", "/tr" → "/"; a bare path comes back as it is. */
export function stripLang(pathname: string): string {
	const l = pathLang(pathname);
	if (!l) return pathname;
	return pathname.slice(l.length + 1) || '/';
}

/** "/about" in Turkish → "/tr/about"; English (or no language) leaves it bare. */
export function withLang(l: string | null | undefined, path: string): string {
	if (!l || !(PREFIX_LANGS as readonly string[]).includes(l)) return path;
	return path === '/' ? `/${l}` : `/${l}${path}`;
}

/**
 * Route ids whose pages have Turkish and Arabic twins under the prefix.
 * A level-bound route (a level, an exercise) has them only for A1–A2.
 * Narrower than LOCAL_ROUTES: /legal stays English, and the book previews,
 * book links and sign-in are not search pages.
 */
export const PREFIX_ROUTES = new Set<string>([
	'/',
	'/about',
	'/contact',
	'/changelog',
	'/start',
	'/settings',
	'/level-check',
	'/level-check/test',
	'/books',
	'/books/[book]',
	'/course/[courseId]',
	'/course/[courseId]/level/[levelId]',
	'/course/[courseId]/quiz/[quizId]'
]);

/** "A1.1" → "a1-1": a book's page is /books/<slug> (content/books.ts bookSlug). */
const bookSlug = (level: string) => level.toLowerCase().replace('.', '-');

/**
 * Every bare path that has prefixed twins, in the order the sitemap lists
 * them. `/settings` is among them (the language picker leads there) but is
 * noindex, so the sitemap leaves it out.
 */
export function localPages(courseId: string, quizzes: { id: string; level?: string | null }[]): string[] {
	const levels = LOCAL_LEVELS as readonly string[];
	return [
		'/',
		'/about',
		'/contact',
		'/changelog',
		'/start',
		'/settings',
		'/level-check',
		'/level-check/test',
		'/books',
		// Each translated book's own page (/books/a1-1).
		...levels.map((l) => `/books/${bookSlug(l)}`),
		`/course/${courseId}`,
		...levels.map((l) => `/course/${courseId}/level/${l}`),
		...quizzes.filter((q) => q.level && levels.includes(q.level)).map((q) => `/course/${courseId}/quiz/${q.id}`)
	];
}

/**
 * The English course is explained in Spanish and Portuguese (ENGLISH_LANGS):
 * its pages exist only under /es/… and /pt/…, whatever language the visitor
 * had before. The paths are the same in both (/pt/ingles is Portuguese too).
 */
export const ENGLISH_COURSE = 'en_cert_a1';
export const ENGLISH_HOME = '/ingles';
/** The English books' shelf, and (below it) one page per printed book: /es/ingles/libros/a1-1. */
export const ENGLISH_BOOKS_PATH = `${ENGLISH_HOME}/libros`;
/** What changed in the English course, in Spanish: /es/ingles/novedades (content/changelog englishChangelog). */
export const ENGLISH_NEWS_PATH = `${ENGLISH_HOME}/novedades`;
/** The English placement test, in Spanish: /es/ingles/nivel. */
export const ENGLISH_LEVEL_TEST = `${ENGLISH_HOME}/nivel`;

/** One of the English course's pages ("/pt/ingles", "/course/en_cert_a1/…"), at any address. */
export function englishPage(pathname: string): boolean {
	const bare = stripLang(pathname);
	const course = `/course/${ENGLISH_COURSE}`;
	return bare === ENGLISH_HOME || bare.startsWith(`${ENGLISH_HOME}/`) || bare === course || bare.startsWith(`${course}/`);
}

/** The language an English learner reads in: theirs if the course has it, else Spanish. */
export function englishReader(l: string | null | undefined): EnglishLang {
	return isEnglishLang(l) ? l : 'es';
}

/**
 * The language a page must be read in, when it has a fixed set (the English
 * course's pages): the address's own if it is one of them, else `current`
 * (the learner's language) if it is, else Spanish. Null for every other page.
 * "/pt/ingles" → "pt"; "/ingles" for a Portuguese learner → "pt"; "/tr/ingles" → "es".
 */
export function onlyLang(pathname: string, current?: string | null): EnglishLang | null {
	if (!englishPage(pathname)) return null;
	const prefixed = pathLang(pathname);
	return isEnglishLang(prefixed) ? prefixed : englishReader(current);
}

/** The course a visitor has before they pick one. */
export const DEFAULT_COURSE = 'de_cert_a1';

// The pages every course shares: on them the bar, the footer, the notices and
// the statistics follow the course the learner is on.
const SHARED = ['/', '/settings', '/pinned', '/about', '/contact', '/legal', '/credits'];

/** One of the pages every course shares ("/es/settings", "/forum/…"). */
export function sharedPage(pathname: string): boolean {
	const bare = stripLang(pathname);
	return SHARED.includes(bare) || bare.startsWith('/forum');
}

/**
 * The course a page belongs to, for the statistics: a course's own pages say
 * it in the address; a shared page follows the course the learner is on
 * (`active`, '' when unknown); everything else is the German course's (its
 * books, its level check, its games).
 */
export function pageCourse(pathname: string, active = ''): string {
	const own = stripLang(pathname).match(/^\/course\/([^/]+)/)?.[1];
	if (own) return own;
	if (onlyLang(pathname)) return ENGLISH_COURSE;
	return sharedPage(pathname) && active ? active : DEFAULT_COURSE;
}

/** The English course's bare paths: each is published once per ENGLISH_LANGS language (/es/…, /pt/…). */
export function englishPages(quizzes: { id: string; level?: string | null }[], books: EnglishBook[] = []): string[] {
	const levels = [...new Set(quizzes.map((q) => q.level).filter((l): l is string => !!l))];
	return [
		ENGLISH_HOME,
		ENGLISH_BOOKS_PATH,
		ENGLISH_NEWS_PATH,
		ENGLISH_LEVEL_TEST,
		`/course/${ENGLISH_COURSE}`,
		`/course/${ENGLISH_COURSE}/practice`,
		...levels.map((l) => `/course/${ENGLISH_COURSE}/level/${l}`),
		...quizzes.map((q) => `/course/${ENGLISH_COURSE}/quiz/${q.id}`),
		...englishBookPages(books)
	];
}

/** An English book as the page list needs it: its level and each chapter's App lists. */
export type EnglishBook = { level: string; chapters: { id: string; appQuizzes?: Record<string, unknown[] | undefined> }[] };

/**
 * The English books' chapter pages and the App side of every printed page
 * ("/course/en_cert_a1/book2/A1.1/hello/app/woerter"). A page code sends a
 * reader who picked "App" straight there, and no page links to it, so the
 * prerender has to be told, or every such code lands on "page not found".
 */
export function englishBookPages(books: EnglishBook[]): string[] {
	return books.flatMap((b) =>
		b.chapters.flatMap((c) => {
			const chapter = `/course/${ENGLISH_COURSE}/book2/${b.level}/${c.id}`;
			const parts = Object.entries(c.appQuizzes ?? {}).filter(([, picks]) => picks?.length).map(([part]) => `${chapter}/app/${part}`);
			return [chapter, ...parts];
		})
	);
}

/** Where the same page lives in another language: "/tr/about" in Arabic → "/ar/about", in English → "/about". */
export function addressIn(l: string, pathname: string): string {
	return withLang(l === 'en' ? null : l, stripLang(pathname));
}

const LEVEL_IN_ID = /(^|_)a[12]_[12](_|$)/;
const STATIC_TWINS = new Set(['/', '/about', '/contact', '/changelog', '/start', '/settings', '/level-check', '/level-check/test', '/books']);
/** The pages besides the English course's that a language explaining only English has (Portuguese). */
const ONLY_ENGLISH_TWINS = new Set(['/settings']);

/** Every bare path a language has a twin of: the German course's languages localPages(), Portuguese its own few. */
export function languagePages(l: PrefixLang, german: string[], english: string[]): string[] {
	const ownGerman = (GERMAN_LANGS as readonly string[]).includes(l) ? german : german.filter((p) => ONLY_ENGLISH_TWINS.has(p));
	return [...ownGerman, ...(isEnglishLang(l) ? english : [])];
}

/**
 * Whether a bare path has twins under the language prefixes (in `l`, when
 * given), from the path alone (the browser has no course list to look in). An exercise's id names its
 * sub-level ("quest_a1_2_…"); paths.test.ts checks this agrees with
 * localPages() for every exercise.
 */
export function hasTwin(path: string, l?: string | null): boolean {
	// The English course is published whole under /es/ and /pt/, every level.
	if (englishPage(path)) return !l || isEnglishLang(l);
	// A language that explains only the English course (Portuguese) has its
	// Settings page and nothing of the German course.
	if (l && !(GERMAN_LANGS as readonly string[]).includes(l)) return ONLY_ENGLISH_TWINS.has(path);
	if (STATIC_TWINS.has(path)) return true;
	const book = path.match(/^\/books\/([^/]+)$/);
	if (book) return (LOCAL_LEVELS as readonly string[]).some((l) => bookSlug(l) === book[1]);
	const m = path.match(/^\/course\/[^/]+(?:\/(level|quiz)\/([^/]+))?$/);
	if (!m) return false;
	if (!m[1]) return true;
	if (m[1] === 'level') return (LOCAL_LEVELS as readonly string[]).includes(decodeURIComponent(m[2]));
	return LEVEL_IN_ID.test(m[2]);
}
