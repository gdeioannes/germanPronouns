// The front page of a made-up 1935 local newspaper (invented paper, headlines and places).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#1f1b16', GREY = '#5f574a';
	let b = `<rect width="${W}" height="${H}" fill="#bfb497"/>`;
	const x0 = 100, w0 = W - 200, y0 = 60, h0 = H - 120;
	b += `<rect x="${x0 + 10}" y="${y0 + 14}" width="${w0}" height="${h0}" fill="#00000030"/>`;
	b += `<rect x="${x0}" y="${y0}" width="${w0}" height="${h0}" fill="#e9dfc2"/>`;
	b += t(W / 2, y0 + 130, 'The Panhandle Courier', 112, { font: 'Georgia', weight: 700, style: 'italic', fill: INK, anchor: 'middle' });
	b += `<line x1="${x0 + 70}" y1="${y0 + 165}" x2="${x0 + w0 - 70}" y2="${y0 + 165}" stroke="${INK}" stroke-width="6"/>`;
	b += `<line x1="${x0 + 70}" y1="${y0 + 178}" x2="${x0 + w0 - 70}" y2="${y0 + 178}" stroke="${INK}" stroke-width="2"/>`;
	b += t(x0 + 80, y0 + 225, 'Vol. XIV', 34, { font: 'Georgia', fill: GREY });
	b += t(W / 2, y0 + 225, 'Monday, April 15, 1935', 34, { font: 'Georgia', fill: GREY, anchor: 'middle' });
	b += t(x0 + w0 - 80, y0 + 225, 'Price 3 cents', 34, { font: 'Georgia', fill: GREY, anchor: 'end' });
	b += `<line x1="${x0 + 70}" y1="${y0 + 248}" x2="${x0 + w0 - 70}" y2="${y0 + 248}" stroke="${INK}" stroke-width="2"/>`;
	const L = x0 + 80, R = x0 + w0 - 80, CW = R - L;
	// headline
	b += t(W / 2, y0 + 350, 'BLACK DUST TURNS SUNDAY', 84, { font: 'Georgia', weight: 700, fill: INK, anchor: 'middle' });
	b += t(W / 2, y0 + 440, 'AFTERNOON INTO NIGHT', 84, { font: 'Georgia', weight: 700, fill: INK, anchor: 'middle' });
	b += t(W / 2, y0 + 505, 'Wall of dirt hits the county at four o\'clock; families seal windows with wet sheets', 36, { font: 'Georgia', style: 'italic', fill: GREY, anchor: 'middle' });
	b += `<line x1="${L}" y1="${y0 + 540}" x2="${R}" y2="${y0 + 540}" stroke="${INK}" stroke-width="2"/>`;
	// two columns
	const cw = (CW - 70) / 2;
	const col = (x, y, text, n) => { const r = para(text, { x, y, n, size: 34, lh: 46, font: 'Georgia', fill: INK }); return r; };
	let c1 = col(L, y0 + 610, 'A black wall of dust rolled across the county yesterday afternoon. Within minutes it was as dark as midnight, and lamps were lit in every kitchen.', 38);
	b += c1.svg;
	let c1b = col(L, c1.y + 26, 'Families hung wet sheets over their windows and put wet cloths over the faces of their children. Many people are sick with a dust cough, and the doctor in town has been working since last night.', 38);
	b += c1b.svg;
	let c1c = col(L, c1b.y + 26, 'Farmers said that the storm had been building for weeks after a long drought. The wheat in many fields is ruined.', 38);
	b += c1c.svg;
	const X2 = L + cw + 70;
	b += `<line x1="${L + cw + 35}" y1="${y0 + 570}" x2="${L + cw + 35}" y2="${y0 + 1480}" stroke="${INK}" stroke-width="2"/>`;
	let c2 = col(X2, y0 + 610, 'Schools in the county are closed today. The county clerk asks all families to keep their windows closed and to stay inside until the wind has dropped.', 38);
	b += c2.svg;
	let c2b = col(X2, c2.y + 26, 'Neighbors are helping each other to clean the dust out of houses and barns. Cattle are being kept in the barns, and feed is short.', 38);
	b += c2b.svg;
	// weather box
	const by = Math.max(c1c.y, c2b.y) + 50;
	b += `<rect x="${L}" y="${by}" width="${CW}" height="260" fill="#f4ecd4" stroke="${INK}" stroke-width="4"/>`;
	b += t(L + 40, by + 70, 'WEATHER', 44, { font: 'Georgia', weight: 700, fill: INK, spacing: 4 });
	b += t(L + 40, by + 135, 'More dust expected on Tuesday.', 42, { font: 'Georgia', fill: INK });
	b += t(L + 40, by + 195, 'Keep windows closed and stay indoors.', 42, { font: 'Georgia', fill: INK });
	b += `<line x1="${L}" y1="${by + 310}" x2="${R}" y2="${by + 310}" stroke="${INK}" stroke-width="2"/>`;
	b += t(W / 2, by + 375, 'LOCAL BRIEFS', 36, { font: 'Georgia', weight: 700, fill: GREY, anchor: 'middle', spacing: 4 });
	const r = para('The church supper planned for Wednesday is postponed. Mrs. Dolan asks everyone to return the borrowed lamps to the school.', { x: L, y: by + 435, n: 80, size: 32, lh: 44, font: 'Georgia', fill: INK });
	b += r.svg;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#bfb497') };
};
