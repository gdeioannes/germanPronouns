import registry from '$content/booklinks.json';
import { loadCourse } from '$lib/content';
import { loadBook2 } from '$lib/domain/book2';
import { codeUrl, linkCourse, type BookLinkRegistry } from '$lib/domain/booklinks';
import { DEFAULT_COURSE, ENGLISH_COURSE } from '$lib/i18n/paths';
import { qrSvg } from '$lib/server/qr';
import { bookPlaceHref, bookPlaceOf } from '$lib/server/bookPlace';
import type { PageServerLoad } from './$types';

/** The chapter each course shows off: its first, the one a new reader opens first. */
const SHOWN = { [DEFAULT_COURSE]: 'hallo', [ENGLISH_COURSE]: 'hello' } as const;

/**
 * The book-and-app showcase (WelcomeHome): for each course, the first
 * chapter's "words first" page as the book prints it (the photo, the words
 * pinned onto it, the page's real code) and the words that code opens in the
 * app as cards. All of it read from the book itself, so the page shows what
 * the PDF holds.
 */
export const load: PageServerLoad = async () => {
	const links = registry as unknown as BookLinkRegistry;
	const showcase = async (courseId: string) => {
		const book = loadBook2(courseId, 'A1.1');
		const c = book?.chapters.find((x) => x.id === SHOWN[courseId as keyof typeof SHOWN]);
		if (!book || !c) return null;
		const target = `${book.level}/${c.id}/woerter`;
		const link = links.links.find((l) => l.kind === 'chapter' && l.target === target && linkCourse(l) === courseId);
		return {
			courseId,
			level: book.level,
			chapter: {
				id: c.id,
				n: c.n,
				title: c.title,
				world: c.world,
				accent: c.accent,
				photo: c.opener.photo,
				labels: c.opener.labels ?? [],
				words: c.words.groups.flatMap((g) => g.items).map((w) => ({ de: w.de, en: w.en, pl: w.pl, image: w.image })),
				document: { photo: c.document.photo, caption: c.document.caption }
			},
			code: link ? { code: link.code, url: codeUrl(link.code), svg: await qrSvg(codeUrl(link.code)) } : null,
			chapters: book.chapters.length,
			/** Pages that carry a code into the app, over all of this course's books. */
			codes: links.links.filter((l) => l.kind === 'chapter' && linkCourse(l) === courseId).length,
			places: book.chapters.map((x) => x.world)
		};
	};
	return {
		showcase: { de: await showcase(DEFAULT_COURSE), en: await showcase(ENGLISH_COURSE) },
		app: { de: await appSample(DEFAULT_COURSE), en: await appSample(ENGLISH_COURSE) }
	};
};

/** One gap item as the app asks it, with the "why" it shows after a miss. */
interface AppItem {
	quizId: string;
	quiz: string;
	sentence: string;
	answer: string;
	options: string[];
	why: string;
	english?: string;
	/** The sentence complete, without its hint: what "hear it, say it" speaks. */
	spoken: string;
	/** Its place in the printed book: the chapter, and the live preview opened at the block it practises. */
	book: { n: number; title: string; href: string };
}

/**
 * The app showcase (WelcomeHome): a few short first-level gap items, one per
 * drill, that carry an explanation; the course's own sentences, its own whys.
 */
async function appSample(courseId: string) {
	const course = await loadCourse(courseId);
	const items: AppItem[] = [];
	for (const q of course.quizzes) {
		if (q.level !== 'A1.1' || q.type !== 'fillBlank' || items.length >= 6) continue;
		const it = (q.sentences ?? []).find(
			(x) => x.options?.length === 3 && x.why && !x.tiles && x.acceptedAnswers[0] && (x.sentence.match(/____/g) ?? []).length === 1 && x.sentence.length < 60
		);
		if (!it) continue;
		// Only exercises that sit on a book page: the showcase shows the way back to it.
		const place = bookPlaceOf(courseId, q);
		if (!place) continue;
		const answer = it.acceptedAnswers[0];
		const full = it.sentence.replace('____', answer).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+([.?!,])/g, '$1').trim();
		items.push({ quizId: q.id, quiz: q.title, sentence: it.sentence, answer, options: it.options!, why: it.why!, english: it.english, spoken: full.charAt(0).toUpperCase() + full.slice(1), book: { n: place.chapter.n, title: place.chapter.title, href: bookPlaceHref(courseId, q.id, place) } });
	}
	// The first chapter's exercise first: the one the book showcase above shows.
	items.sort((a, b) => a.book.n - b.book.n);
	return { items, locale: course.learnLocale ?? 'de-DE' };
}
