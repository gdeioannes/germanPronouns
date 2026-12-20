// A made-up simplified water-level chart. Only three values are plotted (about 6,417 ft in 1941, about 6,372 ft in 1982, target 6,392 ft set in 1994).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#2b2a26';
	const F = 'Arial';
	let b = '';
	b += `<rect x="90" y="90" width="${W - 180}" height="130" fill="#b5822a"/>`;
	b += t(W / 2, 175, 'MONO LAKE · WATER LEVEL', 62, { anchor: 'middle', font: F, weight: 700, fill: '#ffffff', spacing: 3 });
	b += t(W / 2, 270, 'A simplified chart, feet above sea level (all numbers about)', 34, { anchor: 'middle', font: F, fill: INK });
	// plot area
	const x0 = 260, x1 = 1480, yTop = 380, yBot = 1160;
	const lo = 6360, hi = 6425;
	const X = (yr) => x0 + (yr - 1940) / (1996 - 1940) * (x1 - x0);
	const Y = (ft) => yBot - (ft - lo) / (hi - lo) * (yBot - yTop);
	b += `<rect x="${x0}" y="${yTop}" width="${x1 - x0}" height="${yBot - yTop}" fill="#fffdf6" stroke="${INK}" stroke-width="2"/>`;
	for (const ft of [6370, 6380, 6390, 6400, 6410, 6420]) {
		b += `<line x1="${x0}" y1="${Y(ft)}" x2="${x1}" y2="${Y(ft)}" stroke="#d8d2c0" stroke-width="1.5"/>`;
		b += t(x0 - 16, Y(ft) + 12, String(ft).replace(/(\d)(\d{3})/, '$1,$2'), 30, { anchor: 'end', font: F, fill: INK });
	}
	for (const yr of [1940, 1950, 1960, 1970, 1980, 1990]) {
		b += `<line x1="${X(yr)}" y1="${yBot}" x2="${X(yr)}" y2="${yBot + 14}" stroke="${INK}" stroke-width="2"/>`;
		b += t(X(yr), yBot + 52, String(yr), 30, { anchor: 'middle', font: F, fill: INK });
	}
	// target dashed line (6,392 ft)
	b += `<line x1="${x0}" y1="${Y(6392)}" x2="${x1}" y2="${Y(6392)}" stroke="#2c6e49" stroke-width="5" stroke-dasharray="18 12"/>`;
	b += t(x1 - 12, Y(6392) - 16, 'target 6,392 ft (set in 1994)', 32, { anchor: 'end', font: F, weight: 700, fill: '#2c6e49' });
	// lake level line between the two points
	b += `<line x1="${X(1941)}" y1="${Y(6417)}" x2="${X(1982)}" y2="${Y(6372)}" stroke="#a8442a" stroke-width="7"/>`;
	b += `<circle cx="${X(1941)}" cy="${Y(6417)}" r="13" fill="#a8442a"/>`;
	b += `<circle cx="${X(1982)}" cy="${Y(6372)}" r="13" fill="#a8442a"/>`;
	b += t(X(1941) + 24, Y(6417) - 22, '1941: about 6,417 ft', 32, { font: F, weight: 700, fill: '#a8442a' });
	b += t(X(1982) - 20, Y(6372) + 56, '1982: about 6,372 ft', 32, { anchor: 'middle', font: F, weight: 700, fill: '#a8442a' });
	b += t(X(1965), Y(6396) - 70, 'about 45 ft lower', 32, { font: F, fill: '#a8442a', rotate: 0 });
	// notes
	b += t(120, 1330, 'Notes', 44, { font: F, weight: 700, fill: INK });
	const notes = [
		['1941', 'Los Angeles begins to take water from the streams that feed the lake.'],
		['1978', 'The Mono Lake Committee is formed.'],
		['1983', 'The California Supreme Court recognizes the public trust.'],
		['1994', 'The State Water Board sets the target: 6,392 feet.']
	];
	let y = 1410;
	for (const [yr, text] of notes) {
		b += t(120, y, yr, 40, { font: F, weight: 700, fill: '#b5822a' });
		b += para(text, { x: 280, y, n: 58, size: 38, lh: 52, font: F, fill: INK }).svg;
		y += 130;
	}
	b += para('The line between 1941 and 1982 is drawn straight to keep the chart simple. Real levels went up and down from year to year.', { x: 120, y: 1990, n: 80, size: 30, lh: 44, font: F, fill: '#5a5547' }).svg;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#faf6ea') };
};
