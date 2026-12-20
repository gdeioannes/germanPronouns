// A made-up ranger's wildlife count sheet (ranger, date and numbers invented; the animals are ones that live in the valley).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#26303a';
	const F = 'Arial';
	let b = '';
	b += `<rect x="90" y="90" width="${W - 180}" height="150" fill="#2c5282"/>`;
	b += t(W / 2, 170, 'WILDLIFE COUNT SHEET', 64, { anchor: 'middle', font: F, weight: 700, fill: '#ffffff', spacing: 3 });
	b += t(W / 2, 218, 'Lamar Valley · Ranger Station', 34, { anchor: 'middle', font: F, fill: '#dbe7f5' });
	b += t(120, 330, 'Date: July 12', 38, { font: F, weight: 700, fill: INK });
	b += t(520, 330, 'Weather: clear, 62 °F', 38, { font: F, fill: INK });
	b += t(1060, 330, 'Time: 6:00 – 9:00 a.m.', 38, { font: F, fill: INK });
	b += t(120, 392, 'Counted by: Ranger A. Moreno', 38, { font: F, fill: INK });
	const X = [120, 640, 900, W - 120];
	const top = 470, rowH = 118;
	b += `<rect x="120" y="${top}" width="${W - 240}" height="${rowH - 20}" fill="#e6edf5" stroke="${INK}" stroke-width="2"/>`;
	b += t(140, top + 62, 'Animal', 38, { font: F, weight: 700, fill: INK });
	b += t(660, top + 62, 'Number', 38, { font: F, weight: 700, fill: INK });
	b += t(920, top + 62, 'Notes', 38, { font: F, weight: 700, fill: INK });
	const rows = [
		['Bison', '212', 'many calves'],
		['Elk', '37', 'near the river'],
		['Pronghorn', '9', 'on the hill'],
		['Coyote', '2', 'one near a den'],
		['Bald eagle', '3', 'over the water'],
		['Beaver', '1', 'new dam on the creek'],
		['Gray wolf', '0', 'fresh tracks, not seen']
	];
	let y = top + rowH;
	for (const [a, n, note] of rows) {
		b += `<rect x="120" y="${y}" width="${W - 240}" height="${rowH - 20}" fill="none" stroke="${INK}" stroke-width="2"/>`;
		b += t(140, y + 62, a, 40, { font: F, fill: INK });
		b += t(660, y + 62, n, 40, { font: F, weight: 700, fill: INK });
		b += t(920, y + 62, note, 38, { font: F, fill: INK });
		y += rowH;
	}
	b += t(120, y + 80, 'Remarks', 40, { font: F, weight: 700, fill: INK });
	b += para('Quiet morning. Most of the bison are in the meadow. The beavers have repaired the dam. Please keep to the trail and keep your distance from the animals.', { x: 120, y: y + 145, n: 70, size: 36, lh: 52, font: F, fill: INK }).svg;
	b += `<line x1="120" y1="2060" x2="620" y2="2060" stroke="${INK}" stroke-width="2"/>`;
	b += t(120, 2110, 'Ranger signature', 32, { font: F, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#f4f2ea') };
};
