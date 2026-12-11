// A page of a lab notebook (the scientist, the glue and the numbers are made up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	let b = '';
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#fdfcf5" stroke="#8a8670" stroke-width="4"/>`;
	for (let y = 260; y < H - 80; y += 68) b += `<line x1="41" y1="${y}" x2="${W - 41}" y2="${y}" stroke="#a9c3df" stroke-width="3"/>`;
	b += `<line x1="250" y1="41" x2="250" y2="${H - 41}" stroke="#d9707a" stroke-width="4"/>`;
	for (const y of [330, 1100, 1870]) b += `<circle cx="120" cy="${y}" r="26" fill="#d9d4c0" stroke="#8a8670" stroke-width="3"/>`;
	b += t(300, 140, 'Dr. Kim · Lab notebook', 64, { font: 'Georgia', weight: 700, fill: '#2b2b2b' });
	b += t(W - 90, 140, 'page 12', 52, { font: HAND, fill: INK, anchor: 'end' });
	b += t(300, 226, 'Tuesday, October 14', 54, { font: HAND, fill: INK });
	const L = [
		['9:00', ['I made a new glue.']],
		['9:20', ['I took two spoons of powder', 'and put it in the beaker.']],
		['9:40', ['I put the glue on a card.']],
		['9:45', ['Result: the card stayed on the wall', 'for 5 seconds. Then it came off!', 'The glue was weak. My mistake?']],
		['10:30', ['Ben told me a story about a', 'weak glue. I wrote down a new idea.']],
		['11:15', ['We bought yellow paper', 'and made 20 sticky notes.']],
		['11:45', ['They stay on the wall, and', 'they come off! It worked!']]
	];
	let y = 322;
	for (const [time, lines] of L) {
		b += t(280, y, time, 50, { font: HAND, fill: '#7a1f1f', weight: 700 });
		lines.forEach((s, i) => {
			b += t(510, y + i * 68, s, 50, { font: HAND, fill: INK });
		});
		y += lines.length * 68 + 68;
	}
	// a coffee ring and a small drawing of a test tube
	b += `<circle cx="1230" cy="1860" r="105" fill="none" stroke="#b7865a" stroke-width="10" opacity="0.35"/>`;
	b += `<rect x="1360" y="1560" width="60" height="260" rx="28" fill="none" stroke="${INK}" stroke-width="5"/>`;
	b += `<rect x="1366" y="1680" width="48" height="134" rx="22" fill="#9bc3e6" opacity="0.7"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e4e0d0') };
};
