import { describe, expect, it } from 'vitest';
import { bookPlaceOf } from './bookPlace';
import { loadBook2 } from '$lib/domain/book2';
import german from '$content/courses/de_cert_a1.json';
import english from '$content/courses/en_cert_a1.json';
import type { QuizType } from '$lib/content/types';

const courses = [
	{ id: 'de_cert_a1', quizzes: german.quizzes },
	{ id: 'en_cert_a1', quizzes: english.quizzes }
].map((c) => ({ id: c.id, quizzes: c.quizzes as unknown as { id: string; type: QuizType; level?: string; covers?: string[] }[] }));

const placeOf = (id: string) => {
	const c = courses[0];
	const p = bookPlaceOf(c.id, c.quizzes.find((q) => q.id === id)!);
	return p && `${p.chapter.n}/${p.part}`;
};

describe('where an exercise is in the book', () => {
	it('opens a grammar drill at the page that explains the rule, not the word page', () => {
		expect(placeOf('quest_a1_2_modalverben')).toBe('3/grammatik-1');
		expect(placeOf('quest_a1_2_possessiv')).toBe('2/grammatik-1');
		expect(placeOf('quest_a2_2_weil')).toBe('3/grammatik-1');
	});
	it('opens the chapter built around the drill, not an earlier one that touches it', () => {
		expect(placeOf('quest_a1_1_artikel')).toBe('4/grammatik-1');
		expect(placeOf('quest_a1_1_wortbildung')).toBe('11/grammatik-1');
	});
	it('opens a word drill at the words, and a recording where the book plays it', () => {
		expect(placeOf('quest_a1_1_laender')).toBe('8/woerter');
		expect(placeOf('quest_a1_1_hoeren_vorstellung')).toBe('1/uebungen-1');
	});
	it('links every exercise to an entry of its page list that names it', () => {
		for (const c of courses)
			for (const q of c.quizzes) {
				const p = bookPlaceOf(c.id, q);
				if (!p) continue;
				const chapter = loadBook2(c.id, p.level)!.chapters.find((x) => x.id === p.chapter.id)!;
				expect(chapter.appQuizzes?.[p.part]?.[p.at]?.quiz, q.id).toBe(q.id);
			}
	});
});
