// A family tree with dates, drawn by hand by Emma (invented family).
export default (h) => {
	const W = 1600, H = 2300;
	const { t, HAND, INK } = h;
	const GREEN = '#3b6b4a';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fbf7ea" stroke="#8a7b4b" stroke-width="8"/>`;
	b += t(W / 2, 230, 'The Miller Family', 120, { anchor: 'middle', font: HAND, weight: 700, fill: GREEN });
	b += t(W / 2, 320, "Emma's family tree for school", 56, { anchor: 'middle', font: HAND, fill: INK });
	const card = (cx, cy, name, year, w = 400) => {
		let s = `<rect x="${cx - w / 2}" y="${cy - 80}" width="${w}" height="160" rx="22" fill="#fffef6" stroke="${GREEN}" stroke-width="6"/>`;
		s += t(cx, cy - 6, name, 44, { anchor: 'middle', font: HAND, fill: INK });
		s += t(cx, cy + 52, year, 38, { anchor: 'middle', font: HAND, fill: '#555' });
		return s;
	};
	const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${GREEN}" stroke-width="7" stroke-linecap="round"/>`;
	// grandparents
	const gy = 600, my = 1180, ky = 1780;
	const rx = 420, fx = 1180;
	b += card(rx, gy, 'Rose Miller', 'born 1950');
	b += card(fx, gy, 'Frank Miller', 'born 1948');
	b += line(rx + 200, gy, fx - 200, gy);
	b += t(W / 2, gy - 25, 'married 1973', 36, { anchor: 'middle', font: HAND, fill: '#a8321e' });
	// down to children
	b += line(W / 2, gy, W / 2, 880);
	b += line(420, 880, 1300, 880);
	const cx = [420, 860, 1300];
	cx.forEach((x) => (b += line(x, 880, x, my - 80)));
	b += card(cx[0], my, 'Carol Baker', 'born 1975');
	b += card(cx[1], my, 'Paul Miller', 'born 1977');
	b += card(cx[2], my, 'Dan Miller', 'born 1980');
	// grandchildren
	b += line(cx[0], my + 80, cx[0], 1480);
	b += line(290, 1480, 700, 1480);
	b += line(290, 1480, 290, ky - 80);
	b += line(700, 1480, 700, ky - 80);
	b += line(cx[0], 1480, cx[0], 1480);
	b += card(290, ky, 'Tom Baker', 'born 1998', 380);
	b += card(700, ky, 'Emma Baker', 'born 2003', 380);
	b += t(W / 2, 2120, 'Grandma Rose lives in Savannah, Georgia.', 50, { anchor: 'middle', font: HAND, fill: INK, rotate: -0.8 });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d8d2bd') };
};
