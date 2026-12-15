// A page of a visitor's guide to the falls (made-up guide; the 1969 facts are from the course reading).
export default (h) => {
	const W = 1600, H = 2300;
	const { t } = h;
	const TEAL = '#1b5e6b', SAND = '#f4ead2';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffdf7" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="340" fill="${TEAL}"/>`;
	b += t(W / 2, 175, "VISITOR'S GUIDE", 60, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#bfe3e8', spacing: 9 });
	b += t(W / 2, 290, 'The Falls', 130, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff' });
	b += t(W / 2, 365, 'New York, USA  ·  Ontario, Canada', 44, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#d6eef1' });
	const L = 170;
	b += t(L, 510, 'A SUMMER WITHOUT WATER', 44, { font: 'Arial', weight: 700, fill: TEAL, spacing: 4 });
	b += `<line x1="${L}" y1="535" x2="${W - L}" y2="535" stroke="${TEAL}" stroke-width="4"/>`;
	// timeline
	const items = [
		['JUNE 1969', 'A temporary dam stops the water on the American side.'],
		['5 MONTHS', 'Engineers study the dry rock.'],
		['THEN', 'They decide to leave the rocks where they are.'],
		['NOVEMBER', 'The dam is removed. The water comes back.']
	];
	b += `<line x1="${L + 28}" y1="640" x2="${L + 28}" y2="1130" stroke="${TEAL}" stroke-width="6"/>`;
	items.forEach(([k, s], i) => {
		const y = 640 + i * 165;
		b += `<circle cx="${L + 28}" cy="${y}" r="20" fill="${TEAL}"/>`;
		b += t(L + 80, y - 8, k, 36, { font: 'Arial', weight: 700, fill: '#a8561e', spacing: 3 });
		b += t(L + 80, y + 52, s, 46, { font: 'Georgia', fill: '#222' });
	});
	// good to know
	b += `<rect x="${L}" y="1350" width="${W - 2 * L}" height="640" fill="${SAND}" stroke="#b89b57" stroke-width="4"/>`;
	b += t(L + 40, 1430, 'GOOD TO KNOW', 44, { font: 'Arial', weight: 700, fill: '#7a5a1c', spacing: 4 });
	const tips = [
		'Wear a raincoat: the mist is everywhere.',
		'The bigger falls are the Horseshoe Falls,',
		'    on the Canadian side.',
		'Crossing the bridge into Canada?',
		'    Bring your passport.'
	];
	tips.forEach((s, i) => (b += t(L + 40, 1530 + i * 90, s.startsWith(' ') ? s.trim() : '•  ' + s, 48, { font: 'Georgia', fill: '#222' }).replace(`x="${L + 40}"`, `x="${s.startsWith(' ') ? L + 92 : L + 40}"`)));
	b += t(W / 2, 2130, 'Enjoy your visit!', 44, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9e6e8') };
};
