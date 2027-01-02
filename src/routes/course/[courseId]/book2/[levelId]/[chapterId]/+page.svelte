<script lang="ts">
	import { feedback } from '$lib/state/feedback.svelte';
	import { BOOK_CTX, bookWording, readerT } from '$lib/domain/bookWording';
	// A chapter of the printed book, in the app. Each page code in the book
	// lands here at its own part (#lesen, #uebungen-1 …) and sees that page,
	// laid out as it is on paper, but alive: the pinned words speak, the
	// reading is read aloud, every exercise is checked against the key. One
	// page shows at a time and turns at its foot, like the book; all of them
	// stay mounted, so what is written on one is still there after a look at
	// another. Opening it remembers the place in the book (domain/bookStudy
	// BOOK_PLACE_KEY) for the course home's book strip.
	import { onMount, setContext, tick } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SpeakButton from '$lib/components/SpeakButton.svelte';
	import SayIt from '$lib/components/SayIt.svelte';
	import CheckExercise from '$lib/components/book2/CheckExercise.svelte';
	import WordCards from '$lib/components/book2/WordCards.svelte';
	import PinnedPhoto from '$lib/components/book2/PinnedPhoto.svelte';
	import LearnBlock from '$lib/components/companion/LearnBlock.svelte';
	import RibbonBadge from '$lib/components/RibbonBadge.svelte';
	import { SITTINGS } from '$lib/domain/book2';
	import { forSpeech } from '$lib/domain/spoken';
	import Icon from '$lib/icons/Icon.svelte';
	import { storage } from '$lib/services/storage';
	import { trackBookUse } from '$lib/services/analytics';
	import { tts } from '$lib/services/speech';
	import { bookLineVoices } from '$lib/audio/bookVoices';
	import { rich, plain } from '$lib/domain/companion';
	import { hidesEnglish } from '$lib/domain/germanFirst';
	import { START_CHOSEN } from '$lib/domain/placement';
	import { deckLevelKey, learning } from '$lib/domain/learning';
	import {
		BOOK_PLACE_KEY,
		PART_IDS,
		chapterParts,
		checksKey,
		parseChecks,
		printedFolios,
		printedParts,
		type ChapterChecks,
		type PartId,
		type PrintedPage
	} from '$lib/domain/bookStudy';
	import { lang } from '$lib/i18n/lang.svelte';
	import type { PageData } from './$types';
	import { inLangChapter } from '$lib/i18n/content.svelte';
	import BookAppSwitch from '$lib/components/book2/BookAppSwitch.svelte';
	import { appListHref } from '$lib/state/bookOpen';
	import { creditShort } from '$lib/domain/credits';

	let { data }: { data: PageData } = $props();
	// In Turkish the chapter comes through its level's overlay.
	// The course's wording (domain/bookWording): labels, locale, and a t() that knows its reader language.
	const W = $derived(bookWording(data.courseId));
	const t = $derived(readerT(W));
	setContext(BOOK_CTX, { get w() { return W; }, get t() { return t; } });
	// The book's overlay: the German course's (read in English), or the English course's in Portuguese.
	const c = $derived(W.reader === 'en' || W.reader === 'pt' || W.reader === 'ar' ? inLangChapter(data.chapter, data.level, data.courseId) : data.chapter);
	const german = $derived(!!c.german);
	const english = $derived(!hidesEnglish(data.level, data.courseId));
	// The German book as printed since January 2027 (tool/book3/app.mjs): every printed page's
	// exercises under their printed numbers. In a second language the new exercises come
	// from that language's own printing (the A books), loaded when first needed.
	const printsIn = import.meta.glob<Record<string, PrintedPage[]>>('/assets/content/book3/app/??_?.??.json', { import: 'default' });
	const printFile = $derived(`/assets/content/book3/app/${data.level.toLowerCase().replace('.', '_')}.${lang.current}.json`);
	let printIn = $state<{ file: string; all: Record<string, PrintedPage[]> } | null>(null);
	$effect(() => {
		const file = printFile;
		if (!data.print || !printsIn[file] || printIn?.file === file) return;
		void printsIn[file]().then((all) => (printIn = { file, all }));
	});
	const print = $derived(data.print ? ((printIn?.file === printFile ? printIn.all[data.chapter.id] : null) ?? data.print) : null);
	const folios = $derived(print ? printedFolios(print) : null);
	const folio = (id: string) => folios?.[id] ?? data.pages[id];
	const parts = $derived(print ? printedParts(c, print, W) : chapterParts(c, W));
	const exerciseParts = $derived(parts.filter((p) => p.exercises.length));
	const moreList = $derived(parts.find((p) => p.id === 'mehr')?.exercises ?? []);
	const total = $derived(exerciseParts.reduce((n, p) => n + p.exercises.length, 0));
	const courseHref = $derived(`/course/${data.courseId}`);
	const bookHref = $derived(`${courseHref}/book2/${data.level}`);
	const chapterHref = (id: string) => `${bookHref}/${id}`;

	// Book | App: the App side is the quiz list of the page in view (the hash),
	// or the chapter's first page that has one.
	const appParts = $derived(Object.entries(data.chapter.appQuizzes ?? {}).filter(([, l]) => l?.length).map(([p]) => p));
	function appHref(): string | null {
		if (!appParts.length) return null;
		const hash = typeof location === 'undefined' ? '' : location.hash.slice(1);
		const part = appParts.includes(hash) ? hash : appParts[0];
		return appListHref(data.courseId, data.level, c.id, part);
	}
	const bookSelf = () => `${chapterHref(c.id)}${typeof location === 'undefined' ? '' : location.hash}`;

	// The pictured words, the chapter's sentences, and (second edition) the
	// words without a picture from the extra spread: one deck, no card twice.
	const words = $derived(
		[
			...c.words.groups.flatMap((g) => g.items),
			...(c.words.verbs ?? []).map((v) => ({ de: v.de, en: v.en })),
			...(c.more?.words.flatMap((g) => g.items).map((w) => ({ de: w.de, en: w.en })) ?? [])
		].filter((w, i, all) => all.findIndex((x) => x.de === w.de) === i)
	);

	let checks = $state<ChapterChecks>({});
	const checkedCount = $derived(exerciseParts.flatMap((p) => p.exercises).filter((e) => checks[e.key]).length);

	async function savePlace() {
		const hash = location.hash.slice(1) as PartId;
		const part = PART_IDS.includes(hash) ? hash : null;
		await storage.set(
			BOOK_PLACE_KEY,
			JSON.stringify({ ...(data.courseId === 'de_cert_a1' ? {} : { course: data.courseId }), level: data.level, chapter: c.id, n: c.n, title: c.title, part, at: Date.now() })
		);
		// A reader who came from the book has chosen where to start: their book's
		// level. The course home then deals from it instead of asking first.
		// (Each course keeps its own level; "where to start" is the German course's question.)
		if (learning(data.courseId).code === 'de' && !(await storage.get(START_CHOSEN))) await storage.set(START_CHOSEN, 'book');
		const levelKey = deckLevelKey(data.courseId);
		if (!(await storage.get(levelKey))) await storage.set(levelKey, data.level);
	}

	// ---- turning the pages -----------------------------------------------------
	/** The book's pages here, in order; `ende` is the chapter's last (listen, speak, I can). */
	type ViewId = PartId | 'ende';
	const views = $derived<ViewId[]>([...parts.map((p) => p.id), 'ende']);
	const viewTitle = (id: ViewId) => (id === 'ende' ? W.L.listenSpeakCan : partTitle[id]);
	let view = $state<ViewId>('woerter');
	/** Until the script runs, CSS shows the page the address names (:target). */
	let live = $state(false);
	let bar = $state<HTMLElement>();
	let tabs = $state<HTMLElement>();
	/** On a phone the register is one line, "‹ Lesen 2/9 ›", and this list of every page under it: never a strip to scroll sideways. */
	let listOpen = $state(false);
	const at = $derived(views.indexOf(view));

	/** Where the pages start: just under the chapter's header, the tabs at the top of the screen. */
	const underHeader = () => (bar?.previousElementSibling ? bar.previousElementSibling.getBoundingClientRect().bottom + scrollY : 0);

	/** The longest word of a title, in letters: on a phone it sets the size, so no word breaks. */
	const longest = (s: string) => Math.max(...s.split(/[\s\-–]+/).map((w) => w.length));

	function toggleList() {
		listOpen = !listOpen;
		// Room for the whole list under the bar.
		if (listOpen && scrollY < underHeader()) scrollTo({ top: underHeader(), behavior: 'instant' });
	}

	// A swipe turns the page, as the paper does. Not from the screen's edge
	// (the phone's own "back"), not while writing, and only clearly sideways.
	let from: { x: number; y: number; t: number } | null = null;
	function touchstart(e: TouchEvent) {
		const p = e.touches[0];
		const el = e.target as HTMLElement;
		from = e.touches.length === 1 && p.clientX > 28 && p.clientX < innerWidth - 28 && !el.closest('input, select, textarea') ? { x: p.clientX, y: p.clientY, t: e.timeStamp } : null;
	}
	function touchend(e: TouchEvent) {
		if (!from) return;
		const p = e.changedTouches[0];
		const dx = p.clientX - from.x;
		const dy = p.clientY - from.y;
		const quick = e.timeStamp - from.t < 600;
		from = null;
		if (!quick || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) / 2 || (visualViewport?.scale ?? 1) > 1.05 || getSelection()?.toString()) return;
		const forward = document.documentElement.dir === 'rtl' ? dx > 0 : dx < 0;
		const to = views[at + (forward ? 1 : -1)];
		if (to) location.hash = to;
	}

	const named = (): ViewId => {
		const hash = location.hash.slice(1) as ViewId;
		return views.includes(hash) ? hash : 'woerter';
	};

	/** The open page's tab in sight, without moving the page itself. */
	function showTab() {
		const tab = tabs?.querySelector<HTMLElement>('[aria-current]');
		if (tabs && tab) tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2 });
	}

	async function turned() {
		const next = named();
		listOpen = false;
		void savePlace();
		if (next === view) return;
		if (reading) void readAll();
		view = next;
		await tick();
		showTab();
		// The new page from its top, under the tabs.
		const top = underHeader();
		if (scrollY > top) scrollTo({ top, behavior: 'instant' });
		document.getElementById(next)?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
	}

	onMount(() => {
		void arrive();
		addEventListener('hashchange', turned);
		return () => removeEventListener('hashchange', turned);
	});

	// On mounting (in a second language the layout mounts the page again once the
	// language is loaded, with no navigation), and when the next chapter opens in
	// this same component.
	afterNavigate(() => void arrive());

	async function arrive() {
		if (reading) void readAll();
		view = named();
		live = true;
		void savePlace();
		const key = checksKey(data.level, c.id, data.courseId);
		checks = {};
		checks = parseChecks(await storage.get(key));
		await tick();
		showTab();
	}

	async function onchecked(key: string, score: { right: number; total: number }) {
		trackBookUse(data.level, c.id, 'check');
		feedback.moment(data.level);
		checks = { ...checks, [key]: { ...score, at: Date.now() } };
		await storage.set(checksKey(data.level, c.id, data.courseId), JSON.stringify(checks));
	}

	// Each speaker in their own recorded voice, cast from the German original
	// (an overlay may relabel who speaks, never who they are).
	const lineVoices = $derived(bookLineVoices(data.courseId, data.chapter.reading.lines));

	// The whole reading, line after line; tapping again stops it.
	let reading = $state(false);
	/** The line being read. */
	let now = $state(-1);
	async function readAll() {
		if (reading) {
			reading = false;
			now = -1;
			void tts.stop();
			return;
		}
		reading = true;
		trackBookUse(data.level, c.id, 'listen');
		feedback.moment(data.level);
		for (const [j, line] of c.reading.lines.entries()) {
			if (!reading) break;
			now = j;
			await tts.speak(plain(line.de), { locale: W.locale, voice: lineVoices[j] });
		}
		reading = false;
		now = -1;
	}

	const partTitle = $derived(W.L.partTitle as Record<PartId, string>);

	const article = (de: string) => (W.articles ? (/^(der|die|das) /.exec(de)?.[1] ?? '') : '');
	const bare = (de: string) => (W.articles ? de.replace(/^(der|die|das) /, '') : de);
	/** As the book prints it: "pl. die Häuser", "pl. -n", "no plural". */
	const plural = (pl?: string) => (!pl ? '' : pl === '–' ? (english ? t('no plural') : 'kein Plural') : `pl. ${pl}`);

	const sittings = $derived(W.sittings ?? SITTINGS);
	const dayOf = (id: ViewId) => (id === 'ende' ? 5 : (sittings.find((s) => (s.parts as readonly string[]).includes(id))?.n ?? 5));

	/** The words not pinned on the photo: the tiles of the opener's left page. */
	const tiles = $derived.by(() => {
		const pinned = new Set((c.opener.labels ?? []).map((l) => bare(l.de)));
		return c.words.groups.flatMap((g) => g.items).filter((w) => !pinned.has(bare(w.de)));
	});
	function say(de: string) {
		void tts.speak(forSpeech(de), { locale: W.locale });
	}

	/**
	 * The grammar blocks were drawn for a 210 mm page. On a phone CSS stacks
	 * what it can; what still comes out wider than the screen (a verb table
	 * with six columns, tiles with long words) is fitted here, so nobody has
	 * to scroll sideways: tiles take fewer columns, anything else is set
	 * smaller. Runs when its page is first shown and when the width changes.
	 */
	function fitLearn(root: HTMLElement) {
		let last = -1;
		const wide = (el: HTMLElement) => el.scrollWidth > el.clientWidth + 1;
		const fit = () => {
			const width = root.clientWidth;
			if (!width || width === last) return;
			last = width;
			const phone = matchMedia('(max-width: 43.99rem)').matches;
			root.querySelectorAll<HTMLElement>('.tiles').forEach((tiles) => {
				tiles.style.gridTemplateColumns = '';
				if (!phone) return;
				const items = [...tiles.children] as HTMLElement[];
				for (let cols = getComputedStyle(tiles).gridTemplateColumns.split(' ').length; cols > 1 && items.some(wide); cols--)
					tiles.style.gridTemplateColumns = `repeat(${cols - 1}, minmax(0, 1fr))`;
			});
			root.querySelectorAll<HTMLElement>('.block, .box').forEach((block) => {
				const slots = [...block.querySelectorAll('.slots')];
				slots.forEach((el) => el.classList.remove('fold'));
				block.style.zoom = '';
				if (!phone) return;
				// Text reflows at each size, so one ratio is not enough.
				const shrink = (min: number) => {
					for (let z = 0.95; z >= min && wide(block); z -= 0.05) block.style.zoom = z.toFixed(2);
				};
				shrink(slots.length ? 0.84 : 0.6);
				if (!slots.length || !wide(block)) return;
				// A long sentence runs on to a second line rather than into tiny print.
				slots.forEach((el) => el.classList.add('fold'));
				block.style.zoom = '';
				shrink(0.6);
			});
		};
		const ro = new ResizeObserver(fit);
		ro.observe(root);
		void document.fonts.ready.then(() => { last = -1; fit(); });
		return { destroy: () => ro.disconnect() };
	}

	/** Where a listening exercise's recording plays: its own, or the chapter's. */
	const listenHref = (ex: { listen?: boolean; listenQuiz?: string }) => {
		const id = ex.listenQuiz ?? data.more.listen?.id;
		return ex.listen && id ? `/play/${id}` : null;
	};

	/** Checked exercises per part, for the tabs. */
	const partStats = $derived(
		Object.fromEntries(parts.map((p) => [p.id, { done: p.exercises.filter((e) => checks[e.key]).length, n: p.exercises.length }]))
	);
</script>

<!-- A page's head as printed: the small label with its day, the title, and
     where the paper has its code, how much of the page is checked. -->
{#snippet head(id: ViewId, eyebrow: string, title: string, sub?: string)}
	{@const st = id === 'ende' ? null : partStats[id]}
	<header class="head">
		<div>
			<p class="eyebrow label">
				<span>{eyebrow}</span>
				{#if data.guided}<span class="day">{english ? t('Tag {n} · day {n} of 5', { n: dayOf(id) }) : `Tag ${dayOf(id)} von 5`}</span>{/if}
			</p>
			<h2 lang={W.lang} tabindex="-1" style:--word={longest(title)}>{title}</h2>
			{#if sub}<p class="sub">{@html rich(sub)}</p>{/if}
		</div>
		{#if st?.n}
			<span class="page-score tnum" class:full={st.done === st.n}>
				{#if st.done === st.n}<Icon name="check" size="1em" stroke={3} />{/if}{st.done}/{st.n}
			</span>
		{/if}
	</header>
{/snippet}

{#snippet photo(ph: { photo: string; caption: string }, cls = '', caption = true)}
	<figure class="photo {cls}">
		<img src="/img/photo/web/{ph.photo}.jpg" alt={ph.caption} loading="lazy" />
		<figcaption>
			{#if caption}<i lang={W.lang}>{ph.caption}</i>{/if}
			{#if creditShort(ph.photo)}<a href="/credits#{ph.photo}">{creditShort(ph.photo)}</a>{/if}
		</figcaption>
	</figure>
{/snippet}

{#snippet fact(text?: string)}
	{#if text}
		<aside class="fact">
			<p class="eyebrow">{W.L.didYouKnow}</p>
			<p>{@html rich(text)}</p>
		</aside>
	{/if}
{/snippet}

<!-- A part that holds more than one printed page says where each page begins. -->
{#snippet onPage(list: { page?: number }[], i: number)}
	{#if list[i].page && list[i].page !== list[i - 1]?.page && list.some((e) => e.page !== list[0].page)}
		<p class="on-page"><span>{german ? `Seite ${list[i].page}` : t('Page {n}', { n: list[i].page ?? 0 })}</span></p>
	{/if}
{/snippet}

{#snippet exercises(id: PartId)}
	{@const list = parts.find((p) => p.id === id)?.exercises ?? []}
	{#each list as e, i (e.key)}
		{@render onPage(list, i)}
		<CheckExercise ex={e.ex} n={e.n} was={e.was && data.earlierEdition ? { n: e.was, edition: data.earlierEdition } : null} paper={e.paper} {german} listenHref={listenHref(e.ex)} saved={checks[e.key] ?? null} onchecked={(s) => onchecked(e.key, s)} />
	{/each}
{/snippet}

<!-- The foot of every page: the app's side of it, the folio, and the corner that turns the page. -->
{#snippet foot(id: ViewId)}
	{@const i = views.indexOf(id)}
	{@const quizzes = data.chapter.appQuizzes?.[id]?.length ?? 0}
	{#if quizzes}
		<a class="challenge" href={appListHref(data.courseId, data.level, c.id, id)}>
			<span class="medal" aria-hidden="true"><RibbonBadge tier="gold" width={30} /></span>
			<span>
				<b lang={W.lang}>{W.L.pageChallenge}</b>
				<small>{german ? 'Die Quizze der App zu dieser Seite, mit Medaillen' : t('The app exercises for this page, with pictures and medals')}</small>
			</span>
			<span class="go">App <Icon name="arrowRight" size="1em" /></span>
		</a>
	{/if}
	<footer class="foot">
		<span><b>{c.n}</b> · <span lang={W.lang}>{c.title}</span> · <i lang={W.lang}>{c.world}</i></span>
		<span class="folio tnum">{folio(id)}</span>
	</footer>
	<!-- A plain row, not a <nav>: it repeats under every page, and ten landmarks
	     with one name drown out the chapter's tabs (axe landmark-unique). -->
	<div class="turn">
		{#if views[i - 1]}
			<a href="#{views[i - 1]}"><Icon name="arrowLeft" size="1.1em" /> <span lang={W.lang}>{viewTitle(views[i - 1])}</span></a>
		{:else if data.prev}
			<a href="{chapterHref(data.prev.id)}#ende"><Icon name="arrowLeft" size="1.1em" /> <span lang={W.lang}>{data.prev.title}</span></a>
		{:else}<span></span>{/if}
		{#if views[i + 1]}
			<a class="next" href="#{views[i + 1]}"><span lang={W.lang}>{viewTitle(views[i + 1])}</span> <Icon name="arrowRight" size="1.1em" /></a>
		{:else if data.next}
			<a class="next" href={chapterHref(data.next.id)}><span lang={W.lang}>{data.next.title}</span> <Icon name="arrowRight" size="1.1em" /></a>
		{/if}
	</div>
{/snippet}

<Seo
	title="{c.title} · {data.bookTitle} {data.level} in the app"
	description="Chapter {c.n} of the book in the app: the words as flashcards, the text read aloud, every exercise checked."
	path="{bookHref}/{c.id}"
	noindex
/>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (listOpen = false)} />

<SiteNav {courseHref} />

<main class="book" data-accent={c.accent}>
	<header class="top">
		<div class="top-row">
			<a class="back" href={bookHref}><Icon name="arrowLeft" size="1em" /> {data.bookTitle}</a>
			<span class="top-actions">
				<!-- The chapter on paper: the book's own A4 pages, this chapter chosen in its print panel. Not on a phone (nobody prints from one). -->
				<a class="print-ch" href="{bookHref}?print={c.id}">
					<Icon name="printer" size="1em" /> <span>{german ? 'Kapitel drucken' : t('Print this chapter')}</span>
				</a>
				{#if appParts.length}<BookAppSwitch current="book" bookHref={bookSelf} {appHref} />{/if}
			</span>
		</div>
		<div class="top-title">
			<span class="numeral" aria-hidden="true">{c.n}</span>
			<div>
				<h1 lang={W.lang} style:--word={longest(c.title)}><span class="sr">{german ? `Kapitel ${c.n} von ${data.count}` : t('Chapter {n} of {count}', { n: c.n, count: data.count })}: </span>{c.title}</h1>
				<p class="world" lang={W.lang}>{c.world}</p>
			</div>
		</div>
		<p class="progress">
			<span class="bar"><span style:width="{total ? (checkedCount / total) * 100 : 0}%"></span></span>
			<span><span class="tnum" dir="ltr">{checkedCount} / {total}</span> {german ? 'Übungen geprüft' : t('exercises checked')}</span>
		</p>
	</header>

	<!-- The register: the book's index tabs, always at hand. -->
	<div class="stick" bind:this={bar}>
		<div class="pager">
			{#if views[at - 1]}<a href="#{views[at - 1]}" aria-label={viewTitle(views[at - 1])}><Icon name="arrowLeft" size="1.3em" /></a>{:else}<span></span>{/if}
			<button type="button" onclick={toggleList} aria-expanded={listOpen} aria-controls="chapter-pages">
				<b lang={W.lang}>{view === 'ende' ? W.L.listen : partTitle[view]}</b>
				<span class="tnum" dir="ltr">{at + 1}/{views.length}</span>
				<span class="chev" class:up={listOpen}><Icon name="chevronDown" size="1.1em" /></span>
			</button>
			{#if views[at + 1]}<a href="#{views[at + 1]}" aria-label={viewTitle(views[at + 1])}><Icon name="arrowRight" size="1.3em" /></a>{:else}<span></span>{/if}
		</div>
		{#if listOpen}
			<button type="button" class="veil" tabindex="-1" aria-hidden="true" onclick={() => (listOpen = false)}></button>
			<nav class="list" id="chapter-pages" aria-label={german ? 'Teile des Kapitels' : t('Parts of the chapter')}>
				{#each views as id (id)}
					{@const st = id === 'ende' ? null : partStats[id]}
					{@const full = !!st?.n && st.done === st.n}
					<a href="#{id}" class:full aria-current={id === view ? 'page' : undefined} onclick={() => (listOpen = false)}>
						<span class="folio tnum">{folio(id)}</span>
						<span lang={W.lang}>{viewTitle(id)}</span>
						{#if st?.n}<small class="tnum">{#if full}<Icon name="check" size="1em" stroke={3} />{/if}{st.done}/{st.n}</small>{/if}
					</a>
				{/each}
			</nav>
		{/if}
		<nav class="tabs" bind:this={tabs} aria-label={german ? 'Teile des Kapitels' : t('Parts of the chapter')}>
			{#each views as id (id)}
				{@const st = id === 'ende' ? null : partStats[id]}
				{@const full = !!st?.n && st.done === st.n}
				<a href="#{id}" class:full aria-current={id === view ? 'page' : undefined} lang={W.lang}>
					{#if full}<Icon name="check" size="0.9em" stroke={3} />{/if}
					{id === 'ende' ? W.L.listen : partTitle[id]}
				</a>
			{/each}
		</nav>
	</div>

	{#key c.id}
		<!-- svelte-ignore a11y_no_static_element_interactions: the swipe is an extra; the bar and the page's foot turn it too -->
		<div class="leaves" class:live ontouchstart={touchstart} ontouchend={touchend}>
			<!-- Words first: the opening spread -->
			<section id="woerter" class="leaf opener" class:on={view === 'woerter'}>
				<PinnedPhoto photo={c.opener.photo} alt={c.opener.caption ?? ''} labels={c.opener.labels ?? []} n={c.n} {plural} />
				{#if creditShort(c.opener.photo)}<a class="pano-credit" href="/credits#{c.opener.photo}">{creditShort(c.opener.photo)}</a>{/if}
				<div class="plate">
					{@render head('woerter', english ? t('Wörter zuerst · words first') : 'Wörter zuerst', c.title)}
					<div class="plate-cols">
						<div>
							<p class="cap" lang={W.lang}>{c.opener.caption}</p>
							{#if english && c.opener.en}<p class="cap-en">{c.opener.en.caption}</p>{/if}
						</div>
						<ol class="qs" lang={W.lang}>
							{#each c.opener.questions as q, qi (q)}<li>{q}{#if english && c.opener.en?.questions[qi]}<small lang={W.reader}>{c.opener.en.questions[qi]}</small>{/if}</li>{/each}
						</ol>
					</div>

					<h3 class="strip-title" lang={W.lang}>{W.L.codeWords}</h3>
					<WordCards {words} level={data.level} course={data.courseId} {german} onused={() => {
						trackBookUse(data.level, c.id, 'cards');
						feedback.moment(data.level);
					}} />

					{#if tiles.length}
						<h3 class="strip-title">{c.words.more ?? (german ? 'Auch hier' : t('Auch hier · also here'))}</h3>
						<ul class="tiles">
							{#each tiles.filter((w) => w.image) as w (w.de)}
								{@const a = article(w.de)}
								<li>
									<button type="button" onclick={() => say(w.de)}>
										<img src="/img/{w.image}.webp" alt="" loading="lazy" />
										<span class="de" class:long={w.de.length > 13} class:longer={w.de.length > 17} lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(w.de)}</span>
										{#if plural(w.pl)}<span class="pl">{plural(w.pl)}</span>{/if}
										<span class="en">{w.en}</span>
									</button>
								</li>
							{/each}
						</ul>
						{#if tiles.some((w) => !w.image)}
							<ul class="wordlist">
								{#each tiles.filter((w) => !w.image) as w (w.de)}
									{@const a = article(w.de)}
									<li>
										<span class="de" class:long={w.de.length > 13} class:longer={w.de.length > 17} lang={W.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(w.de)}</span>{#if plural(w.pl)}<span class="pl"> · {plural(w.pl)}</span>{/if}
										<span class="en">{w.en}</span>
									</li>
								{/each}
							</ul>
						{/if}
					{/if}
					{@render foot('woerter')}
				</div>
			</section>

			<!-- Reading -->
			<section id="lesen" class="leaf" class:on={view === 'lesen'}>
				{@render head('lesen', german ? 'Lesen' : t('Lesen · reading'), c.reading.title, english ? c.reading.intro : undefined)}
				<button type="button" class="play" onclick={readAll} aria-pressed={reading}>
					<Icon name={reading ? 'volumeOff' : 'volume'} size="1.2em" />
					{reading ? (german ? 'Stopp' : t('Stop')) : german ? 'Alles hören' : t('Listen to it all')}
				</button>
				<div class="read-cols">
					<div class="dialogue" lang={W.lang}>
						{#each c.reading.lines as l, j (j)}
							<div class="say" class:a={l.who === c.reading.lines[0].who} class:prose={!l.who} class:now={now === j}>
								{#if l.who}<b>{l.who}</b>{/if}
								<p>{@html rich(l.de)}</p>
								<span class="tools">
									<SpeakButton text={plain(l.de)} locale={W.locale} label="Listen to this line" voice={lineVoices[j]} />
									<SayIt compact text={plain(l.de)} locale={W.locale} voice={lineVoices[j]} {german} where="book" />
								</span>
							</div>
						{/each}
					</div>
					{#if c.reading.photos?.length}
						<div class="side-photos">
							{#each c.reading.photos as ph (ph.photo)}{@render photo(ph, 'small')}{/each}
						</div>
					{/if}
				</div>
				{#if english}
					<details class="en-text"><summary>{t('English')}</summary><p>{c.reading.en}</p></details>
				{/if}
				{@render exercises('lesen')}
				{@render fact(c.reading.fact)}
				{@render foot('lesen')}
			</section>

			<!-- Grammar: the whole page, its tables and its check -->
			{#each c.grammar.slice(0, 2) as g, gi (g.heading)}
				{@const id = `grammatik-${gi + 1}` as PartId}
				<section {id} class="leaf" class:on={view === id}>
					{@render head(id, `${W.L.grammar} · ${gi + 1} ${german ? 'von' : t('of')} ${c.grammar.length}`, g.heading, g.subheading)}
					{#if g.photo}{@render photo(g.photo, 'band')}{/if}
					<div class="learn companion" use:fitLearn>
						{#each g.blocks as block, b (b)}<LearnBlock {block} {german} />{/each}
					</div>
					{#if g.check}<hr class="check-rule" />{/if}
					{@render exercises(id)}
					{@render fact(g.fact)}
					{@render foot(id)}
				</section>
			{/each}

			<!-- The real document -->
			<section id="alltag" class="leaf" class:on={view === 'alltag'}>
				{@render head('alltag', german ? 'Lesen im Alltag' : t('Lesen im Alltag · reading the real thing'), c.document.caption)}
				{@render photo(c.document, c.document.tall ? 'doc tall' : 'doc', false)}
				<p class="intro">{@html rich(c.document.intro)}</p>
				{#if c.document.transcript}
					<div class="transcript" lang={W.lang}>
						<p class="eyebrow">{W.L.transcript}</p>
						<p>{c.document.transcript}</p>
					</div>
				{/if}
				{@render exercises('alltag')}
				{@render fact(c.document.fact)}
				{@render foot('alltag')}
			</section>

			<!-- Practice -->
			{#each ['uebungen-1', 'uebungen-2'] as const as id, pi (id)}
				<section {id} class="leaf" class:on={view === id}>
					{@render head(id, german ? `Übungen · ${pi + 1} von 2` : t('Übungen · practise {pi} of 2', { pi: pi + 1 }), c.title)}
					{@render exercises(id)}
					{@render foot(id)}
				</section>
			{/each}

			<!-- The extra spread: the words no photo can show, then look back and
			     write. The text is checked by the reader against the model, as on paper. -->
			{#if c.more}
				{@const m = c.more}
				<section id="mehr" class="leaf" class:on={view === 'mehr'}>
					{@render head('mehr', german ? 'Mehr Wörter' : t('Mehr Wörter · more words'), W.L.wordsInAction)}
					<div class="plain-groups">
						{#each m.words as g (g.title)}
							<div>
								<h3 class="strip-title">{g.title}</h3>
								<ul lang={W.lang}>
									{#each g.items as w (w.de)}
										<li>
											<p><b>{w.de}</b>{#if plural(w.pl)}{' '}<span class="pl">({plural(w.pl)})</span>{/if} {#if english}<span class="en" lang={W.reader}>{w.en}</span>{/if}</p>
											{#if w.eg}
												<p class="eg">
													<span>{@html rich(w.eg)}</span>
													<SpeakButton text={plain(w.eg)} locale={W.locale} label="Listen to this sentence" />
												</p>
											{/if}
										</li>
									{/each}
								</ul>
							</div>
						{/each}
					</div>
					{#each moreList as e, i (e.key)}
						{@render onPage(moreList, i)}
						{#if e.ex === m.write.task}
							<div class="write">
								<h3 class="strip-title">{german ? 'Schreiben' : t('Schreiben · write')}</h3>
								<p class="intro">{@html rich(m.write.intro)}</p>
								<blockquote lang={W.lang}>
									<b>{m.write.model.by}</b>
									<p>{@html rich(m.write.model.de)}</p>
								</blockquote>
								{#if english && m.write.model.en}<details class="en-text"><summary>{t('English')}</summary><p>{m.write.model.en}</p></details>{/if}
							</div>
						{/if}
						<CheckExercise ex={e.ex} n={e.n} was={e.was && data.earlierEdition ? { n: e.was, edition: data.earlierEdition } : null} paper={e.paper} {german} listenHref={listenHref(e.ex)} saved={checks[e.key] ?? null} onchecked={(s) => onchecked(e.key, s)} />
					{/each}
					{#if m.write.checklist?.length}
						<div class="checklist">
							<p>{german ? 'Lies deinen Text laut und prüf dann:' : t('Read your text aloud, then check:')}</p>
							{#each m.write.checklist as line (line)}<label><input type="checkbox" /> <span>{@html rich(line)}</span></label>{/each}
						</div>
					{/if}
					{@render foot('mehr')}
				</section>
			{/if}

			<!-- The chapter's end: listen, speak, I can -->
			<section id="ende" class="leaf" class:on={view === 'ende'}>
				{@render head('ende', W.L.listenSpeakCan, c.title)}
				<ul class="doors">
					{#if data.more.listen}
						<li><a href="/play/{data.more.listen.id}"><Icon name="volume" size="1.5em" /><span><b lang={W.lang}>{W.L.listen}</b><small lang={W.lang}>{data.more.listen.title}</small></span><Icon name="arrowRight" size="1.1em" /></a></li>
					{/if}
					{#if data.more.speak}
						<li><a href="{courseHref}/quiz/{data.more.speak.id}{data.more.speak.chapter ? `?chapter=${data.more.speak.chapter}` : ''}"><Icon name="mic" size="1.5em" /><span><b lang={W.lang}>{W.L.speak}</b><small lang={W.lang}>{data.more.speak.title}</small></span><Icon name="arrowRight" size="1.1em" /></a></li>
					{/if}
					{#if data.more.quiz}
						<li><a href="{courseHref}/quiz/{data.more.quiz.id}"><Icon name="cards" size="1.5em" /><span><b lang={W.lang}>{W.L.inApp}</b><small lang={W.lang}>{data.more.quiz.title}</small></span><Icon name="arrowRight" size="1.1em" /></a></li>
					{/if}
				</ul>
				<div class="cando">
					<p class="eyebrow">{german ? 'Ich kann …' : t('Ich kann … · I can')}</p>
					<ul>{#each c.canDo as line (line)}<li><Icon name="check" size="1.1em" stroke={2.5} /> <span>{line}</span></li>{/each}</ul>
				</div>
				{@render foot('ende')}
			</section>
		</div>
	{/key}
</main>

<style>
	/* The printed book's page (book2/Book2.svelte) at a size for reading on a
	   screen: white paper on the site's ground, the chapter's colour on the
	   fore-edge, serif titles, navy and one accent. */
	.book {
		--serif: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		--sans: 'Inter Variable', Inter, ui-sans-serif, system-ui, sans-serif;
		--muted: #5f5a52;
		--rule: #cfc8bb;
		--der: #1f5aa6;
		--die: #b8322e;
		--das: #2f7d4f;
		--mustard: #c8932c;
		--mustard-tint: #fbf3df;
		--sage: #5f8064;
		--sage-tint: #eef3ee;
		--accent: #c9683b;
		--accent-tint: #fbefe8;
		--accent-ink: #a24c26;
		max-width: 54rem;
		margin: 0 auto;
		padding-bottom: 4rem;
	}
	.book[data-accent='mustard'] { --accent: #b9842a; --accent-tint: #fbf3df; --accent-ink: #836215; }
	.book[data-accent='sage'] { --accent: #5f8064; --accent-tint: #eef3ee; --accent-ink: #44614a; }
	.book[data-accent='blue'] { --accent: #3b6ea5; --accent-tint: #e9f0f8; --accent-ink: #30597f; }

	/* -- above the page: which chapter ---------------------------------------- */
	.top { padding: 0.5rem 1.15rem 0.9rem; }
	.top-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem 1rem; }
	.back { display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.75rem; color: var(--accent-ink); font-weight: 700; text-decoration: none; }
	.top-actions { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 0.5rem 0.75rem; }
	.print-ch { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2.75rem; padding: 0 1rem; border: 1.5px solid var(--accent-ink); border-radius: 999px; background: #fff; color: var(--accent-ink); font-size: 0.92rem; font-weight: 700; text-decoration: none; white-space: nowrap; }
	.print-ch:hover { background: var(--accent-tint); }
	.print-ch:focus-visible { outline: 2px solid var(--navy); outline-offset: 2px; }
	.top-title { display: flex; align-items: center; gap: 0.8rem; margin-top: 0.4rem; }
	.numeral { font-family: var(--serif); font-size: 3.4rem; font-weight: 700; line-height: 0.9; color: var(--accent); }
	.top-title > div { min-width: 0; }
	h1 { margin: 0; hyphens: auto; overflow-wrap: break-word; font-family: var(--serif); font-size: clamp(1.5rem, 1.2rem + 1.4vw, 2.1rem); line-height: 1.1; color: var(--navy); text-wrap: balance; }
	.world,
	.eyebrow { margin: 0; font-size: 0.74rem; font-weight: 800; letter-spacing: 0.08em; line-height: 1.6; text-transform: uppercase; color: var(--accent-ink); }
	.world { margin-top: 0.2rem; font-weight: 700; }
	.progress { display: flex; align-items: center; gap: 0.7rem; margin: 0.7rem 0 0; font-size: 0.82rem; color: var(--muted); }
	.bar { flex: 0 0 7rem; height: 6px; border-radius: 999px; background: var(--rule); overflow: hidden; }
	.bar span { display: block; height: 100%; border-radius: inherit; background: var(--right); transition: width 0.4s var(--ease-out); }

	/* -- the register --------------------------------------------------------- */
	.stick { position: sticky; top: 0; z-index: 4; background: var(--bg); }
	.pager { display: grid; background: var(--bg); grid-template-columns: 3rem minmax(0, 1fr) 3rem; align-items: stretch; min-height: 3.1rem; border-bottom: 2px solid var(--accent-ink); }
	.pager a,
	.pager button { display: flex; align-items: center; justify-content: center; gap: 0.55rem; min-width: 0; padding: 0; border: 0; background: none; color: var(--accent-ink); font: inherit; text-decoration: none; cursor: pointer; }
	.pager b { font-size: 1.05rem; color: var(--navy); }
	.pager .tnum { font-size: 0.85rem; font-weight: 700; color: var(--muted); }
	.pager a:focus-visible,
	.pager button:focus-visible,
	.list a:focus-visible { outline: 2px solid var(--navy); outline-offset: -3px; }
	.chev { display: inline-flex; transition: transform 0.2s var(--ease-out); }
	.chev.up { transform: rotate(180deg); }
	.veil { position: fixed; inset: 0; z-index: -1; border: 0; background: rgb(20 28 44 / 0.35); }
	.list { position: absolute; top: 100%; inset-inline: 0; max-height: calc(100dvh - 3.3rem); overflow-y: auto; overscroll-behavior: contain; background: #fff; box-shadow: 0 12px 28px rgb(0 0 0 / 0.22); }
	.list a { display: flex; align-items: center; gap: 0.9rem; min-height: 3rem; padding: 0 1.15rem; border-bottom: 1px solid var(--rule); color: var(--navy); font-weight: 700; text-decoration: none; }
	.list .folio { min-width: 1.8rem; color: var(--accent-ink); }
	.list small { display: inline-flex; align-items: center; gap: 0.25rem; margin-inline-start: auto; font-size: 0.85rem; font-weight: 700; color: var(--muted); }
	.list .full small { color: var(--right); }
	.list a[aria-current] { background: var(--accent-tint); }
	.tabs { display: none; position: relative; gap: 0.25rem; padding: 0.4rem 1.15rem 0; overflow-x: auto; scrollbar-width: none; border-bottom: 2px solid var(--accent-ink); }
	.tabs a { display: inline-flex; align-items: center; gap: 0.3em; flex: none; min-height: 2.75rem; padding: 0 0.85rem; border-radius: 8px 8px 0 0; color: var(--muted); font-size: 0.9rem; font-weight: 700; text-decoration: none; }
	.tabs a:hover { color: var(--accent-ink); }
	.tabs a.full { color: var(--right); }
	.tabs a[aria-current] { background: var(--accent-ink); color: #fff; }
	.tabs a:focus-visible { outline: 2px solid var(--navy); outline-offset: -3px; }

	/* -- the page --------------------------------------------------------------- */
	.leaf {
		position: relative;
		box-sizing: border-box;
		/* Arriving by a page code keeps the chapter's name in view. */
		scroll-margin-top: 100vh;
		padding: 1.6rem 1.35rem 1.2rem 1.15rem;
		background: #fff;
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 8px 28px rgb(0 0 0 / 0.07);
		color: var(--ink);
		line-height: 1.5;
	}
	/* The fore-edge: the chapter's colour on the outer edge of the paper. */
	.leaf::before { content: ''; position: absolute; top: 8rem; bottom: 8rem; right: 0; width: 5px; background: var(--accent); }
	.leaf.opener { padding: 0; }
	.leaf.opener::before { display: none; }

	/* One page at a time. Before the script runs the address decides (:target). */
	.leaves:not(.live):not(:has(> :global(.leaf:target))) > .leaf:not(#woerter),
	.leaves:not(.live):has(> :global(.leaf:target)) > .leaf:not(:target),
	.leaves.live > .leaf:not(.on) { display: none; }
	.leaves.live > .leaf.on { animation: turn 0.28s var(--ease-out); }
	@keyframes turn {
		from { opacity: 0; transform: translateX(1.2rem); }
	}
	@media (prefers-reduced-motion: reduce) {
		.leaves.live > .leaf.on { animation: none; }
	}
	:global(html[data-effects='calm']) .leaves.live > .leaf.on { animation: none; }

	.head > div { flex: 1; min-width: 0; }
	.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.1rem; }
	.label { display: flex; flex-wrap: wrap; align-items: center; gap: 0.15rem 0.6rem; }
	.day { padding: 0 0.55rem; border: 1px solid currentColor; border-radius: 999px; font-size: 0.66rem; letter-spacing: 0.05em; white-space: nowrap; }
	h2 { margin: 0.2rem 0 0; font-family: var(--serif); font-size: clamp(1.65rem, 1.35rem + 1.5vw, 2.3rem); line-height: 1.12; color: var(--navy); text-wrap: balance; hyphens: auto; overflow-wrap: break-word; }
	h2:focus { outline: none; }
	.sub,
	.intro { margin: 0.35rem 0 0; max-width: 38rem; color: var(--muted); }
	.intro { margin: 0 0 1.4rem; }
	.page-score { flex: none; display: inline-flex; align-items: center; gap: 0.25rem; padding: 0.15rem 0.65rem; border: 1.5px solid var(--rule); border-radius: 999px; font-size: 0.85rem; font-weight: 800; color: var(--muted); }
	.page-score.full { border-color: var(--right); background: var(--right); color: #fff; }
	.strip-title { margin: 2rem 0 0.8rem; padding-top: 0.5rem; border-top: 1.5px solid var(--accent); font-family: var(--sans); font-size: 0.78rem; font-weight: 800; letter-spacing: 0.08em; line-height: 1.5; text-transform: uppercase; color: var(--accent-ink); }
	.art.der { color: var(--der); }
	.art.die { color: var(--die); }
	.art.das { color: var(--das); }

	/* -- words ------------------------------------------------------------------ */
	.plate { padding: 1.3rem 1.35rem 1.2rem 1.15rem; border-top: 6px solid var(--accent); background: #fbf8f3; }
	.pano-credit { position: absolute; z-index: 1; top: 0.4rem; right: 0.5rem; padding: 0.1rem 0.4rem; border-radius: 3px; background: rgb(20 28 44 / 0.55); color: #fff; font-size: 0.65rem; text-decoration: none; }
	.plate-cols { display: grid; gap: 1rem 2rem; }
	.cap { margin: 0; font-family: var(--serif); font-size: 1.1rem; line-height: 1.45; }
	.cap-en,
	.qs small { display: block; margin: 0.15rem 0 0; font-size: 0.85rem; line-height: 1.4; color: var(--muted); }
	.qs { margin: 0; padding-inline-start: 1.3rem; }
	.qs li + li { margin-top: 0.4rem; }
	.opener :global(.cards) { margin: 0 auto; }
	.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(6.2rem, 1fr)); gap: 0.8rem 0.4rem; margin: 0; padding: 0; list-style: none; }
	.tiles button { display: flex; flex-direction: column; align-items: center; width: 100%; padding: 0.35rem 0.1rem; border: 0; border-radius: 10px; background: none; color: var(--ink); font: inherit; font-size: 0.9rem; line-height: 1.3; text-align: center; cursor: pointer; }
	.tiles button:hover { background: var(--accent-tint); }
	.tiles button:active img { transform: scale(0.94); }
	.tiles button:focus-visible { outline: 2px solid var(--accent-ink); }
	.tiles img { width: 4.6rem; height: 4.6rem; margin-bottom: 0.35rem; object-fit: contain; border-radius: 8px; background: #fbf5e4; transition: transform var(--fast) var(--ease-out); }
	.de { max-width: 100%; font-weight: 700; hyphens: auto; overflow-wrap: break-word; }
	/* A compound too long for its tile is set smaller rather than cut, as printed. */
	.tiles .long { font-size: 0.78rem; }
	.tiles .longer { font-size: 0.68rem; }
	.pl,
	.en { font-size: 0.78rem; font-weight: 400; color: var(--muted); }
	.wordlist { margin: 1.2rem 0 0; padding: 0.9rem 0 0; border-top: 1px dashed var(--rule); columns: 10rem; column-gap: 1.5rem; font-size: 0.9rem; line-height: 1.35; list-style: none; }
	.wordlist li { margin-bottom: 0.6rem; break-inside: avoid; }
	.wordlist .en { display: block; }

	/* -- reading ------------------------------------------------------------------ */
	.play { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 2.9rem; padding: 0 1.3rem; border: 0; border-radius: 999px; background: var(--navy); color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
	.play[aria-pressed='true'] { background: var(--accent-ink); }
	.play:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
	.read-cols { display: grid; gap: 1.5rem; margin: 1.1rem 0 1rem; }
	.dialogue { min-width: 0; }
	/* On a phone: the name with its buttons, the line under them across the page. */
	.say { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 0.6rem; margin-inline: -0.5rem; padding: 0.3rem 0.5rem 0.4rem; border-radius: 8px; transition: background 0.2s var(--ease-out); }
	.say.now { background: var(--accent-tint); }
	.say b { font-size: 0.74rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent-ink); }
	.say.a b { color: var(--navy); }
	.say p { grid-row: 2; grid-column: 1 / -1; margin: 0; font-family: var(--serif); font-size: 1.14rem; line-height: 1.45; }
	.say.prose { align-items: start; }
	.say.prose p { grid-row: 1; grid-column: 1; }
	.tools { display: inline-flex; flex-wrap: wrap; gap: 0.4rem; }
	/* What was said, marked word by word, needs the line's whole width. */
	.say .tools:has(:global(.sayit > :not(button))) { grid-row: 3; grid-column: 1 / -1; justify-self: stretch; }
	/* Both buttons stay side by side, the message or result under them. */
	.tools :global(.sayit:has(> :not(button))) { display: contents; }
	.tools :global(.sayit > :not(button)) { flex: 1 0 100%; }
	.side-photos { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; align-content: start; }
	.en-text { margin: 0 0 1.8rem; font-size: 0.92rem; color: var(--muted); }
	.en-text summary { width: fit-content; padding: 0.5rem 0; font-weight: 700; color: var(--navy); cursor: pointer; }
	.en-text p { margin: 0; }

	/* -- photos -------------------------------------------------------------------- */
	.photo { margin: 0; }
	.photo img { display: block; box-sizing: border-box; width: 100%; border: 1px solid var(--navy); border-radius: 4px; }
	.photo figcaption { margin-top: 0.3rem; font-size: 0.8rem; line-height: 1.35; color: var(--muted); }
	.photo figcaption a { display: block; overflow-wrap: anywhere; font-size: 0.65rem; color: inherit; text-decoration: none; }
	.photo.small img { aspect-ratio: 4 / 3; object-fit: cover; }
	.photo.band { margin-bottom: 1.5rem; }
	.photo.band img { aspect-ratio: 5 / 2; object-fit: cover; object-position: center 45%; }
	.photo.doc { margin-bottom: 1rem; }
	.photo.tall img { width: auto; max-width: 100%; max-height: 85vh; margin: 0 auto; }

	/* -- grammar: the book's own blocks, drawn in mm and pt for paper ------------ */
	.learn { display: flex; flex-direction: column; gap: 5mm; zoom: 1.2; }
	.learn > :global(*) { min-width: 0; }
	.learn :global(thead:not(:has(th))) { display: none; }
	.check-rule { margin: 1.8rem 0 1.4rem; border: 0; border-top: 1.5px solid var(--accent); }
	/* Where the next printed page begins, inside a part that holds several. */
	.on-page { display: flex; align-items: center; gap: 0.7rem; margin: 2.4rem 0 1.4rem; color: var(--accent-ink); font-size: var(--step--1); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
	.on-page::before, .on-page::after { content: ''; flex: 1; border-top: 1.5px solid var(--accent); }
	.on-page:first-child { margin-top: 0.4rem; }

	/* -- notes on the page ----------------------------------------------------------- */
	.fact { margin-top: 2rem; padding: 0.8rem 1rem 0.9rem; border-inline-start: 4px solid var(--accent); border-start-end-radius: 6px; border-end-end-radius: 6px; background: var(--accent-tint); font-size: 0.95rem; }
	.fact p:last-child { margin: 0.15rem 0 0; }
	.transcript { margin: 0 0 1.6rem; padding-top: 0.6rem; border-top: 1px solid var(--rule); }
	.transcript p:last-child { margin: 0.2rem 0 0; font-family: var(--serif); white-space: pre-line; }

	/* -- the extra spread --------------------------------------------------------------- */
	.plain-groups { margin-bottom: 1.8rem; }
	.plain-groups > div:first-child .strip-title { margin-top: 0; }
	.plain-groups ul { margin: 0; padding: 0; list-style: none; }
	.plain-groups li { margin-bottom: 0.75rem; break-inside: avoid; }
	.plain-groups p { margin: 0; }
	.plain-groups .en { font-size: 0.88rem; }
	.eg { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; font-family: var(--serif); font-size: 1.05rem; color: var(--navy); }
	.write blockquote { margin: 0 0 1rem; padding: 0.8rem 1.1rem; border-inline-start: 3px solid var(--accent); background: var(--accent-tint); }
	.write blockquote b { font-size: 0.74rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-ink); }
	.write blockquote p { margin: 0.2rem 0 0; font-family: var(--serif); font-size: 1.1rem; white-space: pre-line; color: var(--navy); }
	.checklist { margin-top: 1.4rem; }
	.checklist p { margin: 0 0 0.3rem; font-weight: 700; color: var(--navy); }
	.checklist label { display: flex; gap: 0.6rem; align-items: baseline; padding: 0.35rem 0; color: var(--muted); cursor: pointer; }
	.checklist input { flex: none; width: 1.1rem; height: 1.1rem; transform: translateY(0.15rem); accent-color: var(--navy); }

	/* -- the chapter's end ---------------------------------------------------------------- */
	.doors { display: grid; gap: 0.7rem; margin: 0 0 1.6rem; padding: 0; list-style: none; }
	.doors a { display: flex; align-items: center; gap: 1rem; padding: 0.9rem 1.1rem; border: 1px solid var(--rule); border-radius: 8px; color: var(--navy); text-decoration: none; }
	.doors a:hover { border-color: var(--accent); }
	.doors a > span { flex: 1; min-width: 0; }
	.doors b { display: block; font-family: var(--serif); font-size: 1.2rem; line-height: 1.25; }
	.doors small { font-size: 0.88rem; color: var(--muted); }
	.cando { padding: 1.1rem 1.2rem; border-radius: 8px; background: var(--accent-tint); }
	.cando ul { display: grid; gap: 0.55rem; margin: 0.5rem 0 0; padding: 0; list-style: none; }
	.cando li { display: flex; gap: 0.6rem; }
	.cando li :global(.icon) { flex: none; margin-top: 0.2em; color: var(--accent-ink); }

	/* -- the foot --------------------------------------------------------------------------- */
	.challenge { display: flex; align-items: center; gap: 0.9rem; margin-top: 2rem; padding: 0.8rem 0.9rem; border: 1.5px solid var(--navy); border-radius: 10px; background: #fff; color: var(--ink); text-decoration: none; }
	.challenge > span:nth-child(2) { flex: 1; min-width: 0; }
	.challenge b { display: block; font-family: var(--serif); line-height: 1.25; color: var(--navy); }
	.challenge small { display: block; margin-top: 0.15rem; font-size: 0.82rem; line-height: 1.35; color: var(--muted); }
	.challenge .go { display: inline-flex; align-items: center; gap: 0.35rem; flex: none; padding: 0.5rem 0.8rem; border-radius: 7px; background: var(--navy); color: #fff; font-weight: 700; }
	.foot { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; margin-top: 2rem; padding-top: 0.5rem; border-top: 1px solid var(--rule); font-size: 0.75rem; color: var(--muted); }
	.folio { font-size: 1rem; font-weight: 800; color: var(--navy); }
	.turn { display: flex; justify-content: space-between; gap: 0.75rem; margin-top: 0.9rem; }
	.turn a { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 3rem; padding: 0.3rem 0.2rem; color: var(--muted); font-weight: 700; line-height: 1.2; text-decoration: none; }
	.turn a.next { padding-inline: 1.3rem; border-radius: 999px; background: var(--accent-ink); color: #fff; text-align: end; }
	.turn a { min-width: 0; }
	.turn a span { min-width: 0; hyphens: auto; overflow-wrap: anywhere; }
	.turn :global(.icon) { flex: none; }
	.turn a:focus-visible,
	.challenge:focus-visible,
	.doors a:focus-visible,
	.back:focus-visible { outline: 2px solid var(--navy); outline-offset: 2px; }

	.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }

	/* The tabs stand side by side only where all nine fit. */
	@media (min-width: 58rem) {
		.pager,
		.veil,
		.list { display: none; }
		.tabs { display: flex; }
	}

	/* Below the book's width its side-by-side blocks stand under each other. */
	@media (max-width: 43.99rem) {
		/* The page itself soon in sight: the place is in the page's foot too. */
		.top { padding-bottom: 0.7rem; }
		.top .world { display: none; }
		.numeral { font-size: 2.2rem; }
		.progress { margin-top: 0.5rem; }
		/* A finger's width for every play and microphone button. */
		.tools :global(.speak),
		.tools :global(.chip.round),
		.eg :global(.speak),
		.opener :global(.de .speak),
		.opener :global(.de .chip.round) { flex: none; width: 2.6rem; height: 2.6rem; font-size: 1rem; }
		.say { padding-block: 0.15rem 0.5rem; }
		.learn :global(.tiles li) { text-align: center; }
		.learn :global(.build .parts) { white-space: normal; }
		.learn :global(.phrases td),
		.learn :global(.phrases th) { padding-inline-end: 1.2mm; }
		.learn :global(.tiles .big) { font-size: 14.5pt; line-height: 1.15; }
		.learn :global(td),
		.learn :global(th),
		.learn :global(.slot),
		.learn :global(.ar-end),
		.learn :global(.ar-line) { overflow-wrap: break-word; }
		.learn :global(.ar-line) { white-space: normal; }
		.learn :global(.columns),
		.learn :global(.flip-body),
		.learn :global(.words),
		.learn :global(.clock-row.with-dial) { grid-template-columns: minmax(0, 1fr); }
		.learn :global(.tiles),
		.learn :global(.clocks),
		.learn :global(.pictures) { grid-template-columns: repeat(auto-fill, minmax(min(100%, 22mm), 1fr)); }
		.learn :global(.timeline) { grid-template-columns: 28mm 1fr; }
		.learn :global(.slot),
		.learn :global(.ar-end) { white-space: normal; text-align: center; }
		.learn :global(.pairs) { grid-template-columns: fit-content(52%) minmax(0, 1fr); }
		/* A sentence in its slots, its translation under it instead of squeezed beside it. */
		.learn :global(.slots) { grid-template-columns: repeat(var(--places), auto); justify-content: start; }
		.learn :global(.slots .slot-en) { grid-column: 1 / -1; margin-bottom: 1.5mm; padding-inline-start: 0; }
		.learn :global(.slots .slot-en:empty),
		.learn :global(.slots .slot-head + span:not(.slot-head)) { display: none; }
		.learn :global(.slots.fold) { display: flex; flex-wrap: wrap; }
		.learn :global(.slots.fold > *) { min-width: 0; max-width: 100%; }
		.learn :global(.slots.fold > span:empty) { display: none; }
		.learn :global(.slots.fold .slot-en),
		.learn :global(.slots.fold .slot-en:empty),
		.learn :global(.slots.fold .slot-head + span:not(.slot-head)) { display: block; flex: 0 0 100%; margin-bottom: 1mm; }
		/* Who does what to whom: the same, the translation under its row. */
		.learn :global(.arrows) { grid-template-columns: auto minmax(18mm, auto) auto; justify-content: start; }
		.learn :global(.arrows .ar-en) { grid-column: 1 / -1; margin-bottom: 1.5mm; padding-inline-start: 0; }
		.learn :global(.arrows .ar-en:empty),
		.learn :global(.arrows .ar-ask + span + .ar-ask + span) { display: none; }
		/* Two pieces and what they make: one under the other, no bracket. */
		.learn :global(.merge) { grid-template-columns: auto auto 1fr; grid-template-rows: none; }
		.learn :global(.mg-label) { grid-column: 1 / -1; }
		.learn :global(.mg-join) { display: none; }
		.learn :global(.mg-result) { order: 1; grid-row: auto; grid-column: 1 / -1; margin: 0.8mm 0 1.5mm; padding-inline-start: 2.5mm; border-inline-start: 0.6mm solid var(--navy); }
		h2 { font-size: min(1.6rem, (100vw - 7rem) / (var(--word, 10) * 0.6)); }
		h1 { font-size: min(1.4rem, (100vw - 6.5rem) / (var(--word, 10) * 0.6)); }
		.top-row { flex-wrap: nowrap; gap: 0.5rem; }
		.top-actions { flex: none; }
		.print-ch { display: none; }
		.back { min-width: 0; line-height: 1.2; }
		.top-row :global(.switch) { flex: none; }
		.top-row :global(.switch a) { padding-inline: 0.85em; }
	}

	@media (min-width: 44rem) {
		.book { padding-inline: 1rem; }
		.top,
		.tabs { padding-inline: 0.25rem; }
		.leaf { padding: 3rem 3.4rem 1.8rem 3rem; }
		.leaf::before { width: 11px; }
		.plate { padding: 1.8rem 3.4rem 1.8rem 3rem; }
		.plate-cols { grid-template-columns: 1.2fr 1fr; }
		.say { grid-template-columns: 6.2rem minmax(0, 1fr) auto; align-items: baseline; padding-block: 0.22rem; }
		.say p { grid-row: 1; grid-column: 2; }
		.say.prose p { grid-column: 1 / 3; }
		.say.prose .tools { grid-column: 3; }
		.read-cols:has(.side-photos) { grid-template-columns: minmax(0, 1fr) 11.5rem; }
		.side-photos { grid-template-columns: 1fr; }
		.photo.band img { aspect-ratio: 5 / 1; }
		.plain-groups { columns: 2; column-gap: 2.5rem; }
	}
</style>
