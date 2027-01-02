<script lang="ts">
	import { enHref } from '$lib/i18n/tes';
	import { feedback } from '$lib/state/feedback.svelte';
	import { track, trackBookDownload } from '$lib/services/analytics';
	import Seo from '$lib/components/Seo.svelte';
	import Book2 from '$lib/components/book2/Book2.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import { openShare } from '$lib/state/sharePanel.svelte';
	import { returnTo, returnLabel } from '$lib/state/returnTo.svelte';
	import { page } from '$app/state';
	import { browser, dev } from '$app/environment';
	import type { PageData } from './$types';
	import { t } from '$lib/i18n/t';
	import { lang } from '$lib/i18n/lang.svelte';
	import { inLangBookFront, inLangChapter } from '$lib/i18n/content.svelte';
	import { bookEntry, bookPdf, pdfOffered } from '$lib/content/books';
	import { bookWording, readerT } from '$lib/domain/bookWording';
	import { mediaUrl } from '$lib/media';
	import { ENGLISH_COURSE } from '$lib/i18n/paths';
	import { pagesPerChapter } from '$lib/domain/book2';
	import { hidesEnglish } from '$lib/domain/germanFirst';

	import { onMount, tick } from 'svelte';
	let { data }: { data: PageData } = $props();
	// In Turkish the book comes through its level's overlay: the explanations,
	// the word meanings and the translations change; the German stays.
	const W = $derived(bookWording(data.book.courseId));
	// The English course's book is written in Spanish: only its Portuguese reader gets an overlay.
	const book = $derived(
		lang.limited && (W.reader === 'en' || W.reader === 'pt' || W.reader === 'ar')
			? {
					...inLangBookFront(data.book, data.book.level, data.book.courseId),
					chapters: data.book.chapters.map((c) => inLangChapter(c, data.book.level, data.book.courseId))
				}
			: data.book
	);
	const entry = $derived(bookEntry(data.book.courseId, data.book.level));
	// An English book: its name and shelf are the English course's, not the German level's.
	const englishBook = $derived(data.book.courseId === ENGLISH_COURSE);
	const tr = $derived(readerT(W, data.book.names));
	const pdfHref = $derived(
		entry ? bookPdf(entry, lang.current) : mediaUrl(`/books/v2/${data.book.level}/en.pdf`)
	);
	// ?cover prints the wraparound cover sheet, ?spine=7.5 its spine width, and
	// ?hd the print originals (tool/gen-book2.mjs). Read in the browser: the
	// page is prerendered, so the query string does not exist at build time.
	let cover = $state(false);
	let spine = $state(7.4);
	let hd = $state(false);
	// ?wide: the download edition's openers and cover from the 2800 px copies
	// tool/gen-book2.mjs makes (static/img/photo/wide, local only): one photo
	// across two A4 pages printed at 85 dpi from the 1400 px web copy.
	let wide = $state(false);
	// Printed by tool/gen-book2.mjs (an automated browser): the newsletter links say pdf, not reader.
	let pdf = $state(false);
	let ready = $state(false);
	// The way back: the books list when it sent you here (?from=books), else
	// wherever the trip started (home or the deck), like any side trip.
	let fromBooks = $state(false);
	/** Opened from an exercise (its Book chip): the way back is that exercise. */
	let fromQuiz = $state<string | null>(null);
	/** The chapter page to open at ("hallo/grammatik-1"), from the same link. */
	let openAt: string | null = null;
	/** Which entry of that page's exercise list sent the reader here: it names the block on the page. */
	let openN = -1;
	/** Still settling on the page asked for: the zoom is fitted after the first layout, which moves every page. */
	let landing = $state(false);
	/** The block is framed at a readable size once; after that the zoom is the reader's. */
	let framedBlock = false;
	/** Takes the "opening" veil off the book (see the script in the head). */
	const unveil = () => document.documentElement.classList.remove('book-opening');
	const courseHref = $derived(page.data.site?.courseHref ?? '/');
	const back = $derived(
		fromQuiz
			? { href: `/course/${data.book.courseId}/quiz/${fromQuiz}`, label: t('Back to the exercise') }
			: fromBooks
				? { href: englishBook ? enHref('/ingles/libros') : '/books', label: t('The books') }
				: { href: returnTo.path, label: returnLabel(returnTo.path) }
	);
	onMount(() => {
		const q = new URLSearchParams(window.location.search);
		fromBooks = q.get('from') === 'books';
		const quizId = q.get('quiz');
		fromQuiz = quizId && /^[\w-]+$/.test(quizId) ? quizId : null;
		openAt = q.get('at');
		openN = Number(q.get('n') ?? -1);
		cover = q.has('cover');
		spine = Number(q.get('spine') ?? 7.4);
		hd = q.has('hd');
		wide = q.has('wide');
		pdf = !!navigator.webdriver;
		// The PDF printer (an automated browser) gets the book as it prints: one page, full size.
		if (!navigator.webdriver) {
			let saved: string | null = null;
			let savedFit: string | null = null;
			try { saved = localStorage.getItem(VIEW_KEY); savedFit = localStorage.getItem(FIT_KEY); } catch { /* private mode */ }
			spread = saved ? saved === 'spread' : window.innerWidth >= 1200;
			// A phone reads across the width; a big screen sees the whole page (or spread) at once.
			fit = savedFit === 'width' || savedFit === 'page' ? savedFit : window.innerWidth >= 1200 ? 'page' : 'width';
		}
		ready = true;
		// From a chapter's own page ("Print this chapter"): that chapter in view, the print panel open on it.
		const printAsk = q.get('print');
		if (printAsk && /^[\w-]+$/.test(printAsk) && !navigator.webdriver) {
			void tick().then(() =>
				requestAnimationFrame(() => {
					const span = chapterSpan(printAsk);
					if (!span) return;
					goToPage(span[0] + 1);
					openPrint(printAsk);
				})
			);
		}
		if (!openAt || navigator.webdriver) unveil();
		if (openAt) {
			landing = true;
			// The reader's own first scroll, tap or key ends it: from then on the place is theirs.
			// Anything that changes the page's height while it settles (the release
			// banner arriving above the book, a late font) moves the pages: land again.
			const shifts = new ResizeObserver(() => landing && requestAnimationFrame(land));
			shifts.observe(document.body);
			let timer: ReturnType<typeof setTimeout> | undefined;
			const mine = () => {
				landing = false;
				unveil();
				shifts.disconnect();
				clearTimeout(timer);
				document.removeEventListener('visibilitychange', seen);
				window.removeEventListener('load', seen);
			};
			// A tab opened in the background draws nothing, so nothing can be placed:
			// the settling time starts when the book is first looked at, and again
			// once everything has loaded.
			const seen = () => {
				if (document.hidden || !landing) return;
				clearTimeout(timer);
				requestAnimationFrame(land);
				timer = setTimeout(mine, 3000);
			};
			document.addEventListener('visibilitychange', seen);
			if (document.readyState !== 'complete') window.addEventListener('load', seen, { once: true });
			seen();
			for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.addEventListener(type, mine, { once: true, passive: true });
		}
	});

	// Opened from an exercise: straight to the page it belongs to, and on that
	// page to the block it practises (the entry's "for": "Who is who"), which
	// is marked for a moment. Repeated while the zoom settles, so the place holds.
	let marked: HTMLElement | null = null;
	function land() {
		if (!openAt || !viewer) return;
		const pages = bookPages();
		const i = pages.findIndex((p) => p.dataset.at === openAt);
		if (i < 0) return;
		const pageEl = pages[i];
		const under = (bar?.getBoundingClientRect().bottom ?? 0) + 12;
		const [chapterId, part] = openAt.split('/');
		const block = targetOf(pageEl, chapterId, part, openN);
		// A word page is one picture: it is shown whole, as the view is.
		if (!framedBlock && viewerWidth && (block || part !== 'woerter')) {
			framedBlock = true;
			frameBlock(block ?? pageEl);
			return; // the new zoom lays the book out again, and lands again
		}
		jumpBy(pageEl.getBoundingClientRect().top - under);
		if (block && viewer) {
			const r = block.getBoundingClientRect();
			const v = viewer.getBoundingClientRect();
			// A little of what stands above it stays in view; a block near the top keeps the page's head.
			const room = Math.max(16, Math.min((window.innerHeight - under - r.height) / 3, 160));
			if (r.top > under + room) jumpBy(r.top - under - room);
			// Across: centred, or from its left edge when it is wider than the screen.
			const wide = r.width > viewer.clientWidth - 24;
			viewer.scrollLeft += wide ? r.left - v.left - 12 : r.left + r.width / 2 - v.left - viewer.clientWidth / 2;
			mark(block);
		} else if (viewer && framedBlock) {
			// The page from its top, its text against the left edge (the margins are 18 mm).
			const r = pageEl.getBoundingClientRect();
			if (r.width > viewer.clientWidth) viewer.scrollLeft += r.left + 14 * PX_PER_MM * scale - viewer.getBoundingClientRect().left;
		}
		unveil();
		readPage();
	}
	/** What to frame on the page: the block the link names, else the text of a reading page; null is the page as a whole. */
	function targetOf(pageEl: HTMLElement, chapterId: string, part: string, n: number): HTMLElement | null {
		if (part === 'woerter') return null;
		const named = blockFor(pageEl, chapterId, part, n);
		// A single line is a caption that happens to say the same, not the block.
		// The page's own title means all of the page, and boxing a title points at nothing.
		if (named && !named.closest('header.head') && named.getBoundingClientRect().height > pageEl.getBoundingClientRect().height * 0.025) return named;
		return part === 'lesen' ? pageEl.querySelector<HTMLElement>('.dialogue') : null;
	}
	/**
	 * The zoom that makes a block readable: as wide as the screen allows, never
	 * so small that a phone shows a page of grey lines, one page at a time.
	 * The reader's saved view is left as it is.
	 */
	function frameBlock(block: HTMLElement) {
		const natural = block.getBoundingClientRect().width / scale;
		const phone = viewerWidth < 760;
		spread = false;
		fit = null;
		manual = phone
			? Math.min(1.1, Math.max(0.78, (viewerWidth - 28) / natural))
			: Math.min(1.2, Math.max(0.6, widthScale1()));
	}
	/** One page across the screen, whatever the view is now. */
	const widthScale1 = () => (viewerWidth - 32) / (210 * PX_PER_MM);
	/** The block stays outlined while the reader is here, with one soft pulse to catch the eye. */
	function mark(block: HTMLElement) {
		if (marked === block) return;
		marked?.classList.remove('here');
		marked = block;
		block.classList.add('here');
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		block.animate([{ backgroundColor: 'rgb(201 104 59 / 0)' }, { backgroundColor: 'rgb(201 104 59 / 0.16)', offset: 0.3 }, { backgroundColor: 'rgb(201 104 59 / 0)' }], {
			duration: 2200,
			easing: 'ease-in-out'
		});
	}
	/**
	 * The block an exercise link names, in whatever language the book is shown.
	 * The link's label is matched on the page as it stands; in a translated
	 * edition the heading it names may read differently, so the label is then
	 * looked up in the book as written (data.book) and the string at the same
	 * place in the translated book is the heading to find.
	 */
	function blockFor(pageEl: HTMLElement, chapterId: string, part: string, n: number): HTMLElement | null {
		const shown = book.chapters.find((c) => c.id === chapterId);
		const written = data.book.chapters.find((c) => c.id === chapterId);
		const label = shown?.appQuizzes?.[part]?.[n]?.for;
		const direct = label ? blockNamed(pageEl, label) : null;
		if (direct || !shown || !written) return direct;
		const source = written.appQuizzes?.[part]?.[n]?.for;
		if (!source) return null;
		const clean = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
		const wanted = [source, ...source.split(' · ').reverse()].map(clean).filter((w) => w.length >= 3);
		// Only this page's own part of the chapter: the same words can head a block on another page.
		const i = Number(part.slice(-1)) - 1;
		const key = part === 'lesen' ? 'reading' : part.startsWith('grammatik') ? 'grammar' : part === 'alltag' ? 'document' : part.startsWith('uebungen') ? 'practise' : null;
		if (!key) return null;
		const pick = (c: unknown) => { const v = (c as Record<string, unknown>)[key]; return Array.isArray(v) && (key === 'grammar' || key === 'practise') ? v[i] : v; };
		const path = pathOf(pick(written), wanted);
		if (!path) return null;
		let at: unknown = pick(shown);
		for (const k of path) at = (at as Record<string, unknown> | undefined)?.[k];
		return typeof at === 'string' && at ? blockNamed(pageEl, at) : null;
	}
	/** Where in a piece of the book a string equal to one of `wanted` sits (the first, by the order given). */
	function pathOf(root: unknown, wanted: string[]): (string | number)[] | null {
		const clean = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
		for (const w of wanted) {
			const walk = (o: unknown, path: (string | number)[]): (string | number)[] | null => {
				if (typeof o === 'string') return clean(o) === w ? path : null;
				if (Array.isArray(o)) { for (let k = 0; k < o.length; k++) { const hit = walk(o[k], [...path, k]); if (hit) return hit; } return null; }
				if (o && typeof o === 'object') { for (const [k, v] of Object.entries(o)) { const hit = walk(v, [...path, k]); if (hit) return hit; } }
				return null;
			};
			const hit = walk(root, []);
			if (hit) return hit;
		}
		return null;
	}
	/** The block of a page whose heading is the label ("Übung 1 · du or Sie?" also by either half). */
	function blockNamed(pageEl: HTMLElement, label: string): HTMLElement | null {
		// "Übung 5 · …": the exercise with that number on the page, whatever its title reads in this edition.
		const number = /^(?:Übung|Exercise|Ejercicio|Exercício) (\d+)/.exec(label)?.[1];
		if (number) {
			const ex = [...pageEl.querySelectorAll<HTMLElement>('section.ex')].find((s) => s.querySelector('header .n')?.textContent?.trim() === number);
			if (ex) return ex;
		}
		const clean = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
		const wanted = [label, ...label.split(' · ').reverse()].map(clean).filter(Boolean);
		const heads = [...pageEl.querySelectorAll<HTMLElement>('h2, h3, h4, h5, caption, figcaption, .head, .title, .label, strong, b')];
		// The heading's own box is a line; its parent is the block it heads.
		const blockOf = (h: HTMLElement) => (h.parentElement && h.parentElement !== pageEl ? h.parentElement : h);
		for (const w of wanted) {
			const hit = heads.find((h) => clean(h.textContent ?? '') === w) ?? heads.find((h) => clean(h.textContent ?? '').startsWith(w));
			if (hit) return blockOf(hit);
		}
		// A heading that only ends with it ("Ein Klingelschild in Berlin: Wer wohnt hier?"), then any
		// single line of the page that is exactly it (a table row's question, a caption).
		for (const w of wanted.filter((x) => x.length >= 6)) {
			const hit = heads.find((h) => clean(h.textContent ?? '').includes(w));
			if (hit) return blockOf(hit);
		}
		const lines = [...pageEl.querySelectorAll<HTMLElement>('td, th, p, li, dt, span')].filter((e) => !e.childElementCount || e.children.length <= 2);
		for (const w of wanted.filter((x) => x.length >= 6)) {
			const hit = lines.find((e) => clean(e.textContent ?? '') === w);
			if (hit) return hit.closest<HTMLElement>('table, ul, ol, dl') ?? blockOf(hit);
		}
		return null;
	}
	// The dev server lets a coverage script use the same matcher (never in a build).
	if (dev && browser) {
		const w = window as unknown as Record<string, unknown>;
		w.__blockNamed = blockNamed;
		/** One exercise link, as the reader would resolve it in the language shown now. */
		w.__bookLink = (at: string, n: number) => {
			const pageEl = bookPages().find((p) => p.dataset.at === at);
			const [chapterId, part] = at.split('/');
			const label = book.chapters.find((c) => c.id === chapterId)?.appQuizzes?.[part]?.[n]?.for ?? '';
			const el = pageEl ? targetOf(pageEl, chapterId, part, n) : null;
			return { page: !!pageEl, label, found: !!el, el };
		};
	}
	$effect(() => {
		void scale; void spread; void viewerWidth;
		if (!landing || !ready) return;
		const frame = requestAnimationFrame(land);
		return () => cancelAnimationFrame(frame);
	});

	// The page view: one page or facing pages (the cover alone, as the book
	// opens), and a zoom. Fit width: the page, or both pages of a spread,
	// across the screen. Fit page: one whole page, or the whole spread, on
	// the screen top to bottom. The + and − steps go anywhere in between.
	const VIEW_KEY = 'book2.view';
	const FIT_KEY = 'book2.fit';
	const PX_PER_MM = 96 / 25.4;
	const STEPS = [0.25, 0.33, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
	let spread = $state(false);
	let fit = $state<'width' | 'page' | null>(null);
	let manual = $state(1);
	let viewerWidth = $state(0);
	let innerHeight = $state(0);
	let barHeight = $state(0);
	let bar = $state<HTMLElement>();
	const clampScale = (s: number) => Math.min(STEPS[STEPS.length - 1], Math.max(0.2, s));
	/** 16 px of screen kept on each side of the book. */
	const widthScale = $derived(viewerWidth ? clampScale((viewerWidth - 32) / ((spread ? 420 : 210) * PX_PER_MM)) : 1);
	/** The whole sheet under the bar, 12 px clear above and below; never wider than the width fit. */
	const pageScale = $derived(innerHeight ? Math.min(widthScale, clampScale((innerHeight - barHeight - 24) / (297 * PX_PER_MM))) : widthScale);
	const scale = $derived(fit === 'width' ? widthScale : fit === 'page' ? pageScale : manual);
	/** No print run (navigator.webdriver) sets a fit: it stays at 100%. */
	const fitScale = $derived(Math.min(widthScale, pageScale));

	/** Scrolls the page at once: app.css scrolls smoothly, which would lag every jump and drag step. */
	function jumpBy(dy: number) {
		const html = document.documentElement;
		const was = html.style.scrollBehavior;
		html.style.scrollBehavior = 'auto';
		window.scrollBy(0, dy);
		html.style.scrollBehavior = was;
	}

	/**
	 * Keeps what the reader is looking at while the view changes under it:
	 * the spot of the page at the centre of the screen (so far down, so far
	 * across that page) is at the centre again afterwards. Fit page instead
	 * brings that whole page (or spread) onto the screen, its top under the bar.
	 * Then the change is shown as a zoom from the old view to the new one around
	 * that spot: one transform on the viewer (FLIP), so no page is laid out
	 * again while it plays.
	 */
	async function keepPlace(change: () => void, relayout = false) {
		if (!viewer) return change();
		const barBottom = bar?.getBoundingClientRect().bottom ?? 0;
		const cy = (barBottom + window.innerHeight) / 2;
		// The centre of the book's own box: the window's scrollbar is not part of it.
		const vr = viewer.getBoundingClientRect();
		const cx = vr.left + viewer.clientWidth / 2;
		const before = scale;
		const pages = [...document.querySelectorAll<HTMLElement>('.book2 > .page')];
		// The page under the centre, across and down: in a spread the right-hand
		// page is a different page from the left. In a gap, the nearest page.
		const dist = (p: HTMLElement) => {
			const b = p.getBoundingClientRect();
			return Math.hypot(Math.max(b.left - cx, 0, cx - b.right), Math.max(b.top - cy, 0, cy - b.bottom));
		};
		let at: HTMLElement | undefined;
		let best = Infinity;
		for (const p of pages) {
			const b = p.getBoundingClientRect();
			if (b.bottom < cy - window.innerHeight || b.top > cy + window.innerHeight) continue;
			const d = dist(p);
			if (d < best) { best = d; at = p; }
			if (d === 0) break;
		}
		const r = at?.getBoundingClientRect();
		const down = r ? Math.min(1, Math.max(0, (cy - r.top) / r.height)) : 0;
		const across = r ? Math.min(1, Math.max(0, (cx - r.left) / r.width)) : 0.5;
		viewer.getAnimations().forEach((a) => a.finish());
		change();
		await tick();
		if (!at) return;
		let n = at.getBoundingClientRect();
		if (fit === 'page') jumpBy(n.top - (bar?.getBoundingClientRect().bottom ?? 0) - 12);
		else {
			jumpBy(n.top + down * n.height - cy);
			viewer.scrollLeft += n.left + across * n.width - cx;
		}
		// Where the reader's spot is now; play from where it was, at the old size.
		n = at.getBoundingClientRect();
		const px = n.left + across * n.width;
		const py = n.top + down * n.height;
		const k = scale / before;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || (Math.abs(k - 1) < 0.01 && Math.hypot(cx - px, cy - py) < 2)) return;
		// One page ⇄ two: the pages change rows, so no zoom can carry the eye
		// from one layout to the other. A short fade instead of a slide.
		if (relayout) {
			viewer.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
			return;
		}
		const v = viewer.getBoundingClientRect();
		// The reader's spot moved from (cx, cy) to (px, py) and the book grew by
		// k: zooming about the spot would carry it along, a slide. Any zoom plus
		// a shift is a pure zoom about one still point, f = spot + shift / (1 − 1/k):
		// the eye sees the pages grow or shrink in place, nothing travels.
		// Only when there is hardly any zoom (a pure shift) does the shift play as one.
		const s = 1 / k;
		const pure = Math.abs(1 - s) > 0.04;
		const fx = pure ? px + (cx - px) / (1 - s) : px;
		const fy = pure ? py + (cy - py) / (1 - s) : py;
		const origin = `${fx - v.left}px ${fy - v.top}px`;
		const from = pure ? `scale(${s})` : `translate(${cx - px}px, ${cy - py}px) scale(${s})`;
		viewer.animate(
			[
				{ transformOrigin: origin, transform: from },
				{ transformOrigin: origin, transform: 'none' }
			],
			// Ease in and out: the zoom is seen travelling, not a jump with a wobble at its end.
			{ duration: 340, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
		);
	}
	function setSpread(on: boolean) {
		if (on === spread) return;
		keepPlace(() => (spread = on), true);
		try { localStorage.setItem(VIEW_KEY, on ? 'spread' : 'single'); } catch { /* private mode */ }
	}
	function zoom(dir: 1 | -1) {
		const now = scale;
		const next = dir > 0 ? STEPS.find((s) => s > now + 0.005) : [...STEPS].reverse().find((s) => s < now - 0.005);
		if (next) keepPlace(() => { manual = next; fit = null; });
	}
	function fitTo(to: 'width' | 'page') {
		keepPlace(() => (fit = to));
		try { localStorage.setItem(FIT_KEY, to); } catch { /* private mode */ }
	}

	// The page box: which page the reader is on (the page at a third of the
	// screen under the bar; in two-page view the left one of the pair), and a
	// field to type another page into, with a step back and forward.
	let pageNow = $state(1);
	let pageCount = $state(0);
	let pageDraft = $state('1');
	let pageEditing = $state(false);
	const bookPages = () => (viewer ? [...viewer.querySelectorAll<HTMLElement>('.book2 > .page')] : []);
	function readPage() {
		const pages = bookPages();
		pageCount = pages.length;
		if (!pages.length) return;
		const top = bar?.getBoundingClientRect().bottom ?? 0;
		const y = top + (window.innerHeight - top) / 3;
		let best = Infinity;
		let left = Infinity;
		let at = 0;
		for (let i = 0; i < pages.length; i++) {
			const r = pages[i].getBoundingClientRect();
			if (r.top - y > best + 1) break; // the pages run top to bottom: the rest are further away
			const d = Math.max(r.top - y, 0, y - r.bottom);
			if (d < best - 0.5 || (Math.abs(d - best) <= 0.5 && r.left < left)) { best = d; left = r.left; at = i; }
		}
		pageNow = at + 1;
		if (!pageEditing) pageDraft = String(pageNow);
	}
	let pageFrame = 0;
	function queuePage() {
		if (cover || pageFrame) return;
		pageFrame = requestAnimationFrame(() => { pageFrame = 0; readPage(); });
	}
	// A new zoom or view moves the pages: read again once laid out, and after the zoom has played.
	$effect(() => {
		void scale; void spread; void ready; void book;
		queuePage();
		const late = setTimeout(queuePage, 400);
		return () => clearTimeout(late);
	});
	/** Brings page n to the top of the screen, under the bar. */
	function goToPage(n: number) {
		const pages = bookPages();
		if (!pages.length || !Number.isFinite(n) || !viewer) return;
		const to = Math.min(pages.length, Math.max(1, Math.round(n)));
		const el = pages[to - 1];
		viewer.getAnimations().forEach((a) => a.finish());
		jumpBy(el.getBoundingClientRect().top - (bar?.getBoundingClientRect().bottom ?? 0) - 12);
		// Zoomed in past the screen's width: the page's left edge into view.
		const r = el.getBoundingClientRect();
		const v = viewer.getBoundingClientRect();
		if (r.left < v.left || r.right > v.left + viewer.clientWidth) viewer.scrollLeft += r.left - v.left - 16;
		pageNow = to;
		pageDraft = String(to);
		if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) viewer.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
	}
	/** One page on, or back; in two-page view one pair (the cover stands alone). */
	function stepPage(dir: 1 | -1) {
		const n = pageNow;
		if (!spread) return goToPage(n + dir);
		const even = n - (n % 2);
		goToPage(dir > 0 ? (n < 2 ? 2 : even + 2) : n <= 3 ? 1 : even - 2);
	}
	function submitPage() {
		const n = parseInt(pageDraft, 10);
		if (Number.isFinite(n)) goToPage(n);
		else pageDraft = String(pageNow);
	}

	// ---- printing a part of the book ---------------------------------------------
	// Print asks first: the chapter in view, chosen chapters, or the whole book.
	// The page is the book laid out on A4, so a part of it is printed by leaving
	// the other pages out of the print (.print-skip): the same pages, with their
	// own numbers and page codes, and the answers at the back still match.
	type PrintWhat = 'this' | 'pick' | 'all';
	let printOpen = $state(false);
	let printWhat = $state<PrintWhat>('all');
	/** The chapter "This chapter" means: the one in view when the panel opened, or the one asked for. */
	let printHere = $state<string | null>(null);
	let printPicked = $state<Record<string, boolean>>({});
	let printAnswers = $state(true);
	/** Both sides of the paper: a title page first, so every left-hand page prints on the back of a sheet and faces its right-hand page. */
	let printDuplex = $state(false);
	/** The chapters the title page of a two-sided print names, while it prints. */
	let printTitle = $state<{ n: number; title: string; from: number; to: number }[] | null>(null);
	/** The German-first books (B1 up) speak German on paper, the title page too. */
	const de = $derived(hidesEnglish(data.book.level, data.book.courseId));
	let printBtn = $state<HTMLElement>();
	let printPanel = $state<HTMLElement>();
	const perChapter = $derived(pagesPerChapter(data.book));
	/** A chapter's pages among the book's (from 0): its opener stands just before its words page, and every chapter is as long. */
	function chapterSpan(id: string): [number, number] | null {
		const words = bookPages().findIndex((p) => p.dataset.at === `${id}/woerter`);
		return words < 1 ? null : [words - 1, words - 2 + perChapter];
	}
	/** The chapter a page of the book belongs to, if any (the cover, the contents and the answers belong to none). */
	function chapterAt(index: number): string | null {
		for (const c of data.book.chapters) {
			const span = chapterSpan(c.id);
			if (span && index >= span[0] && index <= span[1]) return c.id;
		}
		return null;
	}
	/** Invisible marks (LRI … PDI) that keep a page range left to right inside Arabic text. */
	const LTR_OPEN = String.fromCharCode(0x2066);
	const LTR_CLOSE = String.fromCharCode(0x2069);
	const printHereChapter = $derived(book.chapters.find((c) => c.id === printHere) ?? null);
	let printHereSpan = $state<[number, number] | null>(null);
	/** The chapters to print, as their places in the book. */
	const printChapters = $derived(
		printWhat === 'all' ? [] : book.chapters.map((c, i) => ({ id: c.id, i })).filter((c) => (printWhat === 'this' ? c.id === printHere : printPicked[c.id]))
	);
	/** The answers print two chapters to a page. */
	const printKeyPages = $derived([...new Set(printChapters.map((c) => Math.floor(c.i / 2)))]);
	const printCount = $derived(
		printWhat === 'all' ? pageCount : printChapters.length ? printChapters.length * perChapter + (printAnswers ? printKeyPages.length : 0) + (printDuplex ? 1 : 0) : 0
	);
	const printSheets = $derived(printWhat !== 'all' && printDuplex ? Math.ceil(printCount / 2) : printCount);

	function openPrint(chapterId?: string) {
		clearPrint();
		readPage();
		printHere = chapterId ?? chapterAt(pageNow - 1);
		printHereSpan = printHere ? chapterSpan(printHere) : null;
		printWhat = printHere ? 'this' : 'pick';
		if (printHere && !Object.values(printPicked).some(Boolean)) printPicked = { [printHere]: true };
		printOpen = true;
		void tick().then(() => {
			// The whole panel on the screen: the bar goes up to the top (where it sticks) as far as that takes.
			const r = printPanel?.getBoundingClientRect();
			const top = bar?.getBoundingClientRect().top ?? 0;
			if (r && r.bottom > window.innerHeight - 8 && top > 0) jumpBy(Math.min(top, r.bottom - window.innerHeight + 8));
			printPanel?.querySelector<HTMLElement>('input:checked')?.focus({ preventScroll: true });
		});
	}
	function closePrint() {
		if (!printOpen) return;
		printOpen = false;
		printBtn?.focus();
	}
	/** After a print, the book is whole again (a later Ctrl+P prints all of it). */
	function clearPrint() {
		if (!viewer) return;
		viewer.querySelectorAll('.print-skip, .print-last').forEach((p) => p.classList.remove('print-skip', 'print-last'));
		printTitle = null;
	}
	async function printNow() {
		if (!printCount || !viewer) return;
		clearPrint();
		if (printWhat !== 'all') {
			const pages = bookPages();
			const keys = [...viewer.querySelectorAll<HTMLElement>('.book2 > .page.key')];
			const keep = new Set<HTMLElement>();
			for (const c of printChapters) {
				const span = chapterSpan(c.id);
				if (span) for (let k = span[0]; k <= span[1]; k++) keep.add(pages[k]);
			}
			if (printAnswers) for (const k of printKeyPages) if (keys[k]) keep.add(keys[k]);
			const kept = pages.filter((p) => keep.has(p));
			if (!kept.length) return;
			for (const p of pages) p.classList.toggle('print-skip', !keep.has(p));
			kept[kept.length - 1].classList.add('print-last');
			if (printDuplex) {
				printTitle = printChapters.flatMap((c) => {
					const span = chapterSpan(c.id);
					const ch = book.chapters[c.i];
					return span ? [{ n: ch.n, title: ch.title, from: span[0] + 1, to: span[1] + 1 }] : [];
				});
			}
		}
		track('book_print', { book: englishBook ? `English ${data.book.level}` : data.book.level, what: printWhat, pages: printCount });
		printOpen = false;
		await tick();
		window.print();
	}

	// The hand: zoomed past Fit, a mouse drag moves the book, sideways inside
	// the viewer and up and down the page. Touch already pans with a finger.
	// A drag that moved is not a click, so it never opens a page code.
	let viewer = $state<HTMLElement>();
	let dragging = $state(false);
	const pannable = $derived(!cover && scale > fitScale + 0.005);
	let drag: { x: number; y: number; left: number; top: number; id: number } | null = null;
	function panStart(e: PointerEvent) {
		if (!pannable || e.pointerType !== 'mouse' || e.button !== 0 || !viewer) return;
		if ((e.target as HTMLElement).closest('input, textarea, select, button, label')) return;
		drag = { x: e.clientX, y: e.clientY, left: viewer.scrollLeft, top: window.scrollY, id: e.pointerId };
		e.preventDefault(); // no text selection, no picture drag
	}
	function panMove(e: PointerEvent) {
		if (!drag || !viewer || e.pointerId !== drag.id) return;
		const dx = e.clientX - drag.x;
		const dy = e.clientY - drag.y;
		if (!dragging) {
			if (Math.hypot(dx, dy) < 4) return;
			dragging = true;
			viewer.setPointerCapture(e.pointerId);
		}
		viewer.scrollLeft = drag.left - dx;
		jumpBy(drag.top - dy - window.scrollY);
	}
	function panEnd(e: PointerEvent) {
		if (!drag || e.pointerId !== drag.id) return;
		drag = null;
		if (!dragging) return;
		dragging = false;
		// The click that ends a drag lands on whatever is under the mouse: swallow it.
		// It fires right after pointerup; if none comes (released off the page), drop the trap.
		const swallow = (c: MouseEvent) => { c.preventDefault(); c.stopPropagation(); };
		window.addEventListener('click', swallow, { capture: true, once: true });
		setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
	}
</script>

<Seo title="{data.book.title} · {data.book.subtitle} — book preview" description="A preview of the printed book, chapter by chapter." path="/course/{data.book.courseId}/book2/{data.book.level}" noindex />

<svelte:window bind:innerHeight onscroll={queuePage} onresize={queuePage} onafterprint={clearPrint} onkeydown={(e) => e.key === 'Escape' && closePrint()} />

<svelte:head>
	{@html cover ? `<style>@page { size: ${420 + spine + 6.35}mm 303.35mm; margin: 0; }</style>` : '<style>@page { size: A4; margin: 0; }</style>'}
	<!-- The fit scales follow the book's width. A scrollbar that comes and goes
	     with the zoom would change that width, and the scale, and the height,
	     and the scrollbar again: its gutter stays reserved on this page. -->
	<style>html { scrollbar-gutter: stable; }</style>
	<!-- A link to one page (?at=): the prerendered book would first show its
	     cover at print size, until the app has started and found the page. The
	     book stays veiled until then (at most 8 s, should the app not start). -->
	{@html `<script>if(/[?&]at=/.test(location.search)&&!navigator.webdriver){var h=document.documentElement;h.classList.add('book-opening');setTimeout(function(){h.classList.remove('book-opening')},8000)}</script>`}
</svelte:head>

{#if !cover}
	<div class="chrome"><SiteNav {courseHref} compact level={data.book.level} /></div>
{/if}

<main data-ready={ready}>
	{#if !cover}
		<div class="title-row">
			<a class="back-link" href={back.href}><Icon name="arrowLeft" size="1em" /> {back.label}</a>
			<span class="book-title"><strong lang={W.lang}>{book.title}</strong> · <span lang={W.lang}>{book.subtitle}</span> · <span>{t('{n} chapters', { n: book.chapters.length })}</span></span>
		</div>
		<!-- The German books were redesigned in January 2027 (tool/book3, PDF only): these pages are still the edition before. -->
		{#if data.book.courseId === 'de_cert_a1' && !fromQuiz}
			<p class="older-note">{de ? 'Diese Online-Seiten zeigen noch die vorige Auflage. Das PDF ist die neue: neues Design, neue Übungen.' : t('These online pages still show the edition before. The PDF is the new one: new design, new exercises.')} <a href={pdfHref} download>{t('Download the PDF')}</a></p>
		{/if}
		<div class="dl-bar" class:from-quiz={fromQuiz} bind:this={bar} bind:offsetHeight={barHeight}>
			{#if fromQuiz}
				<!-- The title row above scrolls away with the landing: the way back stays in the bar. -->
				<a class="btn to-quiz" href={back.href} title={back.label} aria-label={back.label}><Icon name="arrowLeft" size="1em" /> <span class="lbl">{back.label}</span></a>
			{/if}
			<div class="seg view" role="group" aria-label={t('Page view')}>
				<button type="button" aria-pressed={!spread} title={t('One page')} onclick={() => setSpread(false)}>
					<svg viewBox="0 0 20 16" aria-hidden="true"><rect x="6" y="1.5" width="8.5" height="13" rx="1" /></svg>
					<span class="lbl">{t('One page')}</span>
				</button>
				<button type="button" aria-pressed={spread} title={t('Two pages')} onclick={() => setSpread(true)}>
					<svg viewBox="0 0 20 16" aria-hidden="true"><rect x="1.5" y="1.5" width="8.25" height="13" rx="1" /><rect x="10.25" y="1.5" width="8.25" height="13" rx="1" /></svg>
					<span class="lbl">{t('Two pages')}</span>
				</button>
			</div>
			<div class="seg zoom" role="group" aria-label="Zoom">
				<button type="button" aria-label={t('Zoom out')} title={t('Zoom out')} disabled={scale <= STEPS[0] + 0.005} onclick={() => zoom(-1)}>−</button>
				<output class="pct" aria-live="polite">{Math.round(scale * 100)}%</output>
				<button type="button" aria-label={t('Zoom in')} title={t('Zoom in')} disabled={scale >= STEPS[STEPS.length - 1] - 0.005} onclick={() => zoom(1)}>+</button>
				<button type="button" class="fit" aria-pressed={fit === 'width'} title={t('Fit width')} onclick={() => fitTo('width')}>
					<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M1.5 8h17M4.5 5l-3 3 3 3M15.5 5l3 3-3 3" /></svg>
					<span class="lbl">{t('Fit width')}</span>
				</button>
				<button type="button" class="fit" aria-pressed={fit === 'page'} title={t('Fit page')} onclick={() => fitTo('page')}>
					<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M10 1v14M7 4l3-3 3 3M7 12l3 3 3-3" /></svg>
					<span class="lbl">{t('Fit page')}</span>
				</button>
			</div>
			{#if pageCount}
				<form class="seg pager" aria-label={t('Page')} onsubmit={(e) => { e.preventDefault(); submitPage(); }}>
					<button type="button" aria-label={t('Previous page')} title={t('Previous page')} disabled={pageNow <= 1} onclick={() => stepPage(-1)}>
						<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M12.5 3l-5 5 5 5" /></svg>
					</button>
					<label class="pg-box">
						<span class="sr-only">{t('Page')}</span>
						<input
							type="text"
							inputmode="numeric"
							enterkeyhint="go"
							autocomplete="off"
							size="3"
							bind:value={pageDraft}
							onfocus={(e) => { pageEditing = true; e.currentTarget.select(); }}
							onblur={() => { pageEditing = false; pageDraft = String(pageNow); }}
							onkeydown={(e) => { if (e.key === 'Escape') { pageDraft = String(pageNow); e.currentTarget.blur(); } }}
						/>
						<span class="of">/ {pageCount}</span>
					</label>
					<button type="button" aria-label={t('Next page')} title={t('Next page')} disabled={pageNow >= pageCount} onclick={() => stepPage(1)}>
						<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M7.5 3l5 5-5 5" /></svg>
					</button>
				</form>
			{/if}
			<span class="grow"></span>
			<!-- A book is the thing a reader knows someone else needs. -->
			<button
				type="button"
				class="btn share"
				title={t('Share')}
				onclick={() =>
					openShare({
						where: 'reader',
						text: tr('I thought of you: a free German book with audio, level {level}. No sign-up, nothing to pay.', { level: data.book.level }),
						props: { book: data.book.level }
					})}
			>
				<Icon name="share" size="1em" /> <span class="lbl">{t('Share')}</span>
			</button>
			<!-- The page is the book, laid out on A4 for print: the browser prints it as
			     it is. Print asks first what to print: one chapter is a dozen pages, the book well over a hundred. -->
			<button type="button" class="btn print" class:open={printOpen} title={t('Print')} aria-haspopup="dialog" aria-expanded={printOpen} bind:this={printBtn} onclick={() => (printOpen ? closePrint() : openPrint())}>
				<Icon name="printer" size="1em" /> <span class="lbl">{t('Print')}</span>
			</button>
			{#if printOpen}
				<button type="button" class="print-veil" tabindex="-1" aria-hidden="true" onclick={closePrint}></button>
				<div class="print-panel" role="dialog" aria-labelledby="print-title" bind:this={printPanel} style:--bar="{barHeight}px">
					<h2 id="print-title">{t('What do you want to print?')}</h2>
					{#if printHereChapter && printHereSpan}
						<label class="opt" class:on={printWhat === 'this'}>
							<input type="radio" name="print-what" value="this" bind:group={printWhat} />
							<span class="what">
								<b>{t('This chapter')} <span class="nb">({t('Chapter {n}', { n: printHereChapter.n })})</span></b>
								<!-- Two lines, and the range kept left to right: in Arabic "16–27" would otherwise read 27–16. -->
								<small><span class="ln" lang={W.lang}>{printHereChapter.title}</span><span class="ln">{t('pages {from}–{to}', { from: LTR_OPEN + (printHereSpan[0] + 1), to: printHereSpan[1] + 1 + LTR_CLOSE })}</span></small>
							</span>
							<span class="count tnum">{t('{n} pages', { n: perChapter })}</span>
						</label>
					{/if}
					<div class="opt-box" class:on={printWhat === 'pick'}>
						<label class="opt">
							<input type="radio" name="print-what" value="pick" bind:group={printWhat} />
							<span class="what">
								<b>{t('Choose chapters')}</b>
								<small>{t('One chapter, or several')}</small>
							</span>
						</label>
						{#if printWhat === 'pick'}
							<div class="chapters">
								{#each book.chapters as c (c.id)}
									<label>
										<input type="checkbox" bind:checked={printPicked[c.id]} />
										<span lang={W.lang}><b class="tnum">{c.n}</b> {c.title}</span>
									</label>
								{/each}
							</div>
						{/if}
					</div>
					<label class="opt" class:on={printWhat === 'all'}>
						<input type="radio" name="print-what" value="all" bind:group={printWhat} />
						<span class="what">
							<b>{t('The whole book')}</b>
							<small>{t('From the cover to the answers')}</small>
						</span>
						<span class="count tnum">{t('{n} pages', { n: pageCount })}</span>
					</label>
					{#if printWhat !== 'all'}
						<div class="extras">
							<label>
								<input type="checkbox" bind:checked={printAnswers} />
								<span>{t('Add the answers')} {#if printKeyPages.length}<small class="tnum" dir="ltr">+{printKeyPages.length}</small>{/if}</span>
							</label>
						</div>
						<!-- Paper: one side, or both like the book. Both puts a title page first, so the left-hand pages print on the backs and face their right-hand pages. -->
						<div class="sides" role="radiogroup" aria-label={t('Paper')}>
							{#each [false, true] as both (both)}
								<label class="side" class:on={printDuplex === both}>
									<input type="radio" name="print-sides" value={both} bind:group={printDuplex} />
									<svg viewBox="0 0 40 28" aria-hidden="true">
										{#if both}
											<rect x="4" y="3" width="16" height="22" rx="1" /><rect x="20" y="3" width="16" height="22" rx="1" />
											<path d="M7 9h10M7 13h10M7 17h7M23 9h10M23 13h10M23 17h7" />
										{:else}
											<rect x="12" y="3" width="16" height="22" rx="1" />
											<path d="M15 9h10M15 13h10M15 17h7" />
										{/if}
									</svg>
									<span class="what">
										<b>{both ? t('Both sides of the paper') : t('One side of the paper')}</b>
										<small>{both ? t('Like the book: a title page first, so facing pages face each other') : t('Every page on a sheet of its own')}</small>
									</span>
								</label>
							{/each}
						</div>
					{/if}
					<button type="button" class="go" disabled={!printCount} onclick={printNow}>
						<Icon name="printer" size="1.1em" />
						{printCount ? t('Print {n} pages', { n: printCount }) : t('Choose a chapter first')}
					</button>
					<p class="hint">
						{#if printCount}{t('{n} sheets of A4.', { n: printSheets })}{/if}
						{#if printWhat !== 'all' && printDuplex}<b class="flip">{t('In the print window, turn on two-sided printing and flip on the long edge.')}</b>{/if}
						{t('The print window opens next: pick a printer, or save it as a PDF.')}
					</p>
				</div>
			{/if}
			<!-- Turkish: the Turkish edition's PDF once it is printed; until then printing the page is the way. -->
			{#if !entry || pdfOffered(entry, lang.current)}
				<a
					class="btn"
					title={t('Download the PDF')}
					href={pdfHref}
					download
					onclick={(e) => {
						trackBookDownload(englishBook ? `English ${data.book.level}` : data.book.level, 'reader');
						feedback.beforeDownload(e, { href: pdfHref, book: englishBook ? `English ${data.book.level}` : data.book.level });
					}}
				>
					{#if feedback.hasDownloaded(pdfHref)}
						<Icon name="check" size="1em" /> <span class="lbl">{t('Downloaded')}</span>
					{:else}
						<Icon name="download" size="1em" /> <span class="lbl">{t('Download the PDF')}</span>
					{/if}
				</a>
			{/if}
		</div>
	{/if}
	<!-- svelte-ignore a11y_no_static_element_interactions -- mouse-only panning; keyboard and touch scroll natively -->
	<div
		class="viewer"
		class:pannable
		class:dragging
		bind:this={viewer}
		bind:clientWidth={viewerWidth}
		onscroll={queuePage}
		onpointerdown={panStart}
		onpointermove={panMove}
		onpointerup={panEnd}
		onpointercancel={panEnd}
		ondragstart={(e) => pannable && e.preventDefault()}
	>
		<!-- The title page of a two-sided print: on the front of the first sheet, so the opener lands on its back and faces its right-hand page. Light on ink: white, thin lines, no photo. -->
		{#if printTitle}
			<section class="print-title" aria-hidden="true">
				<p class="pt-kick">{de ? 'Gedruckt von languagequiz.org' : t('Printed from languagequiz.org')}</p>
				<p class="pt-book" lang={W.lang}>{book.title} · {book.subtitle}</p>
				<div class="pt-chapters">
					{#each printTitle as c (c.n)}
						<div class="pt-ch">
							<span class="pt-n tnum">{c.n}</span>
							<span>
								<b lang={W.lang}>{c.title}</b>
								<small>{de ? `Kapitel ${c.n} · Seiten ${c.from}–${c.to}` : `${t('Chapter {n}', { n: c.n })} · ${t('pages {from}–{to}', { from: LTR_OPEN + c.from, to: c.to + LTR_CLOSE })}`}</small>
							</span>
						</div>
					{/each}
				</div>
				<div class="pt-ad">
					{#if data.siteQr}<span class="pt-qr">{@html data.siteQr}</span>{/if}
					<div>
						<p class="pt-site">languagequiz.org</p>
						<h2>{de ? 'Jede Seite hier gibt es auch in der App' : t('Every page here is also in the app')}</h2>
						<p>{de ? 'Dieselben Wörter und dieselbe Grammatik, in kurzen Quizzen, die jede Antwort sofort korrigieren.' : t('The same words and grammar, in short quizzes that correct every answer at once.')}</p>
						<ul>
							<li>{de ? 'Kostenlos, ohne Konto' : t('Free, no account needed')}</li>
							<li>{de ? 'Alle Bücher des Kurses, kostenlos zum Drucken oder Herunterladen' : t('Every book of the course, free to print or download')}</li>
							<li>{de ? 'Scann einen Seiten-Code: Die Seite öffnet sich in der App.' : t('Scan a page code to open that page in the app.')}</li>
						</ul>
						<small>{de ? 'Scann den Code mit der Handykamera.' : t('Scan the code with your phone camera.')}</small>
					</div>
				</div>
			</section>
		{/if}
		<Book2 {book} credits={data.credits} qr={data.qr} audioQr={data.audioQr} pages={data.pages} extras={data.extras} siteQr={data.siteQr} newsQr={data.newsQr} instaQr={data.instaQr} {pdf} {cover} spineMm={spine} {hd} {wide} spread={!cover && spread} scale={cover ? 1 : scale} />
	</div>
</main>

<style>
	/* Opening at a page: a quiet spinner where the book will be. */
	:global(html.book-opening) .viewer { visibility: hidden; }
	:global(html.book-opening) main::after {
		content: '';
		position: fixed;
		top: 50%;
		left: 50%;
		width: 36px;
		height: 36px;
		margin: -18px 0 0 -18px;
		border: 4px solid var(--line, #ddd);
		border-top-color: var(--accent, #c9683b);
		border-radius: 50%;
		animation: opening 0.9s linear infinite;
	}
	@keyframes opening { to { transform: rotate(1turn); } }
	@media (prefers-reduced-motion: reduce) {
		:global(html.book-opening) main::after { animation-duration: 4s; }
	}

	/* The block the exercise practises. */
	@media screen {
		.viewer :global(.here) {
			outline: 3px solid rgb(201 104 59 / 0.75);
			outline-offset: 6px;
			border-radius: 4px;
		}
	}

	/* With the way back in it the bar needs more room: the actions as icons, so it stays one row. */
	@media (max-width: 1640px) {
		.dl-bar.from-quiz .btn:not(.to-quiz) .lbl { display: none; }
	}
	.dl-bar .to-quiz { border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink); }

	/* The bar below stays pinned; the nav scrolls away with the page rather
	   than stacking two sticky bars. */
	.chrome :global(.mini) {
		position: static;
		transform: none;
	}

	.title-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1rem;
		align-items: center;
		padding: 0.3rem 1rem;
	}
	.book-title { font-size: 0.92rem; }

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 44px;
		color: var(--accent-ink);
		font-weight: 700;
		text-decoration: none;
	}

	/* One row on a phone too: the view, the zoom, then print and download as icons. */
	.dl-bar {
		position: sticky;
		top: 0;
		z-index: 2;
		display: flex;
		gap: 0.5rem;
		align-items: center;
		padding: 0.45rem 1rem;
		background: var(--surface, #fff);
		border-bottom: 1px solid var(--line, #ddd);
	}
	.grow { flex: 1; }
	/* Nothing in the bar ever squeezes (text broke over two lines, cut off): too
	   little room and the bar takes a second row instead. */
	.dl-bar { flex-wrap: wrap; row-gap: 0.35rem; }
	.dl-bar > * { flex-shrink: 0; }
	.dl-bar .grow { flex-shrink: 1; }
	.seg button { white-space: nowrap; }
	/* A medium screen: the view and fit buttons as icons (their names stay in the tooltip). */
	@media (max-width: 1240px) {
		.seg .lbl { display: none; }
	}
	.dl-bar .btn { min-height: 40px; padding-block: 0.35rem; padding-inline: 0.8rem; gap: 0.4rem; white-space: nowrap; }

	.seg {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--line-strong, #bbb);
		border-radius: 999px;
		overflow: hidden;
		background: var(--surface, #fff);
	}
	.seg button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		min-width: 40px;
		min-height: 40px;
		padding: 0 0.7rem;
		border: 0;
		background: none;
		color: var(--ink);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}
	.seg button + button { border-inline-start: 1px solid var(--line, #ddd); }
	.seg button[aria-pressed='true'] { background: var(--accent-ink); color: #fff; }
	.seg button:disabled { opacity: 0.4; cursor: default; }
	.seg svg { width: 1.25em; height: 1em; fill: none; stroke: currentColor; stroke-width: 1.5; }
	.zoom button:not(.fit) { padding: 0; font-size: 1.2rem; }
	.zoom .fit + .fit { border-inline-start: 1px solid var(--line, #ddd); }
	.pager button { padding: 0; }
	/* The paper runs left to right in every language (the Arabic books too): back on the left, on to the right. */
	.pager { direction: ltr; }
	.pg-box { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0 0.5rem; border-inline: 1px solid var(--line, #ddd); min-height: 40px; font-size: 0.85rem; font-weight: 700; font-variant-numeric: tabular-nums; }
	.pg-box input {
		width: 3.2em;
		padding: 0.2rem 0.3rem;
		border: 1px solid var(--line-strong, #bbb);
		border-radius: 6px;
		background: var(--surface, #fff);
		color: var(--ink);
		font: inherit;
		text-align: center;
	}
	.pg-box .of { color: var(--muted, #666); white-space: nowrap; }
	.pct { min-width: 3.2em; text-align: center; font-size: 0.85rem; font-weight: 700; font-variant-numeric: tabular-nums; }

	/* The book scrolls sideways on its own when zoomed past the screen. */
	/* overflow-anchor: the browser's own scroll anchoring would move the page
	   while keepPlace puts the reader's spot back; one hand on the scroll. */
	.viewer { overflow-x: auto; overflow-anchor: none; }
	/* The zoom animation scales the viewer past the screen for a moment: no scrollbar for it. */
	main { overflow-x: clip; }
	/* Zoomed past Fit: the hand, and a drag moves the book (not selects its text). */
	.viewer.pannable { cursor: grab; user-select: none; -webkit-user-select: none; }
	.viewer.dragging,
	.viewer.dragging :global(*) { cursor: grabbing; }

	@media (max-width: 760px) {
		.dl-bar .lbl { display: none; }
		.dl-bar { padding-inline: 0.5rem; gap: 0.35rem; }
		.dl-bar .btn { padding-inline: 0.6rem; }
		.seg button { padding: 0 0.55rem; }
		.pager button { padding: 0; }
		.pg-box { padding: 0 0.35rem; }
	}

	/* A phone: the bar is one row of icons (view, zoom, print, download), and
	   the page box floats at the foot of the screen, under the thumb. */
	@media (max-width: 560px) {
		.dl-bar { gap: 0.3rem; padding-block: 0.35rem; }
		.seg button { min-width: 36px; min-height: 36px; padding: 0; }
		.pct { min-width: 2.7em; font-size: 0.8rem; }
		.dl-bar .btn { min-width: 36px; min-height: 36px; padding: 0; justify-content: center; }
		/* Two pages side by side are no use on a phone: the way back takes their room. */
		.dl-bar.from-quiz .view { display: none; }
		.pager {
			position: fixed;
			left: 50%;
			bottom: calc(12px + env(safe-area-inset-bottom, 0px));
			transform: translateX(-50%);
			z-index: 5;
			box-shadow: 0 4px 18px rgb(0 0 0 / 0.18);
		}
		.pager button { min-width: 44px; min-height: 44px; }
		.pg-box { min-height: 44px; font-size: 0.95rem; }
		/* 16 px: a smaller field makes iPhone zoom the whole page on focus. */
		.pg-box input { font-size: 16px; width: 2.8em; }
		/* The last page scrolls clear of the floating box. */
		main { padding-bottom: 76px; }
		.title-row { padding-block: 0; font-size: 0.9rem; }
		.back-link { min-height: 36px; }
	}
	/* A small phone: one row still, so Print goes (nobody prints from one; the PDF stays). */
	@media (max-width: 420px) {
		.dl-bar .btn.print { display: none; }
	}

	.btn.share {
		border: 1px solid var(--share-strong);
		background: var(--share);
		color: var(--share-ink);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.btn.print {
		border: 1px solid var(--line-strong);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	/* ---- the print panel: under the bar, at its end ---- */
	.btn.print.open { border-color: var(--navy); background: var(--navy); color: #fff; }
	.print-veil { position: fixed; inset: 0; z-index: -1; border: 0; background: rgb(20 28 44 / 0.25); cursor: default; }
	.print-panel {
		position: absolute;
		top: calc(100% + 6px);
		inset-inline-end: 0.5rem;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		width: min(24rem, 100vw - 1rem);
		max-height: calc(100dvh - var(--bar, 56px) - 1rem);
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 1.1rem 1.1rem 1rem;
		border-radius: 14px;
		background: var(--surface, #fff);
		color: var(--ink);
		box-shadow: 0 2px 4px rgb(0 0 0 / 0.08), 0 18px 48px rgb(20 28 44 / 0.28);
	}
	.print-panel h2 { margin: 0; font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif; font-size: 1.3rem; line-height: 1.2; color: var(--navy); }
	.print-panel input { flex: none; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--accent-ink); }
	.opt { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.7rem 0.75rem; cursor: pointer; }
	.opt input { margin-top: 0.15rem; }
	.print-panel > .opt,
	.opt-box { border: 2px solid var(--line, #ddd); border-radius: 10px; }
	.print-panel > .opt.on,
	.opt-box.on { border-color: var(--accent-ink); background: var(--accent-tint, #fbefe8); }
	.what { display: flex; flex-direction: column; gap: 0.1rem; min-width: 0; }
	.what b { font-size: 0.98rem; color: var(--navy); }
	.what .nb { white-space: nowrap; }
	.what .ln { display: block; }
	.what small { font-size: 0.86rem; line-height: 1.35; color: var(--muted, #5f5a52); }
	.count { flex: none; margin-inline-start: auto; font-size: 0.82rem; font-weight: 700; color: var(--muted, #5f5a52); white-space: nowrap; }
	.chapters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 0.6rem; padding: 0 0.75rem 0.6rem; }
	.chapters label,
	.extras label { display: flex; align-items: center; gap: 0.55rem; min-height: 2.5rem; font-size: 0.86rem; line-height: 1.2; cursor: pointer; }
	.chapters span { min-width: 0; hyphens: auto; overflow-wrap: break-word; }
	.chapters b { color: var(--accent-ink); }
	.extras { padding-top: 0.5rem; border-top: 1px solid var(--line, #ddd); }
	.extras label { font-size: 0.9rem; }
	.extras small { font-weight: 700; color: var(--muted, #5f5a52); }
	.go { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 3rem; border: 0; border-radius: 999px; background: var(--accent-ink); color: #fff; font: inherit; font-size: 1rem; font-weight: 700; cursor: pointer; }
	.go:disabled { background: var(--muted, #5f5a52); cursor: default; }
	.go:focus-visible,
	.print-panel input:focus-visible { outline: 2px solid var(--navy); outline-offset: 2px; }
	.hint { margin: 0; font-size: 0.82rem; line-height: 1.45; color: var(--muted, #5f5a52); text-align: center; }
	@media (max-width: 420px) {
		.chapters { grid-template-columns: minmax(0, 1fr); }
	}

	/* Paper: one side or both. */
	.sides { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }
	.side { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.35rem; padding: 0.6rem 0.5rem 0.7rem; border: 2px solid var(--line, #ddd); border-radius: 10px; text-align: center; cursor: pointer; }
	.side.on { border-color: var(--accent-ink); background: var(--accent-tint, #fbefe8); }
	.side input { position: absolute; top: 0.5rem; inset-inline-start: 0.5rem; }
	.side svg { width: 2.6rem; height: 1.8rem; fill: #fff; stroke: var(--navy); stroke-width: 1.4; stroke-linecap: round; }
	.side svg path { stroke: var(--muted, #5f5a52); stroke-width: 1.2; }
	.side .what { align-items: center; }
	.side .what b { font-size: 0.9rem; }
	.side .what small { font-size: 0.8rem; }
	.hint .flip { display: block; margin-bottom: 0.25rem; color: var(--navy); }

	/* The title page of a two-sided print: white paper, thin lines, grey type. */
	.print-title { display: none; }
	.older-note { margin: 0 auto 0.6rem; padding: 0.55rem 0.9rem; max-width: 60rem; border-inline-start: 3px solid var(--accent, #c9683b); background: #fbf3df; border-radius: 0 6px 6px 0; font-size: var(--step--1); line-height: 1.45; }
	.older-note a { font-weight: 700; white-space: nowrap; }
	@media print { .older-note { display: none; } }
	@media print {
		.print-title {
			display: flex;
			flex-direction: column;
			box-sizing: border-box;
			width: 210mm;
			height: 297mm;
			padding: 28mm 24mm 24mm;
			background: #fff;
			color: #3a3a3a;
			font-family: Inter, system-ui, sans-serif;
			break-after: page;
			overflow: hidden;
		}
		.pt-kick { margin: 0; font-size: 8pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #8a8a8a; }
		.pt-book { margin: 3mm 0 0; padding-bottom: 6mm; border-bottom: 0.3mm solid #bbb; font-family: 'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif; font-size: 15pt; color: #555; }
		.pt-chapters { display: flex; flex-direction: column; gap: 7mm; margin: 16mm 0 auto; }
		.pt-ch { display: flex; align-items: baseline; gap: 6mm; }
		.pt-n { flex: none; min-width: 16mm; font-family: 'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif; font-size: 40pt; font-weight: 300; line-height: 1; color: transparent; -webkit-text-stroke: 0.3mm #777; }
		.pt-ch b { display: block; font-family: 'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif; font-size: 22pt; font-weight: 600; line-height: 1.15; color: #333; }
		.pt-ch small { display: block; margin-top: 1.5mm; font-size: 9pt; color: #8a8a8a; }
		.pt-ad { display: flex; gap: 8mm; align-items: flex-start; padding: 8mm; border: 0.3mm solid #bbb; border-radius: 4mm; }
		.pt-qr { flex: none; display: block; width: 30mm; height: 30mm; }
		.pt-qr :global(svg) { display: block; width: 100%; height: 100%; }
		.pt-site { margin: 0; font-size: 9pt; font-weight: 800; letter-spacing: 0.04em; color: #555; }
		.pt-ad h2 { margin: 1.5mm 0 2mm; font-family: 'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif; font-size: 15pt; font-weight: 600; line-height: 1.2; color: #333; }
		.pt-ad p { margin: 0; font-size: 9.5pt; line-height: 1.4; }
		.pt-ad ul { margin: 3mm 0 3mm; padding-inline-start: 4.5mm; font-size: 9.5pt; line-height: 1.5; }
		.pt-ad small { font-size: 8pt; color: #8a8a8a; }
	}

	/* A part of the book: the pages left out. */
	@media print {
		.viewer :global(.page.print-skip) { display: none; }
		.viewer :global(.page.print-last) { break-after: auto; }
		.print-veil,
		.print-panel { display: none; }
	}

	@media print {
		.viewer { overflow: visible; }
		.chrome,
		.title-row,
		.dl-bar {
			display: none;
		}
	}
</style>
