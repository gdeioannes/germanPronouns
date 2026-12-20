#!/usr/bin/env node
// Builds the English course's names in Portuguese, shown on every page whatever
// the level: assets/content/pt/frame.en_cert_a1.json { Spanish: Portuguese }.
// From tool/portuguese/course-frame.json (course name, tagline, level titles;
// for another language the `frame` of tool/portuguese/ui/<lang>.json)
// and the `title` of every translated exercise in tool/portuguese/pt/<level>/app/.
//   node tool/portuguese/frame.mjs
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { COURSE, DIR, LANG, SOURCE, readJson } from './lib.mjs';

const frame = { ...(LANG === 'pt' ? readJson(`${DIR}/course-frame.json`) : readJson(`${DIR}/ui/${LANG}.json`).frame) };
let titles = 0;
for (const level of existsSync(`${DIR}/${LANG}`) ? readdirSync(`${DIR}/${LANG}`) : []) {
	const dir = `${DIR}/${LANG}/${level}/app`;
	if (!existsSync(dir)) continue;
	for (const f of readdirSync(dir).filter((f) => f.endsWith('.json') && !f.startsWith('_'))) {
		const es = readJson(`${DIR}/${SOURCE}/${level}/app/${f}`).title;
		const pt = readJson(`${dir}/${f}`).title;
		if (!es || !pt || es === pt) continue;
		if (frame[es] && frame[es] !== pt) console.log(`two Portuguese titles for "${es}": "${frame[es]}" / "${pt}" (kept the first)`);
		frame[es] ??= pt;
		titles++;
	}
}
writeFileSync(`assets/content/${LANG}/frame.${COURSE}.json`, JSON.stringify(frame, null, 1) + '\n');
console.log(`frame: ${Object.keys(frame).length} names (${titles} exercise titles)`);
