<script lang="ts">
	// One book's own page (shared by the German books, /books/a1-1, and the
	// English books, /es/ingles/libros/a1-1: `course` says which): the cover, what it is (free, PDF, which level), its
	// twelve chapters with their places and grammar, how the paper and the app
	// work together, and the questions people ask before they download. The
	// page a search or an AI answer for "free German A1 textbook PDF" lands on;
	// /books stays the shelf of all twelve.
	//
	// In a second language the A1–A2 books have this page at their own address
	// (/ar/books/a1-1), with that edition's PDF and cover and the chapters from
	// the level's overlay; B1–C2 open as the books are, German with this page's
	// own lines translated.
	import { page } from '$app/state';
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import ShareNudge from '$lib/components/ShareNudge.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import Logo from '$lib/components/Logo.svelte';
	import { GERMAN_BOOK_COURSE, bookCover, bookEdition, bookPages, bookPrintings, bookMb, bookOldPdf, bookPdf, bookPdfCanonical, bookPreviousPdf, bookReadHref, bookSlug, hasLocalPdf, printedBooksOf } from '$lib/content/books';
	import { DEFAULT_COURSE, ENGLISH_BOOKS_PATH, ENGLISH_HOME } from '$lib/i18n/paths';
	import { ENGLISH_COURSE } from '$lib/content/englishHome';
	import { lang } from '$lib/i18n/lang.svelte';
	import { enHref, enLang, tes } from '$lib/i18n/tes';
	import { t } from '$lib/i18n/t';
	import { levelTranslated } from '$lib/i18n/available';
	import { inLangBookFront, inLangChapter } from '$lib/i18n/content.svelte';
	import { feedback } from '$lib/state/feedback.svelte';
	import DownloadLabel from '$lib/components/DownloadLabel.svelte';
	import { track, trackBookDownload } from '$lib/services/analytics';
	import { firstExerciseHref } from '$lib/domain/downloadPromo';
	import { ORGANIZATION, absoluteUrl, breadcrumbLd, cefrOf, titleWithSite } from '$lib/seo';

	let { data, course = GERMAN_BOOK_COURSE }: { data: any; course?: string } = $props();

	// The English course's books are written in Spanish already: no overlay, and
	// no German wording (its own lines are spelled out below, in Spanish).
	const en = $derived(course !== GERMAN_BOOK_COURSE);
	const courseHref = $derived(en ? enHref(`/course/${ENGLISH_COURSE}`) : (page.data.site?.courseHref ?? '/'));
	const book = $derived(printedBooksOf(course).find((b) => bookSlug(b) === data.slug)!);
	const level = $derived(book.level);
	const name = $derived(`${en ? 'English' : 'Deutsch'} ${level} · ${book.sub}`);
	const cefr = $derived(cefrOf(level));
	const path = $derived(en ? `${ENGLISH_BOOKS_PATH}/${data.slug}` : `/books/${data.slug}`);
	// The page address of a neighbouring book (the English ones live under /es/ and /pt/).
	const pageOf = (slug: string) => (en ? enHref(`${ENGLISH_BOOKS_PATH}/${slug}`) : `/books/${slug}`);
	// The language of the page: the book's reader's (A1–A2 explain German in the reader's language; from B1 the book is all German).
	const beginner = $derived(en || levelTranslated(level));
	// The language the book teaches, for lang="…" on its own words.
	const taught = $derived(en ? 'en' : 'de');

	// The book's own wording, through the level's overlay in a second language.
	// An English book is Spanish as written; in Portuguese it comes through the English course's overlay.
	const bookCourse = $derived(en ? ENGLISH_COURSE : DEFAULT_COURSE);
	const overlaid = $derived(!en || lang.pt || lang.ar);
	const cover = $derived(overlaid ? inLangBookFront({ cover: data.cover }, level, bookCourse).cover : data.cover);
	const chapters = $derived(overlaid ? data.chapters.map((c: (typeof data.chapters)[number]) => inLangChapter(c, level, bookCourse)) : data.chapters);
	const badge = $derived(cover.badge ?? (en ? tes('para empezar desde cero') : t('for complete beginners')));
	const lede = $derived(
		cover.lede ??
			t('A Späti at midnight. A market in Munich. A flat in Prenzlauer Berg, Sunday cake at Oma’s, the fish market at five in the morning. Twelve chapters, twelve real places, and the German you need in each of them.')
	);
	const realRaw = $derived(cover.real ?? t('A price board, a doorbell, a menu, a form at the Bürgeramt'));
	// Mid-sentence here; English lowers its first letter, other scripts and Turkish's İ are left alone.
	const real = $derived(lang.limited && !en ? realRaw : realRaw.charAt(0).toLowerCase() + realRaw.slice(1));

	// An English book read in Portuguese: A1–A2 are printed in Portuguese, B1 is still the Spanish edition.
	const ptBook = $derived(en && lang.pt && hasLocalPdf(book, 'pt'));
	// In Arabic the same, once its edition is printed (the Spanish-keyed lines above read as Arabic through tes()).
	const arBook = $derived(en && lang.ar && hasLocalPdf(book, 'ar'));
	const edLang = $derived(en ? (ptBook ? 'pt' : arBook ? 'ar' : 'es') : lang.current);
	const pdf = $derived(bookPdf(book, edLang));
	const mb = $derived(bookMb(book, edLang));
	// Of the PDF offered here: a second-language edition is still the first printing.
	const pages = $derived(bookPages(book, edLang));
	const ed = $derived(bookEdition(book, edLang));
	// The edition before this one, still offered to readers in the middle of a printout of it.
	const previous = $derived(bookPreviousPdf(book, edLang));
	const printings = $derived([...bookPrintings(book, edLang)].reverse());
	// The editions of this book (in this language) whose download started in this browser: the list marks them "Yours".
	const mine = $derived(printings.filter((p) => feedback.hasDownloaded(p.n === ed.n ? pdf : `${bookPdfCanonical(book, edLang)}?v=${p.n}`) || feedback.hasDownloaded(bookOldPdf(book, edLang, p.n) ?? '')).map((p) => p.n));
	const coverImg = $derived(bookCover(book, edLang));
	// The link preview: a wide PNG with the cover on it (tool/og-images.mjs), not
	// the tall WebP cover, which previews cropped or skip altogether. An English
	// book's Portuguese edition has its own card ("book-en-a1-1-pt.png").
	const shareImg = $derived(en ? `/og/book-${book.cover}${ptBook ? '-pt' : ''}.png` : coverImg.replace(/^\/img\/book-(.+)-front(-[a-z]{2})?\.webp$/, '/og/book-$1$2.png'));
	const readHref = $derived(bookReadHref(courseHref, book));

	const places = $derived(en && cover.places ? cover.places : chapters.slice(0, 4).map((c: { world: string }) => c.world).join('; '));
	const description = $derived(
		en
			? ptBook
				? tes('{name}: un libro de inglés gratis de {pages} páginas (PDF) para el nivel {level}, explicado en portugués. Doce capítulos, cada uno en un lugar real de Estados Unidos, con historias, gramática, audio y ejercicios. Sin registro.', { name, pages, level })
				: tes('{name}: un libro de inglés gratis de {pages} páginas (PDF) para el nivel {level}, explicado en español. Doce capítulos, cada uno en un lugar real de Estados Unidos, con historias, gramática, audio y ejercicios. Sin registro.', { name, pages, level })
			: t('{name}: a free {pages}-page German textbook (PDF) for level {level}. Twelve chapters, each a real place, with stories, grammar, audio and exercises. No sign-up.', {
			name,
			pages,
			level
		})
	);

	const faqsEs = $derived([
		{
			q: tes('¿{name} es de verdad gratis?', { name }),
			a: tes('Sí. El libro entero es un PDF gratis: las {pages} páginas, los doce capítulos y las respuestas. No hay nada que pagar, ni prueba ni registro; la descarga empieza al tocar el botón. También puedes leer todas las páginas en línea antes.', { pages })
		},
		{
			q: tes('¿Para quién es este libro?'),
			a: ptBook
				? tes('Para adultos que hablan portugués y aprenden inglés en el nivel {level} ({cefr} en la escala europea MCER), {badge}. Todas las explicaciones están en portugués de Brasil. El inglés es el de Estados Unidos.', { level, cefr, badge })
				: tes('Para adultos que hablan español y aprenden inglés en el nivel {level} ({cefr} en la escala europea MCER), {badge}. Todas las explicaciones están en español, con los errores típicos de quien habla español. El inglés es el de Estados Unidos.', { level, cefr, badge })
		},
		{
			q: tes('¿El libro tiene audio?'),
			a: tes('Sí. Cada capítulo tiene un código QR y un código corto de página; escanéalo o escríbelo en languagequiz.org y la historia se oye en voces en inglés, gratis y sin cuenta.')
		},
		{
			q: tes('¿Cómo reviso mis respuestas?'),
			a: tes('De dos maneras. Las respuestas están impresas al final del libro. O usa el código pequeño de la página: la app abre los mismos ejercicios, revisa cada respuesta y explica cada error.')
		},
		{
			q: tes('¿Puedo imprimirlo?'),
			a: tes('Sí. Las páginas son A4 y están hechas para el papel: imprime el libro entero o un capítulo a la vez, y escribe en él. Cada libro tiene el mismo formato de {pages} páginas.', { pages })
		}
	]);
	const faqsDe = $derived([
		{
			q: t('Is Deutsch {level} really free?', { level }),
			a: t('Yes. The whole book is a free PDF: all {pages} pages, twelve chapters and the answer key. There is nothing to pay, no trial and no sign-up; the download starts when you tap the button. You can also read every page online first.', { pages: pages })
		},
		{
			q: t('Who is this book for?'),
			a: beginner
				? t('For adults learning German at level {level} ({cefr} on the European CEFR scale), {badge}. The explanations are in your own language: the book exists in English, Arabic, French, Spanish, Turkish and Ukrainian.', { level, cefr, badge })
				: t('For adults learning German at level {level} ({cefr} on the European CEFR scale), {badge}. From B1 on the book explains German in German, the way a course at this level does; the app shows a translation of every explanation at a tap.', { level, cefr, badge })
		},
		{
			q: t('Does the book have audio?'),
			a: t('Yes. Every chapter has a QR code and a short page code; scan it or type it at languagequiz.org and the story is read aloud by German voices, free and without an account.')
		},
		{
			q: t('How do I check my answers?'),
			a: t('Two ways. The answer key is printed at the back of the book. Or use the small code on the page: the app opens the same exercises, checks each answer and explains every mistake.')
		},
		{
			q: t('Can I print it?'),
			a: t('Yes. The pages are A4 and made for paper: print the whole book or one chapter at a time, and write in it. All twelve books, from A1.1 to C2.2, have the same {pages}-page layout.', { pages: pages })
		}
	]);

	const faqs = $derived(en ? faqsEs : faqsDe);

	// The book and its app in four verbs: the label under the lede, and the
	// heading of the section that says what each one is.
	const verbs = $derived(en ? [tes('Léelo.'), tes('Escúchalo.'), tes('Dilo.'), tes('Compruébalo.')] : [t('Read it.'), t('Hear it.'), t('Speak it.'), t('Check it.')]);
	// The same four round the seal on the cover, in capitals without their full stops.
	const sealLang = $derived(en ? enLang() : lang.current);
	const sealText = $derived(verbs.map((v) => v.replace(/\.$/, '')).join(' · ').toLocaleUpperCase(sealLang) + ' · ');

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': ['Book', 'LearningResource'],
			name,
			alternateName: en ? `English ${level} textbook` : `German ${level} textbook`,
			description: lede,
			image: absoluteUrl(coverImg),
			bookFormat: 'https://schema.org/EBook',
			bookEdition: String(ed.n),
			datePublished: ed.date,
			numberOfPages: pages,
			inLanguage: en ? ['en', 'es'] : beginner ? ['de', hasLocalPdf(book, lang.current) ? lang.current : 'en'] : ['de'],
			educationalLevel: `CEFR ${level}`,
			learningResourceType: 'Textbook',
			teaches: en ? `English at CEFR level ${level}` : `German at CEFR level ${level}`,
			about: { '@type': 'Thing', name: en ? 'English language' : 'German language' },
			author: ORGANIZATION,
			publisher: ORGANIZATION,
			isAccessibleForFree: true,
			encoding: { '@type': 'MediaObject', contentUrl: absoluteUrl(bookPdfCanonical(book, edLang)), encodingFormat: 'application/pdf' },
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
			hasPart: chapters.map((c: { n: number; title: string; subtitle: string }) => ({
				'@type': 'Chapter',
				position: c.n,
				name: c.title,
				description: c.subtitle
			}))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
		},
		breadcrumbLd(
			en
				? [
						{ name: tes('Inicio'), path: '/' },
						{ name: tes('Curso de inglés'), path: ENGLISH_HOME },
						{ name: tes('Libros'), path: ENGLISH_BOOKS_PATH },
						{ name, path }
					]
				: [
						{ name: 'Home', path: '/' },
						{ name: t('Books'), path: '/books' },
						{ name, path }
					]
		)
	]);

	// The way from this page into the app: the book's first chapter there. Counted by where it was
	// tapped (the hero's button, the line under it, the seal on the cover), to see which one points best.
	const appHref = $derived(`${courseHref}/book2/${level}/${chapters[0].id}`);
	const appLine = $derived(
		en ? tes('Léelo en el libro. Escúchalo, dilo y compruébalo en la app gratuita.') : t('Read it in the book. Hear it, speak it and check it in the free app.')
	);
	// Straight into practice, where the level has an exercise that starts with a game
	// (domain/downloadPromo): the hero's app button opens it instead of chapter 1, which
	// the seal, the line under the buttons and the chapter list still lead to.
	const exerciseHref = $derived.by(() => {
		const href = firstExerciseHref(level, en);
		return href && (en ? enHref(href) : `${courseHref}${href.replace(/^\/course\/[^/]+/, '')}`);
	});
	function toApp(from: 'hero' | 'line' | 'seal' | 'exercise') {
		track('book_page_app', { book: en ? `English ${level}` : level, from });
	}

	function download(e: MouseEvent) {
		trackBookDownload(en ? `English ${level}` : level, 'book_page');
		feedback.beforeDownload(e, { href: pdf, book: en ? `English ${level}` : level });
	}
</script>

<Seo
	title={titleWithSite(en ? tes('{book}: libro de inglés gratis {cefr} (PDF)', { book: name.split(' · ')[0], cefr }) : t('Deutsch {level}: Free German {cefr} Textbook (PDF)', { level, cefr }))}
	{description}
	{path}
	only={en}
	image={absoluteUrl(shareImg)}
	imageAlt={en ? tes('La portada de {name}', { name }) : t('The cover of {name}', { name })}
	{jsonLd}
/>

<SiteNav {courseHref} />

<main class="page-wide">
	<a class="back-link" href={en ? enHref(ENGLISH_BOOKS_PATH) : '/books'}><Icon name="arrowLeft" size="1em" /> {en ? tes('Todos los libros') : t('All twelve books')}</a>

	<header class="hero">
		<div class="cover-wrap">
			<a class="cover-link" href={readHref} tabindex="-1" aria-hidden="true">
				<img class="cover" src={coverImg} alt="" width="640" height="905" />
			</a>
			<!-- The book and its app in four verbs, as a round seal on the cover's corner: the app's mark in the
			     middle, the verbs round it. Small, like the cover's own level roundel; the section below says it in full. -->
			<!-- Named by hidden text, not aria-label: the ring's words are visible, and a label that
			     does not contain them fails voice control (axe label-content-name-mismatch). -->
			<a class="seal" href={appHref} onclick={() => toApp('seal')}>
				<!-- Arabic letters join, and a ring pulls them apart: there the seal is the mark alone, larger. -->
				{#if sealLang !== 'ar'}
					<svg viewBox="0 0 120 120" aria-hidden="true">
						<path id="seal-ring" d="M60,60 m-45.5,0 a45.5,45.5 0 1,1 91,0 a45.5,45.5 0 1,1 -91,0" fill="none" />
						<text><textPath href="#seal-ring" textLength="283" lengthAdjust="spacingAndGlyphs">{sealText}</textPath></text>
					</svg>
				{/if}
				<Logo tile size={sealLang === 'ar' ? '58%' : '42%'} />
				<!-- Last, so the ring stays the first child its style looks for. -->
				<span class="sr-only">{appLine}</span>
			</a>
		</div>
		<div class="hero-text">
			<p class="kicker">{en ? tes('Libro de inglés gratis') : t('Free German textbook')} · <span dir="ltr">{level}</span> · {badge}</p>
			<h1><bdi lang={taught}>{en ? 'English' : 'Deutsch'} {level}</bdi> <span class="sub"><bdi lang={taught}>{book.sub}</bdi></span></h1>
			<p class="lede">{lede}</p>
			<div class="actions">
				<a class="primary" href={pdf} download onclick={download}>
					<DownloadLabel href={pdf} {en} again>{en ? tes('Descargar el PDF') : t('Download the PDF')} · <span dir="ltr">{mb} MB</span></DownloadLabel>
				</a>
				{#if exerciseHref}
					<a class="app-btn" href={exerciseHref} onclick={() => toApp('exercise')}>
						<Logo tile size="1.5em" /> {en ? tes('Prueba el primer ejercicio · 2 min') : t('Try the first exercise · 2 min')}
					</a>
				{:else}
					<a class="app-btn" href={appHref} onclick={() => toApp('hero')}>
						<Logo tile size="1.5em" /> {en ? tes('Prueba el capítulo 1 en la app') : t('Try chapter 1 in the app')}
					</a>
				{/if}
				<a class="secondary" href={readHref}><Icon name="book" size="1.05em" /> {en ? tes('Leer en línea') : t('Read online')}</a>
			</div>
			<!-- What the app is for, in the seal's four verbs: the one line that says "app". -->
			<p class="pitch"><a href={appHref} onclick={() => toApp('line')}>{appLine}</a></p>
			<p class="terms">{en ? tes('Gratis. Sin registro, sin correo, sin anuncios.') : t('Free. No sign-up, no email, no ads.')}</p>
		</div>
	</header>

	<dl class="facts">
		<div><dt>{en ? tes('Nivel') : t('Level')}</dt><dd><bdi>{level}</bdi> <span>{en ? tes('MCER') : 'CEFR'} {cefr}</span></dd></div>
		<div><dt>{en ? tes('Páginas') : t('Pages')}</dt><dd>{pages} <span>{en ? tes('A4, hecho para imprimir') : t('A4, made to print')}</span></dd></div>
		<div><dt>{en ? tes('Capítulos') : t('Chapters')}</dt><dd>12 <span>{en ? tes('cada uno en un lugar real') : t('each a real place')}</span></dd></div>
		<div><dt>{en ? tes('Palabras') : t('Words')}</dt><dd>{data.words} <span>{en ? tes('cada una con su significado') : beginner ? t('each with its meaning') : t('in word lists')}</span></dd></div>
		<div><dt>{en ? tes('Explicado en') : t('Explained in')}</dt><dd>{en ? (ptBook ? tes('portugués') : tes('español')) : beginner ? t('your language') : t('German')} <span>{en ? tes('inglés de Estados Unidos') : beginner ? t('six language editions') : t('as courses are from B1')}</span></dd></div>
		<div><dt>{en ? tes('Edición') : t('Edition')}</dt><dd>{ed.n} <span>{ed.date}</span></dd></div>
	</dl>
	<p class="updates">
		{en ? tes('Un libro corregido sale como una edición nueva.') : t('A corrected book comes out as a new edition.')}
		<a href="/newsletter?from=book-page{en ? '-en' : ''}">{en ? tes('Recibe las nuevas ediciones por correo') : t('Get new editions by email')}</a>
	</p>
	{#if previous}
		<!-- The redesign changed every page: the book people already printed stays one tap away. -->
		<aside class="previous" id="editions">
			<div>
				<b>{t('Already working with the book before this one?')}</b>
				<span>{t('It stays here, unchanged. Its page numbers and exercises match your printout, and its codes keep working.')}</span>
				<span class="where">{t('Which edition do you have? It is printed at the bottom of every page, for example “Ed. {n}”, and on page 2.', { n: previous.n })}</span>
			</div>
			<a href={previous.href} download onclick={() => track('book_previous_download', { level, lang: edLang, n: previous.n })}>
				<span>{t('Previous edition (PDF)')}</span>
				<small><b dir="ltr">Ed. {previous.n}</b> · <span dir="ltr">{previous.date}</span> · {t('{n} pages', { n: previous.pages })}</small>
			</a>
		</aside>
	{/if}
	<!-- Every printing of this book: a reader holding an older PDF can see what they are missing. -->
	<!-- Opened on arrival from an "Older editions" link (…#editions), so the downloads are in view at once. -->
	<details class="printings" open={page.url.hash === '#editions'}>
		<summary>{en ? tes('Ediciones') : previous ? t('All editions, each to download') : t('Editions')}</summary>
		<ol reversed>
			{#each printings as p (p.n)}
				<li><b dir="ltr">Ed. {p.n}</b> <span dir="ltr">{p.date}</span>{#if mine.includes(p.n)} <em class="mine">{t('downloaded here')}</em>{/if} · {en ? tes('{n} páginas', { n: p.pages }) : t('{n} pages', { n: p.pages })}<br />{t(p.note)}
					{#if bookOldPdf(book, edLang, p.n)}
						<br /><a href={bookOldPdf(book, edLang, p.n)} download onclick={() => track('book_previous_download', { level, lang: edLang, n: p.n })}>{t('Download this edition (PDF)')}</a>
					{/if}
				</li>
			{/each}
		</ol>
		<p>{en ? tes('La descarga es siempre la edición más reciente.') : previous ? t('The big button is always the newest edition.') : t('The download is always the newest edition.')}</p>
	</details>

	<!-- The same ask as the shelf's (where most shares start), for the visitors a
	     search or an AI answer sends straight to this book: this book, by name. -->
	<ShareNudge
		where="book_page"
		english={en}
		text={en
			? `Pensé en ti: ${name.split(' · ')[0]}, un libro de inglés gratis con audio. Sin registro y sin pagar nada.`
			: t('I thought of you: {book}, a free German textbook with audio. No sign-up, nothing to pay.', { book: `Deutsch ${level}` })}
	/>

	<section aria-labelledby="inside-title">
		<h2 id="inside-title">{en ? tes('Qué hay en el libro') : t('What is in the book')}</h2>
		<p class="intro">
			{en
				? `Cada capítulo es un lugar: ${places}, y ocho más. El lugar te da las palabras, las palabras llevan una historia y la historia lleva la gramática. Cada capítulo tiene las palabras con imágenes, una foto para conversar, una historia, dos páginas de gramática, un documento de verdad (${real}) y práctica.`
				: t('Every chapter is one place: {places}, and eight more. The place gives you the words, the words carry a story, and the story carries the grammar. Each chapter has the words with pictures, a photo to talk about, a story, two grammar pages, a real document ({real}) and practice.', { places, real })}
			{#if data.extras}{en ? tes('Después del último capítulo vienen {n} textos más largos para leer y escuchar.', { n: data.extras }) : t('After the last chapter come {n} longer texts to read and hear.', { n: data.extras })}{/if}
		</p>

		<ol class="chapters">
			{#each chapters as c (c.id)}
				<li class="chapter">
					<img src="/img/photo/web/{c.photo}.jpg" alt={c.world} width="1400" height="933" loading="lazy" decoding="async" />
					<div class="ch-text">
						<p class="ch-n">{en ? tes('Capítulo {n}', { n: c.n }) : t('Chapter {n}', { n: c.n })} · <span lang={taught}>{c.world}</span></p>
						<h3 lang={taught}>{c.title}</h3>
						<p class="ch-sub" lang={beginner ? undefined : 'de'}>{c.subtitle}</p>
						<p class="ch-grammar"><b>{en ? tes('Gramática:') : t('Grammar:')}</b> <span lang={taught}>{c.grammar.join(' · ')}</span></p>
						<p class="ch-grammar"><b>{en ? tes('Historia:') : t('Story:')}</b> <span lang={taught}>{c.story}</span></p>
						<details>
							<summary>{en ? tes('Después de este capítulo puedes …') : t('After this chapter you can …')}</summary>
							<ul lang={beginner ? undefined : 'de'}>
								{#each c.canDo as can, i (i)}<li>{can}</li>{/each}
							</ul>
							<a class="ch-open" href="{courseHref}/book2/{level}/{c.id}">{en ? tes('Este capítulo en la app') : t('This chapter in the app')} <Icon name="arrowRight" size="1em" /></a>
						</details>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<section class="together" aria-labelledby="together-title">
		<h2 id="together-title">{verbs.join(' ')}</h2>
		<p class="intro">
			<b>{verbs[0]}</b>
			{en
				? tes('El libro está completo en papel. Pero cada página lleva un código corto (como languagequiz.org/b/e11-02) y cada capítulo un código QR. Abren la misma página en la app gratis, donde puedes:')
				: t('The book is complete on paper. But every page carries a short code (like {code}) and every chapter a QR code. They open the same page in the free app, where you can:', { code: 'languagequiz.org/b/a1-07' })}
		</p>
		<ul>
			<li>
				<Icon name="headphones" size="1.5em" />
				<div><b>{en ? tes('Escúchalo.') : t('Hear it.')}</b> {en ? tes('La historia de cada capítulo, leída en voz alta por voces en inglés.') : t('The story of every chapter, read aloud by German voices.')}</div>
			</li>
			<li>
				<Icon name="mic" size="1.5em" />
				<div><b>{verbs[2]}</b> {en ? tes('Dilo en voz alta: repite después de la voz y luego habla del capítulo con tu propia IA.') : t('Say it out loud: repeat after the voice, then talk about the chapter with your own AI.')}</div>
			</li>
			<li>
				<Icon name="check" size="1.5em" />
				<div><b>{en ? tes('Compruébalo.') : t('Check it.')}</b> {en ? tes('Los ejercicios de la página, revisados respuesta por respuesta, con la razón de cada error.') : t('The page’s exercises, checked answer by answer, with the reason for every mistake.')}</div>
			</li>
		</ul>
		<a class="app-link" href="{courseHref}/level/{level}">{en ? tes('Ver el curso {level} en la app', { level }) : t('See the {level} course in the app', { level })} <Icon name="arrowRight" size="1em" /></a>
	</section>

	<section class="faq" aria-labelledby="faq-title">
		<h2 id="faq-title">{en ? tes('Antes de descargar') : t('Before you download')}</h2>
		{#each faqs as f (f.q)}
			<h3>{f.q}</h3>
			<p>{f.a}</p>
		{/each}
	</section>

	<div class="again">
		<a class="primary" href={pdf} download onclick={download}>
			<DownloadLabel href={pdf} {en} again>{en ? tes('Descargar English {level} (PDF, {mb} MB)', { level, mb }) : t('Download Deutsch {level} (PDF, {mb} MB)', { level, mb })}</DownloadLabel>
		</a>
		<a class="secondary" href={readHref}><Icon name="book" size="1.05em" /> {en ? tes('Leer en línea') : t('Read online')}</a>
	</div>

	<nav class="neighbours" aria-label={en ? tes('Otros libros') : t('Other books')}>
		{#if data.prev}
			<a class="prev" href={pageOf(data.prev.slug)}>
				<Icon name="arrowLeft" size="1em" />
				<span><small>{en ? tes('El libro anterior') : t('The book before')}</small><b lang={taught} dir="ltr">{en ? 'English' : 'Deutsch'} {data.prev.level} · {data.prev.sub}</b></span>
			</a>
		{/if}
		{#if data.next}
			<a class="next" href={pageOf(data.next.slug)}>
				<span><small>{en ? tes('El siguiente libro') : t('The next book')}</small><b lang={taught} dir="ltr">{en ? 'English' : 'Deutsch'} {data.next.level} · {data.next.sub}</b></span>
				<Icon name="arrowRight" size="1em" />
			</a>
		{/if}
	</nav>
</main>

<SiteFooter />

<style>
	.updates {
		margin: -0.5rem 0 2rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.hero {
		display: grid;
		grid-template-columns: minmax(0, 17rem) minmax(0, 1fr);
		gap: 2.2rem;
		align-items: center;
	}

	.cover-wrap {
		position: relative;
	}

	.cover-link {
		display: block;
	}

	.cover {
		width: 100%;
		height: auto;
		border-radius: 4px;
		box-shadow:
			0 30px 44px -28px rgba(31, 58, 95, 0.7),
			0 0 0 1px rgba(31, 58, 95, 0.08);
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-size: var(--step--1);
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	h1 {
		margin: 0;
		font-size: var(--step-4);
		line-height: 1.08;
		color: var(--heading);
	}

	h1 .sub {
		display: block;
		margin-top: 0.2rem;
		font-size: var(--step-2);
		font-weight: 600;
		color: var(--accent-ink);
	}

	.lede {
		margin: 1rem 0 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.45;
		color: var(--heading);
	}

	/* A die-cut round sticker: a white edge, a hard shadow, a little crooked. */
	.seal {
		position: absolute;
		inset-block-start: -1.7rem;
		inset-inline-end: -1.2rem;
		display: grid;
		place-items: center;
		width: clamp(6.4rem, 44%, 7.6rem);
		aspect-ratio: 1;
		border: 4px solid #fff;
		border-radius: 50%;
		background: var(--accent-ink);
		box-shadow:
			0 0 0 1.5px var(--heading),
			4px 5px 0 0 var(--heading);
		transform: rotate(8deg);
	}

	.seal:hover {
		filter: brightness(1.08);
	}

	.seal > svg:first-child {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.seal text {
		fill: #fff;
		font-family: 'Inter Variable', 'Inter', system-ui, sans-serif;
		font-size: 10.6px;
		font-weight: 800;
		letter-spacing: 0.04em;
	}

	/* The app's mark in the middle, white-edged, straight again. */
	.seal :global(svg.logo) {
		border-radius: 24%;
		box-shadow: 0 0 0 2.5px #fff;
		transform: rotate(-8deg);
	}

	.actions,
	.again {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem 1.4rem;
		align-items: center;
		margin-top: 1.4rem;
	}

	.primary {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.9rem;
		padding: 0.7rem 1.3rem;
		border-radius: 6px;
		background: var(--accent-ink);
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}

	.primary:hover {
		filter: brightness(1.08);
	}

	/* The app's own button: the mark and the navy of the app bar, beside the download. */
	.app-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-height: 2.9rem;
		padding: 0.55rem 1.2rem 0.55rem 0.7rem;
		border-radius: 6px;
		background: var(--heading);
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}

	.app-btn:hover {
		filter: brightness(1.15);
	}

	.app-btn :global(svg.logo) {
		border-radius: 24%;
		box-shadow: 0 0 0 1.5px rgb(255 255 255 / 0.85);
	}

	.pitch {
		margin: 1rem 0 0;
		font-weight: 600;
		line-height: 1.45;
	}

	.pitch a {
		color: var(--heading);
		text-decoration-color: var(--accent);
		text-underline-offset: 0.2em;
	}

	.secondary {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.9rem;
		color: var(--accent-ink);
		font-weight: 700;
		text-decoration: none;
	}

	.terms {
		margin: 0.7rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.previous {
		/* Arriving by #editions: some air above, so the box is not glued to the top edge. */
		scroll-margin-top: 5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.5rem;
		margin: 1rem 0 0;
		padding: 0.9rem 1.1rem;
		border: 1px solid var(--line);
		border-inline-start: 4px solid var(--navy);
		border-radius: 0.5rem;
		font-size: var(--step--1);
	}
	.previous div {
		flex: 1 1 16rem;
		display: grid;
		gap: 0.15rem;
	}
	.previous b {
		color: var(--ink);
	}
	.previous div span {
		color: var(--ink-muted);
	}
	.previous .where {
		color: var(--ink);
	}
	.mine {
		font-style: normal;
		font-weight: 600;
		color: var(--navy);
		background: color-mix(in srgb, var(--navy) 10%, transparent);
		border-radius: 0.3rem;
		padding: 0 0.4rem;
	}
	.previous a {
		display: grid;
		gap: 0.1rem;
		padding: 0.55rem 1rem;
		border: 1.5px solid var(--navy);
		border-radius: 0.5rem;
		color: var(--navy);
		font-weight: 700;
		text-decoration: none;
	}
	.previous a small {
		font-weight: 400;
		color: var(--ink-muted);
	}

	.printings {
		margin: 0.75rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}
	.printings summary {
		cursor: pointer;
		font-weight: 600;
		color: var(--ink);
	}
	.printings ol {
		list-style: none;
		margin: 0.5rem 0;
		padding: 0;
		display: grid;
		gap: 0.5rem;
	}
	.printings a {
		color: var(--navy);
		font-weight: 600;
	}
	.printings p {
		margin: 0;
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(8.5rem, 1fr));
		gap: 1px;
		margin: 2.4rem 0 0;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--line);
		overflow: hidden;
	}

	.facts div {
		padding: 0.8rem 1rem;
		background: var(--surface);
	}

	.facts dt {
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.facts dd {
		margin: 0.1rem 0 0;
		font-size: var(--step-1);
		font-weight: 700;
		color: var(--heading);
	}

	.facts dd span {
		display: block;
		font-size: var(--step--1);
		font-weight: 400;
		color: var(--ink-muted);
	}

	section {
		margin-top: 3rem;
	}

	h2 {
		margin: 0 0 0.6rem;
		font-size: var(--step-3);
		color: var(--heading);
	}

	.intro {
		max-width: 44rem;
		margin: 0;
		line-height: 1.65;
	}

	.chapters {
		list-style: none;
		margin: 1.6rem 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
		gap: 1.2rem;
	}

	.chapter {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		overflow: hidden;
	}

	.chapter img {
		width: 100%;
		height: auto;
		aspect-ratio: 3 / 2;
		object-fit: cover;
	}

	.ch-text {
		padding: 0.9rem 1.1rem 1.1rem;
	}

	.ch-n {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--accent-ink);
	}

	h3 {
		margin: 0.15rem 0 0.25rem;
		font-size: var(--step-1);
		line-height: 1.2;
		color: var(--heading);
	}

	.ch-sub {
		margin: 0 0 0.6rem;
		line-height: 1.5;
	}

	.ch-grammar {
		margin: 0.2rem 0 0;
		font-size: var(--step--1);
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.ch-grammar b {
		color: var(--ink);
	}

	details {
		margin-top: 0.7rem;
		font-size: var(--step--1);
	}

	summary {
		min-height: 1.75rem;
		font-weight: 700;
		color: var(--accent-ink);
		cursor: pointer;
	}

	details ul {
		margin: 0.4rem 0 0.6rem;
		padding-inline-start: 1.1rem;
		line-height: 1.55;
	}

	.ch-open {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-weight: 700;
		color: var(--accent-ink);
		text-decoration: none;
	}

	.together {
		padding: 1.6rem 1.6rem 1.7rem;
		border-radius: var(--radius);
		background: var(--surface-alt);
	}

	.together ul {
		list-style: none;
		margin: 1.2rem 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: 1rem 1.6rem;
	}

	.together li {
		display: flex;
		gap: 0.8rem;
		align-items: flex-start;
		line-height: 1.55;
		color: var(--ink);
	}

	.together li :global(svg) {
		flex: none;
		margin-top: 0.1rem;
		color: var(--accent-ink);
	}

	.app-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: 1.3rem;
		font-weight: 700;
		color: var(--accent-ink);
		text-decoration: none;
	}

	.faq h3 {
		margin: 1.3rem 0 0.2rem;
		font-size: var(--step-0);
	}

	.faq p {
		max-width: 44rem;
		margin: 0;
		line-height: 1.65;
	}

	.again {
		margin: 2.4rem 0 2rem;
	}

	.neighbours {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
		margin-top: 2.5rem;
	}

	.neighbours a {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.9rem 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--heading);
		text-decoration: none;
	}

	.neighbours .next {
		grid-column: 2;
		justify-content: flex-end;
		text-align: end;
	}

	.neighbours small {
		display: block;
		color: var(--ink-muted);
	}

	@media (max-width: 40rem) {
		.hero {
			grid-template-columns: 1fr;
			gap: 1.4rem;
		}

		.cover-wrap {
			width: fit-content;
		}

		.cover-link {
			max-width: 11rem;
		}

		/* On a phone the cover has free room beside it: the seal is smaller, sits mostly off the cover, and its shadow is soft. */
		.seal {
			inset-block-start: 0.7rem;
			inset-inline-end: -4.3rem;
			width: 5.7rem;
			border-width: 3px;
			box-shadow: 0 6px 14px -6px rgb(31 58 95 / 0.55);
			transform: rotate(6deg);
		}

		.neighbours {
			grid-template-columns: 1fr;
		}

		.neighbours .next {
			grid-column: 1;
		}
	}
</style>
