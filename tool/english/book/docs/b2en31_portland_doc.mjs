// A two-city fact card: Portland, Maine and Portland, Oregon (facts from the course reading).
export default (h) => {
	const W = 1600, H = 2300;
	const { t, HAND, INK } = h;
	const NAVY = '#17405e', TEAL = '#1f6f6a', RUST = '#a84a2a';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fbfaf4" stroke="${NAVY}" stroke-width="8"/>`;
	b += `<rect x="60" y="60" width="${W - 120}" height="250" fill="${NAVY}"/>`;
	b += t(W / 2, 190, 'TWO PORTLANDS', 112, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff', spacing: 8 });
	b += t(W / 2, 270, 'A fact card', 50, { anchor: 'middle', font: 'Georgia', fill: '#cfe0ea' });
	// column heads
	const x1 = 520, x2 = 1130, top = 380;
	b += `<rect x="${x1 - 270}" y="${top}" width="540" height="150" fill="${TEAL}"/>`;
	b += `<rect x="${x2 - 270}" y="${top}" width="540" height="150" fill="${RUST}"/>`;
	b += t(x1, top + 70, 'Portland', 62, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff' });
	b += t(x1, top + 125, 'MAINE', 50, { anchor: 'middle', font: 'Georgia', fill: '#e2f1ef', spacing: 6 });
	b += t(x2, top + 70, 'Portland', 62, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff' });
	b += t(x2, top + 125, 'OREGON', 50, { anchor: 'middle', font: 'Georgia', fill: '#f7e0d6', spacing: 6 });
	const rows = [
		['People', 'about 68,000', 'about 650,000'],
		['History', 'settled in the 1630s', 'named in 1845'],
		['Located on', 'the Atlantic Ocean', 'a river'],
		['Winters', 'cold, with snow', 'rainy and mild'],
		['Famous for', 'lighthouses nearby, lobster', 'Mount Hood in the distance']
	];
	let y = 640;
	for (const [label, a, c] of rows) {
		b += t(100, y - 70, label.toUpperCase(), 32, { font: 'Arial', weight: 700, fill: '#666', spacing: 3 });
		b += t(x1, y + 10, a, 52, { anchor: 'middle', font: 'Georgia', fill: '#222' });
		b += t(x2, y + 10, c, 52, { anchor: 'middle', font: 'Georgia', fill: '#222' });
		b += `<line x1="100" y1="${y + 70}" x2="${W - 100}" y2="${y + 70}" stroke="#c9d3d8" stroke-width="3"/>`;
		y += 240;
	}
	// footer note, hand-written
	b += `<rect x="150" y="1930" width="${W - 300}" height="240" fill="#fff6d6" stroke="#c9b25a" stroke-width="4" transform="rotate(-0.6 800 2050)"/>`;
	b += t(W / 2, 2030, 'In 1845, a coin toss gave Portland', 58, { anchor: 'middle', font: HAND, fill: INK, rotate: -0.6 });
	b += t(W / 2, 2105, 'its name in Oregon.', 58, { anchor: 'middle', font: HAND, fill: INK, rotate: -0.6 });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d7e0e6') };
};
