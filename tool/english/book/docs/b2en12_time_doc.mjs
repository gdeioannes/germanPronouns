// A train departure board (made-up trains and times): amber on black, like the boards in a big station.
export default (h) => {
	const W = 1600, H = 1380;
	const { t } = h;
	const AMBER = '#ffb627', DIM = '#a87a1a', GREEN = '#7ed67e', RED = '#ff7a5c';
	let b = '';
	b += `<rect width="${W}" height="${H}" fill="#0d0d0f"/>`;
	b += `<rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#15151a" stroke="#3a3a44" stroke-width="8" rx="22"/>`;
	b += t(120, 150, 'DEPARTURES', 96, { font: 'Arial', weight: 700, fill: AMBER, spacing: 6 });
	b += t(W - 120, 150, 'GRAND CENTRAL', 52, { font: 'Arial', weight: 700, fill: DIM, anchor: 'end', spacing: 4 });
	b += `<line x1="100" y1="190" x2="${W - 100}" y2="190" stroke="${AMBER}" stroke-width="5"/>`;
	const X = { time: 120, dest: 490, track: 1090, status: 1275 };
	b += t(X.time, 250, 'TIME', 38, { font: 'Arial', weight: 700, fill: DIM, spacing: 3 });
	b += t(X.dest, 250, 'DESTINATION', 38, { font: 'Arial', weight: 700, fill: DIM, spacing: 3 });
	b += t(X.track, 250, 'TRACK', 38, { font: 'Arial', weight: 700, fill: DIM, spacing: 3 });
	b += t(X.status, 250, 'STATUS', 38, { font: 'Arial', weight: 700, fill: DIM, spacing: 3 });
	const rows = [
		['5:52 PM', 'STAMFORD', '12', 'On time'],
		['6:07 PM', 'WHITE PLAINS', '21', 'On time'],
		['6:15 PM', 'POUGHKEEPSIE', '34', 'Late'],
		['6:23 PM', 'NEW HAVEN', '15', 'On time'],
		['6:38 PM', 'CROTON-HARMON', '27', 'On time'],
		['6:45 PM', 'GREENWICH', '16', 'Late']
	];
	rows.forEach((r, i) => {
		const y = 360 + i * 175;
		b += `<rect x="90" y="${y - 82}" width="${W - 180}" height="140" fill="${i % 2 ? '#1a1a20' : '#121217'}"/>`;
		b += t(X.time, y + 30, r[0], 64, { font: 'Courier New', weight: 700, fill: AMBER });
		b += t(X.dest, y + 30, r[1], 64, { font: 'Courier New', weight: 700, fill: AMBER });
		b += t(X.track + 20, y + 30, r[2], 72, { font: 'Courier New', weight: 700, fill: '#ffffff' });
		b += t(X.status, y + 30, r[3], 50, { font: 'Arial', weight: 700, fill: r[3] === 'Late' ? RED : GREEN });
	});
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#0d0d0f') };
};
