// A newspaper page in the style of January 1919. The paper, its name and the text are made up;
// the facts are the ones of the Boston molasses flood (see the course reading).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1e1b16';
	let b = '';
	b += `<rect width="${W}" height="${H}" fill="#e6dbbf"/>`;
	const x0 = 110, x1 = 1490;
	// masthead
	b += t(W / 2, 200, 'THE EVENING LANTERN', 104, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="${x0}" y1="240" x2="${x1}" y2="240" stroke="${INK}" stroke-width="8"/>`;
	b += `<line x1="${x0}" y1="254" x2="${x1}" y2="254" stroke="${INK}" stroke-width="3"/>`;
	b += t(x0, 306, 'VOL. XLII', 28, { font: 'Georgia', weight: 700, fill: INK });
	b += t(W / 2, 306, 'BOSTON, FRIDAY, JANUARY 17, 1919', 28, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(x1, 306, 'PRICE TWO CENTS', 28, { anchor: 'end', font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="${x0}" y1="326" x2="${x1}" y2="326" stroke="${INK}" stroke-width="3"/>`;
	// headline
	b += t(W / 2, 470, 'WAVE OF MOLASSES', 118, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(W / 2, 620, 'SWEEPS NORTH END', 118, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="${x0}" y1="670" x2="${x1}" y2="670" stroke="${INK}" stroke-width="3"/>`;
	b += t(W / 2, 744, 'Huge Tank Bursts Near the Harbor', 62, { anchor: 'middle', font: 'Georgia', style: 'italic', weight: 700, fill: INK });
	b += t(W / 2, 826, 'TWENTY-ONE DEAD, ABOUT 150 HURT', 62, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="${x0}" y1="870" x2="${x1}" y2="870" stroke="${INK}" stroke-width="8"/>`;
	// columns
	const cw = 440, gap = 30;
	const cols = [
		['A LOUD SOUND', 'BOSTON, Jan. 17. A loud sound was heard across the North End shortly after noon on Wednesday. A huge tank of molasses had burst. A wave of molasses, perhaps twenty-five feet high, rushed down the street at about thirty-five miles an hour. Buildings were pushed off their foundations, and part of the elevated railway was damaged.'],
		['THE RESCUE', 'Police, firemen, soldiers and sailors were sent to the scene at once. The work was made difficult by the sticky mass. The injured have been taken to hospitals. The streets are being cleaned with salt water, which is pumped from fireboats in the harbor. Rescue work will continue until night.'],
		['THE TANK', 'The tank had been built in 1915 to store molasses. It belonged to a company that made industrial alcohol. About 2.3 million gallons had been stored in it. The company says the tank had been damaged by a bomb. Many people are asking why it burst.']
	];
	cols.forEach(([head, body], i) => {
		const x = x0 + i * (cw + gap);
		b += t(x, 940, head, 40, { font: 'Georgia', weight: 700, fill: INK, spacing: 2 });
		b += `<line x1="${x}" y1="962" x2="${x + cw}" y2="962" stroke="${INK}" stroke-width="3"/>`;
		b += para(body, { x, y: 1022, n: 22, size: 40, lh: 58, font: 'Georgia', fill: INK }).svg;
		if (i < 2) b += `<line x1="${x + cw + gap / 2}" y1="925" x2="${x + cw + gap / 2}" y2="1960" stroke="${INK}" stroke-width="2"/>`;
	});
	b += t(x1, 2000, '(Continued on page 3)', 32, { anchor: 'end', font: 'Georgia', style: 'italic', fill: INK });
	b += `<line x1="${x0}" y1="2040" x2="${x1}" y2="2040" stroke="${INK}" stroke-width="3"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e6dbbf') };
};
