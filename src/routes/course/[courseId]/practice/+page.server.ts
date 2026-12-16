import { error } from '@sveltejs/kit';
import { courseCard, courses, loadCourse } from '$lib/content';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => courses.map((course) => ({ courseId: course.id }));

// The rounds themselves are made in the browser, from the learner's answers.
export const load: PageServerLoad = async ({ params }) => {
	if (!courseCard(params.courseId)) error(404, 'No such course');
	return { courseId: params.courseId, learnLocale: (await loadCourse(params.courseId)).learnLocale };
};
