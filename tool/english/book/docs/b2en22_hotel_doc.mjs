// A hotel room service menu (made-up hotel and prices).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const GREEN = '#1f4a3a', GOLD = '#b8892b', INK = '#2a2a2a';
	let b = `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fbf5e4" stroke="${GREEN}" stroke-width="12"/>`;
	b += `<rect x="100" y="100" width="${W - 200}" height="${H - 200}" fill="none" stroke="${GOLD}" stroke-width="4"/>`;
	b += t(W / 2, 250, 'GARDEN COURT HOTEL', 96, { anchor: 'middle', font: 'Georgia', weight: 700, fill: GREEN, spacing: 4 });
	b += t(W / 2, 330, 'New Orleans', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: GOLD });
	b += t(W / 2, 450, 'ROOM SERVICE', 80, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 8 });
	b += `<line x1="400" y1="485" x2="1200" y2="485" stroke="${GOLD}" stroke-width="5"/>`;
	const item = (y, name, desc, price) => {
		let s = t(200, y, name, 56, { font: 'Georgia', weight: 700, fill: INK });
		s += t(W - 200, y, price, 56, { font: 'Georgia', weight: 700, fill: INK, anchor: 'end' });
		if (desc) s += t(200, y + 48, desc, 40, { font: 'Georgia', style: 'italic', fill: '#555' });
		return s;
	};
	let y = 600;
	b += t(200, y, 'Breakfast · 6:00 to 11:00', 62, { font: 'Georgia', weight: 700, fill: GREEN }); y += 100;
	for (const [n, d, p] of [['Beignets', 'three, with powdered sugar', '$8'], ['Eggs and sausage', 'with toast', '$12'], ['Pancakes', 'with syrup', '$10'], ['Coffee · Orange juice', '', '$4']]) { b += item(y, n, d, p); y += d ? 115 : 80; }
	y += 50;
	b += t(200, y, 'Lunch and dinner · 11:00 to midnight', 62, { font: 'Georgia', weight: 700, fill: GREEN }); y += 100;
	for (const [n, d, p] of [['Gumbo', 'with rice', '$14'], ['Jambalaya', 'rice, chicken and sausage', '$16'], ['Shrimp po\'boy', 'with fries', '$15'], ['Bread pudding', 'a sweet dessert', '$9']]) { b += item(y, n, d, p); y += 115; }
	y += 60;
	b += `<line x1="200" y1="${y}" x2="${W - 200}" y2="${y}" stroke="${GOLD}" stroke-width="4"/>`;
	y += 90;
	b += t(W / 2, y, 'Call 5 for room service', 64, { anchor: 'middle', font: 'Arial', weight: 700, fill: GREEN }); y += 85;
	b += t(W / 2, y, 'We bring your tray in 25 minutes.', 50, { anchor: 'middle', font: 'Georgia', fill: INK }); y += 75;
	b += t(W / 2, y, 'Tray fee: $3', 50, { anchor: 'middle', font: 'Georgia', fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e6dcc3') };
};
