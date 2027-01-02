#!/usr/bin/env node
// Design study for the next book layout: prints chapters of Deutsch A1.1 from the book's own
// content (assets/content/book2) plus the new exercises in extra.mjs, as a stand-alone PDF.
// It does not touch the published book (Book2.svelte, static/books).
//   node tool/book3/build.mjs --out <dir> [--chapters 1-4] [--pdf <file>]
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import QRCode from 'qrcode';
import puppeteer from 'puppeteer-core';
import { UI } from './strings.mjs';
import { EXTRA as EXTRA_A11, PLACE as PLACE_A11 } from './extra.mjs';
import { FIXES } from './fixes.mjs';
import { CSS } from './style.mjs';
import { readLayout } from './layout.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/\\/g, '/');
const args = process.argv.slice(2);
const THEME = (await import('./themes.mjs')).THEMES[args[args.indexOf('--theme') + 1]] ?? '';
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const out = flag('--out', `${root}tool/book3/out`).replace(/\\/g, '/');
const [c0, c1] = flag('--chapters', '1-4').split('-').map(Number);
mkdirSync(out, { recursive: true });

const LEVEL = flag('--level', 'A1.1');
// The edition, as the site lists it ("Ed. 8"): printed in every page footer, on the cover and in the imprint, so a reader with
// a single printed page can tell which PDF it came from. The number is read from --edition ("8. Auflage, Januar 2027").
const ED_LINE = flag('--edition', 'Entwurf · Januar 2027');
const ED_N = /^(\d+)\./.exec(ED_LINE)?.[1];
const ED_MARK = ED_N ? `Ed. ${ED_N}` : 'Entwurf';
const BOOK_MARK = `Deutsch ${LEVEL} · ${ED_MARK}`;
// the new exercises: A1.1 chapters 1-4 in extra.mjs, every other chapter in extra/<level>/<chapter id>.json ({ extra: [...], place: { rule1: [i], rule2: [i] } })
const EXTRA = LEVEL === 'A1.1' ? { ...EXTRA_A11 } : {}, PLACE = LEVEL === 'A1.1' ? { ...PLACE_A11 } : {};
{ const dir = new URL('./extra/' + LEVEL.toLowerCase().replace('.', '_') + '/', import.meta.url); if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.json')) { const j = JSON.parse(readFileSync(new URL(f, dir), 'utf8')); EXTRA[f.slice(0, -5)] = j.extra; if (j.place) PLACE[f.slice(0, -5)] = j.place; } }
let bookText = readFileSync(`${root}assets/content/book2/de_cert_a1/${LEVEL.toLowerCase().replace('.', '_')}.json`, 'utf8').replace(/\r\n/g, '\n');
if (LEVEL === 'A1.1') for (const [a, b] of FIXES) { if (!bookText.includes(a)) console.log('fix not found:', a.slice(0, 60)); bookText = bookText.split(a).join(b); }
const book = JSON.parse(bookText);
// --lang tr|ar|uk|fr|es: the reader's language, from the same overlays the site uses (pairs [English, translation] by path,
// applied only while the English there is still the English that was translated; word glosses go through the text map).
const LANG = flag('--lang', 'en');
if (LANG !== 'en') {
	const ov = JSON.parse(readFileSync(`${root}assets/content/${LANG}/de_cert_a1/${LEVEL.toLowerCase().replace('.', '_')}.json`, 'utf8'));
	let hit = 0, stale = 0; const staleList = [];
	for (const c of book.chapters) {
		for (const [path, [src, tr]] of Object.entries(ov.chapters[c.id] ?? {})) {
			const keys = path.split(/\.|\[(\d+)\]/).filter((k) => k !== undefined && k !== '');
			let o = c; for (const k of keys.slice(0, -1)) o = o?.[k];
			const last = keys.at(-1);
			if (o && typeof o[last] === 'string' && o[last].replace(/\r\n/g, '\n') === src.replace(/\r\n/g, '\n')) { o[last] = tr; hit++; } else if (o && typeof o[last] === 'string') { const again = UI[LANG]?.[o[last]]; if (again !== undefined) { o[last] = again; hit++; } else { stale++; staleList.push({ path: `${c.id}.${path}`, was: src, old: tr, now: o[last] }); } }
		}
		const walk = (o) => { for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (['en', 'word', 'title', 'more', 'note', 'q'].includes(k) && ov.text[v] !== undefined) o[k] = ov.text[v]; } else if (v && typeof v === 'object') walk(v); } };
		walk(c);
	}
	console.log(`lang ${LANG}: ${hit} lines translated by path, ${stale} stale`); if (stale) writeFileSync(`${out}/stale.json`, JSON.stringify(staleList, null, 1));
}
// English hints that sit inside German lines (and so have no entry in the overlays) are put into the reader's language here
if (LANG !== 'en') {
	const HINT = {
		tr: { she: 'o, kadın', they: 'onlar', '*Euro* never takes an -s': '*Euro* asla -s almaz', '-er for people → der': 'kişiler için -er → der' },
		ar: { she: 'هي', they: 'هم', '*Euro* never takes an -s': '*Euro* لا تأخذ -s أبدًا', '-er for people → der': '-er للأشخاص → der' },
		uk: { she: 'вона', they: 'вони', '*Euro* never takes an -s': '*Euro* ніколи не має -s', '-er for people → der': '-er для людей → der' },
		fr: { she: 'elle', they: 'ils/elles', '*Euro* never takes an -s': '*Euro* ne prend jamais de -s', '-er for people → der': '-er pour les personnes → der' },
		es: { she: 'ella', they: 'ellos/ellas', '*Euro* never takes an -s': '*Euro* nunca lleva -s', '-er for people → der': '-er para personas → der' }
	}[LANG];
	const fix = (v) => HINT[v] ?? (UI[LANG]?.[v] !== undefined ? v : v.replace(/\((sie, )?(she|they)\)/g, (m, a, w) => `(${a ?? ''}${HINT[w]})`));
	const walk = (o) => { for (const k in o) { const v = o[k]; if (typeof v === 'string') o[k] = fix(v); else if (v && typeof v === 'object') walk(v); } };
	if (HINT) { walk(book.chapters); walk(EXTRA); }
}
const UILANG = book.chapters[0].german ? 'de' : LANG;
const missingT = new Set();
/** The design's own wording, keyed by its English. German-first books (B1 up) print it in German whatever the reader's language. */
const T = (s, v) => { let r = UI[UILANG]?.[s]; if (r === undefined) { if (UILANG !== 'en') missingT.add(s); r = s; } return v ? r.replace(/\{(\w+)\}/g, (_, k) => v[k]) : r; };
const ICONS = Object.entries({ pen: 'write', ring: 'circle', link: 'match', pic: 'label', sort: 'sort', tiles: 'build', grid: 'fill in', x: 'cross out', card: 'read + fill in', draw: 'draw', read: 'read', ear: 'listen', say: 'speak', you: 'about you' }).map(([k, v]) => `.ic-${k}::after{content:'${T(v).replace(/'/g, '’')}'}`).join('');
// The hand-written extras are English: their instructions, prompts and cues go through the same table.
if (UILANG !== 'en' && UILANG !== 'de') { const walk = (o, de) => { if (o && o.kind) de = !o.notGerman; for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (k === 'instruction' || k === 'cue' || (k === 'prompt' && !de)) o[k] = T(v); } else if (k === 'head' && Array.isArray(v)) o[k] = v.map((h) => UI[UILANG]?.[h] ?? h); else if (v && typeof v === 'object') walk(v, de); } }; walk(EXTRA, true); }
const links = JSON.parse(readFileSync(`${root}assets/content/booklinks.json`, 'utf8')).links;
const F = (rel) => pathToFileURL(`${root}${rel}`).href;
const img = (id) => F(`static/img/${id}.webp`);
const photo = (id, wide) => F(wide && existsSync(`${root}static/img/photo/wide/${id}.jpg`) ? `static/img/photo/wide/${id}.jpg` : `static/img/photo/web/${id}.jpg`);

// ---------- text ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<em class="f">$1</em>');
const plain = (s) => String(s ?? '').replace(/\*/g, '');
/** der blue, die red, das green: the book's three pencils, on every noun it prints. */
const art = (de) => esc(de).replace(/^(der|die|das) /, (_, a) => `<span class="g-${a}">${a}</span> `);
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shuffle = (a, r) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const lnw = (answer, min = 14) => Math.max(Math.max(min, 18), Math.min(70, Math.round(plain(answer).length * 2.4 + 8)));
const ln = (answer, o = {}) => `<i class="ln${o.eg ? (plain(answer).length > 34 ? ' eg lg' : ' eg') : ''}${o.grow ? ' grow' : ''}" style="--w:${lnw(answer ?? '', o.min)}mm">${o.eg ? esc(plain(answer).length <= 34 ? plain(answer).replace(/\s*\([^)]*\)$/, '') || plain(answer) : plain(answer)) : ''}</i>`;

// ---------- codes ----------
const codeOf = (target) => links.find((l) => l.target === target)?.code ?? null;
// The code beside a listening task: the recording itself (kind 'audio'), of the task's own text when it names one
// (listenQuiz), else of the chapter's. A chapter's tasks do not all listen to the chapter's text.
const audioCodeOf = (quiz) => (quiz ? (links.find((l) => l.kind === 'audio' && !l.course && l.target === quiz)?.code ?? codeOf(quiz)) : null);
const hearCodeOf = (c, e) => audioCodeOf(e.listenQuiz) ?? audioCodeOf(c.listenQuiz);
// A chapter with a conversation of its own (speak.focus) prints its own speaking code, which opens
// the shared exercise for this chapter; the rest print the exercise's code.
const speakCodeOf = (c) => (c.speak?.focus && links.find((l) => l.kind === 'speak' && !l.course && l.target === `${LEVEL}/${c.id}`)?.code) || (c.speakQuiz ? codeOf(c.speakQuiz) : null);
const qrCache = new Map();
// The library draws each row of modules as a stroked line. Some PDF viewers and printers thin those
// strokes, and the code turns into stripes. So the rows are redrawn as filled squares in one path.
async function qrSvg(url) {
	const svg = await QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' });
	return svg.replace(/<path stroke="#000000" d="([^"]*)"\/>/, (_, d) => {
		let x = 0, y = 0, out = '';
		for (const [, c, a] of d.matchAll(/([Mmh])([^Mmh]*)/g)) {
			const n = a.trim().split(/[ ,]+/).map(Number);
			if (c === 'M') [x, y] = n; else if (c === 'm') { x += n[0]; y += n[1]; } else { out += `M${x} ${y - 0.5}h${n[0]}v1h${-n[0]}z`; x += n[0]; }
		}
		if (!out) throw new Error('QR path not understood');
		return `<path fill="#000000" d="${out}"/>`;
	}).replace('<svg ', '<svg class="qr" ');
}
async function needQr(code) { if (code && !qrCache.has(code)) qrCache.set(code, await qrSvg(`https://languagequiz.org/b/${code}`)); }
const qr = (code) => qrCache.get(code) ?? '';

// ---------- grammar blocks ----------
function flow(n) {
	if (!('q' in n)) return `<div class="fl-a"><b>${md(n.answer)}</b>${n.example ? `<span>${md(n.example)}</span>` : ''}</div>`;
	return `<div class="fl"><div class="fl-q">${md(n.q)}</div><div class="fl-b"><div><i class="yn y">${T('yes')}</i>${flow(n.yes)}</div><div><i class="yn n">${T('no')}</i>${flow(n.no)}</div></div></div>`;
}
const bh = (b) => (b.title ? `<h3>${md(b.title)}${b.note ? `<small>${md(b.note)}</small>` : ''}</h3>` : '');
function block(b) {
	switch (b.kind) {
		case 'columns': return `<div class="bcols" style="--n:${b.blocks.length}">${b.blocks.map(block).join('')}</div>`;
		case 'table': {
			const g = (t) => (b.genders || /^(der|die|das)$/.test(t) ? ` class="g-${t}"` : '');
			return `<div class="blk">${bh(b)}<table class="tb"><thead><tr>${b.head.map((h) => `<th${h.en ? ' class="en"' : g(h.text)}>${md(h.text)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((x, i) => `<td${b.head[i]?.en ? ' class="en"' : ''}>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
		}
		case 'tiles': return `<div class="blk">${bh(b)}<div class="tiles${b.small ? ' small' : ''}" style="--n:${b.cols ?? Math.min(b.tiles.length, 7)}">${b.tiles.map((t) => `<div class="tile${t.mark ? ' mark' : ''}"><b>${md(t.big)}</b><span>${md(t.word)}</span>${t.say ? `<i>${esc(t.say)}</i>` : ''}${t.swatch ? `<u style="background:${t.swatch}"></u>` : ''}</div>`).join('')}</div></div>`;
		case 'words': return `<div class="blk">${bh(b)}<div class="wl" style="--n:${b.cols ?? (b.items.length > 5 ? 3 : 1)}">${b.items.map((w) => `<p><b>${md(w.de)}</b> <span>${md(w.en)}</span></p>`).join('')}</div></div>`;
		case 'slots': return `<div class="blk">${bh(b)}${b.head ? `<div class="sl hd">${b.head.map((h, i) => `<span class="${b.hot?.includes(i) ? 'hot' : ''}">${esc(h)}</span>`).join('')}</div>` : ''}${b.rows.map((r) => `<div class="sl">${r.cells.map((x, i) => `<span class="${b.hot?.includes(i) || x.hot ? 'hot' : ''}">${md(x.de)}${x.tag ? `<i>${esc(x.tag)}</i>` : ''}</span>`).join('')}${r.en ? `<em>${md(r.en)}</em>` : ''}</div>`).join('')}</div>`;
		case 'flow': return `<div class="blk">${bh(b)}${flow(b.root)}</div>`;
		case 'box': return `<div class="box ${b.tone}">${b.image ? `<img src="${img(b.image)}" alt="">` : ''}<div><span class="lab">${esc(b.label ?? T({ watch: 'Watch out', culture: 'In Germany', tip: 'Tip' }[b.tone]))}</span><b>${md(b.title)}</b><p>${md(b.text)}</p></div></div>`;
		case 'build': return `<div class="blk">${bh(b)}<div class="bld">${b.rows.map((r) => `<p>${r.parts.map((p) => `<span class="${p.role ?? ''}">${esc(p.text)}</span>`).join('<i>+</i>')}<i>→</i><b>${esc(r.result)}</b><small>${esc(r.en)}</small></p>`).join('')}</div></div>`;
		case 'pairs': return `<div class="blk">${bh(b)}<div class="prs">${b.rows.map((r) => `<p><b>${md(r.a)}</b><span>${md(r.b)}</span></p>`).join('')}</div></div>`;
		case 'flip': return `<div class="blk">${bh(b)}<div class="flip"><div class="fnum"><span><b>${esc(b.number[0])}</b><i>${esc(b.ten)}</i></span><span class="u"><b>${esc(b.number[1])}</b><i>${esc(b.unit)}</i></span></div><div class="fres"><span class="u">${esc(b.unit)}</span><i>und</i><span>${esc(b.ten)}</span><small>${T('say the right-hand digit first')}</small></div><div><p>${md(b.text)}</p><div class="prs">${b.examples.map((e) => `<p><b>${esc(e.n)}</b><span>${md(e.de)}${e.note ? ` <small>${esc(e.note)}</small>` : ''}</span></p>`).join('')}</div></div></div></div>`;
		case 'tree': {
			const P = b.people; const at = [['opa', 110, 8], ['oma', 190, 8], ['vater', 60, 78], ['mutter', 150, 78], ['tante', 250, 78], ['bruder', 50, 140], ['ich', 130, 140], ['schwester', 210, 140]];
			return `<div class="blk">${bh(b)}<svg class="tree" viewBox="0 0 300 178"><path d="M140 24h20 M150 40v20 M150 60h100 M150 60v18 M250 60v18 M100 94h10 M105 94v34 M50 128h${P.schwester ? 160 : 80} M50 128v12 M130 128v12${P.schwester ? ' M210 128v12' : ''}"/>${at.filter(([r]) => P[r]).map(([r, x, y]) => `<g class="${r === 'ich' ? 'me' : ''}"><rect x="${x - 38}" y="${y}" width="76" height="34" rx="5"/><text x="${x}" y="${y + 14}" class="name">${esc(P[r].name)}</text><text x="${x}" y="${y + 27}">${esc(P[r].word)}</text></g>`).join('')}</svg></div>`;
		}
		case 'arrow': return `<div class="blk">${bh(b)}<div class="arw">${b.ask ? `<i class="ask">${esc(b.ask[0])}</i><i></i><i class="ask">${esc(b.ask[1])}</i><i></i>` : ''}${b.rows.map((r) => `<span>${md(r.who)}</span><em>${md(r.verb)}</em><span class="to">${md(r.whom)}</span><small>${esc(r.en ?? '')}</small>`).join('')}</div></div>`;
		case 'merge': return `<div class="blk">${bh(b)}<div class="mrg" style="--lw:${Math.max(13, Math.round(Math.max(...b.labels.map((l) => l.length)) * 1.85 + 3))}mm;--aw:${Math.min(46, Math.round(Math.max(...b.rows.flatMap((r) => [plain(r.a).length, plain(r.b).length])) * 1.9 + 3))}mm">${b.rows.map((r) => `<div><p><small>${esc(b.labels[0])}</small><span>${md(r.a)}</span><i>→</i><b>${md(r.aTo)}</b></p><p><small>${esc(b.labels[1])}</small><span>${md(r.b)}</span><i>→</i><b class="sfx">${md(r.bTo)}</b></p><u></u><strong>${md(r.result)}${r.en ? `<small>${esc(r.en)}</small>` : ''}</strong></div>`).join('')}</div></div>`;
		case 'clock': return `<div class="blk">${bh(b)}<div class="clks" style="--n:${b.cols ?? 4}">${b.clocks.map((c) => `<p>${clockFace(c.time, c.mark)}<small>${esc(c.time)}</small><b>${md(c.de)}</b></p>`).join('')}</div></div>`;
		case 'pictures': return `<div class="blk">${bh(b)}<div class="pics" style="--n:${Math.min(b.cols ?? 6, b.items.length)}">${b.items.map((i) => `<p><img src="${img(i.image)}" alt=""><b>${md(i.de)}</b>${i.en ? `<small>${esc(i.en)}</small>` : ''}</p>`).join('')}</div></div>`;
		case 'timeline': {
			const x = (v) => 50 + v * 11;
			return `<div class="blk">${bh(b)}<div class="tml"><span></span><div class="ax"><small>← ${T('before')}</small><b>jetzt</b><small>${T('later')} →</small></div>${b.marks.map((m) => `<span><b>${md(m.de)}</b>${m.en ? `<small>${esc(m.en)}</small>` : ''}</span><div class="tr">${m.at !== undefined ? `<i class="dot" style="left:${x(m.at)}%"></i>` : `<i class="bar" style="left:${x(m.from)}%;width:${x(m.to) - x(m.from)}%"></i>`}</div>`).join('')}</div></div>`;
		}
		default: return `<div class="blk">[${b.kind}]</div>`;
	}
}
function clockFace(time, mark) {
	const [h, m] = time ? time.split(':').map(Number) : [0, 0];
	const pt = (deg, r) => `${(50 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)} ${(50 - r * Math.cos((deg * Math.PI) / 180)).toFixed(1)}`;
	return `<svg class="clk${mark ? ' mark' : ''}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${pt(i * 30, 46)} L${pt(i * 30, i % 3 ? 41 : 36)}"/>`).join('')}${time ? `<path class="hh" d="M50 50 L${pt((h % 12) * 30 + m / 2, 24)}"/><path class="mh" d="M50 50 L${pt(m * 6, 37)}"/>` : ''}<circle class="hub" cx="50" cy="50" r="3.2"/></svg>`;
}

// ---------- puzzles ----------
const up = (w) => w.toUpperCase().replace(/ß/g, 'SS');
function crossword(list, r) {
	const words = [...list].map((w) => ({ ...w, W: up(w.de) })).sort((a, b) => b.W.length - a.W.length);
	const cells = new Map(); const placed = [];
	const at = (x, y) => cells.get(`${x},${y}`);
	const fits = (W, x, y, dx, dy) => {
		if (at(x - dx, y - dy) || at(x + dx * W.length, y + dy * W.length)) return -1;
		let cross = 0;
		for (let i = 0; i < W.length; i++) {
			const cx = x + dx * i, cy = y + dy * i, ch = at(cx, cy);
			if (ch) { if (ch !== W[i]) return -1; cross++; }
			else if (at(cx + dy, cy + dx) || at(cx - dy, cy - dx)) return -1;
		}
		return cross;
	};
	const put = (w, x, y, dx, dy) => { for (let i = 0; i < w.W.length; i++) cells.set(`${x + dx * i},${y + dy * i}`, w.W[i]); placed.push({ ...w, x, y, dx, dy }); };
	const box = (extra) => { const xs = [], ys = []; for (const p of [...placed, ...(extra ? [extra] : [])]) { xs.push(p.x, p.x + p.dx * (p.W.length - 1)); ys.push(p.y, p.y + p.dy * (p.W.length - 1)); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
	put(words[0], 0, 0, 1, 0);
	let left = words.slice(1), moved = true;
	while (moved && placed.length < 10) {
		moved = false;
		for (const w of left) {
			let best = null;
			for (const p of placed) for (let i = 0; i < p.W.length; i++) for (let j = 0; j < w.W.length; j++) {
				if (p.W[i] !== w.W[j]) continue;
				const dx = p.dx ? 0 : 1, dy = p.dx ? 1 : 0;
				const x = p.x + p.dx * i - dx * j, y = p.y + p.dy * i - dy * j;
				const cross = fits(w.W, x, y, dx, dy);
				if (cross < 1) continue;
				const b = box({ ...w, x, y, dx, dy }); const wd = b.x1 - b.x0 + 1, ht = b.y1 - b.y0 + 1;
				if (wd > 13 || ht > 11) continue;
				const score = wd * ht - cross * 6 + r();
				if (!best || score < best.score) best = { x, y, dx, dy, score };
			}
			if (best) { put(w, best.x, best.y, best.dx, best.dy); left = left.filter((o) => o !== w); moved = true; break; }
		}
	}
	const b = box();
	const starts = [...placed].sort((p, q) => p.y - q.y || p.x - q.x); let n = 0; const num = new Map();
	for (const p of starts) { const k = `${p.x},${p.y}`; if (!num.has(k)) num.set(k, ++n); p.n = num.get(k); }
	return { placed: starts, cells, num, b, w: b.x1 - b.x0 + 1, h: b.y1 - b.y0 + 1 };
}
function wordSearch(words, size, r) {
	const g = Array.from({ length: size }, () => Array(size).fill(''));
	for (const w of [...words].map(up).sort((a, b) => b.length - a.length)) {
		for (let t = 0; t < 400; t++) {
			const down = r() < 0.45, x = Math.floor(r() * (down ? size : size - w.length + 1)), y = Math.floor(r() * (down ? size - w.length + 1 : size));
			let ok = true; for (let i = 0; i < w.length; i++) { const ch = g[y + (down ? i : 0)][x + (down ? 0 : i)]; if (ch && ch !== w[i]) { ok = false; break; } }
			if (!ok) continue;
			for (let i = 0; i < w.length; i++) g[y + (down ? i : 0)][x + (down ? 0 : i)] = w[i];
			break;
		}
	}
	const fill = 'ABDEGHIKLMNORSTUZ';
	return g.map((row) => row.map((ch) => ch || fill[Math.floor(r() * fill.length)]));
}

// ---------- the new exercises, as the app checks them ----------
const APPX = [];
/**
 * A new exercise as one of the kinds the app's chapter page already marks (src/lib/domain/companion.ts Exercise):
 * write, gaps, circle, match, sort, tags, colour. `A`: what the print decided by chance (line order, crossword, word box).
 * `intro`: lines to read first (a chat, a word box); an item's `eg` is one good answer where the reader's own counts.
 * null: only paper can check it.
 */
function appForm(e, A) {
	const base = { title: e.title, instruction: e.instruction, ...(e.image ? { image: e.image } : {}) };
	const bare = (w) => w.replace(/^(der|die|das) /, '');
	switch (e.kind) {
		case 'write': return { ...base, kind: 'write', ...(e.notGerman ? { notGerman: true } : {}), items: e.items.map((i) => ({ prompt: i.prompt, answer: i.answer ?? '' })) };
		case 'gaps': return { ...base, kind: 'gaps', items: e.items.map((i) => ({ before: i.before, ...(i.after ? { after: i.after } : {}), ...(i.answer ? { answer: i.answer } : {}) })), ...(e.note ? { note: e.note } : {}), ...(e.model ? { model: e.model } : {}) };
		case 'circle': return { ...base, kind: 'circle', items: e.items.map((i) => ({ before: i.before ?? '', options: i.options, ...(i.after ? { after: i.after } : {}), answer: i.answer })) };
		case 'match': return { ...base, kind: 'match', left: e.left, right: e.right, answers: e.answers };
		case 'sort': return { ...base, kind: 'sort', columns: e.columns, words: e.words, answers: e.answers };
		case 'tags': return { ...base, kind: 'tags', ...(e.unit ? { unit: e.unit } : {}), items: e.items.map((i) => ({ image: i.image, label: i.label ?? '', answer: i.answer })) };
		case 'colour': return { ...base, image: e.image, kind: 'colour', sentences: e.sentences };
		case 'draw': return { ...base, kind: 'colour', sentences: e.sentences };
		case 'clocks': return { ...base, kind: 'clocks', ...(e.draw ? { draw: true } : {}), items: e.items };
		case 'order': return { ...base, kind: 'write', items: A.idx.map((i) => ({ prompt: e.lines[i], answer: String(i + 1) })) };
		case 'build': return { ...base, kind: 'write', notGerman: true, items: e.items.map((i) => ({ prompt: i.tiles.join(' / '), answer: i.answer })) };
		case 'grid': { const items = []; for (const r of e.rows) r.forEach((x, k) => { if (typeof x !== 'string') items.push({ prompt: r.map((y, j) => (typeof y === 'string' ? y : j === k ? '___' : '…')).join(' · '), answer: x.a }); }); return { ...base, kind: 'write', notGerman: true, intro: [e.head.filter(Boolean).join(' · ')], items }; }
		case 'odd': return { ...base, kind: 'circle', items: e.items.map((i) => ({ before: '', options: i.words.map(bare), answer: bare(i.answer) })) };
		case 'scramble': return { ...base, kind: 'write', notGerman: true, items: e.items.map((i) => ({ prompt: [...i.letters].join(' '), answer: i.answer })) };
		case 'series': return { ...base, kind: 'write', items: e.items.map((i) => ({ prompt: i.seq.join(' › ') + ' ›', answer: i.answer })) };
		case 'bank': {
			const seg = e.text.split(/\{\d\}/); const items = []; let lead = seg[0];
			for (let k = 0; k < e.answers.length; k++) {
				const rest = seg[k + 1] ?? ''; const last = k === e.answers.length - 1;
				// the sentence's end stays with its gap; what follows opens the next one
				const m = last ? [rest, rest, ''] : /^([.,;:!?…]*(?:[^.!?…]*[.!?…]+["“”»]?(?=\s|$))?)([^]*)$/.exec(rest);
				const own = last ? rest : /[.!?…]/.test(m[1]) || /^[.,;:!?…]+$/.test(m[1]) ? m[1] : /^[.,;:!?…]*/.exec(rest)[0];
				items.push({ before: lead.trim(), ...(own.trim() ? { after: own.trim() } : {}), answer: e.answers[k] }); lead = rest.slice(own.length);
			}
			return { ...base, kind: 'gaps', intro: [A.bank.join(' · ')], items };
		}
		case 'form': return { ...base, kind: 'write', notGerman: true, intro: [e.text], items: e.fields.map((f) => ({ prompt: f.label, answer: f.answer })) };
		case 'receipt': return { ...base, kind: 'write', items: [...e.rows.map((r) => ({ prompt: `${r.item}: ${r.words}`, answer: String(r.answer) })), { prompt: 'Zusammen', answer: String(e.total) }] };
		case 'cross': { const all = [...A.cw.placed.filter((p) => p.dx), ...A.cw.placed.filter((p) => p.dy)], mark = (p) => `${p.n} ${p.dx ? '→' : '↓'}`; return all.every((p) => p.image) ? { ...base, kind: 'tags', items: all.map((p) => ({ image: p.image, label: mark(p), answer: p.de })) } : all.every((p) => p.cue) ? { ...base, kind: 'write', notGerman: true, items: all.map((p) => ({ prompt: `${mark(p)} ${p.cue}`, answer: p.de })) } : null; }
		case 'label': return { ...base, kind: 'write', notGerman: true, items: A.pick.map((l, i) => ({ prompt: String(i + 1), answer: l.de })) };
		case 'chat': return { ...base, kind: 'circle', intro: e.lines.map((l) => `**${l.who}:** ${l.de}`), items: e.items.map((i) => ({ before: i.de, options: ['richtig', 'falsch'], answer: i.answer ? 'richtig' : 'falsch' })) };
		case 'say': return { ...base, kind: 'write', notGerman: true, items: e.items.map((i) => ({ prompt: i.cue, answer: '', eg: i.answer })) };
		default: return null;
	}
}

// ---------- exercises ----------
/** One exercise as printed; pushes its answers to `key`. `st`: { n, key, c, r, eg } */
function exercise(e, st) {
	const n = ++st.n; const K = (t) => st.key.push({ n, t });
	const eg = st.eg && !e.noEg; // the first item is done for the reader, in handwriting
	let body = '', pts = 0, icon = 'pen'; const A = {}; const e0 = e;
	switch (e.kind) {
		case 'write': {
			const short = Math.max(...e.items.map((i) => plain(i.prompt).length)) <= 13 && Math.max(...e.items.map((i) => plain(i.prompt).length)) + Math.max(...e.items.map((i) => plain(i.answer).length)) <= 21;
			const longAns = Math.max(...e.items.map((i) => plain(i.answer).length)) > 15;
			const cols = st.narrow || longAns ? 1 : (e.cols ?? (short ? 2 : 1));
			const room = cols === 2 ? 35 : 76; const inl = e.items.every((i) => plain(i.prompt).length * 1.8 + Math.max(6, plain(i.answer).length) * 2.1 + 3 <= room);
			body = `<div class="its ${inl ? 'inl' : 'stk'}" style="--n:${cols}">${e.items.map((i, k) => `<p class="it"><span class="${e.notGerman ? 'cue' : 'de'}">${md(i.prompt)}</span>${ln(i.answer, { eg: eg && k === 0, grow: true })}</p>`).join('')}</div>`;
			K(e.items.map((i) => plain(i.answer)).join(' · ')); pts = e.items.length - (eg ? 1 : 0); break;
		}
		case 'gaps': {
			const free = e.items.every((i) => !i.answer);
			body = `<div class="its" style="--n:${e.cols ?? 1}">${e.items.map((i, k) => `<p class="it"><span class="de">${md(i.before)}</span>${(() => { const m = /^([.,!?]?)\s*(\(.+\))$/.exec(plain(i.after ?? '')); if (m) { i = { ...i, after: m[1], cueAfter: m[2] }; } else { const q = /^([.,!?;:\u2026]+)\s+(\S[^]*)$/.exec(i.after ?? ''); if (q && i.answer) i = { ...i, punct: q[1], after: q[2] }; } return ''; })()}${i.after && plain(i.after).length <= (i.answer ? 2 : 6) ? `<span class="glue">${ln(i.answer ?? '', { eg: eg && k === 0 && !!i.answer, grow: true, min: i.answer ? 14 : 26 })}<span class="de">${md(i.after)}</span></span>` : `${i.punct ? '<span class="glue">' : ''}${ln(i.answer ?? '', { eg: eg && k === 0 && !!i.answer, grow: !i.answer || !i.after, min: i.answer ? 14 : 30 })}${i.punct ? `<span class="de">${esc(i.punct)}</span></span>` : ''}${i.after ? `<span class="de">${md(i.after)}</span>` : ''}`}${!i.answer && plain(i.before ?? '').length > 10 ? '<i class="ln full"></i>' : ''}${i.cueAfter ? `<span class="cue">${esc(i.cueAfter)}</span>` : ''}</p>`).join('')}</div>`;
			K(free ? (e.model ? `${T('For example:')} ${e.model}` : (e.note ?? T('Your own answers.'))) : e.items.map((i) => plain(i.answer ?? '…')).join(' · ')); pts = free ? 0 : e.items.length - (eg ? 1 : 0); if (free) icon = 'you'; break;
		}
		case 'circle':
			icon = 'ring';
			const cm = Math.max(...e.items.map((i) => plain((i.before ?? '') + i.options.join(' / ') + (i.after ?? '')).length));
			body = `<div class="its${cm > 30 ? ' long' : ''}" style="--n:${st.narrow ? 1 : cm <= 15 ? 2 : 1}">${e.items.map((i) => { const q = i.after ? /^([.,!?;:\u2026]+)(\s*)([^]*)$/.exec(i.after) : null; const short = i.after && plain(i.after).length <= 22; const opts = `<span class="opts">${i.options.map(md).join('<i>/</i>')}</span>`; const rest = q ? q[3] : i.after; return `<p class="it">${i.before ? `<span class="de">${md(i.before)}</span>` : ''}${short ? '<span class="nw">' : ''}${q ? `<span class="nb">${opts}<span class="de">${esc(q[1])}</span></span>` : opts}${rest ? `${q && q[2] ? ' ' : ''}<span class="de">${md(rest)}</span>` : ''}${short ? '</span>' : ''}</p>`; }).join('')}</div>`;
			K(e.items.map((i) => plain(i.answer)).join(' · ')); pts = e.items.length; break;
		case 'match':
			if (e.left.every((l, i) => plain(l) === String(i + 1))) {
				icon = 'sort';
				body = `<div class="ord">${e.right.map((l) => `<p><i class="bx"></i><span class="de">${md(l)}</span></p>`).join('')}</div>`;
				K(e.right.map((_, j) => e.answers.indexOf(j) + 1).join(' – ') + ' ' + T('(top to bottom)')); pts = e.left.length; break;
			}
			icon = 'link';
			body = `<div class="mt${e.left.every((l) => plain(l).length <= 3) ? ' num' : Math.max(...e.right.map((l) => plain(l).length)) > 2 * Math.max(...e.left.map((l) => plain(l).length)) ? ' rw' : ''}"><div>${e.left.map((l, i) => `<p><b class="mk">${i + 1}</b><span>${md(l)}</span><i class="dot"></i></p>`).join('')}</div><div>${e.right.map((l, i) => `<p><i class="dot"></i><b class="mk">${'abcdefghij'[i]}</b><span>${md(l)}</span></p>`).join('')}</div></div>`;
			K(e.answers.map((a, i) => `${i + 1}${'abcdefghij'[a]}`).join(' · ')); pts = e.left.length; break;
		case 'tags':
			icon = 'pic';
			body = `<div class="tg${e.items.some((i) => i.label) ? ' lab' : ''}" style="--n:2">${e.items.map((i) => `<p><img src="${img(i.image)}" alt=""><span class="tgl">${i.label ? `<span class="cue">${md(i.label)}</span>` : ''}<i class="ln grow"></i>${e.unit ? `<span>${esc(e.unit)}</span>` : ''}</span></p>`).join('')}</div>`;
			K(e.items.map((i) => plain(i.answer)).join(' · ')); pts = e.items.length; break;
		case 'sort':
			icon = 'sort';
			body = `<p class="bank">${e.words.map((w) => `<span>${md(w)}</span>`).join('')}</p><div class="srt" style="--n:${e.columns.length}">${e.columns.map((col) => `<div><b class="g-${col}">${esc(col)}</b>${'<i class="ln grow"></i>'.repeat(Math.ceil(e.words.length / e.columns.length))}</div>`).join('')}</div>`;
			K(e.columns.map((col, i) => `${col}: ${e.words.filter((_, k) => e.answers[k] === i).join(', ')}`).join(' · ')); pts = e.words.length; break;
		case 'order': {
			icon = 'sort';
			const idx = shuffle(e.lines.map((_, i) => i), st.r);
			if (idx[0] === 0) idx.push(idx.shift()); A.idx = idx;
			body = `<div class="ord">${idx.map((i) => `<p><i class="bx"></i><span class="de">${md(e.lines[i])}</span></p>`).join('')}</div>`;
			K(idx.map((i) => i + 1).join(' – ') + ' ' + T('(top to bottom)')); pts = e.lines.length; break;
		}
		case 'build':
			icon = 'tiles';
			body = `<div class="bd">${e.items.map((i, k) => `<p><span class="tl">${i.tiles.map((t, j, A) => (j === A.length - 2 && /^[.?!]$/.test(A[j + 1]) ? `<span class="nb"><b>${esc(t)}</b><b>${esc(A[j + 1])}</b></span>` : j === A.length - 1 && /^[.?!]$/.test(t) && A.length > 1 ? '' : `<b>${esc(t)}</b>`)).join('')}</span>${ln(i.answer, { eg: eg && k === 0, grow: true, min: 30 })}</p>`).join('')}</div>`;
			K(e.items.map((i) => i.answer).join(' · ')); pts = e.items.length - (eg ? 1 : 0); break;
		case 'grid': {
			icon = 'grid'; const ans = []; const cell = (x) => (typeof x === 'string' ? `<td>${art(x)}</td>` : (ans.push(x.a), `<td class="gap"><i class="ln"></i></td>`));
			if (e.head.length >= 5 && e.rows.length <= 3) { const cells = e.rows.map((r) => r.map(cell)); body = `<table class="gr up"><tbody>${e.head.map((h, i) => `<tr><th>${esc(h)}</th>${cells.map((r) => r[i]).join('')}</tr>`).join('')}</tbody></table>`; }
			else { const wd = e.head.map((h, i) => Math.max(7, String(h ?? '').length * 1.2 + 2.5, ...e.rows.map((r) => { const x = r[i]; const t = typeof x === 'string' ? x : x?.a ?? ''; return typeof x === 'string' ? Math.max(Math.min(t.length, t.length > 26 ? 20 : 14), ...t.split(' ').map((w) => w.length)) * 1.6 + 3 : Math.min(t.length * 1.45 + 2.5, 30); }))); const sum = wd.reduce((p, q) => p + q, 0); body = `<table class="gr${sum > 90 ? ' tight t5' : sum > 58 ? ' tight' : ''}"><colgroup>${wd.map((w) => `<col style="width:${(100 * w / sum).toFixed(1)}%">`).join('')}</colgroup><thead><tr>${e.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${e.rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table>`; }
			K(T('row by row:') + ' ' + ans.join(' · ')); pts = ans.length; break;
		}
		case 'odd':
			icon = 'x';
			body = `<div class="od">${e.items.map((i) => `<p${i.words.reduce((t, w) => t + w.replace(/^(der|die|das) /, '').length, 0) > 30 ? ' class="two"' : ''}>${i.words.map((w) => `<span>${esc(w.replace(/^(der|die|das) /, ''))}</span>`).join('')}</p>`).join('')}</div>`;
			K(e.items.map((i) => i.answer).join(' · ')); pts = e.items.length; break;
		case 'scramble':
			icon = 'tiles';
			body = `<div class="its" style="--n:${Math.max(...e.items.map((i) => i.letters.length)) > 7 ? 1 : 2}">${e.items.map((i, k) => `<p class="it"><span class="scr">${[...i.letters].map((l) => `<b>${l}</b>`).join('')}</span>${ln(i.answer, { eg: eg && k === 0, grow: true })}</p>`).join('')}</div>`;
			K(e.items.map((i) => i.answer).join(' · ')); pts = e.items.length - (eg ? 1 : 0); break;
		case 'series':
			body = `<div class="its" style="--n:1">${e.items.map((i, k) => `<p class="it ser">${i.seq.map((s) => `<span class="de">${esc(s)}</span>`).join('<i>›</i>')}<i>›</i>${ln(i.answer, { eg: eg && k === 0, min: 26 })}</p>`).join('')}</div>`;
			K(e.items.map((i) => i.answer).join(' · ')); pts = e.items.length - (eg ? 1 : 0); break;
		case 'bank': {
			let k = 0;
			body = `<p class="bank">${(A.bank = shuffle(e.bank, st.r)).map((w) => `<span>${esc(w)}</span>`).join('')}</p><p class="clz">${esc(e.text).replace(/\{(\d)\}([.,!?;:…]*)/g, (m, d, pu) => `<span class="nw"><sup>${++k}</sup>${ln(e.answers[k - 1], { min: 18 })}${pu}</span>`)}</p>`;
			K(e.answers.map((a, i) => `${i + 1} ${a}`).join(' · ')); pts = e.answers.length; break;
		}
		case 'form':
			icon = 'card';
			body = `<p class="frm-t ${e.frame ?? ''}">${esc(e.text)}</p><div class="frm">${[null, ...(e.own ? [e.own] : [])].map((own) => `<div class="card"><b>${own ? esc(own) : 'Steckbrief'}</b>${e.fields.map((f) => `<p><span>${esc(f.label)}</span><i class="ln grow"></i></p>`).join('')}</div>`).join('')}</div>`;
			K(e.fields.map((f) => `${f.label.replace(/:.*/, '')}: ${f.answer}`).join(' · ')); pts = e.fields.length; break;
		case 'receipt':
			icon = 'card';
			body = `<div class="rc"><div class="say">${e.rows.map((r) => `<p><b>${esc(r.item)}:</b> ${esc(r.words)}</p>`).join('')}</div><div class="bon"><b>SPÄTI 24</b><small>Kassenbon</small>${e.rows.map((r) => `<p><span>${esc(r.item)}</span><i class="ln"></i>€</p>`).join('')}<p class="sum"><span>Zusammen</span><i class="ln"></i>€</p><small>Vielen Dank!</small></div></div>`;
			K(`${e.rows.map((r) => r.answer).join(' · ')} · zusammen ${e.total} €`); pts = e.rows.length + 1; break;
		case 'draw':
			icon = 'draw';
			body = `<div class="dr"><div>${e.sentences.map((s, i) => `<p><b class="mk">${i + 1}</b><span class="de">${md(s)}</span></p>`).join('')}</div><svg viewBox="0 0 100 62" class="room"><path d="M2 2h96v44H2z" fill="none" stroke="currentColor" stroke-width=".5"/><path d="M2 46h96M0 62l2-16M100 62l-2-16" stroke="currentColor" stroke-width=".5" fill="none"/><path d="M34 30h30M37 30v19M61 30v19" stroke="currentColor" stroke-width="1.1" fill="none" stroke-linecap="round"/><text x="49" y="28" font-size="3.2" text-anchor="middle" fill="currentColor">der Tisch</text></svg></div>`;
			K(T('Compare your drawing with the five sentences.')); pts = e.sentences.length; break;
		case 'cross': {
			icon = 'grid';
			const cw = crossword(e.words, st.r); A.cw = cw;
			let g = '';
			for (let y = cw.b.y0; y <= cw.b.y1; y++) for (let x = cw.b.x0; x <= cw.b.x1; x++) { const k = `${x},${y}`; g += cw.cells.has(k) ? `<i class="c">${cw.num.has(k) ? `<sup>${cw.num.get(k)}</sup>` : ''}</i>` : '<i></i>'; }
			const clue = (p) => `<p><b class="mk">${p.n}</b>${p.image ? `<img src="${img(p.image)}" alt="">` : `<span class="cue">${esc(p.cue)}</span>`}</p>`;
			const ac = cw.placed.filter((p) => p.dx), dn = cw.placed.filter((p) => p.dy);
			body = `<div class="cw"><div class="cwg" style="--w:${cw.w}">${g}</div><div class="cwc${e.words[0].image ? '' : ' txt'}"><div><em>${T('across')} →</em>${ac.map(clue).join('')}</div><div><em>${T('down')} ↓</em>${dn.map(clue).join('')}</div></div></div>`;
			K(`→ ${ac.map((p) => `${p.n} ${p.W}`).join(', ')} · ↓ ${dn.map((p) => `${p.n} ${p.W}`).join(', ')}`); pts = cw.placed.length; break;
		}
		case 'search': {
			icon = 'grid';
			const g = wordSearch(e.words, e.size, st.r);
			body = `<div class="ws"><div class="wsg" style="--w:${e.size}">${g.flat().map((ch) => `<i>${ch}</i>`).join('')}</div><div class="wsl">${e.words.map((_, i) => `<p><b class="mk">${i + 1}</b><i class="ln grow"></i></p>`).join('')}</div></div>`;
			K(e.answers.join(' · ')); pts = e.words.length; break;
		}
		case 'label': {
			icon = 'pic'; const c = st.c;
			const all = c.opener.labels; let best = { n: 0, y0: 0 }; const span = 46;
			for (let y0 = 0; y0 <= 100 - span; y0 += 2) { const k = all.filter((l) => l.y >= y0 + 5 && l.y <= y0 + span - 5).length; if (k > best.n) best = { n: k, y0 }; }
			const pick = all.filter((l) => l.y >= best.y0 + 5 && l.y <= best.y0 + span - 5).slice(0, e.count).sort((a, b) => a.y - b.y || a.x - b.x);
			const W = 86, s = W / 210, H = Math.round(297 * s * span) / 100;
			body = `<div class="lb"><div class="lbp" style="height:${H}mm;background-image:url('${photo(c.opener.photo, true)}');background-size:${420 * s}mm ${297 * s}mm;background-position:${-210 * s}mm ${-(297 * s * best.y0) / 100}mm">${pick.map((l, i) => `<b style="left:${l.x}%;top:${((l.y - best.y0) / span) * 100}%">${i + 1}</b>`).join('')}</div><div class="its" style="--n:2">${pick.map((l, i) => `<p class="it"><b class="mk">${i + 1}</b>${ln(l.de, { grow: true })}</p>`).join('')}</div></div>`;
			A.pick = pick; K(pick.map((l, i) => `${i + 1} ${l.de}`).join(' · ')); pts = pick.length; break;
		}
		case 'chat':
			icon = 'read';
			body = `<div class="cht"><div class="phone">${e.lines.map((l) => `<p class="${l.who === e.me ? 'me' : ''}"><small>${esc(l.who)}</small>${md(l.de)}</p>`).join('')}</div><div class="rf"><p class="hd"><span></span><u></u><b>R</b><b>F</b></p>${e.items.map((i) => `<p><span class="de">${md(i.de)}</span><u></u><i class="bx"></i><i class="bx"></i></p>`).join('')}</div></div>`;
			K(e.items.map((i) => (i.answer ? 'R' : 'F')).join(' · ')); pts = e.items.length; break;
		case 'say':
			icon = 'say';
			body = `<div class="sy">${e.items.map((i) => `<p><span>${md(i.cue)}</span><i></i><i></i><i></i></p>`).join('')}${st.speakCode ? `<p class="tutor">${qr(st.speakCode)}<span><b>${T('Then open the speaking exercise.')}</b> languagequiz.org/b/${st.speakCode}</span></p>` : ''}</div>`;
			K(T('For example:') + ' ' + e.items.map((i) => i.answer).join(' · ')); break;
		case 'colour':
			icon = 'draw';
			body = `<div class="col-x">${e.image ? `<img src="${img(e.image)}" alt="">` : ''}<div class="ord">${e.sentences.map((s) => `<p><i class="bx"></i><span class="de">${md(s)}</span></p>`).join('')}</div></div>`; e = { ...e, image: undefined };
			K(T('Compare your picture with the sentences.')); break;
		case 'clocks':
			icon = e.draw ? 'draw' : 'pen';
			body = `<div class="clx">${e.items.map((i) => `<p>${clockFace(e.draw ? null : i.time)}${e.draw ? `<b class="de">${md(i.de)}</b>` : '<i class="ln grow"></i>'}</p>`).join('')}</div>`;
			K(e.items.map((i) => (e.draw ? `${i.de} = ${i.time}` : i.de)).join(' · ')); pts = e.items.length; break;
		default: body = `[${e.kind}]`;
	}
	const hear = e.listen ? hearCodeOf(st.c, e) : null;
	const listen = hear ? `<span class="hear">${qr(hear)}<small><b>${T('needs the app')}</b><br>languagequiz.org<br>/b/${hear}</small></span>` : '';
	if (e.listen) icon = 'ear';
	st.points.set(e, pts);
	// a new exercise, in a form the app's chapter page can check (tool/book3/app.mjs); `i`: its place in the chapter's extra file
	// the book's own exercises go by the id the app knows them by (tool/book3/numbers.mjs names the same ids)
	if ((EXTRA[st.c.id] ?? []).includes(e) || e.auto) APPX.push({ ch: st.c.n, was: n, i: (EXTRA[st.c.id] ?? []).indexOf(e), src: e.kind, ex: appForm(e, A) });
	else { const c = st.c, at = (list, x) => (list ?? []).indexOf(x) + 1, m = c.more ? [c.more.use, c.more.recall, c.more.write?.task] : []; const g = (c.grammar ?? []).slice(0, 2).findIndex((x) => x.check === e) + 1;
		const id = at(c.reading?.tasks, e) ? `lesen-${at(c.reading.tasks, e)}` : g ? `grammatik-${g}` : at(c.document?.tasks, e) ? `alltag-${at(c.document.tasks, e)}` : at(c.practise, e) ? `uebung-${at(c.practise, e)}` : at(m, e) ? `mehr-${at(m, e)}` : /^Mini-Check [12]$/.test(e.title) ? `grammatik-${e.title.slice(-1)}` : e.title === 'Bilder-Check' ? `uebung-${(c.practise ?? []).length + 1}` : c.more && e.scored && e.title === c.more.recall.title && e.kind === c.more.recall.kind ? 'mehr-2' : at(c.practise, e0) ? `uebung-${at(c.practise, e0)}` : null;
		APPX.push({ ch: st.c.n, was: n, id, src: e.kind, title: e.title }); }
	return `<section class="ex k-${e.kind}${e.image ? ' has-img' : ''}" data-n="${n}"${st.mv ? ' data-mv' : ''}${(EXTRA[st.c.id] ?? []).includes(e) || e.auto ? ` data-x="${e.kind}"` : ''}><h4><b class="no">${n}</b><span class="t">${md(e.title)}</span><i class="ic ic-${icon}"></i>${['cross', 'search', 'scramble', 'odd', 'label'].includes(e.kind) ? `<i class="star">★ ${T('extra')}</i>` : ''}${pts && e.scored ? `<span class="pts">/ ${pts}</span>` : ''}</h4><p class="ins">${md(e.instruction)}</p>${listen}${e.image ? `<img class="eximg" src="${img(e.image)}" alt="">` : ''}${body}</section>`;
}

// ---------- pages ----------
const DAYS = ['words and story', 'the first rule', 'the second rule, real life', 'practice', 'writing and review'];
let folio = 0;
function page(c, o, body) {
	folio++;
	const side = folio % 2 ? 'right' : 'left';
	const picks = (c.appQuizzes?.[o.part] ?? []).slice(0, 2);
	const code = codeOf(`${LEVEL}/${c.id}/${o.part}`);
	const strip = o.strip?.length ? `<div class="strip">${o.strip.filter((w) => w.image).map((w) => `<p><img src="${img(w.image)}" alt=""><span>${art(w.de)}</span><small>${esc(w.en.replace(/ \(.*$/, '').split(', ')[0])}</small></p>`).join('')}</div>` : '';
	return `<div class="page ${side} ${o.cls ?? ''}" data-ch="${c.n}" data-accent="${c.accent}" data-p="${folio}" data-name="${c.n}.${o.cls}">
<div class="top"><div class="corner"><b>${c.n}</b></div><p class="day"><b>Tag ${o.day}</b> ${T(DAYS[o.day - 1])}<span>${DAYS.map((d, i) => `<i class="${i + 1 === o.day ? 'on' : i + 1 < o.day ? 'done' : ''}"></i>`).join('')}</span><em>${esc(c.title)}</em></p>
<p class="eye">${esc(o.eye)}</p><h1><span>${md(o.title)}</span></h1>${o.sub ? `<p class="sub">${md(o.sub)}</p>` : ''}${o.thumb ? `<figure class="thumb"><img src="${photo(o.thumb.photo)}" alt=""><figcaption>${md(o.thumb.caption)}</figcaption></figure>` : ''}${o.figure ? `<img class="figure" src="${img(o.figure)}" alt="">${o.say ? `<p class="says">${md(o.say)}</p>` : ''}` : ''}</div>
<div class="body ${o.body ?? ''}">${body}</div>
${strip}
<footer><b class="fo">${folio}</b><span class="ed">${BOOK_MARK}</span><div class="app">${code ? `<div class="apt"><b>${T('Practise this page in the app')}</b><span>${T('audio, more exercises, instant correction')}</span><small>languagequiz.org/b/${code}</small></div>${qr(code)}` : ''}</div></footer></div>`;
}

const KEYS = [];
/** Page 3: how the book works, once, in plain words. */
function intro(keysPage) {
	const card = (t, body) => `<div class="how"><b>${t}</b>${body}</div>`;
	return `<div class="page right intro" data-accent="blue" data-p="3" data-name="intro"><div class="top"><p class="eye">${T('Before you start')}</p><h1><span>So funktioniert das Buch</span></h1><p class="sub">${T('How this book works. Two minutes to read, and every page after it makes sense.')}</p></div>
<div class="body"><div class="hows">
${card(T('One chapter, five short days'), `<p>${T('Every chapter is one place in Germany and takes five days of about 20 minutes. The pill at the top of each page shows the day.')}</p><p class="demo"><span class="day"><b>Tag 2</b> ${T('the first rule')}<span><i class="done"></i><i class="on"></i><i></i><i></i><i></i></span></span></p><p>${T('Short on time? Stop when the 20 minutes are up and go on tomorrow. Finishing the day matters more than finishing the page.')}</p>`)}
${card(T('A frame is for reading, open paper is for writing'), `<p>${T('A framed panel teaches: a story, a rule, words. Read it, say it aloud, cover it and say it again.')}</p><p class="demo"><span class="now">Jetzt du!</span></p><p>${T('After “Jetzt du!” (now you) the page is open, and the pen is yours.')}</p>`)}
${card(T('The blue handwriting is a model'), `<p>${T('In many exercises the first answer is already written, in blue handwriting. Nobody used your book: it shows how much to write, and in which form.')}</p><p class="demo de">Ich heiße Max. <i class="ln eg" style="--w:34mm">Wie heißt du?</i></p>`)}
${card(T('The word after the title says what to do'), `<p class="demo tags"><i class="ic ic-pen"></i><i class="ic ic-ring"></i><i class="ic ic-link"></i><i class="ic ic-pic"></i><i class="ic ic-read"></i><i class="ic ic-ear"></i><i class="ic ic-say"></i><i class="ic ic-you"></i><i class="ic ic-grid"></i><i class="ic ic-sort"></i><i class="ic ic-tiles"></i><i class="ic ic-x"></i></p><p>${T('**{you}** has no single right answer: the key shows one good example. **★ {extra}** marks a puzzle. Do it when you have time, skip it when you do not.', { you: T('about you'), extra: T('extra') }).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>`)}
${card(T('der, die, das have colours'), `<p class="demo de">${art('der Stuhl')} · ${art('die Straße')} · ${art('das Haus')}</p><p>${T('Every noun is printed with its article, and the article always has the same colour. Learn the word and the colour together, never the word alone.')}</p>`)}
${card(T('The codes open the app'), `<p>${T('Every code opens the matching exercise at **languagequiz.org**: the audio of the page, more practice with instant correction, speaking. It is free and needs no account.').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p><p>${T('No phone? Type the short address under the code into any browser. Without the app you miss the audio, the exercises marked **{listen}** and the Hören and Sprechen boxes on the last page of a chapter; everything else in this book works on paper.', { listen: T('listen') }).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>`)}
${card(T('Check yourself'), `<p>${T('All answers are at the back, from page {n}. Check after each exercise, not after each page.', { n: keysPage })}</p><p>${T('Four small tests in every chapter count points: two Mini-Checks, the Bilder-Check and “Weißt du noch?”. The last page of the chapter adds them up and tells you whether to go on. The answer is almost always yes.')}</p>`)}
${card(T('Say it aloud'), `<p>${T('German is spelled the way it sounds, but not the English way. Listen to the words of each chapter with the code on its photo page before you read them, and say every answer aloud as you write it.')}</p>`)}
</div></div><footer><b class="fo">3</b><span class="ed">${BOOK_MARK}</span></footer></div>`;
}
/** Exercises built from a chapter's own word list (pictures and German only), for chapters without hand-written extras. */
function auto(c, pictured, r) {
	const nouns = pictured.filter((w) => /^(der|die|das) [A-Za-zÄÖÜäöü]{3,10}$/.test(w.de)).map((w) => ({ art: w.de.slice(0, 3), word: w.de.slice(4), de: w.de, image: w.image, pl: w.pl }));
	if (nouns.length < 8) return [];
	const mixd = shuffle(nouns, r); const take = (from, n) => Array.from({ length: Math.min(n, mixd.length) }, (_, i) => mixd[(from + i) % mixd.length]);
	const out = [];
	const arts = ['der', 'die', 'das']; const st = take(0, 12);
	if (arts.every((a) => st.some((w) => w.art === a))) out.push({ at: 'rule1', kind: 'sort', title: 'der, die oder das?', instruction: T('Sort the words from the box.'), words: st.map((w) => w.word), columns: arts, answers: st.map((w) => arts.indexOf(w.art)) });
	const scr = take(3, 6).map((w) => { let l = shuffle([...w.word.toUpperCase()], r).join(''); if (l === w.word.toUpperCase()) l = l.slice(1) + l[0]; return { letters: l, answer: w.de }; });
	out.push({ at: 'a', pos: 2, kind: 'scramble', title: 'Buchstabensalat', instruction: T('Sort the letters into a word of this chapter. Write it with der, die or das.'), items: scr });
	const pls = nouns.filter((w) => /^die \S+$/.test(w.pl ?? '') && w.pl !== w.de).slice(0, 6);
	if (pls.length >= 4) { const pp = pls.slice(0, pls.length - (pls.length % 2)); out.push({ at: 'rule2', kind: 'grid', title: 'Eins, viele', instruction: T('Write the plural. Every plural takes die.'), head: [T('one'), T('many'), T('one'), T('many')], rows: Array.from({ length: pp.length / 2 }, (_, i) => [pp[2 * i].de, { a: pp[2 * i].pl }, pp[2 * i + 1].de, { a: pp[2 * i + 1].pl }]) }); }
	out.push({ at: 'b', pos: 1, kind: 'cross', title: 'Kreuzworträtsel', instruction: T('Each picture is a word of this chapter. Write it in the grid, without der, die, das.'), words: take(6, 14).map((w) => ({ de: w.word, image: w.image })) });
	const sw = take(9, 10).filter((w) => w.word.length <= 9);
	out.push({ at: 'b', pos: 3, kind: 'search', title: 'Wortsuche', instruction: T('Words of this chapter are hidden here, across and down. Circle them and write each one with der, die or das.'), size: 11, words: sw.map((w) => w.word), answers: sw.map((w) => w.de) });
	if ((c.opener.labels ?? []).length >= 8) out.push({ at: 'b', pos: 9, kind: 'label', title: 'Auf dem Foto', instruction: T('The photo from the first page of the chapter. Write the word for each number, with der, die or das.'), count: 8 });
	for (const e of out) e.auto = true;
	// letter games with the photo words are for beginners: from B1 the sorting goes, from C1 the scramble and the word search too
	const skip = LEVEL[0] === 'C' ? ['sort', 'scramble', 'search'] : LEVEL[0] === 'B' ? ['sort'] : [];
	return out.filter((e) => !skip.includes(e.kind));
}

function chapter(c) {
	const st = { n: 0, key: [], c, r: rng(c.n * 7919), eg: false, points: new Map(), listenCode: c.listenQuiz ? codeOf(c.listenQuiz) : null, speakCode: speakCodeOf(c) };
	const pictured = []; const seen = new Set();
	for (const w of [...c.opener.labels, ...c.words.groups.flatMap((g) => g.items)]) { const k = w.de; if (w.image && !seen.has(k)) { seen.add(k); pictured.push(w); } }
	const X = EXTRA[c.id] || auto(c, pictured, rng(c.n * 104729));
	const xs = (at) => X.filter((e) => e.at === at);
	const ex = (e, eg = false, mv = false) => { st.eg = eg; st.mv = mv; return exercise(e, st); };
	const strip = (i) => Array.from({ length: 7 }, (_, k) => pictured[(i * 7 + k) % pictured.length]);
	const pages = [];
	const first = folio + 1;

	// 1 · opener, left: what the chapter is, its plan, the words that are not on the photo
	const pinned = new Set(c.opener.labels.map((l) => l.de));
	const rest = c.words.groups.map((g) => ({ title: g.title, items: g.items.filter((w) => !pinned.has(w.de)) })).filter((g) => g.items.length);
	const plan = [[first, first + 2], [first + 3, first + 3], [first + 4, first + 5], [first + 6, first + 8], [first + 9, first + 11]];
	folio++;
	pages.push(`<div class="page left opener" data-accent="${c.accent}" data-p="${folio}" data-name="${c.n}.opener">
<img class="pano${heads.has(c.opener.photo) ? ' head' : ''}" src="${heads.get(c.opener.photo) ?? photo(c.opener.photo, true)}" alt="">
<div class="plate"><div class="body">
<div class="op-h"><b class="num">${c.n}</b><div><h1>${esc(c.title)}</h1><p class="sub">${esc(c.subtitle)}</p><p class="world">${esc(c.world)}</p></div></div>
<div class="op-2"><div><p class="cap">${esc(c.opener.caption)}${c.opener.en ? `<small>${esc(c.opener.en.caption)}</small>` : ''}</p><ol class="qs">${c.opener.questions.map((q, i) => `<li>${esc(q)}${c.opener.en ? `<small>${esc(c.opener.en.questions[i])}</small>` : ''}</li>`).join('')}</ol></div>
<div class="goal"><b>${T('After this chapter you can')}</b>${c.canDo.map((g) => `<p><i class="bx"></i>${esc(g)}</p>`).join('')}</div></div>
<div class="plan"><b>${T('Five days, about 20 minutes each')}</b>${DAYS.map((d, i) => `<p><i class="bx"></i><span><b>Tag ${i + 1}</b> ${T(d)}</span><small>${T('p.')} ${plan[i][0] === plan[i][1] ? plan[i][0] : `${plan[i][0]}–${plan[i][1]}`}</small></p>`).join('')}</div>
<div class="wt">${rest.map((g) => `<h3>${esc(g.title).replace(' · ', '<br><small>')}</small></h3>${g.items.map((w) => `<p${w.image ? '' : ' class="np"'}>${w.image ? `<img src="${img(w.image)}" alt="">` : ''}<span>${art(w.de)}</span><small>${w.pl && w.pl !== '–' ? `${esc(w.pl)} · ` : ''}${esc(w.en)}</small></p>`).join('')}`).join('')}</div>
</div></div><footer><b class="fo">${folio}</b><span class="ed">${BOOK_MARK}</span></footer></div>`);

	// 2 · opener, right: the photo with its words pinned on
	folio++;
	const wcode = codeOf(`${LEVEL}/${c.id}/woerter`);
	pages.push(`<div class="page right pins" data-accent="${c.accent}" data-p="${folio}" data-name="${c.n}.pins">
<img class="pano" src="${photo(c.opener.photo, true)}" alt="">
<p class="tagline"><b>${T('Tag 1 · Words first')}</b> ${T('Cover a label with your thumb. Say the word with der, die or das.')}</p>
${c.opener.labels.map((l) => `<div class="pin ${l.side === 'left' ? 'l' : ''}" style="left:${l.x}%;top:${l.y}%"><i></i><span><b>${art(l.de)}</b><small>${l.pl && l.pl !== '–' ? `${esc(l.pl)} · ` : ''}${esc(l.en)}</small></span></div>`).join('')}
<div class="hearw">${qr(wcode)}<span><b>${T('Hear every word')}</b>languagequiz.org/b/${wcode}</span></div>
<b class="fo">${folio}</b></div>`);

	// 3 · the story
	const rd = c.reading;
	const enLines = rd.en.split(' · '); const perLine = enLines.length === rd.lines.length;
	const who = [...new Set(rd.lines.map((l) => l.who).filter(Boolean))];
	const wcls = (w) => 'w-' + (w ?? '').toLowerCase().slice(0, 1);
	pages.push(page(c, { cls: 'story', day: 1, part: 'lesen', eye: T('Lesen · the story'), title: rd.title, sub: rd.intro, thumb: rd.photos[0], strip: strip(0) },
		`<div class="board"><p class="cast">${who.map((w) => `<span class="${wcls(w)}"><b>${esc(w.slice(0, 1))}</b>${esc(w)}</span>`).join('')}${perLine ? `<em>${T('In English · cover this column first')}</em>` : ''}</p>
<div class="dlg${perLine ? ' two' : ''}">${rd.lines.map((l, i) => `<p class="${wcls(l.who)}"><b>${esc((l.who ?? '?').slice(0, 1))}</b><span>${md(l.de).replace(/<(\/?)b>/g, '<$1strong>')}</span>${perLine ? `<small>${md(enLines[i].replace(/^[^:]{1,14}: /, '')).replace(/<(\/?)b>/g, '<$1strong>')}</small>` : ''}</p>`).join('')}</div>
${perLine ? '' : `<div class="en"><b>${T('In English')}</b><p>${esc(rd.en)}</p></div>`}</div>
<p class="now">Jetzt du!</p>
<div class="flow2"><div class="col">${rd.tasks.map((t) => ex(t, false, true)).join('')}${xs('story').map((t) => ex(t, false, true)).join('')}</div><div class="col"></div></div>
<div class="factrow">${rd.fact ? `<p class="fact"><b>Wusstest du?</b> ${md(rd.fact)}</p>` : ''}${rd.photos[1] ? `<figure class="pol"><img src="${photo(rd.photos[1].photo)}" alt=""><figcaption>${md(rd.photos[1].caption)}</figcaption></figure>` : ''}</div>`));

	// 4, 5 · the two rules
	c.grammar.forEach((g, i) => {
		pages.push(page(c, { cls: `rule${i + 1}`, day: i + 2, part: `grammatik-${i + 1}`, eye: T('Grammatik · rule {i} of {n}', { i: i + 1, n: c.grammar.length }), title: g.heading, sub: g.subheading, thumb: g.photo, strip: strip(i + 1) },
			`<div class="board">${g.blocks.map(block).join('')}</div><p class="now">Jetzt du!</p><div class="flow2"><div class="col">${g.check ? ex({ ...g.check, title: `Mini-Check ${i + 1}`, scored: true }) : ''}${[...(PLACE[c.id]?.[`rule${i + 1}`] ?? []).map((k) => c.practise[k]), ...xs(`rule${i + 1}`)].map((e) => ex(e, true, true)).join('')}</div><div class="col"></div></div>${g.fact ? `<p class="fact"><b>Wusstest du?</b> ${md(g.fact)}</p>` : ''}`));
	});

	// 6 · the real document
	const d = c.document;
	const dcut = d.caption.length > 50 ? d.caption.indexOf('. ') : -1;
	pages.push(page(c, { cls: 'doc', day: 3, part: 'alltag', eye: T('Im Alltag · the real thing'), title: dcut > 0 ? d.caption.slice(0, dcut) : d.caption, sub: dcut > 0 ? d.caption.slice(dcut + 2) : '', strip: strip(3) },
		`<div class="dcp${d.tall ? ' tall' : ''}"><figure class="pol"><img src="${photo(d.photo)}" alt=""></figure><div><p class="lead">${md(d.intro)}</p>${d.fact ? `<p class="fact"><b>Wusstest du?</b> ${md(d.fact)}</p>` : ''}${d.transcript ? `<p class="trs">${esc(d.transcript)}</p>` : ''}</div></div>
<div class="flow2 dc"><div class="col">${d.tasks.map((t) => ex(t)).join('')}${xs('doc').map((t) => ex(t)).join('')}</div><div class="col"></div></div>`));

	// 7, 8 · practice: the book's exercises and the new kinds, mixed
	const moved = new Set(Object.values(PLACE[c.id] ?? {}).flat()); const stay = c.practise.filter((_, k) => !moved.has(k)); const half = xs('b').length || stay.length > 5 ? Math.ceil(stay.length / 2) : stay.length;
	const words12 = pictured.filter((w) => /^(der|die|das) /.test(w.de)); const step = Math.max(1, Math.floor(words12.length / 10));
	const bilder = { scored: true, title: 'Bilder-Check', instruction: T('Write each word with der, die or das. No looking back.'), kind: 'tags', items: words12.filter((_, i) => i % step === 0).slice(0, 10).map((w) => ({ image: w.image, label: '', answer: w.de.split(' · ')[0] })) };
	const mix = (base, at) => { const l = [...base]; for (const e of xs(at)) l.splice(Math.min(e.pos ?? l.length, l.length), 0, e); return l; };
	const A = [...mix(stay.slice(0, half), 'a'), ...mix([...stay.slice(half), bilder], 'b')], B = [];
	pages.push(page(c, { cls: 'pa', day: 4, part: 'uebungen-1', eye: T('Übungen · practice {i} of {n}', { i: 1, n: 3 }), title: 'Jetzt du!', sub: T('About 20 minutes: do the exercises in order and stop when the time is up. ★ {extra} = puzzles for another day.', { extra: T('extra') }), body: 'cols', figure: 'story/maya_pose_clue', say: (rd.lines.find((l) => l.who === 'Maya' && plain(l.de).length >= 5 && plain(l.de).length <= 28) ?? {}).de }, A.map((e) => ex(e, true, true)).join('')));
	pages.push(page(c, { cls: 'pb', day: 4, part: 'uebungen-2', eye: T('Übungen · practice {i} of {n}', { i: 2, n: 3 }), title: 'Noch mehr', sub: T('More of the same rules, in new shapes. Take your time: this page can wait until tomorrow.'), body: 'cols' }, B.map((e) => ex(e, true)).join('')));
	pages.push(page(c, { cls: 'pc', day: 4, part: 'uebungen-2', eye: T('Übungen · practice {i} of {n}', { i: 3, n: 3 }), title: 'Und jetzt alles', sub: T('Everything together: reading, building, finding mistakes. Nothing here is new, so trust what you know.'), body: 'cols', strip: strip(4) }, ''));

	// 9 · words without a picture, the chapter's sentences, a puzzle, the look back
	const m = c.more;
	pages.push(page(c, { cls: 'words', day: 5, part: 'mehr', eye: T('Mehr Wörter · words in action'), title: 'Wörter in Aktion', sub: T('The words no photo can show. Each one is at work in a sentence: cover the English and test yourself.') },
		`<div class="board"><div class="pw">${m.words.map((g) => `<div><h3>${esc(g.title)}</h3>${g.items.map((w) => `<p><b>${esc(w.de)}</b> <span>${esc(w.en)}</span>${w.eg ? `<em>${md(w.eg)}</em>` : ''}</p>`).join('')}</div>`).join('')}</div>
<div class="phr"><h3>${T('Sätze zum Mitnehmen · sentences to take away')}</h3><div>${(c.words.verbs ?? []).map((v) => `<p><b>${esc(v.de)}</b><span>${esc(v.en)}</span></p>`).join('')}</div></div></div>
<div class="mine"><h3>${T('Meine Wörter · your own word list')}</h3><p>${T('Words from this chapter that you want to keep. Write each with der, die or das, then in your language, then in a sentence of your own.')}</p><table><thead><tr><th>Wort</th><th>${T('in my language')}</th><th>${T('my sentence')}</th></tr></thead><tbody>${'<tr><td></td><td></td><td></td></tr>'.repeat(4)}</tbody></table></div>
<div class="flow2"><div class="col">${ex(m.use, false, true)}${xs('words').map((t) => ex(t, false, true)).join('')}</div><div class="col"></div></div>`));

	// 10 · write, listen and speak, the score, the answers
	const w = m.write; const score = [];
	st.narrow = true; const recallEx = ex({ ...m.recall, scored: true }); st.narrow = false; const writeEx = ex(w.task);
	const sayX = xs('end').filter((t) => t.kind === 'say').map((t) => ex(t)).join('');
	const endX = xs('end').filter((t) => t.kind !== 'say').map((t) => ex(t)).join('');
	c.grammar.forEach((g, i) => g.check && score.push([`Mini-Check ${i + 1}`, st.points.get([...st.points.keys()].find((k) => k.title === `Mini-Check ${i + 1}`))]));
	score.push(['Bilder-Check', st.points.get(bilder)], ['Weißt du noch?', st.points.get([...st.points.keys()].find((k) => k.title === m.recall.title && k.kind === m.recall.kind && k.scored))]);
	const total = score.reduce((a, [, p]) => a + (p ?? 0), 0);
	const lq = c.listenQuiz && codeOf(c.listenQuiz), sq = speakCodeOf(c), aq = c.quiz && codeOf(c.quiz);
	pages.push(page(c, { cls: 'write', day: 5, part: 'mehr', eye: T('Schreiben · your own text'), title: w.title, sub: w.intro },
		`<div class="en2"><div><div class="model"><span class="lab">${esc(w.model.by)}</span><p class="hand">${esc(w.model.de)}</p>${w.model.en ? `<small>${esc(w.model.en)}</small>` : ''}</div>${writeEx}
<p class="chk"><b>${T('Read your text aloud, then check:')}</b>${w.checklist.map((x) => `<span><i class="bx"></i><span>${md(x)}</span></span>`).join('')}</p></div>
<div><div class="again"><b>${T('Once more, from memory')}</b><span>${T('Cover the model and your text. Write it again, then add one sentence.')}</span>${'<i class="ln grow"></i>'.repeat(6)}</div>${endX}</div></div>`));
	pages.push(page(c, { cls: 'end', day: 5, part: 'mehr', eye: T('Hören, sprechen · the end of the chapter'), title: 'Geschafft!', sub: T('Listen, speak, then count your points. This page closes the chapter.') },
		`<div class="en2"><div>${sayX}<div class="refl"><b>${T('Mein Kapitel · looking back')}</b>${[T('That was easy:'), T('That was hard:'), T('I want to repeat:')].map((q) => `<p><span>${q}</span><i class="ln grow"></i></p><i class="ln full"></i>`).join('')}</div><div class="can"><b>${T('Ich kann … · I can')}</b>${c.canDo.map((g) => `<p><i class="bx"></i>${esc(g)}</p>`).join('')}</div></div>
<div><div class="codes">${[[lq, 'Hören', c.listen?.intro], [sq, 'Sprechen', c.speak?.intro], [aq, 'In der App', T('The chapter’s exercise with instant correction and the medal ladder.')]].filter((x) => x[0]).map(([code, t, txt]) => `<p>${qr(code)}<span><b>${t}</b>${esc(txt)}<small>languagequiz.org/b/${code}</small></span></p>`).join('')}</div>${recallEx}
<div class="score"><b>${T('Kapitel-Check · your score')}</b><div>${score.map(([l, p]) => `<p data-t="${l}"><span>${l} <em></em></span><i class="ln"></i>/ ${p}</p>`).join('')}<p class="tot"><span>${T('Total')}</span><i class="ln"></i>/ ${total}</p></div><small>${T('**{n} or more:** go on. **Fewer:** tomorrow, repeat only the part where you lost the most points, then go on anyway. Never repeat a whole chapter.', { n: Math.ceil(total * 0.75) }).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</small></div></div></div>`));
	KEYS.push(`<div class="key keysrc" data-ch="${c.n}" data-accent="${c.accent}"><b>Kapitel ${c.n} · ${esc(c.title)}</b>${st.key.map((k) => `<span data-n="${k.n}"><b>${k.n}</b> ${esc(k.t)}</span>`).join(' ')}</div>`);
	return pages.join('\n');
}

// ---------- front and back matter ----------
const bundle = JSON.parse(readFileSync(`${root}assets/content/courses/de_cert_a1.json`, 'utf8'));
const photoList = JSON.parse(readFileSync(`${root}assets/content/book2/de_cert_a1/_photos.json`, 'utf8'));
const commons = JSON.parse(readFileSync(`${root}assets/rights/commons.json`, 'utf8'));
const review = JSON.parse(readFileSync(`${root}assets/rights/review.json`, 'utf8')).photos;
const operator = Object.fromEntries([...readFileSync(`${root}src/lib/operator.ts`, 'utf8').matchAll(/(name|email): '([^']+)'/g)].map((m) => [m[1], m[2]]));
const EDITION = ED_LINE;
const foot = (n, label) => `<footer><b class="fo">${n}</b><span class="ed">${BOOK_MARK}${label ? ` · ${label}` : ''}</span></footer>`;
const sideOf = (n) => (n % 2 ? 'right' : 'left');
/** The credit the licence asks for, from Commons' own data (as src/lib/domain/credits.ts). */
function creditLine(id) {
	const c = commons[id]; if (!c) return null;
	const clean = (s) => s.replace(/\(\s*talk(\s*·\s*contribs)?\s*\)/gi, '').replace(/\d{1,2}:\d{2},\s*\d{1,2}\s+\w+\s+\d{4}\s*\(UTC\)/g, '').replace(/^--/, '').replace(/(Unknown author\s*)+/gi, 'Unknown author ').replace(/\(\s*User:\s*([^)]+)\)/gi, '($1)').replace(/^User:\s*/i, '').replace(/\s*This image was originally posted to Flickr[\s\S]*$/i, '').replace(/\s+/g, ' ').replace(/\s+\)/g, ')').replace(/\(\s+/g, '(').trim();
	const author = review[id]?.credit ?? ((c.attribution ? c.attribution : clean(c.artist)) || 'Unknown author');
	const pd = /^public domain$/i.test(c.license); const url = pd ? null : c.licenseUrl || null;
	const lic = url ? `${c.license} (${url.replace(/^https?:\/\//, '').replace(/\/$/, '')})` : T('public domain');
	return `${author}, ${lic}, via Wikimedia Commons, ${c.pageid ? `commons.wikimedia.org/?curid=${c.pageid}` : c.file}, ${T('modified')}`;
}
const extras = (book.extras ?? []).map((id) => bundle.quizzes.find((q) => q.id === id)).filter((q) => q && (q.type === 'reading' || q.type === 'listening') && q.questions?.length);
function cover() {
	const ch = book.chapters.find((c) => c.id === book.cover?.chapter) ?? book.chapters[0];
	return `<div class="page right cover" data-accent="blue" data-p="1" data-name="cover"><img class="cv" src="${photo(ch.opener.photo, true)}" alt="">
<div class="cvp"><b class="lv">${LEVEL}</b><p class="eye">Language Quiz</p><h1><span>${esc(book.title.replace(` ${LEVEL}`, ''))}</span> ${LEVEL}</h1><p class="sub">${esc(book.subtitle)}</p>
<ul><li>${T('12 chapters, each in a real place')}</li><li>${T('Words on photos, rules you can see')}</li><li>${T('Exercises for pen and paper, with all answers')}</li><li>${T('Codes for audio and more practice, free')}</li></ul>
<p class="for"><b>${T('Explained in English')}</b><span>${ED_MARK} · languagequiz.org</span></p></div></div>`;
}
/** Page 2: the imprint German press law asks for, and the contents. */
function contents(xp, kp) {
	const row = (no, t, s, p) => `<p><b>${no}</b><span>${t}${s ? `<small>${s}</small>` : ''}</span><i></i><em>${p}</em></p>`;
	return `<div class="page left toc" data-accent="blue" data-p="2" data-name="contents"><div class="top"><p class="eye">${esc(book.title)} · ${esc(book.subtitle)}</p><h1><span>Inhalt</span></h1></div>
<div class="body"><div class="tocl">${row('', 'So funktioniert das Buch', '', 3)}${book.chapters.map((c, i) => row(c.n, esc(c.title), esc(c.subtitle), 4 + i * 12)).join('')}${extras.length ? row('+', 'Mehr lesen und hören', `${extras.length} ${T('longer texts with questions')}`, xp) : ''}${row('✓', 'Lösungen', '', kp)}${row('', 'Bildnachweise', '', '<u data-credits-page></u>')}</div>
<div class="impr" lang="de"><p><b>Impressum</b> · © ${new Date().getFullYear()} ${esc(operator.name)}. Alle Rechte vorbehalten, mit Ausnahme der Fotos, die unter ihren eigenen Lizenzen stehen (Bildnachweise hinten im Buch).</p>
<p>Herausgeber: ${esc(operator.name)}, Deutschland · ${esc(operator.email)} · languagequiz.org</p><p>${esc(EDITION)}${ED_N ? ` (${ED_MARK})` : ''}. Die aktuelle Ausgabe liegt immer unter languagequiz.org/books.</p>
<p>Texte und Übungen: Language Quiz, geschrieben mit KI-Unterstützung (Anthropic Claude). Abgebildete Dokumente wie Stundenplan, Anzeige oder Zeugnis sind, wo nicht anders genannt, für dieses Buch gesetzt; Personen und Firmen darin sind erfunden. Language Quiz ist unabhängig und nicht mit einem Prüfungsanbieter verbunden.</p></div></div>${foot(2)}</div>`;
}
// The photo above a chapter's title is the part of the place worth looking at (attention crop), not the top edge of the spread photo, which is often sky or a ceiling.
const heads = new Map();
async function needHead(id) {
	const wide = `${root}static/img/photo/wide/${id}.jpg`; const src = existsSync(wide) ? wide : `${root}static/img/photo/web/${id}.jpg`; if (heads.has(id) || !existsSync(src)) return;
	const { default: sharp } = await import('sharp'); const { tmpdir } = await import('node:os'); const { mkdirSync } = await import('node:fs');
	const dir = `${tmpdir().replace(/\\/g, '/')}/book3-head`; mkdirSync(dir, { recursive: true }); const out = `${dir}/${id}.jpg`;
	if (!existsSync(out)) await sharp(src).resize({ width: 1800, height: 900, fit: 'cover', position: sharp.strategy.attention }).jpeg({ quality: 88 }).toFile(out);
	heads.set(id, 'file:///' + out);
}
// The picture over a longer text is shown whole on a cream band: a wide strip cut out of it (tried: a fixed line, then an attention crop) showed a forehead, a kerb or a door handle too often. needBanner is kept unused.
const banner = new Map(); const tall = new Set();
// Photos that say nothing as a strip (an intercom box for a doctor's scene, a close-up of wool): the text opens without a picture.
const NOBANNER = new Set(['quest_a1_2_hoeren_arzt', 'quest_a2_1_hoeren_geschenk']);
async function needBanner(id) {
	const src = `${root}static/img/photo/web/${id}.jpg`; if (banner.has(id) || !photoList[id] || !existsSync(src)) return;
	const { default: sharp } = await import('sharp'); const { tmpdir } = await import('node:os'); const { mkdirSync } = await import('node:fs');
	const dir = `${tmpdir().replace(/\\/g, '/')}/book3-xph`; mkdirSync(dir, { recursive: true }); const out = `${dir}/${id}.jpg`;
	const m = await sharp(src).metadata(); if (m.width / m.height < 1.05) { tall.add(id); return; } // an upright photo is shown whole: a strip of it is a forehead or a pole
	if (!existsSync(out)) await sharp(src).resize({ width: 1600, height: 450, fit: 'cover', position: sharp.strategy.attention }).jpeg({ quality: 86 }).toFile(out);
	banner.set(id, 'file:///' + out);
}
/** One longer text: the text (or, for listening, the code and the questions) on the left page, the other half on the right. */
const XKEY = [];
function extraSpread(x, i) {
	const listening = x.type === 'listening'; const code = codeOf(x.id);
	const label = `Mehr lesen und hören · ${esc(x.passageTitle)}`;
	const mcq = `<div class="mcq">${x.questions.map((q, j) => `<div><p class="q"><b class="mk">${j + 1}</b><span>${esc(q.question)}</span></p><p class="o">${q.options.map((o, k) => `<span><i>${'abcd'[k]}</i>${esc(o)}</span>`).join('')}</p></div>`).join('')}</div>`;
	const text = listening
		? `<div class="board xt talk">${x.passage.split(/\n+/).map((l) => { const m = /^([^\n:]{1,32}):\s*(.*)$/.exec(l); return `<p>${m ? `<b>${esc(m[1])}</b> ${esc(m[2])}` : esc(l)}</p>`; }).join('')}</div>`
		: `<div class="board xt">${x.passage.split(/\n{2,}/).map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;
	const pic = NOBANNER.has(x.id) ? '' : photoList[x.id] && existsSync(`${root}static/img/photo/web/${x.id}.jpg`) ? `<img class="xph drawn" src="${photo(x.id)}" alt="">` : x.image && existsSync(`${root}static/img/${x.image}.webp`) ? `<img class="xph drawn" src="${img(x.image)}" alt="">` : '';
	const head = (n, eye, sub) => `<div class="page ${sideOf(n)} xtra" data-accent="blue" data-p="${n}" data-name="x${i + 1}.${n % 2 ? 'b' : 'a'}"><div class="top"><div class="corner"><b>+</b></div><p class="eye">${eye}</p><h1><span>${esc(x.passageTitle)}</span></h1><p class="sub">${sub}</p></div><div class="body">`;
	const app = code ? `<div class="hearx">${qr(code)}<span><b>${T(listening ? 'Listen with this code' : 'Hear the text read aloud')}</b>languagequiz.org/b/${code}</span></div>` : '';
	XKEY.push(`<span><b>${i + 1}</b> ${esc(x.passageTitle)}: ${x.questions.map((q, j) => `${j + 1}${'abcd'[q.correctIndex]}`).join(' · ')}</span>`);
	const a = ++folio, b = ++folio;
	return listening
		? `${head(a, `${T('Mehr hören · a longer text to listen to')} · ${i + 1}`, T('Listen first, twice if you like, and answer the questions. The text is on the next page: read it only afterwards.'))}${app}${mcq}</div>${foot(a, label)}</div>
${head(b, T('Zum Nachlesen · what you heard'), T('Read what you heard. Underline every word you did not catch, then listen once more.'))}${pic}${text}</div>${foot(b, label)}</div>`
		: `${head(a, `${T('Mehr lesen · a longer text')} · ${i + 1}`, T('Read the whole text once without stopping. Then read it again with a pencil.'))}${pic}${text}${app}</div>${foot(a, label)}</div>
${head(b, T('Fragen zum Text · questions'), T('Circle the right answer. Look back into the text as often as you like.'))}${mcq}<div class="again"><b>${T('In your own words')}</b><span>${T('Write two or three sentences about the text, in German.')}</span>${'<i class="ln grow"></i>'.repeat(4)}</div></div>${foot(b, label)}</div>`;
}
const STAY = {};
async function needStay() { for (const [k, u] of [['ig', 'https://www.instagram.com/language.quiz/'], ['nl', `https://languagequiz.org/newsletter?from=qr-${LEVEL.toLowerCase().replace('.', '-')}-end-all`]]) STAY[k] = await qrSvg(u); }
/** The last page: where the reader hears of new books (Instagram, the newsletter). No page number: it is the inside of the back cover. */
function stayPage() {
	return `<div class="page stay" data-accent="blue" data-name="stay"><div class="stay-in"><p class="eye">languagequiz.org</p><h1><span>Bleib dran!</span></h1>
<div class="stay-c"><div>${STAY.ig}<p><b>Instagram · @language.quiz</b>${T("New books, new editions and a short piece of German every day: follow us on Instagram.")}<small>instagram.com/language.quiz</small></p></div>
<div>${STAY.nl}<p><b>Newsletter</b>${T("The newsletter: new books and new exercises by e-mail. Free, and you can leave with one click.")}<small>languagequiz.org/newsletter</small></p></div></div>
<p class="stay-f">${T("The next book and every new edition of this one are free at languagequiz.org/books.")}</p></div></div>`;
}
function creditsPage() {
	const ids = [...new Set([...book.chapters.flatMap((c) => [c.opener.photo, ...c.reading.photos.map((x) => x.photo), ...c.grammar.flatMap((g) => (g.photo ? [g.photo.photo] : [])), c.document.photo]), ...extras.filter((x) => photoList[x.id] && !NOBANNER.has(x.id)).map((x) => x.id)])];
	const lines = ids.map((id) => { const l = creditLine(id); return l ? `<p><b>${esc((photoList[id]?.title ?? id).replace(/\.[a-z]+$/i, '').replace(/_/g, ' '))}</b>: ${esc(l)}.</p>` : ''; }).join('');
	return `<div class="page credits" data-accent="blue" data-p="0" data-name="credits"><div class="top"><p class="eye">${T('The photos in this book')}</p><h1><span>Bildnachweise</span></h1><p class="sub">${T('Every photo is from Wikimedia Commons, used under the licence named here, cropped and colour-graded.')}</p></div>
<div class="body"><div class="crd">${lines}<p>${T('Word pictures: made with AI (Google Gemini) for Language Quiz. Diagrams and design: Language Quiz.')}</p></div></div><footer><b class="fo"></b><span class="ed">${BOOK_MARK}</span></footer></div>`;
}

// ---------- run ----------
const chapters = book.chapters.filter((c) => c.n >= c0 && c.n <= c1);
for (const c of chapters) {
	for (const part of ['woerter', 'lesen', 'grammatik-1', 'grammatik-2', 'alltag', 'uebungen-1', 'uebungen-2', 'mehr']) await needQr(codeOf(`${LEVEL}/${c.id}/${part}`));
	for (const q of [c.quiz, c.listenQuiz, c.speakQuiz]) if (q) await needQr(codeOf(q));
	await needQr(speakCodeOf(c));
	for (const e of [...(c.practise ?? []), ...(EXTRA[c.id] ?? [])]) if (e.listen) await needQr(hearCodeOf(c, e));
}
folio = 3; // chapter 1 opens on page 4, a left-hand page, as in the book; page 3 explains the book
// every subset the packages ship, each with its own unicode-range: the browser loads only what a book uses
const fontCss = (pkg, file) => readFileSync(`${root}node_modules/@fontsource-variable/${pkg}/${file}`, 'utf8').replace(/url\(\.\/files\/([^)]+)\)/g, (_, f) => `url('${F(`node_modules/@fontsource-variable/${pkg}/files/${f}`)}')`);
const fonts = [['inter', 'wght.css'], ['inter', 'wght-italic.css'], ['source-serif-4', 'wght.css'], ['source-serif-4', 'wght-italic.css'], ...(LANG === 'ar' ? [['noto-sans-arabic', 'wght.css'], ['noto-naskh-arabic', 'wght.css']] : [])].map(([p, f]) => fontCss(p, f)).join('') +
	`@font-face{font-family:'Patrick Hand';src:url('${F('tool/book3/fonts/patrick-hand.woff2')}') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Patrick Hand';src:url('${F('tool/book3/fonts/patrick-hand-ext.woff2')}') format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF;}`;
// the reader's language may need other letters: Cyrillic falls back to the sans, Arabic has its own two faces and runs right to left inside its own lines
const LANGCSS = `body{--hand:'Patrick Hand','Inter Variable',cursive;}` + (LANG === 'ar' ? `body{--serif:'Source Serif 4 Variable','Noto Naskh Arabic Variable',Georgia,serif;--sans:'Inter Variable','Noto Sans Arabic Variable',system-ui,sans-serif;--hand:'Patrick Hand','Noto Sans Arabic Variable',cursive;} .page :is(p,span,small,b,em,i,h1,h3,h4,td,th,li,figcaption){unicode-bidi:plaintext;} .page *{letter-spacing:0!important;} .key > span{unicode-bidi:isolate;direction:ltr;} .cvp ul{direction:rtl;} .cvp li{padding-left:0;padding-right:6mm;text-align:right;} .cvp li::before{left:auto;right:0;}` : '');
const html = `<!doctype html><html lang="${UILANG}"><head><meta charset="utf-8"><title>Deutsch ${LEVEL}</title><style>${fonts}${CSS}${THEME}${ICONS}${LANGCSS}</style></head><body>${await (async () => {
	for (const x of extras) await needQr(codeOf(x.id));
	for (const c of book.chapters) await needHead(c.opener.photo);
	const ch = chapters.map(chapter).join('\n'); const xp = folio + 1; const xs = extras.map(extraSpread).join('\n'); const kp = folio + 1;
	folio++;
	const keys = `<div class="page ${sideOf(folio)} keys" data-accent="blue" data-p="${folio}" data-name="keys"><div class="top"><p class="eye">${T('Check your work')}</p><h1><span>Lösungen</span></h1><p class="sub">${T('The answers, exercise by exercise. A line that starts with “{eg}” shows one good answer: yours can be different.', { eg: T('For example:').replace(':', '') })}</p></div><div class="body"><div class="keycols">${KEYS.join('')}${XKEY.length ? `<div class="key keysrc"><b>Mehr lesen und hören</b>${XKEY.join(' ')}</div>` : ''}</div></div><footer><b class="fo">${folio}</b><span class="ed">${BOOK_MARK}</span></footer></div>`;
	await needStay();
	return cover() + contents(xp, kp) + intro(kp) + ch + xs + keys + creditsPage() + stayPage();
})()}
<script>
// Each page's vertical rhythm stretches or tightens until the page is full: --k scales every gap.
window.MIS = ${JSON.stringify(T('Write the sentences you got wrong on these pages here, correctly. Read them aloud tomorrow.'))};
window.fit = async () => {
	// a pair of choices wider than its column may break after the slash instead of running into the next column
	for (const o of document.querySelectorAll('.k-circle .opts')) { const it = o.closest('.it'); if (it && o.offsetWidth > it.clientWidth + 1) { o.style.whiteSpace = 'normal'; o.style.maxWidth = '100%'; o.style.overflowWrap = 'anywhere'; for (const sl of o.querySelectorAll(':scope > i')) sl.after(document.createElement('wbr')); } }
	// a long word on a word tile gets smaller type before it is ever broken in the middle
	for (const w of document.querySelectorAll('.wt p > span')) { const room = w.clientWidth; const need = () => { w.style.overflowWrap = 'normal'; w.style.width = 'min-content'; const n = w.offsetWidth; w.style.width = ''; w.style.overflowWrap = ''; return n; }; if (need() <= room + 0.5) continue; for (const f of [8.3, 7.8, 7.3, 6.9, 6.5]) { w.style.fontSize = f + 'pt'; if (need() <= room + 0.5) break; } if (need() > room + 0.5) w.style.fontSize = ''; }
	// Arabic edition: a German run inside a right-to-left line is isolated, so its full stop or question mark stays at its own end
	if (${JSON.stringify(LANG)} === 'ar') {
		const AR = /[\u0600-\u06FF]/, LAT = /[A-Za-z\u00C0-\u024F]/;
		const RUN = /(?:[0-9]+[.)] ?)?[„"“(]*[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F0-9 ,;:/–'’„“"()→….!?·-]*[A-Za-z\u00C0-\u024F0-9.!?…“")]|[A-Za-z\u00C0-\u024F][.!?]?/g;
		const rtl = (x) => { const m = x.match(/[A-Za-z\u00C0-\u024F\u0600-\u06FF]/); return !!m && AR.test(m[0]); };
		const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
		for (const t of nodes) { const e = t.parentElement; if (!e || e.closest('script, style, svg, bdi') || !LAT.test(t.data) || !rtl(e.textContent)) continue;
			const frag = document.createDocumentFragment(); let last = 0, any = false; t.data.replace(RUN, (m, i) => { if (m.length > 1 && m.indexOf(' ') < 0 && /[.!]$/.test(m)) m = m.slice(0, -1); if (i > last) frag.append(t.data.slice(last, i)); const b = document.createElement('bdi'); b.dir = 'ltr'; b.textContent = m; frag.append(b); last = i + m.length; any = true; return m; });
			if (!any) continue; if (last < t.data.length) frag.append(t.data.slice(last)); if (/flex|grid/.test(getComputedStyle(e).display)) { const box = document.createElement('bdi'); box.append(frag); t.replaceWith(box); } else t.replaceWith(frag); }
	}

	await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0)));
	const over = (b) => b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1;
	const balance = (root) => { for (const fl of root.querySelectorAll('.flow2')) { const [a, z] = fl.children; a.append(...z.children); const ex = [...a.children]; fl.classList.toggle('one', ex.length < 2); if (ex.length < 2) continue; const h = ex.map((e) => e.offsetHeight + 12); let best = 1, bestv = Infinity; for (let i = 1; i < ex.length; i++) { const v = Math.max(h.slice(0, i).reduce((s, x) => s + x, 0), h.slice(i).reduce((s, x) => s + x, 0)); if (v < bestv) { bestv = v; best = i; } } z.append(...ex.slice(best)); } };
	const tight = (b) => { b.style.setProperty('--k', 0.8); balance(b); return over(b); };
	for (const b of document.querySelectorAll('.body')) balance(b);
	const chs = [...new Set([...document.querySelectorAll('.page[data-ch]')].map((p) => p.dataset.ch))];
	for (const ch of chs) {
		const body = (cls) => document.querySelector('.page.' + cls + '[data-ch="' + ch + '"] .body');
		const pa = body('pa'), pb = body('pb'), pc = body('pc'), doc = body('doc'), words = body('words');
		const setk = (b, k) => { b.style.setProperty('--k', k); balance(b); return over(b); };
		// a rule page keeps what fits of its own practice; the rest joins the pool
		const shed = (b) => { const out = []; while (tight(b)) { const mv = [...b.querySelectorAll('.ex[data-mv]')].pop(); if (!mv) break; mv.remove(); out.unshift(mv); } return out; };
		const sb = body('story'); if (tight(sb)) sb.querySelector('.factrow .pol')?.remove(); if (tight(sb)) sb.classList.add('sm'); const r0 = shed(sb); const _r = 0, r1 = shed(body('rule1')), r2 = shed(body('rule2'));
		// the words page: fewer rows in the own word list first, then its puzzle joins the pool
		const tooFull = (b) => { b.style.setProperty('--k', 0.62); balance(b); return over(b); };
		while (tooFull(words) && words.querySelectorAll('.mine tbody tr').length > 3) words.querySelector('.mine tbody tr').remove();
		const r3 = []; while (tooFull(words)) { const mv = [...words.querySelectorAll('.ex[data-mv]')].pop(); if (!mv) break; mv.remove(); r3.unshift(mv); }
		const pool = [...r0, ...r2, ...r1, ...r3, ...pa.querySelectorAll(':scope > .ex')];
		// the pool runs on through the document page (after its own tasks), the two practice pages and the words page
		// (before its own), each filled to the same looseness T; the loosest T that places everything wins
		const dcol = doc.querySelector('.flow2 > .col'), wfl = words.querySelector('.flow2'), wcol = wfl.children[0];
		const own = [...wfl.querySelectorAll('.ex')];
		const r2col = body('rule2').querySelector('.flow2 > .col');
		const spots = [
			{ b: body('rule2'), add: (e) => { r2col.append(...r2col.parentElement.children[1].children); r2col.append(e); } },
			{ b: doc, add: (e) => { dcol.parentElement.children[0].append(...dcol.parentElement.children[1].children); dcol.append(e); } },
			{ b: pa, multi: true, add: (e) => pa.append(e) }, { b: pb, multi: true, add: (e) => pb.append(e) }, { b: pc, multi: true, add: (e) => pc.append(e) },
			{ b: words, add: (e) => { wcol.append(...wfl.children[1].children); wcol.insertBefore(e, own[0]); } },
			// a story page with room to spare takes an exercise at its foot
			{ b: sb, add: (e) => sb.append(e) },
			// the writing page has room under its model text: the last place before anything is left out
			{ b: body('write'), add: (e) => { const R = body('write').querySelectorAll('.en2 > div')[1]; const ag = R.querySelector('.again'); while (ag && ag.querySelectorAll('.ln').length > 3) ag.lastElementChild.remove(); R.insertBefore(e, R.firstChild); } }
		];
		let placed = false; const DROP = ['sort', 'odd', 'scramble', 'series', 'search', 'build', 'grid', 'bank', 'write', 'order', 'label', 'cross'];
		const key0 = document.querySelector('.keysrc[data-ch="' + ch + '"]');
		let lastLeft = [];
		// a page takes a unit at its end, or (two-column practice pages) wherever it closes a gap at the foot of a column
		const tryAt = (s, u, T) => {
			for (const e of u) s.add(e); if (!setk(s.b, T)) return true; for (const e of u) e.remove();
			if (s.multi) for (const k of [...s.b.children]) { if (k.previousElementSibling?.dataset.x === 'chat') continue; for (const e of u) s.b.insertBefore(e, k); if (!setk(s.b, T)) return true; for (const e of u) e.remove(); }
			setk(s.b, T); return false;
		};
		// last places of all on the practice pages: the word strip at the foot gives way, then the page prints a touch smaller
		const roomy = (u) => {
			const prs = spots.filter((s) => [pa, pb, pc].includes(s.b)).reverse();
			for (const s of prs) { const st = s.b.closest('.page').querySelector('.strip'); if (!st) continue; const par = st.parentNode, nx = st.nextSibling; st.remove(); if (tryAt(s, u, 0.8)) return true; par.insertBefore(st, nx); setk(s.b, 1); }
			for (const z of [0.95, 0.91, 0.88, 0.85, 0.82]) for (const s of prs) { const was = s.b.style.getPropertyValue('--sq'); if (was && +was <= z) continue; s.b.classList.add('squeeze'); s.b.style.setProperty('--sq', z); if (tryAt(s, u, 0.62)) return true; if (was) s.b.style.setProperty('--sq', was); else { s.b.classList.remove('squeeze'); s.b.style.removeProperty('--sq'); } setk(s.b, 0.62); }
			return false;
		};
		while (!placed) {
		for (const T of [1.7, 1.5, 1.35, 1.2, 1.1, 1, 0.9, 0.8, 0.7, 0.62]) {
			for (const e of pool) e.remove();
			// first fit, in order: a page takes every exercise it still has room for; a chat and its reply stay together
			const units = []; for (let j = 0; j < pool.length; j++) { if (pool[j].dataset.x === 'chat' && pool[j + 1]) { units.push([pool[j], pool[j + 1]]); j++; } else units.push([pool[j]]); }
			// in order first; if that leaves something over, once more with the pairs that must stay together placed first
			let left = units;
			for (const big of [false, true]) {
				if (big) { if (!units.some((u) => u.length > 1)) break; for (const e of pool) e.remove(); for (const s of spots) setk(s.b, T); }
				left = big ? [...units.filter((u) => u.length > 1), ...units.filter((u) => u.length < 2)] : units;
				for (const s of spots) {
					const rest = [];
					for (const u of left) if ((s.b === words && u.some((e) => e.classList.contains('k-tags') && e.querySelector('.pts'))) || (big && u.length > 1 && !s.multi) || !tryAt(s, u, T)) rest.push(u);
					setk(s.b, T); left = rest;
				}
				if (!left.length) break;
			}
			if (!left.length) { placed = true; break; }
			lastLeft = left.flat();
		}
		if (placed) break;
		// more than the chapter can hold: the least needed of the added exercises goes
		let victim = null; for (const set of [lastLeft, pool]) { for (const kd of DROP) { victim = set.filter((e) => e.dataset.x === kd).pop(); if (victim) break; } if (victim) break; }
		// nothing left that may go: the last exercise without a place (never half of a chat pair) takes the same last places, and is never left out
		let keep = false;
		if (!victim) { victim = lastLeft.filter((e) => e.dataset.x !== 'chat' && pool[pool.indexOf(e) - 1]?.dataset.x !== 'chat' && !e.dataset.tried).pop(); keep = !!victim; if (victim) victim.dataset.tried = 1; }
		// a chat and its reply without a place: together they get the same last places on a practice page
		if (!victim) { const pr = lastLeft.filter((e) => !e.dataset.tried); if (pr.length && pr.length <= 3) { const at = pr.map((e) => pool.indexOf(e)); for (const e of pr) { e.dataset.tried = 1; pool.splice(pool.indexOf(e), 1); e.remove(); } if (roomy(pr)) continue; pr.forEach((e, i) => pool.splice(at[i], 0, e)); continue; } }
		if (!victim) { for (const e of pool) if (!e.isConnected) pb.append(e); break; }
		const vi = pool.indexOf(victim); pool.splice(vi, 1); victim.remove();
		// the words page gives up rows of the reader's own word list for it
		{ const tb = words.querySelector('.mine tbody'); const rows = tb ? [...tb.children] : []; if (rows.length > 2) { for (const r of rows.slice(2)) r.remove(); let ok = false; for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt(spots[5], [victim], 0.8)) { ok = true; break; } } if (!ok) for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt({ b: words, add: (e) => words.append(e) }, [victim], 0.8)) { ok = true; break; } } if (ok) continue; { const mine = words.querySelector('.mine'), mp = mine.parentNode, mn = mine.nextSibling; mine.remove(); for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt({ b: words, add: (e) => words.append(e) }, [victim], 0.8)) { ok = true; break; } } if (ok) continue; mp.insertBefore(mine, mn); } victim.style.zoom = ''; tb.append(...rows.slice(2)); setk(words, 1); } }
		// before it is left out, the exercise gets the free room on the writing page
		if (tryAt(spots[spots.length - 1], [victim], 1)) continue;
		// or the writing page's second task moves under the first, and the whole right column is free
		{ const wb = body('write'), [WL, WR] = wb.querySelectorAll('.en2 > div'); const mv = [...WR.querySelectorAll(':scope > .ex')].filter((e) => !pool.includes(e) && e !== victim); const chk = WL.querySelector('.chk');
			if (mv.length && !wb.dataset.moved) { for (const e of mv) WL.insertBefore(e, chk); let ok = false; for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt({ b: wb, add: (e) => WR.append(e) }, [victim], 0.8)) { ok = true; break; } } if (ok) { wb.dataset.moved = 1; continue; }
				// and the lines for writing it once more give way
				const ag = WR.querySelector('.again'), agn = ag?.nextSibling; if (ag) { ag.remove(); for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt({ b: wb, add: (e) => WR.append(e) }, [victim], 0.8)) { ok = true; break; } } if (ok) { wb.dataset.moved = 1; continue; } WR.insertBefore(ag, agn); }
				victim.style.zoom = ''; for (const e of mv) WR.append(e); setk(wb, 1); } }
		// then the closing page: beside the speaking task, and in place of the looking-back lines if it must
		{ const eb = body('end'), L = eb.querySelector('.en2 > div'), refl = L.querySelector('.refl'); const es = { b: eb, add: (e) => L.insertBefore(e, L.querySelector('.refl, .can')) };
			if (tryAt(es, [victim], 1)) continue;
			if (eb.dataset.norefl) { let ok = false; for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt(es, [victim], 0.8)) { ok = true; break; } } if (ok) continue; victim.style.zoom = ''; }
			if (refl && !eb.dataset.norefl) { const nx = refl.nextSibling; refl.remove(); let ok = false; for (const z of ['', 0.9, 0.82]) { victim.style.zoom = z; if (tryAt(es, [victim], 0.8)) { ok = true; break; } } if (ok) { eb.dataset.norefl = 1; continue; } victim.style.zoom = ''; L.insertBefore(refl, nx); } }
		// last of all: a practice page prints a touch smaller and takes it
		if (roomy([victim])) continue;
		if (keep) { pool.splice(vi, 0, victim); continue; }
		key0.querySelector('span[data-n="' + victim.dataset.n + '"]')?.remove();
		(window.dropped ??= []).push(ch + ': ' + victim.querySelector('.t').textContent + ' [' + victim.dataset.x + ']');
		}
		// the three practice pages share the work: a crowded page hands its last exercise to the emptier page after it
		const PUZ = ['label', 'cross', 'search', 'scramble', 'sort', 'odd', 'series'];
		for (const [from, to] of [[pb, pc], [pa, pb], [pb, pc], [pa, pb], [pb, pc]]) for (let n = 0; n < 6; n++) {
			const H = (x) => [...x.querySelectorAll(':scope > .ex')].reduce((t, e) => t + e.offsetHeight, 0); const all = [...from.querySelectorAll(':scope > .ex')]; const last = all.pop(), prev = all.pop();
			if (!last || last.dataset.x === 'chat') break;
			// a chat and the exercise that answers it move together; a puzzle after a chat is on its own
			const unit = prev?.dataset.x === 'chat' && !PUZ.includes(last.dataset.x) ? [prev, last] : [last];
			if (from === pa && !unit.every((e) => pool.includes(e))) break;
			const hu = unit.reduce((t, e) => t + e.offsetHeight, 0);
			if (H(from) - H(to) < hu * 1.05) break;
			const back = last.nextSibling; for (const e of [...unit].reverse()) to.insertBefore(e, to.firstChild);
			if (setk(to, 1.1)) { for (const e of unit) from.insertBefore(e, back); setk(to, 1); break; }
		}
		// a practice page that had to print smaller hands its first exercises back to the page before it, if that one has room, and grows again
		for (const [from, to] of [[pc, pb], [pb, pa], [pc, pb]]) if (from.classList.contains('squeeze')) {
			for (let n = 0; n < 3; n++) { const first = from.querySelector(':scope > .ex'); if (!first || !pool.includes(first) || first.dataset.x === 'chat') break; to.append(first); if (setk(to, 0.8)) { from.insertBefore(first, from.firstChild); setk(to, 1); break; } }
			from.classList.remove('squeeze'); from.style.removeProperty('--sq');
			if (setk(from, 0.62)) for (const z of [0.97, 0.95, 0.91, 0.88, 0.85]) { from.classList.add('squeeze'); from.style.setProperty('--sq', z); if (!setk(from, 0.62)) break; }
		}
		const tb = words.querySelector('.mine tbody'); while (tb && tb.children.length < 5) { tb.append(tb.children[0].cloneNode(true)); if (setk(words, 1.15)) { tb.lastChild.remove(); break; } }
		// number the exercises as they now stand, and the answers with them
		const exs = [...document.querySelectorAll('.page[data-ch="' + ch + '"] .ex')]; const map = new Map();
		exs.forEach((e, i) => { map.set(e.dataset.n, i + 1); e.querySelector('.no').textContent = i + 1; });
		for (const sp of document.querySelectorAll('.page.end[data-ch="' + ch + '"] .score p[data-t]')) { const e = exs.find((x) => x.querySelector('.pts') && x.querySelector('.t').textContent === sp.dataset.t); if (e) sp.querySelector('em').textContent = 'p. ' + e.closest('.page').dataset.p; }
		const key = document.querySelector('.keysrc[data-ch="' + ch + '"]');
		const spans = [...key.querySelectorAll('span[data-n]')].sort((x, y) => map.get(x.dataset.n) - map.get(y.dataset.n));
		for (const s of spans) { s.querySelector('b').textContent = map.get(s.dataset.n); key.append(s); }
	}
	for (let kp = document.querySelector('.page.keys'); kp;) {
		const b = kp.querySelector('.body'), cols = kp.querySelector('.keycols'); b.style.setProperty('--k', 0.7);
		if (!over(b) || cols.children.length < 2) break;
		const np = kp.cloneNode(true), nc = np.querySelector('.keycols'); nc.innerHTML = ''; const pn = +kp.dataset.p + 1;
		np.dataset.p = pn; np.dataset.name = 'keys' + pn; np.classList.toggle('left'); np.classList.toggle('right'); np.querySelector('.fo').textContent = pn; kp.after(np);
		const mv = []; while (over(b) && cols.children.length > 1) { mv.unshift(cols.lastElementChild); cols.lastElementChild.remove(); }
		nc.append(...mv); kp = np;
	}
	{ const cr = document.querySelector('.page.credits'), last = [...document.querySelectorAll('.page.keys')].pop(); if (cr && last) { const n = +last.dataset.p + 1; cr.dataset.p = n; cr.classList.add(n % 2 ? 'right' : 'left'); cr.querySelector('.fo').textContent = n; for (const u of document.querySelectorAll('[data-credits-page]')) u.textContent = n; } }
	// side-by-side gap items that do not fit their slot take one column fewer
	for (const g of document.querySelectorAll('.its.inl')) { let n = +getComputedStyle(g).getPropertyValue('--n') || 1; while (n > 1 && [...g.children].some((it) => it.scrollWidth > it.clientWidth + 1 || it.lastElementChild?.getBoundingClientRect().right > it.getBoundingClientRect().right + 1)) g.style.setProperty('--n', --n); }
	// pinned words: a label never covers the instruction line, the listening card, the page number, another label, or leaves the page
	for (const p of document.querySelectorAll('.page.pins')) {
		const pr = p.getBoundingClientRect(), box = (e) => e.getBoundingClientRect();
		const hit = (a, b, g = 2) => a.left < b.right + g && a.right > b.left - g && a.top < b.bottom + g && a.bottom > b.top - g;
		const fixed = [...p.querySelectorAll('.tagline, .hearw, .fo')];
		const pins = [...p.querySelectorAll('.pin')];
		const bad = (pin) => { const s = box(pin.querySelector('span')); return s.left < pr.left + 8 || s.right > pr.right - 8 || s.top < pr.top + 8 || s.bottom > pr.bottom - 8 || fixed.some((f) => hit(s, box(f))) || pins.some((o) => o !== pin && (hit(s, box(o.querySelector('span')), 0) || hit(s, box(o.querySelector('i')), -5))); };
		// a dot under the instruction line moves just below it; a dot under the listening card makes the card move
		const tag = p.querySelector('.tagline'), hw = p.querySelector('.hearw'), dots = pins.map((x) => x.querySelector('i'));
		if (tag) for (const pin of pins) if (hit(box(pin.querySelector('i')), box(tag), 1)) pin.style.top = (box(tag).bottom - pr.top + 14) + 'px';
		if (hw) for (const pos of ['', 'r', 'tr', 'ml']) { hw.className = 'hearw ' + pos; if (!dots.some((d) => hit(box(d), box(hw), 3))) break; }
		for (const pin of pins) {
			if (!bad(pin)) continue;
			const sp = pin.querySelector('span'), was = pin.classList.contains('l'); let ok = false;
			search: for (const dy of [0, 10, -10, 18, -18, 26, -26, 40, -40, 56, -56, 76, -76]) for (const side of [was, !was]) { pin.classList.toggle('l', side); sp.style.transform = dy ? 'translateY(' + dy + 'px)' : ''; if (!bad(pin)) { ok = true; break search; } }
			if (!ok) { pin.classList.toggle('l', was); sp.style.transform = ''; pin.dataset.clash = '1'; }
		}
	}
	// the speech bubble beside the figure of a practice page never covers the intro line: the line ends before it
	for (const says of document.querySelectorAll('.top > .says')) { const sub = says.parentElement.querySelector('.sub'); if (!sub) continue; const a = says.getBoundingClientRect(), r = sub.getBoundingClientRect(); if (a.top < r.bottom && a.bottom > r.top) { const rtlp = getComputedStyle(sub).direction === 'rtl' || sub.matches('[dir=rtl]'); const w = a.left - r.left - 12; if (w > 200 && a.left > r.left) sub.style.maxWidth = w + 'px'; } }
	const rep = [];
	for (const p of document.querySelectorAll('.page')) {
		const b = p.querySelector('.body'); if (!b) continue;
		// the hand-written call to work stands only above work
		if (!b.querySelector('.ex')) b.querySelector('p.now')?.remove();
		if (p.classList.contains('opener')) { for (const k of [1.1, 0.95, 0.8, 0.65, 0.5, 0.4]) { if (p.querySelector('.plate').offsetHeight <= 880) break; b.style.setProperty('--k', k); } const h = p.querySelector('.plate').offsetHeight; p.style.setProperty('--plate', h + 'px'); rep.push(h > 880 ? { p: p.dataset.p, name: p.dataset.name, k: 0, over: h - 880 } : { p: p.dataset.p, name: p.dataset.name, k: 1.25 }); continue; }
		let lo = 0.45, hi = 2.6; b.style.setProperty('--k', lo);
		// a page in two flowing columns can fit at a looser rhythm and not at the tightest (a block that must stay whole jumps a column): start from a rhythm that fits
		if (b.classList.contains('cols') && over(b)) for (let k = 0.5; k <= 1.31; k += 0.04) { b.style.setProperty('--k', k); if (!over(b)) { lo = k; break; } } b.style.setProperty('--k', lo);
		if (p.matches('.end, .write')) {
			const [L, R] = p.querySelectorAll('.en2 > div');
			// the two columns even out: a loose block of the longer one moves across while that shortens the page
			const bal = () => { for (let n = 0; n < 5; n++) { const H = (c) => [...c.children].reduce((t, x) => t + x.offsetHeight + 10, 0); const [lg, sh] = H(R) > H(L) ? [R, L] : [L, R]; const d = H(lg) - H(sh); const mv = [...lg.querySelectorAll(':scope > .score, :scope > .can, :scope > .again, :scope > .codes, :scope > .chk')].filter((x) => x.offsetHeight + 8 < d).sort((x, y) => y.offsetHeight - x.offsetHeight)[0]; if (!mv) break; const was = Math.max(H(L), H(R)), back = mv.nextSibling; const sc = mv.matches('.score') ? null : sh.querySelector(':scope > .score'); sc ? sc.before(mv) : sh.append(mv); if (Math.max(H(L), H(R)) > was - 12) { lg.insertBefore(mv, back); break; } } };
			bal();
			if (p.matches('.write')) { const ag = p.querySelector('.again'); b.style.setProperty('--k', 1.25); while (ag && !over(b) && ag.querySelectorAll('.ln').length < 18) ag.append(ag.querySelector('.ln').cloneNode(true)); if (ag && over(b)) ag.lastElementChild.remove(); b.style.setProperty('--k', lo); { const own = L.querySelector(':scope > .ex.k-gaps:not([data-x])'), its = own ? [...own.querySelectorAll('.it')] : []; const free = () => L.clientHeight - [...L.children].reduce((t, x) => t + x.offsetHeight + 12, 0); for (let n = 0; its.length && n < 10 && free() > 34; n++) { const ln = document.createElement('i'); ln.className = 'ln full'; its[n % its.length].append(ln); if (over(b)) { ln.remove(); break; } } } }
			// a code box has to go: the speaking box when the speaking exercise on this page prints the same code, else the app box
			const codeBox = () => { const c = p.querySelectorAll('.codes p'), at = (e) => (e?.textContent ?? '').split('/b/')[1]?.trim(); return c[1] && at(c[1]) && at(c[1]) === at(p.querySelector('.tutor')) ? c[1] : c[2]; };
			for (const sel of ['.refl', '.again', codeBox, '.can']) if (over(b)) { (typeof sel === 'string' ? p.querySelector(sel) : sel())?.remove(); bal(); }
		}
		// the word strip would print the answers of a picture puzzle on the same page
		if (p.querySelector('.k-cross, .k-label, .k-scramble, .k-search, .k-sort')) p.querySelector('.strip')?.remove();
		if (over(b)) p.querySelector('.strip')?.remove();
		if (over(b)) b.classList.add('sm');
		if (p.matches('.xtra')) for (const step of [() => p.querySelector('.again')?.remove(), () => { const h = p.querySelector('.body > .hearx'); if (h) { h.classList.add('intop'); p.querySelector('.top').append(h); } }, () => p.querySelector('.xph')?.remove(), () => b.classList.add('xs'), () => b.classList.add('xxs')]) if (over(b)) step();
		if (over(b) && p.classList.contains('words')) { const tb = p.querySelector('.mine tbody'); while (tb && over(b) && tb.children.length > 2) tb.lastChild.remove(); }
		if (over(b) && p.classList.contains('story')) { const f = b.querySelector('.factrow .fact'), to = document.querySelector('.page.doc[data-ch="' + p.dataset.ch + '"] .dcp > div'); if (f && to) to.append(f); }
		// last resort for a page a few lines too long: everything on it a touch smaller
		if (over(b) && !p.matches('.keys')) for (const z of [0.97, 0.94, 0.91]) { b.classList.add('squeeze'); b.style.setProperty('--sq', z); if (!over(b)) break; if (z === 0.91) { b.classList.remove('squeeze'); b.style.removeProperty('--sq'); } }
		// a long word in the word list prints smaller before it is ever broken in the middle
		for (const w of p.querySelectorAll('.wt p > span')) { w.style.overflowWrap = 'normal'; for (const f of [8.2, 7.7, 7.2, 6.8]) { if (w.scrollWidth <= w.clientWidth + 1) break; w.style.fontSize = f + 'pt'; } if (w.scrollWidth > w.clientWidth + 1) w.style.overflowWrap = ''; }
		// a table heading too long for its column: smaller letters, then it may break
		const cells = () => {
		for (const th of p.querySelectorAll('.gr th')) { for (const f of [6, 5.5, 5, 4.6, 4.3]) { if (th.scrollWidth <= th.clientWidth + 1) break; th.style.fontSize = f + 'pt'; th.style.letterSpacing = '0'; th.style.padding = '0.4mm 0.5mm'; } if (th.scrollWidth > th.clientWidth + 1) th.style.overflowWrap = 'anywhere'; }
		for (const td of p.querySelectorAll('.gr td:not(.gap)')) if (!td.children.length) for (const f of [8.4, 7.8, 7.2, 6.8].filter((x) => x < parseFloat(getComputedStyle(td).fontSize) * 0.75)) { if (td.scrollWidth <= td.clientWidth + 1) break; td.style.setProperty('font-size', f + 'pt', 'important'); }
		for (const td of p.querySelectorAll('.gr td:not(.gap)')) if (!td.children.length && td.scrollWidth > td.clientWidth + 1) { td.style.setProperty('padding-left', '0.5mm', 'important'); td.style.setProperty('padding-right', '0.3mm', 'important'); for (const f of [6.3, 5.9, 5.5, 5.1]) { if (td.scrollWidth <= td.clientWidth + 1) break; td.style.setProperty('font-size', f + 'pt', 'important'); } if (td.scrollWidth > td.clientWidth + 1) td.style.overflowWrap = 'anywhere'; }
		// a heading too long for its column keeps the star and drops the word beside it (the page's first line explains the star)
		for (const st of p.querySelectorAll('.ex h4 .star')) { const e = st.closest('.ex').getBoundingClientRect(), r = st.getBoundingClientRect(); if (r.right > e.right + 1 || r.left < e.left - 1) st.textContent = '\u2605'; }
		}; cells();
		if (over(b)) { rep.push({ p: p.dataset.p, name: p.dataset.name, k: 0, over: Math.max(b.scrollHeight - b.clientHeight, b.scrollWidth - b.clientWidth) + (b.scrollWidth - b.clientWidth > 1 ? ' (width: ' + [...b.querySelectorAll('*')].filter((x) => x.getBoundingClientRect().right > b.getBoundingClientRect().right + 1).slice(0, 3).map((x) => x.tagName + '.' + x.className + ' “' + x.textContent.slice(0, 30) + '”').join(' | ') + ')' : ' (height)') }); continue; }
		// a page with room to spare prints its exercises a little larger before it spreads them out
		if (!p.matches('.keys, .intro, .toc, .credits')) { const work = p.matches('.pa, .pb, .pc'); b.style.setProperty('--k', work ? 1.45 : 1.9); if (!over(b)) { for (const z of p.matches('.xtra') ? [1.3, 1.2, 1.1, 1.05] : work ? [1.2, 1.16, 1.12, 1.08, 1.04] : [1.1, 1.05]) { b.style.setProperty('--z', z); b.classList.add('roomy'); if (!over(b)) break; b.classList.remove('roomy'); b.style.removeProperty('--z'); } } b.style.setProperty('--k', lo); cells(); }
		// a practice page that stays a quarter empty gets a place to collect mistakes, as many lines as there is room for
		if (p.matches('.pa, .pb, .pc')) { b.style.setProperty('--k', 1.2); if (over(b)) b.style.setProperty('--k', lo); const B = b.getBoundingClientRect(); const low = Math.max(B.top, ...[...b.querySelectorAll('.ex')].map((e) => e.getBoundingClientRect().bottom)); const exs = [...b.querySelectorAll(':scope > .ex')]; const mid = B.left + B.width / 2; if (exs.length > 1 && !exs.some((e) => e.getBoundingClientRect().left > mid - 20)) { const hs = exs.map((e) => e.getBoundingClientRect().height); const tot = hs.reduce((x, y) => x + y, 0); let best = 1, bd = Infinity, acc = 0; for (let i = 1; i < exs.length; i++) { acc += hs[i - 1]; const d = Math.abs(tot - 2 * acc); if (d < bd) { bd = d; best = i; } } exs[best].style.breakBefore = 'column'; if (over(b) && b.scrollWidth - b.clientWidth > 1) exs[best].style.paddingRight = '5mm'; /* a tilted photo sticks out of the right column */ if (over(b)) { exs[best].style.paddingRight = ''; const z0 = b.style.getPropertyValue('--z'), r0 = b.classList.contains('roomy'); for (const z of [1.16, 1.12, 1.08, 1.04]) { if (!r0 || z >= +z0) continue; b.style.setProperty('--z', z); if (!over(b)) break; } if (over(b)) { b.classList.remove('roomy'); b.style.removeProperty('--z'); } if (over(b)) { exs[best].style.breakBefore = ''; if (r0) { b.classList.add('roomy'); b.style.setProperty('--z', z0); } } } } const lowOf = (f) => Math.max(B.top, ...exs.map((e) => e.getBoundingClientRect()).filter(f).map((r) => r.bottom)); const freeL = B.bottom - lowOf((r) => r.left < mid - 20), freeR = B.bottom - lowOf((r) => r.left > mid - 20);
			const both = Math.min(freeL, freeR) / B.height >= 0.24 || (freeL + freeR) / B.height >= 0.42; if (exs.length && (both || Math.max(freeL, freeR) / B.height >= 0.3)) { const m = document.createElement('div'); m.className = 'mis'; m.innerHTML = '<b>Meine Fehler</b><span>' + window.MIS + '</span>'; const ln = () => { const i = document.createElement('i'); i.className = 'ln'; return i; }; if (both) { b.append(m); for (let n = 0; n < 12 && !over(b); n++) m.append(ln()); if (over(b)) m.lastElementChild.remove(); if (m.querySelectorAll('.ln').length < 3 || over(b)) m.remove(); }
				// one column ends early beside a full one: the block takes the rest of that column
				if (!m.isConnected && Math.max(freeL, freeR) / B.height >= 0.3) { const left = freeL > freeR; const col = exs.filter((e) => { const r = e.getBoundingClientRect(); return left ? r.left < mid - 20 : r.left > mid - 20; }); const after = col[col.length - 1]; if (after) { m.classList.add('one'); m.querySelectorAll('.ln').forEach((x) => x.remove()); after.after(m); const x0 = after.getBoundingClientRect().left; const ok = () => !over(b) && Math.abs(m.getBoundingClientRect().left - x0) < 4 && m.getBoundingClientRect().bottom <= B.bottom + 1 && exs.every((e, i) => Math.abs(e.getBoundingClientRect().left - pos[i]) < 4); const pos = []; m.remove(); exs.forEach((e) => pos.push(e.getBoundingClientRect().left)); after.after(m); for (let n = 0; n < 12 && ok(); n++) m.append(ln()); if (!ok()) m.querySelector('.ln:last-child')?.remove(); if (m.querySelectorAll('.ln').length < 3 || !ok()) m.remove(); } } }
			b.style.setProperty('--k', lo); }
		{ const lo0 = lo; for (let i = 0; i < 12; i++) { const mid = (lo + hi) / 2; b.style.setProperty('--k', mid); if (over(b)) hi = mid; else lo = mid; }
		b.style.setProperty('--k', lo); if (over(b)) { lo = lo0; b.style.setProperty('--k', lo); } }
		// a column shorter than its neighbour loosens on its own, so the slack spreads inside it and leaves no hole
		for (const c of p.querySelectorAll('.flow2:not(.one) > .col, .en2 > div')) { if (c.children.length < 1) continue; const fits = () => { c.style.justifyContent = 'flex-start'; const r = c.lastElementChild.getBoundingClientRect().bottom - c.getBoundingClientRect().top <= c.clientHeight + 0.5; c.style.justifyContent = ''; return r; }; let a = lo, z = Math.min(lo * 2.4, 2.6); for (let i = 0; i < 9; i++) { const m = (a + z) / 2; c.style.setProperty('--k', m); if (fits() && !over(b)) a = m; else z = m; } c.style.setProperty('--k', a); }
		rep.push({ p: p.dataset.p, name: p.dataset.name, k: Math.round(lo * 100) / 100, n: p.querySelectorAll('.ex').length });
	}
	return rep;
};
</script></body></html>`;
writeFileSync(`${out}/book.html`, html);

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => p && existsSync(p));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 3600000, args: ['--allow-file-access-from-files'] });
const pg = await browser.newPage();
await pg.setViewport({ width: 1000, height: 1300 });
await pg.goto(pathToFileURL(`${out}/book.html`).href, { waitUntil: 'load' });
const rep = await pg.evaluate(() => window.fit());
for (const d of await pg.evaluate(() => window.dropped ?? [])) console.log('dropped', d);
// where everything stands now and the number it prints with: for the app's chapter pages and the audit (layout.mjs, app.mjs)
{ const L = await pg.evaluate(readLayout); writeFileSync(`${out}/layout.json`, JSON.stringify(L.pages)); writeFileSync(`${out}/keys.json`, JSON.stringify(L.keys)); writeFileSync(`${out}/appx.json`, JSON.stringify(APPX)); }
// once everything stands where it will print: a table cell whose word still sticks out gets smaller letters
await pg.evaluate(() => { for (const td of document.querySelectorAll('.gr td:not(.gap)')) if (!td.children.length) for (const f of [8.4, 7.8, 7.2, 6.8, 6.4].filter((x) => x < parseFloat(getComputedStyle(td).fontSize) * 0.75)) { if (td.scrollWidth <= td.clientWidth + 1) break; td.style.setProperty('font-size', f + 'pt', 'important'); td.style.setProperty('padding-left', '0.5mm', 'important'); td.style.setProperty('padding-right', '0.5mm', 'important'); } });
const audit = await pg.evaluate(() => {
	const out = [];
	for (const p of document.querySelectorAll('.page')) {
		const P = p.getBoundingClientRect(), id = 'page ' + p.dataset.p + ' ' + p.dataset.name + ': ';
		for (const i of p.querySelectorAll('img')) if (!i.naturalWidth) out.push(id + 'broken image ' + i.getAttribute('src').split('/').pop());
		const bad = /undefined|\[object|NaN|\[[a-z]+\]/.exec(p.innerText); if (bad) out.push(id + 'bad text "' + p.innerText.slice(Math.max(0, bad.index - 30), bad.index + 30).replace(/\n/g, ' ') + '"');
		for (const e of p.querySelectorAll('.body *, .strip *')) {
			if (e.closest('svg') || e.closest('.pano')) continue;
			const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
			if (r.right > P.right - 20 || r.left < P.left + 20) out.push(id + 'outside the margin: ' + e.tagName + '.' + e.className + ' "' + e.textContent.slice(0, 30) + '"');
			else if (e.children.length === 0 && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') out.push(id + 'text cut or spilling: ' + e.tagName + '.' + e.className + ' "' + e.textContent.slice(0, 40) + '"');
		}
		for (const x of p.querySelectorAll('.pin[data-clash]')) out.push(id + 'pinned label covers something: ' + x.textContent.slice(0, 30));
		for (const x of p.querySelectorAll('.ex')) { const b = [...x.children].filter((c) => !c.matches('h4, .ins')); if (!b.length || b.every((c) => !c.textContent.trim() && !c.querySelector('img, svg, i'))) out.push(id + 'empty exercise ' + x.dataset.n); }
	}
	return out;
});
for (const a of audit) console.log('AUDIT', a);
const room = await pg.evaluate(() => [...document.querySelectorAll('.page.pa, .page.pb, .page.pc, .page.write, .page.end, .page.story, .page.doc, .page.words')].map((p) => {
	const b = p.querySelector('.body'), B = b.getBoundingClientRect(), mid = B.left + B.width / 2;
	const leaves = [...b.querySelectorAll('.ex, .board, .strip, .again, .score, .can, .refl, .codes, .chk, .fact, .dlg, .note, table, .ln, p, img')].map((e) => e.getBoundingClientRect()).filter((r) => r.height > 0);
	const low = (f) => Math.max(B.top, ...leaves.filter(f).map((r) => r.bottom));
	const L = (B.bottom - low((r) => r.left < mid - 20)) / B.height, R = (B.bottom - low((r) => r.right > mid + 20)) / B.height;
	return { p: p.dataset.p, name: p.dataset.name, L: Math.round(L * 100), R: Math.round(R * 100) };
}));
for (const r of room) if (Math.min(r.L, r.R) >= 22 || Math.max(r.L, r.R) >= 38) console.log(`ROOM page ${r.p} ${r.name}: left ${r.L}% right ${r.R}% empty`);
console.log('audit findings: ' + audit.length);
if (missingT.size) { writeFileSync(`${out}/ui-missing.json`, JSON.stringify([...missingT], null, 1)); console.log(`interface wording not in ${UILANG}: ${missingT.size}`); }
for (const r of rep) if (r.k === 0 || r.k < 0.7 || r.k > 1.9) console.log(`page ${r.p} ${r.name}: ${r.k === 0 ? `OVER by ${r.over}px` : r.k < 0.7 ? `tight (k ${r.k})` : `loose (k ${r.k})`}`);
console.log(rep.map((r) => `${r.name}=${r.k}(${r.n ?? 0})`).join(' '));
writeFileSync(`${out}/book.txt`, await pg.evaluate(() => [...document.querySelectorAll('.page')].map((p) => `===== page ${p.dataset.p} (${p.dataset.name}) =====\n${p.innerText}`).join('\n\n')));
const pdf = flag('--pdf', `${out}/book.pdf`);
// no time limit: a 170-page book takes longer than the default 30 s on a busy machine
// --no-pdf: the page and its layout files only (for the app's data: minutes, not a print)
if (!args.includes('--no-pdf')) await pg.pdf({ path: pdf, timeout: 0, width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
console.log(args.includes('--no-pdf') ? `wrote ${out}/layout.json (no PDF)` : `wrote ${pdf}`);
