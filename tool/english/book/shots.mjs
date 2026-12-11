#!/usr/bin/env node
// Proof pictures of a book's pages, for reading them before a PDF is printed:
//   node tool/english/book/shots.mjs A1.1 <out dir> [--from 4] [--to 15] [--url http://localhost:5180] [--course en_cert_a1]
// Writes <out>/pNNN.jpg, one per page (A4 at about 110 dpi), and prints the fit report.
import { existsSync, mkdirSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const args = process.argv.slice(2);
const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const level = args[0];
const out = args[1];
const course = flag('--course', 'en_cert_a1');
const base = flag('--url', 'http://localhost:5180');
const from = Number(flag('--from', 1));
const to = Number(flag('--to', 999));
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => p && existsSync(p));
mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 1.15 });
await page.goto(`${base}${course === 'de_cert_a1' ? '' : '/es'}/course/${course}/book2/${level}`, { waitUntil: 'load', timeout: 120_000 });
await page.waitForSelector('main[data-ready="true"]', { timeout: 60_000 });
await page.waitForFunction(() => document.documentElement.dataset.bookFit === 'done', { timeout: 180_000 });
const fit = await page.evaluate(() => window.__bookFit ?? []);
console.log(fit.length ? `fit report:\n  ${fit.join('\n  ')}` : 'every page fits as drawn');
// The viewer's own bars would sit on top of every picture.
await page.evaluate(() => { for (const el of document.querySelectorAll('body *')) { if (el.closest('.book2')) continue; const p = getComputedStyle(el).position; if (p === 'sticky' || p === 'fixed') el.style.display = 'none'; } });
const pages = await page.$$('section.page');
console.log(`${pages.length} pages`);
for (let i = from; i <= Math.min(to, pages.length); i++) {
	// The dev server reloads the page when a content file changes under it: ask
	// for the page again each time, and try once more after a reload.
	for (let attempt = 0; attempt < 3; attempt++) {
		try {
			const el = (await page.$$('section.page'))[i - 1];
			await el.evaluate((e) => e.scrollIntoView());
			await new Promise((r) => setTimeout(r, 150));
			await el.screenshot({ path: `${out}/p${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 72 });
			break;
		} catch (e) {
			if (attempt === 2) throw e;
			await new Promise((r) => setTimeout(r, 4000));
			await page.waitForFunction(() => document.documentElement.dataset.bookFit === 'done', { timeout: 180_000 });
		}
	}
}
await browser.close();
