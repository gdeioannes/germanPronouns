// A page from a made-up 1816 farm diary (invented farmer, invented entries).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND } = h;
	const INKB = '#3a2a1c', GREY = '#8a7a64';
	let b = `<rect width="${W}" height="${H}" fill="#cbbd9f"/>`;
	const x0 = 120, w0 = W - 240, y0 = 80, h0 = H - 160;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000030"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#f2e6c8"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="none" stroke="#b9a678" stroke-width="4"/>`;
	b += t(W / 2, y0 + 130, 'Elias Hale · His Book', 74, { font: 'Georgia', weight: 700, fill: INKB, anchor: 'middle', style: 'italic' });
	b += t(W / 2, y0 + 195, 'Hill Farm, Vermont · the year 1816', 44, { font: 'Georgia', fill: GREY, anchor: 'middle' });
	b += `<line x1="${x0 + 100}" y1="${y0 + 240}" x2="${x0 + w0 - 100}" y2="${y0 + 240}" stroke="#b9a678" stroke-width="3"/>`;
	const entries = [
		['May 17', 'Hard frost this morning.', 'The beans are black.'],
		['June 6', 'Snow on the hills.', 'Wore my coat to the barn.'],
		['June 20', 'Replanted the corn.', 'I hope it takes.'],
		['July 9', 'Ice on the pond, thick as a', 'window pane.'],
		['Aug. 22', 'Frost again. The corn is ruined.', 'Not enough hay for the cows.'],
		['Oct. 3', 'Sold two cows. The neighbors', 'speak of going west.']
	];
	let y = y0 + 360;
	entries.forEach(([d, l1, l2], i) => {
		b += t(x0 + 110, y, d, 52, { font: HAND, fill: INKB, rotate: i % 2 ? 1 : -1 });
		b += t(x0 + 440, y, l1, 50, { font: HAND, fill: INKB, rotate: i % 2 ? -0.6 : 0.5 });
		b += t(x0 + 440, y + 80, l2, 50, { font: HAND, fill: INKB, rotate: i % 2 ? 0.5 : -0.4 });
		y += 260;
		if (i < entries.length - 1) b += `<line x1="${x0 + 100}" y1="${y - 110}" x2="${x0 + w0 - 100}" y2="${y - 110}" stroke="#dccfa8" stroke-width="2"/>`;
	});
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cbbd9f') };
};
