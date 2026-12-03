#!/usr/bin/env node
// Finds YouTube explainer videos for an exercise's topic, for the "Watch"
// links in the exercise panel. It only PROPOSES: the owner approves each pick
// before anything reaches the site (assets/content/videos.json).
//
//   node tool/youtube-pick.mjs a1_1            → tool/videos/a1_1.candidates.json + .md
//
// Needs YOUTUBE_API_KEY in .env (Google Cloud → APIs & Services → enable
// "YouTube Data API v3" → Credentials → API key, restricted to that API).
// Cost: 100 quota units per topic searched (10,000 free a day), plus 1 per
// batch of video details.
//
// How a video is scored: it must be a real explainer (3–25 min, not a Short),
// in English, its title must name the topic, and no exam brand may appear in
// its title, channel or description (the no-brand rule). Among those, the
// score favours many likes, a high like-to-view ratio (YouTube no longer
// publishes dislikes, so this is the nearest thing to "good reviews"), and
// enough views to show it has been watched and kept.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const level = process.argv[2];
if (!level) {
	console.error('usage: node tool/youtube-pick.mjs <level, e.g. a1_1>');
	process.exit(1);
}

const env = Object.fromEntries(
	readFileSync('.env', 'utf8')
		.split(/\r?\n/)
		.filter((l) => l && !l.startsWith('#') && l.includes('='))
		.map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^"|"$/g, '')])
);
const KEY = env.YOUTUBE_API_KEY;
if (!KEY) {
	console.error('YOUTUBE_API_KEY is missing from .env. See the comment at the top of this file.');
	process.exit(1);
}

/**
 * The topics worth a video, per level: the exercise, what to search for, and
 * the words a matching title must contain (any one of each group).
 */
const TOPICS = {
	a1_1: [
		{ quiz: 'quest_a1_1_zahlen', q: 'German numbers 0-10 for beginners', must: [['number', 'zahlen', 'count']] },
		{ quiz: 'quest_a1_1_pronomen', q: 'German personal pronouns explained beginners', must: [['pronoun', 'pronomen']], not: ['akkusativ', 'accusative', 'dativ', 'dative'] },
		{ quiz: 'quest_a1_1_artikel', q: 'German articles der die das explained beginners', must: [['article', 'der die das', 'artikel', 'gender']] },
		{ quiz: 'quest_a1_1_plural', q: 'German plural nouns rules explained', must: [['plural']] },
		{ quiz: 'quest_a1_1_zahlen2', q: 'German numbers 11-20 pronunciation', must: [['number', 'zahlen', 'count']] },
		{ quiz: 'quest_a1_1_sein_haben', q: 'German verbs sein and haben conjugation beginners', must: [['sein', 'haben', 'to be', 'to have']], not: ['perfect', 'perfekt', 'präteritum', 'past'] },
		{ quiz: 'quest_a1_1_wfragen', q: 'German W-questions wer wie was wo explained', must: [['question', 'w-fragen', 'wer', 'wh-']] },
		{ quiz: 'quest_a1_1_praesens', q: 'German present tense regular verbs conjugation', must: [['present', 'conjugat', 'präsens', 'praesens', 'verb']] },
		{ quiz: 'quest_a1_1_vokalwechsel', q: 'German stem changing verbs present tense', must: [['stem', 'vowel', 'irregular', 'strong']] },
		{ quiz: 'quest_a1_1_zahlen3', q: 'German numbers 20-100 explained', must: [['number', 'zahlen', 'count']] },
		{ quiz: 'quest_a1_1_farben', q: 'colors in German for beginners', must: [['color', 'colour', 'farben']] },
		{ quiz: 'quest_a1_1_familie', q: 'family members in German vocabulary beginners', must: [['family', 'familie']] },
		{ quiz: 'quest_a1_1_laender', q: 'countries languages nationalities in German', must: [['countr', 'nationalit', 'language', 'länder']] },
		{ quiz: 'quest_a1_1_wo_praepositionen', q: 'German prepositions of place wo in auf unter beginners', must: [['preposition', 'place', 'where', 'location']] },
		{ quiz: 'quest_a1_1_wortbildung', q: 'German compound nouns explained', must: [['compound', 'komposit', 'word formation']], not: ['da-'] },
		{ quiz: 'quest_a1_1_alphabet', q: 'German alphabet pronunciation spelling', must: [['alphabet', 'abc', 'spell']] },
		{ quiz: 'quest_a1_1_zahlen_gross', q: 'German big numbers hundreds thousands years prices', must: [['number', 'zahlen', 'year', 'hundred']] },
		{ quiz: 'quest_a1_1_sprechen_vorstellung', q: 'introduce yourself in German beginners', must: [['introduc', 'vorstellen', 'yourself']] }
	]
};

/** The no-brand rule: exam names never appear on the site, so neither do videos built on them. */
const BRANDS = /goethe|telc|ösd|\bosd\b|testdaf|\bdsh\b|zertifikat deutsch|\bdtz\b/i;

const topics = TOPICS[level];
if (!topics) {
	console.error(`No topics written for ${level} yet. Add them to TOPICS in this file.`);
	process.exit(1);
}

async function api(path, params) {
	const url = `https://www.googleapis.com/youtube/v3/${path}?${new URLSearchParams({ ...params, key: KEY })}`;
	const res = await fetch(url);
	const body = await res.json();
	if (!res.ok) throw new Error(`${path}: ${res.status} ${body.error?.message ?? ''}`);
	return body;
}

/** ISO 8601 duration (PT12M3S) → seconds. */
function seconds(iso) {
	const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso ?? '') ?? [];
	return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
}

function score(v) {
	const views = +v.statistics.viewCount || 0;
	const likes = +v.statistics.likeCount || 0;
	const ratio = views ? likes / views : 0;
	// Likes on a log scale (so one viral video doesn't drown the rest), times
	// the like ratio capped at 6 % (a very high ratio on few views is noise).
	return Math.log10(likes + 1) * Math.min(ratio, 0.06) * 100;
}

const out = [];
for (const topic of topics) {
	const found = await api('search', {
		part: 'snippet',
		type: 'video',
		q: topic.q,
		maxResults: '25',
		relevanceLanguage: 'en',
		safeSearch: 'strict',
		videoDuration: 'medium' // 4–20 min; long lessons and Shorts are out
	});
	const ids = found.items.map((i) => i.id.videoId).filter(Boolean);
	const details = ids.length ? await api('videos', { part: 'snippet,statistics,contentDetails', id: ids.join(',') }) : { items: [] };
	const ok = details.items
		.filter((v) => {
			const s = seconds(v.contentDetails.duration);
			const text = `${v.snippet.title} ${v.snippet.channelTitle} ${v.snippet.description}`;
			const title = v.snippet.title.toLowerCase();
			const lang = (v.snippet.defaultAudioLanguage ?? v.snippet.defaultLanguage ?? 'en').toLowerCase();
			return (
				s >= 180 &&
				s <= 1500 &&
				!BRANDS.test(text) &&
				(lang.startsWith('en') || lang.startsWith('de')) &&
				// Every video must say it is about German; the topic's words must be in the title, its off-level words not.
				/german|deutsch/.test(title) &&
				topic.must.every((group) => group.some((w) => title.includes(w))) &&
				!(topic.not ?? []).some((w) => title.includes(w)) &&
				(+v.statistics.viewCount || 0) >= 20000 &&
				v.statistics.likeCount !== undefined
			);
		})
		.map((v) => ({
			id: v.id,
			url: `https://www.youtube.com/watch?v=${v.id}`,
			title: v.snippet.title,
			channel: v.snippet.channelTitle,
			minutes: Math.round(seconds(v.contentDetails.duration) / 60),
			views: +v.statistics.viewCount,
			likes: +v.statistics.likeCount,
			likePct: +(((+v.statistics.likeCount || 0) / (+v.statistics.viewCount || 1)) * 100).toFixed(2),
			comments: +v.statistics.commentCount || 0,
			published: v.snippet.publishedAt.slice(0, 10),
			score: +score(v).toFixed(3)
		}))
		.sort((a, b) => b.score - a.score)
		.slice(0, 3);
	out.push({ quiz: topic.quiz, query: topic.q, candidates: ok });
	console.log(`${topic.quiz}: ${ok.length} candidate(s)${ok[0] ? ` — best: ${ok[0].title} (${ok[0].channel})` : ''}`);
}

mkdirSync('tool/videos', { recursive: true });
writeFileSync(`tool/videos/${level}.candidates.json`, JSON.stringify(out, null, '\t') + '\n');
const md = [
	`# YouTube candidates for ${level}`,
	'',
	'Up to three per topic, best first. Tick one per topic (or none) before it goes on the site.',
	''
];
for (const t of out) {
	md.push(`## ${t.quiz}`, '', `Search: "${t.query}"`, '');
	if (!t.candidates.length) md.push('- (nothing passed the filters)');
	for (const c of t.candidates) {
		md.push(`- [ ] [${c.title}](${c.url}): ${c.channel}, ${c.minutes} min, ${c.views.toLocaleString('en')} views, ${c.likes.toLocaleString('en')} likes (${c.likePct} %), ${c.comments} comments, ${c.published}`);
	}
	md.push('');
}
writeFileSync(`tool/videos/${level}.candidates.md`, md.join('\n'));
console.log(`\nWrote tool/videos/${level}.candidates.md`);
