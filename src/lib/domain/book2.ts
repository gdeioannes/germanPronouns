import { t } from '$lib/i18n/t';
import type { SpeakingFocus } from './speakingPrompt';
import { bookWording, type BookWording } from './bookWording';
// Book v2 (docs/book_v2_plan.md): situation-led chapters of nine pages, with
// photographs from Wikimedia Commons and the companion's blocks and exercise
// kinds. One file per sub-level in assets/content/book2/<course>/<stem>.json,
// its photo credits beside it in _photos.json.
//
// The engine is course-neutral (domain/bookWording): in the JSON, `de` always
// means "the language taught" (German in de_cert_a1, English in en_cert_a1) and
// `en` "the reader's language" (English for the German course, Spanish for the
// English one). The field names are kept so no book file had to change.

import type { Exercise, LearnBlock, KeyEntry, Spread } from './companion';
import { answerKey, answersOf, companionStem } from './companion';

export type Accent = 'terracotta' | 'mustard' | 'sage' | 'blue';

export interface WordItem {
	de: string;
	/** The plural ending or the whole plural; "–" for none, "" for not applicable. */
	pl?: string;
	en: string;
	/** A picture under /img/<image>.webp. */
	image?: string;
}

export interface PhotoRef {
	/** /img/photo/<photo>.jpg, credited in _photos.json. */
	photo: string;
	caption: string;
}

export interface GrammarPage {
	heading: string;
	subheading?: string;
	photo?: PhotoRef;
	blocks: LearnBlock[];
	/** A three-item check at the foot of the page. */
	check?: Exercise;
	/** The "Wusstest du?" note of the page. */
	fact?: string;
}

/** One quiz on a book page's app list, tied to the thing on the page it practises. */
export interface AppQuizPick {
	quiz: string;
	/** What on the page it belongs to: "Übung 3 · Max stellt sich vor", "Who is who". */
	for: string;
	/** What the learner does in it, said for this page. */
	note: string;
	/** A chapter photo (/img/photo/web/<photo>.jpg) when the quiz's own picture is a shared one. */
	photo?: string;
}

/** A word no photo can show: a verb, a describing word, a small word. Printed with a sentence that uses it. */
export interface PlainWord {
	de: string;
	en: string;
	/** The word at work, in German the chapter's reader can follow. */
	eg?: string;
	/** A noun's plural, as on the word pages (ending, "die …", or "–" for none); A2 books print it. */
	pl?: string;
}

/**
 * The chapter's extra spread (second edition, docs/a1_1_second_edition.md):
 * left, the words without a picture and the chapter's sentences, with one
 * exercise that uses them; right, a look back at earlier chapters, a short
 * text to write after a model, and the chapter's score.
 */
export interface ChapterMore {
	words: { title: string; items: PlainWord[] }[];
	/** Uses the words of this page. */
	use: Exercise;
	/** "Weißt du noch?": only German from earlier chapters (chapter 1: from its own first pages). */
	recall: Exercise;
	write: {
		title: string;
		/** What to do, in the reader's language. */
		intro: string;
		/** The text to write after: who wrote it, and what. */
		/** `en`: the model in the reader's language, small under it, as the readings have it. */
		model: { by: string; de: string; en?: string };
		/** Sentence openings on ruled lines; open gaps, the reader's own. */
		task: Exercise;
		/** What to look for when reading it back (the key cannot mark a free text). */
		checklist: string[];
	};
}

export interface Chapter {
	/** The chapter is written in German: the page labels drop their English too. */
	german?: boolean;
	/**
	 * A long chapter, fourteen pages: the reading has a spread of its own (the text, then its
	 * translation and tasks) and practice has three pages. For books whose readings and
	 * exercises are too long for one page each (English B1: the text is printed with its Spanish).
	 */
	long?: boolean;
	id: string;
	n: number;
	title: string;
	subtitle: string;
	world: string;
	accent: Accent;
	quiz?: string;
	listenQuiz?: string;
	speakQuiz?: string;
	/**
	 * The app's quizzes for each page of the chapter, by part id, in the
	 * order the page's quiz list shows them. A page code's "App" side opens
	 * that list.
	 */
	appQuizzes?: Partial<Record<string, AppQuizPick[]>>;
	words: {
		intro: string;
		groups: { title: string; items: WordItem[] }[];
		verbs?: { de: string; en: string }[];
		/** Title of the word tiles on the opener plate ("Auch auf dem Markt · also at the market"). */
		more?: string;
	};
	opener: PhotoRef & {
		questions: string[];
		fact?: string;
		/** Words pinned onto the photo, at x/y per cent of the right-hand page; the rest of the word list goes in the strip below. */
		labels?: (WordItem & { x: number; y: number; side?: 'left' | 'right' })[];
		/** The caption and the questions in the reader's language, small under the German: on day 1 of an A1.1 chapter nobody can read them yet. */
		en?: { caption: string; questions: string[] };
	};
	reading: {
		title: string;
		intro: string;
		photos: PhotoRef[];
		lines: { who?: string; de: string }[];
		en: string;
		fact?: string;
		tasks: Exercise[];
	};
	grammar: GrammarPage[];
	document: PhotoRef & {
		intro: string;
		fact?: string;
		tasks: Exercise[];
		/** A portrait document: print the whole sheet instead of a 3:2 crop. */
		tall?: boolean;
		/**
		 * The lines the tasks need, typed in today's letters, for a photo in
		 * Fraktur, old handwriting or print too small to read. Printed in place
		 * of the page's writing space; one line per `\n`.
		 */
		transcript?: string;
	};
	practise: Exercise[];
	/** The extra spread; a book has it in every chapter or in none (the page count depends on it). */
	more?: ChapterMore;
	/**
	 * The chapter's speaking box. `focus` is what this chapter makes of its speaking
	 * exercise when that is a conversation with the learner's own AI: several chapters
	 * share one exercise, and the focus gives each its own conversation (speakingPrompt).
	 */
	speak?: { intro?: string; focus?: SpeakingFocus };
	listen?: { intro: string };
	canDo: string[];
}

export interface Book2 {
	courseId: string;
	level: string;
	title: string;
	subtitle: string;
	names?: string[];
	/** What the covers and the how-to page say about this level; A1.1's wording when left out. */
	cover?: {
		/** The chapter whose photo is the front cover. */
		chapter?: string;
		/** Under the level on the front's sticker. */
		badge?: string;
		/** The back cover's opening paragraph. */
		lede?: string;
		/** The back's list of real documents, without a closing full stop. */
		real?: string;
		/** Four example places for "How this book works". */
		places?: string;
	};
	chapters: Chapter[];
	/**
	 * "Mehr lesen und hören": ids of the level's longer reading and listening
	 * exercises, printed after the last chapter, two pages each. The text and
	 * its questions come from the course bundle, so the app and the paper
	 * cannot drift apart.
	 */
	extras?: string[];
}

/** One extra text as the book prints it (resolved from the bundle by the page's load). */
export interface BookExtra {
	id: string;
	kind: 'reading' | 'listening';
	title: string;
	/** Paragraphs separated by a blank line; a dialogue has one "Name: line" per line. */
	passage: string;
	questions: { question: string; options: string[]; correct: number }[];
	/** /img/photo/web/<photo>.jpg, credited in _photos.json. */
	photo: string | null;
	/** /img/<image>.webp, when the text has a drawn scene and no photo. */
	image: string | null;
	/** The printed code that opens the exercise in the app. */
	code: { svg: string; code: string; url: string } | null;
}

/** Splits a dialogue line into its speaker and what is said. */
export function speakerLine(line: string): { who: string; de: string } {
	const m = /^([^\n:]{1,32}):\s*(.*)$/.exec(line);
	return m ? { who: m[1], de: m[2] } : { who: '', de: line };
}

export interface PhotoCredit {
	title: string;
	author: string;
	license: string;
	source: string;
	width: number;
	height: number;
}

const files = import.meta.glob<{ default: Omit<Book2, 'courseId' | 'level'> }>('/assets/content/book2/*/*.json', { eager: true });
const credits = import.meta.glob<{ default: Record<string, PhotoCredit> }>('/assets/content/book2/*/_photos.json', { eager: true });

export function loadBook2(courseId: string, level: string): Book2 | null {
	const stem = companionStem(level);
	for (const [path, mod] of Object.entries(files)) {
		const m = /\/book2\/([^/]+)\/([^/]+)\.json$/.exec(path);
		if (m && m[1] === courseId && m[2] === stem) return { courseId, level, ...mod.default };
	}
	return null;
}

export function photoCredits(courseId: string): Record<string, PhotoCredit> {
	for (const [path, mod] of Object.entries(credits)) if (path.includes(`/book2/${courseId}/`)) return mod.default;
	return {};
}

/** Every pictured word of the chapter, the opener's pins first, without repeats. */
export function picturedWords(c: Chapter, w0: BookWording = bookWording(null)): WordItem[] {
	const seen = new Set<string>();
	const out: WordItem[] = [];
	for (const w of [...(c.opener.labels ?? []), ...c.words.groups.flatMap((g) => g.items)]) {
		const key = w0.articles ? w.de.replace(/^(der|die|das) /, '') : w.de;
		if (!w.image || seen.has(key)) continue;
		seen.add(key);
		out.push(w);
	}
	return out;
}

/** The exercise that closes every practice section: twelve of the chapter's pictures to label with their article. */
export function pictureCheck(c: Chapter, w0: BookWording = bookWording(null)): Exercise {
	const words = picturedWords(c, w0).filter((w) => !w0.pictureCheck.articlesOnly || /^(der|die|das) /.test(w.de));
	// Spread over the list, so the check is not just the first group.
	const step = Math.max(1, Math.floor(words.length / 12));
	const picked = words.filter((_, i) => i % step === 0).slice(0, 12);
	return {
		title: w0.pictureCheck.title,
		instruction: w0.pictureCheck.instruction ? w0.pictureCheck.instruction : c.german
			? 'Schreib jedes Wort mit der, die oder das. Nicht auf der Wörterseite nachsehen!'
			: t('Write each word with der, die or das. No peeking at the word page.'),
		kind: 'tags',
		beside: true,
		items: picked.map((w) => ({ image: w.image!, label: '', answer: w.de }))
	};
}

/** The practice exercises as printed: the authored ones, then the picture check. */
export const practiseOf = (c: Chapter, w: BookWording = bookWording(null)): Exercise[] => [...c.practise, pictureCheck(c, w)];

/** The extra spread's exercises, numbered 1 to 3 across its two pages. */
export const moreExercises = (c: Chapter): Exercise[] => (c.more ? [c.more.use, c.more.recall, c.more.write.task] : []);

/** Pages a chapter prints: ten, twelve when the book has the extra spread, fourteen when its chapters are long ones too. */
export const pagesPerChapter = (book: Pick<Book2, 'chapters'>): number =>
	book.chapters.length && book.chapters.every((c) => c.more) ? (book.chapters.every((c) => c.long) ? 14 : 12) : 10;

/**
 * The printed page each part of chapter `i` starts on, by part id, as
 * Book2.svelte lays them out: three pages at the front, then every chapter
 * opens on a left-hand page (opener, words, reading, two grammar pages, the
 * document, practice, the extra spread, the chapter's end). `ende` is the
 * "listen, speak, I can" page.
 */
export function chapterPages(book: Pick<Book2, 'chapters'>, i: number): Record<string, number> {
	const per = pagesPerChapter(book);
	const c = book.chapters[i];
	const p = 4 + i * per;
	const long = c.long ? 1 : 0;
	return {
		woerter: p + 1,
		lesen: p + 2,
		'grammatik-1': p + 3 + long,
		'grammatik-2': p + 4 + long,
		alltag: p + 5 + long,
		'uebungen-1': p + 6 + long,
		'uebungen-2': p + 7 + long,
		mehr: p + 6 + long + practiseLayout(c).pages.length,
		ende: p + per - 2
	};
}

/**
 * The practice exercises as the pages and the two coded parts hold them. Two pages, one part
 * each, half the exercises on either; a long chapter prints three pages (three exercises, three,
 * then the rest) and its first part is the first page, its second the other two.
 */
export function practiseLayout(c: Chapter, w: BookWording = bookWording(null)): { pages: Exercise[][]; parts: [Exercise[], Exercise[]] } {
	const all = practiseOf(c, w);
	if (c.long) return { pages: [all.slice(0, 3), all.slice(3, 6), all.slice(6)], parts: [all.slice(0, 3), all.slice(3)] };
	const half = Math.ceil(all.length / 2);
	return { pages: [all.slice(0, half), all.slice(half)], parts: [all.slice(0, half), all.slice(half)] };
}

/**
 * The five sittings a chapter with the extra spread is worked in, about 20
 * minutes each, with one new rule per sitting (four sittings put both rules
 * and the document on one day, and that was the day readers stopped): the page parts of each, in page order. A reader alone needs
 * to know where to stop for today more than they need a syllabus.
 */
export const SITTINGS = [
	{ n: 1, de: 'Wörter und Geschichte', en: 'words and story', parts: ['woerter', 'lesen'] },
	{ n: 2, de: 'Grammatik 1', en: 'the first rule', parts: ['grammatik-1'] },
	{ n: 3, de: 'Grammatik 2 und Alltag', en: 'the second rule, real life', parts: ['grammatik-2', 'alltag'] },
	{ n: 4, de: 'Übungen', en: 'practice', parts: ['uebungen-1', 'uebungen-2'] },
	{ n: 5, de: 'Schreiben und Wiederholen', en: 'writing and review', parts: ['mehr'] }
] as const;

/** Every word of the chapter a learner should own at its end: the pictured ones, then the plain ones. */
export const chapterWordCount = (c: Chapter): number =>
	new Set([...c.words.groups.flatMap((g) => g.items.map((w) => w.de)), ...(c.more?.words.flatMap((g) => g.items.map((w) => w.de)) ?? [])]).size;

/** The points a chapter's score counts: both Mini-Checks, the picture check and the look back. */
export function scoreLines(c: Chapter, w: BookWording = bookWording(null)): { label: string; max: number }[] {
	const count = (ex: Exercise) => answersOf(ex).answers.length;
	const lines = c.grammar.flatMap((g, i) => (g.check ? [{ label: `${w.L.miniCheck} ${i + 1}`, max: count(g.check) }] : []));
	lines.push({ label: w.L.pictureCheck, max: count(pictureCheck(c, w)) });
	if (c.more) lines.push({ label: w.L.recall, max: count(c.more.recall) });
	return lines;
}

/** The exercises of a chapter in page order: reading, grammar checks, document, practice, the extra spread. */
export const chapterExercises = (c: Chapter, w: BookWording = bookWording(null)): { part: string; exercises: Exercise[] }[] => [
	{ part: w.L.parts.reading, exercises: c.reading.tasks },
	{ part: w.L.parts.grammar, exercises: c.grammar.flatMap((g) => (g.check ? [g.check] : [])) },
	{ part: w.L.parts.document, exercises: c.document.tasks },
	{ part: w.L.parts.practice, exercises: practiseOf(c, w) },
	{ part: w.L.parts.more, exercises: moreExercises(c) }
].filter((p) => p.exercises.length);

/** The answer key of a chapter, part by part, numbered as printed. */
export function chapterKey(c: Chapter, w: BookWording = bookWording(null)): { part: string; entries: KeyEntry[] }[] {
	return chapterExercises(c, w).map(({ part, exercises }) => {
		const spread = { id: `${c.id}-${part}`, practise: exercises } as unknown as Spread;
		return { part, entries: answerKey(spread) };
	});
}

/** Every photo a chapter prints. */
export const photosOf = (c: Chapter): string[] => [
	c.opener.photo,
	...c.reading.photos.map((p) => p.photo),
	...c.grammar.flatMap((g) => (g.photo ? [g.photo.photo] : [])),
	c.document.photo
];
