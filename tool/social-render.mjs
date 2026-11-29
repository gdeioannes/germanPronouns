#!/usr/bin/env node
// Renders the Instagram posts in social/posts.json into square JPEGs.
//
//   node tool/social-render.mjs                 render every post → social/out/<date>/NN.jpg
//                                               + social/out/contact.html (the posts on one page)
//   node tool/social-render.mjs 2026-12-01      only that date
//
// A post's date here is only its folder name. WHEN it goes out is decided in
// social/schedule.json, and tool/social-calendar.mjs --publish uploads the
// scheduled ones and writes the queue the daily workflow posts from.
//
// Slides are HTML rendered by Chrome at 1080×1080 (text wraps itself; fonts
// are the site's Source Serif 4 and Inter from node_modules). Photos come
// from static/img/photo/ (print originals, or the web copy), warm-graded the
// way the deck cards are (tool/build-deck-photos.mjs). Credits for CC
// photos are appended to the caption from the books' _photos.json files and
// from social/photos/_credits.json (pictures only Instagram uses).
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';
import sharp from 'sharp';
import puppeteer from 'puppeteer-core';

sharp.cache(false);
const root = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(root, 'social', 'out');
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SIZE = 1080;

const { posts, captionTail = '' } = JSON.parse(readFileSync(join(root, 'social', 'posts.json'), 'utf8'));
const args = process.argv.slice(2);
const only = args.filter((a) => /^\d{4}-\d{2}-\d{2}$/.test(a));

// Every photo credit file: the books' and the social one.
const credits = {};
Object.assign(credits, JSON.parse(readFileSync(join(root, 'social', 'photos', '_credits.json'), 'utf8')));
for (const dir of readdirSync(join(root, 'assets', 'content', 'book2'))) {
	const f = join(root, 'assets', 'content', 'book2', dir, '_photos.json');
	if (existsSync(f)) Object.assign(credits, JSON.parse(readFileSync(f, 'utf8')));
}

if (args.includes('--publish')) {
	console.error('Publishing moved: node tool/social-calendar.mjs --publish (it follows social/schedule.json).');
	process.exit(1);
}

const TONES = {
	navy: { bg: '#1f3a5f', ink: '#fbf8f3', sub: '#d7e2ee', accent: '#f2c14e', pill: '#fbf8f3', pillInk: '#1f3a5f' },
	terra: { bg: '#c9683b', ink: '#fbf8f3', sub: '#fde9dc', accent: '#ffe08a', pill: '#fbf8f3', pillInk: '#c9683b' },
	cream: { bg: '#fbf8f3', ink: '#1f3a5f', sub: '#4a5568', accent: '#c9683b', pill: '#1f3a5f', pillInk: '#fbf8f3' },
	photo: { bg: '#1f3a5f', ink: '#fbf8f3', sub: '#eef2f6', accent: '#f2c14e', pill: '#fbf8f3', pillInk: '#1f3a5f' }
};

const font = (pkg, file) => pathToFileURL(join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file)).href;
const CSS = (W, H) => `
@font-face { font-family: 'Serif'; src: url('${font('source-serif-4', 'source-serif-4-latin-wght-normal.woff2')}') format('woff2'); font-weight: 200 900; }
@font-face { font-family: 'Serif'; src: url('${font('source-serif-4', 'source-serif-4-latin-wght-italic.woff2')}') format('woff2'); font-weight: 200 900; font-style: italic; }
@font-face { font-family: 'Sans'; src: url('${font('inter', 'inter-latin-standard-normal.woff2')}') format('woff2'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
.slide { position: relative; width: ${W}px; height: ${H}px; background: var(--bg); color: var(--ink); font-family: 'Sans', sans-serif; }
.slide img.photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.slide .shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,32,52,.4) 0%, rgba(20,32,52,0) 24%, rgba(20,32,52,0) 34%, rgba(20,32,52,.86) 60%, rgba(20,32,52,.95) 100%); }
.top { position: absolute; top: 56px; left: 64px; right: 64px; display: flex; justify-content: space-between; align-items: center; }
.kicker { background: var(--pill); color: var(--pillInk); font-weight: 800; font-size: 24px; letter-spacing: 3px; padding: 14px 26px; border-radius: 999px; }
.site { font-weight: 700; font-size: 26px; letter-spacing: 1px; color: var(--ink); opacity: .92; }
.slide:not(.block) .site { text-shadow: 0 1px 3px rgba(0,0,0,.7), 0 0 14px rgba(0,0,0,.5); }
.body { position: absolute; left: 64px; right: 64px; bottom: 150px; display: flex; flex-direction: column; gap: 28px; }
.head { font-family: 'Serif', serif; font-weight: 700; font-size: 86px; line-height: 1.04; letter-spacing: -1px; text-wrap: balance; }
.head em { font-style: italic; color: var(--accent); }
.head .mark { color: var(--accent); border-bottom: 6px solid var(--accent); }
.sub { font-size: 36px; line-height: 1.3; color: var(--sub); max-width: 900px; }
.lines { font-family: 'Serif', serif; font-size: 76px; font-weight: 700; line-height: 1.2; }
.lines span { color: var(--accent); }
.rows { display: grid; grid-template-columns: auto 1fr; column-gap: 40px; row-gap: 14px; font-size: 44px; line-height: 1.25; align-items: baseline; }
.rows .de { font-family: 'Serif', serif; font-weight: 700; font-size: 56px; color: var(--accent); }
.quote { font-family: 'Serif', serif; font-style: italic; font-size: 52px; line-height: 1.28; }
.quote::before { content: '“'; color: var(--accent); }
.quote::after { content: '”'; color: var(--accent); }
.cta { font-size: 34px; font-weight: 700; line-height: 1.3; padding-top: 10px; border-top: 3px solid var(--accent); }
.cta b { color: var(--accent); }
.next { position: absolute; right: 64px; bottom: 150px; background: var(--pill); color: var(--pillInk); font-weight: 800; font-size: 30px; padding: 20px 34px; border-radius: 999px; white-space: nowrap; }
.body.withNext { bottom: 250px; }
.head.long { font-size: 66px; }
.block .body { bottom: 200px; top: 170px; justify-content: center; }
.block .next { bottom: 100px; }
.bar { position: absolute; left: 64px; right: 64px; bottom: 64px; display: flex; gap: 10px; }
.bar i { flex: 1; height: 8px; border-radius: 4px; background: var(--ink); opacity: .3; }
.bar i.on { opacity: 1; }
.step { position: absolute; right: 64px; bottom: 90px; font-size: 24px; font-weight: 700; opacity: .85; }
.cover { position: absolute; right: 64px; top: 150px; width: 400px; box-shadow: 0 30px 60px rgba(0,0,0,.35); border-radius: 6px; }
.body.withCover { right: 520px; }
.word { position: absolute; left: 64px; right: 64px; bottom: 110px; display: flex; flex-direction: column; gap: 10px; }
.word .de { font-family: 'Serif', serif; font-weight: 700; font-size: 112px; line-height: 1.02; letter-spacing: -2px; color: var(--ink); text-shadow: 0 2px 12px rgba(0,0,0,.35); }
.word .de b { color: var(--accent); font-weight: 700; }
.word .lit { font-family: 'Serif', serif; font-style: italic; font-size: 64px; line-height: 1.1; color: var(--accent); text-shadow: 0 2px 10px rgba(0,0,0,.4); }
.word .en { font-size: 40px; font-weight: 600; color: var(--sub); margin-top: 6px; text-shadow: 0 1px 8px rgba(0,0,0,.5); }
.story img.photo { top: 420px; height: 1080px; }
.story img.blur { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: blur(40px) brightness(.55); transform: scale(1.15); }
.story .shade { top: 420px; height: 1080px; }
.story .word { bottom: 480px; }
.story .top { top: 470px; }
.sheet { background: #fbf8f3; color: #1f3a5f; }
.slide.sheet .site { color: #1f3a5f; text-shadow: none; }
.sheet.tight .sheetBody { gap: 20px; top: 136px; bottom: 40px; }
.sheet.tight .sheetBody .head { font-size: 58px; }
.sheet.tight table.cheat td { padding: 10px 24px; }
.sheet.tight .sheetBody .note { font-size: 31px; }
.sheet .kicker { background: #1f3a5f; color: #fbf8f3; }
.sheetBody { position: absolute; left: 64px; right: 64px; top: 150px; bottom: 56px; display: flex; flex-direction: column; justify-content: center; gap: 30px; }
.sheetBody .head { font-size: 68px; line-height: 1.08; }
.sheetBody .head em { color: #c9683b; }
table.cheat { width: 100%; border-collapse: separate; border-spacing: 0; background: #fff; border-radius: 22px; overflow: hidden; box-shadow: 0 10px 30px rgba(31,58,95,.12); font-size: 38px; }
table.cheat th { background: #1f3a5f; color: #fbf8f3; font-size: 24px; letter-spacing: 2px; text-transform: uppercase; text-align: left; padding: 16px 24px; font-weight: 800; }
table.cheat td { padding: 15px 24px; border-top: 2px solid #eee7dc; line-height: 1.2; }
table.cheat tr:first-child td { border-top: 0; }
table.cheat td.key { font-weight: 800; color: #4a5568; font-size: 32px; white-space: nowrap; }
table.cheat td.de { font-family: 'Serif', serif; font-weight: 700; font-size: 44px; }
table.cheat td.hit { background: #ffe9a8; }
table.cheat b.m { color: #1f5aa6; } table.cheat b.f { color: #b8322e; } table.cheat b.n { color: #2f7d4f; } table.cheat b.p { color: #7a4fa3; }
.sheetBody .note { font-size: 34px; line-height: 1.3; color: #4a5568; }
.sheetBody .note b { color: #1f3a5f; }
.sheetBody .foot { font-size: 28px; font-weight: 700; color: #c9683b; }
.shot { position: absolute; right: 48px; top: 140px; width: 460px; box-shadow: 0 30px 60px rgba(0,0,0,.4); border-radius: 6px; transform: rotate(3deg); }
`;

const dataUrl = (file) => {
	const ext = file.split('.').pop().toLowerCase();
	const mime = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[ext];
	return `data:${mime};base64,${readFileSync(file).toString('base64')}`;
};
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rich = (t, marks = []) => {
	let h = esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/·/g, '·<wbr>');
	for (const m of marks) h = h.replace(m, `<span class="mark">${m}</span>`);
	return h;
};

function html(s, i, n, assets, W = SIZE, H = SIZE) {
	const tone = TONES[s.kind === 'photo' || s.kind === 'word' ? 'photo' : (s.tone ?? 'navy')];
	const vars = Object.entries(tone).map(([k, v]) => `--${k}:${v}`).join(';');
	const parts = [];
	if (s.head) parts.push(`<div class="head ${s.head.length > 44 ? 'long' : ''}">${rich(s.head, s.marks)}</div>`);
	if (s.lines) parts.push(`<div class="lines">${s.lines.map((l) => esc(l).replace(/^(der|die|das) /, '<span>$1</span> ')).join('<br>')}</div>`);
	if (s.rows) parts.push(`<div class="rows">${s.rows.map(([a, b]) => `<div class="de">${esc(a)}</div><div>${esc(b)}</div>`).join('')}</div>`);
	if (s.quote) parts.push(`<div class="quote">${esc(s.quote)}</div>`);
	if (s.sub) parts.push(`<div class="sub">${esc(s.sub)}</div>`);
	if (s.cta) parts.push(`<div class="cta">${esc(s.cta)}<br><b>languagequiz.org</b></div>`);
	if (s.kind === 'sheet') {
		const ARTICLE = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|zum|zur)$/;
		const cell = (c, first) => {
			const hit = c.endsWith('!');
			let text = hit ? c.slice(0, -1) : c, g = '';
			const m = text.match(/^([mfnp])\|(.*)$/);
			if (m) { g = m[1]; text = m[2]; }
			const inner = g ? text.split(' ').map((w) => (ARTICLE.test(w) ? `<b class="${g}">${esc(w)}</b>` : esc(w))).join(' ') : esc(text);
			return `<td class="${first ? 'key' : g ? 'de' : ''} ${hit ? 'hit' : ''}">${inner}</td>`;
		};
		return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(W, H)}</style></head><body>
<div class="slide sheet ${s.rows.length > 6 ? 'tight' : ''}">
<div class="top"><span class="kicker">${esc(s.kicker ?? 'SAVE THIS')}</span><span class="site">languagequiz.org</span></div>
<div class="sheetBody">
<div class="head">${rich(s.head)}</div>
<table class="cheat">${s.cols ? `<tr>${s.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>` : ''}${s.rows.map((r) => `<tr>${r.map((c, i) => cell(c, i === 0)).join('')}</tr>`).join('')}</table>
${s.note ? `<div class="note">${rich(s.note).replace(/<em>/g, '<b>').replace(/<\/em>/g, '</b>')}</div>` : ''}
<div class="foot">More like this, free: languagequiz.org</div>
</div></div></body></html>`;
	}
	if (s.kind === 'word') {
		return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(W, H)}</style></head><body>
<div class="slide ${H > W ? 'story' : ''}" style="${vars}">${H > W ? `<img class="blur" src="${assets.photo}">` : ''}<img class="photo" src="${assets.photo}"><div class="shade"></div>
<div class="top"><span class="kicker">GERMAN, LITERALLY</span><span class="site">languagequiz.org</span></div>
<div class="word"><div class="de"><b>${s.article}</b> ${esc(s.word)}</div><div class="lit">${esc(s.literal)}</div><div class="en">= ${esc(s.meaning)}</div></div>
</div></body></html>`;
	}
	const bar = Array.from({ length: n }, (_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('');
	return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(W, H)}</style></head><body>
<div class="slide ${s.kind === 'photo' ? '' : 'block'}" style="${vars}">
${s.kind === 'photo' ? `<img class="photo" src="${assets.photo}"><div class="shade"></div>` : ''}
${s.kind === 'cover' ? `<img class="cover" src="${assets.image}">` : ''}
${s.kind === 'shot' ? `<img class="shot" src="${assets.shot}">` : ''}
<div class="top"><span class="kicker">${esc(s.kicker ?? '')}</span><span class="site">languagequiz.org</span></div>
<div class="body ${s.next ? 'withNext' : ''} ${s.kind === 'cover' || s.kind === 'shot' ? 'withCover' : ''}">${parts.join('')}</div>
${s.next ? `<div class="next">${esc(s.next)} →</div>` : ''}
${n > 1 ? `<div class="bar">${bar}</div>` : ''}
</div></body></html>`;
}

// A photo is looked for in three places: the print original (local only, not
// in the repository), the social folder (pictures only Instagram uses: they
// are not part of the site, so they stay out of static/), and the books' web copies.
const photoPath = (id) => [join(root, 'static', 'img', 'photo', `${id}.jpg`), join(root, 'social', 'photos', `${id}.jpg`), join(root, 'static', 'img', 'photo', 'web', `${id}.jpg`)].find((f) => existsSync(f));

const warm = (img) => img.recomb([[1.05, 0.02, 0], [0, 1.03, 0], [0, 0, 0.95]]).linear(1.2, -8).modulate({ brightness: 1.04, saturation: 1.25 });

// focus: where the subject is when sharp's attention crop misses it ('left', 'right', 'top', 'bottom', 'centre').
async function photoFile(id, w = SIZE, h = SIZE, focus = 'attention') {
	const cache = join(OUT, '.photos');
	mkdirSync(cache, { recursive: true });
	const out = join(cache, `${id}-${w}x${h}-${focus}.jpg`);
	if (existsSync(out)) return out;
	const src = photoPath(id);
	if (!src) throw new Error(`photo ${id}: no file in static/img/photo/ or social/photos/`);
	await warm(sharp(readFileSync(src)).rotate()).resize(w, h, { fit: 'cover', position: focus }).jpeg({ quality: 92 }).toFile(out);
	return out;
}

async function shotFile(page, s, dir, i) {
	const out = join(dir, `shot-${i + 1}.png`);
	if (existsSync(out)) return out;
	await page.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 2 });
	await page.goto(s.url, { waitUntil: 'load', timeout: 120_000 });
	await page.waitForSelector('main[data-ready="true"]', { timeout: 60_000 });
	await page.waitForFunction(() => document.documentElement.dataset.bookFit === 'done', { timeout: 180_000 }).catch(() => {});
	await page.evaluate(() => document.querySelector('aside.release')?.remove());
	const el = await page.waitForSelector(s.selector, { timeout: 30_000 });
	const raw = await el.screenshot();
	const m = await sharp(raw).metadata();
	const cut = Math.round(m.height * 0.065);
	await sharp(raw).extract({ left: 0, top: cut, width: m.width, height: m.height - cut }).png().toFile(out);
	return out;
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
const sheet = [];
for (const post of posts) {
	if (only.length && !only.includes(post.date)) continue;
	const dir = join(OUT, post.date);
	mkdirSync(dir, { recursive: true });
	process.stdout.write(`${post.date} ${post.slug}: `);
	const files = [];
	for (const [i, s] of post.slides.entries()) {
		const assets = {};
		if (s.kind === 'photo' || s.kind === 'word') assets.photo = dataUrl(await photoFile(s.photo, SIZE, SIZE, s.focus ?? 'attention'));
		if (s.kind === 'cover') assets.image = dataUrl(join(root, s.image));
		if (s.kind === 'shot') assets.shot = dataUrl(await shotFile(page, s, dir, i));
		await page.setViewport({ width: SIZE, height: SIZE, deviceScaleFactor: 1 });
		await page.setContent(html(s, i, post.slides.length, assets), { waitUntil: 'load' });
		await page.evaluate(() => document.fonts.ready);
		const file = join(dir, `${String(i + 1).padStart(2, '0')}.jpg`);
		await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
		files.push(file);
		if (s.kind === 'word') {
			const tall = assets.photo;
			await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
			await page.setContent(html(s, i, post.slides.length, { photo: tall }, 1080, 1920), { waitUntil: 'load' });
			await page.evaluate(() => document.fonts.ready);
			await page.screenshot({ path: join(dir, `${String(i + 1).padStart(2, '0')}-story.jpg`), type: 'jpeg', quality: 90 });
		}
		process.stdout.write(`${i + 1} `);
	}
	writeFileSync(join(dir, 'caption.txt'), captionFor(post));
	sheet.push({ post, files });
	console.log('ok');
}
await browser.close();

// The contact sheet: every post as a row of slides with its caption.
const contact = `<!doctype html><html><head><meta charset="utf-8"><title>Instagram week</title><style>
body{font-family:Segoe UI,sans-serif;background:#eee;margin:0;padding:24px}
.post{background:#fff;border-radius:12px;padding:20px;margin-bottom:28px}
h2{margin:0 0 12px;font-size:18px}
.slides{display:flex;gap:12px;overflow-x:auto}
.slides img{width:320px;height:320px;border-radius:8px;flex:none}
.slides img.story{width:180px}
pre{white-space:pre-wrap;font:14px/1.45 Segoe UI,sans-serif;color:#333;margin:14px 0 0}
</style></head><body>
${sheet.map(({ post, files }) => `<div class="post"><h2>${post.date} · ${post.slug}</h2><div class="slides">${files.map((f) => `<img src="${pathToFileURL(f).href}"><img class="story" src="${pathToFileURL(f.replace(/.jpg$/, '-story.jpg')).href}" onerror="this.remove()">`).join('')}</div><pre>${esc(captionFor(post))}</pre></div>`).join('')}
</body></html>`;
writeFileSync(join(OUT, 'contact.html'), contact);
console.log(`\nContact sheet: ${join(OUT, 'contact.html')}`);

function captionFor(post) {
	const lines = [];
	for (const s of post.slides) {
		if (s.kind !== 'photo' && s.kind !== 'word') continue;
		const c = credits[s.photo];
		if (!c) throw new Error(`${post.slug}: no credit on record for photo ${s.photo}`);
		if (/^(Public domain|CC0)$/i.test(c.license)) continue;
		lines.push(`${c.author}, ${c.license}, Wikimedia Commons`);
	}
	const text = captionTail && post.slides.some((s) => s.kind === 'word') ? `${post.caption}\n\n${captionTail}` : post.caption;
	return lines.length ? `${text}\n\nPhoto: ${[...new Set(lines)].join(' · ')}.` : text;
}
