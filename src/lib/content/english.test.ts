// The English course (for Spanish speakers) keeps the promises the pages make.
// (tool/english/build.mjs checks the same at authoring time; this runs in CI.)
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import course from '../../../assets/content/courses/en_cert_a1.json';
import syllabus from '../../../assets/content/syllabus/en_cert_a1.json';
import { ENGLISH_LEVELS, ENGLISH_TRY } from './englishHome';
import { buildableFromTiles, tileBank } from '$lib/domain/tiles';
import { warmupPairs } from '$lib/domain/pairWarmup';
import { BOARD_SIZE, matchBoard } from '$lib/domain/flashcards';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const quizzes = course.quizzes as any[];
const ids = new Set(quizzes.map((q) => q.id));
const ARTICLES = ['a', 'an', 'some'];

describe('the English course', () => {
	it('has six levels of at least 25 exercises, and no repeated id', () => {
		expect(ids.size).toBe(quizzes.length);
		for (const l of ENGLISH_LEVELS) {
			const of = quizzes.filter((q) => q.level === l.level);
			expect(of.length, l.level).toBeGreaterThanOrEqual(25);
			for (const type of ['fillBlank', 'reading', 'listening', 'dictation', 'speakRepeat', 'speaking', 'writing', 'suchbild', 'vocabulary'])
				expect(of.some((q) => q.type === type), `${l.level} ${type}`).toBe(true);
		}
	});

	it('names no exam brand', () => {
		const text = JSON.stringify([course, syllabus]);
		expect(text.match(/\b(TOEFL|IELTS|TOEIC|Cambridge English|Goethe|telc)\b/gi) ?? []).toEqual([]);
	});

	it('teaches everything its syllabus lists, and covers only what is listed', () => {
		const listed = new Set(syllabus.modules.flatMap((m) => m.structures.map((s) => s.id)));
		const covered = new Set(quizzes.flatMap((q) => q.covers ?? []));
		expect([...covered].filter((c) => !listed.has(c as string))).toEqual([]);
		expect([...listed].filter((c) => !covered.has(c))).toEqual([]);
	});

	it('opens the exercises and shows the photos the front page names', () => {
		expect(ENGLISH_TRY).toHaveLength(3);
		for (const x of ENGLISH_TRY) expect(ids.has(x.id), x.id).toBe(true);
		for (const l of ENGLISH_LEVELS) expect(existsSync(`static/img/deck/${l.photo}.webp`), l.photo).toBe(true);
		for (const q of quizzes) if (q.image) expect(existsSync(`static/img/${q.image}.webp`) || q.type === 'suchbild', `${q.id} ${q.image}`).toBe(true);
	});

	for (const q of quizzes)
		it(q.id, () => {
			expect(q.help.hook).toBeTruthy();
			expect(q.help.intro.length).toBeGreaterThanOrEqual(300);
			expect(q.help.tips.length).toBeGreaterThanOrEqual(2);
			for (const t of q.help.tips) {
				if (t.check) expect(t.check.options).toContain(t.check.answer);
				for (const e of t.examples) for (const f of e.focus ?? []) expect(e.de).toContain(f);
			}
			for (const w of q.help.vocab ?? []) if (w.article) expect(ARTICLES).toContain(w.article);
			if (q.type === 'fillBlank') {
				expect(new Set(q.sentences.map((s: { sentence: string }) => s.sentence)).size).toBeGreaterThanOrEqual(12);
				for (const s of q.sentences) {
					expect(s.sentence).toContain('____');
					expect(s.why.length, s.sentence).toBeLessThanOrEqual(180);
					if (s.tiles) {
						// A word-order item: built from tiles, which lay every answer and never show one ready-made.
						expect((s.sentence.match(/_{4,}/g) ?? []).length, s.sentence).toBe(1);
						expect(s.tiles.length, s.sentence).toBeGreaterThanOrEqual(3);
						expect(s.tiles.length, s.sentence).toBeLessThanOrEqual(8);
						expect(new Set(s.tiles.map((t: string) => t.toLowerCase())).size, s.sentence).toBe(s.tiles.length);
						for (const a of s.acceptedAnswers) expect(buildableFromTiles(a, s.tiles), `${s.sentence}: ${a}`).toBe(true);
						const offered = tileBank(s).map((t) => t.text);
						expect(s.acceptedAnswers.some((a: string) => buildableFromTiles(a, offered, true)), s.sentence).toBe(false);
						continue;
					}
					expect(new Set([s.acceptedAnswers[0], ...s.options]).size, s.sentence).toBe(4);
					for (const a of s.acceptedAnswers) expect(s.options).not.toContain(a);
					expect(s.why.length, s.sentence).toBeLessThanOrEqual(180);
				}
			}
			for (const b of q.inlineBlanks ?? []) {
				expect(b.options).toHaveLength(3);
				expect(b.options).not.toContain(b.answer);
				expect(b.why.length).toBeLessThanOrEqual(160);
			}
			if ((q.type === 'reading' && !q.inlineTemplate) || q.type === 'listening') expect(q.questions.length).toBeGreaterThanOrEqual(3);
			if (q.type === 'listening') {
				const who = q.passage.split('\n').map((l: string) => /^([^:]{2,16}):/.exec(l)?.[1]).filter(Boolean);
				for (const w of new Set(who)) expect(Object.keys(q.speakers ?? {}), q.id).toContain(w);
			}
			if (q.type === 'dictation') expect(q.items.length).toBeGreaterThanOrEqual(10);
			if (q.type === 'speakRepeat') expect(q.phrases.length).toBeGreaterThanOrEqual(10);
			if (q.type === 'vocabulary') {
				expect(q.cards.length).toBeGreaterThanOrEqual(40);
				expect(new Set(q.cards.map((c: { article?: string; de: string }) => `${c.article ?? ''} ${c.de}`)).size).toBe(q.cards.length);
			}
			if (q.type === 'suchbild') expect(q.spots.length).toBeGreaterThanOrEqual(8);
		});

	it('gives every matching game 4–9 pairs, both sides filled', () => {
		const games = quizzes.filter((q) => q.warmup);
		expect(games.length).toBeGreaterThanOrEqual(30);
		for (const q of games) {
			const pairs = warmupPairs(q);
			expect(pairs.length, q.id).toBe(q.warmup.pairs.length);
			expect(pairs.length, q.id).toBeGreaterThanOrEqual(4);
			expect(pairs.length, q.id).toBeLessThanOrEqual(9);
		}
	});

	it('finds a full matching board in every deck', () => {
		const decks = quizzes.filter((q) => q.type === 'vocabulary');
		expect(decks.length).toBe(6);
		for (const d of decks) expect(matchBoard(d.cards).length, d.id).toBe(BOARD_SIZE);
	});
});
