// A ship's passenger list (the ship, the people and the numbers are made up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	const BROWN = '#5a3b1e';
	let b = '';
	b += `<rect x="50" y="50" width="${W - 100}" height="${H - 100}" fill="#f3e9cf" stroke="${BROWN}" stroke-width="8"/>`;
	b += `<rect x="74" y="74" width="${W - 148}" height="${H - 148}" fill="none" stroke="${BROWN}" stroke-width="3"/>`;
	b += t(W / 2, 200, 'S.S. BRIGHT HARBOR', 112, { anchor: 'middle', font: 'Georgia', weight: 700, fill: BROWN, spacing: 4 });
	b += t(W / 2, 290, 'LIST OF PASSENGERS', 68, { anchor: 'middle', font: 'Georgia', fill: BROWN, spacing: 8 });
	b += `<line x1="200" y1="330" x2="${W - 200}" y2="330" stroke="${BROWN}" stroke-width="4"/>`;
	b += t(150, 410, 'From: Liverpool, England', 52, { font: 'Georgia', style: 'italic', fill: '#3b2a14' });
	b += t(150, 485, 'To: New York', 52, { font: 'Georgia', style: 'italic', fill: '#3b2a14' });
	b += t(W - 150, 410, 'Arrived: May 20, 1910', 52, { font: 'Georgia', style: 'italic', fill: '#3b2a14', anchor: 'end' });
	// columns
	const cols = [
		['NO.', 130],
		['NAME', 220],
		['AGE', 740],
		['OCCUPATION', 900],
		['COUNTRY', 1210]
	];
	const top = 560;
	b += `<rect x="110" y="${top}" width="${W - 220}" height="80" fill="#e4d5ad" stroke="${BROWN}" stroke-width="3"/>`;
	for (const [name, x] of cols) b += t(x, top + 54, name, 36, { font: 'Arial', weight: 700, fill: BROWN, spacing: 3 });
	const rows = [
		['1', 'Angus Grant', '19', 'farmer', 'Scotland'],
		['2', 'Maria Rossi', '26', 'cook', 'Italy'],
		['3', 'Jan Nowak', '31', 'baker', 'Poland'],
		['4', 'Eleni Pappas', '22', 'nurse', 'Greece'],
		['5', 'Patrick Doyle', '44', 'driver', 'Ireland'],
		['6', 'Anna Berg', '17', 'student', 'Sweden'],
		['7', 'Luca Ferrari', '35', 'mechanic', 'Italy'],
		['8', 'Rosa Silva', '28', 'teacher', 'Spain']
	];
	const rh = 170;
	rows.forEach((r, i) => {
		const y = top + 80 + i * rh;
		if (i % 2) b += `<rect x="110" y="${y}" width="${W - 220}" height="${rh}" fill="#efe2bf"/>`;
		b += `<line x1="110" y1="${y + rh}" x2="${W - 110}" y2="${y + rh}" stroke="#b9a678" stroke-width="2"/>`;
		r.forEach((v, k) => {
			b += t(cols[k][1], y + 105, v, k === 0 ? 46 : 56, { font: HAND, fill: INK, rotate: i % 2 ? 0.4 : -0.4 });
		});
	});
	const bottom = top + 80 + rows.length * rh;
	b += `<line x1="110" y1="${top}" x2="110" y2="${bottom}" stroke="${BROWN}" stroke-width="3"/>`;
	b += `<line x1="${W - 110}" y1="${top}" x2="${W - 110}" y2="${bottom}" stroke="${BROWN}" stroke-width="3"/>`;
	for (const [, x] of cols.slice(1)) b += `<line x1="${x - 22}" y1="${top}" x2="${x - 22}" y2="${bottom}" stroke="#b9a678" stroke-width="2"/>`;
	b += t(W / 2, H - 130, 'Prepared by the ship\'s office', 40, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#6b5232' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9cba5') };
};
