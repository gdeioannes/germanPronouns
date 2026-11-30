import { describe, expect, it } from 'vitest';
import { pickQuestions, validPick } from './passagePick';

describe('pickQuestions', () => {
	it('asks every question of a short text', () => {
		expect(pickQuestions(6, null)).toEqual([0, 1, 2, 3, 4, 5]);
		expect(pickQuestions(8, [0, 1])).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
	});
	it('asks the authored first eight on a first attempt', () => {
		expect(pickQuestions(16, null)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
	});
	it('asks the unseen ones next, in authored order', () => {
		expect(pickQuestions(16, [0, 1, 2, 3, 4, 5, 6, 7])).toEqual([8, 9, 10, 11, 12, 13, 14, 15]);
	});
	it('tops up with seen ones when too few are new', () => {
		const pick = pickQuestions(12, [0, 1, 2, 3, 4, 5, 6, 7]);
		expect(pick).toHaveLength(8);
		expect(pick).toEqual(expect.arrayContaining([8, 9, 10, 11]));
		expect([...pick].sort((a, b) => a - b)).toEqual(pick);
	});
});

describe('validPick', () => {
	it('accepts a pick that fits, rejects one that does not', () => {
		expect(validPick([0, 2, 4, 6, 8, 10, 12, 14], 16)).toBe(true);
		expect(validPick([0, 1, 2], 16)).toBe(false);
		expect(validPick([0, 1, 2, 3, 4, 5, 6, 20], 16)).toBe(false);
		expect(validPick([0, 1, 2, 3, 4, 5], 6)).toBe(true);
	});
});
