import { courseLangs } from '$lib/domain/learning';
import { MATCH_CHATS } from '$lib/domain/matchChat';
import { courses, loadCourse } from '$lib/content';
import { SITE_URL } from '$lib/seo';
import { ENGLISH_HOME, ENGLISH_INDEXED, INDEXED_LANGS, localPages, withLang } from '$lib/i18n/paths';
import { coursePaths, DICTIONARY_PATH, lastModified, SHARED_WORD_PATHS } from '$lib/server/lastmod';
import { nouns, verbs } from '$lib/server/words';
import { wordSlug } from '$lib/domain/words';
import { LITERATURE } from '$lib/content/literature';
import { CHARTS_BOOK } from '$lib/content/charts';
import { ISSUES } from '$lib/content/newsletter';
import { GERMAN_FAQ } from '$lib/content/germanFaq';
import { BOOKS, bookPageHref, bookPdf, hasLocalPdf, printedBooksOf } from '$lib/content/books';
import { ENGLISH_COURSE } from '$lib/domain/learning';
import { ENGLISH_BOOKS_PATH, ENGLISH_LEVEL_TEST, ENGLISH_NEWS_PATH } from '$lib/i18n/paths';
import type { LocalLang, UiLang } from '$lib/i18n/lang.svelte';
import { kafkaStages } from '$lib/server/kafka';
import type { RequestHandler } from './$types';

export const prerender = true;

/**
 * A real sitemap, generated from the content rather than hand-maintained.
 * Each URL's <lastmod> is the date of the last commit that touched the
 * content it is built from, so a crawler can tell what actually changed
 * rather than seeing every page "updated" on every deploy.
 */
export const GET: RequestHandler = async () => {
	const today = lastModified('src/routes/+page.svelte', 'src/routes/+page.server.ts');
	const wordsDate = lastModified(...SHARED_WORD_PATHS);
	const urls: { loc: string; lastmod: string; priority: string }[] = [
		{ loc: '/', lastmod: today, priority: '1.0' },
		{ loc: '/changelog', lastmod: lastModified('src/lib/content/changelog.ts'), priority: '0.4' },
		{ loc: '/changelog/review-2026-11', lastmod: lastModified('src/routes/changelog/review-2026-11'), priority: '0.3' },
		{ loc: '/credits', lastmod: lastModified('src/routes/credits'), priority: '0.2' },
		{ loc: '/about', lastmod: lastModified('src/routes/about'), priority: '0.5' },
		{ loc: '/contact', lastmod: lastModified('src/routes/contact'), priority: '0.3' },
		{ loc: '/newsletter', lastmod: lastModified('src/routes/newsletter/+page.svelte'), priority: '0.3' },
		...ISSUES.map((i) => ({ loc: `/newsletter/${i.slug}`, lastmod: lastModified(`src/lib/content/newsletter/${i.slug}.json`), priority: '0.5' })),
		{ loc: '/legal', lastmod: lastModified('src/routes/legal'), priority: '0.2' },
		{ loc: '/stories', lastmod: lastModified('src/lib/domain/stories.ts'), priority: '0.6' },
		{ loc: '/literature', lastmod: lastModified('src/lib/content/literature.ts'), priority: '0.6' },
		{ loc: '/charts', lastmod: lastModified('src/lib/content/charts.json', 'src/routes/charts'), priority: '0.7' },
		{ loc: CHARTS_BOOK.pdf, lastmod: lastModified('src/lib/content/charts.json'), priority: '0.5' },
		{ loc: '/books', lastmod: lastModified('src/lib/content/books.ts', 'static/books/v2'), priority: '0.7' },
		{ loc: '/start', lastmod: lastModified('src/routes/start'), priority: '0.6' },
		{ loc: '/courses', lastmod: lastModified('src/routes/courses', 'src/lib/components/WelcomeHome.svelte'), priority: '0.8' },
		// The English course's own pages, in each of its finished languages (/es/, later /pt/).
		...ENGLISH_INDEXED.flatMap((l) => [
			{ loc: withLang(l, ENGLISH_HOME), lastmod: lastModified('src/lib/content/englishHome.ts'), priority: '0.9' },
			// The English books' shelf, once a book is printed.
			...(printedBooksOf(ENGLISH_COURSE).length ? [{ loc: withLang(l, ENGLISH_BOOKS_PATH), lastmod: lastModified('src/lib/content/books.ts', 'static/books/v2/en_cert_a1'), priority: '0.8' }] : []),
			{ loc: withLang(l, ENGLISH_NEWS_PATH), lastmod: lastModified('src/lib/content/changelog.ts'), priority: '0.4' },
			{ loc: withLang(l, ENGLISH_LEVEL_TEST), lastmod: lastModified('src/routes/ingles/nivel', 'assets/content/wordcheck/en.json'), priority: '0.7' }
		]),
		{ loc: '/level-check', lastmod: lastModified('src/routes/level-check'), priority: '0.7' },
		{ loc: '/level-check/test', lastmod: lastModified('src/routes/level-check/test', 'src/lib/domain/placement.ts'), priority: '0.7' },
		{ loc: '/level-check/words', lastmod: lastModified('src/routes/level-check', 'assets/content/wordcheck/de.json'), priority: '0.7' },
		// The boards' front page; the topics themselves load live and stay noindex.
		{ loc: '/forum', lastmod: lastModified('src/routes/forum'), priority: '0.4' },
		{ loc: '/words', lastmod: wordsDate, priority: '0.6' },
		{ loc: '/words/nouns', lastmod: wordsDate, priority: '0.7' },
		{ loc: '/words/verbs', lastmod: wordsDate, priority: '0.7' },
		{ loc: '/words/dictionary', lastmod: lastModified(DICTIONARY_PATH), priority: '0.7' }
	];

	// German FAQ: one page per question people search about German.
	const faqDate = lastModified('src/lib/content/germanFaq.ts');
	urls.push({ loc: '/german-faq', lastmod: faqDate, priority: '0.7' });
	for (const f of GERMAN_FAQ) urls.push({ loc: `/german-faq/${f.slug}`, lastmod: faqDate, priority: '0.7' });

	// The course's twelve books as files, and each second-language edition: a
	// search engine and an AI answer index a PDF's text and title, so "free
	// German A1 textbook PDF" can land straight on the book.
	for (const book of BOOKS) {
		// The book's own page: contents, chapters, the download.
		urls.push({
			loc: bookPageHref(book),
			lastmod: lastModified('src/routes/books', `assets/content/book2/${courses[0].id}/${book.file}.json`),
			priority: book.level === 'A1.1' ? '0.9' : '0.8'
		});
		const editions: UiLang[] = ['en', ...(Object.keys(book.local ?? {}) as LocalLang[])];
		for (const l of editions) {
			const href = bookPdf(book, l);
			// Served from the media bucket (lib/media): another host, which a
			// sitemap may not list; the book pages link the files instead.
			if (/^https?:/.test(href)) continue;
			urls.push({ loc: href, lastmod: lastModified(`static${href}`), priority: book.level === 'A1.1' ? '0.7' : '0.5' });
		}
	}

	// The English books: each printed one's own page in every language of the
	// course (the Portuguese page exists, and is the Spanish one's hreflang twin,
	// even before its own edition is printed), and its PDF in each edition there is.
	for (const book of printedBooksOf(ENGLISH_COURSE)) {
		const lastmod = lastModified('src/lib/components/BookPage.svelte', `assets/content/book2/${ENGLISH_COURSE}/${book.file}.json`);
		for (const l of ENGLISH_INDEXED) {
			urls.push({ loc: bookPageHref(book, l), lastmod, priority: '0.8' });
			if (l !== 'es' && !hasLocalPdf(book, l)) continue;
			const href = bookPdf(book, l);
			if (!/^https?:/.test(href)) urls.push({ loc: href, lastmod: lastModified(`static${href}`), priority: '0.6' });
		}
	}

	// The annotated editions themselves: a search engine indexes a PDF's text,
	// so "Die Verwandlung with English notes" can land straight on the book.
	for (const book of LITERATURE) {
		if (!/^https?:/.test(book.pdf.href))
			urls.push({ loc: book.pdf.href, lastmod: lastModified(`static${book.pdf.href}`), priority: '0.5' });
		// The book read online: its front page and one page per stage.
		if (book.read) {
			const lastmod = lastModified('assets/reference', 'src/routes/literature');
			urls.push({ loc: book.read, lastmod, priority: '0.6' });
			for (const stage of kafkaStages()) urls.push({ loc: `${book.read}/stage-${stage.n}`, lastmod, priority: '0.5' });
		}
	}

	for (const card of courses) {
		const lastmod = lastModified(...coursePaths(card.id));
		const course = await loadCourse(card.id);
		// A course read in a fixed set of languages (English: Spanish, Portuguese)
		// lives under each finished one's prefix.
		for (const at of courseLangs(card.id) ? ENGLISH_INDEXED.map((l) => `/${l}/course/${card.id}`) : [`/course/${card.id}`]) {
			urls.push({ loc: at, lastmod, priority: '0.9' });
			// The level syllabus pages: the densest overview text on the site.
			for (const group of course.nav.groups) {
				if (group.type === 'questChain' && group.level) {
					urls.push({ loc: `${at}/level/${group.level}`, lastmod, priority: '0.8' });
				}
			}
			for (const quiz of course.quizzes) {
				urls.push({ loc: `${at}/quiz/${quiz.id}`, lastmod, priority: '0.7' });
			}
		}
	}

	// Story episodes are deliberately absent from the sitemap: they are
	// noindex, because an episode read out of the course spoils itself.

	urls.push({ loc: '/play/wortbloecke', lastmod: lastModified('src/routes/play/wortbloecke'), priority: '0.6' });
	urls.push({ loc: '/play/ja-nein', lastmod: lastModified('src/lib/domain/janein.ts'), priority: '0.6' });
	urls.push({ loc: '/play/ja-nein/personas', lastmod: lastModified('src/lib/domain/janeinRounds.ts'), priority: '0.4' });
	urls.push({ loc: '/play/schreib-mir', lastmod: lastModified('src/lib/domain/matchChat.ts'), priority: '0.6' });
	for (const chat of MATCH_CHATS.filter((c) => !c.hidden))
		urls.push({ loc: `/play/schreib-mir/${chat.id}`, lastmod: lastModified(`assets/content/match/${chat.id}.json`), priority: '0.5' });

	for (const n of nouns) {
		urls.push({ loc: `/words/nouns/${wordSlug(n.noun)}`, lastmod: wordsDate, priority: '0.5' });
	}
	for (const v of verbs) {
		urls.push({ loc: `/words/verbs/${wordSlug(v.verb)}`, lastmod: wordsDate, priority: '0.5' });
	}

	// The translated twins (/tr/…, /ar/…, /uk/…) of the A1–A2 pages. Each one
	// lists all the others, so a search engine shows each reader theirs. Only
	// finished languages (INDEXED_LANGS): one mid-translation stays out.
	const course = await loadCourse(courses[0].id);
	const twinned = new Set(localPages(course.id, course.quizzes).filter((p) => p !== '/settings'));
	const langLinks = (bare: string) =>
		[['en', bare], ...INDEXED_LANGS.map((l) => [l, withLang(l, bare)]), ['x-default', bare]]
			.map(([l, path]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${path}"/>`)
			.join('');
	// A file served from the media bucket is on another host, which this sitemap
	// may not list: the pages link it instead.
	const own = urls.filter((u) => u.loc.startsWith('/'));
	const all = own.flatMap((u) =>
		twinned.has(u.loc)
			? [u, ...INDEXED_LANGS.map((l) => ({ ...u, loc: withLang(l, u.loc) }))].map((v) => ({ ...v, bare: u.loc as string | null }))
			: [{ ...u, bare: null as string | null }]
	);

	const entries = all
		.map(
			(u) =>
				`  <url>\n    <loc>${SITE_URL}${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>${u.bare ? langLinks(u.bare) : ''}\n  </url>`
		)
		.join('\n');

	const body =
		'<?xml version="1.0" encoding="UTF-8"?>\n' +
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
		entries +
		'\n</urlset>';

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
