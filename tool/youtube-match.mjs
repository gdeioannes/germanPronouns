#!/usr/bin/env node
// Matches the channel catalog (tool/videos/catalog.json, from
// youtube-catalog.mjs) to the exercises in tool/videos/topics.mjs, offline,
// and writes the top three per exercise to tool/videos/match.json + .md for
// review. Nothing reaches the site from here: approved picks are copied into
// assets/content/videos/de_cert_a1.json.
//
//   node tool/youtube-match.mjs [level prefix, e.g. b1]
//
// Ranking: likes on a log scale times the like-to-view ratio (capped at 6 %),
// the same as youtube-pick.mjs; a video in the topic's explanation language
// gets a 1.5× lift, and no exam brand may appear in title or description.

import { readFileSync, writeFileSync } from 'node:fs';
import { TOPICS } from './videos/topics.mjs';

const only = process.argv[2];
const catalog = JSON.parse(readFileSync('tool/videos/catalog.json', 'utf8'));
const BRANDS = /goethe|telc|ösd|\bosd\b|testdaf|\bdsh\b|zertifikat deutsch|\bdtz\b/i;

/** Lower case with umlauts folded, so "Präteritum" meets "praeteritum". */
const fold = (s) =>
	` ${s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[|,:;!?()"'“”„]/g, ' ').replace(/\s+/g, ' ')} `;

for (const v of catalog) v.folded = fold(v.title);

function score(v, lang) {
	const ratio = v.views ? v.likes / v.views : 0;
	return Math.log10(v.likes + 1) * Math.min(ratio, 0.06) * 100 * (v.channelLang === lang ? 1.5 : 1);
}

const out = [];
for (const [quiz, lang, ...words] of TOPICS) {
	if (only && !quiz.startsWith(only)) continue;
	const any = words.filter((w) => !w.startsWith('!')).map(fold).map((w) => w.trim());
	const not = words.filter((w) => w.startsWith('!')).map((w) => fold(w.slice(1)).trim());
	const hits = catalog
		.filter(
			(v) =>
				v.minutes >= 3 &&
				v.minutes <= 25 &&
				v.views >= 10000 &&
				!BRANDS.test(`${v.title} ${v.description}`) &&
				any.some((w) => v.folded.includes(w)) &&
				!not.some((w) => v.folded.includes(w)) &&
				// A1–A2 want explanations they can follow: English-speaking channels.
				(lang === 'de' || v.channelLang === 'en')
		)
		.map((v) => ({ ...v, score: +score(v, lang).toFixed(3) }))
		.sort((a, b) => b.score - a.score)
		.slice(0, 3)
		.map(({ id, title, channel, channelLang, minutes, views, likes, score }) => ({
			id,
			title,
			channel,
			lang: channelLang,
			minutes,
			views,
			likes,
			likePct: +((likes / (views || 1)) * 100).toFixed(2),
			score
		}));
	out.push({ quiz: `quest_${quiz}`, lang, candidates: hits });
}

const name = only ? `match-${only}` : 'match';
writeFileSync(`tool/videos/${name}.json`, JSON.stringify(out, null, '\t') + '\n');
const empty = out.filter((t) => !t.candidates.length).map((t) => t.quiz);
console.log(`${out.length} exercises, ${out.length - empty.length} with candidates. No match: ${empty.join(', ') || 'none'}`);
