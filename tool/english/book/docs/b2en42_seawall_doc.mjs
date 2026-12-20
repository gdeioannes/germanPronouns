// A made-up city engineering report page (engineer's name and date invented; the wall facts follow the course text on Galveston).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#26302b';
	const F = 'Georgia';
	const S = 'Arial';
	let b = '';
	b += `<rect x="90" y="90" width="${W - 180}" height="170" fill="#4a6b57"/>`;
	b += t(W / 2, 165, 'CITY OF GALVESTON · ENGINEERING DEPARTMENT', 44, { anchor: 'middle', font: S, weight: 700, fill: '#ffffff', spacing: 2 });
	b += t(W / 2, 225, 'Report on the Seawall and the Raised Ground', 40, { anchor: 'middle', font: F, fill: '#e6efe9' });
	b += t(120, 330, 'Prepared by: R. Alvarez, city engineer', 34, { font: S, fill: INK });
	b += t(120, 380, 'Date: April 2026', 34, { font: S, fill: INK });
	b += `<line x1="120" y1="415" x2="${W - 120}" y2="415" stroke="${INK}" stroke-width="2"/>`;
	let y = 490;
	const head = (txt) => { b += t(120, y, txt, 46, { font: S, weight: 700, fill: '#4a6b57' }); y += 30; };
	const p = (txt) => { const r = para(txt, { x: 120, y: y + 40, n: 68, size: 36, lh: 52, font: F, fill: INK }); b += r.svg; y = r.y + 40; };
	head('1. Introduction');
	p('This report looks at the seawall and at the raising of the ground. It was written for the city council.');
	y += 30;
	head('2. Findings');
	const finds = [
		'The wall is 17 feet high. Construction began in 1902.',
		'According to city records, about 2,000 buildings were lifted.',
		'About 500 city blocks were raised. The work ended in 1911.',
		'In 1915 the wall and the higher ground held.'
	];
	finds.forEach((f, i) => {
		const r = para(f, { x: 190, y: y + 40, n: 60, size: 36, lh: 52, font: F, fill: INK });
		b += t(120, y + 40, `${i + 1}.`, 36, { font: S, weight: 700, fill: '#4a6b57' });
		b += r.svg;
		y = r.y + 30;
	});
	y += 40;
	head('3. Recommendation');
	p('I recommend that the city inspect the wall every year and publish the results.');
	b += `<line x1="120" y1="2040" x2="620" y2="2040" stroke="${INK}" stroke-width="2"/>`;
	b += t(120, 2090, 'R. Alvarez, city engineer', 32, { font: S, fill: INK });
	b += t(W - 120, 2090, 'Page 1 of 1', 32, { anchor: 'end', font: S, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf9f2') };
};
