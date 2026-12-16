// The two data files behind a returning learner's board on the home page and
// its practice rounds, built from the course and its books at build time:
//
//   /learner/route.<course>.json             the route: every exercise in its part
//   /learner/practice.<course>.<level>.json  a level's fill-ins and word cards
//
// They are files of their own, not part of the home page's data, because a
// newcomer never needs them: the board fetches them once it finds progress.
import { courses, loadCourse } from '$lib/content';
import type { FillBlankQuiz, Quiz, VocabularyQuiz } from '$lib/content/types';
import { loadBook2 } from '$lib/domain/book2';
import { chapterParts } from '$lib/domain/bookStudy';
import { creditShort } from '$lib/domain/credits';
import { levelsOf } from '$lib/domain/level';
import { prerequisites } from '$lib/domain/prerequisites';
import type { PracticeContent, PracticeFill } from '$lib/domain/practiceRounds';
import { minutesFor, spreadOverChapters, type CourseRoute, type RouteLevel } from '$lib/domain/route';

const live = (q: Quiz) => q.status !== 'placeholder' && !!q.level;

function minutes(quiz: Quiz): number {
	if (quiz.type === 'reading' || quiz.type === 'listening') {
		// A big text has gaps in place of questions.
		const asked = 'questions' in quiz ? Math.min(quiz.questions.length, quiz.ask ?? quiz.questions.length) : 8;
		return minutesFor(quiz.type, quiz.passage.split(/\s+/).length, asked);
	}
	return minutesFor(quiz.type);
}

export async function courseRoute(courseId: string): Promise<CourseRoute> {
	const course = await loadCourse(courseId);
	const quizzes = course.quizzes.filter(live);
	const needs = prerequisites(course.quizzes);
	const levels = levelsOf(quizzes).map((level): RouteLevel => {
		const ids = quizzes.filter((q) => q.level === level).map((q) => q.id);
		const chapters = loadBook2(courseId, level)?.chapters ?? [];
		const at = spreadOverChapters(ids, chapters, (id) => needs.get(id) ?? []);
		// A level without a book is one part, named by the level itself.
		if (!chapters.length) return { level, parts: [{ id: level, n: 1, title: level, rules: null, photo: null, stops: ids }] };
		const parts = chapters
			.map((c) => ({
				id: c.id,
				title: c.title,
				rules: chapterParts(c).some((p) => p.id === 'grammatik-1') ? `/course/${courseId}/book2/${level}?at=${c.id}/grammatik-1` : null,
				photo: { id: c.opener.photo, credit: creditShort(c.opener.photo) ?? '' },
				stops: ids.filter((id) => at.get(id) === c.n)
			}))
			.filter((p) => p.stops.length);
		return { level, parts: parts.map((p, i) => ({ ...p, n: i + 1 })) };
	});
	return {
		courseId,
		learnLocale: course.learnLocale,
		quizzes: quizzes.map((q) => ({
			id: q.id,
			type: q.type,
			title: q.title,
			storageKeyPrefix: q.storageKeyPrefix,
			level: q.level,
			covers: q.covers,
			minutes: minutes(q)
		})),
		levels
	};
}

export async function practiceContent(courseId: string, level: string): Promise<PracticeContent> {
	const quizzes = (await loadCourse(courseId)).quizzes.filter((q) => live(q) && q.level === level);
	const deck = quizzes.find((q): q is VocabularyQuiz => q.type === 'vocabulary');
	return {
		level,
		fills: quizzes
			.filter((q): q is FillBlankQuiz => q.type === 'fillBlank')
			.map(
				(q): PracticeFill => ({
					id: q.id,
					type: q.type,
					title: q.title,
					storageKeyPrefix: q.storageKeyPrefix,
					level: q.level,
					subjects: q.subjects,
					categories: q.categories,
					sentences: q.sentences,
					sentenceTemplates: q.sentenceTemplates,
					englishTemplates: q.englishTemplates,
					strictDiacritics: q.strictDiacritics,
					// Only whether its whys are German; the notes stay with the exercise.
					...(q.help?.german ? { help: { german: true } as FillBlankQuiz['help'] } : {})
				})
			),
		deck: deck
			? { id: deck.id, type: deck.type, title: deck.title, storageKeyPrefix: deck.storageKeyPrefix, level: deck.level, cards: deck.cards }
			: null
	};
}

/** "a1_1" for "A1.1": the level as it stands in a file name. */
export const levelSlug = (level: string) => level.toLowerCase().replace('.', '_');

/** Every file name with what makes it. */
export async function learnerFiles(): Promise<Map<string, () => Promise<unknown>>> {
	const files = new Map<string, () => Promise<unknown>>();
	for (const { id } of courses) {
		files.set(`route.${id}.json`, () => courseRoute(id));
		for (const level of levelsOf((await loadCourse(id)).quizzes.filter(live))) {
			files.set(`practice.${id}.${levelSlug(level)}.json`, () => practiceContent(id, level));
		}
	}
	return files;
}
