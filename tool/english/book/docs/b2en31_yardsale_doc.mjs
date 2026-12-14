// A hand-written yard-sale price list on a piece of cardboard (invented family and prices).
export default (h) => {
	const W = 1600, H = 2300;
	const { t, HAND, INK } = h;
	const RED = '#b3261e';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#d9bc8c" stroke="#8a6a3b" stroke-width="8"/>`;
	b += `<rect x="110" y="110" width="${W - 220}" height="${H - 220}" fill="#f6efd9" stroke="#b79d6b" stroke-width="3"/>`;
	b += t(W / 2, 290, 'YARD SALE', 170, { anchor: 'middle', font: HAND, weight: 700, fill: RED });
	b += t(W / 2, 400, 'Saturday, 8 a.m. to 4 p.m.', 72, { anchor: 'middle', font: HAND, fill: INK });
	b += `<line x1="200" y1="450" x2="${W - 200}" y2="450" stroke="${INK}" stroke-width="5"/>`;
	const rows = [
		['quilt', '$25'],
		['oil lamp', '$10'],
		['rocking horse', '$15'],
		['chessboard', '$5'],
		['toolbox', '$12'],
		['records', '3 for $5'],
		['canoe', '$40']
	];
	let y = 590;
	for (const [name, price] of rows) {
		b += t(240, y, name, 84, { font: HAND, fill: INK });
		b += t(W - 240, y, price, 84, { anchor: 'end', font: HAND, fill: INK });
		b += `<line x1="240" y1="${y + 22}" x2="${W - 240}" y2="${y + 22}" stroke="#b7aa86" stroke-width="3" stroke-dasharray="4 14"/>`;
		y += 160;
	}
	b += `<rect x="220" y="1790" width="${W - 440}" height="300" fill="none" stroke="${RED}" stroke-width="8" transform="rotate(-0.8 800 1940)"/>`;
	b += t(W / 2, 1900, 'CASH ONLY', 96, { anchor: 'middle', font: HAND, weight: 700, fill: RED });
	b += t(W / 2, 2010, 'Small bills, please!', 66, { anchor: 'middle', font: HAND, fill: INK });
	b += t(W / 2, 2075, 'Rain or shine', 50, { anchor: 'middle', font: HAND, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cdbb98') };
};
