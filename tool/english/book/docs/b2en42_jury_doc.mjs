// A made-up jury summons (county, person, numbers and dates invented; the form is typical of an American summons).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1f2630';
	const F = 'Arial';
	let b = '';
	b += `<rect x="90" y="90" width="${W - 180}" height="170" fill="#2f4f3f"/>`;
	b += t(W / 2, 175, 'SUMMONS FOR JURY SERVICE', 66, { anchor: 'middle', font: F, weight: 700, fill: '#ffffff', spacing: 3 });
	b += t(W / 2, 228, 'County Court · Jury Office', 36, { anchor: 'middle', font: F, fill: '#dfe9e2' });
	b += t(120, 340, 'Juror no. 0417-26', 38, { font: F, weight: 700, fill: INK });
	b += t(W - 120, 340, 'Date of notice: September 9', 34, { anchor: 'end', font: F, fill: INK });
	b += t(120, 440, 'Laura Peters', 44, { font: F, fill: INK });
	b += t(120, 495, '58 Maple Road', 40, { font: F, fill: INK });
	b += t(120, 550, 'Springfield', 40, { font: F, fill: INK });
	b += `<line x1="120" y1="610" x2="${W - 120}" y2="610" stroke="${INK}" stroke-width="3"/>`;
	b += t(120, 690, 'You are summoned to report for jury service.', 46, { font: F, weight: 700, fill: INK });
	const rows = [
		['Report on:', 'Monday, October 14, at 8:30 a.m.'],
		['Place:', 'County Courthouse, Room 204'],
		['Length:', 'One day, or the length of one trial'],
		['Pay:', 'Twenty dollars a day'],
		['Questions:', 'Jury Office, (555) 0142']
	];
	let y = 780;
	for (const [k, v] of rows) {
		b += t(160, y, k, 40, { font: F, weight: 700, fill: INK });
		b += t(520, y, v, 40, { font: F, fill: INK });
		y += 84;
	}
	b += `<rect x="120" y="1250" width="${W - 240}" height="380" fill="none" stroke="${INK}" stroke-width="3"/>`;
	b += t(160, 1315, 'Please remember', 40, { font: F, weight: 700, fill: INK });
	b += para('Bring this summons and a photo ID. Arrive early: there is a security check at the door. Every juror is chosen by chance. If you cannot come, call the Jury Office before October 1.', { x: 160, y: 1385, n: 62, size: 36, lh: 52, font: F, fill: INK }).svg;
	b += t(120, 1760, 'A person who does not answer this summons may be fined.', 36, { font: F, style: 'italic', fill: '#7a2a2a' });
	b += t(120, 1990, 'Clerk of the Court', 34, { font: F, fill: INK });
	b += `<line x1="120" y1="1950" x2="560" y2="1950" stroke="${INK}" stroke-width="2"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#f6f3ea') };
};
