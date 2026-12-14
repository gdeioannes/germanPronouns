// A museum timeline panel about the lost colony (made-up museum; the dates and facts are the ones of John White's report).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const CREAM = '#f3ead2';
	const GOLD = '#d9b45a';
	let b = '';
	b += `<rect width="${W}" height="${H}" fill="#1f3a34"/>`;
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="none" stroke="${GOLD}" stroke-width="6"/>`;
	b += `<rect x="80" y="80" width="${W - 160}" height="${H - 160}" fill="none" stroke="${GOLD}" stroke-width="2"/>`;
	b += t(W / 2, 200, 'THE LOST COLONY OF ROANOKE', 72, { anchor: 'middle', font: 'Georgia', weight: 700, fill: CREAM });
	b += t(W / 2, 268, 'A timeline  ·  Harbor View Museum', 40, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: GOLD });
	b += `<line x1="160" y1="310" x2="${W - 160}" y2="310" stroke="${GOLD}" stroke-width="4"/>`;
	const items = [
		['1587', 'About 115 English men, women and children settle on Roanoke Island. John White is their leader.'],
		['1587', 'Virginia Dare is born, the first child of English parents born in the Americas.'],
		['1587', 'White sails back to England for supplies.'],
		['The years of waiting', 'England is at war with Spain. Every ship is needed.'],
		['August 1590', 'White returns. The colony is empty. He reports that the houses have been taken down.'],
		['August 1590', 'The word CROATOAN is carved on a post. There is no cross.'],
		['August 1590', 'Bad weather forces White\'s ships to return to England.'],
		['Today', 'Nobody knows what happened to the colonists.']
	];
	const lx = 560;
	b += `<line x1="${lx}" y1="380" x2="${lx}" y2="2040" stroke="${GOLD}" stroke-width="6"/>`;
	items.forEach(([date, text], i) => {
		const y = 440 + i * 205;
		b += `<circle cx="${lx}" cy="${y - 14}" r="16" fill="${GOLD}"/>`;
		b += t(lx - 40, y, date, date.length > 12 ? 36 : 46, { anchor: 'end', font: 'Georgia', weight: 700, fill: GOLD });
		b += para(text, { x: lx + 50, y, n: 36, size: 40, lh: 52, font: 'Georgia', fill: CREAM }).svg;
	});
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#1f3a34') };
};
