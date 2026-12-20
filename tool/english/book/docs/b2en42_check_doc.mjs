// A made-up fact-check card of a made-up local paper (paper, people and numbers invented; the story is the one of the course's newsroom text).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1d2230';
	const NAVY = '#1f3a5f';
	let b = '';
	b += `<rect x="0" y="0" width="${W}" height="200" fill="${NAVY}"/>`;
	b += t(100, 115, 'THE PRAIRIE COURIER', 72, { font: 'Georgia', weight: 700, fill: '#f6f1e4' });
	b += t(100, 165, 'Kansas City  ·  Fact check', 34, { font: 'Arial', fill: '#cfd8e6' });
	b += t(100, 320, 'THE CLAIM', 32, { font: 'Arial', weight: 700, fill: '#5a6677', spacing: 3 });
	b += para('"Buses will stop taking cash on Monday."', { x: 100, y: 390, n: 40, size: 58, lh: 76, font: 'Georgia', weight: 700, fill: INK }).svg;
	b += t(100, 580, 'Shared as a post with a photo of a card reader. The post has no name on it.', 34, { font: 'Georgia', fill: INK });
	// verdict
	b += `<rect x="100" y="660" width="${W - 200}" height="190" fill="#fbe9d9" stroke="#c24d1d" stroke-width="6"/>`;
	b += t(150, 730, 'VERDICT', 32, { font: 'Arial', weight: 700, fill: '#7a3a14', spacing: 3 });
	b += t(150, 810, 'Mostly false', 84, { font: 'Georgia', weight: 700, fill: '#c24d1d' });
	b += t(100, 940, 'WHAT WE CHECKED', 32, { font: 'Arial', weight: 700, fill: '#5a6677', spacing: 3 });
	const items = [
		['The transit office.', 'A spokesperson said cash will still be accepted on every route.'],
		['A bus driver.', '"As far as I know, nothing changes," he told us.'],
		['The test.', 'The city is trying cards on two routes. This may be where the rumor began.'],
		['The source.', 'The author of the post is unknown.']
	];
	let y = 1010;
	for (const [a, d] of items) {
		b += `<circle cx="120" cy="${y - 12}" r="10" fill="${NAVY}"/>`;
		b += t(150, y, a, 38, { font: 'Georgia', weight: 700, fill: INK });
		b += para(d, { x: 150, y: y + 52, n: 58, size: 36, lh: 50, font: 'Georgia', fill: INK }).svg;
		y += 200;
	}
	b += `<line x1="100" y1="1860" x2="${W - 100}" y2="1860" stroke="${INK}" stroke-width="2"/>`;
	b += para('Corrections: if the city changes its plan, we will update this card.', { x: 100, y: 1920, n: 70, size: 34, lh: 48, font: 'Georgia', fill: INK }).svg;
	b += t(100, 2050, 'Updated Thursday, 4:30 p.m.  ·  Edited by Dana', 30, { font: 'Arial', fill: '#5a6677' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ef') };
};
