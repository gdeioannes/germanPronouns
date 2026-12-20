import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { addressIn, englishPages, hasTwin, localPages, onlyLang, pageCourse, pathLang, stripLang, withLang } from './paths';
import { bookPageHref, englishBookNamed, ENGLISH_BOOKS, BOOKS, printedBooksOf } from '../content/books';
import { pickLang } from './lang.svelte';
import { localizeLinks } from '../../hooks.server';

describe('language addresses', () => {
	it('reads the prefix', () => {
		expect(pathLang('/tr')).toBe('tr');
		expect(pathLang('/ar/course/de_cert_a1')).toBe('ar');
		expect(pathLang('/trip')).toBeNull();
		expect(pathLang('/course/tr')).toBeNull();
	});

	it('strips and adds it', () => {
		expect(stripLang('/tr')).toBe('/');
		expect(stripLang('/ar/about')).toBe('/about');
		expect(stripLang('/about')).toBe('/about');
		expect(withLang('tr', '/')).toBe('/tr');
		expect(withLang('ar', '/about')).toBe('/ar/about');
		expect(withLang('en', '/about')).toBe('/about');
		expect(withLang(null, '/about')).toBe('/about');
	});

	it('moves a page between languages', () => {
		expect(addressIn('ar', '/tr/settings')).toBe('/ar/settings');
		expect(addressIn('en', '/tr/settings')).toBe('/settings');
		expect(addressIn('tr', '/')).toBe('/tr');
	});

	it('the prefix wins over ?lang=, a saved choice and the browser', () => {
		expect(pickLang('?lang=en', 'en', ['en'], '/ar/about')).toBe('ar');
		expect(pickLang('', null, ['tr-TR'], '/about')).toBe('tr');
		expect(pickLang('', 'tr', ['en'], '/about')).toBe('tr');
	});
});

describe('translated pages', () => {
	const bundle = JSON.parse(readFileSync('assets/content/courses/de_cert_a1.json', 'utf8')) as {
		quizzes: { id: string; level?: string }[];
	};
	const pages = localPages('de_cert_a1', bundle.quizzes);

	it('cover the A1–A2 exercises and nothing above', () => {
		const quizzes = pages.filter((p) => p.includes('/quiz/'));
		expect(quizzes.length).toBe(bundle.quizzes.filter((q) => /^A[12]\./.test(q.level ?? '')).length);
		expect(pages).toContain('/course/de_cert_a1/level/A2.2');
		expect(pages).not.toContain('/course/de_cert_a1/level/B1.1');
		expect(new Set(pages).size).toBe(pages.length);
	});

	it('links in a translated page point at its twins, and only at pages that have one', () => {
		const set = new Set(pages);
		const html =
			'<a href="/">Home</a><a href="/about#me">About</a><a href="/legal">Legal</a>' +
			'<a href="/course/de_cert_a1/level/B1.1">B1</a><link rel="canonical" href="https://languagequiz.org/about">';
		expect(localizeLinks(html, 'tr', set)).toBe(
			'<a href="/tr">Home</a><a href="/tr/about#me">About</a><a href="/legal">Legal</a>' +
				'<a href="/course/de_cert_a1/level/B1.1">B1</a><link rel="canonical" href="https://languagequiz.org/about">'
		);
	});
});

describe('hasTwin', () => {
	const bundle = JSON.parse(readFileSync('assets/content/courses/de_cert_a1.json', 'utf8')) as {
		quizzes: { id: string; level?: string }[];
	};
	const twins = new Set(localPages('de_cert_a1', bundle.quizzes));
	it('agrees with the list of translated pages for every exercise and level', () => {
		const levels = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2.1', 'C2.2'];
		const paths = [
			...bundle.quizzes.map((q) => `/course/de_cert_a1/quiz/${q.id}`),
			...levels.map((l) => `/course/de_cert_a1/level/${l}`),
			...twins,
			...levels.map((l) => `/books/${l.toLowerCase().replace('.', '-')}`),
			'/books/zz',
			'/legal',
			'/forum',
			'/words/nouns',
			'/course/de_cert_a1/book2/A1.1',
			'/course/de_cert_a1/worksheet'
		];
		expect(paths.filter((p) => hasTwin(p) !== twins.has(p))).toEqual([]);
	});
});

describe('the English books pages', () => {
	it('are Spanish only, at /es/ingles/libros', () => {
		for (const p of ['/ingles/libros', '/es/ingles/libros', '/ingles/libros/a1-1', '/es/ingles/libros/a1-1', '/es/ingles/novedades']) expect(onlyLang(p), p).toBe('es');
		expect(onlyLang('/books/a1-1')).toBeNull();
		expect(englishPages([])).toContain('/ingles/libros');
		expect(hasTwin('/ingles/libros/a1-1')).toBe(true);
	});

	it('link to their own page; the German books keep theirs', () => {
		expect(bookPageHref(ENGLISH_BOOKS[0])).toBe('/es/ingles/libros/a1-1');
		expect(bookPageHref(BOOKS[0])).toBe('/books/a1-1');
		expect(printedBooksOf('en_cert_a1').every((b) => b.mb > 0)).toBe(true);
		expect(englishBookNamed('English A1.1')?.level).toBe('A1.1');
		expect(englishBookNamed('A1.1')).toBeUndefined();
	});
});

describe('the course a page counts for', () => {
	it("reads it from a course's own pages", () => {
		expect(pageCourse('/course/de_cert_a1/quiz/quest_a1_1_zahlen')).toBe('de_cert_a1');
		expect(pageCourse('/es/course/en_cert_a1/level/A1.1', 'de_cert_a1')).toBe('en_cert_a1');
		expect(pageCourse('/es/ingles')).toBe('en_cert_a1');
		expect(pageCourse('/es/ingles/libros/a1-1')).toBe('en_cert_a1');
	});

	it("follows the learner's course on the shared pages only", () => {
		expect(pageCourse('/es/settings', 'en_cert_a1')).toBe('en_cert_a1');
		expect(pageCourse('/forum/abc', 'en_cert_a1')).toBe('en_cert_a1');
		expect(pageCourse('/es', 'en_cert_a1')).toBe('en_cert_a1');
		expect(pageCourse('/settings')).toBe('de_cert_a1');
		// The German course's own pages stay German whatever the learner is on.
		expect(pageCourse('/es/books', 'en_cert_a1')).toBe('de_cert_a1');
		expect(pageCourse('/level-check', 'en_cert_a1')).toBe('de_cert_a1');
	});
});

describe('the English course in Portuguese', () => {
	it('is read in the address language, else the learner’s, else Spanish', () => {
		expect(onlyLang('/pt/ingles')).toBe('pt');
		expect(onlyLang('/pt/course/en_cert_a1/quiz/en_a1_1_numbers')).toBe('pt');
		expect(onlyLang('/es/ingles', 'pt')).toBe('es');
		expect(onlyLang('/ingles', 'pt')).toBe('pt');
		expect(onlyLang('/ingles', 'fr')).toBe('es');
		expect(onlyLang('/tr/ingles')).toBe('es');
		expect(onlyLang('/pt/settings')).toBeNull();
	});

	it('picks Portuguese from the browser on the English course only', () => {
		expect(pickLang('', null, ['pt-BR'], '/ingles')).toBe('pt');
		expect(pickLang('', null, ['pt-BR'], '/course/en_cert_a1')).toBe('pt');
		expect(pickLang('', null, ['pt-BR', 'en'], '/about')).toBe('en');
		expect(pickLang('', 'pt', ['en'], '/es/ingles')).toBe('es');
		expect(pickLang('', 'tr', ['en'], '/ingles')).toBe('es');
	});

	it('has the English course and Settings under /pt, nothing of the German course', () => {
		expect(hasTwin('/ingles', 'pt')).toBe(true);
		expect(hasTwin('/course/en_cert_a1/level/A1.1', 'pt')).toBe(true);
		expect(hasTwin('/settings', 'pt')).toBe(true);
		expect(hasTwin('/about', 'pt')).toBe(false);
		expect(hasTwin('/course/de_cert_a1', 'pt')).toBe(false);
		expect(hasTwin('/ingles', 'fr')).toBe(false);
		expect(hasTwin('/about', 'fr')).toBe(true);
	});

	it('links English book pages in either language', () => {
		expect(bookPageHref(ENGLISH_BOOKS[0], 'pt')).toBe('/pt/ingles/libros/a1-1');
		expect(bookPageHref(BOOKS[0], 'pt')).toBe('/books/a1-1');
	});
});

describe('the English books\' page codes', () => {
	it('find their App side among the published pages', async () => {
		const { loadBook2 } = await import('../domain/book2');
		const registry = JSON.parse(readFileSync('assets/content/booklinks.json', 'utf8')) as { links: { code: string; kind: string; target: string; course?: string }[] };
		const levels = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2'];
		const books = levels.flatMap((l) => loadBook2('en_cert_a1', l) ?? []);
		const pages = new Set(englishPages([], books));
		let apps = 0;
		for (const link of registry.links.filter((x) => x.course === 'en_cert_a1' && x.kind === 'chapter')) {
			const [level, chapter, part] = link.target.split('/');
			expect(pages.has(`/course/en_cert_a1/book2/${level}/${chapter}`), link.code).toBe(true);
			const c = books.find((b) => b.level === level)?.chapters.find((x) => x.id === chapter);
			if (part && c?.appQuizzes?.[part]?.length) {
				apps++;
				expect(pages.has(`/course/en_cert_a1/book2/${level}/${chapter}/app/${part}`), link.code).toBe(true);
			}
		}
		expect(apps).toBeGreaterThan(300);
	});
});
