import { describe, expect, it } from 'vitest';
import { bannerRelease, changelog, englishBannerRelease, englishChangelog, germanChangelog } from './changelog';
import { GERMAN_LANGS } from '$lib/i18n/paths';
import { TRANSLATED_SINCE, entryKey, entryStamp, translateEntries, type ChangelogTexts } from '$lib/i18n/changelog.svelte';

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

// The German course's page in its other languages: assets/content/<lang>/changelog.json.
// A new or edited entry fails here until it is translated (tool/changelog-i18n.mjs).
describe('the changelog in the second languages', () => {
	const files = import.meta.glob<ChangelogTexts>('$content/*/changelog.json', { eager: true, import: 'default' });
	const textsOf = (l: string) => files[Object.keys(files).find((p) => p.endsWith(`/${l}/changelog.json`)) ?? ''] ?? {};
	const recent = germanChangelog().filter((e) => e.date >= TRANSLATED_SINCE);

	it.each([...GERMAN_LANGS])('%s has every entry since November 2026, from its current English', (l) => {
		const texts = textsOf(l);
		expect(recent.filter((e) => texts[entryKey(e)]?.of !== entryStamp(e)).map(entryKey)).toEqual([]);
		for (const e of recent) {
			const x = texts[entryKey(e)];
			expect(x.items.length, entryKey(e)).toBe(e.items.length);
			expect(!!x.link, entryKey(e)).toBe(!!e.link);
			for (const s of [x.title, ...x.items]) expect(s.trim(), entryKey(e)).not.toBe('');
		}
		// Nothing left over from an entry that was renamed or removed.
		expect(Object.keys(texts).length).toBe(recent.length);
	});

	it('shows an entry in English when its English changed, and marks it', () => {
		const e = { date: '2026-12-01', title: 'A', items: ['one'], link: { href: '/books', label: 'The books' } };
		const texts = { '2026-12-01|A': { of: entryStamp(e), title: 'Ä', items: ['eins'], link: 'Die Bücher' } };
		expect(translateEntries([e], texts)[0]).toEqual({ ...e, title: 'Ä', items: ['eins'], link: { href: '/books', label: 'Die Bücher' } });
		const edited = { ...e, items: ['two'] };
		expect(translateEntries([edited], texts)[0]).toEqual({ ...edited, english: true });
	});
});
