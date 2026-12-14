// A made-up radio program guide page for one Sunday evening in 1938 (invented station and shows).
export default (h) => {
	const W = 1600, H = 2300;
	const { t, HAND, INK } = h;
	const BROWN = '#5b3a1e', RED = '#a3231b', PAPER = '#f4ead2';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="${PAPER}" stroke="${BROWN}" stroke-width="8"/>`;
	b += `<rect x="90" y="90" width="${W - 180}" height="${H - 180}" fill="none" stroke="${BROWN}" stroke-width="2"/>`;
	b += t(W / 2, 240, 'GARDEN STATE RADIO', 100, { anchor: 'middle', font: 'Georgia', weight: 700, fill: BROWN, spacing: 6 });
	b += t(W / 2, 320, 'TONIGHT ON THE AIR', 54, { anchor: 'middle', font: 'Georgia', fill: RED, spacing: 8 });
	b += `<line x1="170" y1="360" x2="${W - 170}" y2="360" stroke="${BROWN}" stroke-width="5"/>`;
	b += `<line x1="170" y1="374" x2="${W - 170}" y2="374" stroke="${BROWN}" stroke-width="2"/>`;
	b += t(W / 2, 450, 'Sunday evening, October 30, 1938', 50, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#2b2b2b' });
	const rows = [
		['7:00 p.m.', 'Sunday Concert', 'The city orchestra plays favorite waltzes.'],
		['7:30 p.m.', 'The Laugh Hour', 'A comedy show with songs and jokes.'],
		['8:00 p.m.', 'Play of the Week', 'A story from a famous novel, told like the news.'],
		['9:00 p.m.', 'News Bulletin', 'Five minutes of the latest news.'],
		['9:05 p.m.', 'Dance Music', 'The best bands of the week.'],
		['10:00 p.m.', 'Good Night Hour', 'Soft songs for the end of the day.']
	];
	let y = 560;
	for (const [time, name, text] of rows) {
		b += t(170, y, time, 50, { font: 'Georgia', weight: 700, fill: RED });
		b += t(560, y, name, 52, { font: 'Georgia', weight: 700, fill: '#222' });
		b += t(560, y + 56, text, 38, { font: 'Georgia', fill: '#444' });
		b += `<line x1="170" y1="${y + 100}" x2="${W - 170}" y2="${y + 100}" stroke="#b9a77f" stroke-width="2" stroke-dasharray="10 8"/>`;
		y += 220;
	}
	// hand-drawn circle and note around the play
	b += `<rect x="135" y="925" width="1330" height="190" rx="40" fill="none" stroke="${INK}" stroke-width="7" transform="rotate(-0.6 800 1020)"/>`;
	b += t(1010, 1230, 'Tune in on time!', 50, { font: HAND, fill: INK, rotate: -4 });
	b += `<rect x="170" y="1930" width="${W - 340}" height="170" fill="none" stroke="${BROWN}" stroke-width="3"/>`;
	b += t(W / 2, 2010, 'Programs may change without notice.', 44, { anchor: 'middle', font: 'Georgia', fill: '#333' });
	b += t(W / 2, 2072, 'Please keep your radio tuned to this station.', 44, { anchor: 'middle', font: 'Georgia', fill: '#333' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d8cfba') };
};
