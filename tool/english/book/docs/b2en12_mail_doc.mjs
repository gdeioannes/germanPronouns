// A package notice from a post office (made-up person, address, numbers; phone 555-01xx).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND, INK } = h;
	const BLUE = '#2f5d8a';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="300" fill="${BLUE}"/>`;
	b += t(W / 2, 220, 'PACKAGE NOTICE', 122, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
	b += t(W / 2, 320, 'We have a package for you.', 58, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#dce8f5' });
	const rows = [
		['NAME', 'Ana Morales'],
		['ADDRESS', '14 Pine Street, Apt. 3'],
		['FROM', 'Bogotá, Colombia'],
		['WEIGHT', '3 pounds'],
		['DATE', 'Tuesday, March 9th'],
		['TIME', '2:15 p.m.']
	];
	rows.forEach((r, i) => {
		const y = 450 + i * 120;
		b += `<line x1="150" y1="${y + 52}" x2="${W - 150}" y2="${y + 52}" stroke="#d8d2c0" stroke-width="3"/>`;
		b += t(150, y + 32, r[0], 38, { font: 'Arial', weight: 700, fill: BLUE, spacing: 4 });
		b += t(520, y + 36, r[1], 54, { font: 'Georgia', fill: '#222' });
	});
	b += `<rect x="130" y="1200" width="${W - 260}" height="460" fill="#e9f0f8" stroke="${BLUE}" stroke-width="4"/>`;
	b += t(170, 1275, 'PICK IT UP AT THE POST OFFICE', 46, { font: 'Arial', weight: 700, fill: BLUE, spacing: 2 });
	b += t(170, 1355, '21 Main Street', 62, { font: 'Georgia', weight: 700, fill: '#222' });
	b += t(170, 1450, 'Monday to Friday:  9 a.m. to 5 p.m.', 50, { font: 'Georgia', fill: '#222' });
	b += t(170, 1530, 'Saturday:  9 a.m. to noon', 50, { font: 'Georgia', fill: '#222' });
	b += t(170, 1610, 'Sunday:  closed', 50, { font: 'Georgia', fill: '#222' });
	b += `<rect x="170" y="1740" width="${W - 340}" height="250" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3" transform="rotate(-1 800 1865)"/>`;
	b += t(230, 1840, 'Questions? Call us!', 62, { font: HAND, fill: INK, rotate: -1 });
	b += t(230, 1930, 'Phone: 928-555-0148', 60, { font: HAND, fill: INK, rotate: -1 });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
