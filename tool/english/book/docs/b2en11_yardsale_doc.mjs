// A yard-sale flyer (made up): portrait sheet, marker pen on yellow paper.
export default (h) => {
	const W = 1000, H = 1400;
	const { t, HAND } = h;
	let b = '';
	// border
	b += `<rect x="28" y="28" width="${W - 56}" height="${H - 56}" fill="none" stroke="#c8362b" stroke-width="10" stroke-dasharray="26 14" rx="14"/>`;
	// headline
	b += t(W / 2, 205, 'YARD', 190, { font: 'Georgia', weight: 900, fill: '#c8362b', anchor: 'middle', spacing: 10 });
	b += t(W / 2, 375, 'SALE', 190, { font: 'Georgia', weight: 900, fill: '#1d3f8f', anchor: 'middle', spacing: 10 });
	b += `<rect x="150" y="405" width="700" height="8" fill="#1d3f8f"/>`;
	b += t(W / 2, 485, 'SATURDAY', 80, { font: 'Georgia', weight: 700, fill: '#222', anchor: 'middle', spacing: 8 });
	b += t(W / 2, 560, '12 Maple Street', 66, { font: HAND, fill: '#1d3f8f', anchor: 'middle' });
	b += t(W / 2, 620, 'Everything is cheap!', 52, { font: HAND, fill: '#c8362b', anchor: 'middle', rotate: -2 });
	// price list
	const rows = [
		['Lamp', '$5'],
		['Books', '$2 each'],
		['Plates', '$1 each'],
		['Chairs', '$8'],
		['Coat', '$10'],
		['Camera', '$12'],
		['Bike', '$20'],
		['Boxes', 'FREE']
	];
	let y = 730;
	b += `<rect x="140" y="660" width="720" height="${rows.length * 70 + 40}" fill="#fffdf0" stroke="#222" stroke-width="4" rx="10"/>`;
	for (const [item, price] of rows) {
		b += t(180, y, item, 50, { font: HAND, fill: '#222' });
		b += `<line x1="${180 + item.length * 28 + 30}" y1="${y - 6}" x2="${W - 330}" y2="${y - 6}" stroke="#999" stroke-width="3" stroke-dasharray="3 9"/>`;
		b += t(820, y, price, 50, { font: HAND, weight: 700, fill: price === 'FREE' ? '#c8362b' : '#1d3f8f', anchor: 'end' });
		y += 70;
	}
	// phone
	b += t(W / 2, 1300, 'Call Mrs. Park: 555-0138', 50, { font: 'Georgia', weight: 700, fill: '#222', anchor: 'middle' });
	b += t(W / 2, 1350, 'Old things. Good prices.', 36, { font: 'Georgia', style: 'italic', fill: '#555', anchor: 'middle' });
	// stars
	for (const [sx, sy] of [[90, 120], [910, 120], [90, 700], [910, 700]]) {
		b += `<polygon points="0,-26 8,-8 28,-8 12,4 18,24 0,12 -18,24 -12,4 -28,-8 -8,-8" transform="translate(${sx} ${sy})" fill="#f2b705" stroke="#c8362b" stroke-width="3"/>`;
	}
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fdf1b8') };
};
