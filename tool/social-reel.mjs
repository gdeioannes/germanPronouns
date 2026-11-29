#!/usr/bin/env node
// A Reel for one "German, literally" word: 1080×1920, 30 fps, 8.0 s = four
// bars at 120 bpm, told as a joke on the beat (every event on a half second,
// each spoken line followed at once by the next event: no dead air):
//
//   0.0  set-up, spoken, the words appearing as they are said
//   1.5  the word slams in (crash zoom before, thump, German voice)
//   2.5  the word splits; piece one lights up with its picture
//   3.5  piece two: its picture has dropped in and lands on it
//   4.5  the two pictures have flown together and become the thing itself
//   5.5  "Obviously." stamped
//   6.5  "Send this to…"; the tune resolves at 7.0 and rings out into the loop
//
//   node tool/social-reel.mjs            voices + frames + reel.mp4 in social/out/reel/
//
// The animation is a pure function of time in a Chrome page (window.render(t)),
// captured frame by frame, so it is the same on every run. Voices: Cloud TTS
// Chirp 3 HD (GOOGLE_TTS_KEY), German for the word, English for the rest.
// Sounds and the beat are synthesised by ffmpeg: nothing licensed, nothing to credit.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import puppeteer from 'puppeteer-core';
import ffmpeg from 'ffmpeg-static';

const root = fileURLToPath(new URL('..', import.meta.url));
// The word comes from social/reels.json by its slug: node tool/social-reel.mjs faultier
const data = JSON.parse(readFileSync(join(root, 'social', 'reels.json'), 'utf8'));
const slug = process.argv[2];
const found = data.reels.find((r) => r.slug === slug);
if (!found) {
	console.error(`Usage: node tool/social-reel.mjs <slug>   (${data.reels.map((r) => r.slug).join(', ')})`);
	process.exit(1);
}
const card = { setup: data.setup, ...found };
const out = join(root, 'social', 'out', 'reel', slug);
const framesDir = join(out, 'frames');
rmSync(framesDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });
if (existsSync(join(root, '.env'))) process.loadEnvFile(join(root, '.env'));
const W = 1080, H = 1920, FPS = 30, T = 8.0;
const SLAM = 1.5, GLOW = 2.5, LAND = 3.5, PEAR = LAND - 0.27, BULB = 4.5, MERGE = BULB - 0.2, OBV = 5.5, SEND = 6.5;

// ── 1. Voices ────────────────────────────────────────────────────────────────
// Each clip: 24 kHz WAV from the service, silence trimmed off both ends,
// levelled, resampled. Returns the file and its length in seconds.
async function say(text, locale, voice, name, dir = out) {
	const raw = join(dir, `${name}.raw.wav`);
	const path = join(dir, `${name}.wav`);
	const memo = join(dir, `${name}.txt`);
	if (!existsSync(raw) || !existsSync(memo) || readFileSync(memo, 'utf8') !== text) {
		const res = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
			method: 'POST',
			headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GOOGLE_TTS_KEY },
			body: JSON.stringify({ input: { text }, voice: { languageCode: locale, name: `${locale}-Chirp3-HD-${voice}` }, audioConfig: { audioEncoding: 'LINEAR16', sampleRateHertz: 24000 } })
		});
		if (!res.ok) throw new Error(`TTS ${res.status}: ${(await res.text()).slice(0, 200)}`);
		writeFileSync(raw, Buffer.from((await res.json()).audioContent, 'base64'));
		writeFileSync(memo, text);
	}
	const cut = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.02';
	execFileSync(ffmpeg, ['-i', raw, '-af', `${cut},areverse,${cut},areverse,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=44100`, '-ac', '1', '-c:a', 'pcm_s16le', '-y', path], { stdio: 'ignore' });
	return { path, dur: (readFileSync(path).length - 44) / (44100 * 2) };
}
// The two lines every Reel has are recorded once and shared, so they sound the same in all of them.
const shared = join(root, 'social', 'out', 'reel', '_shared');
mkdirSync(shared, { recursive: true });
const vSetup = await say(card.setup, 'en-US', 'Puck', 'v-setup', shared);
const vWord = await say(`${card.article} ${card.parts.join('')}!`, 'de-DE', 'Kore', 'v-word');
const vL0 = await say(`${card.literal[0]}.`, 'en-US', 'Puck', 'v-l0');
const vL1 = await say(`${card.literal[1]}?!`, 'en-US', 'Puck', 'v-l1');
const vEn = await say(`${card.meaning}.`, 'en-US', 'Puck', 'v-en');
const vObv = await say('Obviously.', 'en-US', 'Puck', 'v-obv', shared);
for (const [n, v] of Object.entries({ setup: vSetup, word: vWord, l0: vL0, l1: vL1, en: vEn, obv: vObv })) console.log(`voice ${n}: ${v.dur.toFixed(2)} s`);

// The set-up words appear as they are spoken: spread over the clip by letter count.
const setupWords = card.setup.split(' ');
const SETUP_AT = 0.04;
const setupSpan = Math.min(vSetup.dur, SLAM - SETUP_AT - 0.04);
const letters = setupWords.reduce((n, w) => n + w.length + 1, 0);
let acc = 0;
// A word shows a touch before it is heard: the eye is slower than the ear.
const wordTimes = setupWords.map((w) => { const t = Math.max(0, SETUP_AT - 0.06 + (acc / letters) * setupSpan); acc += w.length + 1; return +t.toFixed(3); });

// ── 2. Frames ────────────────────────────────────────────────────────────────
const font = (pkg, file) => pathToFileURL(join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file)).href;
const warm = (img) => img.recomb([[1.05, 0.02, 0], [0, 1.03, 0], [0, 0, 0.95]]).linear(1.2, -8).modulate({ brightness: 1.04, saturation: 1.25 });
// A photo is looked for in three places: the print original (local only, not
// in the repository), the social folder (pictures only Instagram uses: they
// are not part of the site, so they stay out of static/), and the books' web copies.
const photoPath = (id) => [join(root, 'static', 'img', 'photo', `${id}.jpg`), join(root, 'social', 'photos', `${id}.jpg`), join(root, 'static', 'img', 'photo', 'web', `${id}.jpg`)].find((f) => existsSync(f));
const src = photoPath(card.photo);
if (!src) throw new Error(`photo ${card.photo}: no file in static/img/photo/ or social/photos/`);
const photo = await warm(sharp(readFileSync(src)).rotate()).resize(1500, 2667, { fit: 'cover', position: card.focus ?? 'attention' }).jpeg({ quality: 90 }).toBuffer();

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Serif; src: url('${font('source-serif-4', 'source-serif-4-latin-wght-normal.woff2')}'); font-weight: 200 900; }
@font-face { font-family: Serif; src: url('${font('source-serif-4', 'source-serif-4-latin-wght-italic.woff2')}'); font-weight: 200 900; font-style: italic; }
@font-face { font-family: Sans; src: url('${font('inter', 'inter-latin-standard-normal.woff2')}'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; background: #142034; }
.s { position: relative; width: ${W}px; height: ${H}px; font-family: Sans, sans-serif; color: #fbf8f3; overflow: hidden; }
#bg { position: absolute; left: 50%; top: 50%; width: 1130px; height: 2009px; margin: -1004px 0 0 -565px; }
#shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,32,52,.55) 0%, rgba(20,32,52,.15) 30%, rgba(20,32,52,.75) 60%, rgba(20,32,52,.95) 100%); }
#dim { position: absolute; inset: 0; background: #142034; opacity: 0; }
#flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
.top { position: absolute; top: 250px; left: 64px; right: 64px; display: flex; justify-content: space-between; align-items: center; }
.kicker { background: #fbf8f3; color: #1f3a5f; font-weight: 800; font-size: 24px; letter-spacing: 3px; padding: 14px 24px; border-radius: 999px; }
.site { font-weight: 700; font-size: 26px; text-shadow: 0 1px 3px rgba(0,0,0,.7); }
#setup { position: absolute; left: 64px; right: 64px; top: 600px; font-family: Serif, serif; font-weight: 700; font-size: 124px; line-height: 1.06; letter-spacing: -2px; text-shadow: 0 3px 18px rgba(0,0,0,.6); transform-origin: 50% 60%; }
#setup span { display: inline-block; opacity: 0; }
#setup span:last-child { color: #f2c14e; font-style: italic; }
#stage { position: absolute; inset: 0; opacity: 0; transform-origin: 50% 42%; }
#art { position: absolute; left: 0; right: 0; top: 640px; text-align: center; font-family: Serif, serif; font-weight: 700; font-size: 84px; line-height: 1; color: #f2c14e; text-shadow: 0 3px 16px rgba(0,0,0,.5); }
#cols { position: absolute; left: 0; right: 0; top: 730px; display: flex; justify-content: center; align-items: flex-start; }
.col { position: relative; display: flex; flex-direction: column; align-items: center; }
.pt { font-family: Serif, serif; font-weight: 800; font-size: 176px; line-height: 1.05; letter-spacing: -3px; text-shadow: 0 4px 24px rgba(0,0,0,.5); display: inline-block; }
.lt { position: absolute; left: -300px; right: -300px; top: 100%; text-align: center; white-space: nowrap; font-family: Serif, serif; font-style: italic; font-weight: 600; font-size: 104px; line-height: 1.1; color: #f2c14e; opacity: 0; margin-top: 26px; text-shadow: 0 3px 16px rgba(0,0,0,.5); }
.em { position: absolute; left: 50%; top: -330px; width: 240px; margin-left: -120px; text-align: center; font-size: 170px; line-height: 1; opacity: 0; filter: drop-shadow(0 10px 24px rgba(0,0,0,.5)); }
#ul { position: absolute; left: 190px; right: 190px; top: 930px; height: 10px; border-radius: 5px; background: #f2c14e; transform-origin: 0 50%; transform: scaleX(0); }
#res { position: absolute; left: 0; right: 0; top: 365px; text-align: center; font-size: 230px; line-height: 1; opacity: 0; filter: drop-shadow(0 0 60px rgba(242,193,78,.8)); }
#ring { position: absolute; left: 50%; top: 480px; width: 300px; height: 300px; margin: -150px 0 0 -150px; border-radius: 50%; border: 10px solid #f2c14e; opacity: 0; }
#en { position: absolute; left: 0; right: 0; top: 1180px; text-align: center; font-size: 64px; font-weight: 800; opacity: 0; }
#obv { position: absolute; left: 0; right: 0; top: 1270px; text-align: center; font-family: Serif, serif; font-style: italic; font-weight: 700; font-size: 76px; color: #f2c14e; opacity: 0; text-shadow: 0 3px 14px rgba(0,0,0,.5); }
#send { position: absolute; left: 64px; right: 64px; top: 1400px; background: #fbf8f3; color: #1f3a5f; font-weight: 800; font-size: 38px; padding: 26px 32px; border-radius: 30px; line-height: 1.25; text-align: center; opacity: 0; box-shadow: 0 16px 40px rgba(0,0,0,.4); }
</style></head><body><div class="s">
<img id="bg" src="data:image/jpeg;base64,${photo.toString('base64')}">
<div id="shade"></div><div id="dim"></div>
<div class="top"><span class="kicker">GERMANS JUST SAY WHAT THEY SEE</span><span class="site">languagequiz.org</span></div>
<div id="setup">${setupWords.map((w) => `<span>${w}</span>`).join(' ')}</div>
<div id="stage">
	<div id="ring"></div><div id="res">${card.result}</div>
	<div id="art">${card.article}</div>
	<div id="cols">
		<div class="col" id="c0"><span class="em" id="e0">${card.emoji[0]}</span><span class="pt" id="p0">${card.parts[0]}</span><span class="lt" id="l0">${card.literal[0]}</span></div>
		<div class="col" id="c1"><span class="em" id="e1">${card.emoji[1]}</span><span class="pt" id="p1">${card.parts[1]}</span><span class="lt" id="l1">${card.literal[1]}</span></div>
	</div>
	<div id="ul"></div>
	<div id="en">= ${card.meaning}</div>
	<div id="obv">Obviously.</div>
</div>
<div id="send">${card.send}</div>
<div id="flash"></div>
</div><script>
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.max(0, Math.min(1, x));
const p = (t, a, d) => clamp((t - a) / d);
const outCubic = (x) => 1 - Math.pow(1 - x, 3);
const outBack = (x) => { const c = 2.2; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
const decay = (t, a, k) => (t >= a ? Math.exp(-(t - a) * k) : 0);
const SLAM = ${SLAM}, GLOW = ${GLOW}, PEAR = ${PEAR}, LAND = ${LAND}, MERGE = ${MERGE}, BULB = ${BULB}, OBV = ${OBV}, SEND = ${SEND}, T = ${T};
const WT = ${JSON.stringify(wordTimes)};
let MX = null;
window.render = (t) => {
	if (MX === null) {
		// A long word is set smaller so both halves, pulled apart, stay inside the frame;
		// the English under each half likewise never runs into its neighbour.
		const wide = $('c0').offsetWidth + $('c1').offsetWidth + 60;
		if (wide > 950) for (const el of document.querySelectorAll('.pt')) el.style.fontSize = Math.floor(176 * 950 / wide) + 'px';
		const half = ($('c0').offsetWidth + $('c1').offsetWidth) / 2 + 60;
		const measure = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
		const both = (measure($('l0')) + measure($('l1'))) / 2 + 40;
		if (both > half) for (const el of document.querySelectorAll('.lt')) el.style.fontSize = Math.floor(104 * half / both) + 'px';
		const a = $('c0').getBoundingClientRect(), b = $('c1').getBoundingClientRect(); MX = ((b.left + b.width / 2) - (a.left + a.width / 2)) / 2;
	}
	const beat = t >= SLAM ? 0.016 * Math.exp(-8 * (t % 0.5)) : 0;
	// Background: slow push-in, a crash zoom into the slam, a punch on it, a shake when the picture lands.
	const crash = t < SLAM ? 0.28 * Math.pow(p(t, SLAM - 0.22, 0.22), 3) : 0;
	const shake = t >= LAND ? Math.sin((t - LAND) * 70) * 14 * Math.exp(-(t - LAND) * 8) : 0;
	$('bg').style.transform = 'translateX(' + shake + 'px) scale(' + (1 + 0.1 * t / T + crash + 0.1 * decay(t, SLAM, 5) + 0.04 * decay(t, BULB, 4)) + ')';
	$('dim').style.opacity = Math.max(0, 0.52 * p(t, SLAM, 0.25) - 0.3 * decay(t, BULB, 3));
	$('flash').style.opacity = Math.max(0, t >= SLAM ? 0.85 - (t - SLAM) * 5 : 0) + 0.35 * decay(t, BULB, 9);
	// Set-up: each word as it is spoken; the whole line flies at the camera into the slam.
	const gone = 1 - p(t, SLAM - 0.09, 0.09);
	[...$('setup').children].forEach((el, i) => { const x = p(t, WT[i], 0.2); el.style.opacity = clamp(x * 4) * gone; el.style.transform = 'translateY(' + (26 * (1 - outBack(x))) + 'px) scale(' + (0.7 + 0.3 * outBack(x)) + ')'; });
	$('setup').style.transform = 'scale(' + (1 + 0.6 * Math.pow(p(t, SLAM - 0.22, 0.22), 3)) + ')';
	// The word slams in from big, blurred, then rides the beat.
	const s = p(t, SLAM, 0.34);
	$('stage').style.opacity = clamp(s * 6);
	$('stage').style.transform = 'scale(' + ((2.6 - 1.6 * outBack(s)) * (1 + beat)) + ')';
	$('stage').style.filter = s < 1 ? 'blur(' + (20 * Math.pow(1 - s, 2)) + 'px)' : 'none';
	$('ul').style.transform = 'scaleX(' + outCubic(p(t, SLAM + 0.32, 0.3)) + ')';
	$('ul').style.opacity = 1 - p(t, GLOW - 0.12, 0.12);
	// It splits; the halves light up as their English lands.
	const g = 30 * outBack(p(t, GLOW, 0.3)) * (1 - outCubic(p(t, MERGE, 0.3)));
	$('c0').style.transform = 'translateX(' + -g + 'px)';
	$('c1').style.transform = 'translateX(' + g + 'px)';
	$('p0').style.color = t >= GLOW ? '#f2c14e' : '';
	$('p0').style.textShadow = t >= GLOW ? '0 0 ' + (16 + 60 * decay(t, GLOW, 3)) + 'px rgba(242,193,78,' + (0.35 + 0.6 * decay(t, GLOW, 3)) + '), 0 4px 24px rgba(0,0,0,.5)' : '';
	$('p0').style.transform = 'scale(' + (1 + 0.14 * decay(t, GLOW, 9)) + ')';
	$('p1').style.color = t >= LAND ? '#f2c14e' : '';
	$('p1').style.opacity = t >= GLOW && t < LAND ? 0.55 : 1;
	$('p1').style.transform = 'scale(' + (1 + 0.1 * decay(t, LAND, 12)) + ',' + (1 - 0.16 * decay(t, LAND, 12)) + ')';
	const a0 = p(t, GLOW + 0.05, 0.28), a1 = p(t, LAND, 0.3);
	$('l0').style.opacity = clamp(a0 * 4); $('l0').style.transform = 'scale(' + (0.3 + 0.7 * outBack(a0)) + ')';
	$('l1').style.opacity = clamp(a1 * 4); $('l1').style.transform = 'scale(' + (0.2 + 0.8 * outBack(a1)) + ') rotate(' + (-6 * decay(t, LAND, 6)) + 'deg)';
	// Pictures: one spins in, one drops and squashes; then they fly together.
	const m = outCubic(p(t, MERGE, 0.2));
	const e0 = p(t, GLOW, 0.34);
	$('e0').style.opacity = clamp(e0 * 5) * (1 - m);
	$('e0').style.transform = 'translate(' + (MX * m) + 'px,' + (-40 * m) + 'px) rotate(' + (-120 * (1 - outCubic(e0))) + 'deg) scale(' + ((0.2 + 0.8 * outBack(e0)) * (1 + 0.07 * Math.sin(t * 9)) * (1 - 0.8 * m)) + ')';
	const e1 = p(t, PEAR, 0.75), sq = 0.32 * decay(t, LAND, 13);
	$('e1').style.opacity = clamp(e1 * 10) * (1 - m);
	$('e1').style.transform = 'translate(' + (-MX * m) + 'px,' + (-760 * (1 - bounce(e1)) - 40 * m) + 'px) rotate(' + (t >= LAND ? Math.sin((t - LAND) * 10) * 12 * Math.exp(-(t - LAND) * 2) : -18 * (1 - e1)) + 'deg) scale(' + ((1 + sq) * (1 - 0.8 * m)) + ',' + ((1 - sq) * (1 - 0.8 * m)) + ')';
	// …and become the thing itself.
	const r = p(t, BULB, 0.36);
	$('res').style.opacity = clamp(r * 6);
	$('res').style.transform = 'scale(' + (0.1 + 0.9 * outBack(r)) * (1 + 0.03 * Math.sin((t - BULB) * 6)) + ') rotate(' + (10 * decay(t, BULB, 5) * Math.sin((t - BULB) * 14)) + 'deg)';
	const ring = p(t, BULB, 0.55);
	$('ring').style.opacity = t >= BULB ? 1 - ring : 0;
	$('ring').style.transform = 'scale(' + (0.4 + 2.4 * outCubic(ring)) + ')';
	const n = p(t, BULB + 0.05, 0.28);
	$('en').style.opacity = n; $('en').style.transform = 'translateY(' + (40 * (1 - outBack(n))) + 'px)';
	// "Obviously." stamped on.
	const o = p(t, OBV, 0.16);
	$('obv').style.opacity = clamp(o * 3);
	$('obv').style.transform = 'rotate(-4deg) scale(' + (2.2 - 1.2 * outCubic(o) + 0.08 * decay(t, OBV + 0.16, 10)) + ')';
	// Send-to pill slides up and nods on the beat.
	const d = p(t, SEND, 0.4);
	$('send').style.opacity = clamp(d * 3);
	$('send').style.transform = 'translateY(' + (180 * (1 - outBack(d))) + 'px) scale(' + (1 + (t > SEND + 0.4 ? 0.03 * Math.exp(-7 * (t % 0.5)) : 0)) + ')';
};
</script></body></html>`;

const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const total = Math.round(T * FPS);
for (let f = 0; f < total; f++) {
	await page.evaluate((t) => window.render(t), f / FPS);
	await page.screenshot({ path: join(framesDir, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90, optimizeForSpeed: true });
}
await browser.close();
console.log('frames ok');

// ── 3. The tune ──────────────────────────────────────────────────────────────
// Four bars at 120 bpm, written here sample by sample (nothing licensed):
// bass and kick on the beat, hat between, a clap on the off beats, plucked
// chords in eighths (C · C · F · G · Am · F · G · C, a second each) and a top
// line whose notes fall on the picture's events. It holds its breath just
// before the slam and ends on a chord that rings out, so the loop restarts clean.
function tune(file) {
	const SR = 44100, N = Math.round(T * SR);
	const L = new Float32Array(N), R = new Float32Array(N);
	let seed = 20261128;
	const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
	const add = (start, dur, amp, pan, fn) => {
		const a = Math.round(start * SR), n = Math.round(dur * SR);
		const gl = amp * (pan > 0 ? 1 - 0.6 * pan : 1), gr = amp * (pan < 0 ? 1 + 0.6 * pan : 1);
		for (let i = 0; i < n && a + i < N; i++) { const v = fn(i / SR); L[a + i] += gl * v; R[a + i] += gr * v; }
	};
	const TAU = 2 * Math.PI;
	const pluck = (f, k = 7) => (t) => (Math.sin(TAU * f * t) + 0.45 * Math.sin(2 * TAU * f * t) + 0.2 * Math.sin(3 * TAU * f * t)) * Math.min(1, t / 0.004) * Math.exp(-t * k);
	const bass = (f) => (t) => (Math.sin(TAU * f * t) + 0.3 * Math.sin(2 * TAU * f * t)) * Math.min(1, t / 0.006) * Math.exp(-t * 5);
	const kick = (t) => Math.sin(TAU * (45 * t + (110 / 30) * (1 - Math.exp(-30 * t)))) * Math.exp(-t * 9);
	let prev = 0;
	const hat = (t) => { const x = rnd() * 2 - 1, y = x - prev; prev = x; return y * Math.exp(-t * 90); };
	const clap = (t) => { const x = rnd() * 2 - 1, y = x - 0.5 * prev; prev = x; return y * Math.exp(-t * 26); };
	const C = { root: 65.41, tones: [261.63, 329.63, 392.0] }, F = { root: 87.31, tones: [349.23, 440.0, 523.25] };
	const G = { root: 98.0, tones: [392.0, 493.88, 587.33] }, Am = { root: 110.0, tones: [440.0, 523.25, 659.25] };
	const chords = [C, C, F, G, Am, F, G, C];
	const held = (t) => t >= SLAM - 0.3 && t < SLAM; // the breath before the slam
	for (let s = 0; s < 8; s++) {
		const ch = chords[s], quiet = s + 0.5 <= SLAM ? 0.7 : 1;
		if (s === 7) {
			// The last bar: one chord, left to ring.
			add(7, 1, 0.24, 0, bass(ch.root));
			add(7, 1, 0.3, 0, kick);
			[...ch.tones, ch.tones[0] * 2].forEach((f, i) => add(7 + i * 0.015, 1, 0.17, i % 2 ? 0.5 : -0.5, pluck(f, 1.8)));
			break;
		}
		for (const b of [0, 0.5]) {
			const t = s + b;
			if (held(t)) continue;
			add(t, 0.5, 0.22 * quiet, 0, bass(ch.root));
			add(t, 0.4, 0.3 * quiet, 0, kick);
			add(t + 0.25, 0.08, 0.05, 0.3, hat);
		}
		if (s + 0.5 >= SLAM) add(s + 0.5, 0.2, 0.06, -0.2, clap);
		[0, 1, 2, 1].forEach((tone, k) => { const t = s + k * 0.25; if (!held(t)) add(t, 0.6, 0.1 * quiet, k % 2 ? 0.5 : -0.5, pluck(ch.tones[tone])); });
	}
	// The slam: the whole chord at once.
	[...C.tones, 523.25].forEach((f) => add(SLAM, 0.9, 0.12, 0, pluck(f, 5)));
	// The top line, one note per event.
	const top = [[2.0, 523.25], [2.5, 440.0], [3.0, 493.88], [3.5, 587.33], [4.0, 659.25], [4.5, 783.99], [5.0, 698.46], [5.5, 523.25], [6.0, 587.33], [6.5, 493.88], [7.0, 1046.5]];
	for (const [t, f] of top) add(t, t === 7 ? 1 : 0.8, t === 7 ? 0.16 : 0.11, 0.15, pluck(f, t === 7 ? 1.8 : 6));
	const wav = Buffer.alloc(44 + N * 4);
	wav.write('RIFF', 0); wav.writeUInt32LE(36 + N * 4, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
	wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(N * 4, 40);
	for (let i = 0; i < N; i++) {
		const fade = Math.min(1, (N - i) / (0.12 * SR));
		wav.writeInt16LE(Math.round(Math.tanh(L[i] * 1.2) * fade * 32000), 44 + i * 4);
		wav.writeInt16LE(Math.round(Math.tanh(R[i] * 1.2) * fade * 32000), 46 + i * 4);
	}
	writeFileSync(file, wav);
	return file;
}
const music = tune(join(out, 'tune.wav'));

// ── 4. Sound and video ───────────────────────────────────────────────────────
// A clip longer than its slot is sped up a little (never past 1.25×), then cut.
const ms = (s) => Math.round(s * 1000);
const slot = (v, room) => { const tempo = Math.min(1.25, Math.max(1, v.dur / room)); return `atempo=${tempo.toFixed(3)},atrim=0:${room},afade=t=out:st=${(room - 0.05).toFixed(2)}:d=0.05,`; };
const at = (i, s, extra = '') => `[${i}:a]aresample=44100,${extra}adelay=${ms(s)}:all=1[a${i}]`;
const fx = (expr, d) => ['-f', 'lavfi', '-i', `aevalsrc='${expr}':d=${d}:s=44100`];
const args = [
	'-framerate', String(FPS), '-i', join(framesDir, 'f%04d.jpg'),
	'-i', vSetup.path, '-i', vWord.path, '-i', vL0.path, '-i', vL1.path, '-i', vEn.path, '-i', vObv.path,
	'-i', music, // 7 the tune
	...fx('0.95*sin(2*PI*(70-55*t)*t)*exp(-7*t)', 0.6), // 8 thump on the slam
	...fx('0.2*(sin(2*PI*2093*t)+sin(2*PI*3136*t)+sin(2*PI*4186*t))*exp(-9*t)', 0.5), // 9 sparkle
	...fx('0.3*sin(2*PI*(900-500*t)*t)*exp(-3*t)', 0.27), // 10 the fall
	...fx('0.8*sin(2*PI*(150-80*t)*t)*exp(-16*t)', 0.3), // 11 the landing
	...fx('0.22*(sin(2*PI*1047*t)*exp(-7*t)+gt(t,0.07)*sin(2*PI*1319*t)*exp(-7*(t-0.07))+gt(t,0.14)*sin(2*PI*1568*t)*exp(-7*(t-0.14))+gt(t,0.21)*sin(2*PI*2093*t)*exp(-6*(t-0.21)))', 1.0), // 12 the idea: a rising chord
	...fx('0.5*sin(2*PI*(220-120*t)*t)*exp(-14*t)', 0.25), // 13 stamp
	...fx('0.3*sin(2*PI*(500+700*t)*t)*exp(-14*t)', 0.25), // 14 pill
	'-f', 'lavfi', '-t', '0.3', '-i', 'anoisesrc=color=pink:sample_rate=44100:amplitude=0.5', // 15 riser
	'-f', 'lavfi', '-t', '0.2', '-i', 'anoisesrc=color=white:sample_rate=44100:amplitude=0.4', // 16 whoosh
	'-filter_complex', [
		at(1, SETUP_AT, `volume=1.25,${slot(vSetup, SLAM - SETUP_AT)}`),
		at(2, SLAM + 0.06, `volume=1.25,${slot(vWord, GLOW + 0.03 - SLAM - 0.06)}`),
		at(3, GLOW + 0.03, `volume=1.25,${slot(vL0, 0.7)}`),
		at(4, LAND + 0.03, `volume=1.25,${slot(vL1, 0.75)}`),
		at(5, BULB + 0.06, `volume=1.25,${slot(vEn, 0.92)}`),
		at(6, OBV, `volume=1.25,${slot(vObv, 0.98)}`),
		at(7, 0, 'volume=0.6,'),
		at(8, SLAM, 'volume=0.8,'), at(9, GLOW, 'volume=0.7,'), at(10, PEAR, 'volume=0.7,'), at(11, LAND, 'volume=0.8,'), at(12, BULB, 'volume=0.6,'), at(13, OBV, 'volume=0.7,'), at(14, SEND, 'volume=0.7,'),
		at(15, SLAM - 0.3, 'highpass=f=900,afade=t=in:d=0.27,afade=t=out:st=0.27:d=0.03,volume=0.45,'),
		at(16, MERGE, 'bandpass=f=1800:w=1400,afade=t=in:d=0.15,afade=t=out:st=0.15:d=0.05,volume=0.6,'),
		`${Array.from({ length: 16 }, (_, i) => `[a${i + 1}]`).join('')}amix=inputs=16:normalize=0,apad=whole_dur=${T},alimiter=limit=0.9[a]`
	].join(';'),
	'-map', '0:v', '-map', '[a]', '-t', String(T),
	'-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
	'-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-ac', '2', '-y', join(out, 'reel.mp4')
];
execFileSync(ffmpeg, args, { stdio: ['ignore', 'ignore', 'inherit'] });
console.log(`→ ${join(out, 'reel.mp4')}`);
