// A lost-dog notice (made-up dog, name and phone number).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const RED = '#b3261e', INK = '#222';
	let b = `<rect x="80" y="80" width="${W - 160}" height="${H - 160}" fill="#fffef6" stroke="${INK}" stroke-width="8"/>`;
	b += `<rect x="80" y="80" width="${W - 160}" height="260" fill="${RED}"/>`;
	b += t(W / 2, 270, 'LOST DOG', 190, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 8 });
	// a simple dog
	const d = (inner) => `<g transform="translate(520 400)">${inner}</g>`;
	let dog = '';
	dog += `<ellipse cx="300" cy="300" rx="230" ry="120" fill="#8a5a2b"/>`;
	dog += `<ellipse cx="330" cy="340" rx="110" ry="70" fill="#fff"/>`;
	dog += `<rect x="150" y="360" width="50" height="150" rx="22" fill="#8a5a2b"/><rect x="250" y="360" width="50" height="150" rx="22" fill="#8a5a2b"/><rect x="390" y="360" width="50" height="150" rx="22" fill="#8a5a2b"/><rect x="460" y="350" width="50" height="160" rx="22" fill="#8a5a2b"/>`;
	dog += `<path d="M95 270 Q20 190 40 120" stroke="#8a5a2b" stroke-width="34" fill="none" stroke-linecap="round"/>`;
	dog += `<circle cx="540" cy="190" r="95" fill="#8a5a2b"/><ellipse cx="610" cy="225" rx="62" ry="45" fill="#6f4520"/><circle cx="650" cy="205" r="16" fill="#222"/>`;
	dog += `<ellipse cx="480" cy="215" rx="34" ry="90" fill="#6f4520" transform="rotate(12 480 215)"/><circle cx="560" cy="165" r="14" fill="#222"/>`;
	dog += `<rect x="470" y="262" width="130" height="28" rx="12" fill="${RED}" transform="rotate(-12 535 276)"/>`;
	b += d(dog);
	b += t(W / 2, 1050, 'MAX', 170, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 10 });
	const L = [
		'Max is a big brown dog with a white chest.',
		'He has long ears and a red collar.',
		'He is a friendly dog that loves children.',
		'Age: 3 years',
		'Lost: Saturday, near the library'
	];
	L.forEach((l, i) => { b += t(190, 1190 + i * 90, l, 58, { font: 'Georgia', fill: INK }); });
	b += `<rect x="190" y="1680" width="${W - 380}" height="130" fill="none" stroke="${RED}" stroke-width="8"/>`;
	b += t(W / 2, 1770, 'REWARD: $50', 90, { anchor: 'middle', font: 'Arial', weight: 700, fill: RED, spacing: 4 });
	b += t(W / 2, 1885, 'Please call Dana: 555-0148', 64, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	// tear-off strips
	for (let i = 0; i < 6; i++) {
		const x = 80 + i * ((W - 160) / 6);
		b += `<line x1="${x}" y1="1960" x2="${x}" y2="${H - 80}" stroke="#888" stroke-width="3" stroke-dasharray="10 8"/>`;
		b += `<text x="${x + 60}" y="${H - 110}" font-family="Arial" font-size="34" fill="#444" transform="rotate(-90 ${x + 60} ${H - 110})">555-0148</text>`;
	}
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cfd6d9') };
};
