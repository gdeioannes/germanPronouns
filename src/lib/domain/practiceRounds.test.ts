// The rounds built from the learner's own answers.
import { describe, expect, it } from 'vitest';
import { courses } from '$lib/content';
import { practiceContent } from '$lib/server/learnerRoute';
import type { VocabCard } from '$lib/content/types';
import { choicesFor } from './fillLadder';
import { levelsOf } from './level';
import { questionKey } from './questionHistory';
import { fillBlankPool } from './spoken';
import { buildRounds, orderRounds, parseRoundLog, wordPictures, wordStrengths, type PracticeContent, type PracticeSource } from './practiceRounds';
import { loadCourse } from '$lib/content';

const NOW = Date.UTC(2026, 11, 16, 12);
const text = (quiz: string, i: number) => `${quiz} ${i} ____.`;
const fill = (id: string, n = 12) =>
	({
		id,
		type: 'fillBlank',
		title: id.toUpperCase(),
		storageKeyPrefix: `${id}_`,
		level: 'A1.1',
		subjects: [],
		categories: [],
		sentences: Array.from({ length: n }, (_, i) => ({ subjectKey: '', categoryLabel: i % 2 ? 'odd' : 'even', sentence: text(id, i), acceptedAnswers: [`a${i}`] }))
	}) as PracticeContent['fills'][number];
const noun = (de: string, sourceQuizId = 'one', article = 'der'): VocabCard => ({ de, en: de, kind: 'noun', article, sourceQuizId });

function source(over: Partial<PracticeSource> = {}): PracticeSource {
	return {
		content: [
			{
				level: 'A1.1',
				fills: [fill('one'), fill('two'), fill('three')],
				deck: { id: 'deck', type: 'vocabulary', title: 'Words', storageKeyPrefix: 'deck_', cards: ['A', 'B', 'C', 'D', 'E', 'F'].map((w) => noun(w)).concat(noun('Z', 'two')) } as PracticeContent['deck']
			}
		],
		histories: {},
		done: new Set(),
		words: {},
		articles: {},
		hasArticles: true,
		now: NOW,
		...over
	};
}
const history = (quiz: string, verdicts: Record<number, [boolean, number][]>) => ({
	[quiz]: Object.fromEntries(Object.entries(verdicts).map(([i, vs]) => [questionKey(text(quiz, Number(i))), vs.map(([c, at]) => ({ c, at }))]))
});
const get = (s: PracticeSource, id: string) => buildRounds(s).find((r) => r.id === id);

describe('buildRounds', () => {
	it('offers nothing to someone with no answers', () => {
		expect(buildRounds(source())).toEqual([]);
	});
	it('mistakes: what was wrong last time, newest first, and gone once right', () => {
		const s = source({ histories: history('one', { 0: [[false, 5]], 1: [[false, 1], [true, 9]], 2: [[true, 1], [false, 7]] }) });
		expect(get(s, 'mistakes')!.items.map((i) => i.key)).toEqual([2, 0].map((i) => questionKey(text('one', i))));
	});
	it('point: other sentences of the exercise missed most, its weakest category first', () => {
		const s = source({ histories: history('two', { 0: [[false, 5]], 2: [[false, 6]] }) });
		const round = get(s, 'point')!;
		expect(round.about!.id).toBe('two');
		const labels = round.items.map((i) => (i.kind === 'sentence' ? i.sentence.categoryLabel : ''));
		expect(labels.slice(0, 4)).toEqual(['even', 'even', 'even', 'even']);
		const mistakes = new Set(get(s, 'mistakes')!.items.map((i) => i.key));
		expect(round.items.some((i) => mistakes.has(i.key))).toBe(false);
	});
	it('words: the weak ones first, then unchecked ones from finished exercises only', () => {
		const s = source({ done: new Set(['one']), words: { 'der C': { seen: 2, wrong: 1, streak: 0, lastWrong: '2026-12-01' }, 'der D': { seen: 1, wrong: 0, streak: 1 } } });
		const round = get(s, 'words')!;
		expect(round.items[0].key).toBe('der C');
		expect(round.missed).toBe(1);
		const keys = round.items.map((i) => i.key);
		expect(keys).not.toContain('der D');
		expect(keys).not.toContain('der Z');
	});
	it('articles: only where the course has them, missed nouns first', () => {
		const s = source({ done: new Set(['one']), articles: { 'der E': { seen: 1, wrong: 1, streak: 0 } } });
		expect(get(s, 'articles')!.items[0].key).toBe('der E');
		expect(get({ ...s, hasArticles: false }, 'articles')).toBeUndefined();
	});
	it('mixed: two from each of three finished exercises, never the same one twice running', () => {
		const round = get(source({ done: new Set(['one', 'two', 'three']) }), 'mixed')!;
		const from = round.items.map((i) => (i.kind === 'sentence' ? i.quiz.id : ''));
		expect(from).toHaveLength(6);
		expect(from.every((q, i) => q !== from[i + 1])).toBe(true);
		expect(get(source({ done: new Set(['one', 'two']) }), 'mixed')).toBeUndefined();
	});
	it('is the same all day, so the board and the page agree', () => {
		const s = source({ done: new Set(['one', 'two', 'three']) });
		const keys = (now: number) => JSON.stringify(buildRounds({ ...s, now }).map((r) => r.items.map((i) => i.key)));
		expect(keys(NOW)).toBe(keys(NOW + 60_000));
	});
});

describe('around the rounds', () => {
	it('counts the words met in three strengths', () => {
		const s = source({ done: new Set(['one']), words: { 'der A': { seen: 1, wrong: 0, streak: 1 }, 'der B': { seen: 1, wrong: 1, streak: 0 } } });
		expect(wordStrengths(s)).toEqual({ weak: 1, known: 1, unchecked: 4, total: 6 });
	});
	it('shows drawn words, the weak one first, and only a full row', () => {
		const cards = ['A', 'B', 'C', 'D', 'E'].map((w) => ({ ...noun(w), image: w.toLowerCase() }));
		const of = (drawn: VocabCard[]) =>
			wordPictures({
				now: NOW,
				done: new Set(['one']),
				words: { 'der D': { seen: 2, wrong: 1, streak: 0 } } as unknown as PracticeSource['words'],
				content: [{ level: 'A1.1', fills: [], deck: { id: 'deck', cards: drawn } as unknown as PracticeContent['deck'] }]
			});
		expect(of(cards)).toHaveLength(4);
		expect(of(cards)[0].de).toBe('D');
		expect(of([...cards.slice(0, 3), noun('F')])).toEqual([]);
	});
	it('puts what was done today last', () => {
		const rounds = buildRounds(source({ done: new Set(['one', 'two', 'three']) }));
		const ordered = orderRounds(rounds, { [rounds[0].id]: NOW }, NOW);
		expect(ordered.at(-1)).toMatchObject({ id: rounds[0].id, doneToday: true });
		expect(ordered[0].doneToday).toBe(false);
	});
	it('survives a mangled log', () => {
		expect(parseRoundLog('{"mistakes":"x","words":5}')).toEqual({ words: 5 });
		expect(parseRoundLog('nope')).toEqual({});
	});
});

describe('the real content', () => {
	for (const { id } of courses) {
		it(`${id}: every fill-in sentence can be asked with at least three answers to pick from, the right one among them`, async () => {
			const bad: string[] = [];
			for (const level of levelsOf((await loadCourse(id)).quizzes)) {
				for (const quiz of (await practiceContent(id, level)).fills) {
					const pool = fillBlankPool(quiz as never);
					for (const s of pool) {
						if (s.tiles?.length) continue;
						const choices = choicesFor(s, pool);
						if (choices.length < 3 || !choices.includes(s.acceptedAnswers[0])) bad.push(`${quiz.id}: ${s.sentence} → ${choices.join(' | ')}`);
					}
				}
			}
			expect(bad).toEqual([]);
		}, 60_000); // loads every level of the course
	}
});
