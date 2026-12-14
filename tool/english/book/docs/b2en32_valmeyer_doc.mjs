// A town flood map with a move plan. The town, its streets and the numbers are made up.
export default (h) => {
	const W = 1500, H = 2150;
	const { t, para } = h;
	const INK = '#1f2a33';
	let b = '';
	// header
	b += `<rect x="60" y="60" width="${W - 120}" height="200" fill="#2f5d73"/>`;
	b += t(W / 2, 150, 'TOWN OF ELMFORD', 78, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fbf8ef', spacing: 4 });
	b += t(W / 2, 220, 'FLOOD MAP AND MOVE PLAN', 52, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#f3d98b', spacing: 3 });
	// map frame
	const mx = 80, my = 300, mw = W - 160, mh = 900;
	b += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" fill="#eef0e2" stroke="${INK}" stroke-width="4"/>`;
	// flood zone (light blue) and river
	b += `<path d="M${mx} ${my} H${mx + 700} C${mx + 640} ${my + 220} ${mx + 760} ${my + 420} ${mx + 690} ${my + 600} C${mx + 640} ${my + 760} ${mx + 700} ${my + 840} ${mx + 680} ${my + mh} H${mx} Z" fill="#cfe4ef"/>`;
	for (let i = 0; i < 26; i++) b += `<line x1="${mx + 20 + i * 26}" y1="${my}" x2="${mx - 40 + i * 26}" y2="${my + mh}" stroke="#a9cfe3" stroke-width="2"/>`;
	b += `<path d="M${mx} ${my} H${mx + 250} C${mx + 190} ${my + 200} ${mx + 280} ${my + 420} ${mx + 220} ${my + 620} C${mx + 180} ${my + 760} ${mx + 240} ${my + 830} ${mx + 220} ${my + mh} H${mx} Z" fill="#6fa8c9"/>`;
	b += t(mx + 110, my + 450, 'RIVER', 44, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fbf8ef', rotate: -90, spacing: 6 });
	// levee
	b += `<path d="M${mx + 270} ${my} C${mx + 210} ${my + 200} ${mx + 300} ${my + 420} ${mx + 240} ${my + 620} C${mx + 200} ${my + 760} ${mx + 260} ${my + 830} ${mx + 240} ${my + mh}" fill="none" stroke="#7b4a24" stroke-width="16" stroke-dasharray="40 14"/>`;
	b += `<rect x="${mx + 285}" y="${my + 40}" width="130" height="44" fill="#fbf8ef" stroke="#7b4a24" stroke-width="3"/>` + t(mx + 350, my + 72, 'LEVEE', 30, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#7b4a24' });
	// old town
	const blocks = [[320, 200], [320, 330], [320, 470], [320, 610], [320, 740], [500, 200], [500, 330], [500, 470], [500, 610], [500, 740]];
	for (const [bx, by] of blocks) for (let i = 0; i < 3; i++) b += `<rect x="${mx + bx + i * 50}" y="${my + by}" width="38" height="30" fill="#c98f5e" stroke="${INK}" stroke-width="2"/>`;
	b += `<rect x="${mx + 340}" y="${my + 505}" width="96" height="50" fill="#9aa7b5" stroke="${INK}" stroke-width="3"/>` + t(mx + 388, my + 540, 'School', 22, { anchor: 'middle', font: 'Arial', weight: 700 });
	b += `<rect x="${mx + 520}" y="${my + 640}" width="90" height="50" fill="#b99aa7" stroke="${INK}" stroke-width="3"/>` + t(mx + 565, my + 672, 'Church', 22, { anchor: 'middle', font: 'Arial', weight: 700 });
	b += `<rect x="${mx + 520}" y="${my + 250}" width="120" height="40" fill="#d9776a" stroke="${INK}" stroke-width="3"/>` + t(mx + 580, my + 278, 'Fire station', 20, { anchor: 'middle', font: 'Arial', weight: 700 });
	b += `<line x1="${mx + 330}" y1="${my + 300}" x2="${mx + 660}" y2="${my + 300}" stroke="#555" stroke-width="10"/>` + t(mx + 480, my + 322, 'Main Street', 20, { anchor: 'middle', font: 'Arial', style: 'italic' });
	b += t(mx + 470, my + 150, 'OLD ELMFORD', 36, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(mx + 530, my + 880, 'FLOOD ZONE: the 1993 water level', 28, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#2f5d73' });
	// bluff (contours) and new town
	for (let i = 0; i < 4; i++) b += `<ellipse cx="${mx + 1040}" cy="${my + 420}" rx="${300 - i * 50}" ry="${340 - i * 60}" fill="${['#d9d79a', '#c9c785', '#b9b673', '#a9a662'][i]}" stroke="#7f7d44" stroke-width="2"/>`;
	b += t(mx + 1040, my + 150, 'THE BLUFF', 40, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(mx + 1040, my + 192, '320 feet above the old streets', 26, { anchor: 'middle', font: 'Arial', style: 'italic', fill: INK });
	b += t(mx + 1040, my + 280, 'NEW ELMFORD', 34, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#1f4d2a' });
	for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) b += `<rect x="${mx + 880 + c * 60}" y="${my + 320 + r * 50}" width="38" height="28" fill="#e9b98d" stroke="${INK}" stroke-width="2"/>`;
	b += `<rect x="${mx + 880}" y="${my + 490}" width="130" height="60" fill="#8fa8c2" stroke="${INK}" stroke-width="3"/>` + t(mx + 945, my + 527, 'New school', 22, { anchor: 'middle', font: 'Arial', weight: 700 });
	b += `<rect x="${mx + 1040}" y="${my + 490}" width="130" height="60" fill="#7fb36b" stroke="${INK}" stroke-width="3"/>` + t(mx + 1105, my + 527, 'Park', 24, { anchor: 'middle', font: 'Arial', weight: 700 });
	// road
	b += `<path d="M${mx + 660} ${my + 610} C${mx + 740} ${my + 600} ${mx + 780} ${my + 560} ${mx + 880} ${my + 580}" fill="none" stroke="#555" stroke-width="12"/>`;
	b += `<rect x="${mx + 680}" y="${my + 640}" width="190" height="58" fill="#fbf8ef" stroke="#555" stroke-width="3"/>` + t(mx + 775, my + 665, 'Hill Road', 26, { anchor: 'middle', font: 'Arial', weight: 700 }) + t(mx + 775, my + 690, '3 miles', 22, { anchor: 'middle', font: 'Arial' });
	// compass
	b += `<g transform="translate(${mx + mw - 70} ${my + 80})"><circle r="38" fill="#fbf8ef" stroke="${INK}" stroke-width="3"/><path d="M0 -30 L9 8 L0 0 L-9 8 Z" fill="${INK}"/>${t(0, -46, 'N', 24, { anchor: 'middle', font: 'Arial', weight: 700 })}</g>`;
	// legend
	const ly = my + mh + 40;
	b += `<rect x="${mx}" y="${ly}" width="${mw}" height="90" fill="#fbf8ef" stroke="${INK}" stroke-width="2"/>`;
	b += `<rect x="${mx + 30}" y="${ly + 28}" width="50" height="34" fill="#cfe4ef" stroke="#6fa8c9" stroke-width="3"/>` + t(mx + 95, ly + 55, 'Flood zone', 26, { font: 'Arial' });
	b += `<line x1="${mx + 330}" y1="${ly + 45}" x2="${mx + 400}" y2="${ly + 45}" stroke="#7b4a24" stroke-width="12" stroke-dasharray="24 8"/>` + t(mx + 415, ly + 55, 'Levee', 26, { font: 'Arial' });
	b += `<rect x="${mx + 560}" y="${ly + 28}" width="50" height="34" fill="#c98f5e" stroke="${INK}" stroke-width="2"/>` + t(mx + 625, ly + 55, 'Old houses', 26, { font: 'Arial' });
	b += `<rect x="${mx + 880}" y="${ly + 28}" width="50" height="34" fill="#e9b98d" stroke="${INK}" stroke-width="2"/>` + t(mx + 945, ly + 55, 'New houses', 26, { font: 'Arial' });
	// plan
	const py = ly + 170;
	b += t(80, py, 'THE MOVE PLAN', 52, { font: 'Georgia', weight: 700, fill: '#2f5d73', spacing: 2 });
	b += `<line x1="80" y1="${py + 22}" x2="${W - 80}" y2="${py + 22}" stroke="#2f5d73" stroke-width="5"/>`;
	const steps = [
		['1', 'Town vote', 'Saturday, October 9, from 10 a.m. to 6 p.m., at the school.'],
		['2', 'Buyout letters', 'Mailed to homeowners in November.'],
		['3', 'New streets and a new school', 'Built next year and finished in August.'],
		['4', 'First families move up', 'In September, to New Elmford on the bluff.'],
		['5', 'The old town', 'Becomes a park by the river. No new houses in the flood zone.']
	];
	steps.forEach(([n, head, body], i) => {
		const y = py + 90 + i * 100;
		b += `<circle cx="116" cy="${y - 10}" r="34" fill="#2f5d73"/>` + t(116, y + 3, n, 40, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fbf8ef' });
		b += t(180, y - 8, head, 36, { font: 'Georgia', weight: 700, fill: INK });
		b += t(180, y + 30, body, 30, { font: 'Georgia', fill: INK });
	});
	b += `<rect x="80" y="${H - 140}" width="${W - 160}" height="76" fill="#f3d98b" stroke="${INK}" stroke-width="3"/>`;
	b += t(W / 2, H - 92, 'Questions? Town Office, open Monday to Friday, 9 a.m. to 4 p.m. · Phone 555-0134', 28, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ef') };
};
