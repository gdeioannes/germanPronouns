// A family screen-time agreement, written on a kitchen table. The family and the rules are made up.
export default (h) => {
	const W = 1400, H = 1900;
	const { t, para, HAND } = h;
	const INK = '#1d3f8f', DARK = '#26221c';
	let b = `<rect width="${W}" height="${H}" fill="#fbf7ea"/>`;
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="none" stroke="#c0452e" stroke-width="8" rx="20"/>`;
	b += t(W / 2, 220, 'THE PARKER FAMILY', 88, { anchor: 'middle', font: 'Georgia', weight: 700, fill: DARK });
	b += t(W / 2, 320, 'SCREEN AGREEMENT', 88, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#c0452e' });
	b += t(W / 2, 400, 'Our house, our rules', 46, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: DARK });
	b += `<line x1="140" y1="440" x2="${W - 140}" y2="440" stroke="${DARK}" stroke-width="4"/>`;
	const rules = [
		['School days: one hour of games or videos, after homework.'],
		['Weekends: two hours a day.'],
		['No phones or tablets in bedrooms. Chargers stay in the kitchen.'],
		['No screens at dinner.'],
		['Jake backs up his homework every Friday.'],
		['Friday night is family game night.']
	];
	rules.forEach(([txt], i) => {
		const y = 560 + i * 170;
		b += `<circle cx="210" cy="${y - 14}" r="46" fill="#c0452e"/>`;
		b += t(210, y + 8, String(i + 1), 56, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fbf7ea' });
		b += para(txt, { x: 300, y: y - 14, n: 42, size: 44, lh: 60, font: 'Georgia', fill: DARK }).svg;
	});
	b += `<line x1="140" y1="1580" x2="${W - 140}" y2="1580" stroke="${DARK}" stroke-width="3" stroke-dasharray="14 10"/>`;
	b += t(140, 1650, 'Signed:', 40, { font: 'Georgia', style: 'italic', fill: DARK });
	b += t(300, 1650, 'Jake Parker', 50, { font: HAND, fill: INK });
	b += t(700, 1650, 'Dana Parker', 50, { font: HAND, fill: INK });
	b += t(300, 1730, 'Mike Parker', 50, { font: HAND, fill: INK });
	b += t(700, 1730, 'Date: September 3', 40, { font: 'Georgia', fill: DARK });
	b += t(140, 1820, 'We will read this again in January.', 40, { font: 'Georgia', style: 'italic', fill: DARK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf7ea') };
};
