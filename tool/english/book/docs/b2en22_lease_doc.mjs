// The summary page of a lease (made-up).
export default (h) => {
	const W = 1600, H = 2200;
	const { t } = h;
	const BLUE = '#2a4f86', INK = '#1d2a3a', PAPER = '#fbfaf4';
	let b = `<rect x="0" y="0" width="${W}" height="${H}" fill="#cdd5e0"/>`;
	b += `<rect x="110" y="100" width="${W - 220}" height="${H - 200}" rx="12" fill="${PAPER}" stroke="${BLUE}" stroke-width="8"/>`;
	b += t(W / 2, 230, 'LEASE SUMMARY', 100, { anchor: 'middle', font: 'Arial', weight: 700, fill: BLUE, spacing: 5 });
	b += t(W / 2, 310, 'Apartment 4B · Denver, Colorado', 56, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: INK });
	b += `<line x1="190" y1="350" x2="${W - 190}" y2="350" stroke="${BLUE}" stroke-width="6"/>`;
	const rows = [
		['Tenant', 'Nora'], ['Landlord', 'Mr. Price'], ['Rent', '$900 a month'], ['Due date', 'the first of the month'],
		['Deposit', '$900'], ['Lease', '12 months'], ['Water', 'included'], ['Electricity', 'tenant pays'], ['Internet', 'tenant pays'], ['Pets', 'not allowed'], ['Smoking', 'not allowed inside']
	];
	rows.forEach(([k, v], i) => {
		const y = 450 + i * 108;
		if (i % 2 === 0) b += `<rect x="190" y="${y - 70}" width="${W - 380}" height="100" fill="#e9eef6"/>`;
		b += t(230, y, k, 54, { font: 'Arial', weight: 700, fill: BLUE });
		b += t(700, y, v, 56, { font: 'Georgia', fill: INK });
	});
	b += `<line x1="230" y1="1860" x2="700" y2="1860" stroke="${INK}" stroke-width="4"/><line x1="900" y1="1860" x2="1370" y2="1860" stroke="${INK}" stroke-width="4"/>`;
	b += t(465, 1920, 'Tenant', 48, { anchor: 'middle', font: 'Georgia', fill: '#555' });
	b += t(1135, 1920, 'Landlord', 48, { anchor: 'middle', font: 'Georgia', fill: '#555' });
	b += t(465, 1830, 'Nora', 62, { anchor: 'middle', font: 'Segoe Print', fill: '#1d3f8f' });
	b += t(W / 2, 1735, 'Please read the lease before you sign.', 50, { anchor: 'middle', font: 'Georgia', style: 'italic', fill: BLUE });
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#cdd5e0') };
};
