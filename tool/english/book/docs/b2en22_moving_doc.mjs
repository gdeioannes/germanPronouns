// A handwritten moving checklist (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	let b = '';
	for (let y = 300; y < H - 80; y += 80) b += `<line x1="70" y1="${y}" x2="${W - 70}" y2="${y}" stroke="#cfdbe8" stroke-width="3"/>`;
	b += `<line x1="170" y1="60" x2="170" y2="${H - 60}" stroke="#e3a6a6" stroke-width="4"/>`;
	b += t(W / 2 + 60, 150, 'Moving Checklist', 118, { anchor: 'middle', font: HAND, fill: INK, rotate: -1 });
	b += t(W / 2 + 60, 235, 'Saturday!', 70, { anchor: 'middle', font: HAND, fill: '#9b2d2d', rotate: -2 });
	const box = (x, y, done) => {
		let s = `<rect x="${x}" y="${y - 48}" width="52" height="52" fill="none" stroke="${INK}" stroke-width="5"/>`;
		if (done) s += `<path d="M ${x + 8} ${y - 22} L ${x + 22} ${y - 4} L ${x + 62} ${y - 64}" fill="none" stroke="#2d6b3c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
		return s;
	};
	let y = 380;
	b += t(210, y, 'Before Saturday', 66, { font: HAND, fill: '#9b2d2d' }); y += 100;
	for (const [txt, done] of [['Get 30 boxes', true], ['Buy tape and a marker', true], ['Pack the plates', false], ['Ask Ben about the truck', false]]) {
		b += box(210, y, done) + t(300, y, txt, 62, { font: HAND, fill: INK });
		y += 100;
	}
	y += 40;
	b += t(210, y, 'Saturday', 66, { font: HAND, fill: '#9b2d2d' }); y += 100;
	for (const [time, txt] of [['8:30', 'Pick up the truck'], ['9:00', 'Carry the mattress'], ['10:00', 'Carry the sofa'], ['12:00', 'Lunch: sandwiches']]) {
		b += t(210, y, time, 62, { font: 'Courier New', weight: 700, fill: '#222' }) + t(460, y, txt, 62, { font: HAND, fill: INK });
		y += 100;
	}
	y += 40;
	b += t(210, y, "Don't forget", 66, { font: HAND, fill: '#9b2d2d' }); y += 100;
	b += t(210, y, 'the keys · the broom', 62, { font: HAND, fill: INK }); y += 100;
	b += t(210, y, 'paper towels · a hammer', 62, { font: HAND, fill: INK }); y += 110;
	// who? card
	const cx = 210, cy = y + 20, cw = 1180, chh = 330;
	b += `<rect x="${cx}" y="${cy}" width="${cw}" height="${chh}" rx="18" fill="#fff6c9" stroke="#c9a227" stroke-width="5" transform="rotate(-0.8 ${cx} ${cy})"/>`;
	b += t(cx + 40, cy + 85, 'Who?', 70, { font: HAND, fill: '#9b2d2d' });
	b += t(cx + 40, cy + 170, 'Tom: heavy boxes + sofa', 58, { font: HAND, fill: INK });
	b += t(cx + 40, cy + 235, 'Ana: kitchen + marker', 58, { font: HAND, fill: INK });
	b += t(cx + 40, cy + 300, 'Ben: truck + lamps', 58, { font: HAND, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ee') };
};
