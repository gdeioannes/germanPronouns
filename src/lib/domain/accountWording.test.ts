import { describe, expect, it } from 'vitest';
import { accountSpanishKeys, accountT } from './accountWording';

// The sign-in components give accountT() their English text; a string the
// Spanish table lacks would show in English to a learner of the English
// course. Every f('…') call is read from the source and looked up, and so
// is every sentence state/account can report.
const sources = import.meta.glob(['/src/lib/components/{AccountCard,SignInSheet}.svelte', '/src/routes/signin/+page.svelte'], {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;
const accountState = import.meta.glob('/src/lib/state/account.svelte.ts', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** A quoted string, single or double, with its text in group 2. */
const QUOTED = `(['"])((?:\\\\.|(?!\\1).)*)\\1`;
const unescape = (s: string) => s.replace(/\\(.)/g, '$1');

/** The literal texts given to f(…). */
function called(source: string): string[] {
	return [...source.matchAll(new RegExp(`\\bf\\(\\s*${QUOTED}`, 'g'))].map((m) => unescape(m[2]));
}

/** The literal sentences a function returns. */
function returned(source: string): string[] {
	return [...source.matchAll(new RegExp(`return ${QUOTED};`, 'g'))].map((m) => unescape(m[2]));
}

describe('signing in, in Spanish for the English course', () => {
	it('leaves everyone else in English', () => {
		const f = accountT(false);
		expect(f('Sign in')).toBe('Sign in');
		expect(f('Check {address} for a sign-in link.', { address: 'a@b.c' })).toBe('Check a@b.c for a sign-in link.');
	});

	it('speaks Spanish to a learner of the English course', () => {
		const f = accountT(true);
		expect(f('Sign in')).toBe('Iniciar sesión');
		expect(f('Check {address} for a sign-in link.', { address: 'a@b.c' })).toContain('a@b.c');
		expect(f('{n} minutes ago', { n: 5 })).toBe('hace 5 minutos');
	});

	it('has Spanish for every text the sign-in components show', () => {
		const have = new Set(accountSpanishKeys());
		const missing: string[] = [];
		let seen = 0;
		expect(Object.keys(sources).length).toBe(3);
		for (const [file, source] of Object.entries(sources)) {
			for (const key of called(source)) {
				seen++;
				if (!have.has(key)) missing.push(`${file}: ${key}`);
			}
		}
		expect(seen).toBeGreaterThan(30);
		expect(missing).toEqual([]);
	});

	it('has Spanish for every failure the account can report', () => {
		const have = new Set(accountSpanishKeys());
		const source = Object.values(accountState)[0];
		const start = source.indexOf('function describe(');
		expect(start).toBeGreaterThan(0);
		const sentences = returned(source.slice(start));
		expect(sentences.length).toBeGreaterThanOrEqual(8);
		for (const s of sentences) expect(have.has(s), s).toBe(true);
		expect(have.has('That link is not a sign-in link. Ask for a new one.')).toBe(true);
	});

	it('has Spanish for the reasons the forum gives for signing in', () => {
		const have = new Set(accountSpanishKeys());
		for (const r of ['One email, no password.', 'Sign in to post on the forum and to be told when someone replies.', 'Sign in to reply on the forum.']) expect(have.has(r), r).toBe(true);
	});
});
