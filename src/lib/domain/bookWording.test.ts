import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ES } from '$lib/i18n/es';
import { bookCourses, bookWording, readerT } from './bookWording';
import { pictureCheck, picturedWords, practiseOf, scoreLines, type Chapter } from './book2';
import { ENGLISH_BOOKS, BOOKS } from '$lib/content/books';

const german = bookWording('de_cert_a1');
const english = bookWording('en_cert_a1');

/** What a printed page of the English book must never say: the other language, its country, an exam brand. */
const LEAK = /german|deutsch|germany|alem[aá]n|toefl|ielts|cambridge|toeic|goethe|telc|\bgds\b/i;

const strings = (o: unknown, path = ''): [string, string][] =>
	typeof o === 'string'
		? [[path, o]]
		: o && typeof o === 'object'
			? Object.entries(o).flatMap(([k, v]) => strings(v, `${path}.${k}`))
			: [];
const shape = (o: unknown): string[] =>
	o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? shape(v).map((s) => `${k}.${s}`) : [k])) : [];

describe('bookWording', () => {
	it('knows both courses and falls back to the German one', () => {
		expect(bookCourses()).toEqual(['de_cert_a1', 'en_cert_a1']);
		expect(bookWording('nope')).toBe(german);
		expect(bookWording(null)).toBe(german);
	});

	it('gives the English table every label the German one has, and no more', () => {
		expect(shape(english.L).sort()).toEqual(shape(german.L).sort());
		// `notice` is the one line a course may add while its books are new ("Versión 1 …").
		expect(shape(english.imprint).filter((k) => k !== 'notice').sort()).toEqual(shape(german.imprint).sort());
		expect(english.imprint.notice).toContain('Versión 1');
		expect(Object.keys(english.pictureCheck).sort()).toEqual(Object.keys(german.pictureCheck).sort());
		expect(english.L.extrasCount(3)).toContain('3');
		expect(english.sittings).toHaveLength(5);
		expect(english.sittings!.map((s) => s.n)).toEqual([1, 2, 3, 4, 5]);
	});

	it('keeps the German course exactly as printed (no reader overrides, today\'s labels)', () => {
		expect(german.R).toEqual({});
		expect(german.L.didYouKnow).toBe('Wusstest du?');
		expect(german.L.pictureCheck).toBe('Bilder-Check');
		expect(german.articles && german.newsletter && german.grammarBox).toBe(true);
		expect(german.sittings).toBeUndefined();
	});

	it('names no German, no Germany and no exam provider anywhere in the English table', () => {
		const own = strings({ L: english.L, imprint: { ...english.imprint, country: undefined }, note: english.note, pictureCheck: english.pictureCheck, cities: english.cities, sittings: english.sittings });
		const reader = Object.entries(english.R).map(([k, v]) => [`R[${k}]`, v] as [string, string]);
		for (const [where, text] of [...own, ...reader]) expect(LEAK.test(text), `${where}: ${text}`).toBe(false);
		// The operator's own address is a fact of the imprint, not wording.
		expect(english.imprint.country('Germany')).toBe('Alemania');
	});

	it('turns the page into the course: no article colours, Spanish reader, the newsletter band', () => {
		expect(english.articles).toBe(false);
		expect(english.newsletter).toBe(true);
		expect(english.grammarBox).toBe(false);
		expect(english.lang).toBe('en');
		expect(english.reader).toBe('es');
		expect(english.locale).toBe('en-US');
	});

	it('translates reader text through R and leaves other keys to the interface', () => {
		const t = readerT(english, ['Ana', 'Tom', 'Ben']);
		expect(t('Lesen · reading')).toBe('Reading · lectura');
		expect(t('Maya, Lena and Max in the situation.')).toBe('Ana, Tom y Ben en la situación.');
		expect(t('Tag {n} · day {n} of 5', { n: 2 })).toBe('Day 2 of 5 · día 2 de 5');
		expect(readerT(german)('Lesen · reading')).toBe('Lesen · reading');
	});
});

/**
 * Every t() key of the pages that draw a book must have a reader text for the
 * English course: its own (R) or an interface translation (ES) that names no
 * German. A new t('…') in Book2.svelte fails here until it has one.
 */
describe('English reader texts cover the book pages', () => {
	const files = [
		'src/lib/components/book2/Book2.svelte',
		'src/lib/components/companion/ExerciseBlock.svelte',
		'src/lib/components/companion/LearnBlock.svelte',
		'src/lib/components/book2/WordCards.svelte',
		'src/lib/components/book2/CheckExercise.svelte',
		'src/routes/course/[courseId]/book2/[levelId]/[chapterId]/+page.svelte'
	];
	// Drawn only for a course with article colours or with a grammar box, or in the German-only branches.
	const GERMAN_ONLY = new Set([
		'Blue words are',
		', red words',
		', green words',
		', in every list and table. Buy three pencils.',
		'das Verb',
		'masculine, feminine, neuter',
		'subordinate clause',
		'relative clause'
	]);
	const literal = (s: string) => new Function(`return ${s}`)() as string;
	const keys = (file: string): string[] => {
		let src = readFileSync(file, 'utf8');
		const out = new Set<string>();
		for (const m of src.matchAll(/(?<![\w.$])(?:bk\.)?(?:t|tk)\(\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")/g)) out.add(literal(m[1]));
		return [...out].filter((k) => !GERMAN_ONLY.has(k) && /[A-Za-z]/.test(k));
	};

	for (const file of files) {
		it(file, () => {
			const missing: string[] = [];
			for (const key of keys(file)) {
				const text = english.R[key] ?? ES[key];
				if (text === undefined || LEAK.test(text)) missing.push(`${key}  →  ${text ?? '(none)'}`);
			}
			expect(missing).toEqual([]);
		});
	}
});

describe('picture check per course', () => {
	const answers = (ex: unknown) => ((ex as { items: { answer: string }[] }).items ?? []).map((i) => i.answer);
	const item = (de: string, image?: string) => ({ de, en: de, image });
	const chapter = {
		opener: { labels: [], photo: 'p', caption: '', questions: [] },
		words: { intro: '', groups: [{ title: '', items: [item('apple', 'apple'), item('to open'), item('mailbox', 'mailbox'), item('der Baum', 'baum')] }] },
		practise: [],
		grammar: []
	} as unknown as Chapter;

	it('asks for every pictured English word, answer as authored', () => {
		const ex = pictureCheck(chapter, english);
		expect(ex.title).toBe('Picture check');
		expect(ex.instruction).toMatch(/palabra en inglés/);
		expect(answers(ex)).toEqual(['apple', 'mailbox', 'der Baum']);
		expect(picturedWords(chapter, english).map((w) => w.de)).toEqual(['apple', 'mailbox', 'der Baum']);
	});

	it('still asks only for nouns with an article in German', () => {
		const ex = pictureCheck(chapter);
		expect(ex.title).toBe('Bilder-Check');
		expect(answers(ex)).toEqual(['der Baum']);
		expect(practiseOf(chapter).at(-1)!.title).toBe('Bilder-Check');
		expect(practiseOf(chapter, english).at(-1)!.title).toBe('Picture check');
	});

	it('labels the score lines in the language taught', () => {
		const withMore = { ...chapter, grammar: [], more: { recall: { kind: 'tags', title: '', instruction: '', items: [{ image: 'x', label: '', answer: 'a' }] } } } as unknown as Chapter;
		expect(scoreLines(withMore, english).map((l) => l.label)).toEqual(['Picture check', 'Do you remember?']);
		expect(scoreLines(withMore).map((l) => l.label)).toEqual(['Bilder-Check', 'Weißt du noch?']);
	});
});

describe('the shelf', () => {
	it('keeps the English books out of the German list', () => {
		expect(BOOKS.every((b) => !b.course)).toBe(true);
		expect(ENGLISH_BOOKS.map((b) => b.level)).toEqual(['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2']);
		expect(ENGLISH_BOOKS.every((b) => b.course === 'en_cert_a1')).toBe(true);
	});
});
