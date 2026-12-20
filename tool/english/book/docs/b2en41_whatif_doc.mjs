// A job offer letter (made-up restaurant and people).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#26231f', GREY = '#6b665c', GREEN = '#2f5d46';
	let b = `<rect width="${W}" height="${H}" fill="#e3e6dc"/>`;
	const x0 = 120, w0 = W - 240, y0 = 80, h0 = H - 160;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000022"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#fffefa"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="150" fill="${GREEN}"/>`;
	b += t(x0 + 90, y0 + 82, 'LARKSPUR KITCHEN', 66, { font: 'Georgia', weight: 700, fill: '#f4f1e6', spacing: 6 });
	b += t(x0 + 90, y0 + 135, '88 Market Street · Denver, Colorado', 32, { font: 'Georgia', fill: '#dfe8dc' });
	const L = x0 + 90;
	b += t(L, y0 + 250, 'March 7', 44, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 340, 'Mr. Tom Brooks', 44, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 396, '17 Court Street', 44, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 452, 'Brooklyn, New York', 44, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 550, 'Subject: Job offer', 46, { font: 'Georgia', weight: 700, fill: INK });
	let y = y0 + 630;
	const P = (s, gap = 40) => { const r = para(s, { x: L, y, n: 56, size: 42, lh: 58, font: 'Georgia', fill: INK }); b += r.svg; y = r.y + gap - 20; };
	P('Dear Mr. Brooks,');
	P('Thank you for coming to see us today. We are happy to offer you the position of line cook in our kitchen.');
	// terms box
	const rows = [['Start date', 'Tuesday, April 15'], ['Hours', 'Tuesday to Saturday, 2 p.m. to 10 p.m.'], ['Pay', '$21 per hour'], ['Benefits', 'paid vacation after 60 days']];
	y += 6;
	b += `<rect x="${L}" y="${y}" width="${w0 - 180}" height="${rows.length * 70 + 24}" fill="#f2f5ee" stroke="#c9d3c2" stroke-width="3"/>`;
	rows.forEach(([k, v], i) => {
		const yy = y + 62 + i * 70;
		b += t(L + 30, yy, k, 42, { font: 'Georgia', weight: 700, fill: GREEN });
		b += t(L + 300, yy, v, 42, { font: 'Georgia', fill: INK });
	});
	y += rows.length * 70 + 24 + 50;
	P('Please let us know your answer by March 21. If you accept, please sign and send back the enclosed contract.');
	P('We hope that you will join us.');
	P('Sincerely,', 20);
	y += 30;
	b += t(L, y + 40, 'Maria Delgado', 64, { font: 'Segoe Print', fill: '#1d3f8f', rotate: -2 });
	b += t(L, y + 115, 'Maria Delgado, Head Chef', 40, { font: 'Georgia', fill: GREY });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e3e6dc') };
};
