// How this visit began, read once when the app starts (hooks.client.ts imports
// this, so it runs before any page code and before any navigation).
//
// The course home asks a first-timer where to start, but only one who came
// from inside the site: a visitor (or a crawler) who landed on the course
// page itself from a search result gets that page, not a redirect.

/** Did the visit begin on `pathname`, arriving from another site (or from nowhere)? */
export function landedOn(pathname: string, first: string, referrer: string, origin: string): boolean {
	return first === pathname && !referrer.startsWith(origin);
}

const inBrowser = typeof document !== 'undefined';
const first = inBrowser ? location.pathname : '';
const referrer = inBrowser ? document.referrer : '';

/** Is the page now showing the one this visit landed on from outside? */
export const landedHere = () => inBrowser && landedOn(location.pathname, first, referrer, location.origin);
