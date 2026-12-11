// A park entrance sign (made up): landscape, brown board with cream letters.
export default (h) => {
	const W = 1500, H = 1000;
	const { t } = h;
	const BROWN = '#5b3a22', CREAM = '#f6ead0', GOLD = '#e0b050';
	let b = '';
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" rx="26" fill="${BROWN}"/>`;
	b += `<rect x="64" y="64" width="${W - 128}" height="${H - 128}" rx="16" fill="none" stroke="${GOLD}" stroke-width="5"/>`;
	b += t(W / 2, 170, 'WELCOME TO', 50, { font: 'Georgia', weight: 700, fill: GOLD, anchor: 'middle', spacing: 10 });
	b += t(W / 2, 270, 'GRAND CANYON', 104, { font: 'Georgia', weight: 900, fill: CREAM, anchor: 'middle', spacing: 4 });
	b += t(W / 2, 330, 'NATIONAL PARK', 50, { font: 'Georgia', weight: 700, fill: CREAM, anchor: 'middle', spacing: 12 });
	b += `<rect x="200" y="360" width="1100" height="4" fill="${GOLD}"/>`;
	const rows = [
		['Car', '$35'],
		['Motorcycle', '$30'],
		['On foot or by bike', '$20'],
		['Children under 16', 'FREE'],
		['Annual pass', '$70']
	];
	let y = 435;
	for (const [k, v] of rows) {
		b += t(250, y, k, 52, { font: 'Georgia', fill: CREAM });
		b += t(1250, y, v, 52, { font: 'Georgia', weight: 900, fill: GOLD, anchor: 'end' });
		y += 66;
	}
	b += `<rect x="200" y="${y - 40}" width="1100" height="4" fill="${GOLD}"/>`;
	b += t(250, y + 20, 'Your ticket is good for 7 days.', 40, { font: 'Georgia', style: 'italic', fill: CREAM });
	b += t(250, y + 70, 'Established 1919 · Elevation about 7,000 feet · Speed limit 25', 34, { font: 'Georgia', fill: CREAM });
	b += t(W / 2, H - 90, 'Example sign made for this book', 28, { font: 'Georgia', style: 'italic', fill: GOLD, anchor: 'middle' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#9a8a73') };
};
