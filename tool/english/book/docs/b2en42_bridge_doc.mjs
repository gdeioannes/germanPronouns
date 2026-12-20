// A made-up engineer's inspection note of October 1940 (name, office and numbers invented; the facts behind it are the course's bridge story).
export default (h) => {
	const W = 1600, H = 2200;
	const { t, para } = h;
	const INK = '#222';
	const F = 'Courier New';
	let b = '';
	b += t(W / 2, 170, 'STATE TOLL BRIDGE AUTHORITY', 50, { anchor: 'middle', font: F, weight: 700, fill: INK, spacing: 3 });
	b += t(W / 2, 225, 'Office of the Inspecting Engineer', 34, { anchor: 'middle', font: F, fill: INK });
	b += `<line x1="140" y1="260" x2="${W - 140}" y2="260" stroke="${INK}" stroke-width="4"/>`;
	b += t(140, 340, 'INSPECTION NOTE', 44, { font: F, weight: 700, fill: INK });
	b += t(140, 410, 'Date:     October 14, 1940', 36, { font: F, fill: INK });
	b += t(140, 465, 'Object:   Narrows Bridge, main span 2,800 feet', 36, { font: F, fill: INK });
	b += t(140, 520, 'Lanes:    two', 36, { font: F, fill: INK });
	b += t(140, 575, 'By:       Mr. Dalton, inspector', 36, { font: F, fill: INK });
	b += `<line x1="140" y1="620" x2="${W - 140}" y2="620" stroke="${INK}" stroke-width="2"/>`;
	const p = (y, s) => para(s, { x: 140, y, n: 58, size: 36, lh: 52, font: F, fill: INK }).svg;
	b += p(700, '1. This morning the wind was light. Even so, the deck moved for forty minutes.');
	b += p(870, '2. The deck rises and falls in waves. The sides are solid steel, and the wind pushes on them like a sail.');
	b += p(1100, '3. The cables and the buffers did not help. The movement did not stop.');
	b += p(1270, '4. The drivers who cross the bridge are not afraid of the movement. Some say it is fun.');
	b += p(1440, '5. A worker should stay on the bridge on windy days, to watch the deck.');
	b += p(1610, '6. I ask for more tests. A model in a wind tunnel could show us the problem.');
	b += `<line x1="140" y1="1900" x2="700" y2="1900" stroke="${INK}" stroke-width="3"/>`;
	b += t(160, 1875, 'R. Dalton', 56, { font: h.HAND, fill: '#1d3f8f', rotate: -3 });
	b += t(140, 1945, 'Inspector', 28, { font: F, fill: INK });
	b += `<g transform="rotate(-10 1250 1850)"><rect x="1070" y="1790" width="360" height="110" fill="none" stroke="#b3261e" stroke-width="7"/>${t(1250, 1865, 'COPY', 64, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#b3261e' })}</g>`;
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#f1ead6') };
};
