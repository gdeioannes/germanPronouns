#!/usr/bin/env node
// The English books' "document" pages: a menu, a schedule, a form, a flyer,
// typeset here (SVG → JPG) so no third party holds any right in them. The
// people, firms and schools in them are made up. One module per document in
// tool/english/book/docs/<id>.mjs:
//
//   export default (h) => { …; return { w, h, svg: h.svgDoc(W, H, body, '#fbf8ef') }; }
//
// `h` carries the helpers below (the same ones tool/make-documents.mjs uses).
//
//   node tool/english/book/documents.mjs            all of them
//   node tool/english/book/documents.mjs <id> ...   only these
//
// Writes static/img/photo/<id>.jpg (print, gitignored) and
// static/img/photo/web/<id>.jpg (site and download edition), where a Commons
// photo goes. assets/rights/own.json registers them as our own.
// Needs the Windows fonts (Courier New, Georgia, Arial, Segoe Print, Ink Free).
import { mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const OUT = `${root}static/img/photo/`;
const DIR = fileURLToPath(new URL('./docs/', import.meta.url));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Lines of at most `n` characters, broken at spaces. */
function wrap(text, n) {
	const out = [];
	let line = '';
	for (const w of text.split(' ')) {
		if (line && (line + ' ' + w).length > n) {
			out.push(line);
			line = w;
		} else line = line ? line + ' ' + w : w;
	}
	if (line) out.push(line);
	return out;
}

/** A block of wrapped text from (x, y), `lh` apart; returns the svg and the y after it. */
function para(text, { x, y, n, size, lh = size * 1.35, font = 'Georgia', weight = 400, fill = '#222', anchor = 'start', style = 'normal' }) {
	const lines = wrap(text, n);
	const svg = lines
		.map((l, i) => `<text x="${x}" y="${y + i * lh}" font-family="${font}" font-size="${size}" font-weight="${weight}" font-style="${style}" fill="${fill}" text-anchor="${anchor}">${esc(l)}</text>`)
		.join('');
	return { svg, y: y + lines.length * lh };
}

/** One line of text at (x, y). Options: font, weight, style, fill, anchor, rotate (degrees), spacing. */
const t = (x, y, s, size, o = {}) =>
	`<text x="${x}" y="${y}" font-family="${o.font ?? 'Georgia'}" font-size="${size}" font-weight="${o.weight ?? 400}" font-style="${o.style ?? 'normal'}" fill="${o.fill ?? '#222'}" text-anchor="${o.anchor ?? 'start'}"${o.spacing ? ` letter-spacing="${o.spacing}"` : ''}${o.rotate ? ` transform="rotate(${o.rotate} ${x} ${y})"` : ''}>${esc(s)}</text>`;

// Paper: a warm off-white with a faint grain, so a page reads as paper, not a screen.
const paper = (w, h, colour = '#f6f1e4') => `
	<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.25  0 0 0 0.07 0"/></filter></defs>
	<rect width="${w}" height="${h}" fill="${colour}"/>
	<rect width="${w}" height="${h}" filter="url(#grain)"/>`;

const svgDoc = (w, h, body, colour) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${paper(w, h, colour)}${body}</svg>`;

const helpers = { esc, wrap, para, t, svgDoc, HAND: 'Segoe Print', INK: '#1d3f8f' };

const only = process.argv.slice(2);
mkdirSync(`${OUT}web`, { recursive: true });
for (const file of readdirSync(DIR).filter((f) => f.endsWith('.mjs')).sort()) {
	const id = file.replace(/\.mjs$/, '');
	if (only.length && !only.includes(id)) continue;
	const { svg } = (await import(pathToFileURL(DIR + file).href)).default(helpers);
	const png = await sharp(Buffer.from(svg), { density: 96 }).png().toBuffer();
	await sharp(png).jpeg({ quality: 90, mozjpeg: true }).toFile(`${OUT}${id}.jpg`);
	await sharp(png).resize({ width: 1400, height: 1400, fit: 'inside' }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}web/${id}.jpg`);
	console.log(id);
}
