import { afterEach, describe, expect, it, vi } from 'vitest';

// The dates come from git, one process per file: not what is tested here.
vi.mock('$lib/server/lastmod', async (original) => ({
	...(await original<typeof import('$lib/server/lastmod')>()),
	lastModified: () => '2026-01-01'
}));

describe('sitemap', () => {
	afterEach(() => vi.unstubAllEnvs());

	// Production serves the PDFs from the media bucket, another host.
	it('lists only well-formed addresses on this site, each once', async () => {
		vi.stubEnv('PUBLIC_MEDIA_BASE', 'https://media.example.org');
		vi.resetModules();
		const { CHARTS_BOOK } = await import('$lib/content/charts');
		expect(CHARTS_BOOK.pdf).toMatch(/^https:\/\/media\.example\.org\//);
		const { GET } = await import('./+server');
		const xml = await (await GET({} as Parameters<typeof GET>[0])).text();
		const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
		expect(locs.length).toBeGreaterThan(2000);
		expect(locs.filter((l) => !/^https:\/\/languagequiz\.org\/[^:]*$/.test(l))).toEqual([]);
		expect(new Set(locs).size).toBe(locs.length);
	}, 60_000);
});
