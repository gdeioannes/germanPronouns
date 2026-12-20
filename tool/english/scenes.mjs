// The drawn scenes of the English texts: every level file exports `scenes`
// (id → one sentence); this adds them to assets/images/manifest.json, in the
// picture-book style the German scenes use, and prints the ids that have no
// picture yet, for `npm run images -- <ids>`.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '../..');
const WIDE = ', wide empty paper margins around the whole scene';
const path = join(root, 'assets/images/manifest.json');
const manifest = JSON.parse(readFileSync(path, 'utf8'));
const have = new Map(manifest.images.map((i) => [i.id, i]));
const missing = [];
for (const stem of ['a1_1', 'a1_2', 'a2_1', 'a2_2', 'b1_1', 'b1_2', 'b2_1', 'b2_2']) {
	const file = join(import.meta.dirname, `${stem}.mjs`);
	if (!existsSync(file)) continue;
	let m;
	try {
		m = await import(pathToFileURL(file));
	} catch (e) {
		console.error(`${stem}: not readable yet (${String(e.message).slice(0, 80)})`);
		continue;
	}
	for (const [id, text] of Object.entries(m.scenes ?? {})) {
		const entry = { id, prompt: `scene: ${text.trim().replace(/\.$/, '')}${WIDE}`, aspect: '4:3' };
		if (have.has(id)) Object.assign(have.get(id), entry);
		else manifest.images.push(entry);
		if (!existsSync(join(root, 'static/img', `${id}.webp`))) missing.push(id);
	}
}
writeFileSync(path, JSON.stringify(manifest, null, '\t') + '\n');
console.log(missing.join(' '));
