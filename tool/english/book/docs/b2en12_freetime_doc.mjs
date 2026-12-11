// A community-center flyer for free-time classes (made-up center, classes, prices; phone 555-01xx).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	const SAGE = '#5f7d5a', PALE = '#e8efe0';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="360" fill="${SAGE}"/>`;
	b += t(W / 2, 250, 'FREE TIME CLASSES', 118, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
	b += t(W / 2, 340, 'Oak Street Community Center', 58, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#e8efe0' });
	b += t(W / 2, 406, 'Can you swim? Can you dance? Try a class!', 44, { anchor: 'middle', font: 'Georgia', fill: '#fff' });
	b += t(170, 540, 'CLASS', 38, { font: 'Arial', weight: 700, fill: SAGE, spacing: 4 });
	b += t(580, 540, 'DAY', 38, { font: 'Arial', weight: 700, fill: SAGE, spacing: 4 });
	b += t(900, 540, 'TIME', 38, { font: 'Arial', weight: 700, fill: SAGE, spacing: 4 });
	b += t(1400, 540, 'PRICE', 38, { anchor: 'end', font: 'Arial', weight: 700, fill: SAGE, spacing: 4 });
	const rows = [
		['Guitar', 'Monday', '6:00 p.m.', '$20'],
		['Swimming', 'Saturday', '9:00 a.m.', '$15'],
		['Dance', 'Wednesday', '7:30 p.m.', '$12'],
		['Chess', 'Thursday', '5:30 p.m.', 'FREE'],
		['Soccer', 'Sunday', '10:00 a.m.', '$5']
	];
	rows.forEach((r, i) => {
		const y = 580 + i * 190;
		b += `<rect x="130" y="${y}" width="${W - 260}" height="150" fill="${i % 2 ? '#fffdf6' : PALE}" stroke="#c9d6bd" stroke-width="3"/>`;
		b += t(170, y + 95, r[0], 62, { font: 'Georgia', weight: 700, fill: '#222' });
		b += t(580, y + 95, r[1], 54, { font: 'Georgia', fill: '#222' });
		b += t(900, y + 95, r[2], 54, { font: 'Georgia', fill: '#222' });
		b += t(1400, y + 95, r[3], 62, { anchor: 'end', font: 'Georgia', weight: 700, fill: r[3] === 'FREE' ? '#a2412a' : SAGE });
	});
	b += `<rect x="170" y="1620" width="${W - 340}" height="300" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3" transform="rotate(-1 800 1770)"/>`;
	b += t(230, 1730, 'Questions? Call the center!', 64, { font: HAND, fill: INK, rotate: -1 });
	b += t(230, 1830, 'Phone: 310-555-0123', 62, { font: HAND, fill: INK, rotate: -1 });
	b += t(W / 2, 2050, 'Oak Street Community Center · for everyone', 40, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#666' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
