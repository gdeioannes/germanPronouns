#!/usr/bin/env node
// Translates the German course's changelog (src/lib/content/changelog.ts) into
// the second languages: assets/content/<lang>/changelog.json, read by
// src/lib/i18n/changelog.svelte.ts.
//
//   node tool/changelog-i18n.mjs                            what each language is missing
//   node tool/changelog-i18n.mjs --lang tr --out todo.json  entries to translate (new or edited); --max 20
//   node tool/changelog-i18n.mjs --lang tr --in done.json   checks and merges the translated file
//
// A todo file is { "<key>": { title, items, link? } } in English; the done file
// is the same with the values translated, keys untouched.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const LANGS = ['tr', 'ar', 'uk', 'fr', 'es'];
const SINCE = '2026-11-01';
const arg = (n) => (process.argv.includes(`--${n}`) ? process.argv[process.argv.indexOf(`--${n}`) + 1] : undefined);

const src = readFileSync('src/lib/content/changelog.ts', 'utf8');
const at = src.indexOf('= [', src.indexOf('export const changelog: ChangelogEntry[]')) + 2;
const all = new Function('tk', 'ENGLISH', `return ${src.slice(at, src.lastIndexOf('];') + 1)}`)((s) => s, 'en_cert_a1');
const entries = all.filter((e) => e.course !== 'en_cert_a1' && e.date >= SINCE);

const key = (e) => `${e.date}|${e.title}`;
function stamp(e) {
	let h = 0x811c9dc5;
	for (const c of JSON.stringify([e.title, e.items, e.link?.label ?? ''])) h = Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0;
	return h.toString(36);
}
const file = (l) => `assets/content/${l}/changelog.json`;
const read = (l) => (existsSync(file(l)) ? JSON.parse(readFileSync(file(l), 'utf8')) : {});
const todo = (l) => {
	const have = read(l);
	return entries.filter((e) => have[key(e)]?.of !== stamp(e));
};

const numbers = (s) => (s.replace(/(?<!\.)(\d)[., \u00a0\u202f](?=\d{3}(?!\d))/g, '$1').match(/\d+/g) ?? []).sort().join(' ');

const lang = arg('lang');
if (!lang) {
	for (const l of LANGS) console.log(`${l}: ${todo(l).length} of ${entries.length} entries to translate`);
} else if (!LANGS.includes(lang)) {
	throw new Error(`--lang must be one of ${LANGS.join(', ')}`);
} else if (arg('in')) {
	const done = JSON.parse(readFileSync(arg('in'), 'utf8'));
	const byKey = new Map(entries.map((e) => [key(e), e]));
	const texts = read(lang);
	let bad = 0;
	for (const [k, x] of Object.entries(done)) {
		const e = byKey.get(k);
		const wrong = !e ? 'no such entry' : x.items?.length !== e.items.length ? `${x.items?.length} items, English has ${e.items.length}` : !x.title || x.items.some((i) => !i?.trim()) ? 'empty text' : !!e.link !== !!x.link ? 'link label missing or extra' : null;
		if (wrong) {
			bad++;
			console.log(`NOT MERGED ${k}: ${wrong}`);
			continue;
		}
		e.items.forEach((en, i) => {
			if (numbers(en) !== numbers(x.items[i])) console.log(`numbers differ, ${k} [${i}]: ${numbers(en)} / ${numbers(x.items[i])}`);
		});
		texts[k] = { of: stamp(e), title: x.title, items: x.items, ...(x.link ? { link: x.link } : {}) };
	}
	// In the order of the English list; an entry that is gone drops out.
	const out = Object.fromEntries(entries.filter((e) => texts[key(e)]).map((e) => [key(e), texts[key(e)]]));
	writeFileSync(file(lang), JSON.stringify(out, null, '\t') + '\n');
	console.log(`${file(lang)}: ${Object.keys(out).length} of ${entries.length} entries${bad ? `, ${bad} refused` : ''}`);
} else {
	const list = todo(lang).slice(0, Number(arg('max') ?? Infinity));
	const out = Object.fromEntries(list.map((e) => [key(e), { title: e.title, items: e.items, ...(e.link ? { link: e.link.label } : {}) }]));
	if (!arg('out')) throw new Error('--out <file> or --in <file>');
	writeFileSync(arg('out'), JSON.stringify(out, null, '\t') + '\n');
	console.log(`${list.length} entries → ${arg('out')}`);
}
