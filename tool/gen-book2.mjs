#!/usr/bin/env node
// Prints a book v2 level (/course/<id>/book2/<level>):
//   node tool/gen-book2.mjs A1.1 --web     static/books/v2/<level>/<lang>.pdf, the free download (web photos)
//   node tool/gen-book2.mjs A1.1           …_print.pdf, the KDP interior (print originals, local only)
//   node tool/gen-book2.mjs A1.1 --cover --pages 131   …_cover.pdf, the KDP wrap cover
//   node tool/gen-book2.mjs A1.1 --web --lang ar   …_ar.pdf, a second-language edition (A1–A2; --tr = --lang tr)
//   node tool/gen-book2.mjs A1.1 --web --course en_cert_a1   static/books/v2/en_cert_a1/A1.1/es.pdf: English for
//                         Spanish speakers, printed from the page under /es/ (one language, no --lang)
// Options: --url http://localhost:5173, --course de_cert_a1, --out <file>.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { bookEditionOf, stampBookPdf, stampedEdition } from './book-pdf-meta.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const level = args.find((a) => /^[ABC][12]\.[12]$/.test(a)) ?? 'A1.1';
const courseId = flag('--course', 'de_cert_a1');
const base = flag('--url', 'http://localhost:5173');
// A course read in one language only lives under that language's prefix (src/lib/i18n/paths.ts onlyLang);
// its PDF sits in a folder of its own, named by that language. The German course has neither.
const ONLY_LANG = { en_cert_a1: 'es' };
// The English course also prints Portuguese and Arabic editions (--lang pt, --lang ar), from the page under /pt/ or /ar/.
const OTHER_LANGS = { en_cert_a1: ['pt', 'ar'] };
const askedLang = args.includes('--lang') ? args[args.indexOf('--lang') + 1] : null;
const onlyLang = OTHER_LANGS[courseId]?.includes(askedLang) ? askedLang : (ONLY_LANG[courseId] ?? null);
const courseDir = courseId === 'de_cert_a1' ? '' : `${courseId}/`;
// --cover: the wraparound print cover (back + spine + front, KDP's 0.125 in = 3.175 mm
// bleed). Spine: 0.0572 mm per page on KDP white or standard-colour paper, 0.0596 mm
// on premium colour (--paper premium); --pages sets it.
const coverMode = args.includes('--cover');
// --web: the download edition, with the 1400 px photo copies (~20 MB instead of ~100).
const web = args.includes('--web');
const pages = Number(flag('--pages', 130));
const spine = Math.round(pages * (flag('--paper', 'standard') === 'premium' ? 0.0596 : 0.0572) * 100) / 100;
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
if (!chrome) throw new Error('No Chrome or Edge found — set CHROME_PATH.');

const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage();
// Wide enough that the preview's narrow-screen zoom stays off while the pages are fitted.
await page.setViewport({ width: 1400, height: 1000 });
// --lang ar (or --tr): a second-language edition, printed from the page in that language.
const tr = onlyLang ? null : args.includes('--lang') ? args[args.indexOf('--lang') + 1] : args.includes('--tr') ? 'tr' : null;
if (ONLY_LANG[courseId] && (args.includes('--tr') || (askedLang && !OTHER_LANGS[courseId]?.includes(askedLang)))) throw new Error(`${courseId} prints in ${[ONLY_LANG[courseId], ...(OTHER_LANGS[courseId] ?? [])].join(' or ')} only.`);
// The download edition's big pictures: each chapter's opener runs across two A4
// pages (and one is the cover), where the 1400 px web copy prints at 85 dpi. They
// get a 2800 px copy (169 dpi) from the print original, about 6 MB more per book.
// static/img/photo/wide is local and gitignored, like the originals it is made
// from; a photo without an original keeps its web copy.
if (web) {
	const stem = level.toLowerCase().replace('.', '_');
	const book = JSON.parse(readFileSync(`${root}assets/content/book2/${courseId}/${stem}.json`, 'utf8'));
	const dir = `${root}static/img/photo/`;
	mkdirSync(`${dir}wide`, { recursive: true });
	for (const id of new Set(book.chapters.map((c) => c.opener.photo))) {
		const [orig, out] = [`${dir}${id}.jpg`, `${dir}wide/${id}.jpg`];
		if (existsSync(out) && (!existsSync(orig) || statSync(out).mtimeMs >= statSync(orig).mtimeMs)) continue;
		if (existsSync(orig)) await sharp(orig).rotate().resize({ width: 2800, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(out);
		else copyFileSync(`${dir}web/${id}.jpg`, out);
	}
}
const query = [coverMode ? `cover&spine=${spine}` : '', web ? 'wide' : 'hd', tr ? `lang=${tr}` : ''].filter(Boolean).join('&');
await page.goto(`${base}${onlyLang ? `/${onlyLang}` : ''}/course/${courseId}/book2/${level}${query ? `?${query}` : ''}`, { waitUntil: 'load', timeout: 120_000 });
// The page reads its query in the browser; wait until it has.
await page.waitForSelector('main[data-ready="true"]', { timeout: 60_000 });
// Book2.svelte fits every page once fonts and pictures are in: an opener's word
// panel grows, a crowded page's type shrinks a step, nothing is cut at the foot.
await page.waitForFunction(() => document.documentElement.dataset.bookFit === 'done', { timeout: 180_000 });
const fit = await page.evaluate(() => window.__bookFit ?? []);
if (fit.length) console.log(`fitted ${fit.length} page(s):\n  ${fit.join('\n  ')}`);
if (fit.some((f) => f.includes('still'))) console.warn('WARNING: some pages still overflow; shorten their content.');
await new Promise((r) => setTimeout(r, 300));
await page.evaluate(async () => {
	await document.fonts.ready;
	await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }))));
});
const pdf = coverMode
	? await page.pdf({ width: `${420 + spine + 6.35}mm`, height: '303.35mm', printBackground: true, timeout: 300_000 })
	: await page.pdf({ format: 'A4', printBackground: true, timeout: 300_000 });
await browser.close();
// One folder per book, one file per language: static/books/v2/A1.1/tr.pdf; the print
// interior and the cover sheet beside them as en_print.pdf and en_cover.pdf.
const edLang = onlyLang ?? (tr || 'en');
mkdirSync(`${root}static/books/v2/${courseDir}${level}`, { recursive: true });
const out = flag('--out', `${root}static/books/v2/${courseDir}${level}/${edLang}${coverMode ? '_cover' : web ? '' : '_print'}.pdf`);
// Versioning: the download keeps its name and is always the newest printing. The file
// it replaces is kept once per edition in books-archive/ (private, not deployed), named
// by the edition it says it is; a file from before editions were stamped is the set's.
if (web && !coverMode && existsSync(out) && /[ABC][12]\.[12][\\/][a-z]{2}\.pdf$/.test(out)) {
	const old = stampedEdition(readFileSync(out)) ?? bookEditionOf('', tr || 'set', courseId).n;
	const keep = `${root}books-archive/${courseDir}${level}/${edLang}_e${old}.pdf`;
	const now = bookEditionOf(level, tr, courseId).n;
	if (old !== now && !existsSync(keep)) {
		mkdirSync(`${root}books-archive/${courseDir}${level}`, { recursive: true });
		copyFileSync(out, keep);
		console.log(`kept edition ${old}: ${keep}`);
	}
}
writeFileSync(out, pdf);
// The free download's title, author and subject: what search and AI answers show (book-pdf-meta.mjs).
if (web && !coverMode && /[ABC][12]\.[12][\\/][a-z]{2}\.pdf$/.test(out)) stampBookPdf(out);
console.log(`${out}  ${Math.round(pdf.length / 1024)} kB`);
