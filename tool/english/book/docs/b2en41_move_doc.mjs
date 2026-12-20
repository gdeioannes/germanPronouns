// A rental listing for a row house (made-up house, street and landlady).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#26231f', GREY = '#6b665c', BRICK = '#9a3b2a';
	let b = `<rect width="${W}" height="${H}" fill="#e6e1d6"/>`;
	const x0 = 110, w0 = W - 220, y0 = 70, h0 = H - 140;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000022"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#fffefa"/>`;
	// header band
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="170" fill="${BRICK}"/>`;
	b += t(x0 + 80, y0 + 95, 'ROW HOUSE FOR RENT', 80, { font: 'Georgia', weight: 700, fill: '#f8efe4', spacing: 4 });
	b += t(x0 + 80, y0 + 145, '42 Larch Street · Pittsburgh, Pennsylvania', 38, { font: 'Georgia', fill: '#f0d9cc' });
	const L = x0 + 80;
	// price
	b += t(L, y0 + 300, '$1,400', 130, { font: 'Georgia', weight: 700, fill: BRICK });
	b += t(L + 600, y0 + 300, 'a month', 58, { font: 'Georgia', fill: GREY });
	// key facts row
	const facts = [['3', 'bedrooms'], ['1½', 'bathrooms'], ['12', 'month lease']];
	facts.forEach(([n, k], i) => {
		const bx = L + i * 410;
		b += `<rect x="${bx}" y="${y0 + 350}" width="370" height="150" rx="14" fill="#f4ece2" stroke="#d9c7b4" stroke-width="3"/>`;
		b += t(bx + 185, y0 + 440, n, 80, { font: 'Georgia', weight: 700, fill: INK, anchor: 'middle' });
		b += t(bx + 185, y0 + 485, k, 36, { font: 'Georgia', fill: GREY, anchor: 'middle' });
	});
	let y = y0 + 620;
	const d = para('A bright brick row house with a green door, a wooden staircase and a fireplace in the living room. There is a laundry room in the basement and a small porch at the front. The bus stop is a seven-minute walk away.', { x: L, y, n: 48, size: 44, lh: 64, font: 'Georgia', fill: INK });
	b += d.svg;
	y = d.y + 50;
	b += `<line x1="${L}" y1="${y}" x2="${x0 + w0 - 80}" y2="${y}" stroke="#d9c7b4" stroke-width="3"/>`;
	y += 90;
	const rows = [
		['Available', 'March 1'],
		['Security deposit', "one month's rent"],
		['Utilities', 'not included'],
		['Pets', 'small dogs only'],
		['Smoking', 'not allowed'],
		['Showings', 'Saturday, 10 a.m. to 2 p.m.']
	];
	rows.forEach(([k, v], i) => {
		b += t(L, y, k, 46, { font: 'Georgia', weight: 700, fill: BRICK });
		b += t(L + 540, y, v, 46, { font: 'Georgia', fill: INK });
		y += 104;
		if (i < rows.length - 1) b += `<line x1="${L}" y1="${y - 62}" x2="${x0 + w0 - 80}" y2="${y - 62}" stroke="#eee4d6" stroke-width="2"/>`;
	});
	y += 50;
	// contact box
	b += `<rect x="${L}" y="${y}" width="${w0 - 160}" height="230" rx="16" fill="#f4ece2" stroke="#d9c7b4" stroke-width="3"/>`;
	b += t(L + 50, y + 80, 'To see the house, call', 42, { font: 'Georgia', fill: GREY });
	b += t(L + 50, y + 155, 'Ms. Novak', 64, { font: 'Georgia', weight: 700, fill: INK });
	b += t(L + 520, y + 155, '412-555-0143', 64, { font: 'Courier New', weight: 700, fill: BRICK });
	b += t(L + 50, y + 205, 'Please call before Friday.', 34, { font: 'Georgia', fill: GREY, style: 'italic' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e6e1d6') };
};
