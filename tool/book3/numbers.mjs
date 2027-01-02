#!/usr/bin/env node
// The number each exercise carries in the printed book (book3 numbers a chapter's
// exercises 1..N through all its pages), for the exercises the app's chapter page
// checks (domain/bookStudy chapterParts). That page was laid out like the book
// before the January 2027 redesign and numbered per page; it shows this number
// first and its own after it, so a reader of either edition finds the exercise.
//
//   node tool/book3/numbers.mjs --from <folder with <Level>/book.html of a finished build>
//
// Writes assets/content/book3/numbers.json: level → chapter id → exercise id → number.
// Exercise ids: lesen-<i>, grammatik-<i>, alltag-<i>, uebung-<i> (the i-th practice
// exercise, whichever practice page holds it), mehr-<i>; all 1-based.
// Run it again after every reprint: the numbers move when exercises are added.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/\\/g, '/');
const args = process.argv.slice(2); const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const from = flag('--from', '').replace(/\\/g, '/').replace(/\/$/, '');
if (!from) { console.error('--from <folder> is needed'); process.exit(1); }
const LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2.1', 'C2.2'];
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const text = (s) => unesc(String(s ?? '').replace(/<[^>]+>/g, ' ')).replace(/\*/g, '').replace(/\s+/g, ' ').trim();
const norm = (s) => text(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const out = {}; let matched = 0, missed = 0; const problems = []; const doubts = [];
for (const level of LEVELS) {
	const html = `${from}/${level}/book.html`;
	if (!existsSync(html)) { problems.push(`${level}: no ${html}`); continue; }
	const h = readFileSync(html, 'utf8').replace(/<svg[\s\S]*?<\/svg>/g, '');
	const book = JSON.parse(readFileSync(`${root}assets/content/book2/de_cert_a1/${level.toLowerCase().replace('.', '_')}.json`, 'utf8'));
	// chapter number → its printed exercises, in print order
	const printed = new Map();
	for (const page of h.split(/(?=<div class="page )/).slice(1)) {
		const ch = /^<div class="page [^"]*"[^>]*data-name="(\d+)\.\w+"/.exec(page)?.[1];
		if (!ch) continue;
		for (const s of page.split(/(?=<section class="ex )/).slice(1)) {
			const n = /^<section class="ex [^"]*" data-n="(\d+)"/.exec(s)?.[1];
			if (!n) continue;
			const list = printed.get(+ch) ?? printed.set(+ch, []).get(+ch);
			if (list.some((e) => e.n === +n)) continue;
			list.push({ n: +n, title: norm(/<span class="t">([\s\S]*?)<\/span>/.exec(s)?.[1]), ins: norm(/<p class="ins">([\s\S]*?)<\/p>/.exec(s)?.[1]), used: false });
		}
	}
	// chapter number → exercise number → its line in the answer key
	const keyOf = new Map();
	for (const m of h.matchAll(/<div class="key[^"]*" data-ch="(\d+)"[^>]*>([\s\S]*?)<\/div>/g)) {
		const k = keyOf.get(+m[1]) ?? keyOf.set(+m[1], new Map()).get(+m[1]);
		for (const x of m[2].matchAll(/<span data-n="(\d+)"><b>\d+<\/b>([\s\S]*?)<\/span>/g)) if (!k.has(+x[1])) k.set(+x[1], new Set(norm(x[2]).split(' ')));
	}
	const answers = (o, acc = []) => { if (o && typeof o === 'object') for (const k in o) { if ((k === 'answer' || k === 'answers' || k === 'model') && typeof o[k] !== 'object') acc.push(String(o[k])); else if (k === 'answers' && Array.isArray(o[k])) acc.push(o[k].join(' ')); else answers(o[k], acc); } return acc; };
	out[level] = {};
	for (const c of book.chapters) {
		const P = printed.get(c.n) ?? []; const map = (out[level][c.id] = {});
		const want = [];
		(c.reading?.tasks ?? []).forEach((e, i) => want.push([`lesen-${i + 1}`, e]));
		(c.grammar ?? []).slice(0, 2).forEach((g, i) => g.check && want.push([`grammatik-${i + 1}`, { ...g.check, title: `Mini-Check ${i + 1}` }]));
		(c.document?.tasks ?? []).forEach((e, i) => want.push([`alltag-${i + 1}`, e]));
		(c.practise ?? []).forEach((e, i) => want.push([`uebung-${i + 1}`, e]));
		// the picture check the app appends to the practice exercises (book2.ts practiseOf) is the printed Bilder-Check
		want.push([`uebung-${(c.practise ?? []).length + 1}`, { title: 'Bilder-Check' }]);
		if (c.more) [c.more.use, c.more.recall, c.more.write?.task].forEach((e, i) => e && want.push([`mehr-${i + 1}`, e]));
		for (const [id, e] of want) {
			const t = norm(e.title), ins = norm(e.instruction);
			// the same title and instruction; then the same title alone; an exercise is only taken once
			// among several with that title (a chapter prints "Finde den Fehler" up to three times), the one whose key holds this exercise's answers
			const words = norm(answers(e).join(' ')).split(' ').filter(Boolean);
			const share = (p) => { const k = keyOf.get(c.n)?.get(p.n); return k && words.length ? words.filter((w) => k.has(w)).length / words.length : 0; };
			const best = (list) => list.sort((x, y) => share(y) - share(x))[0];
			const same = P.filter((p) => !p.used && p.title === t && p.ins === ins), byTitle = P.filter((p) => !p.used && p.title === t), byIns = P.filter((p) => !p.used && ins && p.ins === ins);
			const hit = best(same) ?? best(byTitle) ?? best(byIns);
			if (hit && byTitle.length > 1 && words.length > 2 && share(hit) < 0.5) doubts.push(`${level} ${c.id} ${id} "${e.title}" → ${hit.n}: only ${Math.round(share(hit) * 100)}% of its answers are in that key line`);
			if (hit) { hit.used = true; map[id] = hit.n; matched++; } else { missed++; problems.push(`${level} ${c.id} ${id} "${e.title}": not found in the printed chapter`); }
		}
	}
}
mkdirSync(`${root}assets/content/book3`, { recursive: true });
writeFileSync(`${root}assets/content/book3/numbers.json`, JSON.stringify({ _comment: 'Printed exercise numbers of the German books (tool/book3/numbers.mjs). Rebuild after every reprint.', levels: out }, null, '\t') + '\n');
console.log(`${matched} exercises numbered, ${missed} not found`);
for (const p of problems.slice(0, 40)) console.log('  ' + p);
if (doubts.length) console.log(`${doubts.length} to look at (a title printed more than once, and the key does not settle which):`);
for (const p of doubts) console.log('  ' + p);
process.exit(missed || problems.length ? 1 : 0);
