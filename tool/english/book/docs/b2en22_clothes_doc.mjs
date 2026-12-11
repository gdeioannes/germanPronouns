// A thrift-store receipt with the return policy (made-up store, prices and phone number).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const MONO = 'Courier New', INK = '#2b2b2b';
	const x0 = 230, x1 = 1370, pad = 80;
	let b = '';
	// the paper strip, with a torn top and bottom edge
	const tooth = (y, dir) => {
		let d = `M${x0} ${y}`;
		for (let x = x0; x < x1; x += 40) d += ` l20 ${dir * 26} l20 ${-dir * 26}`;
		return d;
	};
	b += `<rect x="${x0 + 12}" y="90" width="${x1 - x0}" height="${H - 190}" fill="#00000026"/>`;
	b += `<rect x="${x0}" y="70" width="${x1 - x0}" height="${H - 150}" fill="#fffef9" stroke="#d8d2c2" stroke-width="3"/>`;
	b += `<path d="${tooth(70, -1)} L${x1} 40 L${x0} 40 Z" fill="#fffef9" stroke="#d8d2c2" stroke-width="3"/>`;
	b += `<path d="${tooth(H - 80, 1)} L${x1} ${H - 30} L${x0} ${H - 30} Z" fill="#fffef9" stroke="#d8d2c2" stroke-width="3"/>`;
	const cx = (x0 + x1) / 2;
	const dash = (y) => t(cx, y, '- '.repeat(17).trim(), 48, { anchor: 'middle', font: MONO, fill: INK });
	const row = (y, l, r, o = {}) => t(x0 + pad, y, l, o.size ?? 50, { font: MONO, weight: o.weight ?? 400, fill: INK }) + t(x1 - pad, y, r, o.size ?? 50, { font: MONO, weight: o.weight ?? 400, fill: INK, anchor: 'end' });
	let y = 210;
	b += t(cx, y, 'CEDAR STREET', 78, { anchor: 'middle', font: MONO, weight: 700, fill: INK }); y += 86;
	b += t(cx, y, 'THRIFT', 78, { anchor: 'middle', font: MONO, weight: 700, fill: INK }); y += 80;
	b += t(cx, y, 'Austin, Texas', 50, { anchor: 'middle', font: MONO, fill: INK }); y += 62;
	b += t(cx, y, 'Phone 555-0176', 50, { anchor: 'middle', font: MONO, fill: INK }); y += 70;
	b += dash(y); y += 80;
	b += row(y, 'Oct 14', '2:35 p.m.'); y += 66;
	b += row(y, 'Cashier:', 'Ruth'); y += 50;
	b += dash(y + 20); y += 100;
	b += row(y, 'Jacket, blue, small', '$40.00'); y += 66;
	b += row(y, 'Half price today', '-$20.00'); y += 50;
	b += dash(y + 20); y += 100;
	b += row(y, 'Subtotal', '$20.00'); y += 66;
	b += row(y, 'Tax', '$1.65'); y += 86;
	b += row(y, 'TOTAL', '$21.65', { size: 66, weight: 700 }); y += 80;
	b += row(y, 'Cash', '$25.00'); y += 66;
	b += row(y, 'Change', '$3.35'); y += 50;
	b += dash(y + 20); y += 120;
	// the return policy in a box
	const bx = x0 + 60, bw = x1 - x0 - 120, bh = 440;
	b += `<rect x="${bx}" y="${y - 70}" width="${bw}" height="${bh}" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="22 12"/>`;
	b += t(cx, y + 5, 'RETURNS', 66, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 6 });
	const lines = ['You have 10 days.', 'Bring this receipt.', 'Clean clothes only.', 'Sale items: store credit.'];
	lines.forEach((l, i) => { b += t(bx + 50, y + 105 + i * 78, l, 46, { font: MONO, fill: INK }); });
	y += bh;
	b += t(cx, y + 40, 'Thank you!', 60, { anchor: 'middle', font: 'Segoe Print', fill: '#1d3f8f' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cfc9ba') };
};
