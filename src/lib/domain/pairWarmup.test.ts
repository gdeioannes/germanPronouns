import { describe, expect, it } from 'vitest';
import course from '$content/courses/de_cert_a1.json';
import type { FillBlankQuiz, VocabCard } from '$lib/content/types';
import { BOARD_SIZE, matchBoard } from './flashcards';
import { pairMatches, placeTile, shuffleTiles, warmupPairs } from './pairWarmup';

const quizzes = (course as unknown as { quizzes: FillBlankQuiz[] }).quizzes;

describe('pair warm-up', () => {
	it('builds the pronoun board from the drill', () => {
		const quiz = quizzes.find((q) => q.id === 'quest_a1_1_pronomen')!;
		const pairs = warmupPairs(quiz);
		expect(pairs.map((p) => p.de)).toEqual(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie', 'Sie']);
		expect(pairs[0].en).toBe('I');
	});

	it('names only real subjects in every warm-up', () => {
		for (const quiz of quizzes.filter((q) => q.warmup)) {
			expect(quiz.type, quiz.id).toBe('fillBlank');
			expect(warmupPairs(quiz).length, quiz.id).toBe(quiz.warmup!.pairs.length);
		}
	});

	it('takes pairs written out as they are', () => {
		const quiz = quizzes.find((q) => q.id === 'quest_a1_2_modalverben')!;
		const pairs = warmupPairs(quiz);
		expect(pairs[0]).toEqual({ id: 'p0', en: 'can, be able to', de: 'können' });
		expect(new Set(pairs.map((p) => p.id)).size).toBe(pairs.length);
	});

	it('pairs a country with its German name on a board of names', () => {
		const quiz = quizzes.find((q) => q.id === 'quest_a1_1_laender')!;
		const pairs = warmupPairs(quiz);
		expect(pairs.length).toBe(8);
		expect(pairs.find((p) => p.id === 'Schweiz')).toEqual({ id: 'Schweiz', en: 'Switzerland', de: 'die Schweiz' });
		// No German name repeats, and none is its English: every tile is one answer.
		expect(new Set(pairs.map((p) => p.de)).size).toBe(pairs.length);
		for (const p of pairs) expect(p.de, p.id).not.toBe(p.en);
	});

	it('keeps every board small enough to read on a phone', () => {
		for (const quiz of quizzes.filter((q) => q.warmup)) {
			const pairs = warmupPairs(quiz);
			expect(pairs.length, quiz.id).toBeGreaterThanOrEqual(4);
			expect(pairs.length, quiz.id).toBeLessThanOrEqual(9);
		}
	});

	it('finds a full matching board in every German deck', () => {
		const decks = (quizzes as unknown as { type: string; id: string; cards?: VocabCard[] }[]).filter((q) => q.type === 'vocabulary');
		expect(decks.length).toBe(12);
		for (const d of decks) expect(matchBoard(d.cards!).length, d.id).toBe(BOARD_SIZE);
	});

	it('lets tiles that read the same answer each other', () => {
		const pairs = [
			{ id: 'she', en: 'she', de: 'sie' },
			{ id: 'they', en: 'they', de: 'sie' },
			{ id: 'formal', en: 'you (formal)', de: 'Sie' }
		];
		expect(pairMatches(pairs, 'she', 'they')).toBe(true);
		expect(pairMatches(pairs, 'she', 'formal')).toBe(false);
	});

	it('moves every tile when shuffling', () => {
		const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'];
		for (let n = 0; n < 50; n++) {
			const out = shuffleTiles(ids);
			expect([...out].sort()).toEqual(ids);
			expect(out.some((id, i) => id === ids[i])).toBe(false);
		}
	});

	it('swaps a found tile into its row', () => {
		expect(placeTile(['c', 'a', 'b'], 'a', 0)).toEqual(['a', 'c', 'b']);
		expect(placeTile(['a', 'b'], 'a', 0)).toEqual(['a', 'b']);
	});
});
