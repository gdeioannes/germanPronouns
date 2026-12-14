// A tunnel opening schedule (example times, made up).
export default (h) => {
	const W = 2100, H = 1400;
	const { t } = h;
	let b = '';
	b += `<rect x="70" y="60" width="1960" height="1280" rx="24" fill="#fdfcf6" stroke="#14456b" stroke-width="10"/>`;
	b += `<rect x="70" y="60" width="1960" height="190" rx="24" fill="#14456b"/><rect x="70" y="200" width="1960" height="50" fill="#14456b"/>`;
	b += t(W / 2, 150, 'TUNNEL TO WHITTIER', 84, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 6 });
	b += t(W / 2, 220, 'Opening schedule', 52, { anchor: 'middle', font: 'Arial', fill: '#cfe0ee' });
	// table
	const x0 = 140, cw = [640, 620, 580], y0 = 300, rh = 105;
	const heads = ['Season', 'First opening', 'Last opening'];
	const rows = [['Summer (May to September)', '5:30 a.m.', '10:30 p.m.'], ['Winter (October to April)', '7:00 a.m.', '9:30 p.m.']];
	let x = x0;
	heads.forEach((s, i) => { b += `<rect x="${x}" y="${y0}" width="${cw[i]}" height="${rh}" fill="#e4ecf3" stroke="#14456b" stroke-width="4"/>` + t(x + 25, y0 + 70, s, 46, { font: 'Arial', weight: 700, fill: '#14456b' }); x += cw[i]; });
	rows.forEach((r, j) => { x = x0; r.forEach((s, i) => { b += `<rect x="${x}" y="${y0 + rh * (j + 1)}" width="${cw[i]}" height="${rh}" fill="#fff" stroke="#14456b" stroke-width="4"/>` + t(x + 25, y0 + rh * (j + 1) + 70, s, 46, { font: i ? 'Segoe Print' : 'Arial', fill: i ? '#1d3f8f' : '#222' }); x += cw[i]; }); });
	b += t(x0, 705, 'Toward Whittier: on the hour.', 52, { font: 'Arial', weight: 700, fill: '#14456b' });
	b += t(x0, 780, 'Away from Whittier: on the half hour.', 52, { font: 'Arial', weight: 700, fill: '#14456b' });
	const rules = ['Cars and trains use the same tunnel.', 'Traffic goes in one direction at a time.', 'Be at the gate 15 minutes before the opening.', 'The tunnel is closed at night.'];
	rules.forEach((s, i) => { const y = 905 + i * 90; b += `<circle cx="175" cy="${y - 14}" r="16" fill="#c0392b"/>` + t(225, y, s, 50, { font: 'Georgia', fill: '#222' }); });
	b += t(x0, 1280, 'Example schedule. Check the real times before you travel.', 40, { font: 'Georgia', style: 'italic', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dde6ee') };
};
