// A summer camp's chore chart (made-up).
export default (h) => {
	const W = 1500, H = 1050;
	const { t, HAND } = h;
	let b = '';
	const green = '#2f5d3a', ink = '#1d3f8f';
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#fffdf4" stroke="${green}" stroke-width="8"/>`;
	b += t(W / 2, 150, 'CHORE CHART', 96, { anchor: 'middle', weight: 700, fill: green, spacing: 8 });
	b += t(W / 2, 215, 'Everybody has a job. Jobs change every day!', 40, { anchor: 'middle', style: 'italic', fill: '#555' });
	const x0 = 80, cw = [220, 280, 280, 280, 280];
	const xs = [x0]; for (let i = 0; i < 4; i++) xs.push(xs[i] + cw[i]);
	const heads = ['', 'Make breakfast', 'Do the dishes', 'Make the beds', 'Do the laundry'];
	b += `<rect x="${x0}" y="260" width="${W - 2 * x0}" height="90" fill="${green}"/>`;
	heads.forEach((s, i) => { if (s) b += t(xs[i] + cw[i] / 2, 318, s, 34, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' }); });
	const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];
	const names = [
		['Tom', 'Omar', 'Ana', 'Ms. Grant'],
		['Ana', 'Tom', 'Ms. Grant', 'Omar'],
		['Omar', 'Ms. Grant', 'Tom', 'Ana'],
		['Ms. Grant', 'Ana', 'Omar', 'Tom']
	];
	days.forEach((d, r) => {
		const y = 350 + r * 145;
		if (r % 2 === 0) b += `<rect x="${x0}" y="${y}" width="${W - 2 * x0}" height="145" fill="#eef3e6"/>`;
		b += t(xs[0] + 16, y + 92, d, 30, { weight: 700, fill: '#222' });
		names[r].forEach((n, k) => (b += t(xs[k + 1] + cw[k + 1] / 2, y + 95, n, 42, { anchor: 'middle', font: HAND, fill: ink })));
	});
	b += `<rect x="${x0}" y="260" width="${W - 2 * x0}" height="${90 + 4 * 145}" fill="none" stroke="${green}" stroke-width="4"/>`;
	for (let i = 1; i < 5; i++) b += `<line x1="${xs[i]}" y1="260" x2="${xs[i]}" y2="${350 + 4 * 145}" stroke="${green}" stroke-width="2"/>`;
	for (let r = 1; r < 4; r++) b += `<line x1="${x0}" y1="${350 + r * 145}" x2="${W - x0}" y2="${350 + r * 145}" stroke="${green}" stroke-width="2"/>`;
	b += t(W / 2, 982, 'Check your name every morning, please.', 38, { anchor: 'middle', style: 'italic', fill: green });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#c9b896') };
};
