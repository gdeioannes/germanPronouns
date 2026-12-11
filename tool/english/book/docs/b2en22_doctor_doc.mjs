// An appointment card and a medicine label (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	let b = '';
	// appointment card
	const cx = 150, cy = 120, cw = 1300, chh = 900;
	b += `<rect x="${cx + 10}" y="${cy + 14}" width="${cw}" height="${chh}" rx="30" fill="#00000022"/>`;
	b += `<rect x="${cx}" y="${cy}" width="${cw}" height="${chh}" rx="30" fill="#fffdf4" stroke="#2d5a6b" stroke-width="8"/>`;
	b += `<rect x="${cx}" y="${cy}" width="${cw}" height="190" rx="30" fill="#2d5a6b"/><rect x="${cx}" y="${cy + 150}" width="${cw}" height="40" fill="#2d5a6b"/>`;
	b += t(W / 2, cy + 90, 'MAPLE STREET FAMILY CLINIC', 78, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fffdf4', spacing: 2 });
	b += t(W / 2, cy + 155, '214 Maple Street · Phone 555-0142', 50, { anchor: 'middle', font: 'Georgia', fill: '#dbe9ee' });
	b += t(W / 2, cy + 275, 'APPOINTMENT CARD', 66, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#2d5a6b', spacing: 5 });
	const rows = [['Patient:', 'Tom Baker'], ['Doctor:', 'Dr. Rivera'], ['Day:', 'Thursday'], ['Time:', '2:30 p.m.']];
	rows.forEach(([k, v], i) => {
		const y = cy + 380 + i * 100;
		b += t(cx + 90, y, k, 54, { font: 'Georgia', fill: '#555' });
		b += t(cx + 330, y, v, 62, { font: 'Segoe Print', fill: '#1d3f8f' });
		b += `<line x1="${cx + 320}" y1="${y + 14}" x2="${cx + cw - 90}" y2="${y + 14}" stroke="#bbb" stroke-width="3"/>`;
	});
	b += para('Please arrive 10 minutes early. If you can\'t come, please call us.', { x: cx + 90, y: cy + 820, n: 54, size: 44, fill: '#2d5a6b', font: 'Georgia', style: 'italic', lh: 56 }).svg;
	// medicine label on a brown bottle
	const bx = 250, by = 1180, bw = 1100, bh = 880;
	b += `<rect x="${bx - 60}" y="${by - 40}" width="${bw + 120}" height="${bh + 80}" rx="60" fill="#8a5a1b"/>`;
	b += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14" fill="#ffffff" stroke="#222" stroke-width="6"/>`;
	b += `<rect x="${bx}" y="${by}" width="${bw}" height="150" rx="14" fill="#b3261e"/><rect x="${bx}" y="${by + 110}" width="${bw}" height="40" fill="#b3261e"/>`;
	b += t(bx + bw / 2, by + 100, 'COUGH SYRUP', 90, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(bx + 60, by + 240, 'Patient: Tom Baker', 54, { font: 'Courier New', weight: 700, fill: '#222' });
	b += t(bx + 60, by + 310, 'Dr. Rivera', 54, { font: 'Courier New', weight: 700, fill: '#222' });
	b += `<line x1="${bx + 40}" y1="${by + 350}" x2="${bx + bw - 40}" y2="${by + 350}" stroke="#222" stroke-width="4"/>`;
	b += t(bx + 60, by + 440, 'Take 2 teaspoons,', 66, { font: 'Arial', weight: 700, fill: '#222' });
	b += t(bx + 60, by + 520, '3 times a day.', 66, { font: 'Arial', weight: 700, fill: '#222' });
	b += t(bx + 60, by + 625, 'Do not drive.', 56, { font: 'Arial', fill: '#b3261e', weight: 700 });
	b += t(bx + 60, by + 705, 'Keep away from children.', 56, { font: 'Arial', fill: '#222' });
	b += `<rect x="${bx + bw - 250}" y="${by + 640}" width="180" height="180" rx="14" fill="#fff" stroke="#222" stroke-width="5"/>`;
	b += `<path d="M ${bx + bw - 160} ${by + 660} v 120 M ${bx + bw - 210} ${by + 720} h 100" stroke="#b3261e" stroke-width="28"/>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e7efe6') };
};
