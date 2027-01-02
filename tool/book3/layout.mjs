#!/usr/bin/env node
// Where every exercise stands in a printed book, and the number it prints with.
// build.mjs writes book.html BEFORE its fitting pass; that pass moves exercises to other
// pages and then numbers the chapter 1..N as it stands (data-n keeps the number from
// before, the printed one is the text of .no). Anything that needs the printed number or
// page must read it from the fitted page: this writes it down as layout.json.
//
//   node tool/book3/layout.mjs --from <folder with <Level[.lang]>/book.html> [--only A1.1,C1.2]
//
// <build>/layout.json: [{ p, name, ch, ex: [{ n (printed), was (data-n), x (kind of a new exercise | null), kind, title, ins, items }] }]
// plus <build>/keys.json: { chapter: { printed number: answer line } }.
import { readdirSync, existsSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

/** Runs in the page, after window.fit(). */
export const readLayout = () => ({
	pages: [...document.querySelectorAll('.page[data-name]')].map((p) => ({
		p: +p.dataset.p, name: p.dataset.name, ch: p.dataset.ch ? +p.dataset.ch : null,
		codes: [...new Set((p.innerText.match(/languagequiz\.org\/b\/[\w-]+/g) ?? []).map((c) => c.split('/b/')[1]))],
		ex: [...p.querySelectorAll('.ex')].map((e) => ({
			n: +e.querySelector('.no').textContent, was: +e.dataset.n, x: e.dataset.x ?? null,
			kind: [...e.classList].find((c) => c.startsWith('k-'))?.slice(2) ?? null,
			title: e.querySelector('.t')?.textContent.trim() ?? '', ins: e.querySelector('.ins')?.textContent.trim() ?? ''
		}))
	})),
	keys: Object.fromEntries([...new Set([...document.querySelectorAll('.key[data-ch]')].map((k) => k.dataset.ch))].map((ch) => [ch,
		Object.fromEntries([...document.querySelectorAll('.key[data-ch="' + ch + '"] span[data-n]')].map((s) => [s.querySelector('b').textContent, s.textContent.replace(/^\s*\d+\s*/, '').trim()]))]))
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const args = process.argv.slice(2); const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
	const from = flag('--from', '').replace(/\\/g, '/').replace(/\/$/, ''); const only = flag('--only', '').split(',').filter(Boolean);
	if (!from) { console.error('--from <folder> is needed'); process.exit(1); }
	const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => p && existsSync(p));
	const browser = await puppeteer.launch({ executablePath: chrome, headless: true, protocolTimeout: 3600000, args: ['--allow-file-access-from-files'] });
	for (const d of readdirSync(from)) {
		if (!existsSync(`${from}/${d}/book.html`) || (only.length && !only.includes(d))) continue;
		const pg = await browser.newPage(); await pg.setViewport({ width: 1000, height: 1300 });
		await pg.goto(pathToFileURL(`${from}/${d}/book.html`).href, { waitUntil: 'load' });
		await pg.evaluate(() => window.fit());
		const L = await pg.evaluate(readLayout); await pg.close();
		writeFileSync(`${from}/${d}/layout.json`, JSON.stringify(L.pages)); writeFileSync(`${from}/${d}/keys.json`, JSON.stringify(L.keys));
		const moved = L.pages.flatMap((p) => p.ex).filter((e) => e.n !== e.was).length;
		console.log(`${d}: ${L.pages.length} pages, ${L.pages.reduce((t, p) => t + p.ex.length, 0)} exercises, ${moved} with another number than before fitting`);
	}
	await browser.close();
}
