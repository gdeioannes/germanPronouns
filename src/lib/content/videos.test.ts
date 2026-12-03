// The "Watch" links in the exercise panel (assets/content/videos): each points
// at a real exercise, looks like a YouTube video id, and carries no exam brand
// (the no-brand rule covers everything the site shows).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const videos = JSON.parse(readFileSync('assets/content/videos/de_cert_a1.json', 'utf8')) as Record<string, unknown>;
const bundle = JSON.parse(readFileSync('assets/content/courses/de_cert_a1.json', 'utf8'));

const quizIds = new Set<string>();
(function walk(o: unknown) {
	if (Array.isArray(o)) return o.forEach(walk);
	if (o && typeof o === 'object') {
		const r = o as Record<string, unknown>;
		if (typeof r.id === 'string' && typeof r.type === 'string' && typeof r.title === 'string') quizIds.add(r.id);
		Object.values(r).forEach(walk);
	}
})(bundle);

const entries = Object.entries(videos).filter(([k]) => !k.startsWith('_')) as [string, { id: string; title: string; channel: string; minutes: number; lang?: string }[]][];
const BRANDS = /goethe|telc|ösd|\bosd\b|testdaf|\bdsh\b|zertifikat deutsch|\bdtz\b/i;

describe('exercise videos', () => {
	it('has entries', () => {
		expect(entries.length).toBeGreaterThan(100);
	});

	it('points every entry at an exercise that exists', () => {
		expect(entries.map(([q]) => q).filter((q) => !quizIds.has(q))).toEqual([]);
	});

	it('holds well-formed videos without exam brands', () => {
		for (const [quiz, list] of entries) {
			expect(list.length, quiz).toBeGreaterThan(0);
			for (const v of list) {
				expect(v.id, quiz).toMatch(/^[\w-]{11}$/);
				expect(v.title, quiz).toBeTruthy();
				expect(v.minutes, quiz).toBeGreaterThan(0);
				expect(BRANDS.test(`${v.title} ${v.channel}`), `${quiz}: ${v.title}`).toBe(false);
			}
		}
	});
});
