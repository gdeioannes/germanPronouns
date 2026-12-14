// A volunteer logbook page of a lighthouse (made-up station, names and numbers).
export default (h) => {
	const W = 2100, H = 1400;
	const { t, para } = h;
	let b = '';
	b += `<rect x="60" y="50" width="1980" height="1300" rx="20" fill="#fffdf6" stroke="#6b4a2a" stroke-width="8"/>`;
	b += t(W / 2, 140, 'POINT LIGHT STATION', 74, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#6b4a2a', spacing: 6 });
	b += t(W / 2, 205, 'VOLUNTEER LOGBOOK', 52, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#8a6a45', spacing: 8 });
	const cols = [['Date', 110, 240], ['Volunteer', 350, 290], ['Hours', 640, 160], ['Visitors', 800, 190], ['Weather', 990, 200], ['Notes', 1190, 810]];
	const y0 = 250, rh = 180;
	b += `<rect x="100" y="${y0}" width="1900" height="80" fill="#6b4a2a"/>`;
	for (const [name, x] of cols) b += t(x + 12, y0 + 55, name, 42, { font: 'Arial', weight: 700, fill: '#fffdf6' });
	const rows = [
		['July 11', 'Mrs. Lund', '8', '41', 'sunny', 'Lens cleaned. All quiet.'],
		['July 12', 'Mr. Gray', '7', '63', 'windy', 'Two school groups. Repaired the gate.'],
		['July 13', 'Mrs. Lund', '8', '38', 'fog', 'Foghorn on all morning.'],
		['July 14', 'Mr. Gray', '6', '12', 'rain', 'Closed the tower at 2 p.m.'],
		['July 15', 'Mrs. Lund', '8', '3', 'gale', 'Gale at 3 p.m. 3 visitors from New York. One talked a lot.']
	];
	rows.forEach((r, i) => {
		const y = y0 + 80 + i * rh;
		if (i % 2 === 0) b += `<rect x="100" y="${y}" width="1900" height="${rh}" fill="#f4ecd8"/>`;
		b += `<line x1="100" y1="${y + rh}" x2="2000" y2="${y + rh}" stroke="#b9a584" stroke-width="3"/>`;
		cols.forEach(([, x, w], k) => {
			if (k < 5) b += t(x + 15, y + 110, r[k], 50, { font: 'Segoe Print', fill: '#1d3f8f' });
			else b += para(r[5], { x: x + 15, y: y + 70, n: 34, size: 42, lh: 58, font: 'Segoe Print', fill: '#1d3f8f' }).svg;
		});
	});
	for (const [, x] of cols.slice(1)) b += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 80 + rows.length * rh}" stroke="#b9a584" stroke-width="3"/>`;
	b += t(110, 1305, 'Please write the hours, the visitors and the weather every day.', 40, { font: 'Georgia', style: 'italic', fill: '#8a6a45' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9dfc9') };
};
