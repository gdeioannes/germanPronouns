// The per-question verdict record behind the dots on a quiz card.
import { describe, expect, it } from 'vitest';
import {
	COMEBACK_AFTER_MS,
	dueComebacks,
	mergeQuestionHistory,
	parseQuestionHistory,
	QUESTION_HISTORY_LIMIT,
	questionKey,
	type QuestionHistory,
	withVerdict
} from './questionHistory';
import { mergeProgress } from './sync-merge';
import { quizStatsKeys } from './keys';

describe('questionKey', () => {
	it('is stable, short and tells sentences apart', () => {
		expect(questionKey('Ich sehe ____ Hund.')).toBe(questionKey('Ich sehe ____ Hund.'));
		expect(questionKey('Ich sehe ____ Hund.')).not.toBe(questionKey('Ich sehe ____ Katze.'));
		expect(questionKey('Ich sehe ____ Hund.').length).toBeLessThanOrEqual(7);
	});
});

describe('withVerdict', () => {
	it('appends oldest-first and keeps only the last few', () => {
		let h: QuestionHistory = {};
		for (let i = 0; i < QUESTION_HISTORY_LIMIT + 2; i++) h = withVerdict(h, 'q', i % 2 === 0, i + 1);
		expect(h.q).toHaveLength(QUESTION_HISTORY_LIMIT);
		expect(h.q[0].at).toBe(3);
		expect(h.q.at(-1)).toEqual({ c: false, at: QUESTION_HISTORY_LIMIT + 2 });
	});
});

describe('parseQuestionHistory', () => {
	it('drops garbage and never throws', () => {
		expect(parseQuestionHistory(null)).toEqual({});
		expect(parseQuestionHistory([1])).toEqual({});
		expect(parseQuestionHistory({ q: 'no', r: [{ c: true, at: 5 }, 'x', { c: 'yes' }] })).toEqual({
			r: [{ c: true, at: 5 }]
		});
	});
});

describe('merging two devices', () => {
	it('unions by timestamp, newest kept, and is idempotent', () => {
		const a = { q: [{ c: true, at: 1 }, { c: false, at: 2 }] };
		const b = { q: [{ c: false, at: 2 }, { c: true, at: 3 }], r: [{ c: true, at: 9 }] };
		const merged = mergeQuestionHistory(a, b);
		expect(merged.q.map((v) => v.at)).toEqual([1, 2, 3]);
		expect(merged.r).toEqual(b.r);
		expect(mergeQuestionHistory(merged, b)).toEqual(merged);
	});

	it('is wired into the progress merge by key suffix', () => {
		const key = quizStatsKeys('a1_1_fill_').questionHistory;
		const local = { [key]: JSON.stringify({ q: [{ c: true, at: 1 }] }) };
		const remote = { [key]: JSON.stringify({ q: [{ c: false, at: 2 }] }) };
		const out = mergeProgress(local, remote, false);
		expect(JSON.parse(out[key])).toEqual({ q: [{ c: true, at: 1 }, { c: false, at: 2 }] });
	});
});

describe('dueComebacks', () => {
	const now = 10 * COMEBACK_AFTER_MS;
	const old = now - COMEBACK_AFTER_MS - 1;
	it('brings back a question last missed long enough ago, oldest first', () => {
		const h: QuestionHistory = {
			a: [{ c: false, at: old }],
			b: [{ c: false, at: old - 5 }],
			fresh: [{ c: false, at: now - 1000 }],
			fixed: [{ c: false, at: old }, { c: true, at: old + 1 }],
			right: [{ c: true, at: old }]
		};
		expect(dueComebacks(h, null, now)).toEqual(['b', 'a']);
	});
	it('caps how many open a run', () => {
		const h: QuestionHistory = Object.fromEntries(
			['a', 'b', 'c', 'd', 'e'].map((k, i) => [k, [{ c: false, at: old - i }]])
		);
		expect(dueComebacks(h, null, now)).toHaveLength(3);
	});
});
