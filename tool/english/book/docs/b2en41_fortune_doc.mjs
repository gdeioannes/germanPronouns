// A made-up monthly budget sheet for a couple (invented names and figures).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INK = '#26302a', GREY = '#68716a', MOSS = '#4d6b3a', RED = '#a2432f';
	let b = `<rect width="${W}" height="${H}" fill="#dfe3d8"/>`;
	const x0 = 110, w0 = W - 220, y0 = 70, h0 = H - 140;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000022"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#fdfdf8"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="160" fill="${MOSS}"/>`;
	b += t(x0 + 70, y0 + 100, 'MONTHLY BUDGET', 76, { font: 'Georgia', weight: 700, fill: '#f1f3e4', spacing: 4 });
	b += t(x0 + w0 - 70, y0 + 100, 'March', 60, { font: 'Georgia', fill: '#dbe5c4', anchor: 'end', style: 'italic' });
	const L = x0 + 70, R = x0 + w0 - 70;
	let y = y0 + 270;
	b += t(L, y, 'INCOME', 44, { font: 'Georgia', weight: 700, fill: MOSS, spacing: 3 });
	y += 80;
	[['Kim', '$1,900'], ['Leo', '$1,600']].forEach(([k, v]) => {
		b += t(L + 30, y, k, 46, { font: 'Georgia', fill: INK });
		b += t(R, y, v, 46, { font: 'Courier New', fill: INK, anchor: 'end' });
		y += 76;
	});
	b += `<line x1="${L}" y1="${y - 40}" x2="${R}" y2="${y - 40}" stroke="${INK}" stroke-width="3"/>`;
	b += t(L + 30, y + 12, 'Total income', 48, { font: 'Georgia', weight: 700, fill: INK });
	b += t(R, y + 12, '$3,500', 52, { font: 'Courier New', weight: 700, fill: MOSS, anchor: 'end' });
	y += 150;
	b += t(L, y, 'EXPENSES', 44, { font: 'Georgia', weight: 700, fill: RED, spacing: 3 });
	y += 80;
	const rows = [['Rent', '$1,400'], ['Groceries', '$400'], ['Card payment', '$250'], ['Loan payment', '$220'], ['Takeout', '$200'], ['Transport', '$160'], ['Utilities', '$150'], ['Savings', '$400']];
	rows.forEach(([k, v], i) => {
		b += t(L + 30, y, k, 46, { font: 'Georgia', fill: INK });
		b += t(R, y, v, 46, { font: 'Courier New', fill: INK, anchor: 'end' });
		y += 76;
		if (i < rows.length - 1) b += `<line x1="${L}" y1="${y - 42}" x2="${R}" y2="${y - 42}" stroke="#e5e8da" stroke-width="2"/>`;
	});
	b += `<line x1="${L}" y1="${y - 40}" x2="${R}" y2="${y - 40}" stroke="${INK}" stroke-width="3"/>`;
	b += t(L + 30, y + 12, 'Total expenses', 48, { font: 'Georgia', weight: 700, fill: INK });
	b += t(R, y + 12, '$3,180', 52, { font: 'Courier New', weight: 700, fill: RED, anchor: 'end' });
	y += 150;
	b += `<rect x="${L}" y="${y}" width="${R - L}" height="200" rx="16" fill="#eef3df" stroke="#c9d6aa" stroke-width="3"/>`;
	b += t(L + 50, y + 85, 'Left over', 56, { font: 'Georgia', weight: 700, fill: MOSS });
	b += t(R - 50, y + 90, '$320', 90, { font: 'Courier New', weight: 700, fill: MOSS, anchor: 'end' });
	b += t(L + 50, y + 150, 'for fun', 42, { font: 'Georgia', fill: GREY, style: 'italic' });
	y += 290;
	b += t(L, y, 'NOTES', 44, { font: 'Georgia', weight: 700, fill: GREY, spacing: 3 });
	['Card debt: about $2,000. Pay it off first.', 'Trip in August: start a separate fund.'].forEach((n, i) => { b += t(L + 30, y + 75 + i * 70, n, 42, { font: 'Georgia', fill: INK, style: 'italic' }); });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dfe3d8') };
};
