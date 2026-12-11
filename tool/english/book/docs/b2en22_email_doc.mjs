// An email of complaint (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const MUS = '#b9801a', INK = '#2b2a28', GREY = '#6b665c';
	let b = `<rect x="0" y="0" width="${W}" height="${H}" fill="#e6dfcc"/>`;
	const x0 = 130, w0 = W - 260, y0 = 110, h0 = H - 220;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" rx="26" fill="#00000026"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" rx="26" fill="#fffdf6" stroke="${MUS}" stroke-width="8"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="140" rx="26" fill="${MUS}"/><rect x="${x0}" y="${y0 + 100}" width="${w0}" height="40" fill="${MUS}"/>`;
	b += t(x0 + 60, y0 + 95, 'New message', 66, { font: 'Arial', weight: 700, fill: '#fffdf6' });
	b += `<rect x="${x0 + w0 - 270}" y="${y0 + 30}" width="210" height="80" rx="14" fill="#fffdf6"/>` + t(x0 + w0 - 165, y0 + 87, 'Send', 54, { anchor: 'middle', font: 'Arial', weight: 700, fill: MUS });
	const rows = [['To:', 'Customer Service'], ['From:', 'Ms. Lee'], ['Subject:', 'Broken printer, order 48213'], ['Attached:', 'photo of the box']];
	rows.forEach(([k, v], i) => {
		const y = y0 + 260 + i * 110;
		b += t(x0 + 60, y, k, 50, { font: 'Arial', weight: 700, fill: GREY });
		b += t(x0 + 330, y, v, 52, { font: 'Arial', fill: INK });
		b += `<line x1="${x0 + 50}" y1="${y + 28}" x2="${x0 + w0 - 50}" y2="${y + 28}" stroke="#d6cfba" stroke-width="3"/>`;
	});
	// attachment chip
	b += `<rect x="${x0 + 800}" y="${y0 + 260 + 330 - 52}" width="360" height="74" rx="12" fill="#f1e4c2" stroke="${MUS}" stroke-width="4"/>` + t(x0 + 980, y0 + 260 + 330 - 3, 'box.jpg', 46, { anchor: 'middle', font: 'Arial', fill: INK });
	let y = y0 + 800;
	const P = (s, extra = {}) => { const r = para(s, { x: x0 + 70, y, n: 48, size: 48, lh: 66, font: 'Georgia', fill: INK, ...extra }); b += r.svg; y = r.y + 44; };
	P('Dear Sir or Madam,');
	P('I am writing to complain about a printer. It came on Monday, but the box is broken and the printer does not work.');
	P('Could you please send a replacement? I have attached a photo of the box.');
	P('I look forward to hearing from you.');
	P('Sincerely,', { lh: 66 });
	y -= 20;
	b += t(x0 + 70, y, 'Ms. Lee', 56, { font: 'Segoe Print', fill: '#1d3f8f' });
	b += t(x0 + 70, y + 70, 'Office Manager', 44, { font: 'Georgia', fill: GREY });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e6dfcc') };
};
