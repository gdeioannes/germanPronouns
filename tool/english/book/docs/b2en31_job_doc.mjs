// A job posting for an office assistant (invented small company in Chicago; phone and email are made up).
export default (h) => {
	const W = 1600, H = 2300;
	const { t } = h;
	const NAVY = '#17405e', GOLD = '#c8932a';
	let b = '';
	b += `<rect x="70" y="70" width="${W - 140}" height="${H - 140}" fill="#fffef9" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="70" y="70" width="${W - 140}" height="330" fill="${NAVY}"/>`;
	b += t(W / 2, 190, 'NOW HIRING', 70, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#f3d489', spacing: 10 });
	b += t(W / 2, 310, 'Office Assistant', 118, { anchor: 'middle', font: 'Georgia', weight: 700, fill: '#fff' });
	b += t(W / 2, 372, 'A small company in Chicago, Illinois', 40, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#cfe0ea' });
	const L = 170;
	const head = (y, s) => {
		let x = `<rect x="${L}" y="${y - 52}" width="12" height="70" fill="${GOLD}"/>`;
		x += t(L + 36, y, s, 40, { font: 'Arial', weight: 700, fill: NAVY, spacing: 4 });
		return x;
	};
	const line = (y, s, sz = 50) => t(L + 36, y, s, sz, { font: 'Georgia', fill: '#222' });
	b += head(520, 'THE JOB');
	b += line(590, 'Full-time, Monday to Friday');
	b += line(655, '8 a.m. to 4 p.m.');
	b += head(790, 'PAY');
	b += line(860, '$18 an hour, paid every other Friday');
	b += line(925, 'Ten paid vacation days a year');
	b += head(1060, 'DUTIES');
	b += line(1130, '•  answer the phone');
	b += line(1195, '•  use the copy machine and the printer');
	b += line(1260, '•  welcome visitors at the front desk');
	b += head(1395, 'YOU NEED');
	b += line(1465, '•  one year of office experience');
	b += line(1530, '•  good English and a friendly voice');
	// how to apply box
	b += `<rect x="${L}" y="1670" width="${W - 340}" height="400" fill="#eef4f8" stroke="${NAVY}" stroke-width="5"/>`;
	b += t(W / 2, 1750, 'HOW TO APPLY', 52, { anchor: 'middle', font: 'Arial', weight: 700, fill: NAVY, spacing: 5 });
	b += t(W / 2, 1830, 'Send your résumé to', 50, { anchor: 'middle', font: 'Georgia', fill: '#222' });
	b += t(W / 2, 1910, 'jobs@example.com', 62, { anchor: 'middle', font: 'Georgia', weight: 700, fill: NAVY });
	b += t(W / 2, 1985, 'Deadline: Friday, June 6', 50, { anchor: 'middle', font: 'Georgia', fill: '#a8321e', weight: 700 });
	b += t(W / 2, 2045, 'Interviews: the week of June 9', 40, { anchor: 'middle', font: 'Georgia', fill: '#444' });
	b += t(W / 2, 2150, 'Questions? Call 555-0123', 38, { anchor: 'middle', font: 'Arial', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#dde5ea') };
};
