import { describe, expect, it } from 'vitest';
import { landedOn } from './arrival';

const SITE = 'https://languagequiz.org';

describe('landedOn', () => {
	it('is a landing when the visit began on this page with no referrer (a crawler, a typed address)', () => {
		expect(landedOn('/course/de_cert_a1', '/course/de_cert_a1', '', SITE)).toBe(true);
	});
	it('is a landing from a search result or another site', () => {
		expect(landedOn('/course/de_cert_a1', '/course/de_cert_a1', 'https://www.google.com/', SITE)).toBe(true);
	});
	it('is not one when the visit began elsewhere on the site', () => {
		expect(landedOn('/course/de_cert_a1', '/', '', SITE)).toBe(false);
	});
	it('is not one for a full page load that followed a link on the site', () => {
		expect(landedOn('/course/de_cert_a1', '/course/de_cert_a1', `${SITE}/`, SITE)).toBe(false);
	});
	it('keeps a translated page apart from its English twin', () => {
		expect(landedOn('/tr/course/de_cert_a1', '/course/de_cert_a1', '', SITE)).toBe(false);
	});
});
