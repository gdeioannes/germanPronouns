import { loadCourse } from '$lib/content';
import { ENGLISH_COURSE } from '$lib/content/englishHome';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const course = await loadCourse(ENGLISH_COURSE);
	const counts: Record<string, number> = {};
	for (const q of course.quizzes) if (q.level) counts[q.level] = (counts[q.level] ?? 0) + 1;
	return { counts, total: course.quizzes.length, tagline: course.tagline, name: course.name };
};
