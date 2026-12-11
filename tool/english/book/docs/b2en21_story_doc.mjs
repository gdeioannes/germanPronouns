// A page of a travel journal (made-up).
export default (h) => {
	const W = 1200, H = 1560;
	const { t, HAND } = h;
	let b = '';
	const ink = '#1d3f8f';
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#fffef8" stroke="#9aa7bd" stroke-width="4"/>`;
	for (let y = 250; y < H - 90; y += 100) b += `<line x1="60" y1="${y}" x2="${W - 60}" y2="${y}" stroke="#bcd0ea" stroke-width="3"/>`;
	b += `<line x1="170" y1="40" x2="170" y2="${H - 40}" stroke="#e0828a" stroke-width="4"/>`;
	for (let y = 150; y < H - 100; y += 330) b += `<circle cx="95" cy="${y}" r="16" fill="#e9eef5" stroke="#9aa7bd" stroke-width="3"/>`;
	b += t(220, 150, 'My trip', 70, { font: HAND, weight: 700, fill: '#b3261e' });
	b += t(W - 90, 150, 'Day 12', 70, { anchor: 'end', font: HAND, weight: 700, fill: ink });
	b += t(W - 90, 215, 'New York', 44, { anchor: 'end', font: HAND, fill: ink });
	const lines = [
		'We are back in New York!',
		'First we waited in line for',
		'45 minutes. Then the ferry',
		'left at 9:30.',
		'Grandma Rose was very happy.',
		'Suddenly a seagull took',
		'Tom’s cookie!',
		'Tom bought a postcard for $2.',
		'In the end, we ate hot dogs',
		'on a bench.',
		'Best day of the trip!'
	];
	lines.forEach((l, i) => (b += t(200, 330 + i * 100, l, 52, { font: HAND, fill: ink })));
	b += `<path d="M 930 1360 l 20 -60 l 20 60 l -52 -38 l 64 0 z" fill="#f2c230" stroke="#c99a00" stroke-width="4"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d8dee9') };
};
