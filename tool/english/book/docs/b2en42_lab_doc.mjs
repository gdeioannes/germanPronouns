// An incident report of a university lab (made-up university, people and numbers; the story is the one of the course's listening about the failed freezer).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1d2a3a';
	const BLUE = '#1d3f8f';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="none" stroke="${INK}" stroke-width="5"/>`;
	b += `<rect x="60" y="60" width="${W - 120}" height="150" fill="#1f3a5f"/>`;
	b += t(110, 150, 'BROOKFIELD UNIVERSITY', 48, { font: 'Georgia', weight: 700, fill: '#f6f1e4', spacing: 3 });
	b += t(110, 192, 'Department of Microbiology  ·  Laboratory Safety Office', 32, { font: 'Arial', fill: '#cfd8e6' });
	b += t(W - 110, 150, 'INCIDENT REPORT', 46, { anchor: 'end', font: 'Arial', weight: 700, fill: '#f6f1e4' });
	b += t(W - 110, 192, 'Report no. IR-2041', 32, { anchor: 'end', font: 'Arial', fill: '#cfd8e6' });

	const row = (y, label, value, w = 1380) => {
		let s = `<line x1="110" y1="${y + 20}" x2="${110 + w}" y2="${y + 20}" stroke="#9aa5b4" stroke-width="2"/>`;
		s += t(110, y, label, 28, { font: 'Arial', weight: 700, fill: '#5a6677' });
		s += t(480, y, value, 40, { font: h.HAND, fill: BLUE });
		return s;
	};
	b += row(300, 'DATE OF INCIDENT', 'Friday, March 7');
	b += row(380, 'FOUND ON', 'Monday, March 10, 8:15 a.m.');
	b += row(460, 'LOCATION', 'Room 214, freezer room');
	b += row(540, 'EQUIPMENT', 'Freezer F-3 (set at minus 80 °C)');
	b += row(620, 'REPORTED BY', 'Dr. M. Alvarez, microbiology');

	b += t(110, 730, '1. WHAT HAPPENED', 34, { font: 'Arial', weight: 700, fill: INK });
	b += para('A storm cut the power to the building on Friday evening. The alarm did not call the phone. On Monday morning the freezer was warm: the temperature was plus 8 °C.', { x: 110, y: 790, n: 62, size: 38, lh: 54, font: h.HAND, fill: BLUE }).svg;

	b += t(110, 1050, '2. SAMPLES', 34, { font: 'Arial', weight: 700, fill: INK });
	b += para('Hundreds of samples were thawed. After testing, almost all were dead. Only tray number 7 was alive.', { x: 110, y: 1110, n: 62, size: 38, lh: 54, font: h.HAND, fill: BLUE }).svg;

	b += t(110, 1330, '3. CAUSE', 34, { font: 'Arial', weight: 700, fill: INK });
	b += para('A power cut. The alarm had never been tested.', { x: 110, y: 1390, n: 62, size: 38, lh: 54, font: h.HAND, fill: BLUE }).svg;

	b += t(110, 1500, '4. ACTIONS', 34, { font: 'Arial', weight: 700, fill: INK });
	const actions = ['Buy a backup generator for room 214.', 'Test the alarm every Friday.', 'Write a protocol: who checks what, and when.'];
	actions.forEach((a, i) => {
		const y = 1570 + i * 70;
		b += `<rect x="110" y="${y - 32}" width="36" height="36" fill="none" stroke="${INK}" stroke-width="3"/>`;
		b += t(116, y - 2, '✓', 36, { font: 'Arial', fill: BLUE });
		b += t(170, y, a, 38, { font: h.HAND, fill: BLUE });
	});

	b += `<line x1="110" y1="1900" x2="700" y2="1900" stroke="${INK}" stroke-width="3"/>`;
	b += t(130, 1880, 'M. Alvarez', 54, { font: h.HAND, fill: BLUE, rotate: -3 });
	b += t(110, 1940, 'Reporter', 26, { font: 'Arial', fill: '#5a6677' });
	b += `<line x1="860" y1="1900" x2="1490" y2="1900" stroke="${INK}" stroke-width="3"/>`;
	b += t(880, 1880, 'L. Okafor', 54, { font: h.HAND, fill: BLUE, rotate: -2 });
	b += t(860, 1940, 'Laboratory Safety Office: report reviewed', 26, { font: 'Arial', fill: '#5a6677' });
	// stamp
	b += `<g transform="rotate(-12 1280 1400)"><rect x="1110" y="1340" width="340" height="110" rx="8" fill="none" stroke="#b3261e" stroke-width="7"/>${t(1280, 1416, 'REVIEWED', 60, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#b3261e' })}</g>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ef') };
};
