// A letters page of a small-town paper. The paper, the people and the numbers are made up.
export default (h) => {
	const W = 1500, H = 2060;
	const { t, para } = h;
	const INK = '#1e1b16';
	let b = `<rect width="${W}" height="${H}" fill="#efe6cf"/>`;
	const x0 = 90, x1 = 1410;
	b += t(W / 2, 190, 'THE ELMBROOK COURIER', 100, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="${x0}" y1="226" x2="${x1}" y2="226" stroke="${INK}" stroke-width="8"/>`;
	b += `<line x1="${x0}" y1="240" x2="${x1}" y2="240" stroke="${INK}" stroke-width="3"/>`;
	b += t(W / 2, 292, 'ELMBROOK, VERMONT · THURSDAY', 28, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK, spacing: 2 });
	b += `<line x1="${x0}" y1="314" x2="${x1}" y2="314" stroke="${INK}" stroke-width="3"/>`;
	b += t(W / 2, 410, 'LETTERS TO THE EDITOR', 72, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(W / 2, 500, 'Should the library close on Sundays?', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', weight: 700, fill: INK });
	b += `<line x1="${x0}" y1="540" x2="${x1}" y2="540" stroke="${INK}" stroke-width="6"/>`;
	const cw = 420, gap = 30;
	const cols = [
		['KEEP IT OPEN', 'Although the town needs to save money, closing the library on Sundays is a mistake. Despite the snow, about 40 people came every Sunday last winter. My children do their homework there, and so do their friends. A library is not a shop. It should not close when people have time to read.', 'Dale Rowe, Pine Road'],
		['A BETTER IDEA', 'I understand that many people like Sundays at the library. However, opening on Sundays costs $4,000 a year, whereas only about ten people came in the summer. I would open on Wednesday evenings instead. That would cost the same, and more people could come after work.', 'Nina Park, Mill Road'],
		['A STUDENT SAYS', 'My friends and I study at the library every Sunday. Neither of us has a quiet room at home. I know the town has to save money, but I think the library should close on Mondays instead. Nobody comes on Mondays. Please ask the students before you decide.', 'Sam Ortiz, student']
	];
	cols.forEach(([head, body, by], i) => {
		const x = x0 + i * (cw + gap);
		b += t(x, 610, head, 38, { font: 'Georgia', weight: 700, fill: INK, spacing: 2 });
		b += `<line x1="${x}" y1="632" x2="${x + cw}" y2="632" stroke="${INK}" stroke-width="3"/>`;
		b += para(body, { x, y: 690, n: 21, size: 38, lh: 56, font: 'Georgia', fill: INK }).svg;
		b += t(x, 1600, by, 34, { font: 'Georgia', style: 'italic', weight: 700, fill: INK });
		if (i < 2) b += `<line x1="${x + cw + gap / 2}" y1="580" x2="${x + cw + gap / 2}" y2="1640" stroke="${INK}" stroke-width="2"/>`;
	});
	b += `<rect x="${x0}" y="1710" width="${x1 - x0}" height="300" fill="none" stroke="${INK}" stroke-width="4"/>`;
	b += t(W / 2, 1778, 'WRITE TO US', 44, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK, spacing: 3 });
	b += para('Send your letter to The Elmbrook Courier, 12 Main Street. Letters must have fewer than 150 words and must reach us by Wednesday at 5 p.m. We read every letter. Phone: 555-0162.', { x: x0 + 40, y: 1840, n: 62, size: 36, lh: 54, font: 'Georgia', fill: INK }).svg;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe6cf') };
};
