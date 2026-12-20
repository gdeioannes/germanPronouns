// A made-up newspaper opinion page (paper, writer and survey invented; nothing here is a real fact about Bisbee).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1f2630';
	const F = 'Georgia';
	const S = 'Arial';
	let b = '';
	b += t(W / 2, 200, 'The Copper Hill Gazette', 92, { anchor: 'middle', font: F, weight: 700, fill: INK });
	b += `<line x1="120" y1="240" x2="${W - 120}" y2="240" stroke="${INK}" stroke-width="5"/>`;
	b += `<line x1="120" y1="254" x2="${W - 120}" y2="254" stroke="${INK}" stroke-width="2"/>`;
	b += t(120, 310, 'Sunday edition', 30, { font: S, fill: INK });
	b += t(W - 120, 310, 'OPINION', 34, { anchor: 'end', font: S, weight: 700, fill: '#2c5282', spacing: 4 });
	b += t(120, 440, 'EDITORIAL', 36, { font: S, weight: 700, fill: '#2c5282', spacing: 3 });
	b += t(120, 540, 'What this town needs:', 76, { font: F, weight: 700, fill: INK });
	b += t(120, 630, 'a late bus', 76, { font: F, weight: 700, fill: INK });
	b += t(120, 700, 'By Ana Morales, guest writer', 34, { font: S, fill: '#4a5560' });
	b += `<line x1="120" y1="735" x2="${W - 120}" y2="735" stroke="${INK}" stroke-width="2"/>`;
	let y = 800;
	const paras = [
		'This town is made of hills and stairs. For people who work late, the walk home is long and dark. What this town needs is a late bus.',
		'The need is real. According to a class survey of 40 residents, 31 sometimes walk home after nine p.m., and only a few said they felt safe. This suggests that many people would use a bus after nine.',
		'Admittedly, a late bus costs money. However, a six-month trial would show the real number. As for the people who say nobody would ride it, the survey says otherwise.',
		'On the whole, a late bus is a small price for a safer town. I urge the council to try it for six months.'
	];
	for (const p of paras) {
		const r = para(p, { x: 120, y: y + 20, n: 62, size: 38, lh: 56, font: F, fill: INK });
		b += r.svg;
		y = r.y + 50;
	}
	b += `<rect x="120" y="${y + 40}" width="${W - 240}" height="230" fill="#eef1f5" stroke="${INK}" stroke-width="2"/>`;
	b += t(150, y + 100, 'Letters to the editor', 34, { font: S, weight: 700, fill: '#2c5282' });
	b += para('Do you agree? Write to us. Letters should be short and respectful, and must include your name.', { x: 150, y: y + 150, n: 74, size: 32, lh: 46, font: F, fill: INK }).svg;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbfaf6') };
};
