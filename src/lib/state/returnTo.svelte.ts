// Where a menu page's back arrow goes. The pages the menu opens (the word
// library, workbooks, stories, literature, settings, about, the forum…)
// are side trips: their arrow returns to the page the trip started from —
// home when you came from home, your deck when you came from the deck —
// instead of a fixed "Home". Browsing between side-trip pages keeps the
// start, so Word library → Nouns → Word library → back still lands there.
// Kept in sessionStorage so a reload mid-trip remembers it.

import { t } from '$lib/i18n/t';
import { onlyLang, stripLang } from '$lib/i18n/paths';

const SIDE_TRIPS = [
	/^\/words(\/|$)/,
	/^\/pinned(\/|$)/,
	/^\/stories\/?$/,
	/^\/literature\/?$/,
	/^\/books\/?$/,
	/^\/level-check(\/|$)/,
	/^\/play\/schreib-mir(\/|$)/,
	/^\/play\/wortbloecke(\/|$)/,
	/^\/settings\/?$/,
	/^\/about\/?$/,
	/^\/contact\/?$/,
	/^\/legal\/?$/,
	/^\/start\/?$/,
	/^\/changelog\/?$/,
	/^\/forum(\/|$)/,
	/^\/signin\/?$/,
	/^\/course\/[^/]+\/(worksheet|workbook|book2|practice)(\/|$)/
];

const KEY = 'returnTo';

function stored(): string {
	try {
		return sessionStorage.getItem(KEY) ?? '/';
	} catch {
		return '/';
	}
}

/** A side trip, whatever language its address is in (/es/settings is /settings). */
const sideTrip = (pathname: string) => SIDE_TRIPS.some((re) => re.test(stripLang(pathname)));

export const returnTo = $state({ path: '/' });

let loaded = false;

/** Called after every navigation (root layout): a page that is not a side trip becomes the way back. */
export function noteVisit(pathname: string, search = ''): void {
	if (!loaded) {
		loaded = true;
		returnTo.path = stored();
		// A side trip saved as the way back (an older visit) would point the arrow at its own page.
		if (sideTrip(returnTo.path.split(/[?#]/)[0])) returnTo.path = '/';
	}
	if (sideTrip(pathname)) return;
	returnTo.path = pathname + search;
	try {
		sessionStorage.setItem(KEY, returnTo.path);
	} catch {
		// Private window or blocked storage: the in-memory value still works.
	}
}

/**
 * Where the trip started, for the pages every course shares (about,
 * settings, contact…): their bar stays in the place the visitor came from.
 * 'picker' — the course choice (/courses); 'english' — a page of the
 * English course; 'german' — a page of the German course; null — the home
 * page (which shows the learner's own course) or no trip yet: the learner's
 * course decides.
 */
export function tripFrom(): 'picker' | 'english' | 'german' | null {
	const path = returnTo.path.split(/[?#]/)[0];
	const bare = stripLang(path);
	if (bare === '/courses') return 'picker';
	if (onlyLang(path)) return 'english';
	if (bare === '/' || bare === '' || sideTrip(path)) return null;
	return 'german';
}

/** The arrow's label: "Home", "Your deck", or a plain "Back" for any other page. */
export function returnLabel(path: string): string {
	const bare = stripLang(path.split(/[?#]/)[0]);
	if (bare === '/' || bare === '') return t('Home');
	if (/^\/course\/[^/]+\/?$/.test(bare)) return t('Your deck');
	return t('Back');
}
