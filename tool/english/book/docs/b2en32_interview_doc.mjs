// An interview question sheet: printed questions, handwritten notes (made-up firm, people and times).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, HAND } = h;
	const INK = '#1f2a44';
	const PEN = '#1d3f8f';
	let b = '';
	// the sheet on a desk
	b += `<rect width="${W}" height="${H}" fill="#cfc7b6"/>`;
	b += `<rect x="108" y="76" width="1400" height="2090" fill="#0003"/>`;
	b += `<rect x="90" y="56" width="1400" height="2090" fill="#fcfbf6"/>`;
	// holes
	for (const y of [300, 1100, 1900]) b += `<circle cx="150" cy="${y}" r="20" fill="#cfc7b6"/>`;
	const x0 = 230, x1 = 1420;
	// header
	b += t(x0, 170, 'BLUEBONNET RIVER TOURS', 60, { font: 'Arial', weight: 700, fill: INK, spacing: 3 });
	b += t(x0, 225, 'Evening tours on the river · Austin, Texas', 36, { font: 'Georgia', style: 'italic', fill: '#555' });
	b += `<line x1="${x0}" y1="260" x2="${x1}" y2="260" stroke="${INK}" stroke-width="6"/>`;
	b += t(x0, 340, 'INTERVIEW QUESTIONS', 56, { font: 'Arial', weight: 700, fill: INK, spacing: 2 });
	// fields
	const field = (label, value, x, y, w) => {
		let s = t(x, y, label, 30, { font: 'Arial', weight: 700, fill: '#555' });
		s += `<line x1="${x}" y1="${y + 56}" x2="${x + w}" y2="${y + 56}" stroke="#888" stroke-width="3"/>`;
		s += t(x + 8, y + 42, value, 44, { font: HAND, fill: PEN });
		return s;
	};
	b += field('POSITION', 'Tour assistant (evenings)', x0, 400, 560);
	b += field('CANDIDATE', 'Ana Morales', x0 + 600, 400, 590);
	b += field('INTERVIEWER', 'Ms. Reed', x0, 520, 380);
	b += field('DATE', 'Tuesday, March 12', x0 + 420, 520, 420);
	b += field('TIME', '3:00 p.m.', x0 + 880, 520, 310);
	b += field('ROOM', 'Meeting room B', x0, 640, 560);
	b += `<line x1="${x0}" y1="760" x2="${x1}" y2="760" stroke="${INK}" stroke-width="4"/>`;
	// questions
	const qs = [
		['Where did you work before?', 'A bakery in Bogotá, 3 years'],
		['Why did you leave?', 'She moved to the U.S. last year'],
		['Can you work on weekends?', 'Yes! Saturday and Sunday'],
		['Are you afraid of bats?', 'No!  (a little nervous)'],
		['What would you do if a bat flew into the boat?', 'Stay calm. Guests keep heads down.'],
		['Can you start on Friday?', 'Yes, ok']
	];
	qs.forEach(([q, a], i) => {
		const y = 840 + i * 190;
		b += `<circle cx="${x0 + 28}" cy="${y - 12}" r="28" fill="none" stroke="${INK}" stroke-width="4"/>`;
		b += t(x0 + 28, y + 2, String(i + 1), 36, { font: 'Arial', weight: 700, fill: INK, anchor: 'middle' });
		b += t(x0 + 90, y, q, 42, { font: 'Georgia', weight: 700, fill: INK });
		b += `<line x1="${x0 + 90}" y1="${y + 86}" x2="${x1}" y2="${y + 86}" stroke="#aaa" stroke-width="3"/>`;
		b += t(x0 + 100, y + 70, a, 46, { font: HAND, fill: PEN });
	});
	// decision box
	const by = 1990;
	b += `<rect x="${x0}" y="${by - 70}" width="${x1 - x0}" height="190" fill="none" stroke="${INK}" stroke-width="5"/>`;
	b += t(x0 + 24, by - 24, 'DECISION', 30, { font: 'Arial', weight: 700, fill: '#555' });
	b += t(x0 + 24, by + 28, 'Trial evening: Friday, 6:30 p.m.', 44, { font: HAND, fill: PEN });
	b += t(x0 + 24, by + 92, 'Wear comfortable shoes.', 44, { font: HAND, fill: PEN });
	// tick
	b += `<path d="M${x1 - 190} ${by + 40} l36 44 l76 -110" fill="none" stroke="#b3261e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cfc7b6') };
};
