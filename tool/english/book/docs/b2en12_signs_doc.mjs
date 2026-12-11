// A sheet of six station signs (made-up sheet; the signs are generic safety signs).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INKB = '#2b2b2b';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="${INKB}" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="190" fill="#c79a1f"/>`;
	b += t(W / 2, 192, 'STATION SIGNS', 108, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(W / 2, 250, 'Look and read', 46, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#fff3cf' });

	const cardW = 640, cardH = 540;
	const cx = [130, 830];
	const cy = [320, 900, 1480];
	const card = (i) => {
		const x = cx[i % 2], y = cy[Math.floor(i / 2)];
		return `<rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="22" fill="#f0ebdb" stroke="#cfc7ad" stroke-width="4"/>`;
	};
	const mid = (i) => [cx[i % 2] + cardW / 2, cy[Math.floor(i / 2)] + cardH / 2];

	// 1 Exit (green)
	{
		b += card(0);
		const [mx, my] = mid(0);
		b += `<rect x="${mx - 270}" y="${my - 150}" width="540" height="300" rx="26" fill="#1f7a3d" stroke="#fff" stroke-width="10"/>`;
		b += t(mx - 75, my + 45, 'EXIT', 140, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
		b += `<polygon points="${mx + 150},${my - 50} ${mx + 150},${my + 60} ${mx + 230},${my + 5}" fill="#fff"/>`;
		b += `<rect x="${mx + 90}" y="${my - 8}" width="70" height="26" fill="#fff"/>`;
	}
	// 2 No smoking (red)
	{
		b += card(1);
		const [mx, my] = mid(1);
		b += `<circle cx="${mx}" cy="${my - 30}" r="170" fill="#fff" stroke="#c0281d" stroke-width="26"/>`;
		// cigarette
		b += `<rect x="${mx - 100}" y="${my - 50}" width="150" height="34" fill="#e8d9b8" stroke="#555" stroke-width="3"/>`;
		b += `<rect x="${mx + 50}" y="${my - 50}" width="50" height="34" fill="#c98a3a"/>`;
		b += `<path d="M ${mx - 110} ${my - 70} q 20 -30 0 -60 M ${mx - 80} ${my - 70} q 20 -30 0 -60" stroke="#999" stroke-width="8" fill="none"/>`;
		b += `<line x1="${mx - 120}" y1="${my + 60}" x2="${mx + 120}" y2="${my - 120}" stroke="#c0281d" stroke-width="26" stroke-linecap="round"/>`;
		b += t(mx, my + 235, 'NO SMOKING', 76, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#c0281d', spacing: 2 });
	}
	// 3 Wet floor (yellow)
	{
		b += card(2);
		const [mx, my] = mid(2);
		b += `<polygon points="${mx},${my - 215} ${mx + 175},${my + 20} ${mx - 175},${my + 20}" fill="#f6c800" stroke="#222" stroke-width="12" stroke-linejoin="round"/>`;
		b += t(mx, my - 10, '!', 150, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222' });
		b += `<rect x="${mx - 270}" y="${my + 50}" width="540" height="180" rx="14" fill="#f6c800" stroke="#222" stroke-width="8"/>`;
		b += t(mx, my + 120, 'CAUTION', 62, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 3 });
		b += t(mx, my + 200, 'WET FLOOR', 74, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 2 });
	}
	// 4 Out of order (gray)
	{
		b += card(3);
		const [mx, my] = mid(3);
		b += `<rect x="${mx - 270}" y="${my - 190}" width="540" height="380" rx="20" fill="#e6e6e6" stroke="#444" stroke-width="10"/>`;
		b += t(mx, my - 90, 'ELEVATOR', 64, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 3 });
		b += `<line x1="${mx - 220}" y1="${my - 60}" x2="${mx + 220}" y2="${my - 60}" stroke="#444" stroke-width="6"/>`;
		b += t(mx, my + 40, 'OUT OF', 100, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 3 });
		b += t(mx, my + 150, 'ORDER', 100, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#222', spacing: 3 });
	}
	// 5 Stand behind the yellow line (blue)
	{
		b += card(4);
		const [mx, my] = mid(4);
		b += `<rect x="${mx - 270}" y="${my - 200}" width="540" height="400" rx="26" fill="#1f5fa8" stroke="#fff" stroke-width="10"/>`;
		b += t(mx, my - 110, 'PLEASE', 80, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
		b += t(mx, my - 30, 'STAND BEHIND', 56, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 1 });
		b += t(mx, my + 40, 'THE YELLOW LINE', 52, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 1 });
		b += `<rect x="${mx - 230}" y="${my + 110}" width="460" height="40" fill="#f6c800"/>`;
	}
	// 6 Don't lean on the doors (orange)
	{
		b += card(5);
		const [mx, my] = mid(5);
		b += `<rect x="${mx - 270}" y="${my - 200}" width="540" height="400" rx="26" fill="#e8721c" stroke="#fff" stroke-width="10"/>`;
		b += t(mx, my - 100, "DON'T LEAN", 78, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 1 });
		b += t(mx, my + 10, 'ON THE', 76, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
		b += t(mx, my + 110, 'DOORS', 90, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 3 });
	}
	b += t(W / 2, 2090, 'Please read the signs. Thank you.', 50, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#555' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
