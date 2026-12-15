// Runs once per page at build time (every route is prerendered).
//
// Sets the page's language from its address: the Turkish and Arabic pages
// live under /tr/ and /ar/ (see $lib/i18n/paths.ts), the bare paths are the
// English site. app.html carries a `%lang%` placeholder, so `<html lang>`
// (and, for Arabic, dir="rtl") is right for a screen reader and a crawler
// alike without any page having to know.
//
// In a translated page, links to other pages that exist in that language
// are pointed at their prefixed twin, so a crawler finds the whole set and
// a visitor stays in the language's own addresses.

import { catalog, loadCourse } from '$lib/content';
import { serverLang } from '$lib/i18n/lang.svelte';
import { loadBook2 } from '$lib/domain/book2';
import { preloadLanguage } from '$lib/i18n/content.svelte';
import { ENGLISH_COURSE, englishPages, languagePages, localPages, onlyLang, pathLang, withLang, type PrefixLang } from '$lib/i18n/paths';
import type { Handle } from '@sveltejs/kit';

/** "/tr/course/…" → "tr"; anything without a known prefix → "en". */
export function langOf(pathname: string): string {
	return pathLang(pathname) ?? 'en';
}

let lists: Promise<{ german: string[]; english: string[] }> | null = null;
const sets = new Map<PrefixLang, Set<string>>();

/** The bare paths that have a twin in `l` (the German course's and, in Spanish and Portuguese, the English course's). */
async function twinsIn(l: PrefixLang): Promise<Set<string>> {
	lists ??= Promise.all([loadCourse(catalog.defaultCourseId), loadCourse(ENGLISH_COURSE)]).then(([german, english]) => ({
		german: localPages(german.id, german.quizzes),
		english: englishPages(
			english.quizzes,
			[...new Set(english.quizzes.map((q) => q.level).filter((x): x is string => !!x))].flatMap((level) => loadBook2(ENGLISH_COURSE, level) ?? [])
		)
	}));
	const { german, english } = await lists;
	if (!sets.has(l)) sets.set(l, new Set(languagePages(l, german, english)));
	return sets.get(l)!;
}

/** Points every link at a page that exists in `l` at its prefixed address. */
export function localizeLinks(html: string, l: string, pages: Set<string>): string {
	return html.replace(/href="(\/[^"?#]*)([?#][^"]*)?"/g, (whole, path: string, rest = '') =>
		pages.has(path) ? `href="${withLang(l, path)}${rest}"` : whole
	);
}

export const handle: Handle = async ({ event, resolve }) => {
	// The English course's pages are in their address's language (/pt/…), else Spanish.
	const l = onlyLang(event.url.pathname) ?? pathLang(event.url.pathname);
	// Pages are built one at a time, so the shared language state is this page's.
	serverLang(l ?? 'en');
	if (l) await preloadLanguage(l);
	const pages = l ? await twinsIn(l) : null;
	return resolve(event, {
		transformPageChunk: ({ html }) => {
			const out = html.replace('<html lang="%lang%"', l === 'ar' ? '<html lang="ar" dir="rtl"' : `<html lang="${l ?? 'en'}"`);
			return l && pages ? localizeLinks(out, l, pages) : out;
		}
	});
};
