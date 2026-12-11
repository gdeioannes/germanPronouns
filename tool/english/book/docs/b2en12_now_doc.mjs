// A phone screen with a thread of text messages (made-up names and times).
export default (h) => {
	const W = 1200, H = 1960;
	const { t } = h;
	let b = '';
	b += `<rect x="60" y="40" width="${W - 120}" height="${H - 80}" rx="90" fill="#1c1c1e"/>`;
	b += `<rect x="100" y="90" width="${W - 200}" height="${H - 180}" rx="50" fill="#ffffff"/>`;
	// header
	b += `<rect x="100" y="90" width="${W - 200}" height="190" rx="50" fill="#f2f2f4"/>`;
	b += `<rect x="100" y="200" width="${W - 200}" height="80" fill="#f2f2f4"/>`;
	b += `<line x1="100" y1="280" x2="${W - 100}" y2="280" stroke="#d0d0d4" stroke-width="3"/>`;
	b += `<circle cx="600" cy="160" r="48" fill="#9aa5b1"/>`;
	b += t(600, 262, 'Tom', 46, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222' });
	b += t(W / 2, 350, 'Sunday', 36, { anchor: 'middle', font: 'Arial', fill: '#8a8a8e' });
	const msgs = [
		['a', '2:15 PM', 'Tom, where are you now?'],
		['t', '2:16 PM', "I'm in the boat. I'm waiting."],
		['a', '2:16 PM', 'Are you rowing?'],
		['t', '2:17 PM', 'No! I’m sitting. A swan is looking at me.'],
		['a', '2:18 PM', 'Ha! Ben is buying hot dogs. Do you want one?'],
		['t', '2:18 PM', "Yes, please! I'm hungry."],
		['a', '2:19 PM', "OK. We're walking to the boats now."]
	];
	let y = 400;
	const FS = 42, CW = 22;
	for (const [who, time, text] of msgs) {
		// wrap at 26 chars
		const lines = h.wrap(text, 30);
		const w = Math.max(...lines.map((l) => l.length)) * CW + 90;
		const bh = lines.length * 56 + 44;
		const x = who === 'a' ? W - 150 - w : 150;
		b += t(who === 'a' ? W - 150 : 150, y + 28, time, 30, { anchor: who === 'a' ? 'end' : 'start', font: 'Arial', fill: '#8a8a8e' });
		y += 46;
		b += `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="40" fill="${who === 'a' ? '#2f7de1' : '#e5e5ea'}"/>`;
		lines.forEach((l, i) => {
			b += t(x + 45, y + 62 + i * 56, l, FS, { font: 'Arial', fill: who === 'a' ? '#fff' : '#111' });
		});
		y += bh + 30;
	}
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#c9d3dc') };
};
