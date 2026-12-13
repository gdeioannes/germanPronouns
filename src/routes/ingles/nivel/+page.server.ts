import { loadCourse } from '$lib/content';
import { ENGLISH_COURSE } from '$lib/content/englishHome';
import type { WordCheckBank } from '$lib/domain/wordCheck';
import { buildPlacementBank } from '$lib/domain/placement';
import type { PageServerLoad } from './$types';

/**
 * The English placement test, like the German one (/level-check/test): the
 * word bank and the placement bank ride whole in the prerendered page, so each
 * test draws its own items in the browser. A1.1 to A2.2, the course's levels.
 */
export const load: PageServerLoad = async () => {
	const words = (await import('$content/wordcheck/en.json')).default as unknown as WordCheckBank;
	const course = await loadCourse(ENGLISH_COURSE);
	return {
		courseId: course.id,
		locale: course.learnLocale ?? 'en-US',
		words: { levels: words.levels, fakes: words.fakes },
		bank: buildPlacementBank(course)
	};
};
