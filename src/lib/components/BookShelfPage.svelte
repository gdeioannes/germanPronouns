<script lang="ts">
	// The shelf of a course's books (/books for German, /es/ingles/libros for
	// English): each level with "Read online" and the free PDF. Both routes
	// render this one component; `course` says whose shelf it is. The German
	// shelf's own wording goes through t(); the English one is written in
	// Spanish here, the one language that course is read in.
	import { feedback } from '$lib/state/feedback.svelte';
	import { t } from '$lib/i18n/t';
	// The books: all twelve levels in one list, each with "Read online" and the
	// free PDF. The list itself lives in content/books, shared with the home
	// page's shelf.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import ShareNudge from '$lib/components/ShareNudge.svelte';
	import ChartsBanner from '$lib/components/ChartsBanner.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { returnTo, returnLabel } from '$lib/state/returnTo.svelte';
	import { BOOK_PAGES, GERMAN_BOOK_COURSE, germanBookMinPages, bookCover, bookMb, bookPageHref, bookPdf, bookPdfCanonical, bookReadHref, hasLocalPdf, pdfOffered, printedBooksOf } from '$lib/content/books';
	import { ENGLISH_BOOKS_PATH } from '$lib/i18n/paths';
	import { ENGLISH_COURSE } from '$lib/content/englishHome';
	import { BOOK_EDITION } from '$lib/version';
	import { lang } from '$lib/i18n/lang.svelte';
	import { enLang, enHref, tes } from '$lib/i18n/tes';
	import { levelTranslated } from '$lib/i18n/available';
	import { PREFIX_LANGS, withLang } from '$lib/i18n/paths';
	import DownloadLabel from '$lib/components/DownloadLabel.svelte';
	import { trackBookDownload } from '$lib/services/analytics';
	import { absoluteUrl, bookShelfLd, breadcrumbLd } from '$lib/seo';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { listBookQuotes, type BookQuote } from '$lib/services/feedback';

	let { course = GERMAN_BOOK_COURSE }: { course?: string } = $props();
	const en = $derived(course !== GERMAN_BOOK_COURSE);

	const courseHref = $derived(en ? enHref(`/course/${ENGLISH_COURSE}`) : (page.data.site?.courseHref ?? '/'));
	// Every book in every language: A1–A2 in the language's edition, B1–C2 as they are.
	// The English course lists the books that are printed.
	const shelf = $derived(printedBooksOf(course));
	const name = (book: (typeof shelf)[number]) => (en ? `English ${book.level}` : `Deutsch ${book.level}`);

	// What readers say: quotes they allowed and the owner published from
	// /backoffice. Loaded in the browser; with none, the section is not there.
	let quotes = $state<BookQuote[]>([]);
	onMount(() => {
		if (!lang.limited && !en) void listBookQuotes(6).then((q) => (quotes = q.filter((x) => x.text)));
	});
</script>

<Seo
	title={en ? tes('Libros de inglés gratis (PDF) para hispanohablantes | Language Quiz') : t('Free German Books A1–C2: 12 PDF Textbooks | Language Quiz')}
	description={en
		? tes('Libros de inglés gratis en PDF para hispanohablantes: lugares reales de Estados Unidos, historias, documentos de verdad y práctica, explicado en español. Léelos en línea o descárgalos, sin registro.')
		: t('Twelve free German textbooks (PDF), one per level from A1.1 to C2.2: real places, stories, real documents and practice. Read online or download, no sign-up.')}
	path={en ? ENGLISH_BOOKS_PATH : '/books'}
	only={en}
	image={en ? absoluteUrl('/og/books-en.png') : absoluteUrl((PREFIX_LANGS as readonly string[]).includes(lang.current) ? `/og/books-${lang.current}.png` : '/og/books.png')}
	imageAlt={en ? tes('Las portadas de los libros de inglés') : t('The twelve book covers, A1.1 to C2.2')}
	jsonLd={en
		? [
				bookShelfLd(
					shelf.map((b) => ({
						level: b.level,
						sub: b.sub,
						anchor: b.file,
						name: name(b),
						page: bookPageHref(b, enLang()),
						pdf: bookPdfCanonical(b, 'es'),
						cover: bookCover(b, 'es'),
						languages: ['en', 'es']
					})),
					{ name: tes('Libros de inglés'), pages: shelf[0]?.pages ?? BOOK_PAGES, edition: shelf[0]?.edition?.n ?? 1, date: shelf[0]?.edition?.date ?? BOOK_EDITION.date, about: 'English language' }
				),
				breadcrumbLd([{ name: tes('Inicio'), path: '/' }, { name: tes('Curso de inglés'), path: '/ingles' }, { name: tes('Libros'), path: ENGLISH_BOOKS_PATH }])
			]
		: [
		// Each book with its free PDF in this page's language (A1–A2 editions explained in it).
		bookShelfLd(
			shelf.filter((b) => pdfOffered(b, lang.current)).map((b) => ({
				level: b.level,
				sub: b.sub,
				anchor: b.file,
				// Its own page, in this page's language where the book has that edition.
				page: withLang(hasLocalPdf(b, lang.current) ? lang.current : null, bookPageHref(b)),
				pdf: bookPdfCanonical(b, lang.current),
				cover: bookCover(b, lang.current),
				languages: hasLocalPdf(b, lang.current) ? ['de', lang.current] : levelTranslated(b.level) ? ['de', 'en'] : ['de']
			})),
			{ name: t('The books'), pages: shelf[0]?.pages ?? BOOK_PAGES, edition: shelf[0]?.edition?.n ?? BOOK_EDITION.n, date: shelf[0]?.edition?.date ?? BOOK_EDITION.date }
		),
		breadcrumbLd([{ name: 'Home', path: '/' }, { name: t('Books'), path: '/books' }])
	]}
/>

<SiteNav {courseHref} />

<main class="page-wide">
	<a class="back-link" href={returnTo.path}><Icon name="arrowLeft" size="1em" /> {returnLabel(returnTo.path)}</a>

	<header>
		<h1>{en ? tes('Libros de inglés gratis, A1 a B2') : t('Free German books, A1 to C2')}</h1>
		<p class="lede">
			{#if lang.limited || en}
				{en
					? tes('Un libro por nivel. Cada uno tiene doce capítulos, cada capítulo un lugar real de Estados Unidos: primero las palabras, una foto, una historia, dos reglas, un documento de verdad y la práctica. El audio está a un código QR de distancia. Todo gratis, {n} páginas o más cada uno.', { n: shelf[0]?.pages ?? BOOK_PAGES })
					: t('One book per level, twelve in all: A1.1 to A2.2 in your language, then in German, the way the course goes on. Each has twelve chapters, each chapter a real place in Germany: words first, a photo, a story, two rules, a real document, and the practice. The audio is a QR code away. All free, {pages} pages each.', { pages: germanBookMinPages() })}
			{:else}
			One book per level, twelve in all. Each has twelve chapters, each chapter a real place in
			Germany: words first, a photo, a story, two rules, a real document, and the practice. The
			audio is a QR code away. All free, {germanBookMinPages()} pages or more each.
			{/if}
		</p>
	</header>


	<!-- The grammar charts (diagram book), shown first while their test run is open. English only. -->
	{#if !lang.limited && !en}<ChartsBanner />{/if}

	<!-- Asked before the list: whoever sees twelve free books may know who needs them. -->
	<ShareNudge
		where="books"
		english={en}
		text={en ? tes('Pensé en ti: libros de inglés gratis, con audio. Sin registro y sin pagar nada.') : t('I thought of you: twelve free German books with audio, from A1 to C2. No sign-up, nothing to pay.')}
	/>

	<!-- Which printing this is: a reader with an older PDF can tell at a glance. -->
	<p class="edition">
		{en
			? tes('Edición actual: {n} ({date}). Si tu PDF es más antiguo, descárgalo otra vez.', { n: shelf[0]?.edition?.n ?? 1, date: shelf[0]?.edition?.date ?? BOOK_EDITION.date })
			: t('New edition, January 2027: every book has a new design and new exercises. Working with an older printout? The edition before this one stays free to download, under “Previous edition” beside each book.')}
	</p>

	<ol class="shelf">
		{#each shelf as book (book.level)}
			<li class="book" id={book.file}>
				<a class="cover-link" href={bookReadHref(courseHref, book, 'books')} tabindex="-1" aria-hidden="true">
					<img class="cover" src={bookCover(book, en ? enLang() : lang.current)} alt="" width="640" height="905" loading="lazy" />
				</a>
				<div class="text">
					<p class="where">{book.level}{#if !en && lang.limited && !levelTranslated(book.level)} · {t('Explained in German')}{/if}</p>
					<h2 lang={en ? 'en' : 'de'}><a href={bookPageHref(book, enLang())}>{name(book)} · {book.sub}</a></h2>
					<div class="actions">
						<a class="primary" href={bookReadHref(courseHref, book, 'books')}><Icon name="book" size="1.05em" /> {en ? tes('Leer en línea') : t('Read online')}</a>
						{#if pdfOffered(book, en ? enLang() : lang.current)}
							<a
								class="secondary"
								href={bookPdf(book, en ? enLang() : lang.current)}
								download
								onclick={(e) => {
									trackBookDownload(en ? `English ${book.level}` : book.level, 'books');
									feedback.beforeDownload(e, { href: bookPdf(book, en ? enLang() : lang.current), book: en ? `English ${book.level}` : book.level });
								}}
							>
								<DownloadLabel href={bookPdf(book, en ? enLang() : lang.current)} {en}>PDF · {bookMb(book, en ? enLang() : lang.current)} MB</DownloadLabel>
							</a>
						{/if}
						<a class="secondary" href={bookPageHref(book, enLang())}>{en ? tes('Qué hay dentro') : t('What is inside')} <Icon name="arrowRight" size="1em" /></a>
						{#if !en}<a class="secondary older" href="{bookPageHref(book, enLang())}#editions">{t('Previous edition')}</a>{/if}
					</div>
				</div>
			</li>
		{/each}
	</ol>

	{#if quotes.length}
		<section class="quotes" aria-labelledby="quotes-head">
			<h2 id="quotes-head">What readers say</h2>
			<ul>
				{#each quotes as q (q.id)}
					<li>
						<blockquote>{q.text}</blockquote>
						<p class="by">— {q.name || 'a reader'}{q.book ? `, book ${q.book}` : ''}</p>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</main>

<SiteFooter />

<style>
	.quotes {
		margin-top: 2.5rem;
	}

	.quotes h2 {
		margin: 0 0 1rem;
		font-size: var(--step-2);
	}

	.quotes ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
		gap: 1rem;
	}

	.quotes li {
		padding: 1rem 1.2rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.quotes blockquote {
		margin: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.4;
		color: var(--heading);
		overflow-wrap: anywhere;
	}

	.quotes .by {
		margin: 0.6rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.shelf {
		list-style: none;
		margin: 1.5rem 0 0;
		padding: 0;
		display: grid;
		gap: 1rem;
	}

	.book {
		display: grid;
		grid-template-columns: minmax(0, 6.5rem) minmax(0, 1fr);
		gap: 1.2rem;
		align-items: center;
		padding: 1rem 1.2rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.cover-link {
		display: block;
	}

	.cover {
		width: 100%;
		height: auto;
		border-radius: 3px;
		box-shadow:
			0 16px 28px -20px rgba(31, 58, 95, 0.6),
			0 0 0 1px rgba(31, 58, 95, 0.08);
	}

	.edition {
		margin: 0 0 1.25rem;
		padding: 0.6rem 0.9rem;
		border-left: 3px solid var(--accent, #e0b400);
		background: var(--surface-2, rgba(0, 0, 0, 0.04));
		font-size: 0.92rem;
		color: var(--ink);
	}
	.where {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--accent-ink);
	}

	h2 {
		margin: 0.1rem 0 0.7rem;
		font-size: var(--step-1);
		color: var(--heading);
	}

	h2 a {
		color: inherit;
		text-decoration: none;
	}

	h2 a:hover {
		text-decoration: underline;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.2rem;
		align-items: center;
	}

	.primary {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.6rem 1.1rem;
		border-radius: 6px;
		background: var(--accent-ink);
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}

	.secondary {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: var(--accent-ink);
		font-weight: 700;
		text-decoration: none;
	}
	/* The way to the previous edition: quieter than the actions beside it. */
	.older {
		font-weight: 500;
		color: var(--ink-muted);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>
