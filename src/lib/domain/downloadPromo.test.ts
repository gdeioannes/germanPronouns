import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ENGLISH_FIRST_CHAPTER, ENGLISH_FIRST_EXERCISE, FIRST_CHAPTER, FIRST_EXERCISE, PROMOS, companionFor, firstExerciseHref, isEnglishDownload, nextPromo } from './downloadPromo';
import { ENGLISH_BOOKS } from '$lib/content/books';

describe('companionFor', () => {
	it('leads every course book to its real first chapter', () => {
		expect(Object.keys(FIRST_CHAPTER)).toHaveLength(12);
		for (const [level, first] of Object.entries(FIRST_CHAPTER)) {
			const file = `assets/content/book2/de_cert_a1/${level.toLowerCase().replace('.', '_')}.json`;
			const book = JSON.parse(readFileSync(file, 'utf8')) as { chapters: { id: string; title: string }[] };
			expect({ id: book.chapters[0].id, title: book.chapters[0].title }, level).toEqual(first);
		}
	});

	it('gives the chapter page, and nothing for a classic', () => {
		expect(companionFor('A1.1')).toEqual({ href: '/course/de_cert_a1/book2/A1.1/hallo', title: 'Hallo! Das bin ich', english: false, exercise: '/course/de_cert_a1/quiz/quest_a1_1_zahlen' });
		expect(companionFor('B1.1')?.exercise).toBeUndefined();
		expect(companionFor('Kafka')).toBeNull();
	});

	it('leads every English book to its own first chapter, never a German one', () => {
		for (const b of ENGLISH_BOOKS) {
			const file = `assets/content/book2/en_cert_a1/${b.file}.json`;
			const book = JSON.parse(readFileSync(file, 'utf8')) as { chapters: { id: string; title: string }[] };
			expect(ENGLISH_FIRST_CHAPTER[b.level], b.level).toEqual({ id: book.chapters[0].id, title: book.chapters[0].title });
			const c = companionFor(`English ${b.level}`);
			expect(c, b.level).toEqual({ href: `/course/en_cert_a1/book2/${b.level}/${book.chapters[0].id}`, title: book.chapters[0].title, english: true, exercise: firstExerciseHref(b.level, true) ?? undefined });
		}
		expect(companionFor('English C1.1')).toBeNull();
	});

	it('offers as first exercise only one of the level that starts with a game', () => {
		type Q = { id: string; level: string; type: string; game?: string; warmup?: unknown };
		for (const [course, map] of [['de_cert_a1', FIRST_EXERCISE], ['en_cert_a1', ENGLISH_FIRST_EXERCISE]] as const) {
			const quizzes = (JSON.parse(readFileSync(`assets/content/courses/${course}.json`, 'utf8')) as { quizzes: Q[] }).quizzes;
			for (const [level, id] of Object.entries(map)) {
				const quiz = quizzes.find((q) => q.id === id);
				expect(quiz, id).toBeTruthy();
				expect(quiz!.level, id).toBe(level);
				// The number board or a matching game: no lesson screen before the first tap.
				expect(!!quiz!.game || !!quiz!.warmup, id).toBe(true);
			}
		}
		expect(firstExerciseHref('A1.2', false)).toBe('/course/de_cert_a1/quiz/quest_a1_2_possessiv');
		expect(firstExerciseHref('A1.1', true)).toBe('/course/en_cert_a1/quiz/en_a1_1_numbers');
		expect(firstExerciseHref('C1.1', false)).toBeNull();
	});

	it('tells an English download from a German one', () => {
		expect(isEnglishDownload('English A1.1')).toBe(true);
		expect(isEnglishDownload('A1.1')).toBe(false);
		expect(isEnglishDownload('Kafka')).toBe(false);
	});
});

describe('nextPromo', () => {
	it('starts with the first card', () => {
		expect(nextPromo(-1, 'A1.1').index).toBe(0);
	});

	it('shows a different card each download, round and round', () => {
		const seen: string[] = [];
		let last = -1;
		for (let i = 0; i < PROMOS.length; i++) {
			const { promo, index } = nextPromo(last, 'A1.1');
			seen.push(promo.id);
			last = index;
		}
		expect(new Set(seen).size).toBe(PROMOS.length);
		expect(nextPromo(last, 'A1.1').index).toBe(0);
	});

	it('never advertises the book being downloaded', () => {
		const kafka = PROMOS.findIndex((p) => p.id === 'kafka');
		const { promo } = nextPromo(kafka - 1, 'Kafka');
		expect(promo.id).not.toBe('kafka');
	});

	it('copes with a stale index from an older, longer list', () => {
		expect(nextPromo(99, 'A1.1').promo).toBeDefined();
	});

	it('every card links inside the site', () => {
		for (const p of PROMOS) {
			expect(p.href.startsWith('/')).toBe(true);
			expect(p.hook.length).toBeLessThan(60);
		}
	});
});
