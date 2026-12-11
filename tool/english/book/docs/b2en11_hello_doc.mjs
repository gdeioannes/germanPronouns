// A guest check-in card from the (made-up) Maple Street Hostel, filled in by hand.
export default (h) => {
	const W = 1600, H = 2260;
	const { t, HAND, INK } = h;
	const RED = '#9b2f23';
	let b = '';
	// the card
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="92" y="92" width="${W - 184}" height="${H - 184}" fill="none" stroke="#2b2b2b" stroke-width="2"/>`;
	// header band
	b += `<rect x="92" y="92" width="${W - 184}" height="260" fill="${RED}"/>`;
	b += t(W / 2, 205, 'MAPLE STREET HOSTEL', 96, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff', spacing: 6 });
	b += t(W / 2, 285, 'Maple Street · Brooklyn, New York · 718-555-0100', 40, { anchor: 'middle', font: 'Arial', fill: '#f6e3dd' });
	b += t(W / 2, 470, 'GUEST CHECK-IN CARD', 70, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 5 });
	b += `<line x1="200" y1="510" x2="${W - 200}" y2="510" stroke="#2b2b2b" stroke-width="3"/>`;
	// a field: printed label, ruled line, handwriting
	const field = (x, y, w, label, value, rot = 0, size = 76) => {
		let s = t(x, y, label, 34, { font: 'Arial', weight: 700, fill: '#555', spacing: 2 });
		s += `<line x1="${x}" y1="${y + 118}" x2="${x + w}" y2="${y + 118}" stroke="#555" stroke-width="3"/>`;
		s += t(x + 18, y + 98, value, size, { font: HAND, fill: INK, rotate: rot });
		return s;
	};
	const L = 190, mid = 840, fw = 540;
	b += field(L, 600, fw, 'FIRST NAME', 'Ana', -1);
	b += field(mid, 600, fw, 'LAST NAME', 'Morales', 1);
	b += field(L, 820, fw, 'COUNTRY', 'Colombia', 1);
	b += field(mid, 820, fw, 'AGE', '27', -1);
	b += field(L, 1040, fw, 'PHONE', '555-0142', -1);
	b += field(mid, 1040, fw, 'ROOM', '14', 1);
	b += field(L, 1260, fw, 'NIGHTS', '3', 1);
	b += field(mid, 1260, fw, 'SIGNATURE', 'A. Morales', -3, 70);
	// house note
	b += `<rect x="190" y="1540" width="${W - 380}" height="260" fill="#f4ecd8" stroke="#bda97a" stroke-width="3"/>`;
	b += t(230, 1620, 'Welcome to Brooklyn!', 58, { font: 'Georgia', weight: 700, style: 'italic', fill: '#444' });
	b += t(230, 1700, 'Breakfast is at 8:00, in the kitchen.', 50, { font: 'Georgia', fill: '#333' });
	b += t(230, 1770, 'Quiet time: 10 pm to 7 am.', 50, { font: 'Georgia', fill: '#333' });
	// stamp
	b += `<g transform="rotate(-14 1250 1900)"><rect x="1000" y="1830" width="440" height="150" rx="14" fill="none" stroke="${RED}" stroke-width="9" opacity="0.8"/><text x="1220" y="1905" font-family="Arial" font-size="62" font-weight="700" fill="${RED}" opacity="0.8" text-anchor="middle" letter-spacing="3">CHECKED IN</text><text x="1220" y="1957" font-family="Arial" font-size="36" fill="${RED}" opacity="0.8" text-anchor="middle">MAPLE STREET HOSTEL</text></g>`;
	b += t(190, 2060, 'Please keep this card with you.', 38, { font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe9d9') };
};
