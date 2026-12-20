// A made-up petition in pencil on lined prison paper (writer, dates and wording invented; the story behind it is the course's Gideon text).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const PENCIL = '#4a4d55';
	let b = '';
	// ruled lines
	for (let y = 330; y < 2060; y += 72) b += `<line x1="110" y1="${y}" x2="${W - 110}" y2="${y}" stroke="#9db4c9" stroke-width="2"/>`;
	b += `<line x1="200" y1="150" x2="200" y2="${H - 90}" stroke="#d99a9a" stroke-width="3"/>`;
	b += t(110, 120, 'LETTER FROM A PRISONER', 28, { font: 'Arial', weight: 700, fill: '#6a7380', spacing: 3 });
	b += t(W - 110, 120, 'Sheet 1', 28, { anchor: 'end', font: 'Arial', fill: '#6a7380' });
	const P = (s, y, o = {}) => t(230, y, s, 42, { font: h.HAND, fill: PENCIL, ...o });
	b += P('To the Supreme Court of the United States', 320);
	b += P('Washington, D.C.', 392);
	b += P('I am writing to ask the Court to hear my case.', 536);
	b += P('I am a poor man. I was charged with breaking', 608);
	b += P('into a store. At my trial I asked the judge for', 680);
	b += P('a lawyer. He said no.', 752);
	b += P('So I defended myself. The jury found me guilty,', 896);
	b += P('and the judge gave me four years in prison.', 968);
	b += P('I believe that every person has the right to', 1112);
	b += P('a lawyer. I ask the Court to read my letter.', 1184);
	b += P('Thank you.', 1328);
	b += P('Daniel Reed', 1544, { size: 52 });
	b += t(230, 1616, 'State prison, Box 12', 38, { font: h.HAND, fill: PENCIL });
	b += t(230, 1688, 'March 3, 1962', 38, { font: h.HAND, fill: PENCIL });
	// stamp
	b += `<g transform="rotate(-8 1230 1560)"><rect x="1000" y="1500" width="460" height="130" fill="none" stroke="#2b4a8c" stroke-width="6"/>${t(1230, 1560, 'RECEIVED', 52, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#2b4a8c' })}${t(1230, 1608, 'Clerk of the Court', 30, { anchor: 'middle', font: 'Arial', fill: '#2b4a8c' })}</g>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#f3efdc') };
};
