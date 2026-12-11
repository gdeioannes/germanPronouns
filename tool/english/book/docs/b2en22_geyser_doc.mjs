// A park safety sign (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const CREAM = '#f3e9cf', BROWN = '#4a2f1b';
	let b = `<rect x="0" y="0" width="${W}" height="${H}" fill="#cfc8b8"/>`;
	b += `<rect x="80" y="80" width="${W - 160}" height="${H - 160}" rx="40" fill="${BROWN}"/>`;
	b += `<rect x="115" y="115" width="${W - 230}" height="${H - 230}" rx="26" fill="none" stroke="${CREAM}" stroke-width="8"/>`;
	b += t(W / 2, 270, 'STAY SAFE', 150, { anchor: 'middle', font: 'Arial', weight: 700, fill: CREAM, spacing: 6 });
	b += t(W / 2, 360, 'in the geyser basin', 64, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: CREAM });
	const rows = [
		['stay', 'STAY ON THE BOARDWALK', 'The ground is thin. The water under it is very hot.'],
		['pet', 'NO PETS', 'Keep your pet in the car.'],
		['dist', 'KEEP YOUR DISTANCE', 'Stay 25 yards from animals. Stay 100 yards from bears and wolves.'],
		['touch', "DON'T TOUCH THE WATER", 'It is hot. Please follow the warning signs.'],
		['help', 'EMERGENCY?', 'Call 911 or go to the ranger station.']
	];
	let y = 440;
	const icon = (kind, cx, cy) => {
		let s = `<circle cx="${cx}" cy="${cy}" r="80" fill="${CREAM}"/>`;
		const k = '#9b2d2d';
		if (kind === 'stay') s += `<rect x="${cx - 52}" y="${cy + 8}" width="104" height="14" fill="${BROWN}"/>` + [-40, 0, 40].map((d) => `<rect x="${cx + d - 5}" y="${cy + 22}" width="10" height="30" fill="${BROWN}"/>`).join('') + `<circle cx="${cx}" cy="${cy - 30}" r="14" fill="${BROWN}"/><rect x="${cx - 10}" y="${cy - 14}" width="20" height="26" fill="${BROWN}"/>`;
		if (kind === 'pet') s += `<ellipse cx="${cx}" cy="${cy + 14}" rx="30" ry="24" fill="${BROWN}"/>` + [[-34, -16], [-12, -34], [12, -34], [34, -16]].map(([dx, dy]) => `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="10" ry="14" fill="${BROWN}"/>`).join('') + `<line x1="${cx - 66}" y1="${cy + 66}" x2="${cx + 66}" y2="${cy - 66}" stroke="${k}" stroke-width="14"/>`;
		if (kind === 'dist') s += `<path d="M ${cx - 55} ${cy} L ${cx + 55} ${cy} M ${cx - 55} ${cy} l 22 -18 M ${cx - 55} ${cy} l 22 18 M ${cx + 55} ${cy} l -22 -18 M ${cx + 55} ${cy} l -22 18" stroke="${BROWN}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
		if (kind === 'touch') s += `<path d="M ${cx - 20} ${cy + 40} L ${cx - 20} ${cy - 20} L ${cx - 8} ${cy - 20} L ${cx - 8} ${cy - 40} L ${cx + 6} ${cy - 40} L ${cx + 6} ${cy - 20} L ${cx + 30} ${cy - 20} L ${cx + 30} ${cy + 40} Z" fill="${BROWN}"/><line x1="${cx - 66}" y1="${cy + 66}" x2="${cx + 66}" y2="${cy - 66}" stroke="${k}" stroke-width="14"/>`;
		if (kind === 'help') s += `<rect x="${cx - 14}" y="${cy - 52}" width="28" height="104" fill="${k}"/><rect x="${cx - 52}" y="${cy - 14}" width="104" height="28" fill="${k}"/>`;
		return s;
	};
	for (const [kind, head, text] of rows) {
		b += icon(kind, 290, y + 100);
		b += t(430, y + 70, head, 70, { font: 'Arial', weight: 700, fill: CREAM });
		const p = para(text, { x: 430, y: y + 140, n: 36, size: 52, fill: CREAM, font: 'Georgia', lh: 66 });
		b += p.svg;
		y += 305;
	}
	b += t(W / 2, H - 150, 'Thank you for keeping the park safe.', 50, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: CREAM });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cfc8b8') };
};
