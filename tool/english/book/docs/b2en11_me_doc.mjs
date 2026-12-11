// A postcard (made up): message on the left, address and stamp on the right.
export default (h) => {
	const W = 1500, H = 1000;
	const { t } = h;
	const INK = '#1f3b73', RED = '#b3262b', LINE = '#8d93a3';
	const HAND = { font: 'Ink Free', fill: INK };
	let b = '';
	b += `<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="#b9ad8c" stroke-width="3"/>`;
	b += `<rect x="747" y="80" width="6" height="${H - 160}" fill="${LINE}"/>`;
	// message
	b += t(90, 160, 'Hi Mom!', 62, { ...HAND, weight: 700 });
	const msg = [
		'This is me at Pike Place Market',
		'in Seattle. The market is big,',
		'and there are apples, cherries',
		'and grapes.',
		'I live in a small house with two',
		'friends, Tom and Ben. Tom is a',
		'cook. Ben is a bus driver.',
		'I am a student. I speak English',
		'every day. I don\'t have a car,',
		'but I have two good friends.',
		'Do you like my postcard?'
	];
	let y = 245;
	for (const l of msg) { b += t(90, y, l, 42, HAND); y += 52; }
	b += t(90, y + 30, 'Love,', 50, { ...HAND, weight: 700 });
	b += t(90, y + 90, 'Ana', 58, { ...HAND, weight: 700 });
	// stamp
	b += `<rect x="1190" y="90" width="230" height="270" fill="#f3e4c2" stroke="${RED}" stroke-width="6" stroke-dasharray="14 8"/>`;
	b += `<rect x="1215" y="115" width="180" height="170" fill="#9fc3e6"/>`;
	b += `<circle cx="1305" cy="200" r="45" fill="#f4d35e"/>`;
	b += `<path d="M1215 285 L1270 215 L1315 260 L1350 225 L1395 285 Z" fill="#3f7d5a"/>`;
	b += t(1305, 330, 'USA · 1 DOLLAR', 24, { font: 'Arial', weight: 700, fill: RED, anchor: 'middle' });
	b += `<circle cx="1090" cy="190" r="70" fill="none" stroke="${RED}" stroke-width="4" opacity="0.7"/>`;
	b += t(1090, 185, 'SEATTLE', 26, { font: 'Arial', weight: 700, fill: RED, anchor: 'middle' });
	b += t(1090, 218, 'WA', 26, { font: 'Arial', weight: 700, fill: RED, anchor: 'middle' });
	// address lines
	const addr = ['Mrs. Marta Morales', 'Calle 80, number 15-20', 'Bogotá', 'Colombia'];
	let ay = 520;
	for (const l of addr) {
		b += `<line x1="800" y1="${ay + 14}" x2="1420" y2="${ay + 14}" stroke="${LINE}" stroke-width="3"/>`;
		b += t(810, ay, l, 46, HAND);
		ay += 100;
	}
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ef') };
};
