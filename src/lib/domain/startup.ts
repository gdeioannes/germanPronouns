// Every page arrives as finished HTML; the app then starts on top of it. If
// one of its fifty-odd scripts does not load (a crawler that skipped one, a
// bad connection, a deploy in between), SvelteKit empties the page and shows
// an error instead. Google indexed some hundred pages that way, as "noindex"
// or "soft 404" (December 2026). So a failed start leaves the finished page
// standing: it reads normally and its links work as plain links.

/** Whether the app has taken over the page; the root layout sets it once mounted. */
export const startup = { done: false };

/**
 * What the client error hook answers. While a finished page is still waiting
 * for the app, a promise that never settles: SvelteKit awaits it before it
 * would empty the page. Otherwise the ordinary error.
 */
export function startupError(started: boolean, finishedPage: boolean, message: string): App.Error | Promise<App.Error> {
	return !started && finishedPage ? new Promise<App.Error>(() => {}) : { message };
}
