// A breakfast menu from a night diner (made-up diner and prices).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const RED = '#b3402a', INK = '#2a2420', CREAM = '#fff8e8';
	let b = '';
	b += `<rect x="50" y="50" width="${W - 100}" height="${H - 100}" fill="${CREAM}" stroke="${RED}" stroke-width="10"/>`;
	b += `<rect x="80" y="80" width="${W - 160}" height="${H - 160}" fill="none" stroke="${RED}" stroke-width="3"/>`;
	b += t(W / 2, 200, 'LUCKY SEVEN DINER', 112, { anchor: 'middle', font: 'Georgia', weight: 700, fill: RED, spacing: 4 });
	b += t(W / 2, 285, 'BREAKFAST', 84, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 14 });
	b += t(W / 2, 360, 'All day · all night · Open 24 hours', 48, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: INK });
	b += `<line x1="160" y1="400" x2="${W - 160}" y2="400" stroke="${RED}" stroke-width="5"/>`;
	const line = (y, name, price) => {
		let s = t(160, y, name, 50, { font: 'Georgia', fill: INK });
		s += t(W - 160, y, price, 50, { font: 'Georgia', weight: 700, fill: INK, anchor: 'end' });
		return s;
	};
	const head = (y, s) => t(160, y, s, 44, { font: 'Arial', weight: 700, fill: RED, spacing: 6 });
	let y = 480;
	b += head(y, 'EGGS AND MORE'); y += 80;
	for (const [n, p] of [['Two eggs with toast', '$6.25'], ['Cheese omelet', '$9.50'], ['Ham and eggs', '$8.75'], ['Bagel with jam', '$3.50'], ['Oatmeal', '$4.25']]) { b += line(y, n, p); y += 74; }
	y += 30;
	b += head(y, 'SWEET'); y += 80;
	for (const [n, p] of [['Waffle with syrup', '$8.25'], ['Pancakes (three)', '$7.75'], ['Muffin', '$2.95']]) { b += line(y, n, p); y += 74; }
	y += 30;
	b += head(y, 'SIDES'); y += 80;
	for (const [n, p] of [['Bacon', '$3.75'], ['Sausage', '$3.75'], ['Hash browns', '$3.25']]) { b += line(y, n, p); y += 74; }
	y += 30;
	b += head(y, 'DRINKS'); y += 80;
	b += line(y, 'Coffee (free refills)', '$2.50'); y += 74;
	for (const [n, p] of [['Orange juice', '$3.25'], ['Hot chocolate', '$3.50'], ['Milk', '$2.25']]) { b += line(y, n, p); y += 74; }
	b += `<line x1="160" y1="${y + 10}" x2="${W - 160}" y2="${y + 10}" stroke="${RED}" stroke-width="5"/>`;
	b += t(W / 2, y + 90, 'Thank you!', 54, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: RED });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe3c8') };
};
