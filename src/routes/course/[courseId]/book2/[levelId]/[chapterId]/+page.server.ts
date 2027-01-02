import { error } from '@sveltejs/kit';
import { courses, loadCourse } from '$lib/content';
import { chapterPages, loadBook2, pagesPerChapter } from '$lib/domain/book2';
import { GERMAN_BOOK_COURSE, bookEntry } from '$lib/content/books';
import type { PrintedPage } from '$lib/domain/bookStudy';
import type { EntryGenerator, PageServerLoad } from './$types';

/** The German books as printed since January 2027, page by page (tool/book3/app.mjs): one file per level. */
const printedBooks = import.meta.glob<Record<string, PrintedPage[]>>('/assets/content/book3/app/??_?.json', { import: 'default' });

// One chapter of a Book v2 in the app: what the page codes in the printed
// book open (domain/bookStudy). Prerendered, one page per chapter.
export const entries: EntryGenerator = async () => {
	const all: { courseId: string; levelId: string; chapterId: string }[] = [];
	for (const card of courses) {
		const course = await loadCourse(card.id);
		for (const level of new Set(course.quizzes.map((q) => q.level ?? ''))) {
			const book = level ? loadBook2(card.id, level) : null;
			for (const c of book?.chapters ?? []) all.push({ courseId: card.id, levelId: level, chapterId: c.id });
		}
	}
	return all;
};

export const load: PageServerLoad = async ({ params }) => {
	const book = loadBook2(params.courseId, params.levelId);
	const chapter = book?.chapters.find((c) => c.id === params.chapterId);
	if (!book || !chapter) error(404, 'No such chapter');
	const i = book.chapters.indexOf(chapter);
	const course = await loadCourse(params.courseId);
	const title = (id?: string) => (id ? (course.quizzes.find((q) => q.id === id)?.title ?? null) : null);
	const printed = params.courseId === GERMAN_BOOK_COURSE ? await printedBooks[`/assets/content/book3/app/${book.level.toLowerCase().replace('.', '_')}.json`]?.() : null;
	return {
		courseId: params.courseId,
		level: book.level,
		bookTitle: book.title,
		bookSubtitle: book.subtitle,
		chapter,
		count: book.chapters.length,
		/**
		 * The chapter as the German book prints it since January 2027: every printed page
		 * with its exercises under their printed numbers, the new ones included
		 * (domain/bookStudy printedParts). Another course's book has no such layout: null.
		 */
		print: printed?.[chapter.id] ?? null,
		/** The edition before the newest: an exercise that had another number there shows it, small. */
		earlierEdition: params.courseId === GERMAN_BOOK_COURSE ? (bookEntry(params.courseId, book.level)?.earlier?.at(-1)?.n ?? null) : null,
		/** The printed page each part starts on. */
		pages: chapterPages(book, i),
		/** A guided book: every page belongs to one of five days. */
		guided: pagesPerChapter(book) >= 12,
		prev: book.chapters[i - 1] ? { id: book.chapters[i - 1].id, title: book.chapters[i - 1].title } : null,
		next: book.chapters[i + 1] ? { id: book.chapters[i + 1].id, title: book.chapters[i + 1].title } : null,
		more: {
			quiz: chapter.quiz ? { id: chapter.quiz, title: title(chapter.quiz) } : null,
			listen: chapter.listenQuiz ? { id: chapter.listenQuiz, title: title(chapter.listenQuiz) } : null,
			// With the chapter named, the exercise runs this chapter's own conversation.
			speak: chapter.speakQuiz ? { id: chapter.speakQuiz, title: title(chapter.speakQuiz), chapter: chapter.speak?.focus ? chapter.id : null } : null
		}
	};
};
