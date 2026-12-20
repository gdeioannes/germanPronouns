#!/usr/bin/env node
// Dumps the English course's interface tables in Portuguese (with their
// Spanish/English keys) for a translator: tool/portuguese/ui/src.json
//   { tes: { Spanish: Portuguese }, account: { English: Portuguese }, forum: {…},
//     book: { path: Portuguese }, frame: { Spanish: Portuguese } }
// The translator writes tool/portuguese/ui/<lang>.json with the same keys.
//   node tool/portuguese/ui-dump.mjs
import { readFileSync, writeFileSync } from 'node:fs';

/** The object literal after `const NAME…= {` in a source file, evaluated. */
function literal(file, name) {
	const src = readFileSync(file, 'utf8');
	const at = src.search(new RegExp(`const ${name}\\b[^=]*=\\s*\\{`));
	if (at < 0) throw new Error(`${name} not in ${file}`);
	let i = src.indexOf('{', at), depth = 0, j = i;
	for (; j < src.length; j++) {
		const c = src[j];
		if (c === '"' || c === "'" || c === '`') {
			for (j++; src[j] !== c; j++) if (src[j] === '\\') j++;
			continue;
		}
		if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); continue; }
		if (c === '{') depth++;
		if (c === '}' && --depth === 0) break;
	}
	const body = src.slice(i, j + 1).replace(/\.\.\.[A-Z_.]+,/g, '');
	return new Function(`return (${body});`)();
}
const flat = (o, prefix = '', out = {}) => {
	for (const [k, v] of Object.entries(o)) {
		const p = prefix ? `${prefix}.${k}` : k;
		if (typeof v === 'string') out[p] = v;
		else if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, p, out);
		else if (Array.isArray(v)) v.forEach((x, i) => (typeof x === 'string' ? (out[`${p}[${i}]`] = x) : flat(x, `${p}[${i}]`, out)));
	}
	return out;
};
const book = flat(literal('src/lib/domain/bookWording.ts', 'ENGLISH_PT'));
const out = {
	tes: literal('src/lib/i18n/pt-es.ts', 'PT_ES'),
	account: literal('src/lib/domain/accountWording.ts', 'PT'),
	forum: literal('src/lib/domain/forumWording.ts', 'PT'),
	book: Object.fromEntries(Object.entries(book).filter(([k]) => !['reader', 'imprint.lang', 'shelf'].includes(k))),
	frame: JSON.parse(readFileSync('tool/portuguese/course-frame.json', 'utf8'))
};
writeFileSync('tool/portuguese/ui/src.json', JSON.stringify(out, null, 1) + '\n');
for (const [k, v] of Object.entries(out)) console.log(k, Object.keys(v).length);
