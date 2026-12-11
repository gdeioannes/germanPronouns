// A lost-and-found list (the office, the items and the days are made up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	const GREEN = '#1f5a3a';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fbfaf2" stroke="${GREEN}" stroke-width="8"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="300" fill="${GREEN}"/>`;
	b += t(W / 2, 220, 'LOST & FOUND', 120, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff', spacing: 6 });
	b += t(W / 2, 320, 'Visitor Center · The Park', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#d7ecdf' });
	b += t(W / 2, 470, 'Items we found this week', 62, { anchor: 'middle', font: 'Georgia', weight: 700, fill: GREEN });
	const cols = [['ITEM', 130], ['PLACE', 690], ['DAY', 1225]];
	const top = 540;
	b += `<rect x="110" y="${top}" width="${W - 220}" height="80" fill="#dfe9dd" stroke="${GREEN}" stroke-width="3"/>`;
	for (const [n, x] of cols) b += t(x, top + 54, n, 38, { font: 'Arial', weight: 700, fill: GREEN, spacing: 3 });
	const rows = [
		['blue water bottle', 'on a bench', 'Monday'],
		['silver key chain', 'near the bridge', 'Tuesday'],
		['black glasses', 'on the lawn', 'Wednesday'],
		['green umbrella', 'at the playground', 'Thursday'],
		['gold ring', 'near the pond', 'Friday']
	];
	const rh = 200;
	rows.forEach((r, i) => {
		const y = top + 80 + i * rh;
		if (i % 2) b += `<rect x="110" y="${y}" width="${W - 220}" height="${rh}" fill="#eef3ea"/>`;
		b += `<line x1="110" y1="${y + rh}" x2="${W - 110}" y2="${y + rh}" stroke="#b6c7b4" stroke-width="2"/>`;
		r.forEach((v, k) => { b += t(cols[k][1], y + 120, v, 45, { font: HAND, fill: INK, rotate: i % 2 ? 0.4 : -0.4 }); });
	});
	const bottom = top + 80 + rows.length * rh;
	for (const [, x] of cols.slice(1)) b += `<line x1="${x - 24}" y1="${top}" x2="${x - 24}" y2="${bottom}" stroke="#b6c7b4" stroke-width="2"/>`;
	b += `<rect x="110" y="${bottom + 70}" width="${W - 220}" height="330" fill="#fff6d6" stroke="#b79b2e" stroke-width="4"/>`;
	b += t(W / 2, bottom + 150, 'Did you lose one of these?', 56, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#5b4a10' });
	b += t(W / 2, bottom + 235, 'Come to the office. We need a description.', 48, { anchor: 'middle', font: 'Georgia', fill: '#3b3210' });
	b += t(W / 2, bottom + 320, 'Open every day from 9:00 a.m. to 5:00 p.m.', 48, { anchor: 'middle', font: 'Georgia', fill: '#3b3210' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dfe5d6') };
};
