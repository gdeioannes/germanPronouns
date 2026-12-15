import type { HandleClientError } from '@sveltejs/kit';
import { startup, startupError } from '$lib/domain/startup';

// Read before the app touches the page. The 404.html fallback has no heading
// of its own, so an unknown address still gets its error page.
const finishedPage = !!document.querySelector('h1');

export const handleError: HandleClientError = ({ error, message }) => {
	console.error(error);
	return startupError(startup.done, finishedPage, message);
};
