// The four compass pictures of the books (bk_norden, bk_osten, bk_sueden, bk_westen), drawn here
// because the image model would not keep the letter: one design, the named direction is the long
// terracotta arm with its letter.  node tool/draw-compass.mjs static/img <contact-sheet.png>
import sharp from 'sharp';
const [outDir, sheet] = process.argv.slice(2);
const meta = await sharp(outDir + '/bk_wand.webp').metadata();
const S = meta.width;
const NAVY = '#1f3352', TERRA = '#c4603c', CREAM = '#fbf5e4', PALE = '#efe6cd';
const dirs = { bk_norden: ['N', 0], bk_osten: ['O', 90], bk_sueden: ['S', 180], bk_westen: ['W', 270] };
const arm = (deg, len, fill, w = 62) => `<polygon transform="rotate(${deg} 500 500)" points="500,${500 - len} ${500 + w},500 ${500 - w},500" fill="${fill}" stroke="${NAVY}" stroke-width="12" stroke-linejoin="round"/>`;
for (const [id, [letter, deg]] of Object.entries(dirs)) {
	const rad = (deg * Math.PI) / 180;
	const lx = 500 + Math.sin(rad) * 395, ly = 500 - Math.cos(rad) * 395;
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="${S}" height="${S}">
	<rect width="1000" height="1000" fill="${CREAM}"/>
	<circle cx="500" cy="500" r="235" fill="none" stroke="${NAVY}" stroke-width="12"/>
	${[0, 90, 180, 270].filter((d) => d !== deg).map((d) => arm(d, 190, PALE)).join('')}
	${arm(deg, 290, TERRA, 70)}
	<circle cx="500" cy="500" r="26" fill="${NAVY}"/>
	<text x="${lx}" y="${ly}" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="190" fill="${NAVY}" text-anchor="middle" dominant-baseline="central">${letter}</text>
</svg>`;
	await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(outDir + '/' + id + '.webp');
}
const comps = []; let x = 4;
for (const T of [256, 64]) for (const id of Object.keys(dirs)) { comps.push({ input: await sharp(outDir + '/' + id + '.webp').resize(T, T).png().toBuffer(), left: x, top: 4 }); x += T + 8; }
await sharp({ create: { width: x, height: 264, channels: 3, background: '#ffffff' } }).composite(comps).png().toFile(sheet);
console.log('drawn at', S);
