#!/usr/bin/env node
// The publishing plan: social/schedule.json, day by day.
//
//   node tool/social-calendar.mjs
//       draws the days side by side, each with what goes out (the picture, or
//       the Reel as a playable video) and its caption → social/out/calendar.html
//   node tool/social-calendar.mjs --publish
//       the same, then uploads every day's media to R2 (instagram/<date>/…),
//       checks each file is public, and writes social/queue.json: date, slug,
//       the URLs and the caption. Commit that file: the daily workflow
//       (tool/instagram.mjs --queue) posts from it. Nothing is posted here.
//
// It only reads what the other two tools rendered (tool/social-render.mjs for
// posts, tool/social-reel.mjs for Reels) and refuses to publish when a day's
// media is missing.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (f) => JSON.parse(readFileSync(join(root, 'social', f), 'utf8'));
const { days } = read('schedule.json');
const posts = read('posts.json');
const reels = read('reels.json');
const out = join(root, 'social', 'out');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const an = (w) => (/^[aeiou]/i.test(w) ? 'An' : 'A');

// Photo credits of the pictures only Instagram uses (same shape as the books' _photos.json).
const credits = JSON.parse(readFileSync(join(root, 'social', 'photos', '_credits.json'), 'utf8'));
const credit = (photo) => {
	const c = credits[photo];
	if (!c) throw new Error(`no credit on record for photo ${photo}`);
	return /^(Public domain|CC0)$/i.test(c.license) ? '' : `\n\nPhoto: ${c.author}, ${c.license}, Wikimedia Commons.`;
};

const LABEL = { reel: 'Reel', sheet: 'Table', word: 'Word card', cover: 'Book' };
/** One day of the plan: its label, local files (or what is missing) and caption. */
const plan = days.map((d) => {
	if (d.kind === 'reel') {
		const r = reels.reels.find((x) => x.slug === d.slug);
		if (!r) return { ...d, label: LABEL.reel, missing: `no "${d.slug}" in reels.json` };
		const video = join(out, 'reels', `${d.slug}.mp4`);
		const cover = join(out, 'reel', d.slug, 'frames', 'f0225.jpg'); // the last beat: word, pieces, picture, send-to
		const caption = `${r.article} ${r.parts.join('')}. ${cap(r.literal.join(' '))}. ${r.plural ? cap(r.meaning) : `${an(r.meaning)} ${r.meaning}`}. ${r.result}\n\n${posts.captionTail}${credit(r.photo)}`;
		return { ...d, label: LABEL.reel, video, cover, caption, missing: [video, cover].find((f) => !existsSync(f)) };
	}
	const p = posts.posts.find((x) => x.slug === d.slug);
	if (!p) return { ...d, label: 'Post', missing: `no "${d.slug}" in posts.json` };
	const dir = join(out, p.date);
	const images = p.slides.map((_, i) => join(dir, `${String(i + 1).padStart(2, '0')}.jpg`));
	const text = join(dir, 'caption.txt');
	return { ...d, label: LABEL[p.slides[0].kind] ?? 'Post', images, caption: existsSync(text) ? readFileSync(text, 'utf8') : p.caption, missing: [...images, text].find((f) => !existsSync(f)) };
});

const cols = plan.map((d) => {
	const day = new Date(`${d.date}T12:00:00`);
	const when = `${day.toLocaleDateString('en-GB', { weekday: 'short' })} ${day.getDate()} ${day.toLocaleDateString('en-GB', { month: 'short' })}`;
	const media = d.missing
		? `<div class="missing">not rendered: ${esc(String(d.missing))}</div>`
		: d.video
			? `<video src="${pathToFileURL(d.video).href}" poster="${pathToFileURL(d.cover).href}" controls loop playsinline preload="metadata"></video>`
			: d.images.map((f) => `<img src="${pathToFileURL(f).href}">`).join('');
	return `<div class="day ${day.getDay() === 1 ? 'monday' : ''}"><div class="when">${when}</div><div class="label l-${d.label.split(' ')[0].toLowerCase()}">${d.label}</div><div class="media">${media}</div><pre>${esc(d.caption ?? '')}</pre></div>`;
});

writeFileSync(join(out, 'calendar.html'), `<!doctype html><html><head><meta charset="utf-8"><title>Instagram plan</title><style>
body { font-family: 'Segoe UI', sans-serif; background: #ece8e1; margin: 0; padding: 24px; color: #1f3a5f; }
h1 { font-size: 20px; margin: 0 0 4px; } p.sub { margin: 0 0 18px; color: #4a5568; font-size: 14px; }
.row { display: flex; gap: 14px; overflow-x: auto; align-items: flex-start; padding-bottom: 18px; }
.day { flex: none; width: 270px; background: #fff; border-radius: 14px; padding: 12px; }
.day.monday { margin-left: 22px; }
.when { font-weight: 800; font-size: 17px; }
.label { display: inline-block; margin: 6px 0 10px; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; color: #fff; background: #4a5568; }
.l-reel { background: #c9683b; } .l-table { background: #1f3a5f; } .l-word { background: #2f7d4f; } .l-book { background: #7a4fa3; }
.media { height: 480px; display: flex; align-items: flex-start; }
.media img, .media video { width: 270px; border-radius: 10px; display: block; background: #142034; }
.media video { height: 480px; }
.missing { width: 270px; height: 270px; border-radius: 10px; background: #f6d9d5; color: #b8322e; display: grid; place-items: center; font-size: 13px; font-weight: 700; padding: 12px; word-break: break-all; }
pre { white-space: pre-wrap; font: 12px/1.45 'Segoe UI', sans-serif; color: #333; margin: 10px 0 0; }
</style></head><body>
<h1>Instagram plan · ${days.length} days</h1>
<p class="sub">Scroll sideways. A gap marks a new week. Reels play with sound when you press play.</p>
<div class="row">${cols.join('')}</div>
</body></html>`);
console.log(`→ ${join(out, 'calendar.html')}`);

if (process.argv.includes('--publish')) {
	const gaps = plan.filter((d) => d.missing);
	if (gaps.length) throw new Error(`Not rendered yet: ${gaps.map((d) => `${d.date} ${d.slug}`).join(', ')}`);
	for (const d of plan) {
		if (d.caption.length > 2200) throw new Error(`${d.slug}: caption is ${d.caption.length} characters; the limit is 2,200.`);
		if ((d.caption.match(/#/g) ?? []).length > 30) throw new Error(`${d.slug}: more than 30 hashtags.`);
	}
	if (existsSync(join(root, '.env'))) process.loadEnvFile(join(root, '.env'));
	const { PutObjectCommand, S3Client } = await import('@aws-sdk/client-s3');
	const s3 = new S3Client({
		region: 'auto',
		endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
		credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY }
	});
	const put = async (file, key, type) => {
		await s3.send(new PutObjectCommand({ Bucket: process.env.R2_BUCKET, Key: key, Body: readFileSync(file), ContentType: type }));
		const url = `https://media.languagequiz.org/${key}`;
		const head = await fetch(url, { method: 'HEAD' });
		if (!head.ok) throw new Error(`${url} is not public (${head.status}).`);
		return url;
	};
	const queue = [];
	for (const d of plan) {
		const base = `instagram/${d.date}/${d.slug}`;
		const entry = { date: d.date, slug: d.slug };
		if (d.video) {
			entry.video = await put(d.video, `${base}.mp4`, 'video/mp4');
			entry.cover = await put(d.cover, `${base}-cover.jpg`, 'image/jpeg');
		} else {
			entry.images = [];
			for (const [i, f] of d.images.entries()) entry.images.push(await put(f, `${base}-${String(i + 1).padStart(2, '0')}.jpg`, 'image/jpeg'));
		}
		entry.caption = d.caption;
		queue.push(entry);
		console.log(`${d.date} ${d.slug}: uploaded`);
	}
	writeFileSync(join(root, 'social', 'queue.json'), JSON.stringify(queue, null, '\t') + '\n');
	console.log(`Queue: ${queue.length} days in social/queue.json. Nothing is posted until the workflow (or instagram.mjs --now) runs.`);
}
