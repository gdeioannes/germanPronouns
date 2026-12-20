import { describe, expect, it } from 'vitest';
import registryJson from '$content/booklinks.json';
import { coursePath, fromBookHref, linkCourse, resolveLink, type BookLinkRegistry } from './booklinks';
import { bookCourses } from './bookWording';

describe('fromBookHref', () => {
	it('tags a plain path as a visit from the book', () => {
		expect(fromBookHref('/course/de_cert_a1/quiz/x', 'a1-07')).toBe(
			'/course/de_cert_a1/quiz/x?utm_source=book&utm_medium=code&utm_campaign=a1-07'
		);
	});

	it('keeps the #part at the end, where the browser reads it', () => {
		expect(fromBookHref('/course/de_cert_a1/book2/A1.1/hallo#lesen', 'a1-12')).toBe(
			'/course/de_cert_a1/book2/A1.1/hallo?utm_source=book&utm_medium=code&utm_campaign=a1-12#lesen'
		);
	});

	it('adds to an existing query string', () => {
		expect(fromBookHref('/play/x?book', 'b1-03')).toBe('/play/x?book&utm_source=book&utm_medium=code&utm_campaign=b1-03');
	});

	it('encodes an odd code', () => {
		expect(fromBookHref('/p', 'a b&c')).toContain('utm_campaign=a%20b%26c');
	});
});

describe('codes per course', () => {
	const registry = registryJson as unknown as BookLinkRegistry;

	it('opens a German code under the German course, as always', () => {
		expect(resolveLink({ code: 'a11-01', kind: 'chapter', target: 'A1.1/markt/woerter', since: '' })).toBe('/course/de_cert_a1/book2/A1.1/markt#woerter');
		expect(resolveLink({ code: 'a1-01', kind: 'quiz', target: 'x', since: '' })).toBe('/course/de_cert_a1/quiz/x');
		expect(linkCourse({})).toBe('de_cert_a1');
	});

	it('opens an English code under /es/, the one language that course is read in', () => {
		const link = { code: 'e11-01', kind: 'chapter' as const, target: 'A1.1/diner/woerter', since: '', course: 'en_cert_a1' };
		expect(resolveLink(link)).toBe('/es/course/en_cert_a1/book2/A1.1/diner#woerter');
		expect(resolveLink({ ...link, kind: 'quiz', target: 'en_a1_1_hello' })).toBe('/es/course/en_cert_a1/quiz/en_a1_1_hello');
		expect(coursePath('de_cert_a1')).toBe('/course/de_cert_a1');
	});

	it('keeps codes unique and every course link to a course that prints books', () => {
		const codes = registry.links.map((l) => l.code);
		expect(new Set(codes).size).toBe(codes.length);
		for (const l of registry.links) if (l.course) expect(bookCourses(), l.code).toContain(l.course);
	});

	it('gives English codes their own prefix, never the German ones', () => {
		for (const l of registry.links.filter((x) => x.course === 'en_cert_a1')) expect(l.code).toMatch(/^e[1234][12]-\d{2,}$/);
		for (const l of registry.links.filter((x) => !x.course)) expect(l.code).not.toMatch(/^e[1234][12]-/);
	});
});
