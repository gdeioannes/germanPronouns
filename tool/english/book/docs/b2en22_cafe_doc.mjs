// A café notice board (made-up notices, names and phone numbers).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INK = '#2a2a2a';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" rx="14" fill="#7a5230"/>`;
	b += `<rect x="100" y="100" width="${W - 200}" height="${H - 200}" fill="#c99a63"/>`;
	for (let i = 0; i < 260; i++) {
		const x = 110 + ((i * 197) % (W - 220)), y = 110 + ((i * 331) % (H - 220));
		b += `<circle cx="${x}" cy="${y}" r="${2 + (i % 4)}" fill="${i % 2 ? '#b0824f' : '#dcb47f'}" opacity="0.6"/>`;
	}
	const pin = (x, y, c = '#c0392b') => `<circle cx="${x}" cy="${y}" r="16" fill="${c}" stroke="#0004" stroke-width="3"/><circle cx="${x - 5}" cy="${y - 5}" r="5" fill="#fff8"/>`;
	const note = (x, y, w, hh, fill, rot, title, lines, tsize = 62) => {
		const cx = x + w / 2;
		let s = `<g transform="rotate(${rot} ${cx} ${y + hh / 2})">`;
		s += `<rect x="${x + 8}" y="${y + 10}" width="${w}" height="${hh}" fill="#0003"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${fill}"/>`;
		s += pin(cx, y + 28);
		s += t(cx, y + 130, title, tsize, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 3 });
		lines.forEach((l, i) => { s += t(cx, y + 215 + i * 68, l, 46, { anchor: 'middle', font: 'Georgia', fill: INK }); });
		return s + '</g>';
	};
	// header card
	b += `<rect x="290" y="150" width="1020" height="130" fill="#fffdf4" stroke="${INK}" stroke-width="5"/>`;
	b += t(W / 2, 240, 'WHAT\'S ON THIS WEEK', 62, { anchor: 'middle', font: 'Arial', weight: 700, fill: INK, spacing: 4 });
	b += note(170, 350, 590, 450, '#fff3a6', -2, 'OPEN MIC', ['Thursday, 7 p.m.', 'Sign up at the counter.', 'Free!']);
	b += note(840, 340, 590, 450, '#bfe3f5', 2, 'GUITAR LESSONS', ['Ben: 555-0132', '$20 an hour', 'Nobody is too old!'], 58);
	b += note(170, 890, 590, 450, '#f8c9d4', 2, 'LOST KEY', ['Somebody lost a key', 'on Friday.', 'Please ask at the counter.']);
	b += note(840, 880, 590, 450, '#c9ecc4', -2, 'ROOM FOR RENT', ['Near the bus stop', '$700 a month', 'Call Maya: 555-0119'], 58);
	b += note(210, 1440, 1180, 400, '#fffdf4', -1, 'BOOK CLUB', ['First Monday, 6 p.m.', 'We read, drink coffee and talk.', 'Although we are loud, everybody is welcome!']);
	b += `<rect x="350" y="1930" width="900" height="110" fill="#2a2a2a"/>`;
	b += t(W / 2, 2005, 'Wi-Fi is free for customers.', 54, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fffdf4' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cfc9ba') };
};
