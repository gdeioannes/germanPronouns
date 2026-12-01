// Layout check of a printed book on the dev server (npx vite dev): fit report, page count, text past the page
// edge, blocks that run into each other or touch the fact box, overlapping text runs; optional screenshots.
//   node tool/scan-book-layout.mjs A2.1 [shotsDir] [fromPage] [toPage]
//   BOOKQ="wide&lang=ar" …   the download PDF's mode and a language edition (default hd = print originals,
//                            which are local only: the back pages then show empty photo boxes)
//   KINDS=1 …                also list every page's kind and heading
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
const [level, shots, from, to] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1000 });
await page.goto(`http://localhost:5173/course/de_cert_a1/book2/${level}?${process.env.BOOKQ ?? 'hd'}`, { waitUntil: 'load', timeout: 180000 });
await page.waitForSelector('main[data-ready="true"]', { timeout: 120000 });
await page.waitForFunction(() => document.documentElement.dataset.bookFit === 'done', { timeout: 300000 });
const res = await page.evaluate(() => {
	const pages = [...document.querySelectorAll('section.page')];
	const out = [];
	pages.forEach((p, i) => {
		const r = p.getBoundingClientRect();
		const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
		let n;
		const bad = new Set();
		while ((n = w.nextNode())) {
			if (!n.textContent.trim()) continue;
			const rg = document.createRange();
			rg.selectNodeContents(n);
			for (const b of rg.getClientRects()) if (b.width && (b.right > r.right + 1 || b.bottom > r.bottom + 1 || b.left < r.left - 1)) bad.add(n.textContent.trim().slice(0, 40));
		}
		if (bad.size) out.push(`page ${i + 1}: past edge: ${[...bad].slice(0, 3).join(' | ')}`);
		// Blocks of the page that run into each other (an exercise's last line under the fact box, a foot over text).
		const kids = [...p.children].filter((el) => getComputedStyle(el).position !== 'absolute' && el.getBoundingClientRect().height > 0);
		for (let a = 0; a < kids.length - 1; a++) {
			const A = kids[a].getBoundingClientRect(), B = kids[a + 1].getBoundingClientRect();
			// The visible bottom of A is its deepest descendant (overflowing content counts).
			let deep = A.bottom;
			for (const d of kids[a].querySelectorAll('*')) { const q = d.getBoundingClientRect(); if (q.height && q.bottom > deep) deep = q.bottom; }
			const gap = B.top - deep;
			if (gap < -1) out.push(`page ${i + 1}: ${kids[a].className.split(' ')[0] || kids[a].tagName} runs ${Math.round(-gap)}px into ${kids[a + 1].className.split(' ')[0] || kids[a + 1].tagName}`);
			else if (gap < 3 && /fact|foot/.test(kids[a + 1].className)) out.push(`page ${i + 1}: ${kids[a].className.split(' ')[0]} touches ${kids[a + 1].className.split(' ')[0]} (gap ${Math.round(gap)}px)`);
		}
		// Lines of different text blocks printed over each other.
		const rects = [];
		const w2 = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
		while ((n = w2.nextNode())) {
			if (!n.textContent.trim() || n.parentElement.closest('svg, .page-code')) continue;
			const rg = document.createRange(); rg.selectNodeContents(n);
			for (const b of rg.getClientRects()) if (b.width > 2 && b.height > 2) rects.push([b, n]);
		}
		let over = 0, sample = '';
		for (let a = 0; a < rects.length; a++) for (let c = a + 1; c < rects.length; c++) {
			const [x, nx] = rects[a], [y, ny] = rects[c];
			if (nx === ny || nx.parentElement === ny.parentElement || nx.parentElement.contains(ny.parentElement) || ny.parentElement.contains(nx.parentElement)) continue;
			const ix = Math.min(x.right, y.right) - Math.max(x.left, y.left), iy = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
			if (ix > 3 && iy > Math.min(x.height, y.height) * 0.5) { over++; sample ||= `"${nx.textContent.trim().slice(0, 25)}" × "${ny.textContent.trim().slice(0, 25)}"`; }
		}
		if (over) out.push(`page ${i + 1}: ${over} overlapping text runs, e.g. ${sample}`);
	});
	const kinds = pages.map((p, i) => `${i + 1} ${[...p.classList].filter((c) => c !== 'page').join('.')} ${(p.querySelector('h1,h2,h3')?.textContent ?? '').trim().slice(0, 30)}`);
	return { count: pages.length, fit: window.__bookFit ?? [], edge: out, kinds };
});
console.log(`${level}: ${res.count} pages`);
const kindOf = (s) => res.kinds[Number(s.match(/page (\d+)/)?.[1]) - 1] ?? s;
console.log(res.fit.map((f) => `${f}  ← ${kindOf(f)}`).join('\n'));
if (process.env.KINDS) console.log(res.kinds.join('\n'));
console.log(res.edge.join('\n') || 'no text past a page edge');
if (shots) {
	mkdirSync(shots, { recursive: true });
	// The viewer's floating toolbar sits over the top of every page: hide it for the pictures.
	await page.evaluate(() => {
		for (const el of document.querySelectorAll('body *')) {
			if (el.closest('.book2')) continue;
			const pos = getComputedStyle(el).position;
			if (pos === 'fixed' || pos === 'sticky') el.style.visibility = 'hidden';
		}
	});
	const els = await page.$$('section.page');
	const a = Number(from ?? 1), b = Number(to ?? els.length);
	for (let i = a - 1; i < b && i < els.length; i++) await els[i].screenshot({ path: `${shots}/p${String(i + 1).padStart(3, '0')}.png` });
	console.log(`screenshots ${a}–${b} in ${shots}`);
}
await browser.close();
