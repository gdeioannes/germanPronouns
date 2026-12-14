// A rebooking notice from a made-up airline (people, flights and times are invented).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INK = '#1c2a3a';
	const BLUE = '#1f4e79';
	let b = '';
	b += `<rect width="${W}" height="${H}" fill="#d9dde2"/>`;
	b += `<rect x="108" y="76" width="1400" height="2060" fill="#0003"/>`;
	b += `<rect x="90" y="56" width="1400" height="2060" fill="#ffffff"/>`;
	const x0 = 170, x1 = 1410;
	b += `<rect x="90" y="56" width="1400" height="190" fill="${BLUE}"/>`;
	b += t(x0, 170, 'MILE HIGH AIR', 78, { font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(x1, 170, 'REBOOKING NOTICE', 46, { anchor: 'end', font: 'Arial', weight: 700, fill: '#cfe3f5' });
	b += t(x0, 330, 'You missed your flight. We have booked you on a new one.', 40, { font: 'Georgia', weight: 700, fill: INK });
	b += t(x0, 392, 'Cost to you: $0', 44, { font: 'Georgia', fill: INK });
	b += `<line x1="${x0}" y1="440" x2="${x1}" y2="440" stroke="#999" stroke-width="3"/>`;
	b += t(x0, 505, 'PASSENGER', 30, { font: 'Arial', weight: 700, fill: '#666' });
	b += t(x0, 560, 'Morales / Ana  (2 passengers)', 48, { font: 'Georgia', fill: INK });
	// first flight
	const box = (y, title, color, rows, tag) => {
		let s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="420" fill="#f4f6f8" stroke="${color}" stroke-width="6"/>`;
		s += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="70" fill="${color}"/>`;
		s += t(x0 + 24, y + 50, title, 38, { font: 'Arial', weight: 700, fill: '#fff' });
		s += t(x1 - 24, y + 50, tag, 38, { anchor: 'end', font: 'Arial', weight: 700, fill: '#fff' });
		rows.forEach(([k, v], i) => {
			s += t(x0 + 30, y + 140 + i * 68, k, 32, { font: 'Arial', weight: 700, fill: '#666' });
			s += t(x0 + 360, y + 140 + i * 68, v, 42, { font: 'Georgia', fill: INK });
		});
		return s;
	};
	b += box(640, 'YOUR FIRST FLIGHT', '#8a3b3b', [['Flight', 'MH 218'], ['Route', 'Denver to Chicago'], ['Departs', '10:05 a.m.  ·  Gate B42'], ['Doors closed', '9:50 a.m.']], 'MISSED');
	b += box(1120, 'YOUR NEW FLIGHT', '#2d6a4f', [['Flight', 'MH 640'], ['Route', 'Denver to Chicago'], ['Departs', '4:00 p.m.  ·  Gate B38'], ['Seats', '14A and 14B']], 'CONFIRMED');
	b += `<line x1="${x0}" y1="1610" x2="${x1}" y2="1610" stroke="#999" stroke-width="3"/>`;
	b += t(x0, 1690, 'Boarding begins at 3:30 p.m.', 46, { font: 'Georgia', weight: 700, fill: INK });
	b += t(x0, 1760, 'Please be at the gate 30 minutes before departure.', 40, { font: 'Georgia', fill: INK });
	b += t(x0, 1830, 'Bring your passport and this notice.', 40, { font: 'Georgia', fill: INK });
	b += t(x0, 1980, 'Questions? Ask any gate agent.', 36, { font: 'Georgia', style: 'italic', fill: '#555' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9dde2') };
};
