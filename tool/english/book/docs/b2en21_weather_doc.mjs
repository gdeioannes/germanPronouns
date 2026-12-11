// A five-day forecast (made-up numbers).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const BLUE = '#2f5d8a';
	const cloud = (cx, cy, s, fill = '#cfd8e3') => `<g fill="${fill}" stroke="#7f8da0" stroke-width="3"><ellipse cx="${cx}" cy="${cy + 10 * s}" rx="${70 * s}" ry="${34 * s}"/><circle cx="${cx - 28 * s}" cy="${cy - 6 * s}" r="${34 * s}"/><circle cx="${cx + 20 * s}" cy="${cy - 20 * s}" r="${42 * s}"/></g>`;
	const icons = {
		Cloudy: (x, y) => cloud(x, y, 1),
		Rain: (x, y) => cloud(x, y - 10, 1, '#aebccc') + [-40, -5, 30, 65].map((d) => `<line x1="${x + d - 20}" y1="${y + 50}" x2="${x + d - 32}" y2="${y + 86}" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`).join(''),
		Sunny: (x, y) => `<circle cx="${x}" cy="${y}" r="42" fill="#f2b632" stroke="#c98d0a" stroke-width="4"/>` + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<line x1="${x + Math.cos(a) * 58}" y1="${y + Math.sin(a) * 58}" x2="${x + Math.cos(a) * 80}" y2="${y + Math.sin(a) * 80}" stroke="#e0a21e" stroke-width="7" stroke-linecap="round"/>`; }).join(''),
		Windy: (x, y) => [[-50, -24, 90], [-70, 8, 130], [-40, 40, 100]].map(([dx, dy, len]) => `<path d="M${x + dx} ${y + dy} h${len} c30 0 30 -28 0 -28" fill="none" stroke="#5c7690" stroke-width="8" stroke-linecap="round"/>`).join(''),
		Foggy: (x, y) => [-30, 0, 30].map((dy, i) => `<line x1="${x - 70 + i * 12}" y1="${y + dy}" x2="${x + 70 - i * 12}" y2="${y + dy}" stroke="#8a97a6" stroke-width="12" stroke-linecap="round"/>`).join('')
	};
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fbfaf5" stroke="#2b2b2b" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="290" fill="${BLUE}"/>`;
	b += t(W / 2, 215, '5-DAY FORECAST', 120, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(W / 2, 320, 'Minneapolis, Minnesota', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#dce8f5' });
	// column heads
	b += t(190, 440, 'DAY', 36, { font: 'Arial', weight: 700, fill: BLUE, spacing: 3 });
	b += t(720, 440, 'WEATHER', 36, { font: 'Arial', weight: 700, fill: BLUE, spacing: 3 });
	b += t(1030, 440, 'HIGH', 36, { font: 'Arial', weight: 700, fill: BLUE, spacing: 3 });
	b += t(1170, 440, 'LOW', 36, { font: 'Arial', weight: 700, fill: BLUE, spacing: 3 });
	b += t(1330, 440, 'RAIN', 36, { font: 'Arial', weight: 700, fill: BLUE, spacing: 3 });
	const days = [
		['Friday', 'Cloudy', 58, 44, 20],
		['Saturday', 'Rain', 55, 46, 80],
		['Sunday', 'Sunny', 72, 50, 0],
		['Monday', 'Windy', 64, 48, 10],
		['Tuesday', 'Foggy', 50, 38, 30]
	];
	days.forEach(([d, w, hi, lo, r], i) => {
		const y = 470 + i * 270;
		b += `<rect x="130" y="${y}" width="${W - 260}" height="240" fill="${i % 2 ? '#eef2f7' : '#e4ebf3'}" stroke="#b9c6d6" stroke-width="3"/>`;
		b += t(170, y + 142, d, 62, { font: 'Georgia', weight: 700, fill: '#222' });
		b += icons[w](600, y + 105);
		b += t(720, y + 142, w, 54, { font: 'Georgia', fill: '#222' });
		b += t(1030, y + 142, `${hi}°`, 66, { font: 'Arial', weight: 700, fill: '#b8431f' });
		b += t(1170, y + 142, `${lo}°`, 66, { font: 'Arial', weight: 700, fill: BLUE });
		b += t(1330, y + 142, `${r}%`, 58, { font: 'Arial', fill: '#222' });
	});
	b += t(130, 1900, 'RAIN = chance of rain · Temperatures in degrees Fahrenheit (°F)', 34, { font: 'Arial', fill: '#555' });
	b += `<rect x="130" y="1990" width="${W - 260}" height="110" fill="#fbf1c7" stroke="#c9b25f" stroke-width="3"/>`;
	b += t(170, 2058, 'Take an umbrella on Saturday!', 54, { font: h.HAND, fill: h.INK });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
