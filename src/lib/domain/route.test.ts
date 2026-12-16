// The board's route: one place per exercise, and where the learner stands on it.
import { describe, expect, it } from 'vitest';
import { courses, loadCourse } from '$lib/content';
import { courseRoute } from '$lib/server/learnerRoute';
import { boardLevel, hereOn, nearbyParts, spreadOverChapters, type RouteLevel } from './route';

const lists = (n: number, page: string, ...quiz: string[]) => ({ id: `c${n}`, n, appQuizzes: { [page]: quiz.map((q) => ({ quiz: q })) } });
const none = () => [];

describe('spreadOverChapters', () => {
	it('prefers the chapter that teaches an exercise to one that repeats it', () => {
		const at = spreadOverChapters(['a'], [lists(1, 'uebungen-1', 'a'), lists(2, 'grammatik-1', 'a')], none);
		expect(at.get('a')).toBe(2);
	});
	it('fills the emptier chapter first', () => {
		const at = spreadOverChapters(['a', 'b'], [lists(1, 'woerter', 'a', 'b'), lists(2, 'woerter', 'a', 'b')], none);
		expect([at.get('a'), at.get('b')]).toEqual([1, 2]);
	});
	it('never puts an exercise before one it builds on', () => {
		const at = spreadOverChapters(['a', 'b'], [lists(1, 'woerter', 'b'), lists(3, 'woerter', 'a')], (id) => (id === 'b' ? ['a'] : []));
		expect(at.get('b')).toBe(3);
	});
	it('keeps an exercise no chapter lists beside the one before it', () => {
		const at = spreadOverChapters(['a', 'x'], [lists(1, 'woerter'), lists(2, 'woerter', 'a')], none);
		expect(at.get('x')).toBe(2);
	});
});

const level: RouteLevel = {
	level: 'A1.1',
	parts: ['ab', 'cd', 'ef', 'gh'].map((stops, i) => ({ id: `p${i}`, n: i + 1, title: '', rules: null, photo: null, stops: [...stops] }))
};
const done = (ids: string) => (id: string) => ids.includes(id);

describe('where the learner is', () => {
	it('is the first exercise not done', () => {
		expect(hereOn(level, { isDone: done('abd') })).toEqual({ id: 'c', resumed: false });
	});
	it('is the exercise left half-way, until it is finished', () => {
		expect(hereOn(level, { isDone: done('a'), lastOpened: 'f' })).toEqual({ id: 'f', resumed: true });
		expect(hereOn(level, { isDone: done('af'), lastOpened: 'f' })).toEqual({ id: 'b', resumed: false });
	});
	it('is nowhere once the level is finished', () => {
		expect(hereOn(level, { isDone: () => true })).toBeNull();
	});
	it('shows the part before and the part after', () => {
		const ids = (here: string | null) => nearbyParts(level.parts, here).map((p) => p.id);
		expect(ids('a')).toEqual(['p0', 'p1', 'p2']);
		expect(ids('c')).toEqual(['p0', 'p1', 'p2']);
		expect(ids('e')).toEqual(['p1', 'p2', 'p3']);
		expect(ids('h')).toEqual(['p2', 'p3']);
		expect(ids(null)).toEqual(['p2', 'p3']);
		expect(nearbyParts(level.parts, 'g', done('a')).map((p) => p.id)).toEqual(['p0', 'p3']);
	});
});

describe('boardLevel', () => {
	const route = { levels: [level, { level: 'A1.2', parts: [] }, { level: 'B1.1', parts: [] }], quizzes: [{ id: 'z', level: 'B1.1' }] } as never;
	const base = { picked: null, lastOpened: null, isDone: () => false, estimate: 'A1.2' };
	it('takes the pick, then the exercise left half-way, then the estimate, then the start', () => {
		expect(boardLevel(route, { ...base, picked: 'A1.1', lastOpened: 'z' })).toBe('A1.1');
		expect(boardLevel(route, { ...base, lastOpened: 'z' })).toBe('B1.1');
		expect(boardLevel(route, { ...base, lastOpened: 'z', isDone: () => true })).toBe('A1.2');
		expect(boardLevel(route, { ...base, picked: 'auto', estimate: null })).toBe('A1.1');
	});
});

describe('the real courses', () => {
	for (const { id } of courses) {
		it(`${id}: every exercise has exactly one stop, in short parts`, async () => {
			const route = await courseRoute(id);
			const live = (await loadCourse(id)).quizzes.filter((q) => q.status !== 'placeholder' && q.level);
			expect(route.levels.flatMap((l) => l.parts.flatMap((p) => p.stops)).sort()).toEqual(live.map((q) => q.id).sort());
			for (const l of route.levels) {
				expect(l.parts.length, l.level).toBeGreaterThan(3);
				for (const p of l.parts) {
					expect(p.stops.length, `${l.level} ${p.id}`).toBeLessThanOrEqual(12);
					expect(p.title).toBeTruthy();
				}
			}
			for (const q of route.quizzes) expect(q.minutes, q.id).toBeLessThanOrEqual(15);
		}, 60_000); // loads every level of the course
	}
});
