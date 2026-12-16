// The German course's changelog in the second languages. The English list
// (content/changelog.ts) stays the source; each language has one file:
//
//   assets/content/<tr|ar|uk|fr|es>/changelog.json
//     { "<date>|<English title>": { of, title, items, link? } }
//
// `of` is the stamp of the English it was translated from: an entry edited
// since then falls back to English, and changelog.test.ts fails until it is
// translated again (tool/changelog-i18n.mjs does both steps). Entries dated
// before TRANSLATED_SINCE were never translated and stay English.

import type { ChangelogEntry } from '$lib/content/changelog';
import { arabicContent } from './bidi';
import { lang, type LocalLang } from './lang.svelte';

/** The oldest day whose entries are in every language. */
export const TRANSLATED_SINCE = '2026-11-01';

export type ChangelogText = { of: string; title: string; items: string[]; link?: string };
export type ChangelogTexts = Record<string, ChangelogText>;
/** An entry as a page shows it; `english` marks one left untranslated. */
export type ShownEntry = ChangelogEntry & { english?: boolean };

export const entryKey = (e: ChangelogEntry) => `${e.date}|${e.title}`;

/** A short stamp of an entry's English words (FNV-1a); the same sum is in tool/changelog-i18n.mjs. */
export function entryStamp(e: ChangelogEntry): string {
	let h = 0x811c9dc5;
	for (const c of JSON.stringify([e.title, e.items, e.link?.label ?? ''])) {
		h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193) >>> 0;
	}
	return h.toString(36);
}

/** The entries with every text that still matches its English. Pure (tested). */
export function translateEntries(entries: ChangelogEntry[], texts: ChangelogTexts): ShownEntry[] {
	return entries.map((e) => {
		const x = texts[entryKey(e)];
		if (!x || x.of !== entryStamp(e)) return { ...e, english: true };
		return { ...e, title: x.title, items: x.items, link: e.link && { ...e.link, label: x.link ?? e.link.label } };
	});
}

const files = import.meta.glob<{ default: ChangelogTexts }>('$content/*/changelog.json');
const loaded = $state<Partial<Record<LocalLang, ChangelogTexts>>>({});

const direct = (x: ChangelogText): ChangelogText => ({
	...x,
	title: arabicContent(x.title),
	items: x.items.map(arabicContent),
	link: x.link && arabicContent(x.link)
});

/** Fetches a language's texts (the page's load waits for it, so the first paint is translated). */
export async function loadChangelog(l: LocalLang | null = lang.local): Promise<void> {
	if (!l || loaded[l]) return;
	const path = Object.keys(files).find((p) => p.endsWith(`/${l}/changelog.json`));
	if (!path) return;
	const texts = (await files[path]()).default;
	loaded[l] = l === 'ar' ? Object.fromEntries(Object.entries(texts).map(([k, x]) => [k, direct(x)])) : texts;
}

/** The entries in the learner's language. Reactive. */
export function changelogInLang(entries: ChangelogEntry[]): ShownEntry[] {
	const l = lang.local;
	return l ? translateEntries(entries, loaded[l] ?? {}) : entries;
}
