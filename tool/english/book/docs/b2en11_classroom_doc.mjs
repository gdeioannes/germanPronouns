// A school supply list from a (made-up) English school in Los Angeles, printed, with a note by hand.
export default (h) => {
	const W = 1600, H = 2260;
	const { t, HAND, INK } = h;
	const SAGE = '#5f7f5a';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="92" y="92" width="${W - 184}" height="250" fill="${SAGE}"/>`;
	b += t(W / 2, 195, 'SUNSET ENGLISH CENTER', 78, { anchor: 'middle', weight: 700, fill: '#fff', spacing: 4 });
	b += t(W / 2, 275, 'Adult School · Los Angeles, California', 38, { anchor: 'middle', font: 'Arial', fill: '#dfe9dc' });
	b += t(W / 2, 450, 'SUPPLY LIST', 80, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 6 });
	b += t(190, 540, 'Class: English 1', 46, { font: 'Arial', fill: '#333' });
	b += t(190, 605, 'Teacher: Ms. Grant', 46, { font: 'Arial', fill: '#333' });
	b += t(W - 190, 540, 'Room 4', 46, { font: 'Arial', fill: '#333', anchor: 'end' });
	b += t(W - 190, 605, 'First class: Monday', 46, { font: 'Arial', fill: '#333', anchor: 'end' });
	// table
	const x0 = 190, x1 = W - 190;
	const cols = [x0, x0 + 150, x0 + 330];
	const ty = 680;
	b += `<rect x="${x0}" y="${ty}" width="${x1 - x0}" height="80" fill="#e4ece1"/>`;
	b += t(cols[0] + 30, ty + 54, 'NO.', 34, { font: 'Arial', weight: 700, fill: '#444', spacing: 2 });
	b += t(cols[1] + 20, ty + 54, '✓', 36, { font: 'Arial', weight: 700, fill: '#444' });
	b += t(cols[2] + 20, ty + 54, 'THINGS TO BRING', 34, { font: 'Arial', weight: 700, fill: '#444', spacing: 2 });
	// qty, colour hex (or null), words
	const rows = [
		['1', '#2f5fa8', 'blue notebook'],
		['2', '#1d1d1d', 'black pens'],
		['1', '#c8372d', 'red pen'],
		['3', '#f2c230', 'yellow pencils'],
		['1', '#ffffff', 'white eraser'],
		['1', '#4c8b4a', 'green binder'],
		['1', null, 'small dictionary']
	];
	const rh = 118;
	rows.forEach((r, i) => {
		const y = ty + 80 + i * rh;
		b += `<line x1="${x0}" y1="${y + rh}" x2="${x1}" y2="${y + rh}" stroke="#bbb" stroke-width="2"/>`;
		b += t(cols[0] + 45, y + 76, r[0], 50, { font: 'Arial', weight: 700, fill: '#333' });
		b += `<rect x="${cols[1] + 28}" y="${y + 36}" width="44" height="44" fill="none" stroke="#555" stroke-width="4"/>`;
		if (r[1]) b += `<circle cx="${cols[2] + 52}" cy="${y + 58}" r="30" fill="${r[1]}" stroke="#2b2b2b" stroke-width="3"/>`;
		else b += `<rect x="${cols[2] + 24}" y="${y + 30}" width="56" height="56" fill="#b78a52" stroke="#2b2b2b" stroke-width="3"/><line x1="${cols[2] + 36}" y1="${y + 46}" x2="${cols[2] + 68}" y2="${y + 46}" stroke="#fff" stroke-width="3"/><line x1="${cols[2] + 36}" y1="${y + 58}" x2="${cols[2] + 68}" y2="${y + 58}" stroke="#fff" stroke-width="3"/>`;
		b += t(cols[2] + 120, y + 76, r[2], 52, { font: 'Arial', fill: '#222' });
	});
	const th = 80 + rows.length * rh;
	b += `<rect x="${x0}" y="${ty}" width="${x1 - x0}" height="${th}" fill="none" stroke="#2b2b2b" stroke-width="3"/>`;
	[1, 2].forEach((i) => (b += `<line x1="${cols[i]}" y1="${ty}" x2="${cols[i]}" y2="${ty + th}" stroke="#888" stroke-width="2"/>`));
	// teacher's note by hand
	const ny = ty + th + 90;
	b += `<rect x="190" y="${ny}" width="${W - 380}" height="300" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3" transform="rotate(-1 800 ${ny + 150})"/>`;
	b += t(240, ny + 90, 'Welcome to English 1!', 62, { font: HAND, fill: INK, rotate: -1 });
	b += t(240, ny + 175, 'Please bring everything on Monday.', 50, { font: HAND, fill: INK, rotate: -1 });
	b += t(240, ny + 255, '— Ms. Grant', 50, { font: HAND, fill: INK, rotate: -1 });
	b += t(190, H - 180, 'School phone: 213-555-0143', 40, { font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe9d9') };
};
