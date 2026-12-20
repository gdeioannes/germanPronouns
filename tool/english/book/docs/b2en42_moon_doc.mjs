// A made-up newspaper page in the style of 1835 (paper, name and text invented; the story behind it is the course's Moon hoax).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#2a2118';
	const F = 'Georgia';
	let b = '';
	b += t(W / 2, 200, 'THE DAILY COMET', 120, { anchor: 'middle', font: F, weight: 700, fill: INK });
	b += `<line x1="100" y1="240" x2="${W - 100}" y2="240" stroke="${INK}" stroke-width="6"/>`;
	b += t(100, 290, 'New York, Tuesday, August 25, 1835', 32, { font: F, fill: INK });
	b += t(W - 100, 290, 'Price one cent', 32, { anchor: 'end', font: F, fill: INK });
	b += `<line x1="100" y1="315" x2="${W - 100}" y2="315" stroke="${INK}" stroke-width="2"/>`;
	b += t(W / 2, 430, 'GREAT ASTRONOMICAL NEWS', 70, { anchor: 'middle', font: F, weight: 700, fill: INK });
	b += t(W / 2, 500, 'A Wonderful Discovery on the Moon', 46, { anchor: 'middle', font: F, fill: INK });
	b += `<line x1="500" y1="540" x2="${W - 500}" y2="540" stroke="${INK}" stroke-width="2"/>`;
	const p = (y, s) => para(s, { x: 100, y, n: 62, size: 38, lh: 54, font: F, fill: INK }).svg;
	b += p(620, 'It is said that an English astronomer has built a very large telescope. The telescope is said to be at the Cape of Good Hope, far away at the end of Africa.');
	b += p(890, 'According to the report, he has seen lakes and forests on the Moon. He is said to have drawn many strange things there.');
	b += p(1110, 'We cannot yet say whether the report is true. The news came by a ship, and ships are slow. We print what we have heard, and our readers will judge for themselves.');
	b += p(1440, 'Many people in the city are already talking about the story. In the streets of New York, everybody asks: is it possible?');
	b += `<rect x="100" y="1660" width="${W - 200}" height="190" fill="none" stroke="${INK}" stroke-width="3"/>`;
	b += t(W / 2, 1730, 'MORE TOMORROW', 60, { anchor: 'middle', font: F, weight: 700, fill: INK });
	b += t(W / 2, 1800, 'Read the next part of the story in tomorrow\'s paper.', 36, { anchor: 'middle', font: F, fill: INK });
	b += t(W / 2, 2000, 'Printed and sold at the office of The Daily Comet, Nassau Street.', 30, { anchor: 'middle', font: F, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe3c4') };
};
