#!/usr/bin/env node
// Writes the approved picks (tool/videos/picks.mjs) into the site's content
// file, with title, channel, length and language from the catalog. Entries
// already in the file (A1.1) are kept; a pick replaces an exercise's entry.
//   node tool/youtube-apply.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { PICKS } from './videos/picks.mjs';

const FILE = 'assets/content/videos/de_cert_a1.json';
const catalog = new Map(JSON.parse(readFileSync('tool/videos/catalog.json', 'utf8')).map((v) => [v.id, v]));
const out = JSON.parse(readFileSync(FILE, 'utf8'));
const missing = [];
for (const [quiz, id] of Object.entries(PICKS)) {
	const v = catalog.get(id);
	if (!v) {
		missing.push(`${quiz} → ${id}`);
		continue;
	}
	out[`quest_${quiz}`] = [{ id, title: v.title, channel: v.channel.trim(), minutes: v.minutes, lang: v.channelLang }];
}
writeFileSync(FILE, JSON.stringify(out, null, '\t') + '\n');
console.log(`${Object.keys(out).length - 1} exercises have a video.${missing.length ? ` Not in the catalog: ${missing.join(', ')}` : ''}`);
