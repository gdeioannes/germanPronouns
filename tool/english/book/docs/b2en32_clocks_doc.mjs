// A guest time card from a hotel in Phoenix. The inn and the card are made up; the times are the real
// ones (Phoenix keeps Mountain Standard Time all year; most of the country changes its clocks).
export default (h) => {
	const W = 1200, H = 2000;
	const { t, para } = h;
	const INK = '#2b2118', RUST = '#b4532a', LINE = '#8a7a62';
	let b = `<rect width="${W}" height="${H}" fill="#e9dfc7"/>`;
	b += `<rect x="50" y="50" width="1100" height="1900" fill="#fbf5e6" stroke="${RUST}" stroke-width="8"/>`;
	b += `<rect x="72" y="72" width="1056" height="1856" fill="none" stroke="${RUST}" stroke-width="2"/>`;
	b += t(W / 2, 190, 'DESERT PALM INN', 86, { anchor: 'middle', weight: 700, fill: RUST, spacing: 4 });
	b += t(W / 2, 250, 'Phoenix, Arizona', 44, { anchor: 'middle', style: 'italic', fill: INK });
	b += `<line x1="140" y1="290" x2="1060" y2="290" stroke="${RUST}" stroke-width="4"/>`;
	b += t(W / 2, 370, 'GUEST TIME CARD', 62, { anchor: 'middle', weight: 700, fill: INK, spacing: 3 });
	b += t(W / 2, 450, 'When it is 12:00 noon in Phoenix,', 46, { anchor: 'middle', fill: INK });
	b += t(W / 2, 510, 'what time is it in ...?', 46, { anchor: 'middle', fill: INK });
	// table
	const x0 = 90, x1 = 1110, c1 = 500, c2 = 805;
	let y = 580;
	b += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="150" fill="#efe1bd" stroke="${LINE}" stroke-width="3"/>`;
	b += t((c1 + c2) / 2, y + 62, 'SUMMER', 48, { anchor: 'middle', weight: 700, fill: RUST });
	b += t((c1 + c2) / 2, y + 112, 'March to November', 32, { anchor: 'middle', style: 'italic', fill: INK });
	b += t((c2 + x1) / 2, y + 62, 'WINTER', 48, { anchor: 'middle', weight: 700, fill: '#2f5a86' });
	b += t((c2 + x1) / 2, y + 112, 'November to March', 32, { anchor: 'middle', style: 'italic', fill: INK });
	y += 150;
	const rows = [
		['Los Angeles', '12:00 noon', '11:00 a.m.'],
		['Denver', '1:00 p.m.', '12:00 noon'],
		['Chicago', '2:00 p.m.', '1:00 p.m.'],
		['New York', '3:00 p.m.', '2:00 p.m.'],
		['Bogotá, Colombia', '2:00 p.m.', '2:00 p.m.']
	];
	rows.forEach((r, i) => {
		const rh = 116;
		b += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${rh}" fill="${i % 2 ? '#fbf5e6' : '#f6ecd2'}" stroke="${LINE}" stroke-width="2"/>`;
		b += t(x0 + 26, y + 74, r[0], 40, { weight: 700, fill: INK });
		b += t((c1 + c2) / 2, y + 74, r[1], 44, { anchor: 'middle', fill: INK });
		b += t((c2 + x1) / 2, y + 74, r[2], 44, { anchor: 'middle', fill: INK });
		y += rh;
	});
	b += `<line x1="${c1}" y1="580" x2="${c1}" y2="${y}" stroke="${LINE}" stroke-width="3"/>`;
	b += `<line x1="${c2}" y1="580" x2="${c2}" y2="${y}" stroke="${LINE}" stroke-width="3"/>`;
	// notes
	y += 80;
	b += t(W / 2, y, 'SPRING FORWARD · FALL BACK', 46, { anchor: 'middle', weight: 700, fill: RUST, spacing: 2 });
	y += 30;
	b += `<line x1="140" y1="${y}" x2="1060" y2="${y}" stroke="${RUST}" stroke-width="3"/>`;
	y += 62;
	const notes = [
		'Most of the United States changes its clocks twice a year. The clocks go forward on the second Sunday in March and back on the first Sunday in November.',
		'Arizona does not change its clocks. The Navajo Nation, inside Arizona, does.',
		'Colombia never changes its clocks.'
	];
	for (const n of notes) {
		const p = para(n, { x: 130, y, n: 52, size: 36, lh: 50, fill: INK });
		b += p.svg;
		y = p.y + 22;
	}
	y += 20;
	b += t(W / 2, y + 40, 'Please ask the front desk if you need help.', 32, { anchor: 'middle', style: 'italic', fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9dfc7') };
};
