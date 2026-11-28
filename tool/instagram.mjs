#!/usr/bin/env node
// Posts to the site's Instagram account (@language.quiz) through the Graph API.
//
// The planned posts (social/queue.json, written by `node tool/social-calendar.mjs --publish`,
// media already on R2):
//   node tool/instagram.mjs --queue
//       the daily job (.github/workflows/instagram-daily.yml): posts the entry
//       dated today (Europe/Berlin). No entry, or a post already made today:
//       nothing happens.
//   node tool/instagram.mjs --test <slug>
//       asks Instagram to take that entry's media and waits until it is
//       processed, WITHOUT publishing: proves a video or picture is accepted.
//   node tool/instagram.mjs --now <slug>
//       publishes that entry at once, whatever its date and whatever else went
//       out today (the launch post, or a day the job missed).
//
// One-off posts by hand:
//   node tool/instagram.mjs --caption caption.txt slide1.jpg slide2.jpg ...
//       uploads the JPEGs to R2 (instagram/<date>/…), checks they are public,
//       prints the preview and stops: NOTHING is posted.
//   node tool/instagram.mjs --caption caption.txt slide1.jpg ... --yes
//       the same, then publishes (one image = single post, 2–20 = carousel).
//   node tool/instagram.mjs --whoami
//       read-only: account name, followers, posts.
//
// Instagram fetches the media itself, so it must be public: JPEGs and MP4s
// go to the R2 bucket served at https://media.languagequiz.org.
//
// Needs INSTAGRAM_ACCESS_TOKEN (the never-expiring system-user token from the
// Meta app "languagequiz.org-IG", API setup with Unified login) and
// INSTAGRAM_USER_ID, from .env here or from the workflow's secrets; the
// by-hand upload also needs the R2_* keys media-sync.mjs uses.
// The token is an EAA… token: it works on graph.facebook.com only.
// The API can publish but NOT delete or edit: a wrong post is removed in the app.

import { readFileSync, existsSync } from 'node:fs';
import { basename, join } from 'node:path';

const root = join(import.meta.dirname, '..');
if (existsSync(join(root, '.env'))) process.loadEnvFile(join(root, '.env'));

const GRAPH = 'https://graph.facebook.com/v21.0';
const MEDIA_BASE = 'https://media.languagequiz.org';
const { INSTAGRAM_ACCESS_TOKEN: TOKEN, INSTAGRAM_USER_ID: IG } = process.env;
if (!TOKEN || !IG) {
	console.error('Missing INSTAGRAM_ACCESS_TOKEN or INSTAGRAM_USER_ID.');
	process.exit(1);
}

async function graph(path, params = {}, method = 'GET') {
	const body = new URLSearchParams({ ...params, access_token: TOKEN });
	const url = method === 'GET' ? `${GRAPH}/${path}?${body}` : `${GRAPH}/${path}`;
	const res = await fetch(url, method === 'GET' ? {} : { method, body });
	const json = await res.json();
	if (json.error) throw new Error(`${path}: ${json.error.message}`);
	return json;
}

/** Waits until Instagram has fetched and processed a container. A video takes longer than a picture. */
async function ready(id, seconds = 90) {
	for (let waited = 0; waited < seconds; waited += 3) {
		const { status_code, status } = await graph(id, { fields: 'status_code,status' });
		if (status_code === 'FINISHED') return;
		if (status_code === 'ERROR' || status_code === 'EXPIRED') throw new Error(`Container ${id}: ${status_code} ${status ?? ''}`);
		await new Promise((r) => setTimeout(r, 3000));
	}
	throw new Error(`Container ${id} not ready after ${seconds} s.`);
}

/** The container for a post: a Reel (video), one picture, or a carousel of pictures. */
async function container({ video, cover, images, caption }) {
	let id;
	if (video) {
		id = (await graph(`${IG}/media`, { media_type: 'REELS', video_url: video, caption, share_to_feed: 'true', ...(cover ? { cover_url: cover } : {}) }, 'POST')).id;
		await ready(id, 300);
		return id;
	}
	if (images.length === 1) {
		id = (await graph(`${IG}/media`, { image_url: images[0], caption }, 'POST')).id;
	} else {
		const children = [];
		for (const u of images) children.push((await graph(`${IG}/media`, { image_url: u, is_carousel_item: 'true' }, 'POST')).id);
		for (const c of children) await ready(c);
		id = (await graph(`${IG}/media`, { media_type: 'CAROUSEL', children: children.join(','), caption }, 'POST')).id;
	}
	await ready(id);
	return id;
}

async function publish(entry) {
	const creation = await container(entry);
	const { id } = await graph(`${IG}/media_publish`, { creation_id: creation }, 'POST');
	const { permalink } = await graph(id, { fields: 'permalink' });
	console.log(`Published: ${permalink}`);
}

const args = process.argv.slice(2);
const queue = () => JSON.parse(readFileSync(join(root, 'social', 'queue.json'), 'utf8'));
const bySlug = (slug) => {
	const entry = queue().find((q) => q.slug === slug);
	if (!entry) throw new Error(`No "${slug}" in social/queue.json (${queue().map((q) => q.slug).join(', ')}).`);
	return entry;
};
const what = (e) => (e.video ? 'Reel' : e.images.length === 1 ? 'picture' : `carousel of ${e.images.length}`);

if (args.includes('--whoami')) {
	console.log(await graph(IG, { fields: 'username,name,followers_count,media_count' }));
	process.exit(0);
}

if (args.includes('--queue')) {
	const berlin = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(d);
	const today = berlin(new Date());
	const entry = queue().find((q) => q.date === today);
	if (!entry) {
		console.log(`${today}: nothing queued.`);
		process.exit(0);
	}
	const { data } = await graph(`${IG}/media`, { fields: 'timestamp', limit: 5 });
	if (data.some((m) => berlin(new Date(m.timestamp)) === today)) {
		console.log(`${today}: already posted today, skipping ${entry.slug}.`);
		process.exit(0);
	}
	console.log(`${today}: ${entry.slug} (${what(entry)})`);
	await publish(entry);
	process.exit(0);
}

if (args.includes('--test')) {
	const entry = bySlug(args[args.indexOf('--test') + 1]);
	const id = await container(entry);
	console.log(`${entry.slug} (${what(entry)}): accepted and processed by Instagram as container ${id}. NOT published; the container expires by itself.`);
	process.exit(0);
}

if (args.includes('--now')) {
	const entry = bySlug(args[args.indexOf('--now') + 1]);
	console.log(`Posting now: ${entry.slug} (${what(entry)})`);
	await publish(entry);
	process.exit(0);
}

// ── By hand: upload pictures, preview, publish with --yes ────────────────────
const yes = args.includes('--yes');
const ci = args.indexOf('--caption');
if (ci < 0) {
	console.error('Usage: node tool/instagram.mjs --queue | --test <slug> | --now <slug> | --whoami | --caption caption.txt img1.jpg [img2.jpg …] [--yes]');
	process.exit(1);
}
const caption = readFileSync(args[ci + 1], 'utf8').trim();
const images = args.filter((a, i) => i !== ci && i !== ci + 1 && !a.startsWith('--'));
if (images.length < 1 || images.length > 20) throw new Error('Give 1 to 20 images.');
for (const f of images) if (!/\.jpe?g$/i.test(f)) throw new Error(`${f}: Instagram takes JPEG only.`);
if (caption.length > 2200) throw new Error(`Caption is ${caption.length} characters; the limit is 2,200.`);
if ((caption.match(/#/g) ?? []).length > 30) throw new Error('More than 30 hashtags.');

// The storage client is loaded here only: the daily job runs without node_modules.
const { PutObjectCommand, S3Client } = await import('@aws-sdk/client-s3');
const s3 = new S3Client({
	region: 'auto',
	endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
	credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY }
});
const day = new Date().toISOString().slice(0, 10);
const urls = [];
for (const [i, f] of images.entries()) {
	const key = `instagram/${day}/${String(i + 1).padStart(2, '0')}-${basename(f)}`;
	await s3.send(new PutObjectCommand({ Bucket: process.env.R2_BUCKET, Key: key, Body: readFileSync(f), ContentType: 'image/jpeg' }));
	const url = `${MEDIA_BASE}/${key}`;
	const head = await fetch(url, { method: 'HEAD' });
	if (!head.ok || !String(head.headers.get('content-type')).includes('jpeg')) throw new Error(`${url} is not public (${head.status}).`);
	urls.push(url);
}

console.log(`\n${images.length === 1 ? 'Single post' : `Carousel of ${images.length}`} for @${(await graph(IG, { fields: 'username' })).username}:`);
urls.forEach((u, i) => console.log(`  ${i + 1}. ${u}`));
console.log(`\nCaption (${caption.length} chars):\n${caption}\n`);
if (!yes) {
	console.log('Preview only: nothing was posted. Add --yes to publish.');
	process.exit(0);
}
await publish({ images: urls, caption });
