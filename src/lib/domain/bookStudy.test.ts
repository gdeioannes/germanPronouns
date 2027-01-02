import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import type { Book2, Chapter } from './book2';
import { acceptedForms, chapterParts, dueWords, markExercise, markTyped, review, scoreOf } from './bookStudy';

const DIR = 'assets/content/book2/de_cert_a1/';
const books: Book2[] = readdirSync(DIR)
	.filter((f) => /^[abc]\d_\d\.json$/.test(f))
	.map((f) => JSON.parse(readFileSync(DIR + f, 'utf8')));

describe('markTyped', () => {
	it('ignores spacing, closing punctuation and the euro sign', () => {
		expect(markTyped(' 2,90€ ', '2,90 €')).toBe('right');
		expect(markTyped('Ich heiße Maya', 'Ich heiße Maya.')).toBe('right');
		expect(markTyped('1 €', '1,00 €')).toBe('right');
		expect(markTyped('2.90', '2,90 €')).toBe('right');
		expect(markTyped('2,80', '2,90 €')).toBe('wrong');
	});
	it('says when only the capitals are wrong', () => {
		expect(markTyped('der apfel', 'der Apfel')).toBe('capitals');
	});
	it('takes the alternative in brackets', () => {
		expect(markTyped('zwo', 'zwei (or zwo)')).toBe('right');
		expect(markTyped('null – acht – neun – zwo', 'null – acht – neun – zwei (or zwo)')).toBe('right');
		expect(markTyped('Sohn', 'Sohn (Raimond)')).toBe('right');
	});
	it('takes either side of a spaced slash, not of a name with a slash', () => {
		expect(markTyped('seit 2025', 'seit einem Jahr / seit 2025')).toBe('right');
		expect(acceptedForms('Köln/Bonn Flughafen')).not.toContain('Köln');
	});
	it('lets the reader finish a sentence the key only starts', () => {
		expect(markTyped('Beim Waschen der Wäsche ist es passiert.', 'Beim Waschen …')).toBe('right');
		expect(markTyped('Wegen dem Waschen', 'Beim Waschen …')).toBe('wrong');
	});
	it('reads a split gap with or without the dots', () => {
		expect(markTyped('ist worden', 'ist … worden')).toBe('right');
		expect(markTyped('ist ... worden', 'ist … worden')).toBe('right');
	});
	it('marks wrong and empty answers wrong, and the reader’s own as open', () => {
		expect(markTyped('die Apfel', 'der Apfel')).toBe('wrong');
		expect(markTyped('', 'der Apfel')).toBe('wrong');
		expect(markTyped('anything', undefined)).toBe('open');
	});
});

describe('every key answer in every book', () => {
	it('is marked right when typed or picked as printed', () => {
		const misses: string[] = [];
		for (const book of books)
			for (const c of book.chapters as Chapter[])
				for (const part of chapterParts(c))
					for (const { ex, key } of part.exercises) {
						const answers: Record<number, string> = {};
						switch (ex.kind) {
							case 'write':
							case 'tags':
								ex.items.forEach((it, i) => (answers[i] = it.answer));
								break;
							case 'gaps':
								ex.items.forEach((it, i) => (answers[i] = it.answer ?? ''));
								break;
							case 'clocks':
								ex.items.forEach((it, i) => (answers[i] = ex.draw ? it.time : it.de));
								break;
							case 'circle':
								ex.items.forEach((it, i) => (answers[i] = it.answer));
								break;
							case 'match':
							case 'sort':
								ex.answers.forEach((a, i) => (answers[i] = String(a)));
								break;
						}
						const results = markExercise(ex, answers);
						const s = scoreOf(results);
						if (s.right !== s.total) misses.push(`${book.title} ${c.id} ${key}`);
					}
		expect(misses).toEqual([]);
	});
});

describe('chapterParts', () => {
	it('numbers the practice pages on from each other, as printed', () => {
		const parts = chapterParts(books[0].chapters[0] as Chapter);
		const p1 = parts.find((p) => p.id === 'uebungen-1')!.exercises;
		const p2 = parts.find((p) => p.id === 'uebungen-2')!.exercises;
		expect(p2[0].n).toBe(p1.length + 1);
	});
});

describe('flashcard schedule', () => {
	it('sends a known word further away each time and a missed one back to now', () => {
		const now = 1_000_000;
		let boxes = review({}, 'der Apfel', true, now);
		expect(boxes['der Apfel'].box).toBe(1);
		expect(dueWords([{ de: 'der Apfel' }], boxes, now)).toEqual([]);
		boxes = review(boxes, 'der Apfel', false, now);
		expect(boxes['der Apfel'].box).toBe(0);
		expect(dueWords([{ de: 'der Apfel' }], boxes, now)).toHaveLength(1);
	});
});

// The German books since January 2027: twelve pages a chapter, new exercises, one run
// of numbers through the chapter. The chapter page is laid out from what the generator
// wrote down about the printed pages (tool/book3/app.mjs → assets/content/book3/app).
import { loadBook2 as loadPrintedBook } from './book2';
import { chapterParts as partsOf, printedFolios, printedId, printedParts, markExercise as markPrinted, type PrintedPage } from './bookStudy';

const printedFiles = import.meta.glob<Record<string, PrintedPage[]>>('/assets/content/book3/app/*.json', { eager: true, import: 'default' });
const printedOf = (level: string, lang = '') => printedFiles[`/assets/content/book3/app/${level.toLowerCase().replace('.', '_')}${lang ? `.${lang}` : ''}.json`];
const GERMAN_LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2.1', 'C2.2'];

describe('a chapter as printed', () => {
	it('names an exercise the same on either practice page', () => {
		expect(printedId('uebungen-1-3')).toBe('uebung-3');
		expect(printedId('uebungen-2-7')).toBe('uebung-7');
		expect(printedId('grammatik-2-2')).toBe('grammatik-2');
		expect(printedId('lesen-1')).toBe('lesen-1');
		expect(printedId('mehr-3')).toBe('mehr-3');
	});

	it('shows every printed exercise once, numbered 1..N, and loses none the page had before', () => {
		const wrong: string[] = [];
		let fresh = 0;
		for (const level of GERMAN_LEVELS) {
			const book = loadPrintedBook('de_cert_a1', level);
			const printed = printedOf(level);
			expect(printed, level).toBeTruthy();
			for (const c of book?.chapters ?? []) {
				const pages = printed[c.id];
				const parts = printedParts(c, pages);
				const all = parts.flatMap((p) => p.exercises);
				// the numbers run 1..N over the chapter, and each key is there once
				const ns = all.map((e) => e.n).sort((a, b) => a - b);
				if (ns.some((n, i) => n !== i + 1)) wrong.push(`${level} ${c.id}: numbers ${ns.join(' ')}`);
				if (new Set(all.map((e) => e.key)).size !== all.length) wrong.push(`${level} ${c.id}: a key twice`);
				if (all.length !== pages.reduce((n, p) => n + p.ex.length, 0)) wrong.push(`${level} ${c.id}: a printed exercise is not shown`);
				// what the page checked before the redesign is still there, under the key its results were saved with
				const keys = new Set(all.map((e) => e.key));
				for (const e of partsOf(c).flatMap((p) => p.exercises)) if (!keys.has(e.key)) wrong.push(`${level} ${c.id}: ${e.key} lost`);
				// a new exercise can be marked: its own answers are right, and it has at least one item
				for (const e of all.filter((x) => /^(neu|auto)-/.test(x.key) && !x.paper)) {
					fresh++;
					const ex = e.ex;
					const own: Record<number, string> =
						ex.kind === 'write' || ex.kind === 'tags' ? Object.fromEntries(ex.items.map((it, i) => [i, it.answer]))
						: ex.kind === 'gaps' ? Object.fromEntries(ex.items.map((it, i) => [i, it.answer ?? '']))
						: ex.kind === 'circle' ? Object.fromEntries(ex.items.map((it, i) => [i, it.answer]))
						: ex.kind === 'match' || ex.kind === 'sort' ? Object.fromEntries(ex.answers.map((a, i) => [i, String(a)]))
						: {};
					const marks = markPrinted(ex, own);
					if (ex.kind !== 'colour' && !marks.length) wrong.push(`${level} ${c.id} ${e.n}: nothing to check`);
					if (marks.some((m) => m.mark === 'wrong')) wrong.push(`${level} ${c.id} ${e.n} "${ex.title}": its own answer is marked wrong`);
					if (ex.kind === 'circle' && ex.items.some((it) => !it.options.includes(it.answer))) wrong.push(`${level} ${c.id} ${e.n}: the answer is not among the options`);
				}
				// every view has its printed page number
				const folios = printedFolios(pages);
				for (const id of [...parts.map((p) => p.id), 'ende']) if (!folios[id]) wrong.push(`${level} ${c.id}: no page for ${id}`);
			}
		}
		expect(wrong).toEqual([]);
		expect(fresh).toBeGreaterThan(1800);
	});

	// A translated edition is fitted on its own (its lines are longer or shorter), so its pages and numbers may differ:
	// each has its own file. What must agree is what is in it.
	it('has the same exercises in every language edition of the A books, each numbered 1..N', () => {
		const wrong: string[] = [];
		const ids = (pages: PrintedPage[]) => pages.flatMap((p) => p.ex.map((e) => ('id' in e ? e.id : e.key))).sort().join(' ');
		for (const level of GERMAN_LEVELS.slice(0, 4)) for (const lang of ['tr', 'ar', 'uk', 'fr', 'es']) {
			const there = printedOf(level, lang);
			if (!there) { wrong.push(`${level} ${lang}: no file`); continue; }
			for (const [c, pages] of Object.entries(printedOf(level))) {
				if (ids(there[c] ?? []) !== ids(pages)) wrong.push(`${level} ${lang} ${c}: other exercises than the English edition`);
				const ns = (there[c] ?? []).flatMap((p) => p.ex.map((e) => e.n));
				if (ns.some((n, i) => n !== i + 1)) wrong.push(`${level} ${lang} ${c}: numbers ${ns.join(' ')}`);
			}
		}
		expect(wrong).toEqual([]);
	});
});
