// A produce-stall receipt and a hand-written shopping list (made-up stall, date, prices).
export default (h) => {
	const W = 1700, H = 1260;
	const { t, HAND, INK } = h;
	const MUST = '#b8860b';
	let b = '';
	// the receipt
	const rx = 70, ry = 60, rw = 800, rh = 1140;
	b += `<rect x="${rx + 10}" y="${ry + 12}" width="${rw}" height="${rh}" fill="#00000022"/>`;
	b += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#fffef8" stroke="#bbb" stroke-width="3"/>`;
	const cx = rx + rw / 2;
	b += t(cx, ry + 120, 'GREEN VALLEY PRODUCE', 62, { anchor: 'middle', font: 'Courier New', weight: 700, fill: '#222' });
	b += t(cx, ry + 185, 'Reading Terminal Market', 44, { anchor: 'middle', font: 'Courier New', fill: '#222' });
	b += t(cx, ry + 245, 'Saturday, March 13', 44, { anchor: 'middle', font: 'Courier New', fill: '#222' });
	b += `<line x1="${rx + 50}" y1="${ry + 290}" x2="${rx + rw - 50}" y2="${ry + 290}" stroke="#222" stroke-width="3" stroke-dasharray="14 10"/>`;
	const row = (y, a, c2, d, bold) => {
		let s = t(rx + 60, y, a, 46, { font: 'Courier New', weight: bold ? 700 : 400 });
		s += t(rx + 400, y, c2, 42, { font: 'Courier New', weight: bold ? 700 : 400 });
		s += t(rx + rw - 60, y, d, 44, { font: 'Courier New', weight: bold ? 700 : 400, anchor: 'end' });
		return s;
	};
	b += row(ry + 370, 'ITEM', 'QTY', 'PRICE', true);
	b += row(ry + 450, 'Tomatoes', '10 lb', '$20.00');
	b += row(ry + 520, 'Apples', '20', '$8.00');
	b += `<line x1="${rx + 50}" y1="${ry + 585}" x2="${rx + rw - 50}" y2="${ry + 585}" stroke="#222" stroke-width="3" stroke-dasharray="14 10"/>`;
	b += row(ry + 670, 'TOTAL', '', '$28.00', true);
	b += row(ry + 760, 'CASH', '', '$30.00');
	b += row(ry + 830, 'CHANGE', '', '$2.00');
	b += `<line x1="${rx + 50}" y1="${ry + 895}" x2="${rx + rw - 50}" y2="${ry + 895}" stroke="#222" stroke-width="3" stroke-dasharray="14 10"/>`;
	b += t(cx, ry + 990, 'Thank you!', 56, { anchor: 'middle', font: 'Courier New', weight: 700 });
	b += t(cx, ry + 1060, 'Cashier: Sam', 40, { anchor: 'middle', font: 'Courier New' });
	// the list
	const lx = 950, ly = 130, lw = 680, lh = 1000;
	b += `<rect x="${lx + 12}" y="${ly + 14}" width="${lw}" height="${lh}" fill="#00000022" transform="rotate(2 ${lx} ${ly})"/>`;
	b += `<g transform="rotate(2 ${lx} ${ly})">`;
	b += `<rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3"/>`;
	b += `<rect x="${lx}" y="${ly}" width="${lw}" height="110" fill="${MUST}"/>`;
	b += t(lx + lw / 2, ly + 76, 'SHOPPING LIST', 58, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	const items = [['tomatoes', '4'], ['apples', '4'], ['cheese', '1 lb'], ['bread', '2 loaves'], ['milk', '1 gallon']];
	items.forEach(([n, q], i) => {
		const y = ly + 240 + i * 150;
		b += `<line x1="${lx + 50}" y1="${y + 30}" x2="${lx + lw - 50}" y2="${y + 30}" stroke="#d9c98a" stroke-width="3"/>`;
		b += t(lx + 70, y, n, 62, { font: HAND, fill: INK });
		b += t(lx + lw - 70, y, q, 62, { font: HAND, fill: INK, anchor: 'end' });
	});
	b += '</g>';
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d8cdb4') };
};
