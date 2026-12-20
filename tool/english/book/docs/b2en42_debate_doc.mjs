// A made-up library board agenda (board, names, date and times invented).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#2b2622';
	const F = 'Georgia';
	const S = 'Arial';
	let b = '';
	b += `<rect x="90" y="90" width="${W - 180}" height="${H - 180}" fill="none" stroke="#8a4a2f" stroke-width="6"/>`;
	b += t(W / 2, 220, 'LIBRARY ADVISORY BOARD', 68, { anchor: 'middle', font: F, weight: 700, fill: '#8a4a2f', spacing: 4 });
	b += t(W / 2, 290, 'Regular Public Meeting · Agenda', 42, { anchor: 'middle', font: F, fill: INK });
	b += `<line x1="160" y1="330" x2="${W - 160}" y2="330" stroke="#8a4a2f" stroke-width="3"/>`;
	b += t(160, 410, 'Date: Thursday, March 12', 38, { font: S, weight: 700, fill: INK });
	b += t(160, 466, 'Time: 6:30 p.m.', 38, { font: S, fill: INK });
	b += t(160, 522, 'Place: Community Room, First Floor', 38, { font: S, fill: INK });
	b += `<line x1="160" y1="565" x2="${W - 160}" y2="565" stroke="${INK}" stroke-width="1.5"/>`;
	const items = [
		['6:30', '1.', 'Call to order. Roll call. A quorum is three members.'],
		['6:40', '2.', 'Approval of the minutes of the last meeting.'],
		['6:50', '3.', 'Public comment. Each speaker has three minutes. Please sign in at the front desk.'],
		['7:20', '4.', 'Proposal: open the library on Sundays, 1:00 to 5:00 p.m., as a six-month trial. Discussion and vote.'],
		['7:45', '5.', 'Budget report.'],
		['8:00', '6.', 'Adjournment. The meeting ends.']
	];
	let y = 650;
	for (const [time, no, text] of items) {
		b += t(160, y, time, 38, { font: S, weight: 700, fill: '#8a4a2f' });
		b += t(300, y, no, 38, { font: F, weight: 700, fill: INK });
		const p = para(text, { x: 370, y, n: 52, size: 38, lh: 54, font: F, fill: INK });
		b += p.svg;
		y = Math.max(y + 130, p.y + 90);
	}
	b += `<line x1="160" y1="${y}" x2="${W - 160}" y2="${y}" stroke="${INK}" stroke-width="1.5"/>`;
	b += para('Notice: The agenda is public. Anyone may attend. Please notify the clerk in advance if you need additional assistance.', { x: 160, y: y + 70, n: 70, size: 34, lh: 50, font: S, fill: INK }).svg;
	b += t(160, 2060, 'Posted by the board clerk', 32, { font: S, fill: INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf8ef') };
};
