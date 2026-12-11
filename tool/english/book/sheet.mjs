#!/usr/bin/env node
// A contact sheet of word pictures, for checking them before they go in a book:
//   node tool/english/book/sheet.mjs <out.jpg> <id> <id> …        (ids of static/img/<id>.webp)
//   node tool/english/book/sheet.mjs <out.jpg> --prefix enb_       every picture whose id starts so
// Each picture carries its number; the ids are printed in the same order.
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const [out, ...rest] = process.argv.slice(2);
const ids = rest[0] === '--prefix' ? readdirSync(`${root}static/img`).filter((f) => f.startsWith(rest[1]) && f.endsWith('.webp')).map((f) => f.slice(0, -5)).sort() : rest;
const CELL = 200;
const COLS = 8;
const rows = Math.ceil(ids.length / COLS);
const tiles = await Promise.all(
	ids.map(async (id, i) => {
		const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CELL}" height="${CELL}"><rect width="34" height="22" fill="#1f3a5f"/><text x="17" y="16" font-family="Arial" font-size="14" fill="#fff" text-anchor="middle">${i + 1}</text></svg>`);
		const input = await sharp(`${root}static/img/${id}.webp`).resize(CELL, CELL, { fit: 'contain', background: '#fbf5e4' }).composite([{ input: label }]).png().toBuffer();
		return { input, left: (i % COLS) * CELL, top: Math.floor(i / COLS) * CELL };
	})
);
await sharp({ create: { width: COLS * CELL, height: rows * CELL, channels: 3, background: '#ffffff' } }).composite(tiles).jpeg({ quality: 80 }).toFile(out);
console.log(ids.map((id, i) => `${i + 1} ${id}`).join('\n'));
