import { describe, expect, it } from 'vitest';
import course from '$content/courses/de_cert_a1.json';
import type { FillBlankQuiz } from '$lib/content/types';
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
