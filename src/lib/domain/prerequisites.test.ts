import { describe, expect, it } from 'vitest';
import de from '$content/courses/de_cert_a1.json';
import en from '$content/courses/en_cert_a1.json';
import type { QuizSummary as Quiz, QuizType } from '$lib/content/types';
import deList from '$content/prerequisites/de_cert_a1.json';
import enList from '$content/prerequisites/en_cert_a1.json';
import { credits, dealChance, peekChance, prerequisites, readiness, starterPath } from './prerequisites';
import { buildDeck } from './deck';
import type { QuizFacts } from './recommend';

function quiz(id: string, type: QuizType, level: string, covers: string[] = []): Quiz {
	return { id, type, level, covers, title: id, storageKeyPrefix: `${id}_` };
}

const COURSE: Quiz[] = [
	quiz('zahlen', 'fillBlank', 'A1.1', ['numbers']),
	quiz('pronomen', 'fillBlank', 'A1.1', ['pronouns']),
	quiz('artikel', 'fillBlank', 'A1.1', ['articles']),
	quiz('plural', 'fillBlank', 'A1.1', ['plural', 'articles']),
	quiz('markt', 'reading', 'A1.1', ['numbers', 'plural', 'articles']),
	quiz('hunt', 'suchbild', 'A1.1', ['articles']),
	quiz('zahlen2', 'fillBlank', 'A1.1', ['numbers']),
	quiz('preise', 'listening', 'A1.2', ['numbers'])
];
const done: QuizFacts = { done: true, tier: 'gold', answered: 10, mistakeRate: 0 };

describe('prerequisites', () => {
	const req = prerequisites(COURSE);

	it('are the earlier drills of the same sub-level sharing a topic', () => {
		expect(req.get('markt')).toEqual(['zahlen', 'artikel', 'plural']);
		expect(req.get('plural')).toEqual(['artikel']);
		expect(req.get('zahlen2')).toEqual(['zahlen']);
	});

	it('never come from a picture hunt, a later drill or another sub-level', () => {
		expect(req.get('zahlen')).toEqual([]);
		expect(req.get('preise')).toEqual([]);
		expect([...req.values()].flat()).not.toContain('hunt');
	});
});

describe('readiness', () => {
	const markt = COURSE[4];
	const started: QuizFacts = { ...done, done: false, tier: null, answered: 4 };

	it('is the share of prerequisites finished', () => {
		expect(readiness(markt, COURSE, {})).toBe(0);
		expect(readiness(markt, COURSE, { zahlen: done })).toBeCloseTo(1 / 3);
		expect(readiness(markt, COURSE, { zahlen: done, artikel: done, plural: done })).toBe(1);
	});

	it('counts a started prerequisite for half', () => {
		expect(readiness(markt, COURSE, { zahlen: started })).toBeCloseTo(0.5 / 3);
	});

	it('credits what a finished drill builds on', () => {
		// plural builds on artikel: finishing it covers both.
		expect(credits(COURSE, { plural: done }).get('artikel')).toBe(1);
		expect(readiness(markt, COURSE, { plural: done })).toBeCloseTo(2 / 3);
		// A started drill proves nothing about the ones below it.
		expect(credits(COURSE, { plural: started }).get('artikel')).toBeUndefined();
	});

	it('is full for an exercise already started', () => {
		expect(readiness(markt, COURSE, { markt: started })).toBe(1);
	});

	it('gives the chance a floor and scales it with readiness', () => {
		expect(dealChance(0)).toBeCloseTo(0.1);
		expect(dealChance(0.5)).toBeCloseTo(0.55);
		expect(dealChance(1)).toBe(1);
	});
});

describe('looking ahead', () => {
	it('grows with the drills finished at the level, slowly at first', () => {
		const drills = Array.from({ length: 8 }, (_, i) => quiz(`d${i}`, 'fillBlank', 'A1.1'));
		const facts = (n: number) => Object.fromEntries(drills.slice(0, n).map((q) => [q.id, done]));
		expect(peekChance(drills, facts(0), 'A1.1')).toBe(0);
		expect(peekChance(drills, facts(2), 'A1.1')).toBeCloseTo(1 / 9);
		expect(peekChance(drills, facts(6), 'A1.1')).toBe(1);
		expect(peekChance(drills, facts(8), 'A1.1')).toBe(1);
	});
});

describe('the deck with prerequisites', () => {
	// A first sub-level wide enough to fill a hand without the gated cards:
	// 20 open drills, then a reading that needs three of them, and a level above.
	const wide: Quiz[] = [
		...Array.from({ length: 20 }, (_, i) => quiz(`d${i}`, 'fillBlank', 'A1.1', [`t${i}`])),
		quiz('text', 'reading', 'A1.1', ['t5', 't6', 't7']),
		...Array.from({ length: 10 }, (_, i) => quiz(`up${i}`, 'fillBlank', 'A1.2', [`u${i}`]))
	];
	const factsFor = (...ids: string[]) => Object.fromEntries(ids.map((id) => [id, done]));
	const rate = (facts: Record<string, QuizFacts>, id: string, deals = 800) => {
		let seen = 0;
		for (let i = 0; i < deals; i++) if (buildDeck(wide, facts).some((c) => c.quiz.id === id)) seen++;
		return seen / deals;
	};

	it('opens a new course with its first drills, one at a time, in order', () => {
		const first = buildDeck(COURSE, {}, { random: () => 0.5 });
		expect(first[0].quiz.id).toBe('zahlen');
		expect(first[0].reason).toMatch(/Step 1 of 4/);
		const second = buildDeck(COURSE, { zahlen: done }, { random: () => 0.5 });
		expect(second[0].quiz.id).toBe('pronomen');
		expect(second[0].reason).toMatch(/Step 2 of 4/);
		expect(second.filter((c) => /Step/.test(c.reason))).toHaveLength(1);
	});

	it('drops the opening line above the first sub-level', () => {
		const deck = buildDeck(COURSE, {}, { level: 'A1.2', random: () => 0.5 });
		expect(deck.every((c) => !/Step/.test(c.reason))).toBe(true);
	});

	it('deals an exercise with nothing done only now and then', () => {
		// 10% a deal, less the deals where twelve others are drawn before it.
		const r = rate({}, 'text');
		expect(r).toBeGreaterThan(0.01);
		expect(r).toBeLessThan(0.15);
	});

	it('deals it more often as its prerequisites get done, and always in the end', () => {
		const none = rate({}, 'text');
		const two = rate(factsFor('d5', 'd6'), 'text');
		expect(two).toBeGreaterThan(none * 2);
		// All three done: as likely as any other card, so well above the floor.
		expect(rate(factsFor('d5', 'd6', 'd7'), 'text')).toBeGreaterThan(two);
	});

	it('shows a beginner nothing from the level above on day one', () => {
		for (let i = 0; i < 30; i++) {
			expect(buildDeck(wide, {}).filter((c) => c.quiz.level === 'A1.2')).toEqual([]);
		}
		// Most of the level done: the level above is back in the mix.
		const most = factsFor(...Array.from({ length: 16 }, (_, i) => `d${i}`));
		let above = 0;
		for (let i = 0; i < 30; i++) above += buildDeck(wide, most).filter((c) => c.quiz.level === 'A1.2').length;
		expect(above).toBeGreaterThan(0);
	});

	it('leaves the level above alone for a learner who picked a higher level', () => {
		const ladder = ['A1.1', 'A1.2', 'A2.1'].flatMap((lv) =>
			Array.from({ length: 20 }, (_, i) => quiz(`${lv}-${i}`, 'fillBlank', lv))
		);
		let above = 0;
		for (let i = 0; i < 20; i++) {
			above += buildDeck(ladder, {}, { level: 'A1.2' }).filter((c) => c.quiz.level === 'A2.1').length;
		}
		expect(above).toBeGreaterThan(0);
	});

	it('never leaves a hand short while there is something to deal', () => {
		// Only gated cards left: they fill the hand rather than leave it empty.
		const gated: Quiz[] = [
			quiz('base', 'fillBlank', 'A1.1', ['x']),
			...Array.from({ length: 14 }, (_, i) => quiz(`g${i}`, 'reading', 'A1.1', ['x']))
		];
		for (let i = 0; i < 30; i++) {
			expect(buildDeck(gated, {}, { skipped: new Set(['base']) })).toHaveLength(12);
		}
	});

	it('keeps an exercise the learner is not ready for off the top of the hand', () => {
		for (let i = 0; i < 200; i++) {
			const deck = buildDeck(wide, factsFor('d0', 'd1', 'd2', 'd3'));
			expect(deck.slice(0, 2).map((c) => c.quiz.id)).not.toContain('text');
		}
	});

	it('does not put two cards of one type side by side while another type is left', () => {
		const mixed: Quiz[] = [
			...Array.from({ length: 8 }, (_, i) => quiz(`d${i}`, 'fillBlank', 'A1.2')),
			...Array.from({ length: 4 }, (_, i) => quiz(`r${i}`, 'reading', 'A1.2')),
			...Array.from({ length: 4 }, (_, i) => quiz(`l${i}`, 'listening', 'A1.2'))
		];
		for (let i = 0; i < 50; i++) {
			const types = buildDeck(mixed, {}, { level: 'A1.2' }).map((c) => c.quiz.type);
			// Once two neighbours match, only that type is left from there on.
			const clash = types.findIndex((type, at) => at > 0 && type === types[at - 1]);
			if (clash >= 0) expect(new Set(types.slice(clash - 1)).size).toBe(1);
		}
	});

	it('does not open on the type the learner had on top last', () => {
		// A level below, so A1.2 is not the course's opening level.
		const mixed: Quiz[] = [
			quiz('below', 'fillBlank', 'A1.1'),
			...Array.from({ length: 8 }, (_, i) => quiz(`d${i}`, 'fillBlank', 'A1.2')),
			...Array.from({ length: 8 }, (_, i) => quiz(`r${i}`, 'reading', 'A1.2'))
		];
		for (let i = 0; i < 30; i++) {
			const deck = buildDeck(mixed, { d0: done }, { level: 'A1.2', recent: new Set(['d0']) });
			expect(deck[0].quiz.type).toBe('reading');
		}
	});

	it('keeps recently seen cards back while there is something else', () => {
		const many = Array.from({ length: 30 }, (_, i) => quiz(`q${i}`, 'fillBlank', 'A1.2'));
		const recent = new Set(many.slice(20, 30).map((q) => q.id));
		for (let i = 0; i < 20; i++) {
			const ids = buildDeck(many, {}, { level: 'A1.2', recent }).map((c) => c.quiz.id);
			expect(ids.filter((id) => recent.has(id))).toEqual([]);
		}
		// With nothing else left, they come back rather than leave the deck empty.
		const few = many.slice(20, 30);
		expect(buildDeck(few, {}, { level: 'A1.2', recent }).length).toBeGreaterThan(0);
	});
});

describe('course content', () => {
	const courses = { de: (de as { quizzes: Quiz[] }).quizzes, en: (en as { quizzes: Quiz[] }).quizzes };

	it('opens German with numbers and pronouns, English with greetings and the alphabet', () => {
		expect(starterPath(courses.de).map((q) => q.id)).toEqual([
			'quest_a1_1_zahlen',
			'quest_a1_1_pronomen',
			'quest_a1_1_artikel',
			'quest_a1_1_plural'
		]);
		expect(starterPath(courses.en).map((q) => q.id)).toEqual([
			'en_a1_1_hello',
			'en_a1_1_alphabet',
			'en_a1_1_numbers',
			'en_a1_1_pronouns'
		]);
	});

	it('lists every exercise, each needing only earlier exercises of its own course', () => {
		for (const [name, quizzes] of Object.entries(courses)) {
			const live = quizzes.filter((q) => q.status !== 'placeholder');
			const list = name === 'de' ? deList : enList;
			const position = new Map(live.map((q, i) => [q.id, i]));
			expect(Object.keys(list), `${name}: run npm run prereqs`).toEqual(live.map((q) => q.id));
			for (const [id, needs] of Object.entries(list as Record<string, string[]>)) {
				for (const need of needs) {
					expect(position.has(need), `${id} needs unknown ${need}`).toBe(true);
					expect(position.get(need)!, `${id} needs the later ${need}`).toBeLessThan(position.get(id)!);
				}
			}
		}
	});

	it('leaves every sub-level enough to deal on day one', () => {
		for (const [name, quizzes] of Object.entries(courses)) {
			const req = prerequisites(quizzes);
			for (const level of new Set(quizzes.map((q) => q.level))) {
				const open = quizzes.filter((q) => q.level === level && (req.get(q.id) ?? []).length === 0);
				expect(open.length, `${name} ${level}`).toBeGreaterThanOrEqual(6);
			}
		}
	});
});
