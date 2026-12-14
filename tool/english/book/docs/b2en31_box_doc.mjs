// A museum exhibit label (made-up museum and society).
export default (h) => {
	const W = 2100, H = 1400;
	const { t, para } = h;
	let b = '';
	b += `<rect x="150" y="90" width="1800" height="1220" rx="24" fill="#fbf8ef" stroke="#2b2b2b" stroke-width="10"/>`;
	b += `<rect x="150" y="90" width="1800" height="150" rx="24" fill="#2b2b2b"/><rect x="150" y="190" width="1800" height="50" fill="#2b2b2b"/>`;
	b += t(W / 2, 190, 'OLD CITY HISTORY MUSEUM', 74, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fbf8ef', spacing: 6 });
	b += t(250, 360, 'THE BOX', 130, { font: 'Georgia', weight: 700, fill: '#2b2b2b', spacing: 8 });
	b += t(250, 440, 'A replica of the crate of Henry "Box" Brown, 1849', 52, { font: 'Georgia', style: 'italic', fill: '#555' });
	b += `<line x1="250" y1="480" x2="1850" y2="480" stroke="#2b2b2b" stroke-width="5"/>`;
	b += para('In March 1849, Henry Brown, a man born into slavery, mailed himself from Richmond, Virginia, to Philadelphia, Pennsylvania, in a wooden box.', { x: 250, y: 570, n: 62, size: 52, lh: 74, font: 'Georgia', fill: '#222' }).svg;
	const rows = [['Size:', 'about 3 feet long'], ['Made of:', 'wood'], ['The journey:', '27 hours by wagon, train and steamboat']];
	rows.forEach(([k, v], i) => {
		const y = 850 + i * 85;
		b += t(250, y, k, 50, { font: 'Arial', weight: 700, fill: '#8a5a1b' });
		b += t(620, y, v, 50, { font: 'Georgia', fill: '#222' });
	});
	b += `<line x1="250" y1="1090" x2="1850" y2="1090" stroke="#2b2b2b" stroke-width="3"/>`;
	b += t(250, 1170, 'Please do not touch.', 56, { font: 'Arial', weight: 700, fill: '#b3261e' });
	b += t(250, 1250, 'Gift of the Old City Historical Society', 46, { font: 'Georgia', style: 'italic', fill: '#555' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9d4c7') };
};
