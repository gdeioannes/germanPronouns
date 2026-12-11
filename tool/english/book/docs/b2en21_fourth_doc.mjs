// A parade program (the town's program, the times and the places are made up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const RED = '#b22234', BLUE = '#1d3a6e';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="${BLUE}" stroke-width="8"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="330" fill="${BLUE}"/>`;
	// stars
	const star = (cx, cy, r) => {
		const pts = [];
		for (let i = 0; i < 10; i++) {
			const a = (Math.PI / 5) * i - Math.PI / 2;
			const rr = i % 2 ? r * 0.4 : r;
			pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
		}
		return `<polygon points="${pts.join(' ')}" fill="#fff"/>`;
	};
	for (let i = 0; i < 7; i++) b += star(230 + i * 190, 140, 24);
	b += t(W / 2, 250, 'FOURTH OF JULY PARADE', 84, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff', spacing: 1 });
	b += t(W / 2, 340, 'PROGRAM · Saturday, July 4th', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#dbe5f7' });
	for (let i = 0; i < 7; i++) b += `<rect x="84" y="${414 + i * 14}" width="${W - 168}" height="7" fill="${i % 2 ? '#fff' : RED}"/>`;
	const rows = [
		['10:00 a.m.', 'Pancake breakfast at the church'],
		['11:00 a.m.', 'THE PARADE STARTS on Main Street'],
		['11:05 a.m.', 'Town band'],
		['11:20 a.m.', 'Soldiers in red coats'],
		['11:40 a.m.', 'Fire trucks'],
		['12:00 noon', 'Dancers and floats'],
		['12:30 p.m.', 'The parade ends at the park'],
		['1:00 p.m.', 'Barbecue on the grass'],
		['3:00 p.m.', 'Music at the bandstand'],
		['9:15 p.m.', 'FIREWORKS']
	];
	rows.forEach((r, i) => {
		const y = 600 + i * 142;
		if (i % 2 === 0) b += `<rect x="130" y="${y - 82}" width="${W - 260}" height="124" fill="#f1ece0"/>`;
		b += t(170, y, r[0], 54, { font: 'Arial', weight: 700, fill: RED });
		b += t(560, y, r[1], /PARADE|FIREWORKS/.test(r[1]) ? 46 : 52, { font: 'Georgia', fill: '#222', weight: /PARADE|FIREWORKS/.test(r[1]) ? 700 : 400 });
	});
	b += t(W / 2, 2060, 'Please stay on the sidewalk. Thank you!', 48, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: BLUE });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e6e0cf') };
};
