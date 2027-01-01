// The page design of tool/book3/build.mjs, second look ("alive, dense but not crowded"). Rules of the system:
//  · Two zones on every page: CREAM = read and learn (the paper the drawings are painted on, #fbf5e4);
//    WHITE = now you write. A handwritten "Jetzt du!" marks the change.
//  · German is always serif and navy; the reader's language is always sans and grey.
//  · der is blue, die is red, das is green, wherever a noun is printed.
//  · One accent per chapter: the corner, the exercise numbers, the marker stroke under titles.
//  · Handwriting (Patrick Hand) is the human voice: model answers, kind tags, notes, captions.
//  · Space separates, not lines: no column rules, no dotted rows.
//  · Every vertical gap is a multiple of --k, which the fit pass sets per page so the page ends full.
export const CSS = `
@page { size: 210mm 297mm; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { --serif: 'Source Serif 4 Variable', Georgia, serif; --sans: 'Inter Variable', system-ui, sans-serif; --hand: 'Patrick Hand', cursive;
	--navy: #1f3a5f; --ink: #24262b; --muted: #5b6068; --rule: #d9d3c4; --line: #8a9199; --paper: #fff; --cream: #fbf5e4;
	--der: #2563a8; --die: #c2382e; --das: #2f8552; --pen: #2a55a0;
	font-family: var(--sans); font-size: 9pt; line-height: 1.36; color: var(--ink); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
[data-accent='terracotta'] { --accent: #c9683b; --accent-ink: #a24c26; --tint: #f8dfd0; }
[data-accent='mustard'] { --accent: #c08a25; --accent-ink: #836215; --tint: #f6e3b4; }
[data-accent='sage'] { --accent: #5f8064; --accent-ink: #44614a; --tint: #d9e6d9; }
[data-accent='blue'] { --accent: #3b6ea5; --accent-ink: #30597f; --tint: #d3e2f3; }
p, h1, h3, h4, figure, ol { margin: 0; padding: 0; } p { text-wrap: pretty; }
img { display: block; }
.g-der { color: var(--der); } .g-die { color: var(--die); } .g-das { color: var(--das); }
em.f { font-style: normal; font-weight: 700; color: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--accent) 50%, transparent); text-decoration-thickness: 0.55mm; text-underline-offset: 0.55mm; text-decoration-skip-ink: none; }
.de { font-family: var(--serif); font-size: 10pt; color: var(--navy); }
.cue { color: var(--muted); }
.bx { display: inline-block; flex: none; width: 3.4mm; height: 3.4mm; border: 0.35mm solid var(--navy); border-radius: 0.9mm; background: #fff; }
.mk { flex: none; display: inline-grid; place-items: center; min-width: 3.8mm; height: 3.8mm; border-radius: 50%; background: var(--tint); font-size: 6.6pt; font-weight: 800; color: var(--accent-ink); }
.ln { display: inline-block; flex: none; min-width: var(--w, 20mm); height: 4.4mm; border-bottom: 0.3mm solid var(--line); vertical-align: baseline; }
.ln.grow { flex: 1 1 var(--w, 20mm); min-width: 12mm; } .ln.full { flex: 0 0 100%; height: calc(4.4mm + var(--k) * 1mm); }
.ln.eg { height: 5mm; font-family: var(--hand); font-style: normal; font-size: 11.5pt; line-height: 4.4mm; color: var(--pen); padding: 0 1mm; white-space: nowrap; border-bottom-style: dotted; }
.hand { font-family: var(--hand); color: var(--pen); }
.qr { width: 13mm; height: 13mm; flex: none; }

/* ---- the page ---- */
.page { position: relative; width: 210mm; height: 297mm; overflow: hidden; break-after: page; background: var(--paper); display: flex; flex-direction: column; padding: 0 14mm 7mm 16mm; }
.page.left { padding: 0 16mm 7mm 14mm; }
.top { position: relative; margin: 0 -16mm; padding: 6.5mm 16mm 3.6mm 34mm; background: var(--cream); min-height: 27mm; }
.right .top { padding: 6.5mm 34mm 3.6mm 16mm; }
.corner { position: absolute; top: 0; left: 0; width: 25mm; height: 25mm; background: var(--accent); border-radius: 0 0 100% 0; }
.right .corner { left: auto; right: 0; border-radius: 0 0 0 100%; }
.corner b { position: absolute; left: 6mm; top: 2.5mm; font-family: var(--serif); font-size: 30pt; line-height: 1; color: #fff; }
.right .corner b { left: auto; right: 6mm; }
.day { display: flex; align-items: center; gap: 2mm; font-size: 7.4pt; color: var(--muted); margin-bottom: 1.6mm; }
.day b { padding: 0.3mm 2.2mm; border-radius: 3mm; background: var(--navy); color: #fff; font-size: 7pt; letter-spacing: 0.04em; }
.day span { display: inline-flex; gap: 1mm; margin-left: 1mm; }
.day span i { width: 2.2mm; height: 2.2mm; border-radius: 50%; border: 0.3mm solid var(--accent); }
.day span i.done { background: var(--tint); } .day span i.on { background: var(--accent); }
.day em { margin-left: auto; font-style: normal; font-weight: 700; color: var(--navy); }
.eye { font-size: 6.8pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent-ink); }
h1 { text-wrap: balance; font-family: var(--serif); font-size: 22pt; line-height: 1.12; font-weight: 700; color: var(--navy); letter-spacing: -0.012em; }
h1 span { text-decoration: underline; text-decoration-color: var(--tint); text-decoration-thickness: 2.6mm; text-underline-offset: -1.5mm; text-decoration-skip-ink: none; }
.sub { margin-top: 0.8mm; max-width: 140mm; font-size: 8.6pt; line-height: 1.3; color: var(--muted); }
.top:has(.thumb) h1, .top:has(.thumb) .sub { max-width: 104mm; } .top:has(.figure) .sub { max-width: 84mm; }
.thumb { position: absolute; right: 16mm; bottom: -5mm; width: 50mm; padding: 1.4mm 1.4mm 0.8mm; background: #fff; box-shadow: 0 0.8mm 2.6mm rgb(60 40 10 / 0.22); transform: rotate(2.2deg); z-index: 2; }
.right .thumb { right: 34mm; }
.thumb img { width: 100%; height: 25mm; object-fit: cover; }
.thumb figcaption, .pol figcaption { margin-top: 0.5mm; font-family: var(--hand); font-size: 8.4pt; line-height: 1.1; color: var(--ink); }
.figure { position: absolute; right: 18mm; bottom: -2mm; height: 29mm; -webkit-mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%); }
.says { position: absolute; right: 50mm; bottom: 13mm; max-width: 52mm; padding: 1mm 3.4mm 1.4mm; background: #fff; border-radius: 3.4mm 3.4mm 0.6mm 3.4mm; font-family: var(--hand); font-size: 12.5pt; line-height: 1.1; color: var(--navy); transform: rotate(-2deg); box-shadow: 0 0.5mm 1.6mm rgb(60 40 10 / 0.16); } .right .says { right: 66mm; }
.top:has(.figure) .day em, .left .top:has(.thumb) .day em { display: none; }
.right .figure { right: 36mm; }
.body { --k: 1; flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; gap: calc(var(--k) * 3.2mm); padding-top: 4mm; }
.top:has(.thumb) + .body { padding-top: 7.5mm; }
.body.cols { display: block; column-count: 2; column-gap: 10mm; column-fill: auto; }
.flow2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 10mm; }
.flow2 > .col { min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: calc(var(--k) * 5mm); }
.flow2.one { grid-template-columns: 1fr; } .flow2.one > .col + .col { display: none; } .flow2.one .k-circle .its:not(.long) { grid-template-columns: 1fr 1fr; }
.cols > .ex { break-inside: avoid; margin-bottom: calc(var(--k) * 5mm); }
.board { background: var(--cream); border-radius: 3mm; padding: calc(2.2mm + var(--k) * 1.4mm) 4.5mm; display: flex; flex-direction: column; gap: calc(var(--k) * 3mm); }
.now { align-self: flex-start; margin: calc(var(--k) * -0.6mm) 0 calc(var(--k) * -1.4mm) 1mm; font-family: var(--hand); font-size: 15pt; line-height: 1; color: var(--accent-ink); transform: rotate(-2.5deg); }
.now::after { content: ''; display: inline-block; width: 11mm; height: 4mm; margin-left: 1.5mm; vertical-align: -1.4mm; background: no-repeat center / contain url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 16'%3E%3Cpath d='M2 4c10 9 22 10 36 5M31 3l8 6-9 5' fill='none' stroke='%23888' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); opacity: 0.8; }
footer { display: flex; align-items: center; gap: 3mm; margin-top: 2mm; min-height: 17mm; font-size: 7.2pt; color: var(--muted); }
.fo { display: grid; place-items: center; width: 8mm; height: 8mm; border-radius: 50%; background: var(--accent); color: #fff; font-family: var(--serif); font-size: 10pt; line-height: 1; }
.right footer { flex-direction: row-reverse; } .right footer .app { flex-direction: row-reverse; margin-left: 0; margin-right: auto; text-align: left; border-radius: 2.4mm 8mm 8mm 2.4mm; padding: 0.8mm 5mm 0.8mm 1mm; }
.app { margin-left: auto; display: flex; align-items: center; gap: 3mm; text-align: right; background: var(--cream); border-radius: 8mm 2.4mm 2.4mm 8mm; padding: 0.8mm 1mm 0.8mm 5mm; }
.app .qr { padding: 0.9mm; background: #fff; border-radius: 1mm; width: 16.4mm; height: 16.4mm; }
.apt { display: flex; flex-direction: column; max-width: 124mm; line-height: 1.28; }
.apt b { font-family: var(--serif); font-size: 10pt; color: var(--navy); } .apt span { font-size: 7.8pt; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .apt small { font-weight: 700; color: var(--accent-ink); font-size: 7.6pt; }
.strip { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 3.5mm; height: 11.4mm; overflow: hidden; margin-top: 2mm; padding: 1mm 3mm; background: var(--cream); border-radius: 3mm; }
.strip p { flex: none; height: 9.4mm; margin-bottom: 4mm; display: grid; grid-template-columns: 9.5mm auto; column-gap: 1.2mm; align-items: center; line-height: 1.15; }
.strip img { grid-row: span 2; width: 9.5mm; height: 9.5mm; object-fit: contain; }
.strip span { align-self: end; font-family: var(--serif); font-size: 7.8pt; font-weight: 700; color: var(--navy); white-space: nowrap; }
.strip small { align-self: start; font-size: 6.8pt; color: var(--muted); white-space: nowrap; }

/* ---- opener spread ---- */
.page.opener, .page.pins { padding: 0; display: block; }
.pano { position: absolute; top: 0; left: 0; width: 420mm; height: 297mm; object-fit: cover; }
.pins .pano { left: -210mm; }
.opener { --plate: 150mm; }
.opener .pano { clip-path: inset(0 0 calc(var(--plate) - 8mm) 0); } .opener .pano.head { width: 210mm; height: calc(297mm - var(--plate) + 8mm); clip-path: none; object-position: 50% 50%; }
.plate { position: absolute; left: 0; right: 0; bottom: 0; padding: 7mm 16mm 17mm 14mm; background: var(--cream); border-radius: 0 9mm 0 0; }
.plate .body { --k: 1.25; flex: none; gap: calc(var(--k) * 2.8mm); padding-top: 0; overflow: visible; }
.opener footer { position: absolute; left: 14mm; right: 16mm; bottom: 4mm; min-height: 0; margin: 0; }
.op-h { display: flex; align-items: center; gap: 5mm; }
.op-h .num { display: grid; place-items: center; flex: none; width: 27mm; height: 27mm; margin-top: -20mm; border-radius: 50%; background: var(--accent); border: 1.6mm solid var(--cream); font-family: var(--serif); font-size: 44pt; line-height: 1; color: #fff; font-weight: 700; }
.op-h h1 { font-size: 30pt; }
.op-h .sub { font-size: 10pt; }
.world { margin-top: 0.8mm; font-family: var(--hand); font-size: 11pt; color: var(--accent-ink); }
.op-2 { display: grid; grid-template-columns: 1.2fr 1fr; gap: 7mm; }
.cap { font-family: var(--serif); font-size: 11pt; line-height: 1.3; color: var(--navy); }
.cap small, .qs small { display: block; font-family: var(--sans); font-size: 8pt; color: var(--muted); }
.qs { margin-top: 1.8mm; padding-left: 4.5mm; font-family: var(--serif); font-size: 10pt; color: var(--navy); }
.qs li { margin-top: 0.9mm; } .qs li::marker { color: var(--accent-ink); font-weight: 700; }
.goal { align-self: start; background: #fff; border-radius: 3mm; padding: 3mm 4mm; transform: rotate(0.8deg); box-shadow: 0 0.6mm 2mm rgb(60 40 10 / 0.12); }
.goal > b, .can > b, .score > b, .again > b { display: block; font-family: var(--hand); font-size: 12pt; line-height: 1.1; color: var(--accent-ink); margin-bottom: 0.8mm; }
.goal p, .can p { display: flex; gap: 1.8mm; align-items: flex-start; margin-top: 1mm; font-size: 8.6pt; } .goal .bx, .can .bx { margin-top: 0.3mm; }
.plan { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0 2mm; }
.plan > b { grid-column: 1 / -1; font-family: var(--hand); font-size: 12pt; color: var(--accent-ink); margin-bottom: 0.6mm; }
.plan p { display: grid; grid-template-columns: 4.4mm 1fr; column-gap: 1.4mm; padding: 1.4mm 2mm; background: #fff; border-radius: 2mm; font-size: 7.4pt; line-height: 1.2; } .plan p b { display: block; color: var(--navy); } .plan small { grid-column: 2; color: var(--muted); font-size: 7pt; }
.wg h3 { font-size: 6.8pt; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-ink); margin-bottom: calc(var(--k) * 1mm); }
.wt { display: grid; grid-template-columns: repeat(4, 1fr); gap: calc(var(--k) * 1.5mm) 3mm; }
.wt h3 { align-self: center; padding: 1.2mm 2.6mm; background: var(--tint); border-radius: 2mm; font-family: var(--serif); font-size: 10pt; line-height: 1.15; color: var(--navy); } .wt h3 small { font-family: var(--sans); font-size: 7pt; font-weight: 600; color: var(--accent-ink); }
.wt p { display: grid; grid-template-columns: 11.5mm 1fr; column-gap: 1.4mm; align-items: center; line-height: 1.15; }
.wt img { grid-row: span 2; width: 11.5mm; height: 11.5mm; object-fit: contain; }
.wt span { align-self: end; font-family: var(--serif); font-size: 8.8pt; font-weight: 700; color: var(--navy); overflow-wrap: anywhere; }
.wt p.np { grid-template-columns: 1fr; min-height: 11.5mm; align-content: center; padding-left: 2.6mm; border-left: 0.7mm solid var(--tint); }
.wt small { align-self: start; font-size: 7.2pt; color: var(--muted); overflow-wrap: anywhere; } .wt p { min-width: 0; }
.tagline { position: absolute; left: 10mm; top: 9mm; white-space: nowrap; padding: 1.6mm 4mm; background: var(--navy); color: #fff; border-radius: 6mm; font-size: 7.6pt; }
.tagline b { margin-right: 2mm; letter-spacing: 0.06em; text-transform: uppercase; }
.pin { position: absolute; display: flex; align-items: center; gap: 1.2mm; transform: translate(-1.6mm, -50%); }
.pin.l { flex-direction: row-reverse; transform: translate(calc(-100% + 1.6mm), -50%); }
.pin i { width: 3.4mm; height: 3.4mm; border-radius: 50%; background: var(--accent); border: 0.6mm solid #fff; box-shadow: 0 0 0 0.3mm var(--navy); flex: none; }
.pin > span { display: flex; flex-direction: column; padding: 0.9mm 2.6mm 1.1mm; background: var(--cream); border-radius: 2mm; box-shadow: 0 0.6mm 2mm rgb(0 0 0 / 0.3); line-height: 1.15; white-space: nowrap; }
.pin b { font-family: var(--serif); font-size: 10.5pt; color: var(--navy); } .pin small { font-size: 7pt; color: var(--muted); }
.hearw { position: absolute; left: 10mm; bottom: 9mm; display: flex; align-items: center; gap: 2.5mm; padding: 2mm 4mm 2mm 2mm; background: var(--cream); border-radius: 3mm; box-shadow: 0 0.6mm 2mm rgb(0 0 0 / 0.3); font-size: 7pt; color: var(--muted); }
.hearw.r { left: auto; right: 24mm; } .hearw.tr { left: auto; right: 10mm; bottom: auto; top: 22mm; } .hearw.ml { bottom: 40mm; }
.mis.one { column-span: none; margin-bottom: 0; } .mis.one span { display: block; margin-top: 0.6mm; } .mis { column-span: all; margin-top: calc(var(--k) * 3mm); padding: 2.6mm 4mm 4mm; border: 0.4mm dashed var(--line); border-radius: 4mm; break-inside: avoid; } .mis b { font-family: var(--hand); font-weight: 400; font-size: 13pt; line-height: 1.1; color: var(--accent-ink); margin-right: 2.5mm; } .mis span { font-size: 8pt; color: var(--muted); } .mis .ln { display: block; width: 100%; height: 7.6mm; }
.page.stay { padding: 0; display: flex; align-items: center; justify-content: center; background: var(--navy); } .stay-in { width: 150mm; } .stay .eye { color: var(--tint); letter-spacing: 0.12em; font-size: 8pt; font-weight: 700; text-transform: uppercase; } .stay h1 { margin: 2mm 0 12mm; font-family: var(--serif); font-size: 44pt; line-height: 1; color: #fff; } .stay h1 span { background: none; }
.stay-c { display: grid; gap: 8mm; } .stay-c > div { display: grid; grid-template-columns: 34mm 1fr; gap: 8mm; align-items: center; padding: 6mm; background: #fff; border-radius: 5mm; } .stay-c .qr { width: 34mm; height: 34mm; } .stay-c p { font-size: 11pt; line-height: 1.4; color: var(--ink); } .stay-c b { display: block; margin-bottom: 1.5mm; font-family: var(--serif); font-size: 15pt; color: var(--navy); } .stay-c small { display: block; margin-top: 2mm; font-size: 8.5pt; font-weight: 600; color: var(--muted); } .stay-f { margin-top: 10mm; font-family: var(--hand); font-size: 15pt; line-height: 1.25; color: var(--tint); }
.hearw span { display: flex; flex-direction: column; } .hearw b { font-family: var(--hand); font-size: 12pt; color: var(--navy); }
.pins .fo { position: absolute; right: 10mm; bottom: 9mm; }

/* ---- story ---- */
.cast { display: flex; align-items: center; gap: 4mm; font-size: 7.6pt; color: var(--muted); }
.cast span { display: inline-flex; align-items: center; gap: 1.2mm; font-weight: 700; color: var(--navy); }
.cast b { display: grid; place-items: center; width: 4.8mm; height: 4.8mm; border-radius: 50%; background: var(--muted); color: #fff; font-size: 6.6pt; }
.cast .w-m b { background: var(--accent); } .cast .w-l b { background: var(--navy); }
.cast em { margin-left: auto; width: 58mm; white-space: nowrap; font-family: var(--hand); font-style: normal; font-size: 9.6pt; color: var(--accent-ink); }
.dlg.two p { grid-template-columns: 6.6mm minmax(0, 1fr) 58mm; }
.dlg.two small { align-self: center; padding-left: 3mm; border-left: 0.5mm dotted var(--line); font-size: 7.6pt; line-height: 1.28; color: var(--muted); }
.factrow { display: flex; align-items: flex-start; gap: 6mm; } .factrow .fact { flex: 1; } .factrow .pol { flex: none; width: 40mm; transform: rotate(2deg); margin-right: 2mm; } .factrow .pol img { width: 100%; height: 20mm; object-fit: cover; }
.star { font-family: var(--hand); font-style: normal; font-size: 9pt; line-height: 1; color: var(--muted); white-space: nowrap; }
.st { display: grid; grid-template-columns: 1fr 47mm; gap: 6mm; }
.dlg p { display: grid; grid-template-columns: 7.4mm 1fr; column-gap: 1.6mm; align-items: start; margin-top: calc(var(--k) * 1.3mm); }
.dlg p:first-child { margin-top: 0; }
.dlg b { position: relative; display: grid; place-items: center; width: 5.8mm; height: 5.8mm; border-radius: 50%; background: var(--navy); color: #fff; font-size: 7.6pt; }
.dlg b small { display: none; }
.dlg .w-m b { background: var(--accent); } .dlg .w-l b { background: var(--navy); } .dlg p:not(.w-m):not(.w-l) b { background: var(--muted); }
.dlg span { justify-self: start; padding: 0.6mm 3mm 0.8mm; background: #fff; border-radius: 0.6mm 3mm 3mm 3mm; font-family: var(--serif); font-size: 10.4pt; line-height: 1.28; color: var(--ink); }
.dlg .w-m span { background: var(--tint); }
.sm .dlg span { font-size: 9.5pt; line-height: 1.22; } .sm .dlg.two small { font-size: 7.2pt; line-height: 1.2; } .sm .dlg p { margin-top: calc(var(--k) * 0.9mm); } .sm .dlg.two p { grid-template-columns: 6.6mm minmax(0, 1fr) 62mm; }
.sm .pw p { font-size: 7pt; margin-top: calc(var(--k) * 0.7mm); } .sm .pw b { font-size: 8.5pt; } .sm .pw p > em { font-size: 8.3pt; line-height: 1.16; } .sm .phr b { font-size: 8.6pt; } .sm .phr p { padding: 0.6mm 2mm 0.8mm; } .sm .mrg p, .sm .arw { font-size: 9.2pt; } .sm .mrg strong { font-size: 10.4pt; }
.sm .board { padding-top: 2mm; padding-bottom: 2mm; gap: calc(var(--k) * 2mm); } .sm .tb td { font-size: 9pt; padding-top: calc(var(--k) * 0.4mm); padding-bottom: calc(var(--k) * 0.4mm); } .sm .tb td.en { font-size: 7.4pt; } .sm .blk h3 { font-size: 11pt; } .sm .box p, .sm .flip p { font-size: 7.8pt; } .sm .wl b, .sm .prs span, .sm .bld p { font-size: 9.2pt; } .sm .tile b { font-size: 11pt; } .sm .fact { font-size: 7.8pt; }
.dlg span, .dlg small, .phone p { overflow-wrap: anywhere; min-width: 0; }
.bcols .sl { flex-wrap: wrap; row-gap: 0.6mm; } .bcols .sl span { min-width: 9mm; padding: 0.4mm 1.6mm; font-size: 9.2pt; }
.st aside { display: flex; flex-direction: column; gap: calc(var(--k) * 3mm); padding-top: 1mm; }
.pol { padding: 1.4mm 1.4mm 1mm; background: #fff; box-shadow: 0 0.8mm 2.6mm rgb(60 40 10 / 0.22); }
.st .pol:nth-child(odd) { transform: rotate(-2deg); } .st .pol:nth-child(even) { transform: rotate(1.6deg); }
.st aside img { width: 100%; height: calc(20mm + var(--k) * 6mm); object-fit: cover; }
.board .en { font-size: 7.2pt; line-height: 1.32; color: var(--muted); }
.board .en b { font-size: 6.6pt; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-ink); } .board .en i { font-family: var(--hand); font-style: normal; font-size: 9pt; color: var(--accent-ink); margin-left: 1mm; }
.board .en p { margin-top: 0.4mm; column-count: 2; column-gap: 8mm; }
.fact { position: relative; align-self: flex-start; max-width: 150mm; margin-left: 3mm; padding: 2mm 4mm 2.2mm; background: var(--tint); border-radius: 0.6mm; font-size: 8.4pt; color: var(--ink); transform: rotate(-0.7deg); box-shadow: 0.5mm 0.8mm 0 rgb(0 0 0 / 0.07); }
.fact > b { margin-right: 1.5mm; font-family: var(--hand); font-size: 11.5pt; line-height: 1; color: var(--accent-ink); }
.fact em.f { background: none; text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 0.5mm; }

/* ---- grammar blocks ---- */
.blk h3 { text-wrap: balance; display: flex; align-items: baseline; gap: 2.5mm; font-family: var(--serif); font-size: 12.5pt; color: var(--navy); margin-bottom: calc(var(--k) * 1.2mm); }
.blk h3 small { font-family: var(--sans); font-weight: 400; font-size: 7.8pt; color: var(--muted); }
.bcols { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 7mm; align-items: start; }
.tb { width: 100%; border-collapse: separate; border-spacing: 0 calc(var(--k) * 0.5mm); }
.tb th { text-align: left; font-size: 6.4pt; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-ink); padding: 0 2.2mm; }
.tb th.en { color: var(--muted); }
.tb td { padding: calc(0.3mm + var(--k) * 0.5mm) 2.2mm; background: #fff; font-family: var(--serif); font-size: 10pt; font-weight: 600; color: var(--navy); vertical-align: middle; }
.tb td:first-child { border-radius: 1.6mm 0 0 1.6mm; } .tb td:last-child { border-radius: 0 1.6mm 1.6mm 0; }
.tb td.en { font-family: var(--sans); font-size: 8pt; font-weight: 400; color: var(--muted); }
.tiles { display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: calc(var(--k) * 1.3mm) 1.5mm; }
.tile { display: flex; flex-direction: column; align-items: center; padding: calc(0.4mm + var(--k) * 0.6mm) 1mm; background: #fff; border-radius: 2mm; text-align: center; line-height: 1.15; }
.tile.mark { box-shadow: inset 0 0 0 0.5mm var(--accent); }
.tile b { font-family: var(--serif); font-size: 12.5pt; color: var(--navy); } .tiles.small .tile b { font-size: 11pt; }
.tile span { font-size: 7.4pt; color: var(--muted); } .tile i { font-family: var(--hand); font-style: normal; font-size: 8pt; color: var(--accent-ink); } .tile u { width: 100%; height: 1.8mm; margin-top: 0.6mm; border-radius: 1mm; }
.wl { display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: 0 6mm; }
.wl p { padding: calc(var(--k) * 0.55mm) 0; font-size: 8pt; color: var(--muted); }
.wl b { font-family: var(--serif); font-size: 10pt; color: var(--navy); margin-right: 1mm; }
.sl { display: flex; align-items: center; gap: 1.2mm; margin-top: calc(var(--k) * 1mm); }
.sl span { min-width: 17mm; padding: 0.5mm 2.4mm; background: #fff; border-radius: 1.6mm; font-family: var(--serif); font-size: 10pt; font-weight: 600; color: var(--navy); text-align: center; }
.sl span.hot { background: var(--accent); color: #fff; }
.sl span i { display: block; font-family: var(--sans); font-size: 6pt; font-style: normal; color: var(--muted); }
.sl.hd span { background: none; padding: 0 2.4mm; font-family: var(--sans); font-size: 6.2pt; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.sl.hd span.hot { color: var(--accent-ink); background: none; }
.sl em { margin-left: 2mm; font-style: normal; font-size: 8pt; color: var(--muted); }
.fl { display: flex; flex-direction: column; align-items: center; }
.fl-q { padding: 1mm 3.4mm; background: #fff; border-radius: 3mm; font-size: 8.2pt; text-align: center; }
.fl-b { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-top: calc(var(--k) * 1.2mm); width: 100%; }
.fl-b > div { display: flex; flex-direction: column; align-items: center; gap: 0.5mm; }
.yn { font-family: var(--hand); font-style: normal; font-size: 10pt; line-height: 1; color: var(--accent-ink); }
.fl-a { display: flex; flex-direction: column; align-items: center; padding: 0.8mm 5mm; background: var(--accent); border-radius: 2mm; }
.fl-a b { font-family: var(--serif); font-size: 12.5pt; color: #fff; } .fl-a span { font-size: 7pt; color: #fff; opacity: 0.92; }
.box { display: flex; gap: 2.5mm; padding: 2mm 3.4mm 2.4mm; background: var(--tint); border-radius: 0.6mm; transform: rotate(0.6deg); box-shadow: 0.5mm 0.8mm 0 rgb(0 0 0 / 0.07); }
.box.culture { transform: rotate(-0.6deg); }
.box img { width: 16mm; height: 16mm; object-fit: contain; mix-blend-mode: multiply; }
.box .lab, .model .lab { display: block; font-family: var(--hand); font-size: 10.5pt; line-height: 1; color: var(--accent-ink); }
.box b { font-family: var(--serif); font-size: 11pt; color: var(--navy); } .box p { font-size: 8.4pt; }
.box em.f, .model em.f { background: none; text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 0.5mm; }
.ln.eg.lg { font-size: 9.4pt; line-height: 3.9mm; white-space: normal; height: auto; min-height: 5mm; } .bld p { flex-wrap: wrap; } .bld p { display: flex; align-items: center; gap: 1.2mm; margin-top: calc(var(--k) * 0.8mm); font-family: var(--serif); font-size: 10pt; color: var(--navy); }
.bld span { padding: 0.2mm 2mm; background: #fff; border-radius: 1.4mm; } .bld span.suffix { background: var(--accent); color: #fff; font-weight: 700; } .bld span.cut { text-decoration: line-through; color: var(--muted); } .bld span.joint { background: var(--tint); }
.bld i { font-style: normal; color: var(--muted); } .bld small { font-family: var(--sans); font-size: 7.4pt; color: var(--muted); } .bld p b { font-weight: 700; }
.prs p { display: grid; grid-template-columns: 22mm 1fr; padding: calc(var(--k) * 0.55mm) 0; }
.prs b { font-weight: 800; color: var(--navy); } .prs span { font-family: var(--serif); font-size: 10pt; color: var(--navy); } .prs small { font-family: var(--sans); font-size: 7pt; color: var(--muted); }
.flip { display: grid; grid-template-columns: auto auto 1fr; gap: 6mm; align-items: center; }
.fnum { display: flex; gap: 1mm; } .fnum span { display: flex; flex-direction: column; align-items: center; padding: 1mm 3.4mm; background: #fff; border-radius: 2mm; }
.fnum b { font-family: var(--serif); font-size: 26pt; line-height: 1; color: var(--navy); } .fnum i { font-style: normal; font-size: 7pt; color: var(--muted); }
.fnum .u { background: var(--accent); } .fnum .u b, .fnum .u i { color: #fff; }
.fres { display: grid; grid-template-columns: auto auto auto; align-items: center; gap: 1mm; font-family: var(--serif); font-size: 11.5pt; font-weight: 700; color: var(--navy); }
.fres span { padding: 0.3mm 2mm; background: #fff; border-radius: 1.4mm; } .fres span.u { background: var(--accent); color: #fff; } .fres i { font-style: normal; font-weight: 400; color: var(--muted); }
.fres small { grid-column: 1 / -1; font-family: var(--hand); font-weight: 400; font-size: 9pt; color: var(--accent-ink); }
.flip p { font-size: 8.4pt; }

/* ---- exercises ---- */
.ex { position: relative; } .roomy .ex { zoom: var(--z); } .roomy .xt, .roomy .mcq { zoom: var(--z); }
.ex h4 { display: flex; align-items: center; gap: 2mm; }
.no { display: grid; place-items: center; flex: none; width: 6mm; height: 6mm; background: var(--accent); color: #fff; font-family: var(--serif); font-size: 9.4pt; font-weight: 700; border-radius: 50%; }
.ex .t { font-family: var(--serif); font-size: 12pt; font-weight: 700; line-height: 1.15; color: var(--navy); }
.ic { font-family: var(--hand); font-style: normal; font-size: 10pt; line-height: 1; color: var(--accent-ink); transform: rotate(-3deg); white-space: nowrap; }
.ic-pen::after { content: 'write'; } .ic-ring::after { content: 'circle'; } .ic-link::after { content: 'match'; } .ic-pic::after { content: 'label'; } .ic-sort::after { content: 'sort'; } .ic-tiles::after { content: 'build'; } .ic-grid::after { content: 'fill in'; } .ic-x::after { content: 'cross out'; } .ic-card::after { content: 'read + fill in'; } .ic-draw::after { content: 'draw'; } .ic-ear::after { content: 'listen'; } .ic-you::after { content: 'about you'; } .ic-read::after { content: 'read'; } .ic-say::after { content: 'speak'; }
.pts { margin-left: auto; padding: 0.2mm 2mm 0.2mm 1.4mm; border-radius: 3mm; background: var(--tint); font-size: 6.8pt; font-weight: 700; color: var(--accent-ink); white-space: nowrap; }
.pts::before { content: ''; display: inline-block; width: 5mm; border-bottom: 0.3mm solid var(--accent-ink); margin-right: 0.8mm; }
.ins { margin: 0.6mm 0 calc(var(--k) * 1mm) 8mm; font-size: 8.2pt; line-height: 1.3; color: var(--muted); }
.ex > div, .ex > table, .ex > p:not(.ins) { margin-left: 8mm; } .ex > table.gr { width: calc(100% - 8mm); } .nw { white-space: nowrap; } .lb .its .it { flex-wrap: nowrap; } .lb .its .ln { min-width: 0; flex: 1 1 var(--w); }
.its { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 0 5mm; }
.it { display: flex; flex-wrap: wrap; align-items: baseline; gap: 1.4mm; padding: calc(var(--k) * 1mm) 0 calc(var(--k) * 0.4mm); min-width: 0; }
.it > .cue { white-space: nowrap; }
.its.stk .it { flex-direction: column; align-items: stretch; gap: 0; } .its.stk .it > .cue { white-space: normal; } .its.stk .ln { width: 100%; flex: none; height: 3.8mm; } .end .its.stk .ln { height: 3.1mm; } .its.stk .ln.eg { height: 4.6mm; } .its.stk .ln.eg.lg { height: auto; min-height: 4.6mm; }
.its.inl .it { flex-wrap: nowrap; } .its.inl .it > span { white-space: nowrap; }
.glue { display: flex; flex: 1 1 18mm; align-items: baseline; gap: 0.6mm; min-width: 0; }
.k-circle .it { display: block; line-height: 1.62; } .k-circle .opts { display: inline-block; white-space: nowrap; line-height: 1.3; margin: 0 0.6mm; } .k-circle .it > .opts:first-child, .k-circle .it > .nw:first-child > .opts, .k-circle .it > .nb:first-child > .opts, .k-circle .it > .nw:first-child > .nb:first-child > .opts { margin-left: 0; } .nb { white-space: nowrap !important; } .k-circle .nb > .opts { margin-right: 0; } .nw { white-space: nowrap; } .k-circle .its.long .nw { white-space: normal; } .k-circle .its.long .opts { white-space: normal; } .its.long .opts, .its.long .de { font-size: 9.2pt; }
.opts { flex: 0 1 auto; padding: 0.1mm 2.2mm; background: var(--cream); border-radius: 3mm; font-family: var(--serif); font-size: 10pt; font-weight: 700; color: var(--navy); }
.opts i { font-style: normal; font-weight: 400; color: var(--accent); margin: 0 1.3mm; }
.mt { display: grid; grid-template-columns: 1.15fr 1fr; gap: 0 7mm; }
.mt p { display: flex; align-items: center; gap: 1.5mm; padding: calc(var(--k) * 1mm) 0; font-family: var(--serif); font-size: 9.2pt; color: var(--navy); }
.mt.num { grid-template-columns: auto 1fr; gap: 0 14mm; } .mt.rw { grid-template-columns: 1fr 1.7fr; } .mt > div:first-child .dot { margin-left: auto; } .mt p span { line-height: 1.2; }
.dot { flex: none; width: 2mm; height: 2mm; border-radius: 50%; border: 0.4mm solid var(--navy); background: #fff; }
.tg { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: calc(var(--k) * 2mm) 3mm; }
.tg p { display: grid; grid-template-columns: 12mm minmax(0, 1fr); gap: 1.5mm; align-items: end; min-width: 0; } .tg:not(.lab) p { grid-template-columns: 1fr; gap: 0; } .tg:not(.lab) .tgl { margin: -4mm 0 0 13mm; padding-bottom: 0; } .tg:not(.lab) p::after { content: ''; display: block; height: 4.6mm; border-bottom: 0.3mm solid var(--line); } .tg:not(.lab) .tgl .ln { visibility: hidden; } .tgl { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 1mm; padding-bottom: 1mm; min-width: 0; } .tgl .cue { font-size: 7.6pt; line-height: 1.15; }
.tg img { width: 12mm; height: 12mm; object-fit: contain; border-radius: 2mm; } .tg .ln { min-width: 8mm; } .tg.lab .tgl .cue { flex-basis: 100%; }
.bank { display: flex; flex-wrap: wrap; gap: 1mm 1.4mm; margin-bottom: calc(var(--k) * 1.2mm); padding: 1.4mm 2mm; background: var(--cream); border-radius: 2mm; }
.bank span, .tl b { padding: 0.1mm 2mm; background: #fff; border: 0.3mm solid var(--navy); border-radius: 1.4mm; font-family: var(--serif); font-size: 9.4pt; font-weight: 600; color: var(--navy); }
.bank span:nth-child(odd) { transform: rotate(-1.5deg); } .bank span:nth-child(3n) { transform: rotate(1.8deg); }
.srt { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 4mm; }
.srt b { display: block; font-family: var(--serif); font-size: 11pt; } .srt .ln { display: block; width: 100%; min-width: 0; margin-top: calc(var(--k) * 1.2mm); }
.ord p { display: flex; align-items: flex-start; gap: 2mm; padding: calc(var(--k) * 0.6mm) 0; } .ord .bx { width: 4.6mm; height: 4.6mm; margin-top: 0.1mm; }
.bd p { display: flex; flex-wrap: wrap; align-items: baseline; gap: 1mm 2mm; padding: calc(var(--k) * 0.9mm) 0 calc(var(--k) * 0.3mm); }
.tl { display: inline-flex; flex-wrap: wrap; gap: 1.2mm 1mm; max-width: 100%; } .tl b:nth-child(even) { transform: rotate(-2deg); } .tl b:nth-child(3n) { transform: rotate(1.6deg) translateY(0.3mm); }
.gr { border-collapse: separate; border-spacing: 0.8mm; width: 100%; table-layout: fixed; } .gr.t5 td { font-size: 8pt !important; padding-left: 0.8mm !important; padding-right: 0.8mm !important; } .gr.tight td { font-size: 8.8pt; padding-left: 1.2mm; padding-right: 1.2mm; } .gr.tight th { padding: 0.4mm 1mm; font-size: 6pt; letter-spacing: 0.04em; }
.gr.up th { width: 18mm; vertical-align: middle; text-transform: none; letter-spacing: 0; font-family: var(--serif); font-size: 10pt; color: var(--navy); } .gr.up td { width: auto; } .gr.up { table-layout: auto; } .gr.up td { font-size: 9pt; padding-left: 1.4mm; padding-right: 1.4mm; } .gr.up td.gap { min-width: 19mm; } .gr.up th { width: auto; min-width: 9mm; font-size: 9pt; }
.gr th { padding: 0.4mm 1.5mm; font-size: 6.6pt; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-ink); text-align: left; }
.gr td { padding: calc(var(--k) * 0.5mm) 2mm; height: calc(4.2mm + var(--k) * 1.6mm); background: var(--cream); border-radius: 1.4mm; font-family: var(--serif); font-size: 10pt; font-weight: 600; color: var(--navy); }
.gr td.gap { background: #fff; box-shadow: inset 0 0 0 0.3mm var(--rule); vertical-align: bottom; } .gr td.gap .ln { display: block; width: 100%; min-width: 0; height: 3.4mm; border: 0; }
.od p.two { grid-template-columns: repeat(2, 1fr); justify-content: stretch; row-gap: calc(var(--k) * 0.5mm); } .tl .nb { display: inline-flex; gap: 1mm; white-space: nowrap; }
.od p { display: grid; grid-template-columns: repeat(4, auto); justify-content: space-between; gap: 0 3mm; padding: calc(var(--k) * 0.75mm) 0; font-family: var(--serif); font-size: 10pt; font-weight: 600; color: var(--navy); }
.scr { display: inline-flex; gap: 0.6mm; } .scr b { display: grid; place-items: center; width: 4.4mm; height: 4.8mm; background: var(--cream); border-radius: 1mm; font-family: var(--serif); font-size: 9.4pt; color: var(--navy); } .scr b:nth-child(odd) { transform: rotate(-4deg); } .scr b:nth-child(3n) { transform: rotate(5deg); }
.ser i { font-style: normal; color: var(--accent); }
.clz { font-family: var(--serif); font-size: 10.2pt; line-height: calc(1.5em + var(--k) * 1mm); color: var(--ink); } .clz sup { font-family: var(--sans); font-size: 5.6pt; font-weight: 800; color: var(--accent-ink); margin: 0 0.4mm 0 0.8mm; }
.frm-t { font-family: var(--serif); font-size: 10.2pt; color: var(--ink); margin-bottom: calc(var(--k) * 1.4mm); }
.frm-t.ad { padding: 2mm 3mm; background: var(--cream); border-radius: 0.6mm; transform: rotate(-0.6deg); box-shadow: 0.5mm 0.8mm 0 rgb(0 0 0 / 0.07); }
.frm { display: grid; gap: calc(var(--k) * 2mm); }
.card { display: grid; grid-template-columns: 1fr 1fr; gap: 0 4mm; padding: 1.8mm 3mm 2.6mm; background: var(--cream); border-radius: 2.4mm; } .card > b, .card p:last-child { grid-column: 1 / -1; }
.card > b { display: block; font-family: var(--hand); font-size: 11pt; line-height: 1.1; color: var(--accent-ink); }
.card .ln { min-width: 0; } .card p { display: flex; align-items: baseline; gap: 1.4mm; padding-top: calc(var(--k) * 1mm); font-size: 7.6pt; color: var(--muted); }
.rc { display: grid; grid-template-columns: 1fr 38mm; gap: 4mm; align-items: start; }
.say p { padding: calc(var(--k) * 0.6mm) 0; font-family: var(--serif); font-size: 10pt; color: var(--navy); } .say b { font-family: var(--sans); font-size: 7.6pt; color: var(--muted); font-weight: 600; }
.bon { padding: 2.4mm 2.6mm; background: var(--cream); transform: rotate(1.6deg); box-shadow: 0.5mm 0.8mm 0 rgb(0 0 0 / 0.08); font-family: ui-monospace, Consolas, monospace; font-size: 7.4pt; text-align: center; color: var(--ink); }
.bon small { display: block; font-size: 6pt; color: var(--muted); } .bon p { display: flex; align-items: baseline; gap: 1mm; text-align: left; padding-top: calc(var(--k) * 0.7mm); } .bon p span { flex: 1; } .bon .ln { min-width: 11mm; } .bon .sum { margin-top: 1mm; border-top: 0.3mm dashed var(--navy); font-weight: 700; }
.dr { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; align-items: start; } .dr p { display: flex; gap: 1.2mm; padding: calc(var(--k) * 0.4mm) 0; } .dr .de { font-size: 9.2pt; }
.room { width: 100%; color: var(--line); background: var(--cream); border-radius: 2mm; }
.cw { display: flex; flex-wrap: wrap; gap: 3mm 4mm; align-items: flex-start; } .k-cross > div, .k-label > div, .k-search > div { margin-left: 0 !important; }
.cwg { display: grid; grid-template-columns: repeat(var(--w), 5.9mm); grid-auto-rows: 5.9mm; padding: 0.2mm; }
.cwg i { position: relative; } .cwg i.c { border: 0.3mm solid var(--navy); margin: -0.15mm; background: #fff; }
.cwg sup { position: absolute; left: 0.5mm; top: 0.2mm; font-style: normal; font-size: 5.6pt; font-weight: 800; line-height: 1; color: var(--accent-ink); }
.cwc { flex: 1 1 26mm; display: flex; flex-direction: column; gap: 1.5mm; } .cwc > div { display: flex; flex-wrap: wrap; gap: 1mm 2.2mm; align-items: center; }
.cwc.txt { flex: 1 1 42mm; min-width: 42mm; }
.cwc em { flex-basis: 100%; font-family: var(--hand); font-style: normal; font-size: 10pt; line-height: 1; color: var(--accent-ink); }
.cwc p { display: flex; align-items: center; gap: 0.6mm; } .cwc img { width: 9mm; height: 9mm; object-fit: contain; border-radius: 1.6mm; } .cwc.txt .cue { font-family: var(--serif); font-size: 10pt; font-weight: 700; color: var(--navy); }
.ws { display: grid; grid-template-columns: auto 1fr; gap: 4mm; align-items: start; }
.wsg { display: grid; grid-template-columns: repeat(var(--w), 4.3mm); grid-auto-rows: 4.3mm; background: var(--cream); padding: 1.2mm; border-radius: 2.4mm; }
.wsg i { display: grid; place-items: center; font-style: normal; font-family: var(--serif); font-size: 8.8pt; font-weight: 600; color: var(--navy); }
.wsl p { display: flex; align-items: baseline; gap: 1mm; padding-top: calc(var(--k) * 0.75mm); }
.lbp { position: relative; width: 78mm; margin: 0 0 calc(var(--k) * 1.6mm) 1mm; overflow: hidden; background-repeat: no-repeat; border: 1.4mm solid #fff; box-shadow: 0 0.8mm 2.6mm rgb(60 40 10 / 0.25); transform: rotate(-0.8deg); }
.lbp b { position: absolute; transform: translate(-50%, -50%); display: grid; place-items: center; width: 5mm; height: 5mm; border-radius: 50%; background: var(--accent); border: 0.5mm solid #fff; box-shadow: 0 0.4mm 1.2mm rgb(0 0 0 / 0.4); font-size: 7.6pt; color: #fff; }
.hear b { color: var(--accent-ink); } .hear { position: absolute; right: 0; top: 0; display: flex; align-items: center; gap: 1.2mm; padding: 0.8mm 2mm 0.8mm 0.8mm; background: var(--cream); border-radius: 1.6mm; font-size: 6.8pt; line-height: 1.15; color: var(--muted); } .hear .qr { width: 11.6mm; height: 11.6mm; padding: 0.5mm; background: #fff; border-radius: 0.8mm; }
.ex:has(.hear) .ins { margin-right: 36mm; } .ex:has(.hear) h4 { margin-right: 36mm; flex-wrap: wrap; row-gap: 0; } .ex:has(.hear) h4 { position: relative; padding-left: 8mm; min-height: 6mm; } .ex:has(.hear) h4 .no { position: absolute; left: 0; top: 0; }
.eximg { float: right; width: 30mm; margin: 0 0 1mm 3mm; mix-blend-mode: multiply; }
.cht { display: grid; grid-template-columns: 1fr; gap: calc(var(--k) * 1.6mm); }
.phone { padding: 2.4mm 2.6mm; background: var(--cream); border-radius: 4mm; display: flex; flex-direction: column; gap: calc(var(--k) * 0.9mm); }
.phone p { align-self: flex-start; max-width: 86%; padding: 0.7mm 2.6mm 0.9mm; background: #fff; border-radius: 0.6mm 3mm 3mm 3mm; font-family: var(--serif); font-size: 9.6pt; line-height: 1.25; color: var(--ink); }
.phone p.me { align-self: flex-end; background: var(--tint); border-radius: 3mm 0.6mm 3mm 3mm; }
.phone small { display: block; font-family: var(--sans); font-size: 5.6pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.rf u { align-self: end; margin: 0 1.5mm 1.2mm; border-bottom: 0.3mm dotted var(--line); } .rf .hd u { border: 0; }
.rf p { display: grid; grid-template-columns: auto 1fr 5.4mm 5.4mm; align-items: center; padding: calc(var(--k) * 0.55mm) 0; }
.rf .hd { padding: 0; } .rf .hd b { font-family: var(--hand); font-size: 10pt; color: var(--accent-ink); text-align: center; width: 3.4mm; }
.sy p { display: flex; align-items: center; gap: 1.4mm; padding: calc(var(--k) * 0.7mm) 0; font-size: 8.6pt; }
.sy p span { flex: 1; } .sy p i { width: 3.6mm; height: 3.6mm; border: 0.35mm solid var(--navy); border-radius: 50%; }
.sy .tutor { margin-top: calc(var(--k) * 1mm); padding: 1.4mm 2.4mm 1.4mm 1.4mm; background: var(--cream); border-radius: 2.4mm; gap: 2.5mm; font-size: 7.6pt; color: var(--muted); } .sy .tutor b { display: block; font-family: var(--hand); font-size: 11pt; line-height: 1.1; color: var(--navy); } .sy .tutor .qr { width: 12mm; height: 12mm; padding: 0.6mm; background: #fff; border-radius: 1mm; }

/* ---- document ---- */
.dcp { display: flex; align-items: flex-start; gap: 7mm; } .dcp > div { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: calc(var(--k) * 3mm); padding-top: 2mm; }
.dcp .pol { flex: none; transform: rotate(-1deg); margin: 1mm 0 0 1mm; padding: 1.6mm; } .dcp .fact { margin-left: 0; }
.dcp img { width: auto; height: auto; max-width: 118mm; max-height: calc(78mm + var(--k) * 8mm); } .dcp.tall img { max-width: 80mm; max-height: calc(96mm + var(--k) * 8mm); }
.dc .fact { margin-left: 0; }
.lead { font-size: 9pt; }
.trs { white-space: pre-line; font-family: var(--serif); font-size: 8.8pt; padding: 2mm 3mm; background: var(--cream); border-radius: 2mm; }

/* ---- words in action ---- */
.pw { columns: 3; column-gap: 6mm; } .pw > div { display: contents; } .pw p { break-inside: avoid; } .pw h3 { break-after: avoid; } .pw > div:not(:first-child) h3 { margin-top: calc(var(--k) * 2.2mm); }
.pw h3, .phr h3, .mine h3 { font-family: var(--sans); font-size: 6.8pt; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent-ink); margin-bottom: calc(var(--k) * 0.6mm); }
.pw p { margin-top: calc(var(--k) * 0.9mm); font-size: 7.6pt; color: var(--muted); line-height: 1.2; }
.pw b { font-size: 9.2pt; color: var(--navy); } .pw em.f { text-decoration: none; color: var(--accent-ink); } .pw p > em { display: block; font-family: var(--serif); font-style: normal; font-size: 9pt; color: var(--ink); }
.phr > div { display: flex; flex-wrap: wrap; gap: calc(0.5mm + var(--k) * 0.8mm) 2mm; }
.phr p { padding: 1mm 2.4mm 1.2mm; background: #fff; border-radius: 0.6mm 2.6mm 2.6mm 2.6mm; line-height: 1.2; } .phr b { display: block; font-family: var(--serif); font-size: 9.2pt; color: var(--navy); } .phr span { font-size: 7pt; color: var(--muted); }
.mine p { margin: 0 0 1mm; font-size: 8.2pt; color: var(--muted); }
.mine table { width: 100%; border-collapse: separate; border-spacing: 0.8mm; table-layout: fixed; }
.mine th { text-align: left; font-family: var(--hand); font-size: 10pt; line-height: 1; font-weight: 400; color: var(--accent-ink); padding: 0 1.5mm; width: 22%; } .mine th:last-child { width: 56%; }
.mine td { height: calc(5.4mm + var(--k) * 1.6mm); background: #fff; box-shadow: inset 0 0 0 0.3mm var(--rule); border-radius: 1.4mm; }

/* ---- end of chapter ---- */
.en2 { display: grid; grid-template-columns: 1fr 84mm; gap: 9mm; }
.write .en2 { grid-template-columns: 1fr 1fr; }
.en2 > div { display: flex; flex-direction: column; justify-content: space-between; gap: calc(var(--k) * 3mm); min-width: 0; }
.model { padding: 2.4mm 4mm 2.8mm; background: var(--tint); border-radius: 0.6mm; transform: rotate(-0.8deg); box-shadow: 0.5mm 0.8mm 0 rgb(0 0 0 / 0.07); } .model .hand { font-size: 13.5pt; line-height: 1.22; color: var(--navy); } .model small { font-size: 7.8pt; color: #4c5057; }
.chk { display: flex; flex-direction: column; gap: 0.9mm; font-size: 8pt; } .chk b { font-family: var(--hand); font-size: 11pt; font-weight: 400; line-height: 1.1; color: var(--accent-ink); } .chk > span { display: flex; gap: 1.6mm; } .chk span span { display: block; min-width: 0; }
.refl { display: flex; flex-direction: column; gap: calc(var(--k) * 1.6mm); padding: 2.6mm 3.4mm 3.4mm; border: 0.4mm dashed var(--line); border-radius: 4mm; } .refl b { font-family: var(--hand); font-weight: 400; font-size: 12pt; line-height: 1.1; color: var(--accent-ink); } .refl p { display: flex; align-items: baseline; gap: 1.6mm; font-size: 8.4pt; color: var(--ink); } .refl .ln.full { display: block; flex: none; width: 100%; }
.again span { display: block; font-size: 8pt; color: var(--muted); } .again .ln { display: block; width: 100%; margin-top: calc(var(--k) * 2.4mm); }
.codes { display: flex; flex-direction: column; gap: calc(var(--k) * 1.2mm); }
.codes { padding: 1.6mm; background: var(--cream); border-radius: 3mm; }
.codes p { display: flex; gap: 3mm; align-items: center; padding: 0.6mm 2mm 0.6mm 0.6mm; font-size: 7.6pt; line-height: 1.25; color: var(--ink); }
.codes .qr { width: 13mm; height: 13mm; padding: 0.6mm; background: #fff; border-radius: 1mm; } .codes span { display: flex; flex-direction: column; } .codes b { font-family: var(--serif); font-size: 11.5pt; color: var(--navy); } .codes small { color: var(--accent-ink); font-weight: 700; font-size: 6.8pt; }
.score { padding: 2.6mm 3.6mm; background: var(--tint); border-radius: 3mm; }
.score div { display: grid; grid-template-columns: 1fr; } .score p { display: flex; align-items: baseline; gap: 1mm; padding-top: calc(var(--k) * 0.9mm); font-size: 8pt; font-weight: 600; color: var(--navy); } .score p span { flex: 1; } .score p em { font-style: normal; font-weight: 400; font-size: 6.8pt; color: var(--muted); } .score .ln { min-width: 8mm; border-color: var(--navy); } .score .tot { font-weight: 800; }
.score small { display: block; margin-top: 1.6mm; font-size: 7.2pt; color: var(--ink); }
.keycols { column-count: 4; column-gap: 5mm; column-fill: auto; height: 100%; }
.key { margin-bottom: calc(var(--k) * 4mm); font-size: 6.8pt; line-height: 1.34; color: var(--ink); }
.key > b { display: block; overflow-wrap: anywhere; break-after: avoid; margin-bottom: 1mm; padding: 0.6mm 2.4mm; background: var(--tint); border-radius: 1.4mm; font-family: var(--serif); font-size: 9.4pt; color: var(--navy); }
.key span { display: block; padding: calc(var(--k) * 0.35mm) 0 0 5.4mm; text-indent: -5.4mm; } .key span > b { display: inline-block; width: 4.4mm; margin-right: 1mm; text-indent: 0; text-align: center; border-radius: 2mm; background: var(--accent); color: #fff; font-size: 6.4pt; }
.page.keys .top, .page.intro .top { padding-left: 16mm; padding-right: 16mm; }
.hows { column-count: 2; column-gap: 7mm; }
.how { break-inside: avoid; margin-bottom: calc(var(--k) * 4mm); padding: calc(1.6mm + var(--k) * 1.4mm) 4.5mm; background: var(--cream); border-radius: 3mm; font-size: 9pt; line-height: 1.4; }
.how > b { display: block; margin-bottom: 1mm; font-family: var(--serif); font-size: 12.5pt; line-height: 1.2; color: var(--navy); }
.how p + p { margin-top: calc(var(--k) * 1.4mm); }
.how .demo { padding: 1.6mm 3mm; background: #fff; border-radius: 2mm; } .how .demo .day { margin: 0; } .how .demo .now { display: inline-block; margin: 0; }
.how .tags { display: flex; flex-wrap: wrap; gap: 1mm 4mm; } .how .tags .ic { font-size: 11pt; }
.tree { display: block; width: 100%; max-height: 50mm; margin: 0 auto; } .tree path { fill: none; stroke: var(--line); stroke-width: 1; } .tree rect { fill: var(--paper); stroke: var(--navy); stroke-width: 0.8; } .tree .me rect { fill: var(--tint); } .tree text { text-anchor: middle; font-family: var(--sans); font-size: 8px; fill: var(--ink); } .tree text.name { font-weight: 700; font-size: 9px; fill: var(--navy); }
.arw { display: grid; grid-template-columns: auto minmax(24mm, auto) auto 1fr; gap: calc(var(--k) * 1.3mm) 0; align-items: center; font-family: var(--serif); font-size: 10.5pt; color: var(--navy); }
.arw .ask { font-family: var(--hand); font-style: normal; font-size: 10pt; color: var(--accent-ink); text-align: center; } .arw > i { font-style: normal; }
.arw span { padding: 0.3mm 2.4mm; background: var(--paper); border: 0.3mm solid var(--rule); border-radius: 1.6mm; text-align: center; font-weight: 600; } .arw span.to { border-color: var(--navy); }
.arw em { position: relative; font-style: normal; text-align: center; padding: 0 5mm 0.2mm 3mm; margin: 0 0.8mm; border-bottom: 0.4mm solid var(--navy); line-height: 1.1; align-self: center; }
.arw em::after { content: ''; position: absolute; right: -0.3mm; bottom: -1.25mm; border: 1.05mm solid transparent; border-left: 2mm solid var(--navy); border-right: 0; }
.arw small { padding-left: 3mm; font-family: var(--sans); font-size: 7.4pt; color: var(--muted); }
.mrg { display: grid; gap: calc(var(--k) * 1.8mm); } .mrg > div { display: grid; grid-template-columns: auto 5mm 1fr; grid-template-rows: auto auto; column-gap: 0; row-gap: calc(var(--k) * 0.7mm); align-items: center; }
.mrg p { grid-column: 1; display: grid; grid-template-columns: var(--lw) var(--aw) 5mm minmax(12mm, auto); align-items: center; font-family: var(--serif); font-size: 10pt; color: var(--navy); }
.mrg p small { font-family: var(--sans); font-size: 6.6pt; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); } .mrg p i { font-style: normal; color: var(--muted); text-align: center; }
.mrg p b { padding: 0.1mm 2mm; background: var(--paper); border: 0.3mm solid var(--rule); border-radius: 1.4mm; text-align: center; } .mrg p b.sfx { background: var(--tint); border-color: var(--tint); }
.mrg u { grid-column: 2; grid-row: 1 / span 2; align-self: stretch; margin: 1.6mm 1.2mm 1.6mm 0.8mm; border: 0.35mm solid var(--navy); border-left: 0; border-radius: 0 1.6mm 1.6mm 0; }
.mrg strong { grid-column: 3; grid-row: 1 / span 2; font-family: var(--serif); font-size: 11.5pt; color: var(--navy); } .mrg strong small { display: block; font-family: var(--sans); font-weight: 400; font-size: 7.4pt; color: var(--muted); }
.clk { display: block; width: 15mm; height: 15mm; } .clk circle { fill: var(--paper); stroke: var(--navy); stroke-width: 2.4; } .clk path { stroke: var(--navy); stroke-width: 1.6; stroke-linecap: round; fill: none; } .clk .hh { stroke-width: 4.6; } .clk .mh { stroke-width: 2.8; } .clk .hub { fill: var(--navy); stroke: none; } .clk.mark circle:first-child { fill: var(--tint); }
.clks { display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: calc(var(--k) * 2mm) 3mm; } .clks p { display: grid; justify-items: center; text-align: center; line-height: 1.15; } .clks small { margin-top: 0.6mm; font-size: 7pt; color: var(--muted); font-variant-numeric: tabular-nums; } .clks b { font-family: var(--serif); font-size: 9.6pt; color: var(--navy); }
.pics { display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: calc(var(--k) * 1.6mm) 3mm; } .pics p { display: grid; justify-items: center; text-align: center; line-height: 1.15; min-width: 0; } .pics img { width: 15mm; height: 15mm; object-fit: contain; border-radius: 2.2mm; } .pics b { margin-top: 0.6mm; font-family: var(--serif); font-size: 9.4pt; color: var(--navy); } .pics small { font-size: 7pt; color: var(--muted); }
.tml { display: grid; grid-template-columns: minmax(34mm, auto) 1fr; gap: calc(var(--k) * 1mm) 4mm; align-items: center; } .tml > span { line-height: 1.12; } .tml > span b { display: block; font-family: var(--serif); font-size: 10pt; color: var(--navy); } .tml > span small { font-size: 7.2pt; color: var(--muted); }
.tml .ax { display: flex; justify-content: space-between; align-items: baseline; font-size: 7pt; color: var(--muted); } .tml .ax b { font-family: var(--hand); font-weight: 400; font-size: 10pt; color: var(--accent-ink); }
.tml .tr { position: relative; height: 5mm; background: linear-gradient(var(--rule), var(--rule)) center / 100% 0.3mm no-repeat, linear-gradient(var(--navy), var(--navy)) center / 0 100% no-repeat; } .tml .tr::before { content: ''; position: absolute; left: 50%; top: -0.6mm; bottom: -0.6mm; border-left: 0.35mm dotted var(--navy); }
.tml .dot { position: absolute; top: 50%; width: 3.2mm; height: 3.2mm; margin: -1.6mm 0 0 -1.6mm; border-radius: 50%; background: var(--navy); } .tml .bar { position: absolute; top: 50%; height: 2.2mm; margin-top: -1.1mm; border-radius: 1.1mm; background: var(--navy); box-shadow: inset 0 0 0 0.3mm var(--navy); }
.col-x { display: grid; grid-template-columns: 1fr; gap: calc(var(--k) * 1.6mm); } .col-x img { width: 100%; max-height: 62mm; object-fit: contain; border: 0.3mm solid var(--rule); border-radius: 2mm; background: #fff; } .col-x .ord { display: grid; grid-template-columns: 1fr 1fr; gap: 0 4mm; }
.clx { display: grid; grid-template-columns: repeat(2, 1fr); gap: calc(var(--k) * 2.2mm) 5mm; } .clx p { display: grid; grid-template-columns: 15mm 1fr; column-gap: 2.5mm; align-items: center; } .clx .ln { align-self: end; margin-bottom: 2mm; } .clx b { font-family: var(--serif); font-size: 10pt; color: var(--navy); }
/* cover, contents, longer texts, credits */
.page.cover { padding: 0; display: block; } .cover .cv { position: absolute; top: 0; left: 0; width: 210mm; height: 172mm; object-fit: cover; object-position: 30% 50%; }
.cvp { position: absolute; left: 0; right: 0; top: 156mm; bottom: 0; padding: 14mm 18mm 0 20mm; background: var(--paper); border-radius: 12mm 12mm 0 0; }
.cvp .lv { position: absolute; right: 18mm; top: -17mm; display: grid; place-items: center; width: 40mm; height: 40mm; border-radius: 50%; background: var(--navy); color: var(--tint, #ffe24a); font-family: var(--serif); font-size: 30pt; font-weight: 800; box-shadow: 0 0 0 2mm var(--paper); }
.cvp .eye { font-size: 8.6pt; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; color: var(--navy); }
.cvp h1 { margin-top: 2mm; font-family: var(--serif); font-size: 56pt; line-height: 1; font-weight: 800; color: var(--navy); } .cvp h1 span { background: linear-gradient(transparent 62%, var(--tint, #ffe24a) 62%, var(--tint, #ffe24a) 92%, transparent 92%); }
.cvp .sub { margin-top: 3mm; font-family: var(--serif); font-size: 21pt; color: var(--navy); }
.cvp ul { margin: 9mm 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 2.4mm 8mm; font-size: 10.5pt; color: var(--ink); } .cvp li { padding-left: 6mm; position: relative; } .cvp li::before { content: ''; position: absolute; left: 0; top: 1.2mm; width: 3.4mm; height: 3.4mm; border-radius: 50%; background: var(--tint, #ffe24a); box-shadow: inset 0 0 0 0.4mm var(--navy); }
.cvp .for { position: absolute; left: 20mm; right: 18mm; bottom: 12mm; display: flex; justify-content: space-between; align-items: baseline; padding-top: 3mm; border-top: 0.4mm solid var(--navy); font-size: 10pt; color: var(--navy); } .cvp .for b { font-family: var(--hand); font-weight: 400; font-size: 15pt; } .cvp .for span { font-weight: 700; letter-spacing: 0.04em; }
.page.toc .top, .page.credits .top { padding-left: 16mm; padding-right: 16mm; }
.toc .body { display: flex; flex-direction: column; justify-content: space-between; }
.tocl p { display: flex; align-items: baseline; gap: 3mm; padding: calc(var(--k) * 1.15mm) 0; font-family: var(--serif); font-size: 12pt; color: var(--navy); }
.tocl p > b { flex: none; width: 8mm; height: 8mm; display: grid; place-items: center; align-self: center; border-radius: 50%; background: var(--navy); color: var(--tint, #ffe24a); font-size: 10pt; } .tocl p > b:empty { background: none; }
.tocl span { font-weight: 700; } .tocl small { margin-left: 2.5mm; font-family: var(--sans); font-weight: 400; font-size: 8pt; color: var(--muted); } .tocl p > i { flex: 1; border-bottom: 0.3mm dotted var(--line); } .tocl em { font-style: normal; font-family: var(--sans); font-weight: 700; font-size: 10pt; font-variant-numeric: tabular-nums; } .tocl u { text-decoration: none; }
.impr { padding-top: 3mm; border-top: 0.3mm solid var(--rule); font-size: 6.8pt; line-height: 1.4; color: var(--muted); } .impr p + p { margin-top: 1mm; }
.xt { display: block; columns: 2; column-gap: 7mm; font-family: var(--serif); font-size: 10.4pt; line-height: 1.42; color: var(--ink); } .xt p + p { margin-top: calc(var(--k) * 1.6mm); } .xt.talk p { break-inside: avoid; } .xt.talk b { font-family: var(--sans); font-size: 7.6pt; letter-spacing: 0.04em; text-transform: uppercase; color: var(--accent-ink); }
.xtra .body { display: flex; flex-direction: column; gap: calc(var(--k) * 3mm); } .xph { width: 100%; height: 52mm; object-fit: cover; object-position: 50% 50%; border-radius: 3mm; } .xph.drawn { object-fit: contain; background: #fbf4e4; }
.hearx { align-self: flex-start; display: flex; align-items: center; gap: 2.5mm; padding: 1.6mm 4mm 1.6mm 1.6mm; border: 0.4mm solid var(--navy); border-radius: 3mm; font-size: 7pt; color: var(--muted); } .hearx .qr { width: 13mm; height: 13mm; } .hearx span { display: flex; flex-direction: column; } .hearx b { font-family: var(--hand); font-weight: 400; font-size: 12pt; color: var(--navy); }
.mcq { columns: 2; column-gap: 7mm; } .mcq > div { break-inside: avoid; padding-bottom: calc(var(--k) * 2.4mm); } .mcq .q { display: flex; gap: 1.8mm; align-items: baseline; font-family: var(--serif); font-size: 10pt; font-weight: 700; line-height: 1.22; color: var(--navy); }
.mcq .o { margin: 0.8mm 0 0 6.4mm; display: flex; flex-direction: column; gap: calc(var(--k) * 0.35mm); font-family: var(--serif); font-size: 9.4pt; line-height: 1.22; color: var(--ink); } .mcq .o span { display: flex; gap: 1.6mm; align-items: baseline; } .mcq .o i { flex: none; width: 4mm; height: 4mm; display: grid; place-items: center; border: 0.3mm solid var(--line); border-radius: 50%; font-family: var(--sans); font-style: normal; font-size: 6.6pt; font-weight: 700; color: var(--muted); transform: translateY(-0.2mm); }
.top { position: relative; } .top:has(.intop) h1, .top:has(.intop) .sub { max-width: calc(100% - 64mm); } .hearx.intop { position: absolute; right: 14mm; top: 50%; transform: translateY(-50%); background: #fff; }
.xs .xt { font-size: 8.5pt !important; line-height: 1.28 !important; column-gap: 6mm; } .xs .mcq .q { font-size: 8.5pt !important; line-height: 1.18; } .xs .mcq .o { font-size: 8pt !important; line-height: 1.16; margin-top: 0.4mm; } .xs .mcq > div { padding-bottom: calc(var(--k) * 1.5mm); } .xs .hearx .qr { width: 10mm; height: 10mm; } .xxs .xt { font-size: 8pt !important; line-height: 1.24 !important; } .xxs .mcq .q { font-size: 8pt !important; } .xxs .mcq .o { font-size: 7.6pt !important; }
.sm .xt { font-size: 9pt; line-height: 1.32; } .sm .mcq .q { font-size: 9pt; } .sm .mcq .o { font-size: 8.5pt; } .sm .xph { height: 34mm; }
.sm .crd { font-size: 5.3pt; line-height: 1.24; } .ln.eg:not(.lg) { min-width: max-content; } .body.squeeze > * { zoom: var(--sq); }
.crd { columns: 4; column-gap: 4mm; font-size: 5.7pt; line-height: 1.3; color: var(--ink); overflow-wrap: anywhere; } .crd p { break-inside: avoid; margin-bottom: calc(var(--k) * 0.9mm); } .crd b { color: var(--navy); }
`;
