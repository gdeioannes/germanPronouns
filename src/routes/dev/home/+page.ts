import { loadCourse } from '$lib/content';
import { DEFAULT_COURSE, ENGLISH_COURSE } from '$lib/i18n/paths';
import type { PageLoad } from './$types';

/** Each course's size, counted from its own bundle. */
export const load: PageLoad = async () => {
	const [german, english] = await Promise.all([loadCourse(DEFAULT_COURSE), loadCourse(ENGLISH_COURSE)]);
	return { german: german.quizzes.length, english: english.quizzes.length };
};
