// A train ticket (made-up data).
export default (h) => {
	const W = 1600, H = 1500;
	const { t, HAND, INK } = h;
	let b = '';
	const navy = '#1b3a6b';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" rx="30" fill="#fffdf6" stroke="${navy}" stroke-width="8"/>`;
	b += `<rect x="60" y="60" width="${W - 120}" height="170" rx="30" fill="${navy}"/>`;
	b += `<rect x="60" y="170" width="${W - 120}" height="60" fill="${navy}"/>`;
	b += t(130, 175, 'RAIL EXPRESS', 90, { font: 'Arial', weight: 700, fill: '#ffffff', spacing: 6 });
	b += t(W - 130, 175, 'ONE WAY', 70, { anchor: 'end', font: 'Arial', weight: 700, fill: '#ffd966', spacing: 4 });
	const lab = (x, y, s) => t(x, y, s, 36, { font: 'Arial', weight: 700, fill: '#6b7a90', spacing: 3 });
	const val = (x, y, s, sz = 80) => t(x, y, s, sz, { font: 'Courier New', weight: 700, fill: '#14213d' });
	b += lab(130, 330, 'PASSENGER');
	b += val(130, 410, 'ANA MORALES');
	b += lab(130, 530, 'FROM');
	b += val(130, 610, 'CHICAGO');
	b += lab(830, 530, 'TO');
	b += val(830, 610, 'MILWAUKEE');
	b += `<line x1="100" y1="680" x2="${W - 100}" y2="680" stroke="${navy}" stroke-width="4" stroke-dasharray="14 12"/>`;
	b += lab(130, 770, 'DEPARTS');
	b += val(130, 850, '4:10 PM', 90);
	b += lab(630, 770, 'TRACK');
	b += val(630, 850, '9', 90);
	b += lab(930, 770, 'CAR');
	b += val(930, 850, '2', 90);
	b += lab(1170, 770, 'SEAT');
	b += val(1170, 850, '14B', 90);
	b += lab(130, 990, 'TRAIN');
	b += val(130, 1070, '329');
	b += lab(630, 990, 'FARE');
	b += val(630, 1070, '$27.00');
	// barcode
	let x = 130;
	const bars = [4, 2, 6, 2, 3, 5, 2, 4, 3, 2, 6, 3, 2, 4, 5, 2, 3, 6, 2, 4, 3, 5, 2, 2, 6, 3, 4, 2, 5, 3, 2, 4, 6, 2, 3, 5, 2, 4];
	bars.forEach((w, i) => { if (i % 2 === 0) b += `<rect x="${x}" y="1180" width="${w * 6}" height="170" fill="#14213d"/>`; x += w * 6; });
	b += t(W - 130, 1300, 'Show photo ID on board', 40, { anchor: 'end', font: 'Arial', fill: '#6b7a90' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9eef5') };
};
