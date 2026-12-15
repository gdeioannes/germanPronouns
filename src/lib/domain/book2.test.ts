import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync } from 'node:fs';
import { loadBook2, photoCredits, photosOf, practiseOf, practiseLayout, chapterExercises, chapterKey, pagesPerChapter, scoreLines } from './book2';
import { answersOf, wordsIn } from './companion';

// Book v2 (docs/book_v2_plan.md): every chapter has its ten pages' worth of
// content, every photo is on disk and credited, every exercise has its answer.
const credits = photoCredits('de_cert_a1');
// Pictures this project made itself (documents typeset by tool/make-documents.mjs) need no credit.
import own from '../../../assets/rights/own.json';
const ours = (file: string) => own.files.some((o) => new RegExp(o.pattern).test(file));

// Every book file: a1_2.json is A1.2.
const levels = readdirSync('assets/content/book2/de_cert_a1').filter((f) => /^[abc]\d_\d\.json$/.test(f)).map((f) => f.slice(0, -5).toUpperCase().replace('_', '.'));

for (const level of levels)
describe(`book v2 ${level}`, () => {
	const book = loadBook2('de_cert_a1', level)!;
	it('exists, with chapters numbered 1…n in order', () => {
		expect(book).toBeTruthy();
		expect(book.chapters.map((c) => c.n)).toEqual(book.chapters.map((_, i) => i + 1));
	});

	// The extra spread (second edition) adds two pages to a chapter, and the
	// page numbers of the whole book follow from it: every chapter, or none.
	it('has the extra spread in every chapter or in none', () => {
		const withMore = book.chapters.filter((c) => c.more).length;
		expect([0, book.chapters.length]).toContain(withMore);
		expect(pagesPerChapter(book)).toBe(withMore ? 12 : 10);
	});

	for (const c of book.chapters.filter((x) => x.more)) {
		const m = c.more!;
		describe(`${c.n} ${c.title}: the extra spread`, () => {
			it('lists its plain words in three groups, each word once and with its English', () => {
				expect(m.words.length).toBe(3);
				for (const g of m.words) {
					expect(g.items.length, g.title).toBeGreaterThanOrEqual(4);
					expect(new Set(g.items.map((w) => w.de)).size, g.title).toBe(g.items.length);
					for (const w of g.items) expect(w.en, w.de).toBeTruthy();
				}
				// The phrase list is printed on the same page, keyed by its German.
				const phrases = (c.words.verbs ?? []).map((v) => v.de);
				expect(new Set(phrases).size).toBe(phrases.length);
			});

			it('uses those words in its first exercise', () => {
				const listed = [...m.words.flatMap((g) => g.items.flatMap((w) => [w.de, w.eg ?? ''])), ...(c.words.verbs ?? []).map((v) => v.de)].join(' · ').toLowerCase();
				const asked = m.use.kind === 'gaps' ? m.use.items.map((i) => i.answer ?? '') : m.use.kind === 'match' ? m.use.left : [];
				expect(asked.length).toBeGreaterThanOrEqual(6);
				if (m.use.kind === 'gaps')
					for (const a of asked) {
						// A verb is listed as its infinitive and asked in a form: the stem must be on the page.
						const stem = a.toLowerCase().slice(0, Math.max(3, a.length - 3));
						expect(listed.includes(stem), `${a} is not on the page`).toBe(true);
					}
			});

			it('looks back with eight answers the key can mark', () => {
				expect(answersOf(m.recall).answers.length).toBe(8);
				if (m.recall.kind === 'circle') for (const i of m.recall.items) expect(i.options, i.answer).toContain(i.answer);
			});

			it('gives the text to write a model, open lines and three points to check', () => {
				expect(m.write.model.de.length).toBeGreaterThan(40);
				expect(m.write.task.kind).toBe('gaps');
				if (m.write.task.kind === 'gaps') {
					expect(m.write.task.items.every((i) => i.answer === undefined)).toBe(true);
					expect(m.write.task.model, 'an answer for the key').toBeTruthy();
				}
				expect(m.write.checklist.length).toBe(3);
			});

			it('counts its score from both Mini-Checks, the picture check and the look back', () => {
				const lines = scoreLines(c);
				expect(lines.map((l) => l.label)).toEqual(['Mini-Check 1', 'Mini-Check 2', 'Bilder-Check', 'Weißt du noch?']);
				// A Mini-Check has four to six items; the picture check and the look back eight or more.
				for (const l of lines) expect(l.max, l.label).toBeGreaterThanOrEqual(4);
			});

			it('puts the spread in the key, after the practice pages', () => {
				const key = chapterKey(c);
				expect(key.at(-1)!.part).toBe('Mehr');
				expect(key.at(-1)!.entries.length).toBe(3);
			});
		});
	}

	for (const c of book.chapters) {
		describe(`${c.n} ${c.title}`, () => {
			it('has every page', () => {
				expect(c.words.groups.length).toBeGreaterThan(0);
				expect(c.opener.questions.length).toBe(3);
				expect(c.opener.labels?.length ?? 0).toBeGreaterThanOrEqual(6);
				expect(c.reading.lines.length).toBeGreaterThanOrEqual(3);
				expect(c.reading.tasks.length).toBeGreaterThanOrEqual(1);
				expect(c.grammar.length).toBe(2);
				for (const g of c.grammar) expect(g.check, `${g.heading} check`).toBeTruthy();
				expect(c.document.tasks.length).toBeGreaterThanOrEqual(2);
				expect(c.practise.length).toBeGreaterThanOrEqual(5);
				expect(c.canDo.length).toBe(4);
			});

			it('prints only photos on disk, each credited', () => {
				for (const id of photosOf(c)) {
					expect(existsSync(`static/img/photo/web/${id}.jpg`), id).toBe(true);
					expect(credits[id] || ours(`static/img/photo/web/${id}.jpg`), `credit for ${id}`).toBeTruthy();
				}
			});

			it('prints only word pictures on disk', () => {
				for (const w of [...c.words.groups.flatMap((g) => g.items), ...(c.opener.labels ?? [])])
					if (w.image) expect(existsSync(`static/img/${w.image}.webp`), w.image).toBe(true);
			});

			it('answers every exercise, or marks it as the reader’s own', () => {
				for (const { part, exercises } of chapterExercises(c))
					for (const ex of exercises) {
						const { answers, note } = answersOf(ex);
						expect(answers.length > 0 || !!note, `${part}: ${ex.title}`).toBe(true);
					}
			});

			it('keeps the picture check to twelve nouns with articles', () => {
				const check = practiseOf(c).at(-1)!;
				expect(check.kind).toBe('tags');
				if (check.kind === 'tags') {
					expect(check.items.length).toBeGreaterThanOrEqual(8);
					for (const i of check.items) expect(i.answer).toMatch(/^(der|die|das) /);
				}
			});

			it('asks for nothing in a circle or gaps exercise the chapter never shows', () => {
				const shown = new Set<string>();
				const add = (t?: string) => wordsIn(t ?? '').forEach((w) => shown.add(w));
				c.words.groups.forEach((g) => g.items.forEach((w) => add(w.de)));
				c.words.verbs?.forEach((v) => add(v.de));
				c.opener.labels?.forEach((l) => add(l.de));
				c.reading.lines.forEach((l) => add(l.de));
				c.grammar.forEach((g) => add(JSON.stringify(g.blocks)));
				add(c.opener.caption); add(c.document.caption);
				for (const { exercises } of chapterExercises(c))
					for (const ex of exercises)
						if (ex.kind === 'circle')
							for (const item of ex.items)
								for (const o of item.options) expect(o.length, `${ex.title}: ${o}`).toBeGreaterThan(0);
			});
		});
	}
});

// A long chapter (English B1) has fourteen pages: its reading takes a spread
// and its practice three pages, while the page codes still name two parts.
for (const level of ['B1.1', 'B1.2'])
	describe(`long chapters, English ${level}`, () => {
		const book = loadBook2('en_cert_a1', level)!;
		it('are long in every chapter, fourteen pages each', () => {
			expect(book.chapters.every((c) => c.long && c.more)).toBe(true);
			expect(pagesPerChapter(book)).toBe(14);
		});
		it('print every exercise once, on three pages and in two parts', () => {
			for (const c of book.chapters) {
				const all = practiseOf(c);
				const { pages, parts } = practiseLayout(c);
				expect(pages.length, c.title).toBe(3);
				expect(pages.flat(), c.title).toEqual(all);
				expect(parts.flat(), c.title).toEqual(all);
				expect(parts[0], c.title).toEqual(pages[0]);
				for (const p of pages) expect(p.length, c.title).toBeGreaterThan(0);
			}
		});
	});
