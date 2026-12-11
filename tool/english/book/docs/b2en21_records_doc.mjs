// The results sheet of a county fair (made-up people and fair).
export default (h) => {
	const W = 1400, H = 1750;
	const { t } = h;
	let b = '';
	const red = '#9a2b1f', navy = '#1b3a6b';
	b += `<rect x="50" y="50" width="${W - 100}" height="${H - 100}" fill="#fffdf6" stroke="${red}" stroke-width="6"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="none" stroke="${red}" stroke-width="2"/>`;
	b += t(W / 2, 190, 'PINE COUNTY FAIR', 100, { anchor: 'middle', weight: 700, fill: red, spacing: 5 });
	b += t(W / 2, 262, 'OFFICIAL RESULTS', 54, { anchor: 'middle', font: 'Arial', weight: 700, fill: navy, spacing: 8 });
	b += t(W / 2, 330, 'Saturday, September 13', 44, { anchor: 'middle', style: 'italic', fill: '#444' });
	b += `<line x1="140" y1="370" x2="${W - 140}" y2="370" stroke="${red}" stroke-width="4"/>`;
	const x0 = 100, cw = [420, 260, 260, 260];
	const cols = [x0, x0 + cw[0], x0 + cw[0] + cw[1], x0 + cw[0] + cw[1] + cw[2]];
	const hdr = ['CONTEST', '1st PLACE', '2nd PLACE', '3rd PLACE'];
	hdr.forEach((s, i) => (b += t(cols[i] + 14, 412, s, 34, { font: 'Arial', weight: 700, fill: '#6b7a90', spacing: 2 })));
	const ribbons = ['#2457a8', '#b3261e', '#e0b100'];
	const rows = [
		['Heaviest pumpkin', ['Rosa Delgado', '412 lb'], ['Jim Ortiz', '388 lb'], ['Anna Weiss', '351 lb']],
		['Tallest sunflower', ['Joe Park', '14 ft'], ['Lucy Hart', '13 ft'], ['Sam Cole', '11 ft']],
		['Biggest watermelon', ['Ed Bright', '52 lb'], ['Maya Cruz', '47 lb'], ['Pete Lund', '40 lb']],
		['Best apple pie', ['Lois Greene', ''], ['Tony Russo', ''], ['Ellen Park', '']],
		['Most beautiful quilt', ['Nora Bell', ''], ['Carl Reed', ''], ['Pam Ruiz', '']]
	];
	let y = 470;
	rows.forEach((r, ri) => {
		if (ri % 2 === 0) b += `<rect x="${x0 - 10}" y="${y - 40}" width="${W - 2 * x0 + 20}" height="190" fill="#f3ecd9"/>`;
		b += t(cols[0] + 14, y + 55, r[0], 36, { weight: 700, fill: '#222' });
		for (let k = 1; k <= 3; k++) {
			const [nm, val] = r[k];
			b += `<circle cx="${cols[k] + 36}" cy="${y + 30}" r="20" fill="${ribbons[k - 1]}"/>`;
			b += t(cols[k] + 70, y + 40, nm, 30, { fill: '#222' });
			if (val) b += t(cols[k] + 70, y + 100, val, 40, { font: 'Courier New', weight: 700, fill: navy });
		}
		y += 190;
	});
	b += `<line x1="140" y1="${y + 20}" x2="${W - 140}" y2="${y + 20}" stroke="${red}" stroke-width="4"/>`;
	b += t(W / 2, y + 90, 'Blue ribbon: first place', 36, { anchor: 'middle', style: 'italic', fill: '#444' });
	b += t(W / 2, y + 140, 'lb = pounds    ft = feet', 36, { anchor: 'middle', font: 'Arial', fill: '#6b7a90' });
	b += t(W / 2, y + 230, 'Thank you to all our judges!', 40, { anchor: 'middle', style: 'italic', fill: red });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9eef5') };
};
