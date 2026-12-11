import { describe, expect, it } from 'vitest';
import { FORUM_CATEGORIES, STATUS_LABELS } from './forum';
import { agoEs, englishTopic, forumSpanishKeys, forumT, inRoom, moreLangsLabel, repliesLabel, roomCourse } from './forumWording';

// The forum pages give forumT() their English text; a string the Spanish
// table lacks would show in English in the English course's room. Every
// f('…') call in the pages is read from the source and looked up.
const sources = import.meta.glob(['/src/routes/forum/**/*.svelte', '/src/lib/components/forum/{ThreadRow,PostingAs}.svelte'], {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

function called(source: string): string[] {
	const out: string[] = [];
	for (const m of source.matchAll(/\bf\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) {
		out.push((m[1] ?? m[2]).replace(/\\(['"])/g, '$1'));
	}
	return out;
}

describe('the forum in two rooms', () => {
	it('files a topic in the English room only when its course says so', () => {
		expect(englishTopic({ courseId: 'en_cert_a1' })).toBe(true);
		expect(englishTopic({ courseId: 'de_cert_a1' })).toBe(false);
		expect(englishTopic({})).toBe(false);
		expect(inRoom({ courseId: 'en_cert_a1' }, true)).toBe(true);
		expect(inRoom({ courseId: 'en_cert_a1' }, false)).toBe(false);
		expect(inRoom({}, false)).toBe(true);
		expect(inRoom({ courseId: 'de_cert_a1' }, true)).toBe(false);
	});

	it('marks hand-written topics in the English room, and leaves the German room as it was', () => {
		expect(roomCourse(true)).toBe('en_cert_a1');
		expect(roomCourse(false)).toBeUndefined();
	});

	it('leaves the German room in English', () => {
		const f = forumT(false);
		expect(f('New topic')).toBe('New topic');
		expect(f(', last by {name}', { name: 'Ana' })).toBe(', last by Ana');
	});

	it('reads the English room in Spanish', () => {
		const f = forumT(true);
		expect(f('New topic')).toBe('Nuevo tema');
		expect(f(', last by {name}', { name: 'Ana' })).toBe(', la última de Ana');
		expect(repliesLabel(1, true)).toBe('1 respuesta');
		expect(repliesLabel(3, true)).toBe('3 respuestas');
		expect(repliesLabel(1, false)).toBe('1 reply');
		expect(moreLangsLabel(2, true)).toBe('2 temas más en otros idiomas.');
		expect(agoEs(1000, 1000 + 5 * 60_000)).toBe('hace 5 min');
		expect(agoEs(1000, 1000 + 3 * 86_400_000)).toBe('hace 3 días');
	});

	it('has Spanish for every text the forum pages show', () => {
		const have = new Set(forumSpanishKeys());
		const missing: string[] = [];
		expect(Object.keys(sources).length).toBeGreaterThanOrEqual(5);
		for (const [file, source] of Object.entries(sources)) {
			for (const key of called(source)) if (!have.has(key)) missing.push(`${file}: ${key}`);
		}
		expect(missing).toEqual([]);
	});

	it('has Spanish for the boards and the states', () => {
		const have = new Set(forumSpanishKeys());
		for (const c of FORUM_CATEGORIES) {
			expect(have.has(c.label), c.label).toBe(true);
			expect(have.has(c.blurb), c.blurb).toBe(true);
		}
		for (const s of Object.values(STATUS_LABELS)) {
			expect(have.has(s), s).toBe(true);
			expect(have.has(s.toLowerCase()), s.toLowerCase()).toBe(true);
		}
	});
});
