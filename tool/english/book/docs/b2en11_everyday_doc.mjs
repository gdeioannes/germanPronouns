// A bus schedule (made-up city, route and times), printed: stops down, five trips across.
export default (h) => {
	const W = 1600, H = 1330;
	const { t } = h;
	const BLUE = '#2d4f7c';
	let b = '';
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#fffefb" stroke="#2b2b2b" stroke-width="5"/>`;
	b += `<rect x="58" y="58" width="${W - 116}" height="190" fill="${BLUE}"/>`;
	b += `<rect x="90" y="88" width="130" height="130" rx="22" fill="#fff"/>`;
	b += t(155, 188, '12', 84, { anchor: 'middle', font: 'Arial', weight: 700, fill: BLUE });
	b += t(260, 142, 'BAY CITY TRANSIT', 62, { weight: 700, fill: '#fff', spacing: 3 });
	b += t(260, 205, 'ROUTE 12 · Hill Street → Harbor Station', 44, { font: 'Arial', fill: '#d6e2f0' });
	b += t(W - 90, 142, 'WEEKDAYS', 44, { anchor: 'end', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
	b += t(W - 90, 205, 'Monday to Friday', 38, { anchor: 'end', font: 'Arial', fill: '#d6e2f0' });
	// table
	const x0 = 90, x1 = W - 90;
	const labelW = 420;
	const colW = (x1 - x0 - labelW) / 5;
	const ty = 290, hh = 92, rh = 100;
	b += `<rect x="${x0}" y="${ty}" width="${x1 - x0}" height="${hh}" fill="#e6edf5"/>`;
	b += t(x0 + 24, ty + 62, 'STOP', 34, { font: 'Arial', weight: 700, fill: '#444', spacing: 2 });
	['BUS A', 'BUS B', 'BUS C', 'BUS D', 'BUS E'].forEach((s, i) => (b += t(x0 + labelW + colW * i + colW / 2, ty + 62, s, 34, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#444', spacing: 2 })));
	const stops = [
		['Hill Street', ['6:20', '6:50', '7:20', '7:50', '8:20']],
		['Oak Street', ['6:30', '7:00', '7:30', '8:00', '8:30']],
		['Market Street', ['6:40', '7:10', '7:40', '8:10', '8:40']],
		['City Hall', ['6:50', '7:20', '7:50', '8:20', '8:50']],
		['Library', ['6:58', '7:28', '7:58', '8:28', '8:58']],
		['Harbor Station', ['7:10', '7:40', '8:10', '8:40', '9:10']]
	];
	stops.forEach((s, i) => {
		const y = ty + hh + i * rh;
		if (i % 2 === 1) b += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${rh}" fill="#f4f7fb"/>`;
		b += `<line x1="${x0}" y1="${y + rh}" x2="${x1}" y2="${y + rh}" stroke="#c4cdd8" stroke-width="2"/>`;
		b += `<circle cx="${x0 + 30}" cy="${y + rh / 2}" r="12" fill="${BLUE}"/>`;
		if (i < stops.length - 1) b += `<line x1="${x0 + 30}" y1="${y + rh / 2 + 12}" x2="${x0 + 30}" y2="${y + rh + rh / 2 - 12}" stroke="${BLUE}" stroke-width="5"/>`;
		b += t(x0 + 70, y + 66, s[0], 46, { font: 'Arial', fill: '#222' });
		s[1].forEach((tm, k) => (b += t(x0 + labelW + colW * k + colW / 2, y + 66, tm, 48, { anchor: 'middle', font: 'Courier New', weight: 700, fill: '#222' })));
	});
	const th = hh + stops.length * rh;
	b += `<rect x="${x0}" y="${ty}" width="${x1 - x0}" height="${th}" fill="none" stroke="#2b2b2b" stroke-width="3"/>`;
	b += `<line x1="${x0 + labelW}" y1="${ty}" x2="${x0 + labelW}" y2="${ty + th}" stroke="#888" stroke-width="2"/>`;
	// notes
	const ny = ty + th + 55;
	b += `<rect x="${x0}" y="${ny}" width="${x1 - x0}" height="170" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3"/>`;
	b += t(x0 + 36, ny + 62, 'No bus on Saturday and Sunday.', 40, { font: 'Arial', fill: '#333' });
	b += t(x0 + 36, ny + 118, 'This bus does not stop at the airport.', 40, { font: 'Arial', fill: '#333' });
	b += t(x1 - 36, ny + 118, 'Info: 415-555-0126', 34, { anchor: 'end', font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#ece8dc') };
};
