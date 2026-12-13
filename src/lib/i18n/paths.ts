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

export const PREFIX_LANGS = ['tr', 'ar', 'uk', 'fr', 'es'] as const;
export type PrefixLang = (typeof PREFIX_LANGS)[number];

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
	const m = pathname.match(/^\/(tr|ar|uk|fr|es)(?=\/|$)/);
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
 * The English course is for Spanish speakers: its pages exist in Spanish
 * only, at /es/…, whatever language the visitor had before.
 */
export const ENGLISH_COURSE = 'en_cert_a1';
export const ENGLISH_HOME = '/ingles';
/** The English books' shelf, and (below it) one page per printed book: /es/ingles/libros/a1-1. */
export const ENGLISH_BOOKS_PATH = `${ENGLISH_HOME}/libros`;
/** What changed in the English course, in Spanish: /es/ingles/novedades (content/changelog englishChangelog). */
export const ENGLISH_NEWS_PATH = `${ENGLISH_HOME}/novedades`;
/** The English placement test, in Spanish: /es/ingles/nivel. */
export const ENGLISH_LEVEL_TEST = `${ENGLISH_HOME}/nivel`;

/** The one language a page is written in, if it has only one: "/es/ingles" → "es". */
export function onlyLang(pathname: string): PrefixLang | null {
	const bare = stripLang(pathname);
	const course = `/course/${ENGLISH_COURSE}`;
	return bare === ENGLISH_HOME || bare.startsWith(`${ENGLISH_HOME}/`) || bare === course || bare.startsWith(`${course}/`) ? 'es' : null;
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

/** The English course's bare paths: each is published once, under /es/. */
export function englishPages(quizzes: { id: string; level?: string | null }[]): string[] {
	const levels = [...new Set(quizzes.map((q) => q.level).filter((l): l is string => !!l))];
	return [
		ENGLISH_HOME,
		ENGLISH_BOOKS_PATH,
		ENGLISH_NEWS_PATH,
		`/course/${ENGLISH_COURSE}`,
		...levels.map((l) => `/course/${ENGLISH_COURSE}/level/${l}`),
		...quizzes.map((q) => `/course/${ENGLISH_COURSE}/quiz/${q.id}`)
	];
}

/** Where the same page lives in another language: "/tr/about" in Arabic → "/ar/about", in English → "/about". */
export function addressIn(l: string, pathname: string): string {
	return withLang(l === 'en' ? null : l, stripLang(pathname));
}

const LEVEL_IN_ID = /(^|_)a[12]_[12](_|$)/;
const STATIC_TWINS = new Set(['/', '/about', '/contact', '/start', '/settings', '/level-check', '/level-check/test', '/books']);

/**
 * Whether a bare path has Turkish and Arabic twins, from the path alone (the
 * browser has no course list to look in). An exercise's id names its
 * sub-level ("quest_a1_2_…"); paths.test.ts checks this agrees with
 * localPages() for every exercise.
 */
export function hasTwin(path: string): boolean {
	if (STATIC_TWINS.has(path) || path === ENGLISH_HOME || path === ENGLISH_BOOKS_PATH) return true;
	if (path.startsWith(`${ENGLISH_BOOKS_PATH}/`)) return true;
	// The English course is published whole under /es/, every level.
	if (path === `/course/${ENGLISH_COURSE}` || path.startsWith(`/course/${ENGLISH_COURSE}/`)) return true;
	const book = path.match(/^\/books\/([^/]+)$/);
	if (book) return (LOCAL_LEVELS as readonly string[]).some((l) => bookSlug(l) === book[1]);
	const m = path.match(/^\/course\/[^/]+(?:\/(level|quiz)\/([^/]+))?$/);
	if (!m) return false;
	if (!m[1]) return true;
	if (m[1] === 'level') return (LOCAL_LEVELS as readonly string[]).includes(decodeURIComponent(m[2]));
	return LEVEL_IN_ID.test(m[2]);
}
