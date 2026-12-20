// A made-up page of a made-up school dictionary in the old style (title, entries and layout invented; the American and British spellings are the real ones).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#2a2118';
	const F = 'Georgia';
	let b = '';
	b += t(W / 2, 170, 'A SCHOOL DICTIONARY', 78, { anchor: 'middle', font: F, weight: 700, fill: INK, spacing: 4 });
	b += t(W / 2, 225, 'of the American Language', 40, { anchor: 'middle', font: F, style: 'italic', fill: INK });
	b += `<line x1="120" y1="262" x2="${W - 120}" y2="262" stroke="${INK}" stroke-width="5"/>`;
	b += `<line x1="120" y1="276" x2="${W - 120}" y2="276" stroke="${INK}" stroke-width="2"/>`;
	b += t(120, 330, 'C – W', 30, { font: F, fill: INK });
	b += t(W - 120, 330, 'Page 41', 30, { anchor: 'end', font: F, fill: INK });
	const entries = [
		["CEN'TER, n.", 'The middle point of anything.', 'In Great Britain written centre.'],
		["COL'OR, n.", 'The look of a thing to the eye, as red, blue or yellow.', 'In Great Britain written colour.'],
		['DEFENSE, n.', 'Protection from harm.', 'In Great Britain written defence.'],
		["THE'A-TER, n.", 'A house where plays are shown.', 'In Great Britain written theatre.'],
		["TRAV'EL-ER, n.", 'A person who goes on a journey.', 'In Great Britain written traveller.'],
		["WAG'ON, n.", 'A carriage with four wheels.', 'In Great Britain written waggon.']
	];
	let y = 440;
	for (const [word, def, note] of entries) {
		b += t(120, y, word, 52, { font: F, weight: 700, fill: INK });
		y += 62;
		b += para(def, { x: 160, y, n: 58, size: 40, lh: 54, font: F, fill: INK }).svg;
		y += 54;
		b += t(160, y, '[' + note + ']', 34, { font: F, style: 'italic', fill: '#5b4a36' });
		y += 130;
	}
	b += `<line x1="120" y1="2010" x2="${W - 120}" y2="2010" stroke="${INK}" stroke-width="2"/>`;
	b += t(W / 2, 2070, 'Printed in Hartford, for the use of schools', 32, { anchor: 'middle', font: F, style: 'italic', fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe3c4') };
};
