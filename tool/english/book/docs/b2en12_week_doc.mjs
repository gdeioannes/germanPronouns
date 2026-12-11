// A wall calendar page, March 2027 (March 1 is a Monday), with hand-written dates. Made-up appointments.
export default (h) => {
	const W = 2400, H = 1720;
	const { t, HAND, INK } = h;
	const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
	const MUST = '#c98a1b';
	let b = '';
	b += `<rect x="50" y="40" width="${W - 100}" height="${H - 80}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="50" y="40" width="${W - 100}" height="170" fill="${MUST}"/>`;
	b += t(W / 2, 160, 'MARCH 2027', 120, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 8 });
	const x0 = 90, cw = (W - 180) / 7, y0 = 290, ch = 270;
	DAYS.forEach((d, i) => {
		b += `<rect x="${x0 + i * cw}" y="${y0 - 75}" width="${cw}" height="75" fill="#f0e4c2" stroke="#2b2b2b" stroke-width="3"/>`;
		b += t(x0 + i * cw + cw / 2, y0 - 22, d, 40, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#3a2f10' });
	});
	const events = {
		1: ['English class', '6 p.m.'],
		3: ['Doctor', '3:30 p.m.'],
		5: ["Omar's", 'birthday!'],
		6: ['Market', '8 a.m.'],
		11: ['Pay rent'],
		13: ["Tom's party", '7 p.m.'],
		15: ['English class', '6 p.m.'],
		17: ["Ben's bus", '5 a.m.'],
		27: ['Call Mom', '5 p.m.']
	};
	for (let day = 1, cell = 1; day <= 31; day++, cell++) {
		const r = Math.floor(cell / 7), c = cell % 7;
		const x = x0 + c * cw, y = y0 + r * ch;
		b += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${c === 0 || c === 6 ? '#fbf3dc' : '#fffdf6'}" stroke="#2b2b2b" stroke-width="3"/>`;
		b += t(x + 18, y + 52, String(day), 46, { font: 'Georgia', weight: 700, fill: '#222' });
		(events[day] ?? []).forEach((s, i) => {
			b += t(x + 20, y + 125 + i * 62, s, 44, { font: HAND, fill: INK, rotate: -1 });
		});
	}
	// the days before and after March are empty cells, so the grid is closed
	b += `<rect x="${x0}" y="${y0}" width="${cw}" height="${ch}" fill="#efe9d8" stroke="#2b2b2b" stroke-width="3"/>`;
	for (let c = 4; c < 7; c++) b += `<rect x="${x0 + c * cw}" y="${y0 + 4 * ch}" width="${cw}" height="${ch}" fill="#efe9d8" stroke="#2b2b2b" stroke-width="3"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
