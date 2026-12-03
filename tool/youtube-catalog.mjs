#!/usr/bin/env node
// Fetches every upload of a short list of well-rated German-teaching channels,
// with views, likes and length, into tool/videos/catalog.json. Matching those
// to exercises (tool/youtube-match.mjs) then costs nothing, where a YouTube
// search costs 100 of the 10,000 free daily quota units per topic.
//
//   node tool/youtube-catalog.mjs
//
// Cost: 1 unit per channel to find it, 1 per 50 uploads listed, 1 per 50
// videos' details. A few hundred units in all. Needs YOUTUBE_API_KEY in .env.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const env = Object.fromEntries(
	readFileSync('.env', 'utf8')
		.split(/\r?\n/)
		.filter((l) => l && !l.startsWith('#') && l.includes('='))
		.map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^"|"$/g, '')])
);
const KEY = env.YOUTUBE_API_KEY;
if (!KEY) {
	console.error('YOUTUBE_API_KEY is missing from .env.');
	process.exit(1);
}

/**
 * Channels by handle, with the language they explain in. English for A1–A2
 * (the app explains in English there); German for B1–C2 (German first).
 * No exam-brand channels.
 */
const CHANNELS = [
	{ handle: '@YourGermanTeacher', lang: 'en' },
	{ handle: '@EasyGerman', lang: 'en' },
	{ handle: '@LearnGermanwithAnja', lang: 'en' },
	{ handle: '@GermanwithLaura', lang: 'en' },
	{ handle: '@GetGermanized', lang: 'en' },
	{ handle: '@lingoniGERMAN', lang: 'en' },
	{ handle: '@learngermanwithjenny', lang: 'en' },
	{ handle: '@DeutschmitMarija', lang: 'de' },
	{ handle: '@dwlearngerman', lang: 'de' },
	{ handle: '@DeutschMitRieke', lang: 'de' },
	{ handle: '@benjaminderdeutschlehrer', lang: 'de' },
	{ handle: '@deutschmitbenjamin', lang: 'de' },
	{ handle: '@DeutschlernenmitderDW', lang: 'de' }
];

async function api(path, params) {
	const url = `https://www.googleapis.com/youtube/v3/${path}?${new URLSearchParams({ ...params, key: KEY })}`;
	const res = await fetch(url);
	const body = await res.json();
	if (!res.ok) throw new Error(`${path}: ${res.status} ${body.error?.message ?? ''}`);
	return body;
}

function seconds(iso) {
	const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso ?? '') ?? [];
	return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
}

const catalog = [];
let units = 0;
for (const ch of CHANNELS) {
	const found = await api('channels', { part: 'snippet,contentDetails,statistics', forHandle: ch.handle });
	units += 1;
	const c = found.items?.[0];
	if (!c) {
		console.log(`${ch.handle}: not found`);
		continue;
	}
	const uploads = c.contentDetails.relatedPlaylists.uploads;
	const ids = [];
	let page;
	do {
		const list = await api('playlistItems', { part: 'contentDetails', playlistId: uploads, maxResults: '50', ...(page ? { pageToken: page } : {}) });
		units += 1;
		ids.push(...list.items.map((i) => i.contentDetails.videoId));
		page = list.nextPageToken;
	} while (page && ids.length < 3000);
	let kept = 0;
	for (let i = 0; i < ids.length; i += 50) {
		const details = await api('videos', { part: 'snippet,statistics,contentDetails', id: ids.slice(i, i + 50).join(',') });
		units += 1;
		for (const v of details.items) {
			const s = seconds(v.contentDetails.duration);
			if (s < 120 || s > 1800) continue; // no Shorts, no hour-long streams
			catalog.push({
				id: v.id,
				title: v.snippet.title,
				description: (v.snippet.description ?? '').slice(0, 400),
				channel: v.snippet.channelTitle,
				channelLang: ch.lang,
				minutes: Math.round(s / 60),
				views: +v.statistics.viewCount || 0,
				likes: +v.statistics.likeCount || 0,
				published: v.snippet.publishedAt.slice(0, 10)
			});
			kept += 1;
		}
	}
	console.log(`${ch.handle} (${c.snippet.title}): ${ids.length} uploads, ${kept} kept`);
}

mkdirSync('tool/videos', { recursive: true });
writeFileSync('tool/videos/catalog.json', JSON.stringify(catalog) + '\n');
console.log(`\n${catalog.length} videos in tool/videos/catalog.json, about ${units} quota units used`);
