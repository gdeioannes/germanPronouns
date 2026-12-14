// A lost-item claim form from a made-up airport lost-and-found office, filled in by hand.
export default (h) => {
	const W = 1600, H = 2300;
	const { t, HAND, INK } = h;
	const NAVY = '#1d3f6b', RED = '#b3261e';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffef8" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="270" fill="${NAVY}"/>`;
	b += t(W / 2, 190, 'LAKESHORE AIRPORT', 90, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 8 });
	b += t(W / 2, 285, 'Lost and Found Office · Chicago, Illinois', 44, { anchor: 'middle', font: 'Arial', fill: '#cfdcec' });
	b += t(W / 2, 450, 'LOST ITEM CLAIM FORM', 74, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 4 });
	b += `<line x1="170" y1="490" x2="${W - 170}" y2="490" stroke="#2b2b2b" stroke-width="3"/>`;
	const field = (x, y, w, label, value, rot = 0, size = 70) => {
		let s = t(x, y, label, 32, { font: 'Arial', weight: 700, fill: '#555', spacing: 2 });
		s += `<line x1="${x}" y1="${y + 110}" x2="${x + w}" y2="${y + 110}" stroke="#555" stroke-width="3"/>`;
		s += t(x + 16, y + 90, value, size, { font: HAND, fill: INK, rotate: rot });
		return s;
	};
	const L = 170, mid = 840, fw = 590, full = W - 340;
	b += field(L, 570, fw, 'NAME', 'Tom Baker', -1);
	b += field(mid, 570, fw, 'PHONE', '555-0187', 1);
	b += field(L, 780, fw, 'ITEM', 'Cell phone', 1);
	b += field(mid, 780, fw, 'COLOR', 'Black', -1);
	b += field(L, 990, full, 'LOST AT', 'Gate B12, or on the plane', -1);
	b += field(L, 1200, fw, 'DATE', 'March 14', 1);
	b += field(mid, 1200, fw, 'TIME', '10:20 a.m.', -1);
	b += field(L, 1410, fw, 'CLAIM NUMBER', 'LF-2048', -1);
	b += field(mid, 1410, fw, 'SIGNATURE', 'T. Baker', -3, 66);
	// house rules
	b += `<rect x="170" y="1640" width="${full}" height="380" fill="#eef3f9" stroke="${NAVY}" stroke-width="3"/>`;
	b += t(210, 1715, 'Office hours: every day, 6 a.m. to 10 p.m.', 50, { font: 'Georgia', weight: 700, fill: NAVY });
	b += t(210, 1800, 'We keep found items for 30 days.', 50, { font: 'Georgia', fill: '#333' });
	b += t(210, 1885, 'To get your item back, please bring', 50, { font: 'Georgia', fill: '#333' });
	b += t(210, 1960, 'this form and your ID card.', 50, { font: 'Georgia', fill: '#333' });
	// stamp
	b += `<g transform="rotate(-12 1230 1900)"><rect x="1040" y="1830" width="380" height="140" rx="14" fill="none" stroke="${RED}" stroke-width="9" opacity="0.8"/><text x="1230" y="1902" font-family="Arial" font-size="58" font-weight="700" fill="${RED}" opacity="0.8" text-anchor="middle" letter-spacing="3">RECEIVED</text><text x="1230" y="1948" font-family="Arial" font-size="32" fill="${RED}" opacity="0.8" text-anchor="middle">LOST AND FOUND</text></g>`;
	b += t(170, 2130, 'Thank you for your patience.', 38, { font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dfe7ef') };
};
