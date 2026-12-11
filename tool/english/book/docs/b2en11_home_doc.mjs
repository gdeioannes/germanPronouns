// An apartment-for-rent listing (made up): portrait sheet.
export default (h) => {
	const W = 1000, H = 1400;
	const { t } = h;
	let b = '';
	b += `<rect x="0" y="0" width="${W}" height="230" fill="#d9a21b"/>`;
	b += t(W / 2, 135, 'FOR RENT', 130, { font: 'Georgia', weight: 900, fill: '#2b2113', anchor: 'middle', spacing: 8 });
	b += t(W / 2, 200, 'Sunny apartment in Brooklyn', 46, { font: 'Georgia', style: 'italic', fill: '#2b2113', anchor: 'middle' });
	const rows = [
		['2 bedrooms · 1 bathroom'],
		['Living room: sunny, with a balcony'],
		['Kitchen: refrigerator, microwave, stove'],
		['Bathroom: shower and bathtub'],
		['Next to the park'],
		['Home sweet home!']
	];
	let y = 340;
	rows.forEach(([line], i) => {
		b += `<circle cx="110" cy="${y - 16}" r="12" fill="#d9a21b"/>`;
		b += t(150, y, line, i === 5 ? 54 : 46, { font: 'Georgia', weight: i === 0 ? 700 : 400, style: i === 5 ? 'italic' : 'normal', fill: '#222' });
		y += 100;
	});
	b += `<rect x="110" y="${y + 20}" width="780" height="6" fill="#d9a21b"/>`;
	b += t(W / 2, y + 130, '$1,850 a month', 80, { font: 'Georgia', weight: 900, fill: '#b5532c', anchor: 'middle' });
	b += t(W / 2, y + 250, 'Call Mr. Davis', 62, { font: 'Georgia', weight: 700, fill: '#222', anchor: 'middle' });
	b += t(W / 2, y + 330, '555-0162', 80, { font: 'Georgia', weight: 700, fill: '#1d3f8f', anchor: 'middle', spacing: 4 });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf6e8') };
};
