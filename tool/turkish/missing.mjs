#!/usr/bin/env node
// The keys a second language still lacks in files it already has: new
// content appended to an exercise (extra reading questions, say) after the
// exercise was translated. extract.mjs only reports missing FILES; this
// reports missing KEYS, and can write them out as a batch to translate.
// Run extract.mjs first, so tool/turkish/en/ is current.
//   node tool/turkish/missing.mjs --lang fr [a1_1 …]            report
//   node tool/turkish/missing.mjs --lang fr --out <file.json>    { level: { quiz id: { path: English } } }
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { LANG, LEVELS, plainArgs, readJson } from './lib.mjs';

const outAt = process.argv.indexOf('--out');
const out = outAt >= 0 ? process.argv[outAt + 1] : null;
const levels = plainArgs().filter((a) => a !== out);
const dir = 'tool/turkish';
const batch = {};
let total = 0;
for (const level of levels.length ? levels : LEVELS) {
	const en = `${dir}/en/${level}/app`;
	if (!existsSync(en)) continue;
	for (const file of readdirSync(en).filter((f) => f.endsWith('.json'))) {
		const mine = `${dir}/${LANG}/${level}/app/${file}`;
		if (!existsSync(mine)) continue;
		const source = readJson(`${en}/${file}`);
		const done = readJson(mine);
		const missing = Object.fromEntries(Object.entries(source).filter(([k]) => !(k in done)));
		const n = Object.keys(missing).length;
		if (!n) continue;
		total += n;
		(batch[level] ??= {})[file.replace(/\.json$/, '')] = missing;
		if (!out) console.log(`${LANG} ${level} ${file}: ${n} missing`);
	}
}
if (out) writeFileSync(out, JSON.stringify(batch, null, 1));
console.log(`${LANG}: ${total} missing key(s)${out ? ` → ${out}` : ''}`);
