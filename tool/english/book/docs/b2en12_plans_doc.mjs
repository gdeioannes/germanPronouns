// A road-trip plan with a packing list, written on a clipboard sheet (made-up plan and times).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	const BLUE = '#2f5d8a';
	let b = '';
	b += `<rect x="80" y="60" width="${W - 160}" height="${H - 120}" rx="30" fill="#8a6a47"/>`;
	b += `<rect x="130" y="130" width="${W - 260}" height="${H - 230}" fill="#fffdf6"/>`;
	b += `<rect x="${W / 2 - 170}" y="80" width="340" height="110" rx="26" fill="#6b6b70"/>`;
	b += `<rect x="${W / 2 - 110}" y="105" width="220" height="30" rx="14" fill="#2b2b2e"/>`;
	b += t(W / 2, 330, 'ROAD TRIP', 120, { anchor: 'middle', font: 'Arial', weight: 700, fill: BLUE, spacing: 8 });
	b += t(W / 2, 410, 'Tucumcari  to  the Grand Canyon', 54, { anchor: 'middle', font: HAND, fill: INK });
	b += `<line x1="200" y1="450" x2="${W - 200}" y2="450" stroke="${BLUE}" stroke-width="5"/>`;
	const plan = [
		['Sat.', '6:00 a.m.', 'Leave Tucumcari'],
		['', '8:00 a.m.', 'Breakfast in Santa Rosa'],
		['', '11:30 a.m.', 'Buy gas in Albuquerque'],
		['', '2:00 p.m.', 'Lunch in Gallup'],
		['', '8:00 p.m.', 'Motel in Flagstaff'],
		['Sun.', '', 'Grand Canyon!']
	];
	let y = 540;
	plan.forEach(([d, tm, what]) => {
		b += t(200, y, d, 46, { font: 'Arial', weight: 700, fill: BLUE });
		b += t(350, y, tm, 50, { font: HAND, fill: INK });
		b += t(680, y, what, 54, { font: HAND, fill: INK });
		y += 86;
	});
	y += 10;
	b += `<line x1="200" y1="${y}" x2="${W - 200}" y2="${y}" stroke="#d8d2c0" stroke-width="4"/>`;
	y += 80;
	b += t(200, y, 'WHO?', 46, { font: 'Arial', weight: 700, fill: BLUE, spacing: 4 });
	y += 80;
	for (const [k, v] of [['Driver:', 'Ben'], ['Map:', 'Ana'], ['Snacks:', 'Tom']]) {
		b += t(250, y, k, 54, { font: HAND, fill: INK });
		b += t(620, y, v, 54, { font: HAND, fill: INK });
		y += 76;
	}
	y += 10;
	b += `<line x1="200" y1="${y}" x2="${W - 200}" y2="${y}" stroke="#d8d2c0" stroke-width="4"/>`;
	y += 80;
	b += t(200, y, 'PACKING LIST', 46, { font: 'Arial', weight: 700, fill: BLUE, spacing: 4 });
	y += 30;
	const items = ['water', 'snacks', 'map', 'sunscreen', 'hat', 'sunglasses', 'flashlight', 'first-aid kit'];
	items.forEach((it, i) => {
		const col = i % 2, row = Math.floor(i / 2);
		const x = col === 0 ? 250 : 880, yy = y + 80 + row * 85;
		b += `<rect x="${x - 70}" y="${yy - 48}" width="50" height="50" fill="none" stroke="${INK}" stroke-width="5"/>`;
		b += `<path d="M ${x - 62} ${yy - 22} l 16 20 l 36 -50" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
		b += t(x, yy, it, 54, { font: HAND, fill: INK });
	});
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9d2c3') };
};
