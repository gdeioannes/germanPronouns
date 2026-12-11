// A text message from Ben to Ana to arrange a lunch (made-up message).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const INKB = '#2b2b2b';
	let b = '';
	b += `<rect x="60" y="60" width="${W - 120}" height="${H - 120}" fill="#fffdf6" stroke="${INKB}" stroke-width="6"/>`;
	b += `<rect x="84" y="84" width="${W - 168}" height="190" fill="#2f5f9a"/>`;
	b += t(W / 2, 192, 'NEW MESSAGE', 108, { anchor: 'middle', font: 'Arial', weight: 700, fill: '#fff', spacing: 4 });
	b += t(W / 2, 250, 'From Ben to Ana', 46, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#dce8f7' });

	const bubble = (x, y, w, hh, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="36" fill="${fill}" stroke="${stroke}" stroke-width="4"/>`;
	const line = (x, y, s, size = 62) => t(x, y, s, size, { font: 'Georgia', fill: '#222' });

	// Message from Ben (right) and a small reply from Ana (left)
	b += t(150, 360, 'Ben · Friday', 40, { font: 'Arial', weight: 700, fill: '#666' });
	b += bubble(130, 390, 1340, 1090, '#dce8f7', '#9bb6d9');
	const L = [
		'Hi Ana!',
		'',
		'I have a meeting at 10:00 a.m.,',
		'but I am free at noon.',
		'Can we have lunch together?',
		'',
		'Skyway Café is on the second floor,',
		'next to the bookstore.',
		"I'd like some soup.",
		'',
		'Please answer soon.',
		'See you at the café!'
	];
	L.forEach((s, i) => { if (s) b += line(190, 500 + i * 84, s); });

	b += t(150, 1560, 'Ana', 40, { font: 'Arial', weight: 700, fill: '#666' });
	b += bubble(130, 1590, 760, 200, '#ece6d2', '#cfc7ad');
	b += line(190, 1720, 'Great idea! See you there.', 56);

	b += t(W / 2, 2040, 'Write a message', 46, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: '#777' });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#e9e2d2') };
};
