// Where an exercise is in the printed book: the chapter and the page that
// teach what it practises, from the pages' exercise lists (chapter.appQuizzes,
// the same lists the book's page codes open). Read at build time, so pages
// carry only the few fields they show.
import { loadBook2 } from '$lib/domain/book2';
import { PART_IDS, type PartId } from '$lib/domain/bookStudy';
import type { QuizType } from '$lib/content/types';

export interface BookPlace {
	level: string;
	bookTitle: string;
	chapter: { id: string; n: number; title: string };
	part: PartId;
	/** Where the exercise is in that page's list: the entry names the block on the page it practises. */
	at: number;
	/** The book's live preview, opened at that block. */
	href: string;
}

export interface PlacedQuiz {
	id: string;
	type: QuizType;
	level?: string | null;
	covers?: string[];
}

/** Topics that are words, not rules: their page is the chapter's word page. Every other drill's is a grammar page. */
const WORD_TOPIC = /vocabulary$|\.(numbers|countries|family|family-people|alphabet|calendar|quantities|body|health|clothing|weather|food)$/;

/**
 * The pages an exercise may belong to, best first. A drill is listed on the
 * word page of its chapter too (it uses those words), which comes first in
 * print, so the page that explains the rule has to be asked for by name.
 */
function pageOrder(quiz: PlacedQuiz): PartId[] {
	switch (quiz.type) {
		case 'fillBlank':
			return WORD_TOPIC.test(quiz.covers?.[0] ?? '')
				? ['woerter', 'grammatik-1', 'grammatik-2', 'alltag', 'lesen', 'uebungen-1', 'uebungen-2', 'mehr']
				: ['grammatik-1', 'grammatik-2', 'alltag', 'lesen', 'woerter', 'uebungen-1', 'uebungen-2', 'mehr'];
		case 'reading':
		case 'listening':
		case 'dictation':
			return ['lesen', 'alltag', 'grammatik-1', 'grammatik-2', 'woerter', 'uebungen-1', 'uebungen-2', 'mehr'];
		case 'speaking':
		case 'speakRepeat':
		case 'writing':
			return ['grammatik-1', 'grammatik-2', 'alltag', 'uebungen-1', 'uebungen-2', 'lesen', 'woerter', 'mehr'];
		default:
			return PART_IDS;
	}
}

export function bookPlaceOf(courseId: string, quiz: PlacedQuiz): BookPlace | null {
	const book = quiz.level ? loadBook2(courseId, quiz.level) : null;
	if (!book) return null;
	type Chapter = (typeof book.chapters)[number];
	const order = pageOrder(quiz);
	const placesIn = (chapters: Chapter[]) =>
		chapters.flatMap((chapter) =>
			order.flatMap((part, rank) => {
				const at = chapter.appQuizzes?.[part]?.findIndex((p) => p.quiz === quiz.id) ?? -1;
				if (at < 0) return [];
				// The book's own listening exercise plays the app's recording: nothing is closer.
				const n = quiz.type === 'listening' ? /^(?:Übung|Exercise) (\d+)/.exec(chapter.appQuizzes![part]![at].for)?.[1] : undefined;
				const recording = n ? chapter.practise[Number(n) - 1]?.listen : false;
				return [{ chapter, part, at, rank: recording ? -1 : rank }];
			})
		);
	// The chapter built around this drill wins over an earlier one that only touches it.
	const own = quiz.type === 'vocabulary' ? [] : placesIn(book.chapters.filter((c) => c.quiz === quiz.id));
	const places = own.length ? own : placesIn(book.chapters);
	if (!places.length) return null;
	const best = places.reduce((a, b) => (b.rank < a.rank ? b : a));
	const { chapter, part, at } = best;
	return {
		level: book.level,
		bookTitle: book.title,
		chapter: { id: chapter.id, n: chapter.n, title: chapter.title },
		part,
		at,
		href: `/course/${courseId}/book2/${book.level}?at=${chapter.id}/${part}&n=${at}&quiz=${quiz.id}`
	};
}

/** For the deck: each exercise's chapter and its book page, by exercise id (only the ones in a book). */
export function bookChapters(
	courseId: string,
	quizzes: PlacedQuiz[]
): Record<string, { n: number; title: string; bookTitle: string; href: string }> {
	const out: Record<string, { n: number; title: string; bookTitle: string; href: string }> = {};
	for (const q of quizzes) {
		const place = bookPlaceOf(courseId, q);
		if (place) out[q.id] = { n: place.chapter.n, title: place.chapter.title, bookTitle: place.bookTitle, href: place.href };
	}
	return out;
}
