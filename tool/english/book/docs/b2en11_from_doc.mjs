// A class list from a (made-up) English school in Queens, printed, with the teacher's notes by hand.
export default (h) => {
	const W = 1600, H = 2260;
	const { t, HAND, INK } = h;
	const BLUE = '#2d4f7c';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="92" y="92" width="${W - 184}" height="250" fill="${BLUE}"/>`;
	b += t(W / 2, 195, 'QUEENS ENGLISH SCHOOL', 82, { anchor: 'middle', weight: 700, fill: '#fff', spacing: 4 });
	b += t(W / 2, 275, 'Roosevelt Avenue · Queens, New York', 38, { anchor: 'middle', font: 'Arial', fill: '#d6e2f0' });
	b += t(W / 2, 450, 'CLASS LIST', 76, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 6 });
	b += t(190, 540, 'Class: English 1', 46, { font: 'Arial', fill: '#333' });
	b += t(190, 605, 'Teacher: Ms. Grant', 46, { font: 'Arial', fill: '#333' });
	b += t(W - 190, 540, 'Room 12', 46, { font: 'Arial', fill: '#333', anchor: 'end' });
	b += t(W - 190, 605, 'Tuesday, 6 pm', 46, { font: 'Arial', fill: '#333', anchor: 'end' });
	// table
	const x0 = 190, x1 = W - 190;
	const cols = [x0, x0 + 90, x0 + 600, x0 + 940];
	const ty = 680;
	b += `<rect x="${x0}" y="${ty}" width="${x1 - x0}" height="80" fill="#e6edf5"/>`;
	b += t(cols[0] + 20, ty + 54, 'No.', 34, { font: 'Arial', weight: 700, fill: '#444' });
	b += t(cols[1] + 20, ty + 54, 'NAME', 34, { font: 'Arial', weight: 700, fill: '#444', spacing: 2 });
	b += t(cols[2] + 20, ty + 54, 'COUNTRY', 34, { font: 'Arial', weight: 700, fill: '#444', spacing: 2 });
	b += t(cols[3] + 20, ty + 54, 'LANGUAGE', 34, { font: 'Arial', weight: 700, fill: '#444', spacing: 2 });
	const rows = [
		['1', 'Ana Morales', 'Colombia', 'Spanish'],
		['2', 'Omar Hassan', 'Egypt', 'Arabic'],
		['3', 'Kenji Sato', 'Japan', 'Japanese'],
		['4', 'Camila Souza', 'Brazil', 'Portuguese']
	];
	rows.forEach((r, i) => {
		const y = ty + 80 + i * 130;
		b += `<line x1="${x0}" y1="${y + 130}" x2="${x1}" y2="${y + 130}" stroke="#bbb" stroke-width="2"/>`;
		b += t(cols[0] + 20, y + 80, r[0], 44, { font: 'Arial', fill: '#555' });
		b += t(cols[1] + 20, y + 80, r[1], 46, { font: 'Arial', fill: '#222' });
		b += t(cols[2] + 20, y + 80, r[2], 46, { font: 'Arial', fill: '#222' });
		b += t(cols[3] + 20, y + 80, r[3], 46, { font: 'Arial', fill: '#222' });
	});
	b += `<rect x="${x0}" y="${ty}" width="${x1 - x0}" height="${80 + rows.length * 130}" fill="none" stroke="#2b2b2b" stroke-width="3"/>`;
	[1, 2, 3].forEach((i) => (b += `<line x1="${cols[i]}" y1="${ty}" x2="${cols[i]}" y2="${ty + 80 + rows.length * 130}" stroke="#888" stroke-width="2"/>`));
	// teacher's note by hand
	b += `<rect x="190" y="1480" width="${W - 380}" height="330" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3" transform="rotate(-1 800 1645)"/>`;
	b += t(240, 1570, 'Welcome, everyone!', 62, { font: HAND, fill: INK, rotate: -1 });
	b += t(240, 1655, 'Please say your name, your country', 50, { font: HAND, fill: INK, rotate: -1 });
	b += t(240, 1725, 'and your language.', 50, { font: HAND, fill: INK, rotate: -1 });
	b += t(240, 1795, '— Ms. Grant', 50, { font: HAND, fill: INK, rotate: -1 });
	b += t(190, 1960, 'Please bring a notebook and a pen.', 40, { font: 'Arial', fill: '#777' });
	b += t(190, 2020, 'School phone: 718-555-0188', 40, { font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#efe9d9') };
};
