// A "roommate wanted" notice for a bulletin board (made-up house, people and numbers), printed, with tear-off tabs.
export default (h) => {
	const W = 1600, H = 2400;
	const { t, HAND, INK } = h;
	const TERRA = '#b4573a';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="300" fill="${TERRA}"/>`;
	b += t(W / 2, 220, 'ROOMMATE WANTED', 118, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
	b += t(W / 2, 320, 'A room in a big shared house in Seattle', 50, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#fbe6dc' });
	// details
	const rows = [
		['ROOM', 'Small, but bright'],
		['RENT', '$750 a month'],
		['KITCHEN', 'Big, shared'],
		['GARDEN', 'Yes'],
		['WI-FI', 'Free'],
		['PETS', 'One cat lives here. No dogs.']
	];
	rows.forEach((r, i) => {
		const y = 500 + i * 150;
		b += `<line x1="170" y1="${y + 60}" x2="${W - 170}" y2="${y + 60}" stroke="#d8cfc0" stroke-width="3"/>`;
		b += t(170, y + 36, r[0], 40, { font: 'Arial', weight: 700, fill: TERRA, spacing: 4 });
		b += t(520, y + 40, r[1], 58, { font: 'Georgia', fill: '#222' });
	});
	b += t(170, 1470, 'Three people live here now: a cook, a nurse and a student.', 44, { font: 'Georgia', fill: '#444' });
	b += t(170, 1535, 'We are friendly. We like cats.', 44, { font: 'Georgia', fill: '#444' });
	// contact by hand
	b += `<rect x="170" y="1600" width="${W - 340}" height="270" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3" transform="rotate(-1 800 1735)"/>`;
	b += t(220, 1690, 'Call and ask for Tom!', 64, { font: HAND, fill: INK, rotate: -1 });
	b += t(220, 1775, 'Phone: 206-555-0147', 56, { font: HAND, fill: INK, rotate: -1 });
	b += t(220, 1840, 'Email: tom dot cook at example dot com', 44, { font: HAND, fill: INK, rotate: -1 });
	// tear-off tabs
	const tabY = 1960, tabH = 340, n = 8, tx0 = 110, tw = (W - 220) / n;
	b += `<line x1="${tx0}" y1="${tabY}" x2="${W - 110}" y2="${tabY}" stroke="#777" stroke-width="3" stroke-dasharray="14 10"/>`;
	for (let i = 0; i < n; i++) {
		const x = tx0 + i * tw;
		if (i > 0) b += `<line x1="${x}" y1="${tabY}" x2="${x}" y2="${tabY + tabH}" stroke="#777" stroke-width="3" stroke-dasharray="14 10"/>`;
		b += t(x + tw / 2 + 14, tabY + tabH - 14, 'Tom · 206-555-0147', 32, { font: 'Arial', fill: '#333', rotate: -90 });
	}
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
