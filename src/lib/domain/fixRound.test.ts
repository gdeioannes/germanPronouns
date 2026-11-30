import { describe, expect, it } from 'vitest';
import { fixItems, fixOffer } from './fixRound';

describe('fixOffer', () => {
	it('offers nothing to fix after a perfect run', () => {
		expect(fixOffer(10, 10, 0)).toBe('none');
	});
	it('earns the tick from 6 or 7 of 10', () => {
		expect(fixOffer(7, 10, 3)).toBe('tick');
		expect(fixOffer(6, 10, 4)).toBe('tick');
	});
	it('is practice after a passed run, and at 5 of 10', () => {
		expect(fixOffer(9, 10, 1)).toBe('practice');
		expect(fixOffer(8, 10, 2)).toBe('practice');
		expect(fixOffer(5, 10, 5)).toBe('practice');
	});
	it('sends more than five mistakes back to the rule', () => {
		expect(fixOffer(4, 10, 6)).toBe('learn');
		expect(fixOffer(1, 10, 9)).toBe('learn');
	});
	it('counts half points against the cap', () => {
		expect(fixOffer(7, 10, 6)).toBe('learn');
	});
	it('counts a sentence missed twice once', () => {
		expect(fixOffer(6, 10, 3)).toBe('tick');
	});
});

describe('fixItems', () => {
	const same = (a: string, b: string) => a[0] === b[0];
	it('swaps each miss for a sibling on the same point', () => {
		expect(fixItems(['a1', 'b1'], ['a1', 'a2', 'b1', 'b2', 'c1'], same, [], () => 0)).toEqual(['a2', 'b2']);
	});
	it('falls back to the missed item when there is no sibling', () => {
		expect(fixItems(['c1'], ['a1', 'c1'], same)).toEqual(['c1']);
	});
	it('never uses a sibling twice or one already shown', () => {
		expect(fixItems(['a1', 'a2'], ['a1', 'a2', 'a3'], same, [], () => 0)).toEqual(['a3', 'a2']);
		expect(fixItems(['a1'], ['a1', 'a2'], same, ['a2'])).toEqual(['a1']);
	});
});
