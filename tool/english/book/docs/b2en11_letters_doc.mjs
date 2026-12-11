// A library card application from the (made-up) Maple Grove Public Library, filled in by hand.
export default (h) => {
	const W = 1600, H = 2260;
	const { t, HAND, INK } = h;
	const GREEN = '#2f5d46';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="92" y="92" width="${W - 184}" height="${H - 184}" fill="none" stroke="#2b2b2b" stroke-width="2"/>`;
	b += `<rect x="92" y="92" width="${W - 184}" height="250" fill="${GREEN}"/>`;
	b += t(W / 2, 200, 'MAPLE GROVE PUBLIC LIBRARY', 66, { anchor: 'middle', weight: 700, fill: '#fff', spacing: 3 });
	b += t(W / 2, 275, '45 Elm Street · Boston, MA 02118 · 617-555-0100', 38, { anchor: 'middle', font: 'Arial', fill: '#dcebe2' });
	b += t(W / 2, 445, 'LIBRARY CARD APPLICATION', 66, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 5 });
	b += `<line x1="200" y1="480" x2="${W - 200}" y2="480" stroke="#2b2b2b" stroke-width="3"/>`;
	const field = (x, y, w, label, value, rot = 0, size = 70) => {
		let s = t(x, y, label, 32, { font: 'Arial', weight: 700, fill: '#555', spacing: 2 });
		s += `<line x1="${x}" y1="${y + 110}" x2="${x + w}" y2="${y + 110}" stroke="#555" stroke-width="3"/>`;
		s += t(x + 16, y + 92, value, size, { font: HAND, fill: INK, rotate: rot });
		return s;
	};
	const L = 190, mid = 840, fw = 540, full = 1190;
	b += field(L, 560, fw, 'FIRST NAME', 'Nora', -1);
	b += field(mid, 560, fw, 'LAST NAME', 'Keller', 1);
	b += field(L, 760, full, 'ADDRESS', '45 Elm Street, Apt 3B', 1);
	b += field(L, 960, fw, 'CITY', 'Boston', -1);
	b += field(mid, 960, fw, 'ZIP CODE', '02118', 1);
	b += field(L, 1160, fw, 'PHONE', '617-555-0171', -1, 64);
	b += field(mid, 1160, fw, 'AGE', '19', 1);
	b += field(L, 1360, full, 'EMAIL', 'nora.keller@example.com', -1, 64);
	b += field(L, 1560, fw, 'SIGNATURE', 'Nora Keller', -3, 62);
	// library use box
	b += `<rect x="190" y="1790" width="${W - 380}" height="230" fill="#f4ecd8" stroke="#bda97a" stroke-width="3"/>`;
	b += t(230, 1855, 'FOR LIBRARY USE ONLY', 34, { font: 'Arial', weight: 700, fill: '#777', spacing: 2 });
	b += t(230, 1950, 'Card number: 3047', 64, { font: 'Courier New', weight: 700, fill: '#333' });
	b += `<g transform="rotate(-12 1250 1900)"><rect x="1000" y="1830" width="380" height="130" rx="14" fill="none" stroke="${GREEN}" stroke-width="8" opacity="0.8"/><text x="1190" y="1915" font-family="Arial" font-size="58" font-weight="700" fill="${GREEN}" opacity="0.8" text-anchor="middle" letter-spacing="3">APPROVED</text></g>`;
	b += t(190, 2110, 'A card is free. Please keep it with you.', 38, { font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe9d9') };
};
