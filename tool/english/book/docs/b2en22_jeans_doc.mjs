// A care label sewn into a pair of jeans (made-up size and wording).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INK = '#1f2a44';
	let b = '';
	// denim background
	b += `<rect x="0" y="0" width="${W}" height="${H}" fill="#3d5f8f"/>`;
	for (let i = -H; i < W; i += 14) b += `<line x1="${i}" y1="0" x2="${i + H}" y2="${H}" stroke="#4a6fa3" stroke-width="5" opacity="0.55"/>`;
	// stitched seam
	b += `<line x1="120" y1="60" x2="120" y2="${H - 60}" stroke="#e0a43a" stroke-width="9" stroke-dasharray="34 18"/>`;
	b += `<line x1="1480" y1="60" x2="1480" y2="${H - 60}" stroke="#e0a43a" stroke-width="9" stroke-dasharray="34 18"/>`;
	// the label
	const x0 = 250, x1 = 1350, y0 = 150, y1 = 2050;
	b += `<rect x="${x0 + 14}" y="${y0 + 16}" width="${x1 - x0}" height="${y1 - y0}" fill="#0004"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#f6f1e2"/>`;
	b += `<rect x="${x0 + 28}" y="${y0 + 28}" width="${x1 - x0 - 56}" height="${y1 - y0 - 56}" fill="none" stroke="#b9ae93" stroke-width="5" stroke-dasharray="18 12"/>`;
	const cx = (x0 + x1) / 2;
	b += t(cx, 330, 'MADE IN THE U.S.A.', 74, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 3 });
	b += `<line x1="${x0 + 90}" y1="390" x2="${x1 - 90}" y2="390" stroke="${INK}" stroke-width="5"/>`;
	b += t(cx, 490, 'Jeans · Size 32 x 32', 60, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(cx, 590, '100% cotton', 60, { anchor: 'middle', font: 'Georgia', fill: INK });
	b += t(cx, 690, 'Lot 4417 · Made in March', 52, { anchor: 'middle', font: 'Georgia', fill: INK });
	b += `<line x1="${x0 + 90}" y1="770" x2="${x1 - 90}" y2="770" stroke="${INK}" stroke-width="5"/>`;
	b += t(cx, 860, 'HOW TO WASH', 62, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 4 });
	const rows = [
		['Machine wash cold', 'tub'],
		['Wash inside out', 'tub'],
		['Do not bleach', 'tri'],
		['Tumble dry low', 'dry'],
		['Iron on low heat', 'iron']
	];
	const sym = (kind, x, y) => {
		const s = 'stroke="#1f2a44" stroke-width="7" fill="none" stroke-linejoin="round"';
		if (kind === 'tub') return `<path d="M${x - 46} ${y - 24} L${x + 46} ${y - 24} L${x + 34} ${y + 36} L${x - 34} ${y + 36} Z" ${s}/><path d="M${x - 40} ${y - 6} q10 -12 20 0 t20 0 t20 0" ${s}/>`;
		if (kind === 'tri') return `<path d="M${x} ${y - 44} L${x + 46} ${y + 36} L${x - 46} ${y + 36} Z" ${s}/><path d="M${x - 46} ${y - 44} L${x + 46} ${y + 36} M${x + 46} ${y - 44} L${x - 46} ${y + 36}" ${s}/>`;
		if (kind === 'dry') return `<rect x="${x - 44}" y="${y - 44}" width="88" height="88" ${s}/><circle cx="${x}" cy="${y}" r="30" ${s}/><circle cx="${x}" cy="${y}" r="6" fill="#1f2a44"/>`;
		return `<path d="M${x - 46} ${y + 34} L${x + 46} ${y + 34} L${x + 46} ${y + 2} Q${x + 30} ${y - 40} ${x - 10} ${y - 40} L${x - 46} ${y + 34}" ${s}/><circle cx="${x}" cy="${y + 12}" r="6" fill="#1f2a44"/>`;
	};
	rows.forEach(([txt, k], i) => {
		const y = 990 + i * 150;
		b += sym(k, x0 + 150, y);
		b += t(x0 + 260, y + 20, txt, 56, { font: 'Georgia', fill: INK });
	});
	b += `<line x1="${x0 + 90}" y1="1760" x2="${x1 - 90}" y2="1760" stroke="${INK}" stroke-width="5"/>`;
	b += t(cx, 1860, 'Colors may fade.', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: INK });
	b += t(cx, 1950, 'Please keep this label.', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#2f4c75') };
};
