import { describe, expect, it } from 'vitest';
import { buildDeck, continueCard, courseLevels, deckLevel } from './deck';
import type { QuizFacts } from './recommend';
import type { QuizSummary as Quiz, QuizType } from '$lib/content/types';

function quiz(id: string, type: QuizType, level: string, covers: string[] = []): Quiz {
	return { id, type, level, covers, title: `${level} · ${id}`, storageKeyPrefix: `${id}_` };
}

const COURSE: Quiz[] = [
	quiz('zahlen', 'fillBlank', 'A1.1', ['numbers']),
	quiz('artikel', 'fillBlank', 'A1.1', ['articles']),
	quiz('plural', 'fillBlank', 'A1.1', ['plural', 'articles']),
	quiz('hoeren', 'listening', 'A1.1', ['numbers']),
	quiz('akk', 'fillBlank', 'A1.2', ['accusative', 'articles']),
	quiz('uhrzeit', 'listening', 'A1.2', ['time']),
	quiz('reise', 'reading', 'A2.1', ['travel']),
	quiz('meinung', 'fillBlank', 'B1.1', ['subjunctive']),
	quiz('far', 'fillBlank', 'B2.1', ['passive'])
];

const NOW = 1_800_000_000_000;
const DAY = 24 * 60 * 60 * 1000;
const done = (mistakeRate = 0, extra: Partial<QuizFacts> = {}): QuizFacts => ({
	done: true,
	tier: 'gold',
	answered: 20,
	mistakeRate,
	lastPlayedAt: NOW,
	...extra
});
const fixed = () => 0.5;
/** A deterministic pseudo-random sequence, so lottery-based tests are stable. */
function seeded(seed: number): () => number {
	let s = seed;
	return () => {
		s = (s * 1664525 + 1013904223) % 4294967296;
		return s / 4294967296;
	};
}
const opts = (extra: Partial<Parameters<typeof buildDeck>[2]> = {}) => ({ random: fixed, now: NOW, ...extra });

describe('courseLevels / deckLevel', () => {
	it('lists sub-levels in ladder order', () => {
		expect(courseLevels(COURSE)).toEqual(['A1.1', 'A1.2', 'A2.1', 'B1.1', 'B2.1']);
	});

	it('centres on A1.1 for a newcomer with no pick', () => {
		expect(deckLevel(COURSE, {}, null)).toBe('A1.1');
	});

	it('takes the picked level outright, and the furthest finished one only without a pick', () => {
		expect(deckLevel(COURSE, {}, 'A2.1')).toBe('A2.1');
		// A learner who finished A2.1 and then picks A1.1 gets A1.1: a pick is a pick.
		expect(deckLevel(COURSE, { reise: done() }, 'A1.1')).toBe('A1.1');
		expect(deckLevel(COURSE, { reise: done() }, null)).toBe('A2.1');
	});

	it('does not jump to a level the learner only peeked at', () => {
		const facts = { zahlen: done(), artikel: done(), plural: done(), hoeren: done(), far: done() };
		expect(deckLevel(COURSE, facts, null)).toBe('A1.2');
		const deck = buildDeck(COURSE, facts, opts({ random: seeded(3) }));
		expect(deck.map((c) => c.quiz.level)).not.toContain('B2.1');
	});
});

describe('buildDeck', () => {
	it('deals a newcomer the first opening drill, then the first sub-level and the one above', () => {
		const deck = buildDeck(COURSE, {}, opts());
		expect(deck[0].quiz.id).toBe('zahlen');
		expect(deck.slice(1).every((c) => c.kind === 'fresh')).toBe(true);
		expect(deck.map((c) => c.quiz.level)).not.toContain('A2.1');
		expect(deck.map((c) => c.quiz.level)).not.toContain('B2.1');
		// The listening leans on the numbers drill, so it only fills the back of
		// a hand that would otherwise be short.
		const ids = deck.map((c) => c.quiz.id);
		expect(ids.indexOf('hoeren')).toBeGreaterThan(ids.indexOf('artikel'));
	});

	it('follows the level the learner picked', () => {
		const deck = buildDeck(COURSE, {}, opts({ level: 'A2.1' }));
		const levels = new Set(deck.map((c) => c.quiz.level));
		expect(levels.has('A2.1')).toBe(true);
		expect(levels.has('A1.2')).toBe(true); // one step back
		expect(levels.has('B1.1')).toBe(true); // one step up
		expect(levels.has('B2.1')).toBe(false); // two steps up, out of reach
		expect(levels.has('A1.1')).toBe(false);
	});

	it('mixes practise and next-step cards in with fresh ones, without repeats', () => {
		const deck = buildDeck(COURSE, { artikel: done(0.4), zahlen: done() }, opts());
		const ids = deck.map((c) => c.quiz.id);
		expect(new Set(ids).size).toBe(ids.length);
		expect(deck.some((c) => c.kind === 'practise' && c.quiz.id === 'artikel')).toBe(true);
		expect(deck.some((c) => c.kind === 'next')).toBe(true);
		expect(deck.some((c) => c.kind === 'fresh')).toBe(true);
	});

	it('never deals a skipped or excluded card', () => {
		const deck = buildDeck(
			COURSE,
			{},
			opts({ skipped: new Set(['zahlen']), exclude: new Set(['artikel']) })
		);
		const ids = deck.map((c) => c.quiz.id);
		expect(ids).not.toContain('zahlen');
		expect(ids).not.toContain('artikel');
	});

	it('respects the size cap', () => {
		expect(buildDeck(COURSE, {}, opts({ size: 2 }))).toHaveLength(2);
	});

	it('is empty once everything in reach is skipped', () => {
		const all = new Set(COURSE.map((q) => q.id));
		expect(buildDeck(COURSE, {}, opts({ skipped: all }))).toEqual([]);
	});

	it('deals about a quarter repair cards when there is enough to repair', () => {
		// 16 finished, weak or overdue A1 exercises plus plenty of fresh ones.
		const big: Quiz[] = [];
		const facts: Record<string, QuizFacts> = {};
		for (let i = 0; i < 16; i++) {
			big.push(quiz(`weak${i}`, 'fillBlank', 'A1.1', ['x']));
			facts[`weak${i}`] = done(0.5, { lastPlayedAt: NOW - 2 * DAY });
		}
		// Each on a topic of its own, so none is another's prerequisite.
		for (let i = 0; i < 20; i++) big.push(quiz(`new${i}`, 'fillBlank', 'A1.1', [`y${i}`]));
		for (let i = 0; i < 20; i++) big.push(quiz(`up${i}`, 'listening', 'A1.2', ['z']));
		const deck = buildDeck(big, facts, { random: seeded(7), now: NOW, size: 12 });
		const repair = deck.filter((c) => c.kind === 'practise' || c.kind === 'review').length;
		expect(repair).toBe(3);
		expect(deck.filter((c) => c.kind === 'fresh').length).toBeGreaterThanOrEqual(6);
		// Repair cards are spread through the deck, not stacked at the front.
		const positions = deck.flatMap((c, i) => (c.kind === 'fresh' ? [] : [i]));
		expect(Math.max(...positions) - Math.min(...positions)).toBeGreaterThanOrEqual(6);
	});

	it('brings back a gold exercise only once its review interval has passed', () => {
		const fresh = buildDeck(COURSE, { zahlen: done(0, { lastPlayedAt: NOW - 3 * DAY }) }, opts());
		expect(fresh.find((c) => c.quiz.id === 'zahlen')?.kind).toBeUndefined();
		const due = buildDeck(COURSE, { zahlen: done(0, { lastPlayedAt: NOW - 20 * DAY }) }, opts());
		expect(due.find((c) => c.quiz.id === 'zahlen')?.kind).toBe('review');
	});

	it('does not deal the same fresh order every time', () => {
		const many = Array.from({ length: 30 }, (_, i) => quiz(`q${i}`, 'fillBlank', 'A1.1'));
		const a = buildDeck(many, {}, { random: seeded(1), now: NOW }).map((c) => c.quiz.id);
		const b = buildDeck(many, {}, { random: seeded(2), now: NOW }).map((c) => c.quiz.id);
		expect(a).not.toEqual(b);
	});

	it("leans on the learner's own level, with a taste of the one above", () => {
		const many: Quiz[] = [];
		for (const lv of ['A1.1', 'A1.2', 'A2.1']) {
			for (let i = 0; i < 30; i++) many.push(quiz(`${lv}-${i}`, 'fillBlank', lv));
		}
		const tally = { 'A1.1': 0, 'A1.2': 0, 'A2.1': 0 };
		for (let seed = 0; seed < 40; seed++) {
			for (const c of buildDeck(many, {}, { level: 'A1.2', random: seeded(seed), now: NOW })) {
				tally[c.quiz.level as keyof typeof tally]++;
			}
		}
		expect(tally['A1.2']).toBeGreaterThan(tally['A2.1']);
		expect(tally['A2.1']).toBeGreaterThan(tally['A1.1']);
	});

	describe('paces', () => {
		const ladder: Quiz[] = [];
		const levels = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1'];
		for (const lv of levels) {
			for (let i = 0; i < 30; i++) ladder.push(quiz(`${lv}-${i}`, 'fillBlank', lv));
		}
		const tallyFor = (pace: 'steady' | 'fast' | 'adventurous' | 'review') => {
			const tally: Record<string, number> = Object.fromEntries(levels.map((lv) => [lv, 0]));
			for (let seed = 0; seed < 40; seed++) {
				for (const c of buildDeck(ladder, {}, { level: 'A2.1', pace, random: seeded(seed), now: NOW })) {
					tally[c.quiz.level!]++;
				}
			}
			return tally;
		};

		it('fast learner leans ahead and never looks back', () => {
			const tally = tallyFor('fast');
			expect(tally['A2.2']).toBeGreaterThan(tallyFor('steady')['A2.2']);
			expect(tally['B1.1']).toBeGreaterThan(0);
			expect(tally['A1.2']).toBe(0);
		});

		it('adventurous reaches two levels either way', () => {
			const tally = tallyFor('adventurous');
			expect(tally['A1.1']).toBeGreaterThan(0);
			expect(tally['B1.1']).toBeGreaterThan(0);
		});

		it('polish up deals mostly repair cards when there is enough to repair', () => {
			const big: Quiz[] = [];
			const facts: Record<string, QuizFacts> = {};
			for (let i = 0; i < 16; i++) {
				big.push(quiz(`weak${i}`, 'fillBlank', 'A1.1', ['x']));
				facts[`weak${i}`] = done(0.5, { lastPlayedAt: NOW - 2 * DAY });
			}
			for (let i = 0; i < 20; i++) big.push(quiz(`new${i}`, 'fillBlank', 'A1.1', ['y']));
			const deck = buildDeck(big, facts, { pace: 'review', random: seeded(3), now: NOW, size: 12 });
			const repair = deck.filter((c) => c.kind === 'practise' || c.kind === 'review').length;
			expect(repair).toBeGreaterThanOrEqual(7);
		});
	});
});

describe('continueCard', () => {
	it('deals the exercise left part-way, until it is finished', () => {
		expect(continueCard(COURSE, {}, 'akk')).toMatchObject({ kind: 'continue', quiz: { id: 'akk' } });
		expect(continueCard(COURSE, { akk: done() }, 'akk')).toBeNull();
	});

	it('is null when nothing was opened, or the id is unknown', () => {
		expect(continueCard(COURSE, {}, null)).toBeNull();
		expect(continueCard(COURSE, {}, 'gone')).toBeNull();
	});
});

describe('picked level window', () => {
	// Everything at A1.1 is finished, so every "learn next" / "mix" candidate
	// shares a topic only with A1.1 work. Picking B1.1 must still keep those
	// explore picks out of the deck; only a genuinely weak A1.1 card may stay.
	const course: Quiz[] = [
		quiz('a-done', 'fillBlank', 'A1.1', ['articles']),
		quiz('a-weak', 'fillBlank', 'A1.1', ['articles']),
		quiz('a-bronze', 'fillBlank', 'A1.1', ['articles']),
		quiz('a-next', 'fillBlank', 'A1.1', ['articles', 'plural']),
		quiz('a-mix', 'listening', 'A1.1', ['articles']),
		...['A2.2', 'B1.1', 'B1.2'].flatMap((lv) =>
			Array.from({ length: 6 }, (_, i) => quiz(`${lv}-${i}`, 'fillBlank', lv, ['other']))
		)
	];
	const facts: Record<string, QuizFacts> = {
		'a-done': done(0, { lastPlayedAt: NOW }),
		'a-weak': done(0.4, { lastPlayedAt: NOW }),
		'a-bronze': done(0, { tier: 'bronze', lastPlayedAt: NOW })
	};

	it('keeps explore and medal-nudge cards inside the window, weak spots may stay', () => {
		for (let seed = 0; seed < 20; seed++) {
			const deck = buildDeck(course, facts, { level: 'B1.1', random: seeded(seed), now: NOW });
			const ids = deck.map((c) => c.quiz.id);
			expect(ids).not.toContain('a-next');
			expect(ids).not.toContain('a-mix');
			expect(ids).not.toContain('a-bronze');
			expect(deck.filter((c) => c.quiz.level === 'A1.1').every((c) => c.quiz.id === 'a-weak')).toBe(true);
		}
	});
});
