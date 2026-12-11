import sharp from 'sharp';
const [dir, out, ...pages] = process.argv.slice(2);
const W = 520, H = 735;
const tiles = await Promise.all(pages.map(async (n, i) => ({ input: await sharp(`${dir}/p${String(n).padStart(3, '0')}.jpg`).resize(W, H).toBuffer(), left: (i % 3) * W, top: Math.floor(i / 3) * H })));
await sharp({ create: { width: 3 * W, height: Math.ceil(pages.length / 3) * H, channels: 3, background: '#fff' } }).composite(tiles).jpeg({ quality: 80 }).toFile(out);
