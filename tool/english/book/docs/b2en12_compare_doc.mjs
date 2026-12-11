// A fact card: Alaska and Texas side by side (rounded numbers from the 2020 census and the state high points).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INKB = '#2b2b2b';
	const A = '#2f6f9a', T = '#b5472a';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="${INKB}" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="190" fill="#5b8a5a"/>`;
	b += t(W / 2, 192, 'FACT CARD', 112, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 5 });
	b += t(W / 2, 250, 'Two big states', 46, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#e3f0e0' });

	const x0 = 130, w = W - 260, colW = w / 2, y0 = 320;
	b += `<rect x="${x0}" y="${y0}" width="${colW - 6}" height="120" rx="14" fill="${A}"/>`;
	b += `<rect x="${x0 + colW + 6}" y="${y0}" width="${colW - 6}" height="120" rx="14" fill="${T}"/>`;
	b += t(x0 + colW / 2, y0 + 82, 'ALASKA', 74, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(x0 + colW * 1.5, y0 + 82, 'TEXAS', 74, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });

	const rows = [
		['NICKNAME', 'The Last Frontier', 'The Lone Star State'],
		['CAPITAL', 'Juneau', 'Austin'],
		['BIGGEST CITY', 'Anchorage', 'Houston'],
		['AREA', 'about 665,000 square miles', 'about 269,000 square miles'],
		['PEOPLE (2020)', 'about 730,000', 'about 29 million'],
		['HIGHEST MOUNTAIN', 'Denali: 20,310 feet', 'Guadalupe Peak: 8,751 feet']
	];
	const rh = 262;
	rows.forEach((r, i) => {
		const y = y0 + 150 + i * rh;
		b += `<rect x="${x0}" y="${y}" width="${w}" height="${rh - 20}" rx="14" fill="${i % 2 ? '#f4efe0' : '#ece6d2'}"/>`;
		b += `<line x1="${W / 2}" y1="${y + 80}" x2="${W / 2}" y2="${y + rh - 40}" stroke="#fffdf6" stroke-width="8"/>`;
		b += t(W / 2, y + 52, r[0], 36, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#666', spacing: 4 });
		const big = r[1].length > 20 || r[2].length > 20;
		const fs = big ? 40 : 56;
		b += t(x0 + colW / 2, y + 140, r[1], fs, { anchor: 'middle', font: 'Georgia', weight: 700, fill: A });
		b += t(x0 + colW * 1.5, y + 140, r[2], fs, { anchor: 'middle', font: 'Georgia', weight: 700, fill: T });
	});
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
