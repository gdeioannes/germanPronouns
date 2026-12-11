// A diner menu (made up): portrait sheet, red and cream, checker strips.
export default (h) => {
	const W = 1000, H = 1560;
	const { t } = h;
	const RED = '#b3262b', INK = '#2a2118', CREAM = '#fbf2d9';
	let b = '';
	// checker strip
	const strip = (y) => {
		let s = '';
		for (let i = 0; i < W / 25; i++) s += `<rect x="${i * 25}" y="${y + (i % 2) * 25}" width="25" height="25" fill="${RED}"/>`;
		return s;
	};
	b += strip(0);
	b += t(W / 2, 135, 'JUNIPER ROAD', 100, { font: 'Georgia', weight: 900, fill: RED, anchor: 'middle', spacing: 6 });
	b += t(W / 2, 215, 'D I N E R', 84, { font: 'Georgia', weight: 700, fill: INK, anchor: 'middle', spacing: 14 });
	b += `<rect x="150" y="238" width="700" height="6" fill="${RED}"/>`;
	b += t(W / 2, 285, 'Route 66 · Arizona · Open every day', 34, { font: 'Georgia', style: 'italic', fill: INK, anchor: 'middle' });

	const sections = [
		['BREAKFAST', [['Pancakes (three)', '$8.00'], ['Pancakes with eggs', '$11.00'], ['Two eggs, bacon and toast', '$9.50']]],
		['LUNCH', [['Cheeseburger', '$9.95'], ['Grilled cheese sandwich', '$7.50'], ['Soup', '$4.50'], ['Fries', '$3.00']]],
		['DRINKS', [['Coffee (free refills!)', '$2.50'], ['Tea', '$2.25'], ['Juice', '$3.75'], ['Milk', '$2.00']]],
		['DESSERT', [['Apple pie', '$4.25'], ['Ice cream', '$3.00']]]
	];
	let y = 360;
	for (const [name, rows] of sections) {
		b += t(90, y, name, 40, { font: 'Georgia', weight: 900, fill: RED, spacing: 8 });
		b += `<rect x="90" y="${y + 12}" width="820" height="4" fill="${RED}"/>`;
		y += 62;
		for (const [item, price] of rows) {
			b += t(90, y, item, 42, { font: 'Georgia', fill: INK });
			const x1 = 90 + item.length * 20 + 24;
			b += `<line x1="${x1}" y1="${y - 8}" x2="760" y2="${y - 8}" stroke="#8a7b66" stroke-width="3" stroke-dasharray="2 9"/>`;
			b += t(910, y, price, 42, { font: 'Georgia', weight: 700, fill: RED, anchor: 'end' });
			y += 58;
		}
		y += 28;
	}
	b += t(W / 2, H - 120, 'Prices do not include tax.', 34, { font: 'Georgia', style: 'italic', fill: INK, anchor: 'middle' });
	b += t(W / 2, H - 78, 'Thank you!', 34, { font: 'Georgia', style: 'italic', fill: INK, anchor: 'middle' });
	b += strip(H - 50);
	return { w: W, h: H, svg: h.svgDoc(W, H, b, CREAM) };
};
