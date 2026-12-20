import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PT_ES } from './pt-es';
import { AR_ES } from './ar-es';
import { PT } from './pt';
import { ES } from './es';
import { forumArabicKeys, forumPortugueseKeys, forumSpanishKeys } from '$lib/domain/forumWording';
import { accountArabicKeys, accountPortugueseKeys, accountSpanishKeys } from '$lib/domain/accountWording';

// The English course's Spanish lines in the code (tes('…'), tesk('…')) must
// all have their Portuguese, or a Portuguese reader meets Spanish.

function files(dir: string): string[] {
	return readdirSync(dir).flatMap((f) => {
		const p = join(dir, f);
		if (statSync(p).isDirectory()) return files(p);
		return /\.(ts|svelte)$/.test(f) && !/\.test\.ts$/.test(f) && !p.endsWith(join('i18n', 'tes.ts')) && !p.endsWith(join('i18n', 'pt-es.ts')) && !p.endsWith(join('i18n', 'ar-es.ts')) ? [p] : [];
	});
}

const CALL = /\btesk?\(\s*('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g;
const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(' ');

const used = new Map<string, string>();
for (const f of files('src')) {
	for (const m of readFileSync(f, 'utf8').matchAll(CALL)) {
		const key = m[1].slice(1, -1).replace(/\\'/g, "'").replace(/\\"/g, '"');
		if (!used.has(key)) used.set(key, f);
	}
}

describe('the English course in Portuguese', () => {
	it('finds the lines', () => {
		expect(used.size).toBeGreaterThan(100);
	});

	it('has every tes() line in Portuguese', () => {
		const missing = [...used].filter(([k]) => !(k in PT_ES)).map(([k, f]) => `${f}: ${k}`);
		expect(missing).toEqual([]);
	});

	it('keeps every placeholder', () => {
		const wrong = Object.entries(PT_ES).filter(([es, pt]) => holes(es) !== holes(pt));
		expect(wrong).toEqual([]);
	});

	it('carries no line the code no longer uses', () => {
		expect(Object.keys(PT_ES).filter((k) => !used.has(k))).toEqual([]);
	});

	it('has the forum and sign-in texts in Portuguese, key for key', () => {
		expect([...forumPortugueseKeys()].sort()).toEqual([...new Set(forumSpanishKeys())].sort());
		expect([...accountPortugueseKeys()].sort()).toEqual([...new Set(accountSpanishKeys())].sort());
	});

	it('has the interface strings the Spanish has', () => {
		const missing = Object.keys(ES).filter((k) => !(k in PT));
		expect(missing).toEqual([]);
		const wrong = Object.entries(PT).filter(([en, pt]) => holes(en) !== holes(pt));
		expect(wrong).toEqual([]);
	});
});

describe('the English course in Arabic', () => {
	it('has every tes() line in Arabic', () => {
		const missing = [...used].filter(([k]) => !(k in AR_ES)).map(([k, f]) => `${f}: ${k}`);
		expect(missing).toEqual([]);
	});

	it('keeps every placeholder', () => {
		const wrong = Object.entries(AR_ES).filter(([es, ar]) => holes(es) !== holes(ar));
		expect(wrong).toEqual([]);
	});

	it('carries no line the code no longer uses', () => {
		expect(Object.keys(AR_ES).filter((k) => !used.has(k))).toEqual([]);
	});

	it('has the forum and sign-in texts in Arabic, key for key', () => {
		expect([...forumArabicKeys()].sort()).toEqual([...new Set(forumSpanishKeys())].sort());
		expect([...accountArabicKeys()].sort()).toEqual([...new Set(accountSpanishKeys())].sort());
	});
});
