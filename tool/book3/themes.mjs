// Three alternative looks for tool/book3 (colours and containers only; the page structure and the fit pass stay).
// Use: node tool/book3/build.mjs --theme marker|block|card ...   (no flag = the cream look of style.mjs)
const flat = `.tb td, .tile, .sl:not(.hd) span:not(.hot), .phr p, .bld span:not(.suffix):not(.joint), .fnum span:not(.u), .fres span:not(.u), .fl-q, .plan p, .how .demo, .dlg p:not(.w-m) span { background: var(--cream); }`;
export const THEMES = {
	// 1 · Marker: white paper, ink lines, square corners, ONE yellow highlighter for the whole book.
	marker: `
body { --cream: #f2f0ea; --navy: #14213d; --rule: #b9bcc4; --line: #6f7785; }
[data-accent] { --accent: #14213d; --accent-ink: #14213d; --tint: #ffe24a; }
* { border-radius: 0 !important; }
.body { padding-bottom: 0.6mm; } .board { gap: calc(var(--k) * 2.2mm); padding-top: calc(1.6mm + var(--k) * 1mm); padding-bottom: calc(1.6mm + var(--k) * 1mm); }
.dot, .sy p i, .pin i, .lbp b, .cast b, .dlg b, .day span i { border-radius: 50% !important; }
em.f { text-decoration-color: #ffd21f; text-decoration-thickness: 1.1mm; text-underline-offset: -0.2mm; }
.top { background: #fff; border-bottom: 0.6mm solid var(--navy); }
.corner { width: 20mm; height: 20mm; } .corner b { left: 5mm; top: 3mm; color: var(--tint); } .right .corner b { right: 5mm; }
.board, .how, .codes, .phone, .card, .goal, .score, .bank { background: #fff; border: 0.35mm solid var(--navy); box-shadow: none; }
.board { border-width: 0.35mm 0 0.35mm 0; border-top-width: 1mm; padding-left: 0; padding-right: 0; }
${flat}
.score { background: var(--tint); }
.plate { background: #fff; } .op-h .num { border-color: #fff; color: var(--tint); }
.pin > span, .hearw { background: #fff; }
.app { background: #fff; border: 0.35mm solid var(--navy); } .strip { background: none; border-top: 0.35mm solid var(--navy); border-bottom: 0.35mm solid var(--navy); }
.app .qr { padding: 0.4mm; }
.no, .fo { color: var(--tint); }
.day span i { border-color: var(--navy); } .day span i.done { background: var(--rule); }
.pts, .mk { color: var(--navy); }
.fact, .box, .model { box-shadow: 0.7mm 0.9mm 0 rgb(0 0 0 / 0.12); }
.key span > b { color: var(--tint); }
`,
	// 2 · Block: flat colour bands, the chapter colour owns the page top, dark navy notes.
	block: `
body { --cream: #f7f0e3; --navy: #1b2a41; }
[data-accent='terracotta'] { --accent: #d9482b; --accent-ink: #b0351b; --tint: #fbd8cd; }
[data-accent='mustard'] { --accent: #dd9f00; --accent-ink: #856100; --tint: #fce7a2; }
[data-accent='sage'] { --accent: #16817a; --accent-ink: #0f625c; --tint: #cdeae6; }
[data-accent='blue'] { --accent: #2f62b0; --accent-ink: #264f8f; --tint: #d5e2f6; }
.top { background: var(--accent); color: #fff; }
.top h1, .top .sub, .top .eye, .top .day, .top .day em { color: #fff; }
.top h1 span { text-decoration-color: rgb(255 255 255 / 0.22); }
.corner { background: color-mix(in srgb, var(--accent) 72%, #000); }
.day b { background: #fff; color: var(--accent-ink); } .day span i { border-color: #fff; } .day span i.done { background: rgb(255 255 255 / 0.5); } .day span i.on { background: #fff; }
.board { background: var(--tint); border-radius: 6mm 6mm 6mm 0; }
.no, .fo { border-radius: 1.8mm; width: 6.6mm; height: 6.6mm; } .fo { width: 8mm; height: 8mm; }
.app, .right footer .app { background: var(--navy); border-radius: 3mm; } .apt b { color: #fff; } .apt span { color: #d9dfe8; } .apt small { color: var(--tint); }
.strip { background: none; border-top: 0.6mm solid var(--accent); border-radius: 0; }
.fact, .box, .model { background: var(--navy); color: #fff; transform: none; border-radius: 0 4mm 4mm 4mm; box-shadow: none; }
.fact > b, .box .lab, .model .lab { color: var(--tint); } .box b, .model .hand { color: #fff; } .model small { color: #d5dbe5; }
.fact em.f, .box em.f, .model em.f { text-decoration-color: var(--tint); }
.opts { background: var(--tint); }
.phone, .codes, .card, .bank, .how { background: var(--cream); border-radius: 4mm 4mm 4mm 0; }
.score { background: var(--accent); border-radius: 4mm 4mm 0 4mm; } .score > b, .score p, .score small, .score p em { color: #fff; } .score .ln { border-color: #fff; }
.pts { background: var(--accent); color: #fff; } .pts::before { border-color: #fff; }
`,
	// 3 · Card: cool paper, outlined white cards with a hard coloured shadow, outlined numbers.
	card: `
body { --cream: #edf2f6; --navy: #22303f; --rule: #c9d3dc; }
[data-accent='terracotta'] { --accent: #8c4a7e; --accent-ink: #6f3763; --tint: #f0dcec; }
[data-accent='mustard'] { --accent: #c8871a; --accent-ink: #855708; --tint: #f8e6c2; }
[data-accent='sage'] { --accent: #1f7a8c; --accent-ink: #165e6c; --tint: #d3ebf0; }
[data-accent='blue'] { --accent: #3b6ea5; --accent-ink: #30597f; --tint: #d3e2f3; }
.top { background: var(--tint); }
.body { padding-bottom: 1.8mm; padding-right: 1.4mm; } .board { gap: calc(var(--k) * 2.2mm); padding-top: calc(1.4mm + var(--k) * 1mm); padding-bottom: calc(1.4mm + var(--k) * 1mm); }
h1 span { text-decoration-color: #fff; }
.corner, .right .corner { display: grid; place-items: center; top: 5.5mm; left: 8mm; width: 19mm; height: 19mm; border-radius: 50%; border: 0.4mm solid var(--navy); box-shadow: 1mm 1mm 0 var(--navy); }
.right .corner { left: auto; right: 9mm; } .corner b, .right .corner b { position: static; font-size: 25pt; }
.board, .how, .codes, .phone, .card, .bank, .score, .goal { background: #fff; border: 0.4mm solid var(--navy); border-radius: 4mm; box-shadow: 1.2mm 1.2mm 0 var(--tint); transform: none; }
.score { background: var(--tint); box-shadow: 1.2mm 1.2mm 0 var(--navy); }
${flat}
.phone p { background: var(--cream); }
.no { background: #fff; color: var(--navy); border: 0.4mm solid var(--navy); box-shadow: 0.6mm 0.6mm 0 var(--accent); }
.fact, .box, .model { background: #fff; border: 0.4mm dashed var(--accent); border-radius: 2mm; box-shadow: none; }
.opts { background: #fff; box-shadow: inset 0 0 0 0.3mm var(--rule); }
.app, .right footer .app { background: #fff; border: 0.4mm solid var(--navy); border-radius: 4mm; box-shadow: 1.2mm 1.2mm 0 var(--tint); }
.strip { background: none; border: 0.3mm dashed var(--rule); }
.wsg, .gr td:not(.gap) { background: var(--cream); }
`,
// 4 · Mix (GDI's pick, 2026-12-31): Marker's colours (white, navy ink, one yellow) in rounded outlined boxes, no shadows.
	mix: `
body { --cream: #f4f2ec; --navy: #14213d; --rule: #c3c7cf; --line: #6f7785; }
[data-accent] { --accent: #14213d; --accent-ink: #14213d; --tint: #ffe24a; }
.body { padding-bottom: 0.6mm; } .board { gap: calc(var(--k) * 2.2mm); padding-top: calc(1.5mm + var(--k) * 1mm); padding-bottom: calc(1.5mm + var(--k) * 1mm); }
em.f { text-decoration-color: #ffd21f; text-decoration-thickness: 1.1mm; text-underline-offset: -0.2mm; }
.top { background: #fff; border-bottom: 0.5mm solid var(--navy); }
.corner b, .no, .fo, .key span > b, .op-h .num { color: var(--tint); }
.board, .how, .codes, .phone, .card, .goal, .bank, .score { background: #fff; border: 0.4mm solid var(--navy); border-radius: 4mm; box-shadow: none; transform: none; }
${flat}
.score { background: var(--tint); }
.plate { background: #fff; } .op-h .num { border-color: #fff; }
.pin > span, .hearw { background: #fff; }
.app, .right footer .app { background: #fff; border: 0.4mm solid var(--navy); border-radius: 4mm; }
.strip { background: none; border: 0.3mm dashed var(--rule); }
.day span i { border-color: var(--navy); } .day span i.done { background: var(--rule); }
.pts, .mk { color: var(--navy); }
.fact, .box, .model { box-shadow: 0.7mm 0.9mm 0 rgb(0 0 0 / 0.12); }
.wt img, .strip img, .tg img, .cwc img { border-radius: 2.2mm; background: #fbf4e4; }
`,
};
