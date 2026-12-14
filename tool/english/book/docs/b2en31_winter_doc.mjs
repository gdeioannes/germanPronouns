// A city snow-emergency notice (made-up city, rules, fee and phone number).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	let b = '';
	b += `<rect x="90" y="80" width="1420" height="2040" rx="30" fill="#fffef8" stroke="#1d3f6b" stroke-width="10"/>`;
	b += `<rect x="90" y="80" width="1420" height="330" rx="30" fill="#c0392b"/><rect x="90" y="330" width="1420" height="80" fill="#c0392b"/>`;
	b += t(W / 2, 190, 'CITY OF NORTH LAKE', 56, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 6 });
	b += t(W / 2, 330, 'SNOW EMERGENCY', 118, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(W / 2, 520, 'Starts tonight at 9 p.m.', 84, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#1d3f6b' });
	b += t(W / 2, 610, 'Ends tomorrow at 8 a.m.', 70, { anchor: 'middle', font: 'Arial', fill: '#1d3f6b' });
	b += `<line x1="180" y1="670" x2="1420" y2="670" stroke="#1d3f6b" stroke-width="5"/>`;
	const rules = [
		['1', 'Do not park on the street from 9 p.m. to 8 a.m.'],
		['2', 'Cars left on the street will be towed. To get your car back, you pay $150.'],
		['3', 'City garages are free from 6 p.m. to 8 a.m.'],
		['4', 'Shovel your sidewalk by 6 p.m. tomorrow.']
	];
	rules.forEach(([n, s], i) => {
		const y = 790 + i * 280;
		b += `<circle cx="230" cy="${y}" r="52" fill="#1d3f6b"/>`;
		b += t(230, y + 24, n, 70, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' });
		b += para(s, { x: 330, y: y - 14, n: 36, size: 56, lh: 76, font: 'Arial', fill: '#222' }).svg;
	});
	b += `<line x1="180" y1="1920" x2="1420" y2="1920" stroke="#1d3f6b" stroke-width="5"/>`;
	b += t(W / 2, 2020, 'Questions? Call 555-0173', 64, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#c0392b' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dfe7ef') };
};
