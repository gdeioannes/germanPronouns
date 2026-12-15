import { describe, expect, it } from 'vitest';
import { absoluteUrl, bookLd, bookShelfLd, chatDescription, chatTitle, clip, courseLd, learningResourceLd, quizDescription, quizTitle, titleWithSite, topicOf } from './seo';
import type { PopulatedCourse, Quiz } from './content/types';
import { SEARCH_TOPICS } from './content/searchTopics';
import course from '$content/courses/de_cert_a1.json';

describe('seo helpers', () => {
	it('builds absolute URLs on the canonical host', () => {
		expect(absoluteUrl('/words')).toBe('https://languagequiz.org/words');
		expect(absoluteUrl('words')).toBe('https://languagequiz.org/words');
	});

	it('clips on a word boundary within the limit', () => {
		const text = 'word '.repeat(60);
		const out = clip(text, 155);
		expect(out.length).toBeLessThanOrEqual(155);
		expect(out.endsWith('…')).toBe(true);
	});

	it('strips the sub-level prefix from a quiz title', () => {
		expect(topicOf('A1.1 · Artikel im Nominativ')).toBe('Artikel im Nominativ');
	});

	it('leads the title with the topic and never repeats the level', () => {
		const quiz = {
			id: 'q',
			type: 'fillBlank',
			title: 'A1.1 · Artikel im Nominativ',
			level: 'A1.1',
			help: { intro: 'Every German noun has a gender. It is learnt with the noun.' }
		} as unknown as Quiz;
		expect(quizTitle(quiz)).toBe('Artikel im Nominativ – German A1 exercise | Language Quiz');
		// A one-sentence intro is too thin for a snippet, so it is padded.
		expect(quizDescription(quiz)).toBe(
			'A1: Every German noun has a gender. It is learnt with the noun. Free exercise with rules, examples and audio.'
		);
	});

	it('keeps a long enough intro as it is', () => {
		const quiz = {
			id: 'q',
			type: 'fillBlank',
			title: 'A1.1 · Artikel',
			level: 'A1.1',
			help: { intro: 'Every German noun has a gender, and the article tells you which one: der, die or das. It is learnt with the noun.' }
		} as unknown as Quiz;
		expect(quizDescription(quiz)).not.toMatch(/Free exercise/);
	});

	it('appends the site name to a title only while it fits', () => {
		expect(titleWithSite('Short')).toBe('Short | Language Quiz');
		const long = 'x'.repeat(60);
		expect(titleWithSite(long)).toBe(long);
	});
});

describe('accessibility metadata', () => {
	const quizOf = (type: string) =>
		({ id: 'q', type, title: 'A1.1 · Topic', level: 'A1.1', help: { intro: 'Intro.' } }) as unknown as Quiz;

	it('describes the course and every exercise for assistive technology', () => {
		const course = courseLd({ id: 'c', name: 'Course', tagline: 'Tagline' });
		for (const ld of [course, learningResourceLd(quizOf('fillBlank'), '/q', 'Course', '/c')]) {
			expect(ld.accessibilityControl).toContain('fullKeyboardControl');
			expect(ld.accessibilityFeature).toContain('timingControl');
			expect(ld.accessibilityHazard).toContain('noFlashingHazard');
			expect(ld.accessibilitySummary).toMatch(/WCAG/);
		}
	});

	it('marks audio exercises as auditory, with a text alternative', () => {
		const listening = learningResourceLd(quizOf('listening'), '/q', 'Course', '/c');
		expect(listening.accessMode).toContain('auditory');
		expect(listening.accessibilityFeature).toContain('transcript');
		const drill = learningResourceLd(quizOf('fillBlank'), '/q', 'Course', '/c');
		expect(drill.accessMode).not.toContain('auditory');
		expect(drill.accessibilityFeature).not.toContain('transcript');
	});
});

describe('exercise titles across the course', () => {
	const quizzes = (course as unknown as PopulatedCourse).quizzes;

	it('names every A1–B1 drill in English for search, and nothing that is gone', () => {
		const drills = quizzes.filter((q) => q.type === 'fillBlank' && /^(A1|A2|B1)/.test(q.level ?? '') && q.id.startsWith('quest_'));
		expect(drills.map((q) => q.id).filter((id) => !SEARCH_TOPICS[id])).toEqual([]);
		const ids = new Set(quizzes.map((q) => q.id));
		expect(Object.keys(SEARCH_TOPICS).filter((id) => !ids.has(id))).toEqual([]);
		const dative = quizzes.find((q) => q.id === 'quest_a2_1_dativ_praep')!;
		expect(quizTitle(dative)).toBe('Dative prepositions (Dativpräpositionen) – German A2 exercise');
	});

	it('gives every exercise its own title — a shared one splits its search ranking', () => {
		const seen = new Map<string, string>();
		for (const q of quizzes) {
			const title = quizTitle(q);
			expect(seen.get(title), `"${title}" is ${seen.get(title)} and ${q.id}`).toBeUndefined();
			seen.set(title, q.id);
		}
	});

	it('tells the per-sub-level vocabulary decks apart', () => {
		const deck = { id: 'd', type: 'vocabulary', title: 'Wortschatz', level: 'A1.2' } as unknown as Quiz;
		expect(quizTitle(deck)).toBe('Wortschatz – German A1.2 vocabulary flashcards | Language Quiz');
	});

	it('never runs past 70 characters, and always names the level', () => {
		for (const q of quizzes) {
			const title = quizTitle(q);
			expect(title.length, title).toBeLessThanOrEqual(70);
			expect(title, q.id).toContain(`German ${q.level!.slice(0, 2)}`);
		}
	});

	it('cuts an over-long topic at a comma, keeping its head', () => {
		const quiz = {
			id: 'q',
			type: 'fillBlank',
			title: 'Adverbialsätze II: konzessiv, konsekutiv, modal, adversativ, komparativ',
			level: 'C1.1'
		} as unknown as Quiz;
		expect(quizTitle(quiz)).toBe('Adverbialsätze II: konzessiv, konsekutiv, modal… – German C1');
	});
});

describe('play page metadata', () => {
	it('fits every chat title and description in a result', async () => {
		const { MATCH_CHATS } = await import('./domain/matchChat');
		const titles = new Set<string>();
		for (const chat of MATCH_CHATS) {
			const title = chatTitle(chat);
			expect(title.length, title).toBeLessThanOrEqual(70);
			expect(title).toContain(chat.name);
			expect(titles.has(title), title).toBe(false);
			titles.add(title);
			expect(chatDescription(chat).length, chat.id).toBeLessThanOrEqual(155);
		}
	});

	it('describes a literature edition as a free book with its PDF', () => {
		const ld = bookLd({
			id: 'b',
			author: 'Franz Kafka',
			title: 'Die Verwandlung',
			en: 'The Metamorphosis',
			year: 1915,
			level: 'B1–B2',
			blurb: 'Blurb.',
			pdf: { href: '/books/b.pdf', pages: 90 },
			cover: '/img/b.webp'
		});
		expect(ld.workExample.encoding.contentUrl).toBe('https://languagequiz.org/books/b.pdf');
		expect(ld.workExample.offers.price).toBe('0');
	});
	it('lists the course books as free PDF textbooks, each with its file', () => {
		const ld = bookShelfLd(
			[{ level: 'A1.1', sub: 'Erste Schritte', anchor: 'a1_1', pdf: '/books/v2/a.pdf', cover: '/img/a.webp', languages: ['de', 'en'] }],
			{ name: 'The books', pages: 131, edition: 2, date: '2026-11-25' }
		);
		const book = ld.itemListElement[0].item;
		expect(book.name).toBe('Deutsch A1.1 · Erste Schritte');
		expect(book.encoding.contentUrl).toBe('https://languagequiz.org/books/v2/a.pdf');
		expect(book.educationalLevel).toBe('CEFR A1.1');
		expect(book.isAccessibleForFree).toBe(true);
		expect(ld.numberOfItems).toBe(1);
	});
});
