<script lang="ts">
	import { isolateLatin } from '$lib/i18n/bidi';
	import { tk } from '$lib/i18n/t';
	import { BOOK_CTX, bookWording, readerT } from '$lib/domain/bookWording';
	import { hidesEnglish } from '$lib/domain/germanFirst';
	// Book v2: one chapter = nine A4 sheets (docs/book_v2_plan.md §3). The
	// companion's LearnBlock and ExerciseBlock draw the grammar and the
	// exercises; this file draws the pages around them: the word page, the
	// full-bleed opener, the reading, the document, the chapter end, the key.
	import ExerciseBlock from '$lib/components/companion/ExerciseBlock.svelte';
	import LearnBlock from '$lib/components/companion/LearnBlock.svelte';
	import RibbonBadge from '$lib/components/RibbonBadge.svelte';
	import { SITE_URL } from '$lib/seo';
	import { lang } from '$lib/i18n/lang.svelte';
	import { withLang } from '$lib/i18n/paths';
	import { creditLine } from '$lib/domain/credits';
	import { OPERATOR, hasAddress } from '$lib/operator';
	import { APP_VERSION } from '$lib/version';
	import { bookCover, bookEntry, levelEdition } from '$lib/content/books';
	import { rich } from '$lib/domain/companion';
	import { setContext, untrack } from 'svelte';
	import { bookInstaImage, bookInstaPost } from '$lib/domain/bookInsta';
	import { INSTAGRAM, NEWS_TERMS, NEWS_TEXT, newsIdAt, newsUrl, type NewsId, type NewsSpot } from '$lib/domain/bookNews';
	import { SITTINGS as GERMAN_SITTINGS, chapterKey, pagesPerChapter, picturedWords, practiseLayout, scoreLines, speakerLine, type Book2, type BookExtra, type Chapter, type PhotoCredit } from '$lib/domain/book2';

	interface Qr {
		svg: string;
		code: string;
		url: string;
	}
	/** A code's address as it is printed: short enough to type from paper. */
	const shortUrl = (url: string) => url.replace(/^https?:\/\//, '');

	let {
		book,
		credits,
		qr,
		audioQr = {},
		pages = {},
		extras = [],
		cover = false,
		spineMm = 7.4,
		hd = false,
		wide = false,
		siteQr = '',
		newsQr = {},
		instaQr = '',
		pdf = false,
		spread = false,
		scale = 1
	}: {
		book: Book2;
		credits: Record<string, PhotoCredit>;
		/** Only the wraparound print cover: back, spine, front on one sheet with 3.175 mm (0.125 in) bleed. */
		cover?: boolean;
		spineMm?: number;
		/** Print originals (local only, gitignored); otherwise the 1400 px web copies. */
		hd?: boolean;
		/** The openers and the cover from the 2800 px copies (download edition, see tool/gen-book2.mjs). */
		wide?: boolean;
		/** The back cover's code to the site, as inline SVG. */
		siteQr?: string;
		/** Per chapter id: the code on its newsletter card, as inline SVG. */
		newsQr?: Record<string, string>;
		/** The card's second code, to the Instagram profile. */
		instaQr?: string;
		/** Printed to a PDF (tool/gen-book2.mjs), not read on the site: the newsletter links say which. */
		pdf?: boolean;
		/** Per chapter id: the app, Listen and Speak codes, when registered. */
		qr: Record<string, { app: Qr | null; listen: Qr | null; speak: Qr | null }>;
		/** Per quiz id: the Listen code of an exercise built on another recording than its chapter's. */
		audioQr?: Record<string, Qr | null>;
		/** Per chapter id and page part: the small code that opens that part in the app (domain/bookStudy). */
		pages?: Record<string, Partial<Record<string, Qr | null>>>;
		/** "Mehr lesen und hören": the level's longer texts, two pages each, after the last chapter. */
		extras?: BookExtra[];
		/** On screen: facing pages side by side, the cover alone on the right as in the printed book. */
		spread?: boolean;
		/** On screen: the whole book's zoom (1 = A4 at its real size). Print is always 1. */
		scale?: number;
	} = $props();

	/**
	 * What belongs to the course taught, not to the engine (domain/bookWording):
	 * its labels, its reader-language texts (t shadows the interface t(): the
	 * course's own text when its table has one, else the interface translation),
	 * and the switches for article colours, the newsletter and the cover's route.
	 */
	const W = $derived(bookWording(book.courseId));
	const t = $derived(readerT(W, book.names));
	setContext(BOOK_CTX, { get w() { return W; }, get t() { return t; } });
	const sittings = $derived(W.sittings ?? GERMAN_SITTINGS);

	/**
	 * Nine content pages and a notes page, so every chapter opens on a left-hand
	 * page; twelve when the book has the extra spread (Chapter.more), which
	 * also brings the day plan and the chapter score: a guided book.
	 */
	const PAGES = $derived(pagesPerChapter(book));
	const guided = $derived(PAGES >= 12);
	/** Long chapters (fourteen pages): the reading on a spread of its own, practice on three pages. */
	const long = $derived(PAGES === 14);
	const photoBase = $derived(hd ? '/img/photo' : '/img/photo/web');
	/** The photos that fill a page or two: the openers and the front cover. */
	const bigBase = $derived(hd ? '/img/photo' : wide ? '/img/photo/wide' : '/img/photo/web');
	/** Cover, how it works, contents: the first chapter opens on page 4, a left-hand page. */
	const FRONT = 3;
	const firstPage = (i: number) => FRONT + 1 + i * PAGES;
	const side = (p: number) => (p % 2 === 0 ? 'left' : 'right');
	/** The extra texts start where the chapters end, on a left-hand page: text left, questions right. */
	const extrasPage = $derived(firstPage(book.chapters.length));
	const keyPage = $derived(extrasPage + extras.length * 2);
	const LETTERS = 'abcd';
	/** From B1 the rules are in German: the words they use, with their English, once. */
	const GRAMMAR_WORDS = $derived([
		['das Nomen', 'noun'], [t('das Verb'), 'verb'], ['das Adjektiv', 'adjective'], ['der Artikel', 'article'],
		['das Pronomen', 'pronoun'], ['die Präposition', 'preposition'], ['die Endung', 'ending'],
		['der Singular', 'singular'], ['der Plural', 'plural'], ['maskulin, feminin, neutral', t('masculine, feminine, neuter')],
		['der Nominativ (wer?)', 'nominative'], ['der Akkusativ (wen?)', 'accusative'], ['der Dativ (wem?)', 'dative'], ['der Genitiv (wessen?)', 'genitive'],
		['der Infinitiv', 'infinitive'], ['das Präsens', 'present'], ['das Perfekt', 'perfect'], ['das Präteritum', 'simple past'], ['das Partizip', 'participle'],
		['der Satz', 'sentence'], ['der Hauptsatz', 'main clause'], ['der Nebensatz', t('subordinate clause')], ['der Relativsatz', t('relative clause')],
		['das Subjekt', 'subject'], ['das Objekt', 'object'], ['der Komparativ', 'comparative'], ['der Superlativ', 'superlative'],
		['trennbar', 'separable'], ['reflexiv', 'reflexive']
	]);
	// The newsletter's card at each chapter's end (domain/bookNews): the
	// wordings take turns, and each link says book, chapter and wording.
	const newsLine = (id: NewsId, de: boolean) => (de ? NEWS_TEXT[id].de : t(NEWS_TEXT[id].en));

	/** Two chapters of answers per key page. */
	const keyPages = $derived([...Array.from({ length: Math.ceil(book.chapters.length / 2) }, (_, i) => book.chapters.slice(i * 2, i * 2 + 2)), []]);

	const article = (de: string) => (W.articles ? (/^(der|die|das) /.exec(de)?.[1] ?? '') : '');
	const bare = (de: string) => (W.articles ? de.replace(/^(der|die|das) /, '') : de);
	/** "die Äpfel" prints whole; "-n" prints as the ending; "–" as nothing. */
	// A whole plural ("die Häuser") is marked as one in a guided book: beside a word's English it read as the word itself.
	const plural = (pl?: string) => (!pl || pl === '' ? '' : pl === '–' ? (hidesEnglish(book.level, book.courseId) ? 'kein Plural' : t('no plural')) : pl.startsWith('-') || pl.startsWith('¨') || guided || W.wholePlurals ? `pl. ${pl}` : pl);
	/** The five days' names in the reader's language (the keys are in domain/book2 SITTINGS). */
	const DAY_EN: Record<number, string> = { 1: tk('words and story'), 2: tk('the first rule'), 3: tk('the second rule, real life'), 4: tk('practice'), 5: tk('writing and review') };
	/** A word too long for its tile. Two short words ("reception desk") break at the space and keep their size, in a book without articles. */
	const longWord = (de: string) => (W.articles ? bare(de).length : Math.max(...bare(de).split(/[s-]+/).map((x) => x.length))) > 12;
	/**
	 * The picture dictionary's grid for n words: three to five columns, the
	 * pictures as large as the page holds. Five columns of 24 mm pictures
	 * suited 30 words and left a third of the page empty under 20.
	 */
	function dictTiles(n: number): { cols: number; img: number } {
		const ROOM = 224; // mm between the intro and the footer
		const TEXT = 11.5; // the three lines under a picture
		let best = { cols: 5, img: 24 };
		for (const cols of [5, 4, 3]) {
			const rows = Math.ceil(n / cols);
			const width = (170 - (cols - 1) * 3) / cols - 4;
			const img = Math.floor(Math.min(width, 42, (ROOM - rows * TEXT - (rows - 1) * 3) / rows));
			if (img > best.img || (cols === 5 && img < best.img)) best = { cols, img: Math.max(16, img) };
		}
		return best;
	}

	// The covers. The front is the market panorama's right half, the crop the
	// chapter's words page shows, so its pinned words land where the book pins
	// them; only the upper ones, clear of the title panel.
	const coverChapter = $derived(book.chapters.find((c) => c.id === (book.cover?.chapter ?? W.coverChapter)) ?? (W.coverChapter ? book.chapters[2] : null) ?? book.chapters[0]);
	// The book's own first page carries the newsletter band, so its title panel
	// starts higher than the printed wrap's: there the level badge would sit on
	// a word pinned low on the right, which is left off.
	const coverPins = $derived((coverChapter.opener.labels ?? []).filter((l) => l.y <= 52 && (cover || !(l.y > 43 && l.x > 60))).slice(0, 6));
	/** The cities the chapters visit, in a fixed order, for the front's route line (the course's list, W.cities). */
	// Another course's line stays on one line: six cities at most, and no more letters than fit (about 46).
	const coverCities = $derived(
		W.cities
			.filter((city) => book.chapters.some((c) => c.world.includes(city)))
			.slice(0, W.course === 'de_cert_a1' ? undefined : 6)
			.filter((city, i, all) => W.course === 'de_cert_a1' || all.slice(0, i + 1).join('').length <= 46)
	);
	/** The cover's "free to share" link: the shelf in this edition's language, tagged as arriving from a PDF. */
	// Another course's books have a shelf of their own (the English ones: /es/ingles/libros, or /pt/… for the Portuguese edition).
	const ownShelf = $derived(W.lang === 'de' ? '' : W.reader === 'pt' || W.reader === 'ar' ? `/${W.reader}/ingles/libros` : '/es/ingles/libros');
	const passOnUrl = $derived(
		ownShelf
			? `${SITE_URL}${ownShelf}?ref=share-pdf-en-${book.level.toLowerCase().replace('.', '-')}`
			: `${SITE_URL}${withLang(lang.current === 'en' ? null : lang.current, '/books')}?ref=share-pdf-${book.level.toLowerCase().replace('.', '-')}`
	);

	// Fit pass. A page is a fixed A4 sheet with overflow hidden, so a chapter
	// whose words, fact box or exercises run long was simply cut off at the
	// footer. Once fonts and pictures are in, every page that runs past its
	// limit has its content zoomed down a step at a time (never below MIN) until
	// it fits; the text reflows to the full width at the smaller size. The
	// result lands on <html data-book-fit> for tool/gen-book2.mjs to wait for
	// and report: which pages shrank, and any that still overflow at MIN.
	const STEPS = [0.96, 0.92, 0.88, 0.84, 0.8, 0.77, 0.75];
	/** A "Schreib mit!" block worth printing: its label, its prompt and three ruled lines (mm). Its German prompts name no number of sentences: the lines left on a page vary (C1 read-through, 2026-12-03). */
	const MIN_FILL = 33;
	/** Room for two ruled lines with nothing above them (mm). */
	const BARE_FILL = 18;

	/**
	 * The other half of fitting: a page with room to spare grows into it
	 * (guided books). The longer texts at the back are short at A1 and stood
	 * in the top half of their page; the key was set at 7 pt on pages a third
	 * empty. Each takes the largest step that still fits.
	 */
	function growPage(page: HTMLElement): string | null {
		const MM = page.getBoundingClientRect().width / 210;
		const foot = page.querySelector<HTMLElement>(':scope > .foot');
		if (!foot) return null;
		if (page.classList.contains('key')) {
			const cols = page.querySelector<HTMLElement>('.keycols');
			if (!cols) return null;
			// Below 7 pt only where 7 pt itself runs over: the last answers page of a
			// guided book also carries the longer texts' answers, and at 7 pt its
			// last column (the writing model of the last chapter) was cut off.
			for (const pt of [8.4, 8, 7.6, 7.3, 7, 6.8, 6.6, 6.4]) {
				cols.style.fontSize = `${pt}pt`;
				// A column too many shows as sideways overflow (the box is cut, not scrolled).
				if (cols.scrollWidth <= cols.clientWidth + 1 && cols.getBoundingClientRect().bottom <= foot.getBoundingClientRect().top - 2 * MM) return `key ${pt} pt`;
			}
			cols.style.fontSize = '';
			return null;
		}
		if (!page.classList.contains('extra')) return null;
		const body = [...page.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el !== foot && !el.classList.contains('fill') && getComputedStyle(el).position !== 'absolute');
		const fill = page.querySelector<HTMLElement>(':scope > .fill');
		const fits = () => Math.max(...body.map((el) => el.getBoundingClientRect().bottom)) <= foot.getBoundingClientRect().top - (fill ? MIN_FILL : 3) * MM;
		page.classList.remove('tight');
		for (const step of ['roomy-3', 'roomy-2', 'roomy-1']) {
			page.classList.add(step);
			if (fits()) return step;
			page.classList.remove(step);
		}
		// Sixteen questions under a full picture band ran into the footer (C1.2 p. 158): a flatter band first,
		// before the page's type is made smaller.
		if (!fits() && page.querySelector('.photo.band') && page.querySelector('.mcq')) {
			page.classList.add('tight');
			if (fits()) return 'tight';
		}
		return null;
	}
	/** The opener's word panel (126 mm by design) may grow to this over the photo. */
	const PLATE_MAX = 165;
	let root = $state<HTMLElement>();

	// The book's size at 100%, for the frame that holds it at the viewer's
	// scale. Read in an effect, not a ResizeObserver: the viewer's keepPlace
	// awaits tick() after a view change and must find the frame resized.
	let natural = $state({ w: 0, h: 0 });
	const framed = $derived(!cover && scale !== 1 && natural.w > 0);
	$effect(() => {
		void spread; void scale; void book; void cover; void extras;
		const el = root;
		if (!el || cover) return;
		const w = el.offsetWidth;
		const h = el.offsetHeight;
		if (w !== natural.w || h !== natural.h) natural = { w, h };
	});

	/**
	 * An opener's word pictures, in a book whose words carry no article: 12 mm
	 * in six columns left two thirds of every column empty and scenes (guest,
	 * bank) unreadable. The short words stand in seven or eight columns too,
	 * so the same panel holds fewer rows of larger pictures. Measured, not
	 * computed: the largest picture that needs no more paper than the panel
	 * has, or than six columns of 12 mm took where those already ran over.
	 */
	function growTiles(plate: HTMLElement, bottom: () => number, limit: () => number, MM: number) {
		const grid = plate.querySelector<HTMLElement>(':scope > .grid');
		if (!grid) return;
		grid.style.removeProperty('--cols');
		grid.style.removeProperty('--tile');
		if (W.articles || !grid.children.length) return;
		const room = Math.max(bottom(), limit()) + 0.5;
		const width = grid.clientWidth / MM;
		let best = { cols: 6, img: 12 };
		for (const cols of [6, 7, 8]) {
			grid.style.setProperty('--cols', String(cols));
			for (let img = Math.min(22, Math.floor((width - (cols - 1) * 2) / cols - 1.5)); img > best.img; img--) {
				grid.style.setProperty('--tile', `${img}mm`);
				if (bottom() <= room) { best = { cols, img }; break; }
			}
		}
		if (best.img > 12) {
			grid.style.setProperty('--cols', String(best.cols));
			grid.style.setProperty('--tile', `${best.img}mm`);
		} else {
			grid.style.removeProperty('--cols');
			grid.style.removeProperty('--tile');
		}
	}

	function fitPage(page: HTMLElement): { zoom: number; over: number; plate?: number } | null {
		// Millimetres as drawn: the preview zooms the whole book on a narrow screen.
		const MM = page.getBoundingClientRect().width / 210;
		const plate = page.querySelector<HTMLElement>(':scope > .plate');
		const foot = page.querySelector<HTMLElement>(':scope > .foot');
		const bc = page.querySelector<HTMLElement>(':scope > .bc');
		let units: HTMLElement[];
		let limit: () => number;
		if (bc) {
			// Back cover: a translation's longer blurb pushed the site line off the page.
			units = [...bc.children].filter((el): el is HTMLElement => el instanceof HTMLElement);
			limit = () => bc.getBoundingClientRect().bottom - parseFloat(getComputedStyle(bc).paddingBottom);
		} else if (plate) {
			// Chapter opener: a fixed panel at the foot of the photo holds the words.
			units = [...plate.children].filter((el): el is HTMLElement => el instanceof HTMLElement && getComputedStyle(el).position !== 'absolute');
			limit = () => plate.getBoundingClientRect().bottom - 5 * MM;
		} else if (foot && !page.classList.contains('words')) {
			units = [...page.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el !== foot && getComputedStyle(el).position !== 'absolute');
			limit = () => foot.getBoundingClientRect().top - 1.5 * MM;
		} else return null;
		if (!units.length) return null;
		const bottom = () => {
			let b = -Infinity;
			for (const u of units) {
				b = Math.max(b, u.getBoundingClientRect().bottom);
				for (const el of u.querySelectorAll<HTMLElement>('*')) {
					if (el.closest('.fill')) continue; // writing space shrinks by design
					const r = el.getBoundingClientRect();
					if (r.height) b = Math.max(b, r.bottom);
				}
			}
			return b;
		};
		if (plate) growTiles(plate, bottom, limit, MM);
		let over = bottom() - limit();
		// A guided book keeps its type at full size where it can: the ruled
		// "Schreib mit!" lines at the foot give way first. They come back below
		// only if at least three lines of room are left, since two lines under
		// a prompt asking for three sentences helped nobody, and 38 pages had
		// shrunk their type to keep exactly that.
		const fills = guided && !plate ? [...page.querySelectorAll<HTMLElement>(':scope > .fill')] : [];
		let dropped = false;
		const settle = () => {
			if (!dropped) return;
			const room = (limit() - bottom()) / MM;
			// Room for three lines: the whole block. Room for two: the lines alone,
			// as margin for notes, without a prompt they could not hold.
			if (room >= MIN_FILL) for (const f of fills) f.style.display = '';
			else if (room >= BARE_FILL) for (const f of fills) { f.style.display = ''; f.classList.add('bare'); }
			else page.classList.add('no-fill');
		};
		if (over > 0.5 && fills.length) {
			for (const f of fills) f.style.display = 'none';
			dropped = true;
			over = bottom() - limit();
			if (over <= 0.5) {
				settle();
				return null;
			}
		}
		if (over <= 0.5) {
			// It fits as drawn; a filler squeezed under three lines still goes.
			if (fills.some((f) => f.getBoundingClientRect().height / MM < MIN_FILL)) {
				for (const f of fills) f.style.display = 'none';
				dropped = true;
				settle();
			}
			return null;
		}
		// Next the grammar page's photo, which decorates and does not teach:
		// first lower, then gone, before any type shrinks.
		const band = guided ? page.querySelector<HTMLElement>('.flow.with-photo > .photo.float') : null;
		if (band) {
			band.classList.add('slim');
			over = bottom() - limit();
			if (over > 0.5) {
				band.style.display = 'none';
				over = bottom() - limit();
			}
			if (over <= 0.5) {
				settle();
				return null;
			}
		}
		let zoom = 1;
		if (plate) {
			// An opener first gives the words more paper and the photo less, up to
			// PLATE_MAX, so its words keep their size; only then does it shrink.
			const grown = Math.min(PLATE_MAX, plate.getBoundingClientRect().height / MM + over / MM + 1);
			page.style.setProperty('--plate', `${grown.toFixed(1)}mm`);
			over = bottom() - limit();
			if (over <= 0.5) return { zoom, over: 0, plate: Math.round(grown) };
		}
		for (const z of STEPS) {
			// --z: what a full-bleed band divides its negative margins by, so it
			// still reaches the paper's edges once its page is zoomed.
			for (const u of units) {
				u.style.zoom = String(z);
				u.style.setProperty('--z', String(z));
			}
			zoom = z;
			over = bottom() - limit();
			if (over <= 0.5) break;
		}
		settle();
		const tall = page.style.getPropertyValue('--plate');
		return { zoom, over: Math.max(0, Math.round(over / MM)), plate: tall ? Math.round(parseFloat(tall)) : undefined };
	}

	/**
	 * The words page's code goes in the first corner where it touches no pinned
	 * word: the labels sit on their things, so the code is what moves. Returns
	 * the corner, or null when every corner is taken (it then stays top right).
	 */
	const CORNERS = ['tr', 'tl', 'br', 'bl'] as const;
	function placeWordsCode(page: HTMLElement): string | null {
		const code = page.querySelector<HTMLElement>('.page-code');
		if (!code) return 'tr';
		const labels = [...page.querySelectorAll<HTMLElement>('.pin .tag, .pin .dot, .eyebrow')].map((l) => l.getBoundingClientRect());
		// Inline, not a [data-corner] rule: Svelte drops CSS for attributes the template never sets.
		const at = (corner: (typeof CORNERS)[number]) => {
			const top = corner[0] === 't';
			const right = corner[1] === 'r';
			code.style.top = top ? (right ? '10mm' : '18mm') : 'auto';
			code.style.bottom = top ? '' : '18mm';
			code.style.right = right ? '' : 'auto';
			code.style.left = right ? '' : '10mm';
		};
		for (const corner of CORNERS) {
			at(corner);
			const r = code.getBoundingClientRect();
			if (!labels.some((o) => o.left < r.right && o.right > r.left && o.top < r.bottom && o.bottom > r.top)) return corner;
		}
		at('tr');
		return null;
	}

	// Testing the book anywhere but the live site (the dev server, a preview):
	// a click on a code stays on this server, so its new pages can be tried.
	// Only the links change, never the printed QR images; and not for the PDF
	// printer, which runs as an automated browser (navigator.webdriver).
	// On screen every code opens in a new tab, so the book stays open at the
	// page the reader was on (a long page whose fit pass resizes it after
	// load, so "back" would not find the place again).
	$effect(() => {
		const el = root;
		if (!el) return;
		const rewrite = location.origin !== SITE_URL && !navigator.webdriver;
		el.querySelectorAll<HTMLAnchorElement>(`a[href^="${SITE_URL}/"]`).forEach((a) => {
			if (rewrite) a.href = location.origin + a.href.slice(SITE_URL.length);
			a.target = '_blank';
			a.rel = 'noopener';
		});
	});

	$effect(() => {
		const el = root;
		if (!el) return;
		let gone = false;
		(async () => {
			await document.fonts.ready;
			await Promise.all(
				[...el.querySelectorAll('img')].map((img) =>
					img.complete ? null : new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })
				)
			);
			if (gone) return;
			// Measured at full size: under the viewer's zoom (0.45 on a phone)
			// the fit pass measured other sizes and shrank other pages
			// than the PDF. One synchronous pass, so nothing paints
			// at 100% in between.
			el.style.transform = 'none';
			const report: string[] = [];
			el.querySelectorAll<HTMLElement>('section.page').forEach((page, i) => {
				if (guided) growPage(page);
				const r = fitPage(page);
				if (r) report.push(`page ${i + 1}: ${r.plate ? `word panel ${r.plate} mm, ` : ''}${Math.round(r.zoom * 100)}%${r.over ? `, still ${r.over} mm over` : ''}`);
			});
			el.querySelectorAll<HTMLElement>('section.page.words').forEach((page, i) => {
				if (placeWordsCode(page) === null) report.push(t('words page {i}: the code touches a label in every corner', { i: i + 1 }));
			});
			el.style.transform = untrack(() => (framed ? `scale(${scale})` : ''));
			(window as unknown as { __bookFit?: string[] }).__bookFit = report;
			document.documentElement.dataset.bookFit = 'done';
		})();
		return () => { gone = true; };
	});
</script>

<!-- The page's own code, top right: this page in the app. Checked against
     the key, the words as cards, the text read aloud. -->
{#snippet pageCode(c: Chapter, part: string, label: string)}
	{@const code = pages[c.id]?.[part]}
	{#if code}
		<a class="page-code" href={code.url} aria-label={t('{label} – open this page in the app', { label })}>
			{@html code.svg}
			<span>{label}</span>
		</a>
	{/if}
{/snippet}

<!-- The page challenge, at the foot of each practice page that has a quiz
     list in the app (Chapter.appQuizzes): win gold in the page's app
     quizzes, tick them off here. No code of its own: the page code at the
     top is the one door (Book or App). -->
{#snippet challenge(c: Chapter, part: string)}
	{@const ticks = c.appQuizzes?.[part]?.length ?? 0}
	{@const code = pages[c.id]?.[part]}
	{#if ticks && code}
		<div class="app-challenge">
			<span class="medal" aria-hidden="true"><RibbonBadge tier="gold" width={30} /></span>
			<div>
				<b lang={W.lang}>{W.L.pageChallenge}</b>
				<p>{c.german ? 'Fertig auf Papier? Scann den Code oben auf dieser Seite und wähl App: dieselben Übungen als kurze Quizze. Hol in jedem Gold und hak es hier ab.' : t('Done on paper? Scan the code at the top of this page and choose App: the same exercises as short quizzes. Win gold in each one and tick it off here.')}</p>
				<p class="ticks">{#each Array(ticks) as _, k (k)}<i>{k + 1}</i>{/each}</p>
			</div>
			<a class="app-up" href={code.url}><span aria-hidden="true">↑</span>{c.german ? 'Code oben' : t('Code at the top')}<b><span class="phone" aria-hidden="true"></span>App</b></a>
		</div>
	{/if}
{/snippet}

<!-- The app, told once: it is this book as short quizzes, reached through
     any page code (App) or the site, where the deck deals from the book's
     level. A picture of the switch and a quiz card, no code of its own. -->
{#snippet appPitch(de: boolean)}
	<div class="app-pitch">
		<span class="app-tag"><span class="phone" aria-hidden="true"></span>{de ? 'Die App zum Buch' : t('The app · die App')}</span>
		<b class="big">{de ? 'Dein Buch als kurze Quizze.' : t('Your book, as short quizzes.')}</b>
		<p>
			{de
				? 'Jede Seite dieses Buches gibt es auch in der App: dieselben Wörter, dieselbe Grammatik, dieselben Leute, in kleinen Quizzen. Jede Antwort wird sofort korrigiert, und du gewinnst Medaillen. Scann einen Seiten-Code und wähl App. Oder öffne languagequiz.org: Der Stapel dort wählt jeden Tag Quizze aus deinem Niveau.'
				: t('Every page of this book is also in the app: the same words, the same grammar, the same people, cut into small quizzes. Every answer is corrected at once, and you win medals. Scan a page code and choose App. Or open languagequiz.org, where a deck of cards picks quizzes from your book’s level every day.')}
		</p>
		<div class="demo" aria-hidden="true">
			<span class="switch"><span>{de ? 'Buch' : t('Book')}</span><span class="on">App</span></span>
			<span class="card">{W.L.demo[0]}<i>{W.L.demo[1]}</i>{W.L.demo[2]} <small>✓ {de ? 'Richtig!' : t('Right!')}</small></span>
		</div>
	</div>
{/snippet}

<!-- The newsletter's band, at each chapter's end and along the foot of the
     book's first page: loud on purpose, the one thing on the page that is not
     about the German. A link in the PDF, a code on paper. -->
<!-- news:begin -->
{#snippet newsCard(spot: NewsSpot, code: string, where = '')}
	{@const id = newsIdAt(book.level, spot)}
	{@const de = hidesEnglish(book.level, book.courseId)}
	{@const href = newsUrl(pdf ? 'pdf' : 'reader', book.level, spot, W.course)}
	<div class="news-card {where}">
		<span class="news-text">
			<span class="news-kick">✉ Newsletter</span>
			<a class="big" {href}>{newsLine(id, de)}</a>
			<span class="what">{de ? NEWS_TERMS.de : t(NEWS_TERMS.en)}</span>
		</span>
		<!-- The two doors, each a code with its name under it: a link in the PDF, a scan on paper. -->
		<span class="news-doors">
			<a class="door" {href}>
				<span class="news-qr">{@html code}</span>
				<b>✉ {de ? 'Abonnieren' : t('Subscribe')}</b>
				<small>languagequiz.org/newsletter</small>
			</a>
			<a class="door" href={INSTAGRAM}>
				<span class="news-qr">{@html instaQr}</span>
				<b><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" class="dot" /></svg> Instagram</b>
				<small>@language.quiz</small>
			</a>
		</span>
		<!-- On the book's first page only: the PDF travels by WhatsApp more than by
		     our share button, so the first thing a forwarded copy shows says it may
		     be passed on, and where its eleven siblings are. The link says it came
		     from a PDF (source share-pdf-<level>). -->
		{#if spot === 'cover'}
			<a class="news-pass" href={passOnUrl}>
				<b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5l7 7-7 7M21 12H9a6 6 0 0 0-6 6v1" /></svg>{de ? 'Gratis zum Weitergeben' : t('Free to share')}</b>
				<span>{de ? 'Weitergeleitet bekommen? Alle zwölf Bücher, mit Audio:' : t('Got this from a friend? All twelve books, with audio:')} <u>languagequiz.org{ownShelf || '/books'}</u></span>
			</a>
		{/if}
		<!-- The figure twice: inside the disc, cut by its rim, and above the disc's
		     middle uncut, so it rises out of the circle. -->
		<span class="news-art {id}">
			<span class="disc"><img src="/img/news/news_{id}.webp" alt="" /></span>
			<img class="out" src="/img/news/news_{id}.webp" alt="" />
			<span class="news-free">{de ? 'Gratis' : t('Free')}</span>
		</span>
	</div>
{/snippet}
<!-- news:end -->

{#snippet imprint()}
	<!-- German press law wants the publisher's name and address in every printed book. -->
	<div class="imprint" lang={W.imprint.lang}>
		{#if W.imprint.notice}<p class="notice"><b>{W.imprint.notice}</b></p>{/if}
		<p><b>{W.imprint.title}</b> · © {new Date().getFullYear()} {OPERATOR.name}. {W.imprint.rights}</p>
		<p>{W.imprint.publisher}: {OPERATOR.name}, {#if hasAddress}{OPERATOR.street}, {OPERATOR.city}, {/if}{W.imprint.country(OPERATOR.country)} · {OPERATOR.email} · languagequiz.org</p>
		<p>{levelEdition(book.level, book.courseId).label} · {W.imprint.version} {APP_VERSION}. {W.imprint.current}</p>
		<p>{W.imprint.ai}</p>
	</div>
{/snippet}

<!-- Which of the chapter's five days a page belongs to (guided books): a
     reader alone needs to know where today ends. -->
{#snippet day(n: number)}
	{#if guided}<span class="day">{hidesEnglish(book.level, book.courseId) ? `Tag ${n} von 5` : t('Tag {n} · day {n} of 5', { n })}</span>{/if}
{/snippet}

<!-- A lined page of notes: the newsletter's two pages in a course without a newsletter, so the page count and the left and right sides stay as they are. -->
{#snippet notesPage(page: number)}
	<section class="page {side(page)} notes-page">
		<header class="head small">
			<p class="eyebrow">{t('Notizen · notes')}</p>
			<h2 lang={W.lang}>{W.L.myNotes}</h2>
		</header>
		<div class="notes-lines" aria-hidden="true"></div>
		<footer class="foot"><span class="tnum">{page}</span><span>{book.title} · {book.subtitle}</span></footer>
	</section>
{/snippet}

{#snippet foot(page: number, c: Chapter)}
	<footer class="foot">
		<span class="tnum">{page}</span>
		<span><b>{c.n}</b> · <span lang={W.lang}>{c.title}</span> · <i lang={W.lang}>{c.world}</i></span>
	</footer>
{/snippet}

{#snippet fact(text?: string)}
	{#if text}
		<aside class="fact">
			<span class="eyebrow">{W.L.didYouKnow}</span>
			<p>{@html rich(text)}</p>
		</aside>
	{/if}
{/snippet}

{#snippet filler(prompt: string, german = false)}
	<div class="fill">
		<p class="eyebrow">{german ? W.L.yourTurn : t('Schreib mit! · your turn')}</p>
		<p class="fill-prompt">{prompt}</p>
		<div class="fill-lines"></div>
	</div>
{/snippet}

{#snippet mcq(x: BookExtra)}
	<ol class="mcq" lang={W.lang}>
		{#each x.questions as q, j (j)}
			<li>
				<p class="q"><b>{j + 1}</b> {q.question}</p>
				<ul>
					{#each q.options as o, k (k)}<li><span class="box"></span><i>{LETTERS[k]}</i> {o}</li>{/each}
				</ul>
			</li>
		{/each}
	</ol>
{/snippet}

{#snippet photo(id: string, caption: string, cls = '')}
	<figure class="photo {cls}">
		<img src="{photoBase}/{id}.jpg" alt="" />
		<figcaption lang={W.lang}>{caption}</figcaption>
	</figure>
{/snippet}

{#snippet frontCover()}
	{@const c = coverChapter}
	<div class="fc" data-accent={c.accent}>
		<img class="fc-photo" src="{bigBase}/{c.opener.photo}.jpg" alt="" />
		<div class="fc-shade"></div>
		<header class="fc-brand">
			<img src="/icons/Icon-192.png" alt="" />
			<span><b>{t('Language Quiz')}</b> {t('· German for English speakers')}</span>
		</header>
		{#each coverPins as l (l.de)}
			{@const a = article(l.de)}
			<div class="pin {l.side ?? 'right'}" style:left="{l.x}%" style:top="{l.y}%">
				<span class="dot"></span>
				<span class="tag">
					<span class="de" lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(l.de)}</span>
					<span class="meta">{l.en}</span>
				</span>
			</div>
		{/each}
		<div class="fc-plate">
			<div class="fc-badge"><b>{book.level}</b><span>{book.cover?.badge ?? t('for complete beginners')}</span></div>
			<h1 lang={W.lang}>{book.title.replace(/\s*[A-C]\d\.\d$/, '')}</h1>
			<p class="fc-sub" lang={W.lang}>{book.subtitle}</p>
			<p class="fc-blurb">{t('German in {n} real places: the words pinned on the things, a story in each place, and the grammar the story needs.', { n: book.chapters.length })}</p>
			<p class="fc-route" lang={W.lang}>{#each coverCities as city, i (city)}{#if i}<i>·</i>{/if}<span class="nb">{city}</span> {/each}</p>
			{#if cover}<p class="fc-site">languagequiz.org</p>{/if}
		</div>
		<!-- Not on the printed wrap: that sheet is the bookshop's. -->
		{#if !cover && W.newsletter}{@render newsCard('cover', newsQr.cover ?? '', 'on-cover')}{/if}
	</div>
{/snippet}

{#snippet backCover()}
	<div class="bc">
		<p class="bc-kicker">{book.title} · {book.subtitle}</p>
		<h2>{t('German, one place at a time.')}</h2>
		<p class="bc-lede">{book.cover?.lede ?? t('A Späti at midnight. A market in Munich. A flat in Prenzlauer Berg, Sunday cake at Oma’s, the fish market at five in the morning. Twelve chapters, twelve real places, and the German you need in each of them.')}</p>
		<ol class="bc-places">
			{#each book.chapters as ch (ch.id)}
				<li>
					<img src="{photoBase}/{ch.opener.photo}.jpg" alt="" />
					<span class="n">{ch.n}</span>
					<span class="w" lang={W.lang}>{ch.world}</span>
				</li>
			{/each}
		</ol>
		<div class="bc-can">
			<p class="bc-can-title">{t('After this book you can')}</p>
			<ul>
				{#each book.chapters as ch (ch.id)}{#if ch.canDo[0]}<li>{ch.canDo[0]}</li>{/if}{/each}
			</ul>
		</div>
		<div class="bc-points">
			<p><b>{t('Words first.')}</b> {t('Every chapter opens on a photograph with the words pinned to the things, so the first German you learn is what you can see.')}</p>
			<p><b>{t('Real German.')}</b> {book.cover?.real ?? t('A price board, a doorbell, a menu, a form at the Bürgeramt')}: {t('the texts Germany actually prints, photographed and read.')}</p>
			<p><b>{t('Paper and phone.')}</b> {t('Write in the book. Scan a code and the chapter is read aloud, a tutor talks with you, or the exercise opens in the app.')}</p>
			<p><b>{t('Free.')}</b> {t('The whole course, A1 to C2, is free at languagequiz.org. This book is its paper half.')}</p>
		</div>
		<footer class="bc-foot">
			{#if siteQr}<a class="bc-qr" href="https://languagequiz.org" aria-label=languagequiz.org>{@html siteQr}</a>{/if}
			<span class="bc-site"><img src="/icons/Icon-192.png" alt="" /><span><b>languagequiz.org</b><br />{t('Start free, at your level.')}</span></span>
		</footer>
	</div>
{/snippet}

<!-- The frame takes the book's room at the viewer's scale; the book inside is
     laid out at full A4 and shrunk as a picture (transform), never zoomed: a
     zoomed-out phone page enlarged every small text to Chrome's 6 px minimum
     font size, and the imprint on page 2 ran into the footer. -->
<div
	class="book2-frame"
	class:framed
	style:width={framed ? `${natural.w * scale}px` : null}
	style:height={framed ? `${natural.h * scale}px` : null}
>
<!-- --ed: the edition, printed in every page's footer, so one loose sheet can be traced to its printing. -->
<div class="book2" class:guided class:wrap={cover} class:spread={spread && !cover} style:transform={framed ? `scale(${scale})` : null} style:--ed={`"${book.level} · Ed. ${levelEdition(book.level, book.courseId).n}"`} bind:this={root}>
{#if cover}
	{@const front = coverChapter}
	<section class="sheet" style:--spine="{spineMm}mm" data-accent={front.accent}>
		<div class="half backhalf">
			<div class="trim">{@render backCover()}</div>
		</div>
		<div class="spine"><span>{book.title} · {book.subtitle}</span><b>languagequiz.org</b></div>
		<div class="half fronthalf">
			<div class="trim">{@render frontCover()}</div>
		</div>
	</section>
{:else}
	<!-- 1 · cover -->
	<section class="page right cover">{@render frontCover()}</section>

	<!-- 2 · how this book works -->
	<section class="page left how">
		{#if hidesEnglish(book.level, book.courseId)}
		<header class="head small">
			<p class="eyebrow">Bevor du anfängst</p>
			<h2>So funktioniert dieses Buch</h2>
		</header>
		<div class="how-cols">
			<div>
				<p>Jedes Kapitel ist ein Ort. Der Ort bringt die Wörter, die Wörter bringen die Geschichte, und die Geschichte bringt die Grammatik.</p>
				<ol class="pages">
					<li><b>Das Foto.</b> Ein echter Ort, die Wörter stehen direkt auf den Dingen.</li>
					<li><b>Wörter zuerst.</b> Deck das Englische zu und teste dich.</li>
					<li><b>Lesen.</b> Eine Geschichte, ganz auf Deutsch, ohne Übersetzung.</li>
					<li><b>Grammatik.</b> Zwei Seiten, zwei Regeln, jeweils mit Mini-Check.</li>
					<li><b>Lesen im Alltag.</b> Ein echtes Schild, ein Formular oder ein Plakat.</li>
					<li><b>Übungen.</b> Schreib ins Buch. Die Lösungen stehen hinten.</li>
					{#if guided}<li><b>Mehr Wörter und ein eigener Text.</b> Die Wörter, die kein Foto zeigt, ein Blick zurück auf frühere Kapitel und ein kurzer Text nach einem Muster.</li>{/if}
					<li><b>Hören, sprechen, ich kann.</b> Die QR-Codes und was du jetzt kannst.</li>
					<li><b>Bildwörterbuch.</b> Alle Wörter mit Bild auf einer Seite.</li>
				</ol>
				<p><b>Die Codes.</b> Oben auf jeder Seite mit Übungen steht ein kleiner Code. Scann ihn und wähl Buch oder App. Buch zeigt die Seite im Web: Sie prüft deine Antworten, macht aus den Wörtern Wortkarten und liest dir den Text vor. App zeigt dieselbe Seite als kurze Quizze. Deine Wahl wird gespeichert, wechseln kannst du immer. Die großen Codes am Ende des Kapitels haben eine Adresse darunter. Die kannst du auch in den Browser eintippen.</p>
				<p><b>Regeln auf Englisch.</b> Alle Erklärungen sind hier auf Deutsch. In der App steht bei jeder Regel ein Knopf „English“. Dort findest du sie auch auf Englisch.</p>
				{#if guided}
					<p><b>Fünf Tage pro Kapitel.</b> Auf jeder Seite steht, zu welchem Tag sie gehört. Ein Tag dauert etwa 20 Minuten und bringt höchstens eine neue Regel: Hör dann auf, auch wenn du mehr willst. Zwölf Kapitel, je fünf Tage: In zehn Wochen bist du durch.</p>
					<p><b>Deine Punkte.</b> Am Ende jedes Kapitels zählst du deine Punkte und weißt sofort: weiter, oder eine Seite wiederholen. Ein ganzes Kapitel wiederholst du nie.</p>
					<p><b>Plural.</b> „pl. -e“ ist die Endung im Plural (der Tisch, die Tische). „pl. die Häuser“ ist der ganze Plural, wenn sich das Wort selbst ändert.</p>
				{/if}
				<p><b>Drei Farben.</b> <b class="art der">der</b> ist blau, <b class="art die">die</b> ist rot, <b class="art das">das</b> ist grün.</p>
				<p class="name">Dieses Buch gehört <span></span></p>
			</div>
			<div>
				{@render appPitch(true)}
				{#if W.grammarBox}
				<p><b>Die Grammatikwörter</b></p>
				<dl class="terms">
					{#each GRAMMAR_WORDS as [de, en] (de)}
						<div><dt lang={W.lang}>{de}</dt><dd>{en}</dd></div>
					{/each}
				</dl>
				{/if}
			</div>
		</div>
		{@render imprint()}
		{:else}
		<header class="head small">
			<p class="eyebrow">{t('Before you start')}</p>
			<h2>{t('How this book works')}</h2>
		</header>
		<div class="how-cols">
			<div>
				<p>{t('Every chapter is one place:')} {book.cover?.places ?? t('a market in Munich, a Späti at midnight, a flat in Berlin, the Bürgeramt')}. {t('The place gives you the words, the words carry the story, and the story carries the grammar. You never learn a rule before you have met it in a sentence.')}</p>
				<p>{long && W.long ? W.long.pages : guided ? t('The chapters all have the same twelve pages, so you always know where you are:') : t('The chapters all have the same ten pages, so you always know where you are:')}</p>
				<ol class="pages">
					<li><b>{t('The photo.')}</b> {t('A real place, with the words pinned on the things.')}</li>
					<li><b>{t('Words first.')}</b> {t('The rest of the chapter\'s words, with pictures. Cover the English, test yourself.')}</li>
					<li><b>{t('Reading.')}</b> {t('Maya, Lena and Max in the situation.')}{#if hidesEnglish(book.level, book.courseId)} Try it in German: there is no translation here.{:else}{' '}{long && W.long ? W.long.translation : t('The English is underneath, small.')}{/if}</li>
					<li><b>{t('Grammar, twice.')}</b> {t('Two pages, two rules, a Mini-Check at the foot of each.')}</li>
					<li><b>{t('Reading the real thing.')}</b> {t('A photographed sign, menu, form or board, as Germany prints it.')}</li>
					<li><b>{long && W.long ? W.long.practice : t('Practice, two pages.')}</b> {t('Write in the book. The answers are at the back, not on the page.')}</li>
					{#if guided}<li><b>{t('More words, and a text of your own.')}</b> {t('The words no photo shows, a look back at earlier chapters, and five lines you write after a model.')}</li>{/if}
					<li><b>{t('Listen, speak, I can.')}</b> {t('The QR codes, and the four things you can now do.')}</li>
					<li><b>{t('The picture dictionary.')}</b> {t('Every pictured word of the chapter on one page.')}</li>
				</ol>
			</div>
			<div>
				{@render appPitch(false)}
				<p><b>{t('Work with a pencil.')}</b> {t('Say every German word out loud as you write it. The ruled lines at the foot of a page are yours: the sentences you want to keep, the mistakes you made twice.')}</p>
				<p><b>{t('The codes.')}</b> {t('Every page you write on has a small code at the top. Scan it and choose Book or App. Book shows the page on the web: it checks your answers against the key, turns the words into flashcards and reads the text aloud. App shows the same page as short quizzes. Your choice is remembered, and you can switch at any time. The bigger codes at the end of a chapter play its audio or start the tutor, each with an address to type into a browser. In the PDF, every code is a link.')}</p>
				{#if guided}
					<p><b>{t('Five days per chapter.')}</b> {t('Every page says which day it belongs to. A day is about 20 minutes, with one new rule at most: stop there, even if you want more. Twelve chapters, five days each, and you are through in ten weeks.')}</p>
					<p><b>{t('Your score.')}</b> {t('At the end of each chapter you count four scores and get a clear answer: go on, or repeat one page. You never repeat a whole chapter.')}</p>
					<p><b>{t('Plurals.')}</b> {t('Under a noun, “pl. -e” is the ending its plural adds (der Tisch, die Tische). “pl. die Häuser” is the whole plural, where the word itself changes. Printing one chapter? Print the answer pages at the back too.')}</p>
				{:else}
					<p><b>{W.L.didYouKnow}</b> {t('The box at the foot of a page is a fact about Germany, not grammar. Skip it or read it; it is there because the place deserved it.')}</p>
				{/if}
				{#if W.articles}
				<p><b>Three colours.</b> {t('Blue words are')} <b class="art der">der</b>{t(', red words')} <b class="art die">die</b>{t(', green words')} <b class="art das">das</b>{t(', in every list and table. Buy three pencils.')}</p>
				{:else}
				<p><b>{W.note.title}</b> {W.note.text}</p>
				{/if}
				<p class="name">{t('This book belongs to')} <span></span></p>
			</div>
		</div>
		{@render imprint()}
		{/if}
		<footer class="foot"><span class="tnum">2</span><span>{book.title} · {book.subtitle}</span></footer>
	</section>

	<!-- 3 · contents -->
	<section class="page right contents">
		<header class="head small">
			<p class="eyebrow">{book.level}</p>
			<h2>{hidesEnglish(book.level, book.courseId) ? 'Inhalt' : t('Contents')}</h2>
		</header>
		{#if guided && hidesEnglish(book.level, book.courseId)}<p class="toc-plan">Jedes Kapitel hat fünf Tage mit je etwa 20 Minuten. Mach nach jedem Tag ein Häkchen: {book.chapters.length * sittings.length} Kästchen. Mit einem Kästchen pro Tag bist du in {Math.ceil((book.chapters.length * sittings.length) / 6)} Wochen durch.</p>
		{:else if guided}<p class="toc-plan">{t('Every chapter is five days of about 20 minutes. Tick a box after each one: {n} boxes, and one a day takes you through the book in {weeks} weeks.', { n: book.chapters.length * sittings.length, weeks: Math.ceil((book.chapters.length * sittings.length) / 6) })}</p>{/if}
		<ol class="toc" class:guided>
			{#if guided}
				<!-- The five days, named once: each line below is then a row of boxes to tick. -->
				<li class="toc-head" aria-hidden="true">
					<span></span>
					{#if hidesEnglish(book.level, book.courseId)}
						<span>Kapitel</span>
						<span class="days">{#each sittings as s (s.n)}<span><b>Tag {s.n}</b><small lang={W.lang}>{s.de}</small></span>{/each}</span>
						<span class="pg">Seite</span>
					{:else}
						<span>{t('Chapter')}</span>
						<span class="days">{#each sittings as s (s.n)}<span><b>{t('Day {n}', { n: s.n })}</b><small>{t(DAY_EN[s.n])}</small></span>{/each}</span>
						<span class="pg">{t('Page')}</span>
					{/if}
				</li>
			{/if}
			{#each book.chapters as c, i (c.id)}
				<li data-accent={c.accent}>
					<span class="no">{c.n}</span>
					<span class="t"><b lang={W.lang}>{c.title}</b> <small>{c.subtitle}</small><i lang={W.lang}>{c.world}</i></span>
					{#if guided}<span class="days" aria-hidden="true">{#each sittings as s (s.n)}<span><i></i></span>{/each}</span>{/if}
					<span class="pg tnum">{firstPage(i)}</span>
				</li>
			{/each}
			{#if extras.length}
				<li class="key-line"><span class="no">+</span><span class="t"><b lang={W.lang}>{W.L.extrasTitle}</b> <small lang={W.lang}>{W.L.extrasCount(extras.length)}</small></span><span class="pg tnum">{extrasPage}</span></li>
			{/if}
			<li class="key-line"><span class="no">✓</span><span class="t">{#if hidesEnglish(book.level, book.courseId)}<b>Lösungen</b> <small>und Bildnachweise</small>{:else}<b>{t('Answers')}</b> <small>{t('and the picture credits')}</small>{/if}</span><span class="pg tnum">{keyPage}</span></li>
		</ol>
		<footer class="foot"><span class="tnum">3</span><span>{book.title} · {book.subtitle}</span></footer>
	</section>

	{#each book.chapters as c, i (c.id)}
		{@const p = firstPage(i)}
		{@const pracPages = practiseLayout(c, W).pages}
		<!-- A long chapter: one more reading page (R), and the extra spread starts after however many practice pages there are (M). -->
		{@const R = c.long ? 1 : 0}
		{@const M = p + 6 + R + pracPages.length}

		<!-- 1 · Opener: the left page of the opening spread; the plate holds the words not pinned on the photo -->
		{@const pinned = new Set((c.opener.labels ?? []).map((l) => bare(l.de)))}
		{@const strip = c.words.groups.flatMap((g) => g.items).filter((w) => !pinned.has(bare(w.de)))}
		<section class="page {side(p)} opener" data-accent={c.accent}>
			<img class="bleed pano left" src="{bigBase}/{c.opener.photo}.jpg" alt="" />
			<div class="plate">
				<span class="num">{c.n}</span>
				<div class="plate-cols">
					<div>
						<h2 lang={W.lang}>{c.title}</h2>
						<p class="world" lang={W.lang}>{c.world}</p>
						<p class="cap" lang={W.lang}>{c.opener.caption}</p>
						{#if c.opener.en}<p class="cap-en">{c.opener.en.caption}</p>{/if}
					</div>
					<ol class="qs" lang={W.lang}>
						{#each c.opener.questions as q, qi (q)}<li>{q}{#if c.opener.en?.questions[qi]}<small lang={W.reader}>{c.opener.en.questions[qi]}</small>{/if}</li>{/each}
					</ol>
				</div>
				{#if guided}
					<p class="path">
						<b>{c.german ? 'Fünf Tage, je etwa 20 Minuten' : t('Five days, about 20 minutes each')}</b>
						{#each sittings as s (s.n)}<span><i></i><em>{s.n}</em> <span lang={W.lang}>{s.de}</span>{#if !c.german} <small>· {t(DAY_EN[s.n])}</small>{/if}</span>{/each}
					</p>
				{/if}
				<p class="strip-title">{c.words.more ?? (c.german ? 'Auch hier' : t('Auch hier · also here'))}</p>
				<!-- Pictured words as tiles; the rest (verbs, adjectives, abstract
				     nouns) as a tidy list under them, so the tiles have no holes. -->
				<ul class="grid">
					{#each strip.filter((w) => w.image) as w (w.de)}
						{@const a = article(w.de)}
						<li>
							<img src="/img/{w.image}.webp" alt="" />
							<span class="de" class:long={longWord(w.de)} lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(w.de)}</span>
							{#if plural(w.pl)}<span class="pl">{plural(w.pl)}</span>{/if}
							<span class="en">{w.en}</span>
						</li>
					{/each}
				</ul>
				{#if strip.some((w) => !w.image)}
					<ul class="wordlist">
						{#each strip.filter((w) => !w.image) as w (w.de)}
							{@const a = article(w.de)}
							<li>
								<span class="de" class:long={longWord(w.de)} lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(w.de)}</span>{#if plural(w.pl)}<span class="pl"> · {plural(w.pl)}</span>{/if}
								<span class="en">{w.en}</span>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		</section>

		<!-- 2 · Words first: the right half of the panorama, the words pinned onto it -->
		<section class="page {side(p + 1)} words" data-accent={c.accent} data-at="{c.id}/woerter">
			<img class="bleed pano right" src="{bigBase}/{c.opener.photo}.jpg" alt="" />
			<p class="eyebrow onphoto">{c.german ? 'Wörter zuerst' : t('Wörter zuerst · words first')}{@render day(1)}</p>
			{@render pageCode(c, 'woerter', W.L.codeWords)}
			{#each c.opener.labels ?? [] as l (l.de)}
				{@const a = article(l.de)}
				<div class="pin {l.side ?? 'right'}" style:left="{l.x}%" style:top="{l.y}%">
					<span class="dot"></span>
					<span class="tag">
						<span class="de" lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(l.de)}</span>
						<span class="meta">{#if plural(l.pl)}{plural(l.pl)}{' · '}{/if}{l.en}</span>
					</span>
				</div>
			{/each}
			{@render foot(p + 1, c)}
		</section>

		<!-- 3 · Reading -->
		<section class="page {side(p + 2)} reading" class:long-text={c.long} class:coded={pages[c.id]?.lesen} data-accent={c.accent} data-at="{c.id}/lesen">
			{@render pageCode(c, 'lesen', W.L.codeReading)}
			<header class="head small">
				<p class="eyebrow">{c.german ? 'Lesen' : t('Lesen · reading')}{@render day(1)}</p>
				<h2 lang={W.lang}>{c.reading.title}</h2>
			</header>
			<p class="intro">{@html rich(c.reading.intro)}</p>
			<div class="read-cols">
				<!-- A long speaker name (Bürgermeister, Journalistin) broke across two lines in the 22 mm column:
					     the whole dialogue gets a wider column, so its lines still start at one edge. -->
					<div class="dialogue" class:long-names={c.reading.lines.some((l) => (l.who ?? '').length > 10)} lang={W.lang}>
					{#each c.reading.lines as l, j (j)}
						<p class:a={l.who === c.reading.lines[0].who} class:prose={!l.who}>
							{#if l.who}<b>{l.who}</b>{/if}
							<span>{@html rich(l.de)}</span>
						</p>
					{/each}
				</div>
				<div class="side-photos">
					{#each c.reading.photos as ph (ph.photo)}{@render photo(ph.photo, ph.caption, 'small')}{/each}
				</div>
			</div>
			{#if !c.long}
			{#if !hidesEnglish(book.level, book.courseId)}<p class="en"><b>{t('English')}</b> · {c.reading.en}</p>{/if}
			<div class="flow">
				{#each c.reading.tasks as ex, e (e)}<ExerciseBlock {ex} n={e + 1} german={c.german} />{/each}
			</div>
			{/if}
			{@render filler(c.german ? 'Schreib einen Satz aus dem Text ab, den du dir merken möchtest. Schreib dann einen eigenen Satz in der gleichen Form.' : t('Copy the two sentences of the text you want to remember, then write one of your own in the same shape.'), c.german)}
			{#if !c.long}{@render fact(c.reading.fact)}{/if}
			{@render foot(p + 2, c)}
		</section>
		{#if c.long}
			<section class="page {side(p + 3)} reading after" data-accent={c.accent} data-at="{c.id}/lesen-2">
				<header class="head small">
					<p class="eyebrow">{W.long?.after ?? t('Lesen · reading')}{@render day(1)}</p>
					<h2 lang={W.lang}>{c.reading.title}</h2>
				</header>
				{#if !hidesEnglish(book.level, book.courseId)}<p class="en"><b>{t('English')}</b> · {c.reading.en}</p>{/if}
				<div class="flow">
					{#each c.reading.tasks as ex, e (e)}<ExerciseBlock {ex} n={e + 1} german={c.german} />{/each}
				</div>
				{#if W.long}{@render filler(W.long.retell)}{/if}
				{@render fact(c.reading.fact)}
				{@render foot(p + 3, c)}
			</section>
		{/if}

		<!-- 4–5 · Grammar -->
		{#each c.grammar as g, gi (g.heading)}
			<section class="page {side(p + 3 + R + gi)} grammar" class:coded={pages[c.id]?.[`grammatik-${gi + 1}`]} data-accent={c.accent} data-at="{c.id}/grammatik-{gi + 1}">
				{#if g.check}{@render pageCode(c, `grammatik-${gi + 1}`, W.L.codeCheck)}{/if}
				<header class="head small">
					<p class="eyebrow"><span lang={W.lang}>{W.L.grammar}</span> · {gi + 1} {c.german ? 'von' : t('of')} {c.grammar.length}{@render day(2 + gi)}</p>
					<h2 lang={W.lang}>{g.heading}</h2>
					{#if g.subheading}<p class="sub">{@html rich(g.subheading)}</p>{/if}
				</header>
				<div class="flow" class:with-photo={g.photo}>
					{#if g.photo}{@render photo(g.photo.photo, g.photo.caption, 'float')}{/if}
					{#each g.blocks as block, b (b)}<LearnBlock {block} german={c.german} />{/each}
					{#if g.check}<div class="check"><ExerciseBlock ex={g.check} n={gi + 1} german={c.german} /></div>{/if}
				</div>
				{@render filler(c.german ? 'Schreib eigene Sätze mit der Regel von dieser Seite. Benutze Wörter aus diesem Kapitel.' : t('Write three sentences of your own with the rule of this page. Use words from the word page.'), c.german)}
				{@render fact(g.fact)}
				{@render foot(p + 3 + R + gi, c)}
			</section>
		{/each}

		<!-- 6 · Real-world reading -->
		<section class="page {side(p + 5 + R)} document" class:coded={pages[c.id]?.alltag} data-accent={c.accent} data-at="{c.id}/alltag">
			{@render pageCode(c, 'alltag', W.L.codeCheck)}
			<header class="head small">
				<p class="eyebrow">{c.german ? 'Lesen im Alltag' : t('Lesen im Alltag · reading the real thing')}{@render day(3)}</p>
				<h2 lang={W.lang}>{c.document.caption}</h2>
			</header>
			{@render photo(c.document.photo, '', c.document.tall ? 'wide tall' : 'wide')}
			<p class="intro">{@html rich(c.document.intro)}</p>
			<div class="flow">
				{#each c.document.tasks as ex, e (e)}<ExerciseBlock {ex} n={e + 1} german={c.german} />{/each}
			</div>
			{#if c.document.transcript}
				<div class="transcript" lang={W.lang}>
					<p class="eyebrow">{W.L.transcript}</p>
					<p class="transcript-text" class:two={c.document.transcript.length > 260}>{c.document.transcript}</p>
				</div>
			{:else}
				{@render filler(c.german ? 'Schreib jedes deutsche Wort auf, das du auf dem Foto lesen kannst, bei Nomen mit Artikel.' : t('Write down every German word you can read on the photo, with its article if it is a noun.'), c.german)}
			{/if}
			{@render fact(c.document.fact)}
			{@render foot(p + 5 + R, c)}
		</section>

		<!-- 7–8 · Practise -->
		{#each pracPages as exs, pi (pi)}
			{@const part = Math.min(pi, 1) + 1}
			{@const before = pracPages.slice(0, pi).reduce((n, x) => n + x.length, 0)}
			<section class="page {side(p + 6 + R + pi)} practise" class:coded={pages[c.id]?.[`uebungen-${part}`]} data-accent={c.accent} data-at="{c.id}/uebungen-{pi + 1}">
				{@render pageCode(c, `uebungen-${part}`, W.L.codeCheck)}
				<header class="head small">
					<p class="eyebrow">{c.german ? `Übungen · ${pi + 1} von ${pracPages.length}` : c.long && W.long ? (W.reader === 'ar' ? isolateLatin : (x: string) => x)(W.long.practise.replace('{pi}', String(pi + 1)).replace('{n}', String(pracPages.length))) : t('Übungen · practise {pi} of 2', { pi: pi + 1 })}{@render day(4)}</p>
					<h2 lang={W.lang}>{c.title}</h2>
				</header>
				<div class="flow">
					{#each exs as ex, e (e)}<ExerciseBlock {ex} n={before + e + 1} listen={(ex.listenQuiz ? audioQr[ex.listenQuiz] : null) ?? qr[c.id]?.listen ?? null} german={c.german} />{/each}
				</div>
				{#if !c.long || pi !== 1}{@render challenge(c, `uebungen-${part}`)}{/if}
				{@render filler(c.german ? (pi === 0 ? 'Such dir Wörter aus diesem Kapitel aus und schreib mit jedem einen Satz.' : 'Schreib auf, was auf diesen Seiten falsch war, und schreib es dann richtig.') : (pi === 0 ? t('Pick five words from this chapter and write one sentence with each.') : c.long && W.long ? W.long.wrong : t('Write what you got wrong on these two pages, correctly, once each.')), c.german)}
				{@render foot(p + 6 + R + pi, c)}
			</section>
		{/each}

		<!-- 9–10 · The extra spread (guided books): the words without a picture
		     and the chapter's sentences; then a look back, a text after a
		     model, and the chapter's score. Exercises 1–3 across both pages. -->
		{#if c.more}
			{@const m = c.more}
			{@const lines = scoreLines(c, W)}
			{@const max = lines.reduce((n, l) => n + l.max, 0)}
			<section class="page {side(M)} more" class:coded={pages[c.id]?.mehr} data-accent={c.accent} data-at="{c.id}/mehr">
				{@render pageCode(c, 'mehr', W.L.codeCheck)}
				<header class="head small">
					<p class="eyebrow">{c.german ? 'Mehr Wörter' : t('Mehr Wörter · more words')}{@render day(5)}</p>
					<h2 lang={W.lang}>{W.L.wordsInAction}</h2>
				</header>
				<p class="intro">{c.german ? 'Die Wörter, die kein Foto zeigen kann: was Menschen tun, wie Dinge sind, und kleine Wörter, die einen Satz zusammenhalten. Jedes Wort steht in einem Satz. Deck das Englische zu und teste dich.' : t('The words no photo can show: what people do, how things are, and the small words that hold a sentence together. Each one is at work in a sentence. Cover the English and test yourself.')}</p>
				<div class="plain-groups">
					{#each m.words as g (g.title)}
						<section>
							<h3>{g.title}</h3>
							<ul class="plain">
								{#each g.items as w (w.de)}
									<li>
										<span class="de" lang={W.lang}>{w.de}</span>{#if plural(w.pl)}{' '}<span class="pl" lang={W.lang}>({plural(w.pl)})</span>{/if} <span class="en">{w.en}</span>
										{#if w.eg}<span class="eg" lang={W.lang}>{@html rich(w.eg)}</span>{/if}
									</li>
								{/each}
							</ul>
						</section>
					{/each}
				</div>
				{#if c.words.verbs?.length}
					<p class="strip-title">{c.german ? 'Sätze zum Mitnehmen' : t('Sätze zum Mitnehmen · sentences to take away')}</p>
					<ul class="verbs">
						{#each c.words.verbs as v (v.de)}<li><b lang={W.lang}>{v.de}</b><span class="en">{v.en}</span></li>{/each}
					</ul>
				{/if}
				<div class="flow"><ExerciseBlock ex={m.use} n={1} german={c.german} /></div>
				{@render challenge(c, 'mehr')}
				{@render filler(c.german ? 'Schreib eigene Sätze mit Wörtern von dieser Seite.' : t('Write three sentences of your own with words from this page.'), c.german)}
				{@render foot(M, c)}
			</section>

			<section class="page {side(M + 1)} more" data-accent={c.accent} data-at="{c.id}/mehr-2">
				<header class="head small">
					<p class="eyebrow">{c.german ? 'Wiederholen und schreiben' : t('Wiederholen · look back and write')}{@render day(5)}</p>
					<h2 lang={W.lang}>{c.title}</h2>
				</header>
				<div class="flow"><ExerciseBlock ex={m.recall} n={2} german={c.german} /></div>
				<div class="write-task">
					<p class="strip-title">{c.german ? 'Schreiben' : t('Schreiben · write')}</p>
					<p class="intro">{@html rich(m.write.intro)}</p>
					<blockquote class="model" lang={W.lang}>
						<span class="by">{m.write.model.by}</span>
						<p>{@html rich(m.write.model.de)}</p>
						{#if m.write.model.en && !hidesEnglish(book.level, book.courseId)}<p class="model-en">{m.write.model.en}</p>{/if}
					</blockquote>
					<ExerciseBlock ex={m.write.task} n={3} german={c.german} />
					<ul class="checklist">
						<li class="lead">{c.german ? 'Lies deinen Text laut und prüf dann:' : t('Read your text aloud, then check:')}</li>
						{#each m.write.checklist as line (line)}<li><span class="box"></span><span>{@html rich(line)}</span></li>{/each}
					</ul>
				</div>
				{@render filler(c.german ? 'Deck jetzt das Muster und deinen Text zu und schreib ihn noch einmal aus dem Kopf. Schreib dann einen Satz dazu.' : t('Now cover the model and your own text, and write it once more from memory. Then add one sentence.'), c.german)}
				<div class="score">
					<p class="eyebrow">{c.german ? 'Kapitel-Check · deine Punkte' : t('Kapitel-Check · your score')}</p>
					<p class="score-row">
						{#each lines as l (l.label)}<span><b lang={W.lang}>{l.label}</b><i></i>/ {l.max}</span>{/each}
						<span class="sum"><b>{c.german ? 'Gesamt' : t('Total')}</b><i></i>/ {max}</span>
					</p>
					<p class="rule">{c.german ? `Zähl deine richtigen Antworten mit den Lösungen auf Seite ${keyPage + Math.floor(i / 2)}. ${Math.ceil(max * 0.75)} oder mehr: weiter. Weniger: Wiederhol morgen nur den Teil, in dem du die meisten Punkte verloren hast, auf Papier oder in der App, und mach dann trotzdem weiter. Wiederhol nie ein ganzes Kapitel.` : t('Count your right answers with the key on page {keyPage}. {pass} or more: go on. Fewer: tomorrow, repeat only the part where you lost the most points, on paper or in the app, then go on anyway. Never repeat a whole chapter.', { keyPage: keyPage + Math.floor(i / 2), pass: Math.ceil(max * 0.75) })}</p>
				</div>
				{@render foot(M + 1, c)}
			</section>
		{/if}

		<!-- Listen, speak, I can -->
		<section class="page {side(p + PAGES - 2)} end" data-accent={c.accent}>
			<header class="head small">
				<p class="eyebrow">{W.L.listenSpeakCan}{@render day(5)}</p>
				<h2 lang={W.lang}>{c.title}</h2>
			</header>
			<div class="codes">
				{#if qr[c.id]?.listen}
					<div class="code">
						<a class="code-qr" href={qr[c.id].listen!.url} aria-label={t('Open this code')}>{@html qr[c.id].listen!.svg}</a>
						<div><b>{W.L.listen}</b><p>{c.listen?.intro ?? t('Every recording of this chapter. Scan, listen, and do the Listen exercise again with your eyes closed.')}</p><a class="code-url" href={qr[c.id].listen!.url}>{shortUrl(qr[c.id].listen!.url)}</a></div>
					</div>
				{/if}
				{#if qr[c.id]?.speak}
					<div class="code">
						<a class="code-qr" href={qr[c.id].speak!.url} aria-label={t('Open this code')}>{@html qr[c.id].speak!.svg}</a>
						<div><b>{W.L.speak}</b><p>{c.speak?.intro ?? t('Open the code and speak with the tutor.')}</p><a class="code-url" href={qr[c.id].speak!.url}>{shortUrl(qr[c.id].speak!.url)}</a></div>
					</div>
				{/if}
				{#if qr[c.id]?.app}
					<div class="code">
						<a class="code-qr" href={qr[c.id].app!.url} aria-label={t('Open this code')}>{@html qr[c.id].app!.svg}</a>
						<div><b>{W.L.inApp}</b><p>{c.german ? 'Die Übung zu diesem Kapitel, sofort korrigiert, mit Medaillen.' : t("The chapter's exercise with instant correction and the medal ladder.")}</p><a class="code-url" href={qr[c.id].app!.url}>{shortUrl(qr[c.id].app!.url)}</a></div>
					</div>
				{/if}
			</div>
			<div class="cando">
				<p class="eyebrow">{c.german ? 'Ich kann …' : t('Ich kann … · I can')}</p>
				<ul>
					{#each c.canDo as line (line)}<li><span class="box"></span>{line}</li>{/each}
				</ul>
			</div>
			<div class="next">
				<p>{c.german ? t('Fertig? Hak ab, was du kannst. Prüf jede Seite mit ihrem Code oder mit den Lösungen auf Seite {keyPage}. Kreise ein, was falsch war, und übe es in einer Woche noch einmal.', { keyPage: keyPage + Math.floor(i / 2) }) : t('Done? Tick what you can. Check each page with its code, or with the answers on page {keyPage}. Circle what you got wrong and come back to it in a week.', { keyPage: keyPage + Math.floor(i / 2) })}</p>
				<p class="app-line"><span class="phone" aria-hidden="true"></span>{c.german ? 'Alle Übungen dieses Kapitels gibt es auch als kurze Quizze in der App: Scann einen Seiten-Code und wähl App.' : t('Every exercise of this chapter is also a short quiz in the app: scan any page code and choose App.')}</p>
				{#if pages[c.id]?.woerter}<p class="chapter-url">{c.german ? 'Das ganze Kapitel in der App' : t('The whole chapter in the app')}: <a href={pages[c.id]!.woerter!.url}>{shortUrl(pages[c.id]!.woerter!.url)}</a></p>{/if}
			</div>
			{#if W.newsletter}{@render newsCard(i, newsQr[c.id] ?? '')}{/if}
			<p class="eyebrow notes-title">{c.german ? 'Meine Notizen' : t('Meine Notizen · my notes')}</p>
			<div class="fill"><div class="fill-lines"></div></div>
			{@render foot(p + PAGES - 2, c)}
		</section>

		<!-- The chapter's picture dictionary -->
		<section class="page {side(p + PAGES - 1)} dict" data-accent={c.accent}>
			<header class="head small">
				<p class="eyebrow">{c.german ? 'Bildwörterbuch' : t('Bildwörterbuch · picture dictionary')}{@render day(5)}</p>
				<h2 lang={W.lang}>{c.title}</h2>
			</header>
			<p class="intro">{c.german ? 'Alle Wörter mit Bild aus diesem Kapitel auf einer Seite. Deck die Wörter zu und sag sie zu den Bildern. Deck die Bilder zu und zeichne sie zu den Wörtern.' : t('Every pictured word of this chapter on one page. Cover the words, say them from the pictures; cover the pictures, draw them from the words.')}</p>
			<ul class="grid big" style:--cols={guided ? dictTiles(Math.min(35, picturedWords(c, W).length)).cols : null} style:--tile={guided ? `${dictTiles(Math.min(35, picturedWords(c, W).length)).img}mm` : null}>
				{#each picturedWords(c, W).slice(0, 35) as w (w.de)}
					{@const a = article(w.de)}
					<li>
						<img src="/img/{w.image}.webp" alt="" />
						<span class="de" class:long={longWord(w.de)} lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(w.de)}</span>
						{#if plural(w.pl)}<span class="pl">{plural(w.pl)}</span>{/if}
						<span class="en">{w.en}</span>
					</li>
				{/each}
			</ul>
			{@render foot(p + PAGES - 1, c)}
		</section>
	{/each}

	<!-- Mehr lesen und hören: the level's longer texts. Left page the text (or,
	     for a listening, the questions beside the code that plays it), right
	     page the questions (or the text to read afterwards). -->
	{#each extras as x, i (x.id)}
		{@const p = extrasPage + i * 2}
		{@const listening = x.kind === 'listening'}
		<section class="page {side(p)} extra" class:coded={!!x.code}>
			{#if x.code}
				<a class="page-code" href={x.code.url}>
					{@html x.code.svg}
					<span>{listening ? W.L.listen : W.L.codeReading}</span>
				</a>
			{/if}
			<header class="head small">
				<p class="eyebrow">{listening ? W.L.extraListen : W.L.extraRead} · {i + 1}</p>
				<h2 lang={W.lang}>{x.title}</h2>
			</header>
			{#if x.photo}
				<figure class="photo band">
					<img src="{photoBase}/{x.photo}.jpg" alt="" />
				</figure>
			{:else if x.image}
				<figure class="photo band drawn"><img src="/img/{x.image}.webp" alt="" /></figure>
			{/if}
			{#if listening}
				<p class="intro" lang={W.lang}>{W.L.extraListenIntro}</p>
				{@render mcq(x)}
			{:else}
				<div class="extra-text" lang={W.lang}>
					{#each x.passage.split(/\n{2,}/) as para, j (j)}<p class:short={para.length < 60}>{para}</p>{/each}
				</div>
			{/if}
			<footer class="foot"><span class="tnum">{p}</span><span lang={W.lang}>{W.L.extrasTitle} · <i>{x.title}</i></span></footer>
		</section>
		<section class="page {side(p + 1)} extra">
			<header class="head small">
				<p class="eyebrow">{listening ? W.L.toRead : W.L.textQuestions}</p>
				<h2 lang={W.lang}>{x.title}</h2>
			</header>
			{#if listening}
				<p class="intro" lang={W.lang}>{W.L.extraReadAfterIntro}</p>
				<div class="extra-text talk" lang={W.lang}>
					{#each x.passage.split(/\n+/) as line, j (j)}
						{@const l = speakerLine(line)}
						<!-- The space is an expression: Svelte trims a bare one before the block's end, and the name ran into the line. -->
						<p>{#if l.who}<b>{l.who}</b>{' '}{/if}{l.de}</p>
					{/each}
				</div>
			{:else}
				<p class="intro" lang={W.lang}>{W.L.extraQuestionsIntro}</p>
				{@render mcq(x)}
				{@render filler(W.L.extraSummary, true)}
			{/if}
			<footer class="foot"><span class="tnum">{p + 1}</span><span lang={W.lang}>{W.L.extrasTitle} · <i>{x.title}</i></span></footer>
		</section>
	{/each}

	<!-- Key and credits -->
	{#each keyPages as chunk, k (k)}
		<section class="page {side(keyPage + k)} key">
			<header class="head small">
				<p class="eyebrow">{hidesEnglish(book.level, book.courseId) ? 'Lösungen' : t('Lösungen · the key')}</p>
				<h2>{hidesEnglish(book.level, book.courseId) ? (chunk.length ? `Lösungen · ${k + 1} von ${keyPages.length - 1}` : 'Bildnachweise') : chunk.length ? t('Answers · {k} of {keyPages}', { k: k + 1, keyPages: keyPages.length - 1 }) : t('Picture credits')}</h2>
			</header>
			<div class="keycols">
				{#each chunk as c (c.id)}
					<section>
						<h3><b>{c.n}</b> {c.title}</h3>
						{#each chapterKey(c, W) as part (part.part)}
							<h4>{part.part}</h4>
							{#each part.entries as x (x.exercise)}
								<p>
									<span class="n">{x.exercise}</span> <em>{x.title}</em> ·
									{#each x.answers as a, j (j)}{#if j}<span class="sep">&ensp;·&ensp;</span>{/if}<span lang={W.lang}>{#if a.q}<span class="q">{a.q}</span>&nbsp;{/if}<strong>{a.a}</strong></span>{/each}
									{#if x.note}<i> {x.note}</i>{/if}
									{#if x.model}<i> {t('For example:')}</i> <span class="model-key" lang={W.lang}>{x.model}</span>{/if}
								</p>
							{/each}
						{/each}
					</section>
				{/each}
			</div>
			<!-- The longer texts' answers close the last answers page, which has
			     room to spare; the credits page alone ran over in A2.1. -->
			{#if k === keyPages.length - 2 && extras.length}
				<div class="extra-key" lang={W.lang}>
					<p class="eyebrow">{W.L.extraKey}</p>
					{#each extras as x, i (x.id)}
						<p><b>{i + 1}</b> <em>{x.title}</em> · {#each x.questions as q, j (j)}{#if j}&ensp;·&ensp;{/if}{j + 1}&nbsp;<strong>{LETTERS[q.correct]}</strong>{/each}</p>
					{/each}
				</div>
			{/if}
			{#if k === keyPages.length - 1}
				<div class="credits full">
					<p class="eyebrow">{W.L.credits}</p>
					{#each [...new Set([...book.chapters.flatMap((c) => [c.opener.photo, ...c.reading.photos.map((x) => x.photo), ...c.grammar.flatMap((g) => (g.photo ? [g.photo.photo] : [])), c.document.photo]), ...extras.flatMap((x) => (x.photo ? [x.photo] : []))])] as id (id)}
						{@const line = creditLine(id, hidesEnglish(book.level, book.courseId))}
						{#if line}<p><span lang={W.lang}>{credits[id]?.title.replace(/\.[a-z]+$/i, '').replace(/_/g, ' ')}</span>: {line}.</p>{/if}
					{/each}
					<p>{hidesEnglish(book.level, book.courseId) ? 'Wortbilder: mit KI erstellt (Google Gemini) für Language Quiz. Diagramme und Gestaltung: Language Quiz.' : t('Word pictures: made with AI (Google Gemini) for Language Quiz. Diagrams and design: Language Quiz.')}</p>
				</div>

			{/if}
			<footer class="foot"><span class="tnum">{keyPage + k}</span><span>{book.title} · {book.subtitle}</span></footer>
		</section>
	{/each}
	<!-- A lined page for the reader's own notes: it also keeps the last two
	     pages a facing spread (Instagram left, newsletter right) and the back
	     cover a left-hand page. -->
	<section class="page {side(keyPage + keyPages.length)} notes-page">
		<header class="head small">
			<p class="eyebrow">{hidesEnglish(book.level, book.courseId) ? 'Notizen' : t('Notizen · notes')}</p>
			<h2 lang={W.lang}>{W.L.myNotes}</h2>
		</header>
		<div class="notes-lines" aria-hidden="true"></div>
		<footer class="foot"><span class="tnum">{keyPage + keyPages.length}</span><span>{book.title} · {book.subtitle}</span></footer>
	</section>
	<!-- Instagram, on a page of its own: where new books, new editions and
	     new things on the site show first, and a bit of German every day.
	     Its facing page is the newsletter. The phone is drawn, not a photo,
	     in the Reels' own night blue and gold. -->
	{#if W.newsletter}
		<!-- news:begin -->
		{@const de = hidesEnglish(book.level, book.courseId)}
		{@const post = bookInstaPost(book.level)}
		<!-- The account's posts teach German: another course's book shows its own cover in the phone instead. -->
		{@const own = W.lang === 'de' ? null : bookEntry(W.course, book.level)}
		<section class="page {side(keyPage + keyPages.length + 1)} insta-page">
			<p class="ip-kick"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" class="dot" /></svg> Instagram · @language.quiz</p>
			<h2>{de ? 'Sieh, was neu ist. Lern etwas Neues.' : t("See what's new. Learn something new.")}</h2>
			<p class="ip-lede">{de ? 'Auf Instagram zeigen wir zuerst, was es Neues gibt: neue Bücher, neue Ausgaben von diesem Buch, neue Übungen und Texte auf der Website. Und jeden Tag ein kurzes Stück Deutsch, das hängen bleibt.' : t("On Instagram we show first what's new: new books, new editions of this one, new exercises and texts on the site. And every day, one short bit of German that sticks.")}</p>
			<div class="ip-mid">
				<!-- A real post, as it went out: a different one per level (domain/bookInsta). -->
				<figure class="ip-shot">
					<div class="ip-phone" class:square={post.square && !own} aria-hidden="true">
						{#if own}
							<img class="ip-own" src={bookCover(own, 'es')} alt="" width="640" height="905" />
						{:else if post.square}
							<span class="ip-feedhead"><span class="ip-avatar">Q</span> language.quiz</span>
							<img src={bookInstaImage(post)} alt="" width="720" height="720" />
							<span class="ip-feedfoot">♡ &nbsp;💬 &nbsp;➤<span>🔖</span></span>
						{:else}
							<img src={bookInstaImage(post)} alt="" width="720" height="1280" />
						{/if}
						<span class="ip-notch"></span>
					</div>
					{#if post.credit && !own}<figcaption>{de ? 'Foto' : t('Photo')}: {post.credit}, Wikimedia Commons</figcaption>{/if}
				</figure>
				<ul class="ip-list">
					{#each [
						['📚', de ? 'Neue Bücher' : t('New books'), de ? 'Das nächste Buch, sobald es da ist.' : t('The next book, the day it is out.')],
						['✏️', de ? 'Neue Ausgaben' : t('New editions'), de ? 'Wenn dieses Buch korrigiert wird oder wächst.' : t('When this book is corrected or grows.')],
						['✨', de ? 'Neu auf der Website' : t('New on the site'), de ? 'Übungen, Lese- und Hörtexte, Spiele.' : t('Exercises, reading and listening texts, games.')],
						['💡', de ? 'Jeden Tag ein Wort' : t('A word every day'), de ? 'Kurz, lustig, und du vergisst es nicht.' : t('Short, funny, and you will not forget it.')]
					] as [icon, head, line] (head)}
						<li><span class="ip-ico" aria-hidden="true">{icon}</span><b>{head}</b><span>{line}</span></li>
					{/each}
				</ul>
			</div>
			<a class="ip-cta" href={INSTAGRAM}>
				<span class="ip-qr">{@html instaQr}</span>
				<span class="ip-go">
					<span class="ip-free">{de ? 'Gratis' : t('Free')}</span>
					<b>{de ? 'Folge @language.quiz' : t('Follow {handle}', { handle: '@language.quiz' })}</b>
					<span class="ip-url">instagram.com/language.quiz</span>
					<small>{de ? 'Scann den Code mit der Handykamera.' : t('Scan the code with your phone camera.')}</small>
				</span>
			</a>
		</section>
		<!-- news:end -->
	{:else}
		{@render notesPage(keyPage + keyPages.length + 1)}
	{/if}
	<!-- The last page before the back cover: the reader has just finished the
	     book, and this whole sheet asks for one thing. All four figures, the
	     reasons in a line each, one big code. -->
	{#if W.newsletter}
		<!-- news:begin -->
		{@const de = hidesEnglish(book.level, book.courseId)}
		{@const href = newsUrl(pdf ? 'pdf' : 'reader', book.level, 'end', W.course)}
		<section class="page {side(keyPage + keyPages.length + 2)} news-page">
			<p class="np-kick">{de ? `Geschafft! · ${book.level} ist fertig` : t('Geschafft! · You finished {level}', { level: book.level })}</p>
			<h2>{de ? 'Hör hier nicht auf.' : t("Don't stop here.")}</h2>
			<p class="np-lede">{de ? 'Dein Deutsch fängt gerade erst an. Jede Woche kommt bei uns etwas Neues dazu, und alles ist kostenlos. Eine kurze E-Mail sagt dir, was neu ist.' : t('Your German is just getting started. Every week we add something new, and all of it is free. One short email tells you what arrived.')}</p>
			<ul class="np-why">
				{#each [
					['weekly', de ? 'Jede Woche Neues' : t('New every week'), de ? 'Bücher, Übungen, Lese- und Hörtexte.' : t('Books, exercises, reading and listening texts.')],
					['books', de ? 'Jedes neue Buch' : t('Every new book'), de ? 'Der Link kommt direkt in dein Postfach.' : t('The download link, straight to your inbox.')],
					['edition', de ? 'Bessere Ausgaben' : t('Better editions'), de ? 'Dieses Buch wird korrigiert und erweitert. Hol dir die neue Ausgabe.' : t('This book gets corrected and extended. Get the new version.')],
					['engaged', de ? 'Ein Grund dranzubleiben' : t('A reason to keep going'), de ? 'Wer dranbleibt, lernt mehr.' : t('Learners who keep going learn more.')]
				] as [id, head, line] (id)}
					<li>
						<span class="news-art {id}">
							<span class="disc"><img src="/img/news/news_{id}.webp" alt="" /></span>
							<img class="out" src="/img/news/news_{id}.webp" alt="" />
						</span>
						<b>{head}</b>
						<span>{line}</span>
					</li>
				{/each}
			</ul>
			<div class="np-cta">
				<a class="np-qr" {href} aria-label="languagequiz.org/newsletter">{@html newsQr.end ?? ''}</a>
				<div class="np-go">
					<span class="np-free">{de ? 'Gratis' : t('Free')}</span>
					<a class="np-big" {href}>{de ? 'Newsletter abonnieren' : t('Subscribe to the newsletter')}</a>
					<a class="np-url" {href}>languagequiz.org/newsletter</a>
					<p>{de ? 'Scann den Code oder tipp die Adresse ein. ' + NEWS_TERMS.de : t('Scan the code or type the address.') + ' ' + t(NEWS_TERMS.en)}</p>
				</div>
				<!-- Instagram has the facing page to itself. -->
			</div>
		</section>
		<!-- news:end -->
	{:else}
		{@render notesPage(keyPage + keyPages.length + 2)}
	{/if}
	<!-- back cover -->
	<section class="page left back">{@render backCover()}</section>
{/if}
</div>
</div>

<style>
	.book2 {
		--serif: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		--sans: 'Inter Variable', Inter, ui-sans-serif, system-ui, sans-serif;
		--navy: #1f3a5f;
		--ink: #24262b;
		--muted: #5f5a52;
		--rule: #cfc8bb;
		--paper: #fbf8f3;
		--accent: #c9683b;
		--accent-tint: #fbefe8;
		/* Small accent-coloured text needs 4.5:1 on the paper; the bright
		   --accent stays for borders, large type and decoration. */
		--accent-ink: #a24c26;
		--der: #1f5aa6;
		--die: #b8322e;
		--das: #2f7d4f;
		display: grid;
		justify-content: center;
		gap: 8mm;
		padding: 8mm 0 16mm;
		color: var(--ink);
		font-family: var(--sans);
		font-size: 10.5pt;
		line-height: 1.4;
		-webkit-print-color-adjust: exact;
		print-color-adjust: exact;
		/* A phone must not blow the type up in a zoomed-out page (it overflowed the fitted pages). */
		-webkit-text-size-adjust: 100%;
		text-size-adjust: 100%;
	}
	/* Wider than the screen when zoomed in: start at the left edge, never cut it off. */
	.book2 { justify-content: safe center; }
	/* The frame is the book's room on screen, centred; at a scale other than
	   100% it is sized to the scaled book and the book, at full A4, is shrunk
	   into it from the top left corner. */
	.book2-frame { width: fit-content; margin-inline: auto; }
	.book2-frame > .book2:not(.wrap) { width: max-content; }
	.book2-frame.framed { position: relative; margin-inline: auto; }
	/* Physical left: the paper runs left to right in every language. */
	.book2-frame.framed > .book2 { position: absolute; top: 0; left: 0; transform-origin: 0 0; }
	/* Facing pages: a left page in the first column, a right page in the second.
	   The cover (a right page) stands alone, then two by two, as the book opens. */
	.book2.spread { grid-template-columns: 210mm 210mm; column-gap: 0; }
	.book2.spread > .page.left { grid-column: 1; }
	.book2.spread > .page.right { grid-column: 2; }

	[data-accent='terracotta'] { --accent: #c9683b; --accent-tint: #fbefe8; --accent-ink: #a24c26; }
	[data-accent='mustard'] { --accent: #b9842a; --accent-tint: #fbf3df; --accent-ink: #836215; }
	[data-accent='sage'] { --accent: #5f8064; --accent-tint: #eef3ee; --accent-ink: #44614a; }
	[data-accent='blue'] { --accent: #3b6ea5; --accent-tint: #e9f0f8; --accent-ink: #30597f; }

	.page {
		position: relative;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		width: 210mm;
		/* app.css's .page (the app's 46rem column) must not narrow the sheet to 195 mm. */
		max-width: none;
		margin: 0;
		height: 297mm;
		overflow: hidden;
		padding: 14mm 18mm 18mm 22mm;
		background: #fff;
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 8px 28px rgb(0 0 0 / 0.07);
	}
	.page.left { padding: 14mm 22mm 18mm 18mm; }

	/* The fore-edge tab: the chapter's colour on the outer edge of every page. */
	.page::before {
		content: '';
		position: absolute;
		top: 40mm;
		bottom: 40mm;
		right: 0;
		width: 3mm;
		background: var(--accent);
	}
	.page.left::before { right: auto; left: 0; }

	.foot {
		position: absolute;
		bottom: 9mm;
		left: 22mm;
		right: 18mm;
		/* The folio sits on the outer edge whatever the language. */
		direction: ltr;
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding-top: 2mm;
		border-top: 0.25mm solid var(--rule);
		font-size: 7.5pt;
		color: var(--muted);
	}
	.foot .tnum { order: 2; font-size: 9pt; font-weight: 800; color: var(--navy); }
	/* The edition, beside the folio: small, and the same on every page. */
	.foot .tnum::before { content: var(--ed); margin-right: 2.5mm; font-size: 6pt; font-weight: 500; letter-spacing: 0.04em; color: var(--muted); }
	.left .foot .tnum::before { content: none; }
	.left .foot .tnum::after { content: var(--ed); margin-left: 2.5mm; font-size: 6pt; font-weight: 500; letter-spacing: 0.04em; color: var(--muted); }
	.left .foot { left: 18mm; right: 22mm; }
	.left .foot .tnum { order: 0; }

	.eyebrow {
		margin: 0;
		font-size: 7.5pt;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}
	h2 {
		margin: 0.5mm 0 0;
		font-family: var(--serif);
		font-size: 24pt;
		line-height: 1.05;
		color: var(--navy);
	}
	.head { display: flex; gap: 5mm; align-items: flex-start; margin-bottom: 4mm; }
	/* The page's code, top right of the head, the title kept clear of it. */
	.page-code {
		position: absolute;
		top: 11mm;
		inset-inline-end: 18mm;
		z-index: 2;
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 17mm;
		color: var(--muted);
		text-decoration: none;
	}
	.left .page-code { inset-inline-end: 22mm; }
	/* Right to left the code moves to the other top corner, so it takes that
	   side's margin: the gutter's 22 mm on a right page, the outer 18 mm on a left. */
	.page-code:dir(rtl) { inset-inline-end: 22mm; }
	.left .page-code:dir(rtl) { inset-inline-end: 18mm; }
	.page-code :global(svg) { display: block; width: 15mm; height: 15mm; }
	.page-code span { margin-top: 0.3mm; font-size: 5.5pt; font-weight: 700; line-height: 1.15; text-align: center; letter-spacing: 0.02em; white-space: nowrap; }
	.coded .head.small, .coded > .intro { padding-inline-end: 20mm; }
	/* The page's content starts below the code, so a floated photo never covers its label. */
	.grammar.coded .head.small, .document.coded .head.small { min-height: 19mm; box-sizing: border-box; }
	.chapter-url { margin: 1.5mm 0 0; font-size: 8pt; color: var(--muted); }
	.chapter-url a { color: var(--navy); font-weight: 700; text-decoration: none; }
	/* On the words page the code sits on a white tile over the photo. */
	.words .page-code { top: 10mm; padding: 1.5mm 1mm 1mm; border-radius: 1.5mm; background: #fff; box-shadow: 0 0.5mm 2mm rgb(0 0 0 / 0.25); }
	.head.small { display: block; margin-bottom: 3mm; }
	.head.small h2 { font-size: 19pt; }
	.head .num {
		font-family: var(--serif);
		font-size: 44pt;
		line-height: 0.9;
		font-weight: 700;
		color: var(--accent);
	}
	.sub { margin: 1mm 0 0; font-size: 10pt; color: var(--muted); }
	.intro { margin: 0 0 3mm; font-size: 10pt; color: var(--muted); max-width: 150mm; }
	.flow { display: flex; flex-direction: column; gap: 3mm; }

	/* -- the print wrap: back + spine + front, KDP's 3.175 mm bleed all round ------------- */
	.sheet { --bleed: 3.175mm; position: relative; display: grid; grid-template-columns: calc(210mm + var(--bleed)) var(--spine) calc(210mm + var(--bleed)); width: calc(420mm + var(--spine) + 2 * var(--bleed)); height: calc(297mm + 2 * var(--bleed)); background: var(--accent); overflow: hidden; }
	.spine { display: flex; flex-direction: column; justify-content: space-between; align-items: center; padding: calc(10mm + var(--bleed)) 0; background: var(--accent); color: #fff; writing-mode: vertical-rl; }
	.spine span { font-family: var(--serif); font-size: 11pt; font-weight: 700; }
	.spine b { font-size: 7pt; letter-spacing: 0.08em; }
	.wrap { padding: 0; display: block; }

	.back h2 { margin: 2mm 0 3mm; font-size: 30pt; }

	/* -- the covers -----------------------------------------------------------
	   One front and one back, drawn on a 210 x 297 mm trim box: the PDF's first
	   and last pages, and the two halves of the print wrap. */
	.cover, .back { padding: 0; }
	.cover::before, .back::before { display: none; }
	.half { position: relative; overflow: hidden; }
	.backhalf { background: var(--navy); }
	.trim { position: absolute; top: var(--bleed); width: 210mm; height: 297mm; }
	.backhalf .trim { left: var(--bleed); }
	.fronthalf .trim { left: 0; }

	.fc { position: absolute; inset: 0; overflow: hidden; }
	.half .fc { overflow: visible; }
	/* The words page's crop of the panorama, so the pins sit on their things. */
	.fc-photo { position: absolute; top: 0; left: -210mm; width: 420mm; height: 297mm; object-fit: cover; }
	.half .fc-photo { top: calc(-1 * var(--bleed)); height: calc(297mm + 2 * var(--bleed)); width: calc(420mm + 2 * var(--bleed)); }
	.fc-shade { position: absolute; inset: 0 0 auto; height: 40mm; background: linear-gradient(rgb(0 0 0 / 0.5), transparent); }
	.fc-brand { position: absolute; top: 10mm; left: 14mm; right: 14mm; display: flex; align-items: center; gap: 2.5mm; color: #fff; font-size: 9pt; letter-spacing: 0.02em; text-shadow: 0 1px 3px rgb(0 0 0 / 0.5); }
	.fc-brand img { width: 9mm; height: 9mm; border-radius: 2mm; box-shadow: 0 1mm 3mm rgb(0 0 0 / 0.3); }
	.fc .pin .tag { box-shadow: 0 1mm 3mm rgb(0 0 0 / 0.35); }
	.fc .pin .de { font-size: 11pt; }
	.fc .pin .meta { font-size: 7.5pt; }
	.fc-plate { position: absolute; left: 0; right: 0; bottom: 0; height: 96mm; box-sizing: border-box; padding: 13mm 18mm 0 18mm; background: var(--paper); border-top: 3mm solid var(--accent); }
	.half .fc-plate { bottom: calc(-1 * var(--bleed)); height: calc(96mm + var(--bleed)); padding-right: calc(18mm + var(--bleed)); }
	.fc h1 { margin: 0; font-family: var(--serif); font-size: 66pt; line-height: 0.95; letter-spacing: -0.01em; color: var(--navy); }
	.fc-sub { margin: 1.5mm 0 0; font-family: var(--serif); font-size: 26pt; font-style: italic; line-height: 1.1; color: var(--accent); }
	.fc-blurb { margin: 6mm 0 0; max-width: 125mm; font-size: 10.5pt; line-height: 1.45; color: var(--ink); }
	.fc-route { margin: 6mm 0 0; padding-top: 3mm; border-top: 0.3mm solid var(--rule); font-size: 8.5pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--navy); }
	.fc-route i { margin: 0 2.2mm; font-style: normal; color: var(--accent); }
	.fc-site { position: absolute; right: 18mm; bottom: 10mm; margin: 0; font-size: 9pt; font-weight: 800; color: var(--navy); }
	.half .fc-site { right: calc(18mm + var(--bleed)); bottom: calc(10mm + var(--bleed)); }
	/* The level as a sticker on the panel's edge. */
	.fc-badge { position: absolute; right: 16mm; top: -24mm; width: 40mm; height: 40mm; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1mm; background: var(--accent-ink); color: #fff; transform: rotate(-8deg); box-shadow: 0 2mm 6mm rgb(0 0 0 / 0.3); border: 1.2mm solid var(--paper); text-align: center; }
	.half .fc-badge { right: calc(16mm + var(--bleed)); }
	.fc-route .nb { white-space: nowrap; }
	.fc-badge b { font-family: var(--serif); font-size: 30pt; line-height: 1; }
	.fc-badge span { max-width: 28mm; font-size: 7pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; line-height: 1.2; }

	.bc { position: absolute; inset: 0; box-sizing: border-box; display: flex; flex-direction: column; padding: 16mm 18mm 14mm; background: var(--navy); color: #f3eee6; }
	.half .bc { inset: calc(-1 * var(--bleed)); padding: calc(16mm + var(--bleed)) calc(18mm + var(--bleed)) calc(14mm + var(--bleed)); }
	.bc-kicker { margin: 0; font-size: 8pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #e9a27c; }
	.bc h2 { margin: 2mm 0 0; font-family: var(--serif); font-size: 32pt; line-height: 1.05; color: #fff; }
	.bc-lede { margin: 3.5mm 0 0; font-family: var(--serif); font-size: 11.5pt; line-height: 1.45; color: #e6e0d6; }
	.bc-places { list-style: none; margin: 6mm 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.5mm 3mm; }
	.bc-places li { position: relative; }
	.bc-places img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 1.2mm; }
	.bc-places .n { position: absolute; top: 1.2mm; left: 1.2mm; min-width: 5mm; padding: 0.3mm 1mm; border-radius: 1mm; background: var(--navy); color: #fff; font-family: var(--serif); font-size: 8pt; font-weight: 700; text-align: center; }
	.bc-places .w { display: block; margin-top: 1mm; font-size: 7pt; line-height: 1.25; color: #d9d2c6; }
	.bc-can { margin-top: 5mm; padding: 4mm 0 3mm; border-top: 0.3mm solid rgb(255 255 255 / 0.25); border-bottom: 0.3mm solid rgb(255 255 255 / 0.25); }
	.bc-can-title { margin: 0 0 2mm; font-size: 8pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #e9a27c; }
	.bc-can ul { list-style: none; margin: 0; padding: 0; columns: 2; column-gap: 8mm; font-size: 8.8pt; line-height: 1.35; color: #f3eee6; }
	.bc-can li { position: relative; padding-inline-start: 4.5mm; margin-bottom: 1.2mm; break-inside: avoid; }
	.bc-can li::before { content: '✓'; position: absolute; inset-inline-start: 0; color: #e9a27c; font-weight: 800; }
	.bc-points { margin-top: 5mm; columns: 2; column-gap: 8mm; font-size: 9pt; line-height: 1.45; color: #e6e0d6; }
	.bc-points p { margin: 0 0 2.8mm; break-inside: avoid; }
	.bc-points b { color: #fff; }
	/* Bottom right stays clear: KDP prints its barcode there (2 x 1.2 in). */
	.bc-foot { margin-top: auto; padding-top: 3mm; display: flex; align-items: center; gap: 4mm; max-width: 110mm; }
	.bc-qr { flex: none; width: 22mm; height: 22mm; padding: 1mm; background: #fff; border-radius: 1.2mm; }
	.bc-qr :global(svg) { display: block; width: 100%; height: 100%; }
	.bc-site { display: flex; align-items: center; gap: 2.5mm; font-size: 9pt; line-height: 1.35; color: #e6e0d6; }
	.bc-site b { color: #fff; font-size: 10.5pt; }
	.bc-site img { width: 9mm; height: 9mm; border-radius: 2mm; }

	/* -- cover, how, contents ------------------------------------------------ */
	.cover h1 { margin: 2mm 0 0; font-family: var(--serif); font-size: 52pt; line-height: 1; color: var(--navy); }
	.how-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; font-size: 9.5pt; line-height: 1.45; }
	.how-cols p { margin: 0 0 2.5mm; }
	.pages { margin: 0 0 3mm; padding-inline-start: 5mm; }
	.pages li { margin-bottom: 1.2mm; }
	.name { margin-top: 8mm !important; font-family: var(--serif); font-size: 12pt; color: var(--navy); }
	.name span { display: inline-block; width: 60mm; border-bottom: 0.3mm solid var(--navy); }
	.toc { list-style: none; margin: 2mm 0 0; padding: 0; }
	.toc li { display: grid; grid-template-columns: 12mm 1fr 12mm; align-items: baseline; gap: 3mm; padding: 1.7mm 0; border-bottom: 0.25mm solid var(--rule); }
	.toc .no { font-family: var(--serif); font-size: 18pt; font-weight: 700; color: var(--accent); }
	.toc .t b { font-family: var(--serif); font-size: 13pt; color: var(--navy); }
	.toc .t small { display: block; font-size: 8.5pt; color: var(--muted); }
	.toc .t i { display: block; font-size: 7.5pt; font-style: normal; letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent-ink); margin-top: 0.5mm; }
	.toc .pg { text-align: end; font-weight: 800; color: var(--navy); }
	/* The contents head's "page" word is one word in every language: never broken in two (СТОРІН / КА). */
	.toc-head .pg { white-space: nowrap; }
	.toc .key-line .no { color: var(--navy); }

	/* -- words first --------------------------------------------------------- */
	.words { padding: 0; }
	.words::before { display: none; }
	.words .eyebrow.onphoto { position: absolute; top: 8mm; inset-inline-start: 10mm; padding: 1mm 2.5mm; background: var(--navy); color: #fff; border-radius: 1mm; }
	.pin { position: absolute; display: flex; align-items: center; gap: 1.2mm; transform: translate(-1.6mm, -50%); }
	.pin.left { flex-direction: row-reverse; transform: translate(calc(-100% + 1.6mm), -50%); }
	.pin:dir(rtl) { flex-direction: row-reverse; }
	.pin.left:dir(rtl) { flex-direction: row; }
	.pin .dot { width: 3.2mm; height: 3.2mm; border-radius: 50%; background: var(--accent); border: 0.5mm solid #fff; box-shadow: 0 0 0 0.3mm var(--navy); flex: none; }
	.pin .tag { display: flex; flex-direction: column; padding: 1mm 2.2mm 1.2mm; background: rgb(255 255 255 / 0.93); border-radius: 1.2mm; box-shadow: 0 0.6mm 2mm rgb(0 0 0 / 0.28); line-height: 1.15; white-space: nowrap; }
	.pin .de { font-size: 9.5pt; font-weight: 800; color: var(--navy); }
	.pin .meta { font-size: 6.6pt; color: var(--muted); }
	.strip { position: absolute; left: 10mm; right: 14mm; bottom: 16mm; padding: 3.5mm 4mm 3mm; background: rgb(251 248 243 / 0.95); border-radius: 2mm; box-shadow: 0 2mm 8mm rgb(0 0 0 / 0.2); }
	.strip-title { margin: 0 0 1.2mm; padding-top: 1.5mm; border-top: 0.3mm solid var(--accent); font-size: 7.5pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-ink); }
	.words .foot { left: 10mm; right: 14mm; border-top: 0; color: transparent; }
	/* On the photo the folio and the edition sit on a navy label, like the eyebrow at the top: bare white text vanished on bright photos. */
	.words .foot .tnum { color: #fff; background: var(--navy); padding: 0.7mm 2.2mm; border-radius: 1mm; }
	.words .foot .tnum::before, .words .foot .tnum::after { color: rgb(255 255 255 / 0.8); }
	.plate-cols { display: grid; grid-template-columns: 1.3fr 1fr; gap: 6mm; align-items: end; margin-bottom: 2.5mm; }
	.phrases { list-style: none; margin: 0; padding: 0; font-size: 8.5pt; line-height: 1.3; columns: 1; }
	.phrases .en { color: var(--muted); font-size: 7.5pt; }
	.phrases li { border-inline-start: 0.4mm solid var(--accent); padding-inline-start: 2mm; margin-bottom: 0.6mm; }
	.grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(var(--cols, 6), 1fr);
		gap: 1.4mm 2mm;
	}
	/* One long word must break inside its column, not run off the page. */
	.grid li { min-width: 0; }
	.grid .de { overflow-wrap: normal; hyphens: auto; }
	/* A compound too long for its tile (Schraubenzieher) is set a size down rather than cut. */
	.grid .de.long { font-size: 7.3pt; letter-spacing: -0.01em; }
	.grid.big .de.long { font-size: 8.4pt; }
	.grid li { display: flex; flex-direction: column; align-items: center; text-align: center; font-size: 8.5pt; line-height: 1.2; }
	/* The tile is the pictures' own cream: the cut-out ones (taxi, hotel) stood on white among them. */
	.grid img { width: var(--tile, 12mm); height: var(--tile, 12mm); object-fit: contain; margin-bottom: 0.8mm; background: #fbf5e4; border-radius: 2mm; }
	.grid .de { font-weight: 700; color: var(--ink); }
	.grid .pl { font-size: 7pt; color: var(--muted); }
	.grid .en { font-size: 7.5pt; color: var(--muted); }
	.wordlist {
		list-style: none;
		margin: 2.5mm 0 0;
		padding: 2mm 0 0;
		border-top: 0.2mm dashed var(--line, #ccc);
		columns: 3;
		column-gap: 5mm;
		font-size: 8.5pt;
		line-height: 1.25;
	}
	.wordlist li { break-inside: avoid; margin-bottom: 1mm; }
	.wordlist .de { font-weight: 700; color: var(--ink); }
	.wordlist .pl { font-size: 7pt; color: var(--muted); }
	.wordlist .en { display: block; font-size: 7.5pt; color: var(--muted); }
	.art.der { color: var(--der); }
	.art.die { color: var(--die); }
	.art.das { color: var(--das); }
	/* Guided books: the day a page belongs to, the opener's plan, the contents' boxes. */
	.day { display: inline-block; margin-inline-start: 2.5mm; padding: 0.2mm 1.8mm; border: 0.25mm solid currentColor; border-radius: 3mm; font-size: 6.5pt; letter-spacing: 0.06em; white-space: nowrap; vertical-align: 0.2mm; opacity: 0.85; }
	.path { display: flex; flex-wrap: wrap; align-items: center; gap: 1mm 4mm; margin: 0 0 2.5mm; font-size: 8pt; color: var(--muted); }
	.path b { flex-basis: 100%; color: var(--navy); font-size: 8pt; }
	.path > span { display: inline-flex; align-items: center; gap: 1.2mm; white-space: nowrap; }
	.path i, .toc .days i { display: inline-block; width: 3.4mm; height: 3.4mm; border: 0.3mm solid var(--navy); border-radius: 0.7mm; background: #fff; }
	.path em { font-style: normal; font-weight: 800; color: var(--accent-ink); }
	.path small { font-size: 7pt; }
	.cap-en { margin: 0.6mm 0 0; font-size: 7.5pt; color: var(--muted); }
	.qs small { display: block; font-size: 7.5pt; color: var(--muted); }
	.toc-plan { margin: 0 0 2mm; font-size: 9.5pt; color: var(--muted); max-width: 150mm; }
	.toc.guided li { grid-template-columns: 12mm 1fr auto 12mm; }
	.toc.guided .pg { grid-column: 4; }
	.toc .days { display: grid; grid-template-columns: repeat(5, 15.5mm); align-self: center; text-align: center; }
	.toc .days i { width: 4.8mm; height: 4.8mm; vertical-align: middle; }
	.toc .toc-head { align-items: end; padding-bottom: 1mm; border-bottom: 0.5mm solid var(--navy); font-size: 6.8pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--navy); }
	.toc .toc-head .days b { display: block; }
	.toc .toc-head .days small { display: block; font-size: 6.5pt; font-weight: 500; letter-spacing: 0; text-transform: none; line-height: 1.15; color: var(--muted); }
	/* The extra spread. */
	.plain-groups { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-bottom: 3mm; }
	.plain-groups h3 { margin: 0 0 1.2mm; padding-bottom: 0.8mm; border-bottom: 0.3mm solid var(--accent); font-size: 7.5pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-ink); }
	.plain { list-style: none; margin: 0; padding: 0; font-size: 9pt; line-height: 1.25; }
	.plain li { margin-bottom: 1.5mm; break-inside: avoid; }
	.plain .de { font-weight: 700; color: var(--ink); }
	.plain .pl { font-size: 0.85em; color: var(--muted); }
	.plain .en { font-size: 8pt; color: var(--muted); }
	.plain .eg { display: block; font-family: var(--serif); font-size: 8.8pt; color: var(--navy); }
	.more .verbs { margin-bottom: 3.5mm; }
	.write-task { margin-top: 3mm; }
	.write-task .intro { margin-bottom: 2mm; font-size: 9.5pt; }
	.model { margin: 0 0 2.5mm; padding: 2.5mm 4mm; background: var(--accent-tint); border-inline-start: 0.8mm solid var(--accent); border-radius: 0 2mm 2mm 0; }
	.model .by { display: block; font-size: 7pt; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-ink); }
	.model p { margin: 0.6mm 0 0; font-family: var(--serif); font-size: 10.5pt; line-height: 1.4; color: var(--navy); white-space: pre-line; }
	.checklist { list-style: none; display: flex; flex-wrap: wrap; gap: 1mm 5mm; margin: 2mm 0 0; padding: 0; font-size: 8.5pt; color: var(--muted); }
	.checklist li { display: inline-flex; align-items: center; gap: 1.5mm; }
	.checklist .lead { flex-basis: 100%; font-weight: 700; color: var(--navy); }
	.checklist .box { display: inline-block; flex: none; width: 3.2mm; height: 3.2mm; border: 0.3mm solid var(--navy); border-radius: 0.7mm; background: #fff; }
	.score { margin-top: 3mm; padding: 3mm 4mm; border: 0.4mm solid var(--navy); border-radius: 2mm; }
	.score-row { display: flex; flex-wrap: wrap; gap: 1.5mm 6mm; margin: 1.5mm 0; font-size: 9pt; }
	.score-row span { display: inline-flex; align-items: baseline; gap: 1.5mm; white-space: nowrap; }
	.score-row i { display: inline-block; width: 9mm; border-bottom: 0.3mm solid var(--navy); }
	.score-row .sum { font-weight: 800; color: var(--accent-ink); }
	.score .rule { margin: 0; font-size: 8.5pt; color: var(--muted); }
	.model-key { color: var(--ink); }
	.verbs { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5mm 4mm; font-size: 8.5pt; }
	.verbs li { display: flex; flex-direction: column; border-inline-start: 0.4mm solid var(--accent); padding-inline-start: 2mm; }
	.verbs .en { color: var(--muted); font-size: 7.5pt; }

	/* -- opener ------------------------------------------------------------- */
	.opener { padding: 0; }
	.opener::before { display: none; }
	/* The panorama: one photo across the spread, each page showing its half. */
	.bleed.pano { position: absolute; top: 0; height: 297mm; width: 420mm; object-fit: cover; }
	.bleed.pano.left { left: 0; }
	.bleed.pano.right { left: -210mm; }
	.opener .bleed { height: 297mm; clip-path: inset(0 0 var(--plate, 126mm) 0); }
	.opener .plate {
		position: absolute;
		left: 0; right: 0; bottom: 0;
		height: var(--plate, 126mm);
		padding: 5mm 22mm 5mm 18mm;
		background: var(--paper);
		border-top: 3mm solid var(--accent);
	}
	.opener .num { position: absolute; left: 18mm; top: -22mm; font-family: var(--serif); font-size: 60pt; font-weight: 700; color: #fff; text-shadow: 0 1px 6px rgb(0 0 0 / 0.5); }
	.opener h2 { font-size: 26pt; }
	.opener .world { margin: 0.5mm 0 2mm; font-size: 9pt; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: var(--accent-ink); }
	.opener .cap { margin: 0; font-family: var(--serif); font-size: 10.5pt; color: var(--ink); }
	.qs { margin: 0; padding-inline-start: 5mm; font-size: 10pt; }
	.qs li { margin-bottom: 0.8mm; }
	.fact.onplate { position: absolute; right: 22mm; bottom: 8mm; width: 56mm; margin: 0; }

	/* -- reading ------------------------------------------------------------ */
	.read-cols { display: grid; grid-template-columns: 1fr 46mm; gap: 5mm; margin-bottom: 2mm; }
	.dialogue { font-family: var(--serif); font-size: 10pt; line-height: 1.3; }
	.dialogue p { margin: 0 0 0.9mm; display: grid; grid-template-columns: 22mm 1fr; gap: 2mm; }
	.dialogue.long-names p { grid-template-columns: 31mm 1fr; }
	.dialogue p.prose { display: block; margin-bottom: 2.2mm; }
	.dialogue b { font-family: var(--sans); font-size: 8pt; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: var(--accent-ink); padding-top: 0.8mm; }
	.dialogue p.a b { color: var(--navy); }
	.side-photos { display: flex; flex-direction: column; gap: 3mm; }
	.reading .en { margin: 0 0 2mm; font-size: 6.8pt; color: var(--muted); line-height: 1.25; }
	.reading .en b { color: var(--navy); }
	/* A long chapter's reading has the page to itself, so it is set larger; the translation
	   and the tasks are on the facing page, the translation in two columns at a readable size. */
	.reading.long-text .dialogue { font-size: 11pt; line-height: 1.4; }
	.reading.long-text .dialogue p { margin-bottom: 1.6mm; }
	.reading.after .en { columns: 2; column-gap: 7mm; margin-bottom: 5mm; font-size: 8pt; line-height: 1.35; }
	.reading.after > .fact { margin-top: auto; }

	/* -- photos --------------------------------------------------------------- */
	.photo { margin: 0; }
	.photo img { display: block; width: 100%; border: 0.3mm solid var(--navy); border-radius: 1mm; }
	.photo figcaption { margin-top: 1mm; font-size: 7.5pt; color: var(--muted); font-style: italic; }
	.photo.small img { aspect-ratio: 4 / 3; object-fit: cover; }
	.photo.wide img { aspect-ratio: 3 / 2; object-fit: cover; max-height: 94mm; }
	.photo.wide { margin-bottom: 3mm; }

	/* Mehr lesen und hören: a long text set in two columns under a low photo. */
	.photo.band { margin-bottom: 4mm; }
	/* The page code keeps its size when a full page is zoomed, and its label then sat on the photo's corner. */
	.extra.coded .photo.band { margin-top: 4mm; }
	.extra.coded .photo.band img { aspect-ratio: 10 / 3; }
	.photo.band img { aspect-ratio: 3 / 1; object-fit: cover; }
	.photo.band.drawn img { aspect-ratio: 3 / 1; object-fit: contain; background: #fbf5e6; }
	.extra-text { columns: 2; column-gap: 7mm; font-family: var(--serif); font-size: 9.6pt; line-height: 1.36; hyphens: auto; }
	.extra-text p { margin: 0 0 2.2mm; }
	.extra-text p.short { font-family: var(--sans); font-size: 8.6pt; font-weight: 700; color: var(--navy); break-after: avoid; }
	.extra-text.talk p { margin-bottom: 1.8mm; }
	.extra-text.talk b { font-family: var(--sans); font-size: 7.6pt; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: var(--accent-ink); }
	.mcq { list-style: none; margin: 0 0 3mm; padding: 0; columns: 2; column-gap: 7mm; font-size: 8.8pt; line-height: 1.3; }
	.mcq > li { break-inside: avoid; margin: 0 0 3mm; }
	.mcq .q { margin: 0 0 1mm; font-weight: 700; color: var(--navy); }
	.mcq .q b { display: inline-block; min-width: 4mm; color: var(--accent-ink); }
	.mcq ul { list-style: none; margin: 0; padding: 0; }
	.mcq ul li { display: grid; grid-template-columns: 3.4mm 3mm 1fr; gap: 1.2mm; align-items: baseline; margin: 0 0 0.6mm; }
	.mcq .box { width: 2.8mm; height: 2.8mm; border: 0.3mm solid var(--navy); border-radius: 0.5mm; transform: translateY(0.5mm); }
	.mcq i { font-style: normal; font-weight: 700; color: var(--muted); }
	.extra-key { margin: 0 0 5mm; font-size: 8.5pt; line-height: 1.45; }
	.extra-key p { margin: 0.6mm 0; }
	.extra-key .eyebrow { margin-bottom: 1.5mm; }
	/* A portrait document (a menu, a timetable): the whole sheet, not a crop. */
	.photo.wide.tall img { aspect-ratio: auto; object-fit: contain; width: auto; height: auto; max-width: 100%; max-height: 128mm; margin: 0 auto; }
	.photo.float { float: inline-end; width: 66mm; margin-block: 0 3mm; margin-inline: 4mm 0; }
	/* Guided books: the grammar page's photo is a low band across the page.
	   Floated beside a table it left a blank block the width of the table,
	   and a portrait photo pushed the whole page down to 77% type. */
	.guided .photo.float { float: none; width: auto; margin: 0 0 3mm; display: grid; grid-template-columns: 1fr; }
	.guided .photo.float img { aspect-ratio: 5 / 1; object-fit: cover; object-position: center 45%; }
	.guided .photo.float figcaption { margin-top: 0.6mm; }
	.guided .photo.float.slim img { aspect-ratio: 9 / 1; }
	/* With the writing lines gone, the fact box keeps its place at the foot. */
	/* A fact box never sits on the last answer line. */
	.guided .page > .fact { margin-top: 2.5mm; }
	.guided .page.no-fill > .fact { margin-top: auto; }
	/* On a full page the auto margin is nothing, and the last exercise line sat on the box. */
	.guided .page.no-fill > .flow:has(~ .fact) { margin-bottom: 2.5mm; }
	.model .model-en { margin-top: 1.2mm; font-family: var(--sans); font-size: 7.6pt; line-height: 1.3; color: var(--muted); white-space: normal; }
	.guided .fill.bare > :not(.fill-lines) { display: none; }
	/* "Meine Notizen" without its lines is a label for nothing. */
	.guided .page.no-fill > .notes-title { display: none; }
	.guided .fill.bare .fill-lines { min-height: 14mm; }
	/* A short text at the back grows into its page, a step at a time (growPage). */
	.guided .extra.roomy-1 .extra-text { font-size: 10.6pt; }
	.guided .extra.roomy-1 .mcq { font-size: 9.8pt; }
	.guided .extra.roomy-2 .extra-text { font-size: 11.6pt; line-height: 1.42; }
	.guided .extra.roomy-2 .mcq { font-size: 10.6pt; line-height: 1.4; }
	.guided .extra.roomy-2 .photo.band img { aspect-ratio: 5 / 2; }
	.guided .extra.roomy-3 .extra-text { font-size: 12.6pt; line-height: 1.46; }
	.guided .extra.roomy-3 .extra-text p { margin-bottom: 3.2mm; }
	.guided .extra.roomy-3 .mcq { font-size: 11.4pt; line-height: 1.45; }
	.guided .extra.roomy-3 .photo.band img { aspect-ratio: 2 / 1; }
	.extra.tight .photo.band img { aspect-ratio: 6 / 1; }
	.extra.tight .photo.band { margin-bottom: 2.5mm; }
	/* The flat band starts higher on the page: keep the code's label off its top edge. */
	.extra.coded.tight .photo.band { margin-top: 6mm; }
	.guided .toc li { padding: 1.15mm 0; }
	.flow.with-photo { display: block; }
	.flow.with-photo > :global(*) { margin-bottom: 3mm; }

	/* -- filler: ruled lines that take whatever room the page has left ---------- */
	.fill { flex: 1 1 0; display: flex; flex-direction: column; min-height: min-content; margin-top: 3mm; overflow: hidden; }
	.fill-prompt { margin: 0.5mm 0 0; font-size: 8pt; color: var(--muted); }
	.fill-lines { flex: 1; min-height: 16mm; margin-top: 1mm; background: repeating-linear-gradient(to bottom, transparent 0, transparent 7.7mm, var(--rule) 7.7mm, var(--rule) 7.95mm); background-position: 0 100%; }
	.flow { flex: 0 0 auto; }

	/* -- facts --------------------------------------------------------------- */
	.fact {
		margin-top: 3mm;
		padding: 2.5mm 3.5mm;
		background: var(--accent-tint);
		border-inline-start: 1mm solid var(--accent);
		border-radius: 1.5mm;
		border-start-start-radius: 0;
		border-end-start-radius: 0;
		font-size: 8.5pt;
		line-height: 1.35;
		margin-bottom: 11mm;
	}
	.fact p { margin: 0.5mm 0 0; }

	/* -- document ------------------------------------------------------------ */
	.document .head.small h2 { font-size: 13pt; font-family: var(--sans); font-weight: 600; color: var(--ink); }

	/* -- chapter end --------------------------------------------------------- */
	.codes { display: grid; gap: 4mm; margin: 4mm 0 8mm; }
	.code { display: grid; grid-template-columns: 26mm 1fr; gap: 4mm; align-items: center; padding: 3mm; border: 0.3mm solid var(--rule); border-radius: 2mm; }
	.code :global(svg) { width: 26mm; height: 26mm; }
	.code b { font-family: var(--serif); font-size: 14pt; color: var(--navy); }
	.code p { margin: 1mm 0; font-size: 9.5pt; }
	.code-qr { display: block; width: 26mm; height: 26mm; }
	.code-url { color: var(--muted); font-size: 8pt; text-decoration: none; }
	.cando { padding: 5mm 6mm; background: var(--accent-tint); border-radius: 2mm; }
	.cando ul { list-style: none; margin: 2mm 0 0; padding: 0; display: grid; gap: 2mm; font-size: 11pt; }
	.cando li { display: flex; gap: 3mm; align-items: center; }
	.box { width: 5mm; height: 5mm; border: 0.4mm solid var(--navy); border-radius: 1mm; flex: none; }
	.next { margin-top: 6mm; font-size: 9.5pt; color: var(--muted); max-width: 140mm; }

	/* -- notes ------------------------------------------------------------------ */
	.lines { display: grid; gap: 8.2mm; margin-top: 4mm; }
	.lines.short { gap: 7.5mm; margin-top: 2mm; }
	.notes-title { margin-top: 6mm; }
	.check { margin-top: 2mm; padding-top: 2mm; border-top: 0.3mm solid var(--accent); }
	/* The document photo typed out: small, set off by a rule, in two columns when long. */
	.transcript { margin-top: 3mm; padding: 2mm 3mm; border-left: 0.6mm solid var(--accent); background: color-mix(in srgb, var(--accent) 6%, transparent); }
	.transcript .eyebrow { margin: 0 0 1mm; }
	.transcript-text { margin: 0; max-width: none; font-size: 8pt; line-height: 1.3; white-space: pre-line; }
	/* Print fills the first column to the page bottom unless told to balance. */
	.transcript-text.two { column-count: 2; column-gap: 6mm; column-fill: balance; }
	.grid.big { grid-template-columns: repeat(var(--cols, 5), 1fr); gap: 3mm 3mm; margin-top: 3mm; }
	.grid.big img { width: var(--tile, 24mm); height: var(--tile, 24mm); }
	.grid.big li { font-size: 9.5pt; }
	.grid.big .en { font-size: 8pt; }
	/* A long word in a dictionary tile breaks at a syllable, not anywhere ("Telefonnumme r"). */
	.grid.big .de { overflow-wrap: normal; hyphens: auto; }
	.lines span { display: block; border-bottom: 0.25mm solid var(--rule); }

	/* -- key ------------------------------------------------------------------- */
	.keycols { columns: 3; column-gap: 5mm; font-size: 7pt; line-height: 1.3; overflow: hidden; max-height: 240mm; }
	.key h3 { margin: 0 0 1.5mm; font-family: var(--serif); font-size: 12pt; color: var(--navy); }
	.key h4 { margin: 2.5mm 0 1mm; font-size: 7.5pt; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-ink); }
	.key p { margin: 0 0 1mm; break-inside: avoid; }
	.key .n { display: inline-block; min-width: 3.5mm; font-weight: 800; color: var(--navy); }
	.key em { color: var(--muted); }
	.key .q { color: var(--muted); }
	.key i { color: var(--muted); }
	.credits { margin-top: auto; margin-bottom: 11mm; font-size: 7pt; color: var(--muted); line-height: 1.3; }
	.credits.full { margin-top: 0; columns: 2; column-gap: 6mm; }
	.credits p { margin: 0.5mm 0; }
	.imprint { margin-top: auto; padding-top: 2mm; border-top: 0.3mm solid var(--rule, #ddd); font-size: 6.5pt; color: var(--muted); line-height: 1.3; }
	.imprint p { margin: 0.4mm 0; }

	@media print {
		.book2 { display: block; padding: 0; transform: none !important; }
		.book2-frame { width: auto !important; height: auto !important; margin: 0; }
		.book2-frame.framed > .book2 { position: static; width: auto; }
		.page { box-shadow: none; break-after: page; }
		.page:last-child { break-after: auto; }
		:global(.skip-link) { display: none; }
	}
	.terms {
		margin: 0;
		font-size: 8.6pt;
		line-height: 1.32;
	}
	.terms div {
		display: flex;
		justify-content: space-between;
		gap: 3mm;
		padding: 0.55mm 0;
		border-bottom: 0.2mm solid rgba(0, 0, 0, 0.12);
	}
	.terms dt {
		font-weight: 600;
	}
	.terms dd {
		margin: 0;
		text-align: end;
		opacity: 0.75;
	}

	/* ---- The app on the printed page: navy, the phone mark. The page code is
	   the one door into it; nothing here has a code of its own. ---- */
	.phone {
		display: inline-block;
		position: relative;
		flex: none;
		width: 2mm;
		height: 3.1mm;
		margin-inline-end: 1.2mm;
		border: 0.35mm solid currentColor;
		border-radius: 0.5mm;
		box-sizing: border-box;
		vertical-align: -0.4mm;
	}
	.phone::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: 0.25mm;
		width: 0.5mm;
		height: 0.3mm;
		margin-left: -0.25mm;
		background: currentColor;
	}
	.app-tag {
		font-size: 6.5pt;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #c9d6e8;
	}
	.app-challenge {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 3.5mm;
		align-items: center;
		margin-top: 3mm;
		padding: 2.5mm 3.5mm;
		border: 0.5mm solid var(--navy);
		border-radius: 3mm;
		background: #fff;
		break-inside: avoid;
	}
	/* The app's own gold ribbon: the medal a learner wins there. */
	.app-challenge .medal {
		display: flex;
		align-self: start;
		width: 8mm;
	}
	.app-challenge .medal :global(svg) {
		width: 8mm;
		height: auto;
	}
	.app-challenge b {
		font-family: var(--serif);
		font-size: 11pt;
		color: var(--navy);
	}
	.app-challenge p {
		margin: 0.5mm 0 0;
		font-size: 8pt;
		color: var(--muted);
	}
	/* One box per app exercise on the page, numbered as the page's list numbers them. */
	.app-challenge .ticks {
		display: flex;
		gap: 2.5mm;
		margin-top: 2mm;
	}
	.app-challenge .ticks i {
		display: grid;
		place-items: end start;
		width: 6mm;
		height: 6mm;
		padding-block-end: 0.4mm;
		padding-inline-start: 0.8mm;
		box-sizing: border-box;
		border: 0.4mm solid var(--navy);
		border-radius: 1mm;
		font-style: normal;
		font-size: 6pt;
		font-weight: 800;
		color: var(--navy);
	}
	.app-up {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5mm;
		padding: 1.5mm 2.5mm;
		border-radius: 2mm;
		background: var(--navy);
		color: #fff;
		font-size: 7pt;
		font-weight: 700;
		text-decoration: none;
		text-align: center;
		white-space: nowrap;
	}
	.app-up > span {
		font-size: 13pt;
		line-height: 1;
	}
	.app-challenge .app-up b {
		font-family: var(--sans);
		font-size: 9pt;
		color: #fff;
	}

	/* The app's pitch on the how-it-works page: the book as quizzes. */
	.app-pitch {
		margin: 0 0 3mm;
		padding: 3mm 3.5mm;
		border-radius: 2.5mm;
		background: var(--navy);
		color: #fff;
	}
	.app-pitch .app-tag {
		display: block;
		margin-bottom: 1mm;
	}
	.app-pitch b.big {
		display: block;
		margin-bottom: 1mm;
		font-family: var(--serif);
		font-size: 12pt;
		line-height: 1.15;
	}
	.app-pitch p {
		margin: 0 0 1.5mm !important;
		font-size: 8.5pt;
		line-height: 1.4;
		color: #dbe4f0;
	}
	.app-pitch .demo {
		display: flex;
		align-items: center;
		gap: 2.5mm;
		margin-top: 2mm;
	}
	.app-pitch .switch {
		display: inline-flex;
		padding: 0.6mm;
		border-radius: 99mm;
		background: rgb(255 255 255 / 0.18);
		font-size: 7.5pt;
		font-weight: 700;
	}
	.app-pitch .switch span {
		padding: 0.8mm 2.5mm;
		border-radius: 99mm;
	}
	.app-pitch .switch span.on {
		background: #fff;
		color: var(--navy);
	}
	.app-pitch .card {
		flex: 1;
		padding: 1.5mm 2mm;
		border-radius: 1.5mm;
		background: #fff;
		color: var(--ink);
		font-size: 7.5pt;
	}
	.app-pitch .card i {
		font-style: normal;
		display: inline-block;
		padding: 0 1.5mm;
		margin: 0 0.5mm;
		border-bottom: 0.4mm solid var(--navy);
		color: var(--navy);
		font-weight: 800;
	}
	.app-pitch .card small {
		display: block;
		color: #2f7d4f;
		font-weight: 700;
	}

	/* The newsletter's card at a chapter's end: a band in the chapter's colour
	   from edge to edge of the sheet, and a figure that rises out of a paper
	   disc at its end. Loud on purpose. */
	.news-card {
		--disc: 42mm;
		/* The figure's height and how far its foot sits below the disc's rim. */
		--fig: 58mm;
		--sink: 3mm;
		position: relative;
		display: grid;
		/* The figure's box is wider than the disc (wings, ears): the gap keeps it off the codes. */
		grid-template-columns: 1fr auto var(--disc);
		gap: 6mm 11mm;
		align-items: center;
		/* Edge to edge: the page's side margins, undone. On a page the fit pass
		   has zoomed, a plain -18mm came out as 16.5 and left a sliver of paper
		   at both ends of the band. */
		margin: 17mm calc(-18mm / var(--z, 1)) 3mm calc(-22mm / var(--z, 1));
		padding: 4.5mm calc(18mm / var(--z, 1)) 4.5mm calc(22mm / var(--z, 1));
		/* The chapter's own colour (the cover's band sets the cover's). */
		background: var(--news, var(--accent));
		color: #fff;
		text-decoration: none;
	}
	.page.left .news-card { margin: 17mm calc(-22mm / var(--z, 1)) 3mm calc(-18mm / var(--z, 1)); padding: 4.5mm calc(22mm / var(--z, 1)) 4.5mm calc(18mm / var(--z, 1)); }
	.news-art { position: relative; width: var(--disc); height: var(--disc); margin: -7mm 0; }
	.news-art .disc {
		position: absolute;
		inset: 0;
		border-radius: 50%;
		overflow: hidden;
		background: #fbf5e4;
		box-shadow: 0 0 0 1.2mm #fff, 0 2mm 5mm rgb(0 0 0 / 0.3);
	}
	.news-art img {
		position: absolute;
		bottom: calc(-1 * var(--sink));
		left: 50%;
		/* A box wider than the disc: a tall figure fills its height, a wide one its width. */
		width: calc(var(--disc) * 1.43);
		height: var(--fig);
		max-width: none;
		object-fit: contain;
		object-position: 50% 100%;
		transform: translateX(-50%);
	}
	/* The bird's wings spread at the height of the disc's middle: it flies a little
	   higher, so the cut below the middle meets only its feet. */
	.news-art.weekly { --sink: calc(var(--disc) * -0.13); }
	/* Everything above the disc's middle shows, whatever its width. */
	.news-art img.out { clip-path: inset(0 0 calc(var(--disc) / 2 + var(--sink)) 0); }
	.news-free {
		position: absolute;
		bottom: -2mm;
		inset-inline-start: -6mm;
		padding: 1.2mm 3.5mm;
		border-radius: 50mm;
		background: var(--navy);
		color: #fff;
		font-size: 9pt;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		transform: rotate(-6deg);
	}
	.news-text { display: grid; gap: 1.3mm; justify-items: start; }
	.news-kick { font-size: 7.5pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
	.news-card .big { font-family: var(--serif); font-size: 16pt; font-weight: 700; line-height: 1.1; color: #fff; text-decoration: none; }
	.news-card .what { font-size: 9pt; line-height: 1.35; }
	.news-doors { display: flex; gap: 3mm; }
	.news-card .door { display: grid; justify-items: center; gap: 0.6mm; width: 27mm; color: #fff; text-decoration: none; text-align: center; }
	.news-card .door b { display: inline-flex; align-items: center; gap: 1mm; margin-top: 1mm; font-size: 8.5pt; font-weight: 800; white-space: nowrap; }
	.news-card .door small { font-size: 6.2pt; font-weight: 600; white-space: nowrap; opacity: 0.92; }
	.news-card .door svg { width: 3.2mm; height: 3.2mm; fill: none; stroke: currentColor; stroke-width: 2.2; }
	.news-card .door svg .dot { fill: currentColor; stroke: none; }
	.news-qr { display: block; width: 23mm; height: 23mm; padding: 1.2mm; box-sizing: border-box; background: #fff; border-radius: 1.5mm; }
	.news-qr :global(svg) { display: block; width: 100%; height: 100%; }

	/* The same band along the foot of the book's first page: the title panel
	   grows upward over the photo to make room (the pinned words end above it). */
	.page.cover .fc-plate { height: 133mm; padding-top: 10mm; }
	.page.cover .fc-blurb { margin-top: 4mm; }
	.page.cover .fc-route { margin-top: 4mm; }
	/* In the cover's own colour, the level badge's. The figure 5% smaller than in a chapter and standing on the band's foot,
	   so the sheet's edge cuts neither the disc nor the sticker. */
	.news-card.on-cover { --disc: 40mm; --fig: 55mm; --news: var(--accent-ink); position: absolute; left: 0; right: 0; bottom: 0; margin: 0; padding: 4.5mm 18mm; }
	.news-card.on-cover .news-art { grid-row: 1 / span 2; align-self: end; margin: -14mm 0 0; }
	/* "Free to share": the band's last line, under the newsletter and its codes, set off by a rule. */
	.news-pass { grid-column: 1 / 3; grid-row: 2; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.5mm 2.5mm; margin-top: -3mm; padding-top: 2mm; border-top: 0.3mm solid rgb(255 255 255 / 0.4); color: #fff; font-size: 8pt; line-height: 1.35; text-decoration: none; }
	/* Pale gold: 4.6:1 or more on all four band colours (the brighter #f5c443 was 3.5–4.5). */
	.news-pass b { display: inline-flex; align-items: center; gap: 1.2mm; color: #ffe7a3; font-weight: 800; white-space: nowrap; }
	.news-pass svg { width: 3.4mm; height: 3.4mm; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
	.news-pass u { font-weight: 800; text-decoration: none; white-space: nowrap; }
	:global([dir='rtl']) .news-pass svg { transform: scaleX(-1); }
	/* On an Arabic page a line that is only English (or German), "Whose is it?",
	   takes its own direction, so its "?" stays at its end. Arabic lines keep
	   theirs: their Latin runs are isolated, and the first strong letter is Arabic. */
	:global([dir='rtl'] .book2 :is(p, h1, h2, h3, h4, li, td, th, figcaption, dt, dd)) { unicode-bidi: plaintext; }

	/* The newsletter's own page, the last before the back cover: the whole
	   sheet in the band's terracotta, the four figures, one big code. */
	/* The reader's own notes: ruled to the foot. */
	.notes-lines { flex: 1; margin: 4mm 0 6mm; background: repeating-linear-gradient(to bottom, transparent 0 calc(8.2mm - 0.25mm), var(--rule) calc(8.2mm - 0.25mm) 8.2mm); }
	/* Instagram's page: the Reels' night blue and gold, facing the terracotta newsletter page. */
	.insta-page { --night: #18223a; --gold: #f0bf4c; padding: 20mm 18mm 16mm; background: var(--night); color: #fff; }
	.insta-page::before { display: none; }
	.ip-kick { display: inline-flex; align-items: center; gap: 2mm; margin: 0; color: var(--gold); font-size: 9pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
	.ip-kick svg { width: 4mm; height: 4mm; fill: none; stroke: currentColor; stroke-width: 2.2; }
	.ip-kick svg .dot { fill: currentColor; stroke: none; }
	.insta-page h2 { margin: 3mm 0 0; max-width: 174mm; font-family: var(--serif); font-size: 40pt; line-height: 1; color: #fff; }
	.ip-lede { margin: 6mm 0 0; max-width: 160mm; font-family: var(--serif); font-size: 14pt; line-height: 1.4; color: rgb(255 255 255 / 0.88); }
	.ip-mid { display: grid; grid-template-columns: 62mm minmax(0, 1fr); gap: 12mm; align-items: center; margin: auto 0; padding: 8mm 0; }
	.ip-shot { margin: 0; display: grid; justify-items: center; gap: 4mm; }
	.ip-shot figcaption { font-size: 6.5pt; color: rgb(255 255 255 / 0.6); text-align: center; }
	.ip-phone { position: relative; aspect-ratio: 9 / 16; width: 62mm; border-radius: 8mm; overflow: hidden; background: #0b1120; box-shadow: 0 0 0 2.2mm #0b1120, 0 0 0 2.8mm rgb(255 255 255 / 0.25), 0 4mm 8mm rgb(0 0 0 / 0.4); transform: rotate(-3deg); }
	.ip-phone img { display: block; width: 100%; height: 100%; object-fit: cover; }
	/* A picture post: square, in the feed, with the account above and the icons below. */
	.ip-phone.square { display: flex; flex-direction: column; justify-content: center; background: #fff; }
	.ip-phone.square img { height: auto; aspect-ratio: 1; }
	.ip-feedhead { display: flex; align-items: center; gap: 1.6mm; padding: 2mm 2.5mm; color: #111; font-size: 6.5pt; font-weight: 700; }
	.ip-avatar { display: grid; place-items: center; width: 5mm; height: 5mm; border-radius: 50%; background: var(--night); color: var(--gold); font-size: 6pt; font-weight: 800; }
	.ip-feedfoot { display: flex; gap: 1mm; padding: 2mm 2.5mm; color: #111; font-size: 8pt; }
	.ip-feedfoot span { margin-inline-start: auto; }
	.ip-notch { position: absolute; top: 2.5mm; left: 50%; width: 16mm; height: 2.4mm; border-radius: 2mm; background: #0b1120; transform: translateX(-50%); }
	.ip-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 7mm; }
	.ip-list li { display: grid; grid-template-columns: 11mm minmax(0, 1fr); column-gap: 3mm; align-items: center; }
	.ip-ico { grid-row: span 2; display: grid; place-items: center; width: 11mm; height: 11mm; border-radius: 3mm; background: rgb(255 255 255 / 0.1); font-size: 14pt; }
	.ip-list b { font-family: var(--serif); font-size: 15pt; line-height: 1.1; color: var(--gold); }
	.ip-list li > span:last-child { font-size: 10pt; line-height: 1.4; color: rgb(255 255 255 / 0.85); }
	.ip-cta { margin-top: auto; display: grid; grid-template-columns: 46mm minmax(0, 1fr); gap: 8mm; align-items: center; padding: 7mm; border-radius: 4mm; background: var(--gold); color: var(--night); text-decoration: none; box-shadow: 0 3mm 0 rgb(0 0 0 / 0.3); }
	.ip-qr { display: block; width: 46mm; height: 46mm; padding: 2mm; box-sizing: border-box; border-radius: 2mm; background: #fff; }
	.ip-qr :global(svg) { display: block; width: 100%; height: 100%; }
	.ip-go { display: grid; gap: 1.6mm; justify-items: start; }
	.ip-free { padding: 1.2mm 4mm; border-radius: 50mm; background: var(--night); color: #fff; font-size: 9pt; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; transform: rotate(-4deg); }
	.ip-go b { margin-top: 1mm; font-family: var(--serif); font-size: 24pt; line-height: 1.05; }
	.ip-url { padding: 1.6mm 3.5mm; border-radius: 2mm; background: var(--night); color: #fff; font-size: 11pt; font-weight: 800; }
	.ip-go small { font-size: 9pt; line-height: 1.4; }
	.news-page { --disc: 34mm; --fig: 47mm; --sink: 2.5mm; padding: 20mm 18mm 16mm; background: #b0532a; color: #fff; }
	/* A shade deeper than the terracotta accent: white text needs 4.5:1 (#c9683b gave 3.8). */
	.news-page::before { display: none; }
	.np-kick { margin: 0; font-size: 9pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; }
	.news-page h2 { margin: 3mm 0 0; font-family: var(--serif); font-size: 60pt; line-height: 0.95; color: #fff; }
	.np-lede { margin: 6mm 0 0; max-width: 150mm; font-family: var(--serif); font-size: 15pt; line-height: 1.35; }
	.np-why { list-style: none; margin: 26mm 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 5mm; }
	.np-why li { display: grid; justify-items: center; gap: 1.2mm; text-align: center; font-size: 9pt; line-height: 1.35; }
	.np-why .news-art { margin: 0 0 3mm; }
	.np-why b { font-family: var(--serif); font-size: 13pt; line-height: 1.15; }
	.np-cta { margin-top: auto; display: grid; grid-template-columns: 54mm minmax(0, 1fr); gap: 9mm; align-items: center; padding: 8mm; border-radius: 4mm; background: #fbf8f3; color: var(--navy); box-shadow: 0 3mm 0 rgb(0 0 0 / 0.18); }
	.np-qr { display: block; width: 54mm; height: 54mm; }
	.np-qr :global(svg) { display: block; width: 100%; height: 100%; }
	.np-go { display: grid; gap: 1.5mm; justify-items: start; }
	.np-free { padding: 1.2mm 4mm; border-radius: 50mm; background: var(--navy); color: #fff; font-size: 9pt; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; transform: rotate(-4deg); }
	.np-big { margin-top: 1mm; font-family: var(--serif); font-size: 24pt; font-weight: 700; line-height: 1.05; color: var(--navy); text-decoration: none; }
	.np-url { padding: 1.8mm 3.5mm; border-radius: 2mm; background: #b0532a; color: #fff; font-size: 11pt; white-space: nowrap; font-weight: 800; text-decoration: none; }
	.np-go p { margin: 1mm 0 0; font-size: 9pt; line-height: 1.4; color: var(--muted); }

	/* One line about the app on a chapter's end page. */
	.app-line {
		display: flex;
		align-items: center;
		gap: 1.5mm;
		margin: 2mm 0 0 !important;
		padding: 1.5mm 2.5mm;
		border-radius: 1.5mm;
		background: #e8eef6;
		color: var(--navy);
		font-size: 8.5pt;
	}
</style>
