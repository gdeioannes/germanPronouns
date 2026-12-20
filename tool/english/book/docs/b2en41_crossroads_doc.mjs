// A magazine column page with a made-up bakery review (invented magazine, bakery, writer, prices and hours).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#2a2420', GREY = '#6e655a', BLUE = '#1f4b7a', GOLD = '#c9892c';
	let b = `<rect width="${W}" height="${H}" fill="#d9d3c4"/>`;
	const x0 = 100, w0 = W - 200, y0 = 60, h0 = H - 120;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000026"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#fcfaf3"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="110" fill="${BLUE}"/>`;
	b += t(x0 + 70, y0 + 72, 'HILLSIDE LIVING', 56, { font: 'Georgia', weight: 700, fill: '#f6f2e4', spacing: 6 });
	b += t(x0 + w0 - 70, y0 + 72, 'Food · page 42', 34, { font: 'Georgia', fill: '#cfdcec', anchor: 'end' });
	const L = x0 + 80, R = x0 + w0 - 80;
	b += t(L, y0 + 215, 'TABLE FOR ONE · by Clara Reyes', 36, { font: 'Georgia', fill: GREY, spacing: 3 });
	b += t(L, y0 + 330, 'A Loaf Worth the Trip', 104, { font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="${L}" y1="${y0 + 370}" x2="${R}" y2="${y0 + 370}" stroke="${GOLD}" stroke-width="8"/>`;
	b += t(L, y0 + 440, 'The Blue Door Bakery · a hidden gem in Asheville', 44, { font: 'Georgia', style: 'italic', fill: BLUE });
	const P = (txt, y) => para(txt, { x: L, y, n: 62, size: 40, lh: 56, font: 'Georgia', fill: INK });
	let r = P('This small bakery on a quiet street has no sign, only a blue door. It is said to be the best bread in the mountains, and after one visit I understand why.', y0 + 530);
	b += r.svg;
	r = P('What I liked best was the sourdough: flavorful, with a thick crust and a soft inside. It is baked in a stone oven and sells out by noon. The banana bread is moist and worth every penny.', r.y + 28);
	b += r.svg;
	r = P('Although the line on Saturdays is very long, it moves fast. The only real downside is that there are no seats, so you eat on the sidewalk.', r.y + 28);
	b += r.svg;
	r = P('I would recommend it to anyone who loves bread and does not mind waiting a little.', r.y + 28);
	b += r.svg;
	const by = r.y + 70;
	b += `<rect x="${L}" y="${by}" width="${R - L}" height="440" fill="#f3ede0" stroke="${GOLD}" stroke-width="4"/>`;
	b += t(L + 40, by + 75, 'THE FACTS', 44, { font: 'Georgia', weight: 700, fill: BLUE, spacing: 4 });
	const rows = [['Sourdough loaf', '$7'], ['Banana bread, slice', '$4.50'], ['Open', 'Tuesday to Saturday, 7 a.m. to 2 p.m.'], ['Seats', 'none']];
	rows.forEach(([k, v], i) => {
		b += t(L + 40, by + 145 + i * 62, k, 38, { font: 'Georgia', weight: 700, fill: INK });
		b += t(L + 520, by + 145 + i * 62, v, 38, { font: 'Georgia', fill: INK });
	});
	b += t(L + 40, by + 400, 'Our rating', 40, { font: 'Georgia', weight: 700, fill: INK });
	b += t(L + 330, by + 402, '\u2605\u2605\u2605\u2605\u2606', 56, { font: 'Georgia', fill: GOLD });
	b += t(L + 640, by + 400, '4 out of 5', 38, { font: 'Georgia', fill: GREY });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9d3c4') };
};
