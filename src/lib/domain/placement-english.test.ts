// The English placement test (/es/ingles/nivel): its word bank and the
// placement bank the English course gives.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { loadCourse } from '$lib/content';
import { ENGLISH_COURSE } from '$lib/domain/learning';
import bankJson from '$content/wordcheck/en.json';
import { bankLevels, buildScreen, checkResult, nextLevel, FAKES_PER_SCREEN, REAL_PER_SCREEN, type CheckScreen, type WordCheckBank } from './wordCheck';
import { buildPlacementBank, grammarLevel, nextGrammarLevel, GRAMMAR_ITEMS, type GrammarAnswer } from './placement';

const LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2'];
const words = bankJson as unknown as WordCheckBank;
/** Every word the English course uses, lower case. */
const courseWords = new Set(readFileSync('assets/content/courses/en_cert_a1.json', 'utf8').toLowerCase().match(/[a-z]+/g));

describe('the English word bank', () => {
	it('has the course levels, enough single words each with a Spanish meaning, none repeated', () => {
		expect(bankLevels(words)).toEqual(LEVELS);
		const seen = new Map<string, string>();
		for (const { level, words: list } of words.levels) {
			expect(list.length, level).toBeGreaterThanOrEqual(40);
			for (const [en, es] of list) {
				expect(es, en).toBeTruthy();
				expect(en, `${level}: ${en}`).toMatch(/^[A-Za-z-]+$/);
				const key = en.toLowerCase();
				expect(seen.get(key), `${en} in ${level} and ${seen.get(key)}`).toBeUndefined();
				seen.set(key, level);
			}
		}
	});

	it('only lists words the course teaches', () => {
		for (const { words: list } of words.levels) for (const [en] of list) expect(courseWords.has(en.toLowerCase()), en).toBe(true);
	});

	it('has enough made-up words, all different and none of them a word the course uses', () => {
		// One tier per band (a for A1–A2, b for B1–B2): each must fill a screen for every level of its band.
		for (const [tier, band] of [['a', 'A'], ['b', 'B']] as const) expect(words.fakes[tier].length, tier).toBeGreaterThanOrEqual(LEVELS.filter((l) => l[0] === band).length * FAKES_PER_SCREEN);
		const fakes = [...words.fakes.a, ...words.fakes.b];
		expect(new Set(fakes).size).toBe(fakes.length);
		for (const f of fakes) expect(courseWords.has(f), f).toBe(false);
	});

	it('runs a check to the end: someone who knows everything lands on the top level', () => {
		const screens: CheckScreen[] = [];
		for (let level = nextLevel(LEVELS, screens); level; level = nextLevel(LEVELS, screens)) {
			const screen = buildScreen(words, level, new Set(screens.flatMap((s) => s.items.map((i) => i.de))));
			expect(screen.items.filter((i) => !i.fake).length).toBe(REAL_PER_SCREEN);
			screen.ticked = screen.items.filter((i) => !i.fake).map((i) => i.de);
			screens.push(screen);
		}
		expect(checkResult(LEVELS, screens).level).toBe('B2.2');
	});
});

describe('the English placement bank', async () => {
	const bank = buildPlacementBank(await loadCourse(ENGLISH_COURSE));

	it('covers every level with grammar, a reading and a listening text', () => {
		expect(bank.levels).toEqual(LEVELS);
		for (const level of LEVELS) {
			expect(bank.grammar[level].length, level).toBeGreaterThanOrEqual(GRAMMAR_ITEMS);
			expect(new Set(bank.grammar[level].map((i) => i.quizId)).size, level).toBeGreaterThan(3);
			expect(bank.reading[level]?.questions.length, `reading ${level}`).toBe(3);
			expect(bank.listening[level]?.questions.length, `listening ${level}`).toBe(3);
		}
	});

	it('places on eight levels: all right ends at the top, all wrong at the start', () => {
		const run = (right: boolean) => {
			const answers: GrammarAnswer[] = [];
			for (let n = 0; n < GRAMMAR_ITEMS; n++) answers.push({ level: nextGrammarLevel(LEVELS, 'A1.2', answers), right });
			return grammarLevel(LEVELS, answers);
		};
		expect(run(true)).toBe('B2.2');
		expect(run(false)).toBe('A1.1');
	});
});
