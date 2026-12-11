// A Thanksgiving invitation card (made up): landscape card, cream paper.
export default (h) => {
	const W = 1500, H = 1000;
	const { t, HAND } = h;
	let b = '';
	b += `<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="#b5532c" stroke-width="10" rx="18"/>`;
	b += `<rect x="52" y="52" width="${W - 104}" height="${H - 104}" fill="none" stroke="#b5532c" stroke-width="3" rx="12"/>`;
	b += t(W / 2, 175, 'You are invited!', 120, { font: HAND, weight: 700, fill: '#b5532c', anchor: 'middle' });
	b += t(W / 2, 265, "Thanksgiving dinner at Grandma Rose's", 56, { font: 'Georgia', weight: 700, fill: '#333', anchor: 'middle' });
	b += `<rect x="300" y="295" width="900" height="6" fill="#b5532c"/>`;
	b += t(W / 2, 370, 'Thursday, November 26', 52, { font: 'Georgia', fill: '#222', anchor: 'middle' });
	b += t(W / 2, 435, 'Dinner at 4:00', 52, { font: 'Georgia', fill: '#222', anchor: 'middle' });
	b += t(W / 2, 500, '58 Oak Road', 52, { font: 'Georgia', fill: '#222', anchor: 'middle' });
	b += t(W / 2, 565, 'Phone: 555-0147', 44, { font: 'Georgia', style: 'italic', fill: '#555', anchor: 'middle' });
	b += t(W / 2, 645, 'Please bring:', 50, { font: HAND, weight: 700, fill: '#b5532c', anchor: 'middle' });
	const rows = [
		['Tom', 'the turkey'], ['Ana', 'a salad'], ['Ben', 'two pies'],
		['Uncle Sam', 'bread'], ['Aunt Kate', 'potatoes'], ['Leo', 'peas']
	];
	rows.forEach(([who, what], i) => {
		const col = i % 2, row = Math.floor(i / 2);
		const x = col ? 790 : 200, y = 715 + row * 62;
		b += t(x, y, who + ':', 44, { font: HAND, weight: 700, fill: '#333' });
		b += t(x + 290, y, what, 44, { font: HAND, fill: '#1d3f8f' });
	});
	b += t(W / 2, 925, 'Everybody is welcome!', 48, { font: HAND, fill: '#b5532c', anchor: 'middle', rotate: -1 });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#fbf1dc') };
};
