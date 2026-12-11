// A campus event poster (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const SAGE = '#5f7a5a', DARK = '#2c3f2b', CREAM = '#f7f1df', ORG = '#c4561f';
	let b = `<rect x="0" y="0" width="${W}" height="${H}" fill="#cfd8c6"/>`;
	b += `<rect x="90" y="90" width="${W - 180}" height="${H - 180}" rx="24" fill="${CREAM}" stroke="${DARK}" stroke-width="10"/>`;
	b += `<rect x="90" y="90" width="${W - 180}" height="420" rx="24" fill="${SAGE}"/><rect x="90" y="400" width="${W - 180}" height="110" fill="${SAGE}"/>`;
	b += t(W / 2, 270, 'CAMPUS FESTIVAL', 120, { anchor: 'middle', font: 'Arial', weight: 700, fill: CREAM, spacing: 4 });
	b += t(W / 2, 375, 'Friday on the lawn', 74, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: CREAM });
	b += t(W / 2, 470, 'Free admission', 64, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#ffe9a8' });
	const rows = [['4:00 p.m.', 'Workshop', 'Write a good email'], ['5:30 p.m.', 'Lecture', 'Words that look the same'], ['7:00 p.m.', 'Concert', 'Live music on the lawn'], ['8:30 p.m.', 'Raffle', 'Win a prize!']];
	rows.forEach(([tm, ev, d], i) => {
		const y = 600 + i * 250;
		b += `<rect x="170" y="${y}" width="${W - 340}" height="210" rx="20" fill="#fff" stroke="${SAGE}" stroke-width="6"/>`;
		b += `<rect x="170" y="${y}" width="420" height="210" rx="20" fill="${ORG}"/><rect x="560" y="${y}" width="30" height="210" fill="${ORG}"/>`;
		b += t(380, y + 128, tm, 66, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' });
		b += t(640, y + 90, ev, 70, { font: 'Arial', weight: 700, fill: DARK });
		b += t(640, y + 165, d, 50, { font: 'Georgia', fill: '#444' });
	});
	b += `<rect x="170" y="1650" width="${W - 340}" height="320" rx="20" fill="${DARK}"/>`;
	b += t(W / 2, 1750, 'We need your help!', 76, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#ffe9a8' });
	b += t(W / 2, 1840, 'Sign up at the booth', 62, { anchor: 'middle', font: 'Georgia', fill: CREAM });
	b += t(W / 2, 1920, 'next to the library', 62, { anchor: 'middle', font: 'Georgia', fill: CREAM });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cfd8c6') };
};
