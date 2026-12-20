// A city notice of 1900 about the canal (made-up wording; the facts are those of the course reading).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1f1a14';
	let b = `<rect width="${W}" height="${H}" fill="#d9cdb0"/>`;
	b += `<rect x="90" y="90" width="${W - 180}" height="${H - 180}" fill="#e8dfc4" stroke="${INK}" stroke-width="10"/>`;
	b += `<rect x="116" y="116" width="${W - 232}" height="${H - 232}" fill="none" stroke="${INK}" stroke-width="3"/>`;
	const c = W / 2;
	b += t(c, 250, 'SANITARY DISTRICT', 84, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK, spacing: 6 });
	b += t(c, 330, 'OF CHICAGO', 46, { anchor: 'middle', font: 'Georgia', fill: INK, spacing: 4 });
	b += `<line x1="170" y1="375" x2="${W - 170}" y2="375" stroke="${INK}" stroke-width="8"/>`;
	b += t(c, 480, 'NOTICE TO THE PUBLIC', 70, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(c, 620, 'THE RIVER', 150, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += t(c, 760, 'WILL TURN', 150, { anchor: 'middle', font: 'Georgia', weight: 700, fill: INK });
	b += `<line x1="170" y1="815" x2="${W - 170}" y2="815" stroke="${INK}" stroke-width="3"/>`;
	let y = 900;
	const x = 190;
	const P = (s) => { const r = para(s, { x, y, n: 58, size: 44, lh: 62, font: 'Georgia', fill: INK }); b += r.svg; y = r.y + 26; };
	P('In January 1900 the gates of the new canal will be opened. From that day the water of the Chicago River will flow away from the lake, toward the Mississippi River system.');
	P('For many years the waste of our city has gone into the river, and the river has gone into Lake Michigan, where we get our drinking water. Typhoid and cholera have killed many of our neighbors. This must stop.');
	P('The canal is about 28 miles long. It was dug between 1892 and 1900.');
	P('All boat captains are asked to watch the new current. All citizens are asked to be patient.');
	y += 30;
	b += `<line x1="170" y1="${y}" x2="${W - 170}" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
	b += t(c, y + 80, 'By order of the Board of Trustees', 44, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9cdb0') };
};
