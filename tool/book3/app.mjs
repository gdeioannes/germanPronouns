#!/usr/bin/env node
// The printed German books, page by page, for the app's chapter pages
// (src/lib/domain/bookStudy.ts printedParts): which exercises stand on each printed
// page, the number each prints with, and every new exercise in a form the app can check.
//
//   node tool/book3/app.mjs --from <folder with <Level[.lang]>/layout.json and appx.json>
//
// Those two files are written by build.mjs after its fitting pass (`--no-pdf` makes them
// in seconds, without a print). Run this again after every reprint: the numbers and the
// pages move when an exercise is added or a page is fitted differently.
//
// Writes assets/content/book3/app/<level>[.<lang>].json:
//   { "<chapter id>": [ { p: printed page, name: story | rule1 | … | end,
//                         ex: [ { n, id }            one of the book's own exercises, by the id the app knows it by
//                             | { n, key, ex } ] } ] }   a new one; ex: null when only paper can check it
// ids: lesen-<i>, grammatik-<i>, alltag-<i>, uebung-<i> (the i-th practice exercise; the one
// after the last is the Bilder-Check), mehr-<i>; all 1-based.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/\\/g, '/');
const args = process.argv.slice(2); const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const from = flag('--from', '').replace(/\\/g, '/').replace(/\/$/, '');
if (!from) { console.error('--from <folder> is needed'); process.exit(1); }

const problems = []; let own = 0, fresh = 0, paper = 0, files = 0;
mkdirSync(`${root}assets/content/book3/app`, { recursive: true });
for (const dir of readdirSync(from).sort()) {
	const m = /^([ABC][12]\.[12])(?:\.(tr|ar|uk|fr|es))?$/.exec(dir);
	if (!m || !existsSync(`${from}/${dir}/layout.json`)) continue;
	if (!existsSync(`${from}/${dir}/appx.json`)) { problems.push(`${dir}: no appx.json (built before build.mjs wrote it: build again with --no-pdf)`); continue; }
	const [, level, lang] = m; const stem = level.toLowerCase().replace('.', '_');
	const book = JSON.parse(readFileSync(`${root}assets/content/book2/de_cert_a1/${stem}.json`, 'utf8'));
	const layout = JSON.parse(readFileSync(`${from}/${dir}/layout.json`, 'utf8'));
	const appx = new Map(JSON.parse(readFileSync(`${from}/${dir}/appx.json`, 'utf8')).map((e) => [`${e.ch}/${e.was}`, e]));
	const out = {};
	for (const c of book.chapters) {
		const seen = new Set(); let next = 1;
		// the opening spread carries no chapter attribute: the page's name does ("3.opener")
		out[c.id] = layout.filter((p) => p.name.split('.')[0] === String(c.n)).map((p) => ({
			p: p.p, name: p.name.split('.')[1],
			ex: p.ex.map((e) => {
				if (e.n !== next++) problems.push(`${dir} ${c.id}: exercise numbers are not 1..N at ${e.n}`);
				const a = appx.get(`${c.n}/${e.was}`);
				if (!a) { problems.push(`${dir} ${c.id} ${e.n} "${e.title}": the generator wrote no entry for it`); return { n: e.n, key: `x-${e.was}`, ex: null }; }
				if (!('ex' in a)) {
					if (!a.id) problems.push(`${dir} ${c.id} ${e.n} "${e.title}": one of the book's own exercises, and no id for it`);
					else if (seen.has(a.id)) problems.push(`${dir} ${c.id} ${e.n} "${e.title}": ${a.id} is printed twice`);
					seen.add(a.id); own++; return { n: e.n, id: a.id };
				}
				const key = a.i >= 0 ? `neu-${a.i + 1}` : `auto-${a.src}`;
				if (seen.has(key)) problems.push(`${dir} ${c.id} ${e.n}: ${key} twice`);
				seen.add(key); a.ex ? fresh++ : paper++;
				return { n: e.n, key, ex: a.ex ?? { title: e.title, instruction: e.ins, kind: 'paper' } };
			})
		}));
		// every exercise the app's chapter page knows must be printed (or the page would lose it)
		const want = [...(c.reading?.tasks ?? []).map((_, i) => `lesen-${i + 1}`), ...(c.grammar ?? []).slice(0, 2).flatMap((g, i) => (g.check ? [`grammatik-${i + 1}`] : [])), ...(c.document?.tasks ?? []).map((_, i) => `alltag-${i + 1}`), ...Array.from({ length: (c.practise ?? []).length + 1 }, (_, i) => `uebung-${i + 1}`), ...(c.more ? [c.more.use, c.more.recall, c.more.write?.task].flatMap((e, i) => (e ? [`mehr-${i + 1}`] : [])) : [])];
		for (const id of want) if (!seen.has(id)) problems.push(`${dir} ${c.id}: ${id} is in the book's content and not printed`);
	}
	writeFileSync(`${root}assets/content/book3/app/${stem}${lang ? `.${lang}` : ''}.json`, JSON.stringify(out) + '\n'); files++;
}
console.log(`${files} files: ${own} of the books' own exercises, ${fresh} new ones the app checks, ${paper} only paper can check`);
for (const p of problems.slice(0, 40)) console.log('  ' + p);
if (problems.length > 40) console.log(`  … and ${problems.length - 40} more`);
process.exit(problems.length || !files ? 1 : 0);
