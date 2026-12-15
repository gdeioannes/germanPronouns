// A borrowing slip from a made-up "library of things" (invented library, card number and phone).
export default (h) => {
	const W = 1600, H = 2300;
	const { t, HAND, INK } = h;
	const GREEN = '#2f5d50', RED = '#b3261e';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="300" fill="${GREEN}"/>`;
	b += t(W / 2, 200, 'MAPLE STREET LIBRARY', 92, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff', spacing: 6 });
	b += t(W / 2, 300, 'Library of Things · Borrowing slip', 52, { anchor: 'middle', font: 'Georgia', fill: '#d6e8e1' });
	const field = (x, y, w, label, value, rot = 0, size = 66) => {
		let s = t(x, y, label, 32, { font: 'Arial', weight: 700, fill: '#555', spacing: 2 });
		s += `<line x1="${x}" y1="${y + 105}" x2="${x + w}" y2="${y + 105}" stroke="#555" stroke-width="3"/>`;
		s += t(x + 16, y + 86, value, size, { font: HAND, fill: INK, rotate: rot });
		return s;
	};
	const L = 170, mid = 840, fw = 590, full = W - 340;
	b += field(L, 470, fw, 'BORROWER', 'Tom Baker', -1);
	b += field(mid, 470, fw, 'CARD NUMBER', '4417 0092', 1);
	// the table of items
	const top = 700;
	b += `<rect x="${L}" y="${top}" width="${full}" height="90" fill="#e4ede9" stroke="#2b2b2b" stroke-width="3"/>`;
	const cols = [L + 20, L + 290, L + 760, L + 1090];
	['ITEM', 'DUE BACK', 'LATE FEE', 'LESSON'].forEach((s, i) => (b += t(cols[i], top + 60, s, 36, { font: 'Arial', weight: 700, fill: '#333', spacing: 2 })));
	const rows = [
		['Cake pan', 'Fri., May 16', '$1 a day', 'no'],
		['Drill', 'Mon., May 12', '$2 a day', 'yes']
	];
	rows.forEach((r, k) => {
		const y = top + 90 + k * 150;
		b += `<rect x="${L}" y="${y}" width="${full}" height="150" fill="#fff" stroke="#2b2b2b" stroke-width="3"/>`;
		r.forEach((s, i) => (b += t(cols[i], y + 95, s, 48, { font: HAND, fill: INK, rotate: k % 2 ? 0.6 : -0.6 })));
	});
	b += t(L, top + 90 + 2 * 150 + 70, 'LESSON = a short safety lesson before you take the item.', 34, { font: 'Arial', fill: '#666' });
	// rules
	b += `<rect x="${L}" y="1290" width="${full}" height="640" fill="#eef5f2" stroke="${GREEN}" stroke-width="4"/>`;
	b += t(L + 40, 1370, 'How it works', 52, { font: 'Georgia', weight: 700, fill: GREEN });
	const rules = [
		'You can renew one time.',
		'Renew at the desk or by phone: 555-0142.',
		'If you break an item, you may pay a small fee.',
		'Bring your library card every time.',
		'Please give the item back on time.'
	];
	rules.forEach((s, i) => (b += t(L + 40, 1460 + i * 88, '•  ' + s, 46, { font: 'Georgia', fill: '#222' })));
	// stamp
	b += `<g transform="rotate(-10 1240 2080)"><rect x="980" y="2010" width="480" height="140" rx="14" fill="none" stroke="${RED}" stroke-width="9" opacity="0.8"/><text x="1220" y="2082" font-family="Arial" font-size="52" font-weight="700" fill="${RED}" opacity="0.8" text-anchor="middle" letter-spacing="2">CHECKED OUT</text><text x="1220" y="2128" font-family="Arial" font-size="32" fill="${RED}" opacity="0.8" text-anchor="middle">MAY 9</text></g>`;
	b += t(L, 2120, 'Thank you for sharing!', 40, { font: 'Georgia', style: 'italic', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dfe7e2') };
};
