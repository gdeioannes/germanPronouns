// A made-up underground tour ticket and route map (invented company-free tour, street names only).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INK = '#2a2420', GREY = '#6b6258', MUST = '#b8841c', DARK = '#4a3b22';
	let b = `<rect width="${W}" height="${H}" fill="#d9d2c3"/>`;
	// ticket
	const x0 = 110, w0 = W - 220, y0 = 90, h0 = 900;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000022"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" rx="24" fill="#fbf3dc"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="150" rx="24" fill="${DARK}"/>`;
	b += `<rect x="${x0}" y="${y0 + 100}" width="${w0}" height="50" fill="${DARK}"/>`;
	b += t(x0 + 70, y0 + 100, 'UNDERGROUND TOUR', 62, { font: 'Georgia', weight: 700, fill: '#f6e3b0', spacing: 4 });
	b += t(x0 + w0 - 70, y0 + 100, 'ADMIT ONE', 40, { font: 'Georgia', fill: '#f6e3b0', anchor: 'end' });
	const L = x0 + 70;
	const rows = [['Starts', '11 a.m.'], ['Lasts', '75 minutes'], ['Adult ticket', '$22'], ['Meet at', 'Yesler Way and Occidental Avenue']];
	let y = y0 + 260;
	rows.forEach(([k, v]) => {
		b += t(L, y, k, 44, { font: 'Georgia', fill: GREY });
		b += t(L + 380, y, v, 46, { font: 'Georgia', weight: 700, fill: INK });
		y += 90;
	});
	b += `<line x1="${L}" y1="${y - 40}" x2="${x0 + w0 - 70}" y2="${y - 40}" stroke="#d8c58f" stroke-width="3" stroke-dasharray="14 10"/>`;
	const notes = ['Please wear comfortable shoes.', 'Photos are allowed, without a flash.', 'Children under 8 must be with an adult.'];
	notes.forEach((n) => {
		b += `<circle cx="${L + 14}" cy="${y - 12}" r="9" fill="${MUST}"/>`;
		b += t(L + 44, y, n, 42, { font: 'Georgia', fill: INK });
		y += 72;
	});
	// map
	const my = 1070, mh = 1040;
	b += `<rect x="${x0 + 10}" y="${my + 14}" width="${w0}" height="${mh}" fill="#00000022"/>`;
	b += `<rect x="${x0}" y="${my}" width="${w0}" height="${mh}" rx="14" fill="#f4ecd6"/>`;
	b += t(L, my + 90, 'THE ROUTE', 62, { font: 'Georgia', weight: 700, fill: DARK, spacing: 4 });
	// streets
	b += `<rect x="${x0 + 40}" y="${my + 680}" width="${w0 - 80}" height="90" fill="#cdbf9c"/>`;
	b += t(x0 + 70, my + 738, 'Yesler Way', 40, { font: 'Georgia', fill: GREY, style: 'italic' });
	b += `<rect x="${x0 + 280}" y="${my + 140}" width="90" height="630" fill="#cdbf9c"/>`;
	b += `<text transform="translate(${x0 + 350} ${my + 145}) rotate(90)" font-family="Georgia" font-size="28" font-style="italic" fill="${GREY}">Occidental Avenue</text>`;
	// blocks
	b += `<rect x="${x0 + 400}" y="${my + 150}" width="520" height="230" fill="#e0cfa6" stroke="#c4af7d" stroke-width="3"/>`;
	b += `<rect x="${x0 + 960}" y="${my + 150}" width="400" height="230" fill="#e0cfa6" stroke="#c4af7d" stroke-width="3"/>`;
	b += `<rect x="${x0 + 400}" y="${my + 420}" width="960" height="230" fill="#e0cfa6" stroke="#c4af7d" stroke-width="3"/>`;
	// dashed route
	b += `<path d="M ${x0 + 325} ${my + 725} L ${x0 + 325} ${my + 400} L ${x0 + 660} ${my + 400} L ${x0 + 660} ${my + 530} L ${x0 + 1160} ${my + 530}" fill="none" stroke="${MUST}" stroke-width="12" stroke-dasharray="26 16" stroke-linecap="round"/>`;
	const stops = [[x0 + 325, my + 725, '0', 'start'], [x0 + 660, my + 400, '1', 'Old sidewalk'], [x0 + 660, my + 530, '2', 'Glass skylights'], [x0 + 1160, my + 530, '3', 'Old bank vault']];
	stops.forEach(([sx, sy, n]) => {
		b += `<circle cx="${sx}" cy="${sy}" r="42" fill="${DARK}" stroke="#f6e3b0" stroke-width="6"/>`;
		b += t(sx, sy + 17, n === '0' ? 'S' : n, 48, { font: 'Georgia', weight: 700, fill: '#f6e3b0', anchor: 'middle' });
	});
	b += t(x0 + 710, my + 355, 'Old sidewalk', 42, { font: 'Georgia', weight: 700, fill: INK });
	b += t(x0 + 520, my + 630, 'Glass skylights', 38, { font: 'Georgia', weight: 700, fill: INK });
	b += t(x0 + 1160, my + 470, 'Old bank vault', 38, { font: 'Georgia', weight: 700, fill: INK, anchor: 'middle' });
	b += t(x0 + 325, my + 840, 'S = meeting corner', 40, { font: 'Georgia', fill: GREY, anchor: 'start' });
	b += t(L, my + 960, 'Stops 1 to 3 are indoors. The tour ends at stop 3.', 38, { font: 'Georgia', fill: GREY, style: 'italic' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9d2c3') };
};
