// A ferry schedule (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const NAVY = '#16355c', SAND = '#f4ead2', RED = '#b3382c', INK = '#1d2a3a';
	let b = `<rect x="0" y="0" width="${W}" height="${H}" fill="#cdd6dc"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" rx="30" fill="${SAND}" stroke="${NAVY}" stroke-width="10"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="300" rx="30" fill="${NAVY}"/><rect x="70" y="300" width="${W - 140}" height="70" fill="${NAVY}"/>`;
	b += t(W / 2, 220, 'FERRY TO THE ISLAND', 104, { anchor: 'middle', font: 'Arial', weight: 700, fill: SAND, spacing: 4 });
	b += t(W / 2, 320, 'Summer schedule', 64, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: SAND });
	// wave line
	let wave = `M 120 420`;
	for (let i = 0; i < 14; i++) wave += ` q 50 -36 100 0 t 100 0`.replace('t 100 0', 'q 50 36 100 0');
	b += `<path d="M 130 425 ${Array.from({ length: 6 }, () => 'q 50 -30 100 0 q 50 30 100 0').join(' ')}" fill="none" stroke="${NAVY}" stroke-width="8" opacity=".5"/>`;
	const colX = [150, 850], colW = 600;
	const cols = [
		['Leaves the city pier', ['9:00 a.m.', '9:30 a.m.', '10:00 a.m.', '10:30 a.m.', '11:00 a.m.', '12:00 p.m.', '1:00 p.m.', '2:00 p.m.', '3:00 p.m.']],
		['Leaves the island', ['10:00 a.m.', '11:00 a.m.', '12:00 p.m.', '1:00 p.m.', '2:00 p.m.', '3:00 p.m.', '4:00 p.m.', '4:30 p.m.']]
	];
	cols.forEach(([head, times], c) => {
		const x = colX[c];
		b += `<rect x="${x}" y="500" width="${colW}" height="90" rx="14" fill="${NAVY}"/>`;
		b += t(x + colW / 2, 563, head, 52, { anchor: 'middle', font: 'Arial', weight: 700, fill: SAND });
		times.forEach((tm, i) => {
			const y = 640 + i * 84;
			b += `<line x1="${x}" y1="${y + 20}" x2="${x + colW}" y2="${y + 20}" stroke="${NAVY}" stroke-width="2" opacity=".35"/>`;
			b += t(x + 40, y + 2, tm, 54, { font: 'Courier New', weight: 700, fill: INK });
		});
	});
	// last ferry stamp
	b += `<g transform="rotate(-6 1230 1335)"><rect x="1060" y="1292" width="340" height="86" rx="12" fill="none" stroke="${RED}" stroke-width="7"/>` + t(1230, 1352, 'LAST FERRY', 44, { anchor: 'middle', font: 'Arial', weight: 700, fill: RED }) + '</g>';
	// info box
	b += `<rect x="150" y="1420" width="${W - 300}" height="560" rx="20" fill="#fff" stroke="${NAVY}" stroke-width="6"/>`;
	const info = [
		'The trip takes 15 minutes.',
		'Please arrive 30 minutes early.',
		'Adult $40 · Child (5 to 11) $24',
		'No pets on the ferry.',
		'The crew will check your bags at the gate.',
		'On the island: the cells and an audio guide.'
	];
	info.forEach((s, i) => {
		b += `<circle cx="215" cy="${1500 + i * 84 - 14}" r="12" fill="${RED}"/>`;
		b += t(255, 1500 + i * 84, s, 50, { font: 'Georgia', fill: INK });
	});
	b += t(W / 2, H - 120, 'Have a good trip!', 54, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: NAVY });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, SAND) };
};
