// A notebook page of park stamps (made-up visits).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	let b = '';
	// ruled notebook paper
	for (let y = 330; y < H - 80; y += 70) b += `<line x1="70" y1="${y}" x2="${W - 70}" y2="${y}" stroke="#cfdbe8" stroke-width="3"/>`;
	b += `<line x1="150" y1="60" x2="150" y2="${H - 60}" stroke="#e3a6a6" stroke-width="4"/>`;
	b += t(W / 2 + 40, 170, 'My Park Stamps', 120, { anchor: 'middle', font: HAND, fill: INK, rotate: -1 });
	b += t(W / 2 + 40, 265, 'Ana Morales', 62, { anchor: 'middle', font: HAND, fill: INK });
	const stamps = [
		['YELLOWSTONE', 'NATIONAL PARK', 'WYOMING', 'JUN 14', '#1f4f8f', -3, 'bison!'],
		['GRAND CANYON', 'NATIONAL PARK', 'ARIZONA', 'MAY 2', '#9b2d2d', 2, 'so deep'],
		['ZION', 'NATIONAL PARK', 'UTAH', 'MAY 5', '#2d6b3c', -2, 'red rocks'],
		['ACADIA', 'NATIONAL PARK', 'MAINE', 'SEP 28', '#6a3d8f', 3, 'Foggy!'],
		['GLACIER', 'NATIONAL PARK', 'MONTANA', 'JUL 9', '#1b6f74', -2, 'cold lake'],
		['YOSEMITE', 'NATIONAL PARK', 'CALIFORNIA', 'AUG 18', '#8a5a1b', 2, 'tall trees']
	];
	stamps.forEach(([name, kind, state, date, col, rot, note], i) => {
		const cx = 440 + (i % 2) * 740;
		const cy = 560 + Math.floor(i / 2) * 590;
		const w = 600, hh = 330;
		let s = '';
		s += `<rect x="${cx - w / 2}" y="${cy - hh / 2}" width="${w}" height="${hh}" rx="14" fill="none" stroke="${col}" stroke-width="9" opacity="0.88"/>`;
		s += `<rect x="${cx - w / 2 + 16}" y="${cy - hh / 2 + 16}" width="${w - 32}" height="${hh - 32}" rx="8" fill="none" stroke="${col}" stroke-width="3" opacity="0.88"/>`;
		const nm = name.length > 9 ? 56 : 68;
		s += t(cx, cy - 55, name, nm, { anchor: 'middle', font: 'Arial', weight: 700, fill: col, spacing: 2 });
		s += t(cx, cy - 8, kind, 34, { anchor: 'middle', font: 'Arial', weight: 700, fill: col, spacing: 4 });
		s += t(cx, cy + 40, state, 40, { anchor: 'middle', font: 'Arial', fill: col, spacing: 3 });
		s += t(cx, cy + 105, date, 62, { anchor: 'middle', font: 'Courier New', weight: 700, fill: col, spacing: 4 });
		b += `<g transform="rotate(${rot} ${cx} ${cy})" opacity="0.92">${s}</g>`;
		b += t(cx, cy + 235, note, 60, { anchor: 'middle', font: HAND, fill: INK, rotate: -rot / 2 });
	});
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ee') };
};
