// Draws the share images (1200×630) into static/og/: the default card the
// front door shares as, one per CEFR sub-level, one per exercise kind and one
// each for the noun and verb pages — so a link shared to a quiz previews as
// "A1.1 · First contact" rather than as the generic site card. Run `npm run og`
// after the nav or syllabus changes; the PNGs are committed, so the build does
// not depend on this.
//
// Same identity as the site: ink-navy and terracotta on warm paper, serif
// display, sans body. Rendered by resvg with the system's fonts.

import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { markShapes } from './logo.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));

const catalog = read('../assets/content/catalog.json');
const courseId = catalog.defaultCourseId;
const course = read(`../assets/content/courses/${courseId}.json`);
const syllabus = read(`../assets/content/syllabus/${courseId}.json`);

const NAVY = '#1f3a5f';
const TERRACOTTA = '#c9683b';
const PAPER = '#fbf8f3';
const INK = '#2a2a28';
const MUTED = '#6e6458';

const esc = (s) =>
	String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** The card: a kicker, a big title, a line under it, and the site name. */
function card({ kicker, title, sub, accent = TERRACOTTA, foot = 'languagequiz.org · free German course, A1 to C2' }) {
	const size = title.length > 26 ? 64 : title.length > 18 ? 80 : 96;
	return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="18" height="630" fill="${accent}"/>
  <circle cx="1060" cy="120" r="220" fill="${accent}" opacity="0.10"/>
  <circle cx="1120" cy="560" r="120" fill="${NAVY}" opacity="0.08"/>
  <text x="90" y="150" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="3" fill="${accent}">${esc(kicker.toUpperCase())}</text>
  <text x="90" y="${150 + size + 30}" font-family="Georgia, 'Source Serif 4', serif" font-size="${size}" font-weight="700" fill="${NAVY}">${esc(title)}</text>
  <text x="90" y="${150 + size + 100}" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="36" fill="${INK}">${esc(sub)}</text>
  <text x="90" y="560" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="${NAVY}">Language Quiz</text>
  <text x="330" y="560" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="30" fill="${MUTED}">${esc(foot)}</text>
</svg>`;
}

/**
 * The card the bare domain shares as — the one that goes in a chat window when
 * somebody passes the site on. It leads with the mark rather than a kicker,
 * because here the brand is the subject.
 */
function defaultCard({ title = 'Learn German, free.', sub = 'A1 to C2 · grammar, reading, listening and speaking, with audio', more = 'No sign-up. No ads. Start on the first exercise.', site = 'languagequiz.org' } = {}) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="18" height="630" fill="${TERRACOTTA}"/>
  <circle cx="1060" cy="120" r="220" fill="${TERRACOTTA}" opacity="0.10"/>
  <circle cx="1120" cy="560" r="120" fill="${NAVY}" opacity="0.08"/>
  <g transform="translate(90 96) scale(1.75)">${markShapes({ ring: NAVY, tail: TERRACOTTA })}</g>
  <text x="90" y="330" font-family="Georgia, 'Source Serif 4', serif" font-size="92" font-weight="700" fill="${NAVY}">${esc(title)}</text>
  <text x="90" y="400" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" fill="${INK}">${esc(sub)}</text>
  <text x="90" y="470" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" fill="${MUTED}">${esc(more)}</text>
  <text x="90" y="560" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="${NAVY}">Language Quiz</text>
  <text x="330" y="560" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="30" fill="${MUTED}">${esc(site)}</text>
</svg>`;
}

const images = [{ name: 'default', svg: defaultCard() }];

for (const group of course.nav.groups) {
	if (group.type !== 'questChain' || !group.level) continue;
	const module = syllabus.modules.find((m) => m.level === group.level);
	const count = course.quizzes.filter((q) => q.level === group.level).length;
	images.push({
		name: `level-${group.level.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
		svg: card({
			kicker: `German ${group.level}`,
			title: module?.title ?? group.title.replace(/^[ABC][12](\.\d)?\s*·\s*/, ''),
			sub: `${count} free exercises with audio · ${module?.subtitle ?? 'grammar, reading, listening, speaking'}`
		})
	});
}

images.push({
	name: 'words-nouns',
	svg: card({ kicker: 'Word library', title: 'der, die or das?', sub: 'Every German noun with its article, plural and cases' })
});
images.push({
	name: 'words-dictionary',
	svg: card({ kicker: 'Word library', title: 'doch, sich, mal', sub: 'The small German words no vocabulary list teaches' })
});
images.push({
	name: 'words-verbs',
	svg: card({ kicker: 'Word library', title: 'German verbs', sub: 'Full conjugation tables, every form with audio', accent: NAVY })
});

// One card per book cover (static/img/book-<level>-front[-<lang>].webp →
// static/og/book-<level>[-<lang>].png): the cover is tall, a share card is
// wide, so the cover stands on the card instead of being cropped by the
// preview. PNG, because many preview fetchers (chat apps, AI answers) skip WebP.
// The text is German and the level only, so it fits every language edition.
const bookSubs = Object.fromEntries(
	[...readFileSync(`${root}src/lib/content/books.ts`, 'utf8').matchAll(/cover: '([a-z0-9-]+)', sub: '([^']+)'/g)].map((m) => [m[1], m[2]])
);
for (const file of readdirSync(`${root}static/img`)) {
	// German books, and the English course's ("book-en-a1-1-front.webp", read in Spanish only).
	const m = file.match(/^book-((?:en-)?[a-c][12]-[12])-front(?:-([a-z]{2}))?\.webp$/);
	if (!m) continue;
	const [, stem, lang] = m;
	const english = stem.startsWith('en-');
	const level = stem.replace(/^en-/, '').toUpperCase().replace('-', '.');
	const coverPng = await sharp(`${root}static/img/${file}`).resize({ height: 540 }).png().toBuffer();
	const { width: w } = await sharp(coverPng).metadata();
	const sub = bookSubs[stem] ?? '';
	images.push({
		name: `book-${stem}${lang ? `-${lang}` : ''}`,
		svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="18" height="630" fill="${TERRACOTTA}"/>
  <circle cx="1000" cy="120" r="240" fill="${TERRACOTTA}" opacity="0.10"/>
  <rect x="${1110 - w + 8}" y="53" width="${w}" height="540" fill="${INK}" opacity="0.18"/>
  <image x="${1110 - w}" y="45" width="${w}" height="540" xlink:href="data:image/png;base64,${coverPng.toString('base64')}"/>
  <text x="90" y="150" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="3" fill="${TERRACOTTA}">PDF · A4 · ${esc(level)}</text>
  <text x="90" y="270" font-family="Georgia, 'Source Serif 4', serif" font-size="96" font-weight="700" fill="${NAVY}">${english ? 'English' : 'Deutsch'} ${esc(level)}</text>
  <text x="90" y="350" font-family="Georgia, 'Source Serif 4', serif" font-size="44" font-style="italic" fill="${INK}">${esc(sub)}</text>
  <text x="90" y="560" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="${NAVY}">Language Quiz</text>
  <text x="90" y="600" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="28" fill="${MUTED}">${english ? `languagequiz.org · ${lang === 'pt' ? 'livro de inglês grátis' : 'libro de inglés gratis'}` : 'languagequiz.org'}</text>
</svg>`
	});
}

// The English course (for Spanish speakers, so its cards are in Spanish):
// the course's own default card, one per level, and the shelf of its books.
{
	const english = read('../assets/content/courses/en_cert_a1.json');
	const modules = read('../assets/content/syllabus/en_cert_a1.json').modules;
	images.push({
		name: 'default-en',
		svg: defaultCard({
			title: 'Aprende inglés gratis.',
			sub: 'A1 a B2 · gramática, lectura, escucha y conversación, con audio',
			more: 'Explicado en español. Sin registro y sin anuncios.',
			site: 'languagequiz.org/es/ingles'
		})
	});
	for (const group of english.nav.groups) {
		if (group.type !== 'questChain' || !group.level) continue;
		const module = modules.find((m) => m.level === group.level);
		const count = english.quizzes.filter((q) => q.level === group.level).length;
		images.push({
			name: `level-en-${group.level.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
			svg: card({
				kicker: `Inglés ${group.level}`,
				title: module?.title ?? group.title.replace(/^[ABC][12](\.\d)?\s*·\s*/, ''),
				sub: `${count} ejercicios gratis con audio · ${module?.subtitle ?? 'explicados en español'}`,
				foot: 'languagequiz.org · curso de inglés gratis, A1–B2'
			})
		});
	}
	const stems = readdirSync(`${root}static/img`).map((f) => f.match(/^book-(en-[a-c][12]-[12])-front\.webp$/)?.[1]).filter(Boolean).sort();
	if (stems.length) {
		const H = stems.length > 6 ? 200 : 262; // eight books: four to a row, smaller, clear of the text
		const covers = [];
		for (const stem of stems) {
			const png = await sharp(`${root}static/img/book-${stem}-front.webp`).resize({ height: H }).png().toBuffer();
			covers.push({ b64: png.toString('base64'), w: (await sharp(png).metadata()).width });
		}
		// Two rows of two, side by side: four covers overlapped hid each other's level.
		// Six books: three to a row.
		const COLS = Math.ceil(covers.length / 2), GAP = COLS > 2 ? 22 : 34, ROWS = stems.length > 6 ? [95, 335] : [42, 318];
		const LEFT = Math.round(1165 - COLS * covers[0].w - (COLS - 1) * GAP - (COLS > 2 ? 20 : 60));
		const at = (i) => ({ x: LEFT + (i % COLS) * (covers[0].w + GAP), y: ROWS[Math.floor(i / COLS)] });
		const sans = `font-family="Segoe UI, Inter, Arial, sans-serif"`;
		images.push({
			name: 'books-en',
			svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="18" height="630" fill="${TERRACOTTA}"/>
  <circle cx="880" cy="310" r="300" fill="${TERRACOTTA}" opacity="0.08"/>
  ${covers.map((c, i) => `<rect x="${at(i).x + 6}" y="${at(i).y + 8}" width="${c.w}" height="${H}" fill="${INK}" opacity="0.18"/><image x="${at(i).x}" y="${at(i).y}" width="${c.w}" height="${H}" xlink:href="data:image/png;base64,${c.b64}"/>`).join('\n  ')}
  <text x="90" y="130" ${sans} font-size="24" font-weight="700" letter-spacing="2" fill="${TERRACOTTA}">PDF · A1 A B2 · A4</text>
  <text x="90" y="205" font-family="Georgia, 'Source Serif 4', serif" font-size="60" font-weight="700" fill="${NAVY}">${stems.length} libros de</text>
  <text x="90" y="273" font-family="Georgia, 'Source Serif 4', serif" font-size="60" font-weight="700" fill="${NAVY}">inglés gratis</text>
  <text x="90" y="371" ${sans} font-size="28" fill="${INK}">Explicados en español.</text>
  <text x="90" y="411" ${sans} font-size="28" fill="${INK}">Sin registro y sin pagar nada.</text>
  <text x="90" y="560" ${sans} font-size="28" font-weight="700" fill="${NAVY}">Language Quiz</text>
  <text x="90" y="598" ${sans} font-size="26" fill="${MUTED}">languagequiz.org/es/ingles/libros</text>
</svg>`
		});
	}
}

// The books page's card (static/og/books[-<lang>].png): the page people share
// most, so its preview is the shelf itself, all twelve covers, with the offer
// in the sharer's language. A1–A2 show that language's edition where it has one.
const SHELF_TEXT = {
	en: { kicker: 'PDF · A1 to C2 · with audio', title: ['12 free', 'German books'], sub: ['One for every level.', 'No sign-up, nothing to pay.'] },
	fr: { kicker: 'PDF · A1 à C2 · avec audio', title: ["12 livres d'allemand", 'gratuits'], sub: ['Un pour chaque niveau.', 'Sans inscription, sans rien payer.'] },
	es: { kicker: 'PDF · A1 a C2 · con audio', title: ['12 libros de', 'alemán gratis'], sub: ['Uno para cada nivel.', 'Sin registro y sin pagar nada.'] },
	tr: { kicker: "PDF · A1'den C2'ye · sesli", title: ['12 ücretsiz', 'Almanca kitap'], sub: ['Her seviye için bir kitap.', 'Kayıt yok, ücret yok.'] },
	uk: { kicker: 'PDF · від A1 до C2 · з аудіо', title: ['12 безкоштовних', 'книжок з німецької'], sub: ['Одна на кожен рівень.', 'Без реєстрації, без оплати.'] },
	ar: { kicker: 'PDF · من A1 إلى C2 · مع الصوت', title: ['12 كتابًا مجانيًا', 'لتعلم الألمانية'], sub: ['كتاب لكل مستوى', 'بلا تسجيل وبلا أي مقابل'] }
};
const SHELF = ['a1-1', 'a1-2', 'a2-1', 'a2-2', 'b1-1', 'b1-2', 'b2-1', 'b2-2', 'c1-1', 'c1-2', 'c2-1', 'c2-2'];
const coverCache = new Map();
async function shelfCover(stem, lang, h) {
	const own = `${root}static/img/book-${stem}-front-${lang}.webp`;
	const file = lang !== 'en' && readdirSync(`${root}static/img`).includes(`book-${stem}-front-${lang}.webp`) ? own : `${root}static/img/book-${stem}-front.webp`;
	if (!coverCache.has(file)) {
		const png = await sharp(file).resize({ height: h }).png().toBuffer();
		const { width } = await sharp(png).metadata();
		coverCache.set(file, { b64: png.toString('base64'), w: width });
	}
	return coverCache.get(file);
}
for (const [lang, tx] of Object.entries(SHELF_TEXT)) {
	const H = 262;
	const rtl = lang === 'ar';
	// Two rows of six, overlapping like books laid out on a table, the second row
	// set half a step in. Each cover after the first sits on the one before it.
	const LEFT = 600, RIGHT = 1165, ROWS = [42, 318];
	let covers = '';
	for (let r = 0; r < 2; r++) {
		// One soft shadow under the whole row, not one per cover (they showed as stripes).
		covers += `<rect x="${LEFT + (r ? 48 : 0) + 6}" y="${ROWS[r] + 8}" width="${RIGHT - LEFT - 48}" height="${H}" fill="${INK}" opacity="0.18"/>`;
		for (let i = 0; i < 6; i++) {
			const c = await shelfCover(SHELF[r * 6 + i], lang, H);
			const step = (RIGHT - LEFT - c.w - 48) / 5;
			const x = Math.round(LEFT + (r ? 48 : 0) + i * step);
			const y = ROWS[r];
			covers += `<image x="${x}" y="${y}" width="${c.w}" height="${H}" xlink:href="data:image/png;base64,${c.b64}"/>`;
		}
	}
	const tSize = Math.min(60, Math.floor(470 / (Math.max(...tx.title.map((l) => l.length)) * 0.56)));
	const X = rtl ? 550 : 90;
	const anchor = rtl ? ` text-anchor="end" direction="rtl"` : '';
	const sans = `font-family="Segoe UI, Inter, Arial, sans-serif"`;
	const serif = rtl ? sans : `font-family="Georgia, 'Source Serif 4', serif"`;
	images.push({
		name: lang === 'en' ? 'books' : `books-${lang}`,
		svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="18" height="630" fill="${TERRACOTTA}"/>
  <circle cx="860" cy="300" r="300" fill="${TERRACOTTA}" opacity="0.08"/>
  ${covers}
  <text x="${X}" y="130" ${sans} font-size="24" font-weight="700" letter-spacing="${rtl ? 0 : 2}" fill="${TERRACOTTA}"${anchor}>${esc(rtl ? tx.kicker : tx.kicker.toUpperCase())}</text>
  ${tx.title.map((l, i) => `<text x="${X}" y="${205 + i * (tSize + 8)}" ${serif} font-size="${tSize}" font-weight="700" fill="${NAVY}"${anchor}>${esc(l)}</text>`).join('\n  ')}
  ${tx.sub.map((l, i) => `<text x="${X}" y="${205 + 2 * (tSize + 8) + 30 + i * 40}" ${sans} font-size="28" fill="${INK}"${anchor}>${esc(l)}</text>`).join('\n  ')}
  <text x="${X}" y="560" ${sans} font-size="28" font-weight="700" fill="${NAVY}"${anchor}>Language Quiz</text>
  <text x="${X}" y="598" ${sans} font-size="26" fill="${MUTED}"${anchor}>languagequiz.org/books</text>
</svg>`
	});
}

// `npm run og -- books`: only the cards whose name starts with that.
const only = process.argv[2];
if (only) images.splice(0, images.length, ...images.filter((i) => i.name.startsWith(only)));

mkdirSync(`${root}static/og`, { recursive: true });
for (const { name, svg } of images) {
	const png = new Resvg(svg, {
		fitTo: { mode: 'width', value: 1200 },
		font: { loadSystemFonts: true, defaultFontFamily: 'Segoe UI' }
	})
		.render()
		.asPng();
	// The shelf cards are photos: a palette PNG keeps them under WhatsApp's ~300 KB preview limit.
	const out = name.startsWith('books') ? await sharp(png).png({ palette: true, quality: 85, effort: 10 }).toBuffer() : png;
	writeFileSync(`${root}static/og/${name}.png`, out);
	console.log(`static/og/${name}.png (${(out.length / 1024).toFixed(0)} KB)`);
}
