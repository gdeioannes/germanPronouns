#!/usr/bin/env node
// Checks the new exercises of a level (tool/book3/extra/<level>/<chapter>.json) against WRITING.md:
// shapes, the set, answers that can be checked by machine, and German words not yet taught (warnings).
//   node tool/book3/check-extra.mjs --level A1.2 [--chapters id,id]
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/\\/g, '/');
const args = process.argv.slice(2); const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const LEVEL = flag('--level', 'A1.1'); const only = flag('--chapters', '').split(',').filter(Boolean);
const LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2.1', 'C2.2'];
const file = (l) => `${root}assets/content/book2/de_cert_a1/${l.toLowerCase().replace('.', '_')}.json`;
const book = JSON.parse(readFileSync(file(LEVEL), 'utf8'));
const german = !!book.chapters[0].german;
const tokens = (s) => (String(s).toLowerCase().match(/[a-zäöüß]+/g) ?? []);
const strings = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') for (const k in o) strings(o[k], out); return out; };
// everything the lower levels print is known
const known = new Set(['maya', 'lena', 'max', 'huber', 'frau', 'herr']);
for (const l of LEVELS.slice(0, LEVELS.indexOf(LEVEL))) for (const s of strings(JSON.parse(readFileSync(file(l), 'utf8')))) for (const t of tokens(s)) known.add(t);
if (LEVEL === 'A1.1' || true) { const x = `${root}tool/book3/extra.mjs`; for (const t of tokens(readFileSync(x, 'utf8'))) if (LEVEL !== 'A1.1') known.add(t); }
let errors = 0, warnings = 0;
const dir = `${root}tool/book3/extra/${LEVEL.toLowerCase().replace('.', '_')}/`;
const AT = ['story', 'rule1', 'rule2', 'a', 'b', 'doc', 'words', 'end'];
for (const c of book.chapters) {
	for (const s of strings(c)) for (const t of tokens(s)) known.add(t); // this chapter and all before it
	if (only.length && !only.includes(c.id)) continue;
	const f = `${dir}${c.id}.json`;
	if (!existsSync(f)) { console.log(`\n== ${c.id}: no file`); if (only.length) errors++; continue; }
	let j; try { j = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { console.log(`\n== ${c.id}: ERROR not JSON: ${e.message}`); errors++; continue; }
	const E = []; const W = []; const err = (i, m) => E.push(`#${i + 1} ${m}`);
	const X = j.extra ?? [];
	if (!Array.isArray(X) || X.length < 11 || X.length > 15) E.push(`wants about 13 exercises, has ${X.length ?? 0}`);
	for (const r of ['rule1', 'rule2']) for (const k of j.place?.[r] ?? []) if (!Number.isInteger(k) || k < 0 || k >= c.practise.length) E.push(`place.${r}: no practice exercise ${k} (there are ${c.practise.length})`);
	const both = (j.place?.rule1 ?? []).filter((k) => (j.place?.rule2 ?? []).includes(k)); if (both.length) E.push(`place: exercise ${both} is under both rules`);
	if (!j.place) E.push('no "place"');
	const kinds = X.map((e) => e.kind);
	for (const need of german ? ['order', 'bank', 'chat', 'match', 'cross', 'say'] : ['order', 'build', 'bank', 'odd', 'chat', 'cross', 'say']) if (!kinds.includes(need)) E.push(`the set wants a "${need}" exercise`);
	if (!X.some((e) => e.kind === 'gaps' && e.model)) E.push('the set wants free writing (gaps with "model") at the end');
	X.forEach((e, i) => {
		const req = (...ks) => { for (const k of ks) if (e[k] === undefined) err(i, `${e.kind}: "${k}" missing`); return ks.every((k) => e[k] !== undefined); };
		if (!AT.includes(e.at)) err(i, `at "${e.at}"?`);
		if (!e.title || !e.instruction) err(i, 'title or instruction missing');
		if (/\b(tap|click|type|tippe?|klick)/i.test(`${e.instruction}`)) err(i, `screen word in the instruction: ${e.instruction}`);
		if (/[—–]/.test(e.instruction ?? '')) err(i, 'long dash in the instruction');
		if (german && /\b(the|and|write|your|with|each|sentence|word)\b/i.test(`${e.instruction} ${e.title}`)) err(i, `English in a German-first book: ${e.instruction}`);
		const answers = [];
		switch (e.kind) {
			case 'order': if (req('lines') && (e.lines.length < 5 || e.lines.length > 8)) err(i, `order: ${e.lines.length} lines`); break;
			case 'grid': if (req('head', 'rows')) { if (e.head.length > 5) err(i, 'grid: more than 5 columns'); if (e.rows.some((r) => !Array.isArray(r) || r.length !== e.head.length)) err(i, 'grid: a row is not as wide as the head'); const gaps = e.rows.flat().filter((x) => typeof x === 'object'); if (gaps.length < 3) err(i, 'grid: fewer than 3 empty cells'); if (gaps.some((g) => typeof g.a !== 'string')) err(i, 'grid: an empty cell needs { "a": "answer" }'); } break;
			case 'series': if (req('items')) for (const it of e.items) if (!Array.isArray(it.seq) || !it.answer) err(i, 'series: item needs seq and answer'); break;
			case 'build': if (req('items')) { if (e.items.length < 4) err(i, 'build: fewer than 4 items'); for (const it of e.items) { const a = tokens(it.answer).sort().join(' '), t = tokens((it.tiles ?? []).join(' ')).sort().join(' '); if (a !== t) err(i, `build: tiles do not make the answer: ${it.answer}`); if ((it.tiles ?? []).join(' ') === it.answer.replace(/([.?!,])/g, ' $1').replace(/\s+/g, ' ').trim()) err(i, `build: tiles are not shuffled: ${it.answer}`); answers.push(it.answer); } } break;
			case 'bank': if (req('bank', 'text', 'answers')) { const n = (e.text.match(/\{\d\}/g) ?? []).length; if (n !== e.answers.length || n > 9) err(i, `bank: ${n} gaps, ${e.answers.length} answers (at most 9)`); for (let k = 1; k <= n; k++) if (!e.text.includes(`{${k}}`)) err(i, `bank: gap {${k}} missing`); for (const a of e.answers) if (!e.bank.includes(a)) err(i, `bank: "${a}" is not in the box`); if (new Set(e.answers).size !== e.answers.length && e.bank.length < e.answers.length) err(i, 'bank: an answer is used twice but is in the box once'); } break;
			case 'odd': if (req('items')) for (const it of e.items) { if (it.words?.length !== 4) err(i, 'odd: a row needs 4 words'); if (!it.words?.includes(it.answer)) err(i, `odd: answer "${it.answer}" is not in its row`); } break;
			case 'chat': if (req('me', 'lines', 'items')) { if (!e.lines.some((l) => l.who === e.me)) err(i, `chat: nobody is "${e.me}"`); if (e.items.some((x) => typeof x.answer !== 'boolean')) err(i, 'chat: answers are true/false'); if (e.items.every((x) => x.answer === e.items[0].answer)) err(i, 'chat: all statements have the same answer'); } break;
			case 'label': if (req('count') && c.opener.labels.length < 8) err(i, 'label: the photo has fewer than 8 words'); break;
			case 'cross': if (req('words')) { if (e.words.length < 7) err(i, 'cross: fewer than 7 words'); for (const w of e.words) { if (!/^[A-Za-zÄÖÜäöüß]{3,11}$/.test(w.de ?? '')) err(i, `cross: "${w.de}" must be one word of 3–11 letters`); if (w.image ? !existsSync(`${root}static/img/${w.image}.webp`) : !w.cue) err(i, `cross: "${w.de}" needs an existing image or a cue`); if (german && w.image) err(i, 'cross: German-first books use cues, not pictures'); if (w.cue && tokens(w.cue).includes((w.de ?? '').toLowerCase())) err(i, `cross: the cue contains the answer "${w.de}"`); } if (new Set(e.words.map((w) => w.de)).size !== e.words.length) err(i, 'cross: a word twice'); } break;
			case 'form': if (req('text', 'fields')) for (const x of e.fields) if (!x.label || !x.answer) err(i, 'form: a field needs label and answer'); break;
			case 'write': if (req('items')) { if (e.items.length < 4) err(i, 'write: fewer than 4 items'); for (const it of e.items) { if (!it.prompt || !it.answer) err(i, 'write: item needs prompt and answer'); else { if (it.prompt.trim() === it.answer.trim()) err(i, `write: prompt equals answer: ${it.prompt}`); answers.push(it.answer); } } } break;
			case 'match': if (req('left', 'right', 'answers')) { if (e.left.length !== e.right.length || [...e.answers].sort().join() !== e.right.map((_, k) => k).join()) err(i, 'match: answers must pair every left item with a different right item'); if (e.answers.every((a, k) => a === k)) err(i, 'match: the right column is not shuffled'); } break;
			case 'say': if (req('items')) for (const it of e.items) if (!it.cue || !it.answer) err(i, 'say: item needs cue and answer'); break;
			case 'gaps': if (req('items')) { const free = e.items.every((x) => !x.answer); if (free && !e.model) err(i, 'gaps: free writing needs "model"'); if (!free) for (const it of e.items) { if (!it.answer) err(i, 'gaps: mixed free and closed items'); else answers.push(it.answer); } } break;
			case 'circle': if (req('items')) for (const it of e.items) if (!it.options?.includes(it.answer)) err(i, `circle: answer "${it.answer}" is not among the options`); break;
			case 'sort': if (req('words', 'columns', 'answers')) { if (e.answers.length !== e.words.length || e.answers.some((a) => a < 0 || a >= e.columns.length)) err(i, 'sort: one column index per word'); } break;
			case 'scramble': case 'search': case 'receipt': case 'draw': break;
			default: err(i, `kind "${e.kind}" is not in the table`);
		}
		for (const a of answers) if (a.length > 5 && (e.instruction ?? '').includes(a)) err(i, `the instruction contains an answer: ${a}`);
		// German words not printed in the book so far
		const skip = new Set(['at', 'kind', 'title', 'instruction', 'image', 'me', 'who', 'label', 'own', 'frame']);
		if (!german) { if (e.kind === 'say') skip.add('cue'); if (e.notGerman) skip.add('prompt'); if (e.kind === 'cross') skip.add('cue'); if (e.kind === 'grid') skip.add('head'); }
		const walk = (o, k) => { if (typeof o === 'string') { if (!skip.has(k)) for (const t of tokens(o)) if (t.length > 2 && !known.has(t)) W.push(`#${i + 1} ${e.kind}: ${t}`); } else if (o && typeof o === 'object') for (const q in o) walk(o[q], Array.isArray(o) ? k : q); };
		walk(e, '');
	});
	const uw = [...new Set(W)];
	console.log(`\n== ${c.id}: ${X.length} exercises, ${E.length} errors, ${uw.length} words not seen before`);
	for (const m of E) console.log('  ERROR ' + m);
	if (uw.length) console.log('  WARNING not taught so far? ' + uw.join(' · '));
	errors += E.length; warnings += uw.length;
}
console.log(`\n${LEVEL}: ${errors} errors, ${warnings} warnings`);
