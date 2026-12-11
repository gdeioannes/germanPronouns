// A walking-route sheet with a street map (made-up streets and places).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const RED = '#b5472a';
	const INKB = '#2b2b2b';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="${INKB}" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="190" fill="${RED}"/>`;
	b += t(W / 2, 192, 'WALKING ROUTE', 104, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
	b += t(W / 2, 250, 'From the bus stop to the library', 46, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#fbe3d8' });

	// Map frame
	const mx = 120, my = 320, mw = 1360, mh = 1000;
	b += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" fill="#ece7d6" stroke="${INKB}" stroke-width="4"/>`;
	// roads: horizontal streets (centre y), vertical avenues (centre x)
	const streets = [{ y: 470, n: 'PINE STREET' }, { y: 770, n: 'OAK STREET' }, { y: 1070, n: 'ELM STREET' }];
	const aves = [{ x: 420, n: '1st AVENUE' }, { x: 760, n: '2nd AVENUE' }, { x: 1100, n: '3rd AVENUE' }];
	const RW = 54;
	for (const s of streets) b += `<rect x="${mx}" y="${s.y - RW / 2}" width="${mw}" height="${RW}" fill="#fff"/>`;
	for (const a of aves) b += `<rect x="${a.x - RW / 2}" y="${my}" width="${RW}" height="${mh}" fill="#fff"/>`;
	for (const s of streets) b += t(mx + 22, s.y + 13, s.n, 34, { font: 'Arial', weight: 700, fill: '#555', spacing: 2 });
	// avenue names in the top strip, above the first street
	for (const a of aves) b += t(a.x, my + 56, a.n, 28, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#555', spacing: 1 });

	// blocks: columns (x0..x1) and rows (y0..y1)
	const cols = [[mx + 8, 393], [447, 733], [787, 1073], [1127, mx + mw - 8]];
	const rows = [[497, 743], [797, 1043]];
	const place = (ci, ri, name, fill, stroke) => {
		const [x0, x1] = cols[ci], [y0, y1] = rows[ri];
		let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
		s += t((x0 + x1) / 2, (y0 + y1) / 2 + 16, name, 44, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222' });
		return s;
	};
	b += place(0, 0, 'Church', '#e6dcf0', '#8a6cb0');
	b += place(1, 0, 'Pharmacy', '#d9ecd7', '#5b9a57');
	b += place(2, 0, 'Bank', '#d6e3f3', '#4a79b0');
	b += place(3, 0, 'Post Office', '#f6d9d2', '#b5472a');
	b += place(0, 1, 'School', '#f7ecc0', '#b79a2c');
	b += place(1, 1, 'Café', '#ecd8c4', '#a0714a');
	b += place(2, 1, 'Library', '#fbe0bd', '#c98a2e');
	// park: green with trees
	{
		const [x0, x1] = cols[3], [y0, y1] = rows[1];
		b += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10" fill="#cfe6bd" stroke="#5b9a57" stroke-width="4"/>`;
		for (const [tx, ty] of [[1190, 850], [1290, 1000], [1390, 860], [1420, 990], [1180, 1000]]) b += `<circle cx="${tx}" cy="${ty}" r="26" fill="#8dc277" stroke="#5b9a57" stroke-width="3"/>`;
		b += t((x0 + x1) / 2, 936, 'Park', 44, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222' });
	}
	// plain blocks above Pine and below Elm
	for (const ci of [0, 1, 2, 3]) {
		const [x0, x1] = cols[ci];
		b += `<rect x="${x0}" y="1097" width="${x1 - x0}" height="${my + mh - 1097 - 8}" rx="10" fill="#e3ddca"/>`;
	}
	for (const ci of [0, 1, 2, 3]) {
		const [x0, x1] = cols[ci];
		b += `<rect x="${x0}" y="${my + 80}" width="${x1 - x0}" height="${470 - RW / 2 - my - 80 - 8}" rx="10" fill="#e3ddca"/>`;
	}

	// route: along Elm Street from 1st to 3rd, then north on 3rd Avenue to the library
	const route = 'M 420 1070 L 1100 1070 L 1100 850';
	b += `<path d="${route}" fill="none" stroke="${RED}" stroke-width="12" stroke-dasharray="26 16" stroke-linecap="round" stroke-linejoin="round"/>`;
	b += `<polygon points="1100,820 1076,866 1124,866" fill="${RED}"/>`;
	b += `<polygon points="800,1070 746,1042 746,1098" fill="${RED}"/>`;
	// start marker
	b += `<circle cx="420" cy="1070" r="34" fill="#2f5d8a" stroke="#fff" stroke-width="6"/>`;
	b += t(420, 1082, 'S', 38, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' });
	b += `<rect x="190" y="1136" width="266" height="62" rx="8" fill="#2f5d8a"/>`;
	b += t(323, 1180, 'BUS STOP', 40, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 2 });
	// end marker
	b += `<circle cx="1100" cy="810" r="0" fill="none"/>`;
	// north arrow
	b += `<polygon points="1420,350 1400,410 1440,410" fill="#444"/>`;
	b += t(1420, 440, 'N', 36, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#444' });

	// steps
	const sy = 1400;
	b += t(150, sy, 'THE ROUTE', 56, { font: 'Arial', weight: 700, fill: RED, spacing: 4 });
	b += `<line x1="150" y1="${sy + 24}" x2="${W - 150}" y2="${sy + 24}" stroke="#d8d2c0" stroke-width="4"/>`;
	const steps = [
		['1', 'Start at the bus stop.', 'Elm Street and 1st Avenue'],
		['2', 'Go straight on Elm Street for 2 blocks.', ''],
		['3', 'Turn left on 3rd Avenue.', ''],
		['4', 'The library is on your left.', '']
	];
	steps.forEach((s, i) => {
		const y = sy + 130 + i * 118;
		b += `<circle cx="196" cy="${y - 16}" r="40" fill="${RED}"/>`;
		b += t(196, y - 1, s[0], 48, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff' });
		b += t(270, y, s[1], 56, { font: 'Georgia', fill: '#222' });
		if (s[2]) b += t(270, y + 46, s[2], 36, { font: 'Georgia', style: 'italic', fill: '#666' });
	});
	b += `<rect x="150" y="1960" width="${W - 300}" height="130" rx="14" fill="#fbe9e2" stroke="${RED}" stroke-width="4"/>`;
	b += t(200, 2042, 'Time: about 10 minutes', 62, { font: 'Georgia', weight: 700, fill: '#222' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
