// A radio news script from a small station in Montana. The station, the people and the stories are made up.
export default (h) => {
	const W = 1300, H = 2000;
	const { t, para, HAND, INK } = h;
	const BLACK = '#1f1f1f', RED = '#a3231b', GREY = '#5f5f5f';
	const MONO = 'Courier New';
	let b = `<rect x="50" y="50" width="${W - 100}" height="${H - 100}" fill="#fdfcf7" stroke="#b9b2a0" stroke-width="3"/>`;
	b += t(110, 145, 'MOUNTAIN VALLEY RADIO', 56, { font: 'Arial', weight: 700, fill: BLACK, spacing: 2 });
	b += t(110, 200, 'MORNING NEWS · SCRIPT', 36, { font: 'Arial', weight: 700, fill: RED, spacing: 3 });
	b += t(110, 255, 'Thursday, March 12 · 8:00 a.m. · length 3:00', 34, { font: MONO, fill: BLACK });
	b += `<line x1="110" y1="285" x2="${W - 110}" y2="285" stroke="${BLACK}" stroke-width="5"/>`;
	b += t(110, 335, 'Anchor: Dana Cole', 34, { font: MONO, fill: BLACK, weight: 700 });
	let y = 395;
	const block = (time, slug, text, extra = []) => {
		b += t(110, y, time, 34, { font: MONO, weight: 700, fill: RED });
		b += t(240, y, slug, 38, { font: 'Arial', weight: 700, fill: BLACK });
		y += 50;
		const p = para(text, { x: 240, y, n: 46, size: 31, lh: 42, font: MONO, fill: BLACK });
		b += p.svg;
		y = p.y;
		for (const e of extra) {
			y += 6;
			const q = para(e.text, { x: 240, y, n: 48, size: 28, lh: 37, font: MONO, fill: e.fill ?? GREY, style: e.style ?? 'normal' });
			b += q.svg;
			y = q.y;
		}
		y += 12;
		b += `<line x1="110" y1="${y}" x2="${W - 110}" y2="${y}" stroke="#cfc8b4" stroke-width="2" stroke-dasharray="10 8"/>`;
		y += 46;
	};
	block('0:00', 'OPEN', '"Good morning, Mountain Valley. This is the eight o\'clock news."');
	block('0:10', 'TOP STORY: HIGHWAY 12 CLOSED', 'Rocks fell on Highway 12 near the river bridge, and the road is closed. The highway office reported that nobody was hurt. Workers will be there until noon.', [
		{ text: 'SOUND BITE (0:12): "One lane will be open by noon." Lee Tran, highway office spokesperson', style: 'italic', fill: BLACK },
		{ text: 'SOURCES: highway office (called 7:52), sheriff (called 7:55)' }
	]);
	const yNote = y - 32;
	block('1:10', 'SCHOOL BUS ROUTE 4 CHANGES', 'Route 4 will change on Monday. Buses will stop at the library, not at the post office. The school office said that the change will last two weeks.', [{ text: 'SOURCE: school office (called 7:40)' }]);
	block('1:50', 'LIBRARY CLOSED ON MONDAY', 'The library will be closed on Monday for new carpet. It will be open on Tuesday at nine.', [{ text: 'SOURCE: Sam Ortega, librarian' }]);
	block('2:20', 'WEATHER', 'Sunny this morning, with clouds after lunch. The high today will be 55 degrees. Light snow tonight.');
	b += t(110, y, '2:50', 34, { font: MONO, weight: 700, fill: RED });
	b += t(240, y, 'CLOSE: "More news at nine."', 34, { font: MONO, fill: BLACK });
	// hand notes in the margin
	b += t(520, 395, 'Smile when you read it.', 38, { font: HAND, fill: INK, rotate: -2 });
	b += t(640, yNote - 34, '✓ two sources: OK to read', 38, { font: HAND, fill: INK, rotate: -1 });
	b += t(W - 110, y + 70, 'Read slowly.', 38, { font: HAND, fill: INK, anchor: 'end', rotate: -3 });
	b += t(W / 2, H - 78, 'Mountain Valley Radio · Newsroom · 555-0142', 28, { font: 'Arial', anchor: 'middle', fill: GREY });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d8d3c4') };
};
