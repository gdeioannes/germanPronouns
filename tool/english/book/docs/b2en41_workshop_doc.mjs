// A resignation letter (made-up people and firm).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#26231f', GREY = '#6b665c';
	let b = `<rect width="${W}" height="${H}" fill="#e6dfcc"/>`;
	const x0 = 130, w0 = W - 260, y0 = 90, h0 = H - 180;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000024"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#fffdf7"/>`;
	const L = x0 + 100;
	// sender block
	b += t(L, y0 + 150, 'Ben Carter', 52, { font: 'Georgia', weight: 700, fill: INK });
	b += t(L, y0 + 212, '41 Maple Lane', 44, { font: 'Georgia', fill: GREY });
	b += t(L, y0 + 268, 'Asheville, North Carolina', 44, { font: 'Georgia', fill: GREY });
	b += t(x0 + w0 - 100, y0 + 150, 'October 6', 48, { anchor: 'end', font: 'Georgia', fill: INK });
	b += `<line x1="${L}" y1="${y0 + 320}" x2="${x0 + w0 - 100}" y2="${y0 + 320}" stroke="#cfc7b0" stroke-width="3"/>`;
	// recipient
	b += t(L, y0 + 420, 'Ms. Linda Ortiz', 46, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 480, 'Operations Manager', 46, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 540, 'Asheville City Bus Service', 46, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 600, '120 Depot Street', 46, { font: 'Georgia', fill: INK });
	b += t(L, y0 + 700, 'Subject: Resignation', 48, { font: 'Georgia', weight: 700, fill: INK });
	let y = y0 + 810;
	const P = (s, gap = 46) => { const r = para(s, { x: L, y, n: 54, size: 45, lh: 64, font: 'Georgia', fill: INK }); b += r.svg; y = r.y + gap - 20; };
	P('Dear Ms. Ortiz,');
	P('Please accept this letter as my resignation from my position as a bus driver. My last day will be Friday, November 7. I would like to give you a month\'s notice.');
	P('I have driven route 7 for eleven years, and I have enjoyed working with you and my coworkers. I have decided to take a new job as an assistant furniture maker in a small workshop.');
	P('Thank you for the opportunity. I am happy to help train the new driver before I leave.');
	P('Sincerely,', 30);
	y += 40;
	b += t(L, y + 40, 'Ben Carter', 70, { font: 'Segoe Print', fill: '#1d3f8f', rotate: -3 });
	b += t(L, y + 120, 'Bus Driver, Route 7', 42, { font: 'Georgia', fill: GREY });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e6dfcc') };
};
