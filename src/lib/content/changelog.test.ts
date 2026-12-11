import { describe, expect, it } from 'vitest';
import { bannerRelease, changelog, englishBannerRelease, englishChangelog, germanChangelog } from './changelog';

// One list, two readers: the German course's page and the English course's.
describe('the changelog, by course', () => {
	it('keeps the English course\'s releases off the German page, and nothing else', () => {
		const german = germanChangelog();
		expect(german.some((e) => e.course === 'en_cert_a1')).toBe(false);
		expect(german.length).toBe(changelog.filter((e) => e.course !== 'en_cert_a1').length);
		expect(german.length).toBeGreaterThan(20);
	});

	it('shows the English course only its own releases and the whole site\'s in Spanish', () => {
		const english = englishChangelog();
		expect(english.length).toBeGreaterThan(0);
		for (const e of english) expect(e.course === 'en_cert_a1' || e.course === 'all', e.title).toBe(true);
		// None of the German course's history.
		expect(english.some((e) => e.course === undefined)).toBe(false);
	});

	it('gives a whole-site entry to the English page in its Spanish text', () => {
		for (const e of changelog.filter((x) => x.course === 'all' && x.es)) {
			const shown = englishChangelog().find((x) => x.date === e.date && x.title === e.es!.title);
			expect(shown, e.title).toBeTruthy();
			expect(shown!.items).toEqual(e.es!.items);
		}
	});

	it('stays newest first on both pages', () => {
		for (const list of [germanChangelog(), englishChangelog()]) {
			const dates = list.map((e) => e.date);
			expect(dates).toEqual([...dates].sort().reverse());
		}
	});

	it('has a notice for each course from its own releases', () => {
		expect(englishBannerRelease()?.course).toBe('en_cert_a1');
		expect(englishBannerRelease()?.banner?.title).toBeTruthy();
		expect(bannerRelease()?.course).not.toBe('en_cert_a1');
	});

	it('writes the English course\'s releases in Spanish, with links under /es/', () => {
		for (const e of changelog.filter((x) => x.course === 'en_cert_a1')) {
			expect(/[áéíóúñ¿¡]/.test(e.items.join(' ')), e.title).toBe(true);
			if (e.link) expect(e.link.href.startsWith('/es/'), e.link.href).toBe(true);
		}
	});
});
