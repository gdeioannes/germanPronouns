// An old postcard from 1958 (made-up people and message).
export default (h) => {
	const W = 1600, H = 1060;
	const { t, HAND, INK } = h;
	let b = '';
	const ink = '#1d3f8f', brown = '#6b4a2f';
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#f4ead2" stroke="#b9a77d" stroke-width="5"/>`;
	b += t(120, 125, 'POST CARD', 46, { font: 'Georgia', weight: 700, fill: brown, spacing: 12 });
	b += `<line x1="800" y1="110" x2="800" y2="${H - 100}" stroke="${brown}" stroke-width="3"/>`;
	const msg = ['Dear Mom,', 'We are in Texas now.', 'Dad drives all day, and I', 'look at the cows. Our motel', 'room costs $4 a night.', 'Tonight we eat at a diner', 'with good pie!', 'See you on Sunday.', 'Love, Ray'];
	msg.forEach((l, i) => (b += t(120, 225 + i * 82, l, 46, { font: HAND, fill: ink })));
	// stamp
	b += `<rect x="1330" y="110" width="170" height="205" fill="#fffaf0" stroke="#8a2f2f" stroke-width="5" stroke-dasharray="10 6"/>`;
	b += `<rect x="1350" y="130" width="130" height="165" fill="#c9584c"/>`;
	b += t(1415, 220, 'U.S.', 40, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' });
	b += t(1415, 265, 'MAIL', 34, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' });
	// postmark
	b += `<circle cx="1180" cy="215" r="105" fill="none" stroke="#3a3a3a" stroke-width="5" opacity=".75"/>`;
	b += `<circle cx="1180" cy="215" r="82" fill="none" stroke="#3a3a3a" stroke-width="2" opacity=".75"/>`;
	b += t(1180, 180, 'JUL', 36, { anchor: 'middle', font: 'Courier New', weight: 700, fill: '#3a3a3a' });
	b += t(1180, 224, '12', 42, { anchor: 'middle', font: 'Courier New', weight: 700, fill: '#3a3a3a' });
	b += t(1180, 266, '1958', 34, { anchor: 'middle', font: 'Courier New', weight: 700, fill: '#3a3a3a' });
	[0, 1, 2, 3].forEach((i) => (b += `<line x1="880" y1="${200 + i * 20}" x2="1060" y2="${190 + i * 20}" stroke="#3a3a3a" stroke-width="4" opacity=".6"/>`));
	// address
	const adr = ['Mrs. Edna Ray', '214 Oak Street', 'Tulsa, Oklahoma'];
	adr.forEach((l, i) => (b += t(900, 620 + i * 95, l, 54, { font: HAND, fill: ink })));
	[0, 1, 2].forEach((i) => (b += `<line x1="880" y1="${640 + i * 95}" x2="1500" y2="${640 + i * 95}" stroke="#b9a77d" stroke-width="2"/>`));
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9d2c0') };
};
