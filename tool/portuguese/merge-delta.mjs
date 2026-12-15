#!/usr/bin/env node
// Folds tool/portuguese/delta/<level>.pt.json ({ "<kind>/<file> | <path>": Portuguese })
// into tool/portuguese/pt/<level>/<kind>/<file>.json, in the Spanish file's key order.
// For lines the extractor picked up after the main run (new detection, edited Spanish).
//   node tool/portuguese/merge-delta.mjs [a1_1 ...]
import { existsSync, writeFileSync } from 'node:fs';
import { DIR, LANG, LEVELS, SOURCE, plainArgs, readJson } from './lib.mjs';

for (const level of plainArgs().length ? plainArgs() : LEVELS) {
	const deltaPath = `${DIR}/delta/${level}.${LANG}.json`;
	if (!existsSync(deltaPath)) continue;
	const byFile = {};
	for (const [key, text] of Object.entries(readJson(deltaPath))) {
		const [file, path] = key.split(' | ');
		(byFile[file] ??= {})[path] = text;
	}
	let n = 0;
	for (const [file, lines] of Object.entries(byFile)) {
		const es = readJson(`${DIR}/${SOURCE}/${level}/${file}.json`);
		const ptPath = `${DIR}/${LANG}/${level}/${file}.json`;
		const pt = existsSync(ptPath) ? readJson(ptPath) : {};
		const merged = {};
		for (const p of Object.keys(es)) if (p in pt || p in lines) merged[p] = lines[p] ?? pt[p];
		writeFileSync(ptPath, JSON.stringify(merged, null, 1));
		n += Object.keys(lines).length;
	}
	console.log(`${level}: ${n} lines merged`);
}
