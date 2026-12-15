// A trail map of a made-up state park in the mountains. The park, its lakes, trails and peaks are invented.
export default (h) => {
	const W = 1800, H = 1200;
	const { t, HAND, INK } = h;
	const GREEN = '#dbe6c4', DARK = '#2f4a2a', BLUE = '#8fc3e0', BLUEL = '#3f7fa8', BROWN = '#7a4a22', RED = '#b4432a';
	let b = `<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="${GREEN}" stroke="${DARK}" stroke-width="6"/>`;
	// contour rings around the peak, then the title band over them
	const peak = { x: 1330, y: 330 };
	for (const r of [260, 200, 140, 80]) b += `<ellipse cx="${peak.x}" cy="${peak.y + 40}" rx="${r * 1.35}" ry="${r}" fill="none" stroke="#b9c9a0" stroke-width="3"/>`;
	b += `<rect x="30" y="30" width="${W - 60}" height="110" fill="${DARK}"/>`;
	b += t(70, 105, 'PINE LAKE STATE PARK · TRAIL MAP', 62, { font: 'Georgia', weight: 700, fill: '#f6f1e4', spacing: 2 });
	// Pine Lake and the Silver River
	b += `<path d="M300 520 C250 430 360 380 470 400 C600 380 700 450 660 560 C640 650 520 690 410 650 C330 630 320 580 300 520 Z" fill="${BLUE}" stroke="${BLUEL}" stroke-width="5"/>`;
	b += t(480, 535, 'Pine Lake', 46, { font: 'Georgia', style: 'italic', fill: '#1b4a6a', anchor: 'middle', weight: 700 });
	b += `<path d="M665 540 C770 560 810 640 790 740 C775 860 840 980 820 1120" fill="none" stroke="${BLUEL}" stroke-width="12" stroke-linecap="round"/>`;
	b += t(790, 1045, 'the Silver River', 36, { font: 'Georgia', style: 'italic', fill: '#1b4a6a', anchor: 'end' });
	// Eagle Creek runs from the mountain into the river
	b += `<path d="M1290 440 C1250 520 1100 590 950 600 C880 604 830 604 795 604" fill="none" stroke="${BLUEL}" stroke-width="6" stroke-linecap="round"/>`;
	b += t(1010, 570, 'Eagle Creek', 32, { font: 'Georgia', style: 'italic', fill: '#1b4a6a', rotate: -6 });
	// Little Bear Lake
	b += `<ellipse cx="1620" cy="640" rx="85" ry="52" fill="${BLUE}" stroke="${BLUEL}" stroke-width="4"/>`;
	b += t(1620, 730, 'Little Bear Lake', 32, { font: 'Georgia', style: 'italic', fill: '#1b4a6a', anchor: 'middle' });
	// mountains
	const mtn = (x, y, s, fill = '#8a7b66') => `<polygon points="${x - 80 * s},${y + 55 * s} ${x},${y - 50 * s} ${x + 80 * s},${y + 55 * s}" fill="${fill}" stroke="${BROWN}" stroke-width="3"/><polygon points="${x - 22 * s},${y - 14 * s} ${x},${y - 50 * s} ${x + 22 * s},${y - 14 * s} ${x + 6 * s},${y - 8 * s} ${x - 6 * s},${y - 18 * s}" fill="#fbfbf8"/>`;
	b += mtn(1130, 300, 1.1);
	b += mtn(1560, 300, 1.2);
	b += mtn(peak.x, peak.y, 1.5, '#948469');
	b += t(1400, 465, 'Mount Larkin', 38, { font: 'Georgia', weight: 700, fill: '#3b2a14' });
	b += t(1400, 510, '8,420 ft', 34, { font: 'Georgia', fill: '#3b2a14' });
	b += t(1360, 200, 'the Larkin Mountains', 40, { font: 'Georgia', style: 'italic', anchor: 'middle', fill: '#3b2a14', spacing: 2 });
	// trails
	const trail = (d, col) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="9" stroke-dasharray="26 14" stroke-linecap="round"/>`;
	b += trail('M420 700 C320 690 260 600 290 520 C320 430 420 360 520 380 C620 390 680 470 650 560 C620 660 520 720 420 700', '#2f8f3a');
	b += trail('M560 800 C640 790 720 750 790 700', '#2f8f3a');
	b += trail('M560 800 C680 880 880 900 1000 860 C1100 820 1150 740 1190 650', '#e08a1e');
	b += trail('M1190 650 C1230 580 1290 520 1315 430', RED);
	b += trail('M1190 650 C1260 720 1340 740 1420 720', RED);
	// places
	const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${DARK}" stroke-width="4"/>`;
	b += `<rect x="535" y="775" width="50" height="46" fill="#fff" stroke="${DARK}" stroke-width="5"/>`;
	b += t(525, 765, 'Visitor Center', 36, { font: 'Arial', weight: 700, fill: DARK, anchor: 'end' });
	b += `<rect x="410" y="800" width="46" height="46" rx="6" fill="#2a5a9a"/>` + t(433, 835, 'P', 36, { font: 'Arial', weight: 700, fill: '#fff', anchor: 'middle' });
	b += t(433, 890, 'Parking', 30, { font: 'Arial', fill: DARK, anchor: 'middle' });
	b += dot(790, 700) + t(822, 706, 'Silver Falls', 34, { font: 'Arial', weight: 700, fill: DARK });
	b += dot(1000, 860) + `<polygon points="960,860 985,815 1010,860" fill="#e8a33a" stroke="${DARK}" stroke-width="3" transform="translate(-60 -5)"/>`;
	b += t(1000, 925, 'Campground', 34, { font: 'Arial', weight: 700, fill: DARK, anchor: 'middle' });
	b += dot(1420, 720) + t(1420, 785, 'Granite Point', 34, { font: 'Arial', weight: 700, fill: DARK, anchor: 'middle' });
	b += `<rect x="150" y="640" width="64" height="30" fill="#c08a4a" stroke="${BROWN}" stroke-width="3"/>`;
	b += t(182, 705, 'Picnic Area', 32, { font: 'Arial', weight: 700, fill: DARK, anchor: 'middle' });
	// legend
	b += `<rect x="1140" y="870" width="610" height="280" fill="#fbf8ee" stroke="${DARK}" stroke-width="4"/>`;
	b += t(1170, 920, 'TRAILS', 34, { font: 'Arial', weight: 700, fill: DARK, spacing: 3 });
	const leg = [
		['#2f8f3a', 'Lakeshore Loop · 2.5 miles · easy'],
		['#2f8f3a', 'Silver Falls Trail · 1.5 miles · easy'],
		['#e08a1e', 'Eagle Creek Trail · 4 miles · moderate'],
		['#b4432a', 'Summit Trail · 6 miles · hard']
	];
	leg.forEach(([c, s], i) => {
		const yy = 970 + i * 40;
		b += `<line x1="1170" y1="${yy - 9}" x2="1215" y2="${yy - 9}" stroke="${c}" stroke-width="8" stroke-dasharray="14 8"/>`;
		b += t(1235, yy, s, 26, { font: 'Arial', fill: '#222' });
	});
	b += t(1170, 1130, 'Dogs on a leash. Fires only in the campground.', 24, { font: 'Arial', style: 'italic', fill: '#222' });
	// north arrow, scale, note
	b += `<polygon points="150,260 175,330 150,315 125,330" fill="${DARK}"/>` + t(150, 245, 'N', 40, { font: 'Georgia', weight: 700, anchor: 'middle', fill: DARK });
	b += `<line x1="110" y1="1090" x2="310" y2="1090" stroke="${DARK}" stroke-width="6"/><line x1="110" y1="1075" x2="110" y2="1105" stroke="${DARK}" stroke-width="5"/><line x1="310" y1="1075" x2="310" y2="1105" stroke="${DARK}" stroke-width="5"/>`;
	b += t(210, 1060, '1 mile', 30, { font: 'Arial', anchor: 'middle', fill: DARK });
	b += t(520, 1090, 'Park office 555-0167', 28, { font: 'Arial', fill: DARK });
	b += t(290, 975, 'Start at the Visitor Center', 34, { font: HAND, fill: INK, rotate: -2 });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#c9d6b0') };
};
