// A news story as a small-town paper prints it. The paper, the reporter and the story's wording are made up
// (the story follows the chapter's text; no real newspaper is meant).
export default (h) => {
	const W = 1300, H = 1900;
	const { t, wrap } = h;
	const INK = '#1c1a17', GREY = '#555', RULE = '#2b2620';
	let b = `<rect x="45" y="45" width="${W - 90}" height="${H - 90}" fill="#f7f2e4" stroke="#a89f88" stroke-width="3"/>`;
	b += t(W / 2, 170, 'THE HILLSIDE HERALD', 78, { font: 'Georgia', weight: 700, anchor: 'middle', fill: INK, spacing: 2 });
	b += `<line x1="90" y1="205" x2="${W - 90}" y2="205" stroke="${RULE}" stroke-width="6"/>`;
	b += `<line x1="90" y1="216" x2="${W - 90}" y2="216" stroke="${RULE}" stroke-width="2"/>`;
	b += t(90, 262, 'Wednesday, July 8', 30, { font: 'Georgia', fill: INK });
	b += t(W / 2, 262, 'LOCAL NEWS', 30, { font: 'Georgia', weight: 700, anchor: 'middle', fill: INK, spacing: 3 });
	b += t(W - 90, 262, '50 cents', 30, { font: 'Georgia', anchor: 'end', fill: INK });
	b += `<line x1="90" y1="285" x2="${W - 90}" y2="285" stroke="${RULE}" stroke-width="3"/>`;
	// headline
	const head = ['BEAR TAKES A SWIM', 'IN BACKYARD POOL'];
	head.forEach((l, i) => (b += t(W / 2, 370 + i * 92, l, 82, { font: 'Georgia', weight: 700, anchor: 'middle', fill: INK })));
	b += t(W / 2, 560, 'Nobody hurt as police and wildlife officers wait for the animal to leave', 34, { font: 'Georgia', style: 'italic', anchor: 'middle', fill: INK });
	b += `<line x1="90" y1="590" x2="${W - 90}" y2="590" stroke="${RULE}" stroke-width="2"/>`;
	b += t(90, 635, 'By Carla Reyes · Herald staff', 28, { font: 'Georgia', weight: 700, fill: GREY });
	// body in two columns
	const paras = [
		'MOUNTAIN TOWN. A black bear spent Tuesday morning in a backyard swimming pool in a small mountain town, police said.',
		'The bear was seen by a neighbor at about six o\'clock, and he called the police to ask for help. "At first I thought it was a big dog," he said.',
		'An officer said that the bear had been in the water for at least an hour. "It must have been very hot last night, so the bear wanted to cool off," he explained. Instead of running away when the police arrived, the bear just kept swimming.',
		'Although the bear looked calm, the police did not let anyone come near the yard so that nobody would get hurt. Nobody knows where the bear came from, but it might have come from the forest behind the houses.',
		'After about two hours, wildlife officers opened the back gate to let the bear leave on its own. It climbed out, shook the water off its fur and walked slowly back to the forest. Despite the excitement, nobody was hurt.',
		'The pool belongs to Karen Ross, who was at work when it happened. She said that she would call a company to build a higher fence. "In my opinion, the bear just wanted a swim," she joked. The pool has been closed until the water is cleaned.'
	];
	const items = [];
	for (const p of paras) {
		for (const l of wrap(p, 35)) items.push(l);
		items.push(null);
	}
	const lh = 41, gap = 20, y0 = 700, colX = [90, 690];
	// split at the paragraph break nearest the middle
	let total = 0;
	for (const it of items) total += it === null ? gap : lh;
	let acc = 0, col = 0, yy = y0, endY = y0;
	for (const it of items) {
		if (col === 0 && acc >= total / 2) { col = 1; yy = y0; }
		if (it === null) { yy += gap; acc += gap; continue; }
		b += t(colX[col], yy, it, 30, { font: 'Georgia', fill: INK });
		yy += lh; acc += lh;
		endY = Math.max(endY, yy);
	}
	b += `<line x1="650" y1="665" x2="650" y2="${endY}" stroke="#b9b09a" stroke-width="2"/>`;
	// tips box
	const by = endY + 40;
	b += `<rect x="90" y="${by}" width="${W - 180}" height="${H - 110 - by}" fill="#efe6cc" stroke="${RULE}" stroke-width="4"/>`;
	b += t(W / 2, by + 58, 'IF YOU SEE A BEAR', 40, { font: 'Georgia', weight: 700, anchor: 'middle', fill: INK, spacing: 3 });
	const tips = ['1. Stay calm and keep your distance.', '2. Do not run. Back away slowly.', '3. Keep trash cans closed.', '4. Call the police.'];
	tips.forEach((s, i) => (b += t(i % 2 ? 690 : 130, by + 120 + Math.floor(i / 2) * 52, s, 32, { font: 'Georgia', fill: INK })));
	return { w: W, h: H, svg: h.svgDoc(W, H, b, '#d9d1bd') };
};
