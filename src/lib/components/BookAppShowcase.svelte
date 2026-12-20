<script lang="ts" module>
	export interface ShowcaseLabel {
		de: string;
		en: string;
		pl?: string;
		x: number;
		y: number;
		side?: 'left' | 'right';
	}
	export interface Showcase {
		courseId: string;
		level: string;
		chapter: {
			id: string;
			n: number;
			title: string;
			world: string;
			accent: string;
			photo: string;
			labels: ShowcaseLabel[];
			words: { de: string; en: string; pl?: string; image?: string }[];
			document: { photo: string; caption: string };
		};
		code: { code: string; url: string; svg: string } | null;
		chapters: number;
		codes: number;
		places: string[];
	}

</script>

<script lang="ts">
	// The site's idea, shown rather than told, on the course picker (/courses):
	// a course is a printed book and an app made as one. On the left the first
	// chapter's "words first" page exactly as the book prints it (the photo's
	// right half, the words pinned onto the things, the page's real code); on
	// the right a phone running the app's own word cards for that chapter,
	// the ones the code opens, and one line from the page's code to the app's.
	// Beside the picture, the idea in words; under it, every book, free.
	//
	// Everything comes from the book itself (routes/courses/+page.server.ts),
	// so a reprint changes the page too. The page is the book's, so it stays
	// left-to-right and in the book's languages whatever the reader's is.
	import ShowcaseCards from '$lib/components/ShowcaseCards.svelte';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { BOOKS, bookCover, bookMb, bookPageHref, bookPages, booksOf, hasLocalPdf, pdfOffered, type BookEntry } from '$lib/content/books';
	import { bookWording, readerT } from '$lib/domain/bookWording';
	import { DEFAULT_COURSE, ENGLISH_BOOKS_PATH, ENGLISH_COURSE, englishReader, withLang } from '$lib/i18n/paths';
	import type { UiLang } from '$lib/i18n/lang.svelte';

	let {
		showcase,
		view,
		sample = $bindable('de'),
		names
	}: {
		showcase: { de: Showcase | null; en: Showcase | null };
		view: UiLang;
		sample?: 'de' | 'en';
		/** The courses' names in the reader's language. */
		names: { de: string; en: string };
	} = $props();

	type Words = {
		kicker: string;
		title: string;
		lede: string;
		show: string;
		place: [string, string];
		pins: [string, string];
		code: [string, string];
		doc: [string, string];
		phoneNote: string;
		scan: string;
		inBook: string;
		inApp: string;
		shelfTitle: string;
		shelfLede: string;
		perks: [string, string, string];
		dePromise: string;
		enPromise: string;
		pages: string;
		look: string;
		deBooks: string;
		enBooks: string;
		books: string;
		deIn: string;
		enIn: string;
		deCta: string;
		enCta: string;
		stats: [string, string, string];
	};
	const WORDS: Record<UiLang, Words> = {
		en: {
			kicker: 'The idea',
			title: 'One course, on paper and on your phone.',
			lede: 'Every level is a printed book and an app, made as one. A small code on every page joins them: scan it, and that page opens in the app.',
			show: 'Show me',
			place: ['A real place in every chapter', '{n} chapters, {n} places you could walk into: {places} …'],
			pins: ['Words on the things they name', 'No word lists: each word sits on the photo, on the thing itself, with its plural and its meaning.'],
			code: ['A code on every page', 'Scan it and the page opens in the app: your answers checked, the words as cards, every text read aloud.'],
			doc: ['Something real to read', 'Every chapter has a real document: {doc}'],
			phoneNote: 'This is the app, not a picture of it. Try a card.',
			scan: 'scan',
			inBook: 'In the book',
			inApp: 'In the app',
			shelfTitle: '{books} books. {pages} pages.',
			shelfLede: 'No account, no email, no catch. Download the PDF, print the pages you need and write in them. The answers are at the back of every book.',
			perks: ['Print only the pages you need', 'Answers at the back', 'Every page opens in the app'],
			dePromise: 'From your first Hallo to C2.',
			enPromise: 'From your first Hello to everyday English.',
			pages: '{n} pages',
			look: 'Look inside',
			deBooks: 'German · A1.1 to C2.2',
			enBooks: 'English · A1.1 to B2.2 · explained in Spanish, Portuguese and Arabic',
			books: '{n} books · free PDFs',
			deIn: 'Explained in English. A1 and A2 also in Spanish, French, Turkish, Ukrainian and Arabic.',
			enIn: 'Explained in Spanish, Portuguese and Arabic, with American English in every chapter.',
			deCta: 'Get the German books',
			enCta: 'Get the English books',
			stats: ['free books', 'pages with a code into the app', 'accounts, ads or fees']
		},
		es: {
			kicker: 'La idea',
			title: 'Un curso, en papel y en tu teléfono.',
			lede: 'Cada nivel es un libro impreso y una app, hechos como una sola cosa. Un código pequeño en cada página los une: lo escaneas y esa página se abre en la app.',
			show: 'Enséñame',
			place: ['Un lugar real en cada capítulo', '{n} capítulos, {n} lugares donde podrías entrar: {places} …'],
			pins: ['Las palabras, sobre las cosas', 'Nada de listas: cada palabra está sobre la foto, encima de la cosa misma, con su plural y su significado.'],
			code: ['Un código en cada página', 'Lo escaneas y la página se abre en la app: revisa tus respuestas, te da las palabras en tarjetas y te lee cada texto en voz alta.'],
			doc: ['Algo real que leer', 'Cada capítulo tiene un documento de verdad: {doc}'],
			phoneNote: 'Esto es la app, no una foto. Prueba una tarjeta.',
			scan: 'escanear',
			inBook: 'En el libro',
			inApp: 'En la app',
			shelfTitle: '{books} libros. {pages} páginas.',
			shelfLede: 'Sin cuenta, sin correo, sin truco. Descarga el PDF, imprime las páginas que necesites y escribe en ellas. Las respuestas están al final de cada libro.',
			perks: ['Imprime solo las páginas que necesites', 'Respuestas al final', 'Cada página se abre en la app'],
			dePromise: 'De tu primer Hallo hasta C2.',
			enPromise: 'De tu primer Hello al inglés de todos los días.',
			pages: '{n} páginas',
			look: 'Míralo por dentro',
			deBooks: 'Alemán · del A1.1 al C2.2',
			enBooks: 'Inglés · del A1.1 al B2.2 · explicado en español',
			books: '{n} libros · PDF gratis',
			deIn: 'Explicados en inglés. A1 y A2 también en español, francés, turco, ucraniano y árabe.',
			enIn: 'Explicados en español, con inglés de Estados Unidos en cada capítulo.',
			deCta: 'Llévate los libros de alemán',
			enCta: 'Llévate los libros de inglés',
			stats: ['libros gratis', 'páginas con un código a la app', 'cuentas, anuncios o pagos']
		},
		pt: {
			kicker: 'A ideia',
			title: 'Um curso, no papel e no seu celular.',
			lede: 'Cada nível é um livro impresso e um app, feitos como uma coisa só. Um código pequeno em cada página liga os dois: você escaneia e essa página abre no app.',
			show: 'Mostrar',
			place: ['Um lugar real em cada capítulo', '{n} capítulos, {n} lugares onde você poderia entrar: {places} …'],
			pins: ['As palavras em cima das coisas', 'Nada de listas: cada palavra fica na foto, em cima da própria coisa, com o plural e o significado.'],
			code: ['Um código em cada página', 'Você escaneia e a página abre no app: ele corrige suas respostas, mostra as palavras em cartões e lê cada texto em voz alta.'],
			doc: ['Algo real para ler', 'Cada capítulo tem um documento de verdade: {doc}'],
			phoneNote: 'Isto é o app, não uma foto. Experimente um cartão.',
			scan: 'escanear',
			inBook: 'No livro',
			inApp: 'No app',
			shelfTitle: '{books} livros. {pages} páginas.',
			shelfLede: 'Sem cadastro, sem e-mail, sem pegadinha. Baixe o PDF, imprima as páginas de que precisa e escreva nelas. As respostas estão no fim de cada livro.',
			perks: ['Imprima só as páginas de que precisa', 'Respostas no fim', 'Cada página abre no app'],
			dePromise: 'Do seu primeiro Hallo até o C2.',
			enPromise: 'Do seu primeiro Hello ao inglês do dia a dia.',
			pages: '{n} páginas',
			look: 'Veja por dentro',
			deBooks: 'Alemão · do A1.1 ao C2.2',
			enBooks: 'Inglês · do A1.1 ao B2.2 · explicado em português',
			books: '{n} livros · PDF grátis',
			deIn: 'Explicados em inglês. A1 e A2 também em espanhol, francês, turco, ucraniano e árabe.',
			enIn: 'Explicados em português, com inglês americano em cada capítulo.',
			deCta: 'Baixar os livros de alemão',
			enCta: 'Baixar os livros de inglês',
			stats: ['livros grátis', 'páginas com um código para o app', 'cadastros, anúncios ou pagamentos']
		},
		fr: {
			kicker: 'L’idée',
			title: 'Un cours, sur papier et sur votre téléphone.',
			lede: 'Chaque niveau est un livre imprimé et une appli, conçus comme un tout. Un petit code sur chaque page les relie : scannez-le, et cette page s’ouvre dans l’appli.',
			show: 'Montrez-moi',
			place: ['Un vrai lieu dans chaque chapitre', '{n} chapitres, {n} lieux où vous pourriez entrer : {places} …'],
			pins: ['Les mots sur les choses', 'Pas de listes : chaque mot est posé sur la photo, sur la chose elle-même, avec son pluriel et son sens.'],
			code: ['Un code sur chaque page', 'Scannez-le et la page s’ouvre dans l’appli : vos réponses corrigées, les mots en cartes, chaque texte lu à voix haute.'],
			doc: ['Quelque chose de vrai à lire', 'Chaque chapitre a un vrai document : {doc}'],
			phoneNote: 'Ceci est l’appli, pas une image. Essayez une carte.',
			scan: 'scanner',
			inBook: 'Dans le livre',
			inApp: 'Dans l’appli',
			shelfTitle: '{books} livres. {pages} pages.',
			shelfLede: 'Sans compte, sans e-mail, sans piège. Téléchargez le PDF, imprimez les pages dont vous avez besoin et écrivez dedans. Les réponses sont à la fin de chaque livre.',
			perks: ['Imprimez seulement les pages utiles', 'Réponses à la fin', 'Chaque page s’ouvre dans l’appli'],
			dePromise: 'De votre premier Hallo jusqu’au C2.',
			enPromise: 'De votre premier Hello à l’anglais de tous les jours.',
			pages: '{n} pages',
			look: 'Voir l’intérieur',
			deBooks: 'Allemand · de A1.1 à C2.2',
			enBooks: 'Anglais · de A1.1 à B2.2 · expliqué en espagnol, en portugais et en arabe',
			books: '{n} livres · PDF gratuits',
			deIn: 'Expliqués en anglais. A1 et A2 aussi en espagnol, français, turc, ukrainien et arabe.',
			enIn: 'Expliqués en espagnol, en portugais et en arabe, avec l’anglais des États-Unis dans chaque chapitre.',
			deCta: 'Obtenir les livres d’allemand',
			enCta: 'Obtenir les livres d’anglais',
			stats: ['livres gratuits', 'pages avec un code vers l’appli', 'compte, pub ou frais']
		},
		tr: {
			kicker: 'Fikir',
			title: 'Tek kurs: kâğıtta ve telefonunda.',
			lede: 'Her seviye basılı bir kitap ve bir uygulama; ikisi tek bir bütün olarak yapıldı. Her sayfadaki küçük bir kod onları birleştirir: tara, o sayfa uygulamada açılsın.',
			show: 'Göster',
			place: ['Her bölümde gerçek bir yer', '{n} bölüm, içine girebileceğin {n} yer: {places} …'],
			pins: ['Kelimeler, gösterdikleri şeyin üstünde', 'Kelime listesi yok: her kelime fotoğrafta, şeyin tam üstünde; çoğulu ve anlamıyla.'],
			code: ['Her sayfada bir kod', 'Tara, sayfa uygulamada açılsın: cevapların kontrol edilir, kelimeler kart olur, her metin sesli okunur.'],
			doc: ['Okunacak gerçek bir şey', 'Her bölümde gerçek bir belge var: {doc}'],
			phoneNote: 'Bu uygulamanın kendisi, resmi değil. Bir kart dene.',
			scan: 'tara',
			inBook: 'Kitapta',
			inApp: 'Uygulamada',
			shelfTitle: '{books} kitap. {pages} sayfa.',
			shelfLede: 'Hesap yok, e-posta yok, sürpriz yok. PDF’i indir, ihtiyacın olan sayfaları yazdır, üstüne yaz. Cevaplar her kitabın sonunda.',
			perks: ['Sadece ihtiyacın olan sayfaları yazdır', 'Cevaplar kitabın sonunda', 'Her sayfa uygulamada açılır'],
			dePromise: 'İlk Hallo’dan C2’ye.',
			enPromise: 'İlk Hello’dan günlük İngilizceye.',
			pages: '{n} sayfa',
			look: 'İçine bak',
			deBooks: 'Almanca · A1.1’den C2.2’ye',
			enBooks: 'İngilizce · A1.1’den B2.2’ye · İspanyolca, Portekizce ve Arapça anlatım',
			books: '{n} kitap · ücretsiz PDF',
			deIn: 'İngilizce anlatım. A1 ve A2 ayrıca İspanyolca, Fransızca, Türkçe, Ukraynaca ve Arapça.',
			enIn: 'İspanyolca, Portekizce ve Arapça anlatım; her bölümde Amerikan İngilizcesi.',
			deCta: 'Almanca kitapları al',
			enCta: 'İngilizce kitapları al',
			stats: ['ücretsiz kitap', 'uygulamaya kodlu sayfa', 'hesap, reklam ya da ücret']
		},
		uk: {
			kicker: 'Ідея',
			title: 'Один курс — на папері й у телефоні.',
			lede: 'Кожен рівень — це друкована книжка й застосунок, зроблені як одне ціле. Маленький код на кожній сторінці їх поєднує: відскануй його, і ця сторінка відкриється в застосунку.',
			show: 'Покажи',
			place: ['Справжнє місце в кожному розділі', 'Розділів: {n}, і стільки ж місць, куди можна зайти: {places} …'],
			pins: ['Слова на самих речах', 'Жодних списків: кожне слово стоїть на фото, просто на речі, з множиною та значенням.'],
			code: ['Код на кожній сторінці', 'Відскануй — і сторінка відкриється в застосунку: відповіді перевірено, слова стають картками, кожен текст звучить уголос.'],
			doc: ['Щось справжнє для читання', 'У кожному розділі є справжній документ: {doc}'],
			phoneNote: 'Це сам застосунок, а не картинка. Спробуй картку.',
			scan: 'сканувати',
			inBook: 'У книжці',
			inApp: 'У застосунку',
			shelfTitle: 'Книжок: {books}. Сторінок: {pages}.',
			shelfLede: 'Без акаунта, без пошти, без підступу. Завантаж PDF, надрукуй потрібні сторінки й пиши в них. Відповіді — в кінці кожної книжки.',
			perks: ['Друкуй лише потрібні сторінки', 'Відповіді в кінці', 'Кожна сторінка відкривається в застосунку'],
			dePromise: 'Від першого Hallo до C2.',
			enPromise: 'Від першого Hello до щоденної англійської.',
			pages: '{n} с.',
			look: 'Зазирнути всередину',
			deBooks: 'Німецька · від A1.1 до C2.2',
			enBooks: 'Англійська · від A1.1 до B2.2 · пояснення іспанською, португальською та арабською',
			books: 'Книжок: {n} · PDF безкоштовно',
			deIn: 'Пояснення англійською. A1 і A2 також іспанською, французькою, турецькою, українською та арабською.',
			enIn: 'Пояснення іспанською, португальською та арабською, з американською англійською в кожному розділі.',
			deCta: 'Отримати книжки з німецької',
			enCta: 'Отримати книжки з англійської',
			stats: ['безкоштовних книжок', 'сторінок із кодом до застосунку', 'акаунтів, реклами чи оплат']
		},
		ar: {
			kicker: 'الفكرة',
			title: 'دورة واحدة، على الورق وفي هاتفك.',
			lede: 'كل مستوى كتاب مطبوع وتطبيق، صُنعا كشيء واحد. رمز صغير في كل صفحة يربط بينهما: امسحه فتُفتح تلك الصفحة في التطبيق.',
			show: 'أرني',
			place: ['مكان حقيقي في كل فصل', '{n} فصلًا، و{n} مكانًا يمكنك أن تدخله: {places} …'],
			pins: ['الكلمات فوق الأشياء', 'لا قوائم كلمات: كل كلمة على الصورة، فوق الشيء نفسه، مع جمعها ومعناها.'],
			code: ['رمز في كل صفحة', 'امسحه فتُفتح الصفحة في التطبيق: تُصحَّح إجاباتك، وتصير الكلمات بطاقات، ويُقرأ كل نص بصوت عالٍ.'],
			doc: ['شيء حقيقي للقراءة', 'في كل فصل وثيقة حقيقية: {doc}'],
			phoneNote: 'هذا هو التطبيق نفسه، لا صورة له. جرّب بطاقة.',
			scan: 'امسح',
			inBook: 'في الكتاب',
			inApp: 'في التطبيق',
			shelfTitle: '{books} كتابًا. {pages} صفحة.',
			shelfLede: 'بلا حساب، بلا بريد إلكتروني، بلا شروط خفية. نزّل ملف PDF، واطبع الصفحات التي تحتاجها، واكتب فيها. الإجابات في آخر كل كتاب.',
			perks: ['اطبع الصفحات التي تحتاجها فقط', 'الإجابات في آخر الكتاب', 'كل صفحة تُفتح في التطبيق'],
			dePromise: 'من أول Hallo إلى C2.',
			enPromise: 'من أول Hello إلى إنجليزية الحياة اليومية.',
			pages: '{n} صفحة',
			look: 'ألقِ نظرة في الداخل',
			deBooks: 'الألمانية · من A1.1 إلى C2.2',
			enBooks: 'الإنجليزية · من A1.1 إلى B2.2 · بشرح عربي',
			books: '{n} كتابًا · PDF مجانًا',
			deIn: 'بشرح إنجليزي. ومستويا A1 وA2 أيضًا بالإسبانية والفرنسية والتركية والأوكرانية والعربية.',
			enIn: 'بشرح عربي، مع الإنجليزية الأمريكية في كل فصل.',
			deCta: 'احصل على كتب الألمانية',
			enCta: 'احصل على كتب الإنجليزية',
			stats: ['كتابًا مجانيًا', 'صفحة برمز إلى التطبيق', 'حسابات أو إعلانات أو رسوم']
		}
	};
	const w = $derived(WORDS[view]);
	const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

	const shown = $derived(sample === 'en' ? showcase.en : showcase.de);
	const courseId = $derived(sample === 'en' ? ENGLISH_COURSE : DEFAULT_COURSE);
	/** The book's own wording: its articles, its labels, its reader language. */
	const W = $derived(bookWording(courseId));
	const bt = $derived(readerT(W));
	const learnLang = $derived(sample === 'en' ? 'en' : 'de');

	const article = (de: string) => (W.articles ? (/^(der|die|das) /.exec(de)?.[1] ?? '') : '');
	const bare = (de: string) => (W.articles ? de.replace(/^(der|die|das) /, '') : de);
	const plural = (pl?: string) => (!pl || pl === '–' ? '' : pl);

	/**
	 * The pins the small page has room for: the words are drawn larger than
	 * print here, so one that would run off the page, sit under the heading and
	 * the code, hide behind the clipped-on document or crowd a pin already
	 * kept is left out.
	 */
	const pins = $derived.by(() => {
		const kept: ShowcaseLabel[] = [];
		for (const l of shown?.chapter.labels ?? []) {
			const right = (l.side ?? 'right') === 'right';
			if (right ? l.x > 52 : l.x < 48) continue;
			if (l.y < 24 || (l.y > 78 && (right ? l.x < 30 : l.x < 75))) continue;
			if (kept.some((k) => Math.abs(k.y - l.y) < 13)) continue;
			kept.push(l);
			if (kept.length === 4) break;
		}
		return kept;
	});
	const enBooks = booksOf(ENGLISH_COURSE).filter((b) => b.mb > 0);
	const num = (n: number) => new Intl.NumberFormat(view).format(n);
	/** The offer in three figures, beside the heading. */
	const STATS = $derived([
		{ n: BOOKS.length + enBooks.length, label: w.stats[0] },
		{ n: (showcase.de?.codes ?? 0) + (showcase.en?.codes ?? 0), label: w.stats[1] },
		{ n: 0, label: w.stats[2] }
	]);
	/** On a phone the page and the app take turns (one screen, not two stacked): which one shows. */
	let face = $state<'book' | 'app'>('book');

	/** What makes the pages unusual, a line each. */
	const POINTS = $derived([w.place[0], w.pins[0], w.doc[0]]);

	// -- the shelf: every book of every course ------------------------------------
	/** The German books in the reader's edition where there is one, else as printed. */
	const deEdition = (b: BookEntry): UiLang => (pdfOffered(b, view) ? view : 'en');
	/**
	 * One showcase per course, each its own colour: the covers fanned out (a
	 * tap opens that course's books page), every level as a chip (its own
	 * book page), and the way to the course's shelf.
	 */
	const SHELVES = $derived([
		{
			id: DEFAULT_COURSE, tone: 'de', name: names.de, range: w.deBooks, explained: w.deIn, cta: w.deCta, promise: w.dePromise,
			href: withLang(view === 'en' || view === 'pt' ? null : view, '/books'), books: BOOKS,
			fan: [0, 2, 4, 6, 8, 10].map((i) => BOOKS[i]).filter(Boolean), ed: (b: BookEntry) => deEdition(b)
		},
		{
			id: ENGLISH_COURSE, tone: 'en', name: names.en, range: w.enBooks, explained: w.enIn, cta: w.enCta, promise: w.enPromise,
			href: withLang(englishReader(view), ENGLISH_BOOKS_PATH), books: enBooks, fan: enBooks, ed: (b: BookEntry): UiLang => (hasLocalPdf(b, englishReader(view)) ? englishReader(view) : 'es')
		}
	]);
	/** The whole offer in two figures, for the shelf's headline: every book, every page. */
	const shelfPages = (x: (typeof SHELVES)[number]) => x.books.reduce((n, b) => n + bookPages(b, x.ed(b)), 0);
	const TOTAL = $derived({
		books: SHELVES.reduce((n, x) => n + x.books.length, 0),
		pages: SHELVES.reduce((n, x) => n + shelfPages(x), 0)
	});
</script>

<section class="idea" aria-labelledby="idea-title">
	<div class="wrap">
		<div class="band">
			<header class="head">
				<p class="kicker">{w.kicker}</p>
				<h2 id="idea-title">{w.title}</h2>
				<p class="lede">{w.lede}</p>
				<ul class="points">
					{#each POINTS as p (p)}
						<li><Icon name="check" size="1em" /> {p}</li>
					{/each}
				</ul>
				<div class="switch" role="group" aria-label={w.show}>
					<span class="switch-label">{w.show}</span>
					<button type="button" aria-pressed={sample === 'de'} onclick={() => (sample = 'de')}>
						<CourseFlag courseId={DEFAULT_COURSE} size="1.25rem" /> {names.de}
					</button>
					<button type="button" aria-pressed={sample === 'en'} onclick={() => (sample = 'en')}>
						<CourseFlag courseId={ENGLISH_COURSE} size="1.25rem" /> {names.en}
					</button>
				</div>
			</header>

			{#if shown}
				{@const c = shown.chapter}
				{#key sample}
					<!-- A phone only: the page or the app, one at a time. -->
					<div class="faces" role="group" aria-label={w.show}>
						<button type="button" aria-pressed={face === 'book'} onclick={() => (face = 'book')}><Icon name="book" size="1em" /> {w.inBook}</button>
						<button type="button" aria-pressed={face === 'app'} onclick={() => (face = 'app')}><Icon name="phone" size="1em" /> {w.inApp}</button>
					</div>
					<div class="stage" class:app-face={face === 'app'} dir="ltr">
						<!-- The book: the words-first page, the chapter's document clipped on. -->
						<div class="book-col">
							<p class="side-label" dir="auto">{w.inBook}</p>
							<div class="book" data-accent={c.accent}>
								<!-- The left page: the place, the chapter's number and name on its plate. -->
								<div class="page left" lang={learnLang}>
									<img class="photo" src="/img/photo/web/{c.photo}.jpg" alt="" loading="lazy" />
									<span class="num">{c.n}</span>
									<div class="plate">
										<p class="world">{c.world}</p>
										<p class="ch-title">{c.title}</p>
									</div>
								</div>
								<div class="page right" lang={learnLang}>
									<img class="photo" src="/img/photo/web/{c.photo}.jpg" alt="" loading="lazy" />
									<p class="eyebrow">{bt('Wörter zuerst · words first')}</p>
									{#if shown.code}
										<a class="code" href={shown.code.url} aria-label="{shown.code.code}: {W.L.codeWords}">
											<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own QR SVG, made at build time -->
											{@html shown.code.svg}
											<span>{W.L.codeWords}</span>
										</a>
									{/if}
									{#each pins as l (l.de)}
										{@const a = article(l.de)}
										<div class="pin {l.side ?? 'right'}" style:left="{l.x}%" style:top="{l.y}%">
											<span class="dot"></span>
											<span class="tag">
												<span class="de">{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(l.de)}</span>
												<span class="meta" lang={W.reader}>{#if plural(l.pl)}{plural(l.pl)} · {/if}{l.en}</span>
											</span>
										</div>
									{/each}
								</div>
								<figure class="doc">
									<img src="/img/photo/web/{c.document.photo}.jpg" alt="" loading="lazy" />
								</figure>
							</div>
						</div>

						<!-- The join: one line from the code on the page into the app's code tag. -->
						<div class="bridge" aria-hidden="true">
							<div class="wire"></div>
							<span class="chip"><span dir="auto">{w.scan}</span> <Icon name="arrowRight" size="1em" /></span>
						</div>
						<!-- A phone only: "scanning" the page turns it over to the app. -->
						<button type="button" class="scan-go" onclick={() => (face = 'app')}><span dir="auto">{w.scan}</span> <Icon name="arrowRight" size="1em" /></button>

						<!-- The phone: the app's own word cards for this chapter, working. -->
						<div class="phone-col">
							<p class="side-label" dir="auto">{w.inApp}</p>
							<div class="phone">
								<div class="screen" lang={W.reader === 'es' ? 'es' : view}>
									<p class="app-head">
										<span class="app-code">{shown.code?.code ?? ''}</span>
										<strong lang={learnLang}>{c.title}</strong>
										<span>{W.L.codeWords}</span>
									</p>
									<ShowcaseCards courseId={shown.courseId} level={shown.level} words={c.words} />
								</div>
							</div>
							<p class="phone-note" dir="auto">{w.phoneNote}</p>
						</div>
					</div>
				{/key}
			{/if}
		</div>

		<dl class="stats">
			{#each STATS as st (st.label)}
				<div><dt class="tnum">{num(st.n)}</dt><dd>{st.label}</dd></div>
			{/each}
		</dl>
	</div>
</section>

<!-- Every book of every course: what the bar's Books button opens on this page. -->
<section id="books" class="shelf" aria-labelledby="shelf-title">
	<div class="wrap">
		<!-- The offer first, in figures: how much there is. -->
		<header class="offer">
			<h2 id="shelf-title">
				{fill(w.shelfTitle, { books: TOTAL.books, pages: num(TOTAL.pages) })}
			</h2>
			<p class="shelf-lede">{w.shelfLede}</p>
			<ul class="perks">
				{#each w.perks as p (p)}
					<li><Icon name="check" size="1em" /> {p}</li>
				{/each}
			</ul>
		</header>
		<div class="courses">
			{#each SHELVES as s (s.id)}
				<article class="course-shelf {s.tone}" aria-labelledby="shelf-{s.tone}">
					<a class="fan" class:four={s.fan.length < 6} href={s.href} tabindex="-1" aria-hidden="true">
						{#each s.fan as b, i (b.level)}
							<img src={bookCover(b, s.ed(b))} alt="" width="640" height="905" loading="lazy" style:--i={i} style:--n={s.fan.length} />
						{/each}
					</a>
					<div class="cs-body">
						<p class="cs-course"><CourseFlag courseId={s.id} size="1.25rem" /> {s.name}</p>
						<h3 id="shelf-{s.tone}">{s.promise}</h3>
						<p class="cs-meta tnum">{fill(w.books, { n: s.books.length })} · {fill(w.pages, { n: num(shelfPages(s)) })}</p>
						<p class="cs-in">{s.explained}</p>
						<ul class="levels" aria-label={s.range}>
							{#each s.books as b (b.level)}
								{@const ed = s.ed(b)}
								<li>
									<a href={bookPageHref(b, englishReader(view))} title="{b.sub} · {fill(w.pages, { n: bookPages(b, ed) })} · PDF {bookMb(b, ed)} MB">{b.level}</a>
								</li>
							{/each}
						</ul>
						<a class="cs-cta" href={s.href}><Icon name="download" size="1em" /> {s.cta}</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.wrap {
		max-width: 72rem;
		margin: 0 auto;
		padding: 0 1.25rem;
	}

	/* -- the band: the one dark stretch of the page, so the paper glows ------ */

	.idea {
		margin-top: 0;
		/* The clipped-on document leans past the page: never a sideways scroll. */
		overflow-x: clip;
		padding: 3rem 0 2.25rem;
		background:
			radial-gradient(ellipse at 18% 30%, rgb(201 104 59 / 0.22), transparent 55%),
			radial-gradient(ellipse at 85% 75%, rgb(185 132 42 / 0.16), transparent 50%),
			var(--navy);
		color: #f3ead6;
		scroll-margin-top: 4rem;
	}

	/* One row: the idea in words, and beside it the same idea as a picture. */
	.band {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: 2rem;
	}

	.kicker,
	.side-label {
		margin: 0 0 0.6rem;
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #f0a57c;
	}

	.idea h2 {
		margin: 0 0 0.8rem;
		color: #fff;
		font-size: clamp(1.8rem, 3vw, 2.5rem);
		line-height: 1.08;
	}

	.lede {
		margin: 0 0 1rem;
		line-height: 1.55;
		color: #e6dcc6;
	}

	/* What makes the pages unusual, a line each. */
	.points {
		display: grid;
		gap: 0.35rem;
		margin: 0 0 1.4rem;
		padding: 0;
		list-style: none;
		color: #fff;
		font-weight: 600;
	}

	.points li {
		display: flex;
		align-items: baseline;
		gap: 0.55rem;
	}

	.points li :global(svg) {
		flex: none;
		color: #f0a57c;
		transform: translateY(0.12em);
	}

	.switch {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.switch-label {
		margin-inline-end: 0.25rem;
		font-weight: 600;
		color: #cfc3a8;
	}

	.switch button {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.75rem;
		padding: 0.4rem 0.8rem;
		border: 1.5px solid rgb(255 255 255 / 0.35);
		border-radius: 999px;
		background: transparent;
		color: #fff;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.switch button[aria-pressed='true'] {
		border-color: #fbf5e4;
		background: #fbf5e4;
		color: var(--navy);
	}

	.switch button:focus-visible {
		outline: 2px solid #f0a57c;
		outline-offset: 2px;
	}

	/* The offer in three figures, one ruled line under the band. */
	.stats {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 2.75rem;
		margin: 2rem 0 0;
		padding-top: 1.1rem;
		border-top: 1px solid rgb(255 255 255 / 0.18);
	}

	.stats div {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
	}

	.stats dt {
		white-space: nowrap;
		color: #f0a57c;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: 1.9rem;
		font-weight: 700;
		line-height: 1;
	}

	.stats dd {
		margin: 0;
		color: #e6dcc6;
		line-height: 1.35;
	}

	/* -- the stage: book · scan · phone ---------------------------------------- */

	/* The page has a fixed size here, so the line can run straight from its code
	   (--qr-y down the page) to the code tag in the phone (--code-y down the
	   phone). The page is pushed down by the difference, so the two are level. */
	.stage {
		--page: 14rem;
		--phone: 16rem;
		--zoom: 0.75;
		--gap: 5.5rem;
		--label: 1.75rem;
		--qr-y: calc(var(--page) * 24.5 / 210);
		--code-y: calc(3.95rem * var(--zoom));
		display: grid;
		grid-template-columns: calc(var(--page) * 2) var(--gap) calc(var(--phone) * var(--zoom));
		justify-content: center;
		align-items: start;
	}

	.side-label {
		height: var(--label);
		margin: 0;
		line-height: 1;
		text-align: center;
	}

	.book-col {
		padding-top: calc(var(--code-y) - var(--qr-y));
	}

	/* The book lies open: two pages, one photograph across both, as printed. */
	.book {
		position: relative;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		box-shadow: 0 40px 70px -30px rgb(0 0 0 / 0.8);
		animation: settle-page 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	/* The fold between the pages. */
	.book::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: calc(50% - 0.9rem);
		width: 1.8rem;
		background: linear-gradient(90deg, transparent, rgb(0 0 0 / 0.28) 48%, rgb(255 255 255 / 0.18) 52%, transparent);
		pointer-events: none;
	}

	/* The page: A4, its sizes in book millimetres (--mm). The words, the code
	   and the heading are drawn larger than print, and only the pins that have
	   room are shown, so a page this small can still be read. */
	.page {
		--mm: calc(100cqw / 210);
		--accent: #c9683b;
		--accent-ink: #a24c26;
		--der: #1f5aa6;
		--die: #b8322e;
		--das: #2f7d4f;
		position: relative;
		container-type: inline-size;
		aspect-ratio: 210 / 297;
		width: 100%;
		overflow: hidden;
		background: #fbf8f3;
	}

	.book[data-accent='mustard'] .page { --accent: #b9842a; --accent-ink: #836215; }
	.book[data-accent='sage'] .page { --accent: #5f8064; --accent-ink: #44614a; }
	.book[data-accent='blue'] .page { --accent: #3b6ea5; --accent-ink: #30597f; }

	@keyframes settle-page {
		from { opacity: 0; transform: translateY(24px); }
		to { opacity: 1; transform: none; }
	}

	@keyframes settle-cover {
		from { opacity: 0; transform: translateX(30px) rotate(0deg); }
		to { opacity: 1; transform: rotate(-7deg); }
	}

	/* The chapter's panorama, half on each page, as the book cuts it. */
	.photo {
		position: absolute;
		top: 0;
		left: 0;
		width: 200%;
		height: 100%;
		object-fit: cover;
	}

	.page.right .photo {
		left: -100%;
	}

	/* The left page: the chapter's number on the photo, its name on a paper plate. */
	.num {
		position: absolute;
		left: calc(18 * var(--mm));
		bottom: calc(98 * var(--mm));
		color: #fff;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: calc(40 * var(--mm));
		font-weight: 700;
		line-height: 1;
		text-shadow: 0 1px 6px rgb(0 0 0 / 0.5);
	}

	.plate {
		position: absolute;
		inset: auto 0 0;
		height: calc(92 * var(--mm));
		padding: calc(12 * var(--mm)) calc(18 * var(--mm));
		background: #fbf8f3;
	}

	.world {
		margin: 0 0 calc(3 * var(--mm));
		color: var(--accent-ink);
		font-size: calc(7 * var(--mm));
		font-weight: 800;
		letter-spacing: 0.05em;
		line-height: 1.25;
		text-transform: uppercase;
	}

	.ch-title {
		margin: 0;
		color: var(--navy);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: calc(17 * var(--mm));
		font-weight: 700;
		line-height: 1.1;
	}

	.eyebrow {
		position: absolute;
		top: calc(10 * var(--mm));
		left: calc(10 * var(--mm));
		margin: 0;
		padding: calc(1.4 * var(--mm)) calc(3 * var(--mm));
		border-radius: calc(1.2 * var(--mm));
		background: var(--navy);
		color: #fff;
		font-size: calc(5.4 * var(--mm));
		font-weight: 800;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	/* The page's code, its middle 24.5 mm down the page (--qr-y). */
	.code {
		position: absolute;
		top: calc(8 * var(--mm));
		right: calc(18 * var(--mm));
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: calc(2 * var(--mm)) calc(2 * var(--mm)) calc(1.4 * var(--mm));
		border-radius: calc(2 * var(--mm));
		background: #fff;
		box-shadow:
			0 0 0 calc(1 * var(--mm)) #f0a57c,
			0 calc(0.5 * var(--mm)) calc(2 * var(--mm)) rgb(0 0 0 / 0.25);
		color: var(--navy);
		text-decoration: none;
	}

	.code :global(svg) {
		display: block;
		width: calc(29 * var(--mm));
		height: calc(29 * var(--mm));
	}

	.code span {
		margin-top: calc(0.6 * var(--mm));
		font-size: calc(3.6 * var(--mm));
		font-weight: 700;
		white-space: nowrap;
	}

	.pin {
		position: absolute;
		display: flex;
		align-items: center;
		gap: calc(1.4 * var(--mm));
		transform: translate(calc(-2 * var(--mm)), -50%);
	}

	.pin.left {
		flex-direction: row-reverse;
		transform: translate(calc(-100% + 2 * var(--mm)), -50%);
	}

	.pin .dot {
		flex: none;
		width: calc(4 * var(--mm));
		height: calc(4 * var(--mm));
		border: calc(0.6 * var(--mm)) solid #fff;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 calc(0.4 * var(--mm)) var(--navy);
	}

	.pin .tag {
		display: flex;
		flex-direction: column;
		padding: calc(1.4 * var(--mm)) calc(3 * var(--mm)) calc(1.6 * var(--mm));
		border-radius: calc(1.6 * var(--mm));
		background: rgb(255 255 255 / 0.95);
		box-shadow: 0 calc(0.6 * var(--mm)) calc(2 * var(--mm)) rgb(0 0 0 / 0.28);
		line-height: 1.15;
		white-space: nowrap;
	}

	.pin .de {
		font-size: calc(9.5 * var(--mm));
		font-weight: 800;
		color: var(--navy);
	}

	.pin .meta {
		font-size: calc(7.2 * var(--mm));
		color: #5d6470;
	}

	.art.der { color: var(--der); }
	.art.die { color: var(--die); }
	.art.das { color: var(--das); }

	/* The chapter's real document, clipped to the page like a photo in a scrapbook. */
	.doc {
		position: absolute;
		z-index: 2;
		left: -6%;
		top: -7%;
		width: 21%;
		margin: 0;
		padding: 0.35rem 0.35rem 1.1rem;
		background: #fff;
		box-shadow: 0 24px 40px -20px rgb(0 0 0 / 0.75);
		transform: rotate(-5deg);
		animation: settle-cover 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
	}

	.doc img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
	}

	/* The phone-only controls: the book/app tabs and the scan button. */
	.faces,
	.scan-go {
		display: none;
	}

	/* -- the bridge ------------------------------------------------------------ */

	.bridge {
		position: relative;
		align-self: stretch;
	}

	/* From the code's edge on the page to the edge of the phone's screen. */
	.wire {
		position: absolute;
		top: calc(var(--label) + var(--code-y) - 1.5px);
		left: calc(var(--page) * -18 / 210);
		right: -0.7rem;
		z-index: 3;
		height: 3px;
		background: repeating-linear-gradient(90deg, #f0a57c 0 7px, transparent 7px 14px);
		background-size: 14px 3px;
		animation: march 0.9s linear infinite;
		pointer-events: none;
	}

	@keyframes march {
		to { background-position: 14px 0; }
	}

	.chip {
		position: absolute;
		top: calc(var(--label) + var(--code-y));
		left: 50%;
		z-index: 4;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		transform: translate(-50%, -50%);
		padding: 0.4rem 0.75rem;
		border-radius: 999px;
		background: #f0a57c;
		color: var(--navy);
		font-size: 0.85rem;
		font-weight: 800;
		white-space: nowrap;
		box-shadow: 0 8px 18px -8px rgb(0 0 0 / 0.7);
	}

	.chip span::first-letter {
		text-transform: uppercase;
	}

	/* -- the phone ------------------------------------------------------------- */

	.phone {
		position: relative;
		width: var(--phone);
		zoom: var(--zoom);
		padding: 0.7rem;
		border-radius: 2.4rem;
		background: #10151d;
		box-shadow:
			0 0 0 2px #2c3442,
			0 50px 80px -40px rgb(0 0 0 / 0.9);
		animation: settle-phone 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
	}

	.phone::before {
		content: '';
		position: absolute;
		top: 1.15rem;
		left: 50%;
		z-index: 1;
		width: 5rem;
		height: 1.3rem;
		border-radius: 999px;
		background: #10151d;
		transform: translateX(-50%);
	}

	@keyframes settle-phone {
		from { opacity: 0; transform: translateY(30px); }
		to { opacity: 1; transform: none; }
	}

	.screen {
		padding: 2.6rem 1rem 1.2rem;
		border-radius: 1.8rem;
		background: var(--bg, #fbf5e4);
		color: var(--ink);
	}

	.app-head {
		display: grid;
		gap: 0.1rem;
		margin: 0 0 0.8rem;
		padding-bottom: 0.6rem;
		border-bottom: 1px solid var(--line);
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.app-head strong {
		color: var(--heading);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.2;
	}

	/* The same code as on the page: the line ends here. */
	.app-code {
		justify-self: start;
		padding: 0.1rem 0.5rem;
		border-radius: 999px;
		background: #f0a57c;
		color: var(--navy);
		font-size: 0.75rem;
		font-weight: 800;
	}

	.phone-col {
		display: grid;
		justify-items: center;
	}

	/* The card a little lower than in the app, so the phone is not a tower. */
	.screen :global(.card) {
		min-height: 11.5rem;
	}

	.phone-note {
		margin: 0.8rem 0 0;
		color: #e6dcc6;
		font-size: var(--step--1);
		line-height: 1.4;
		text-align: center;
		text-wrap: balance;
	}

	/* -- the shelf ---------------------------------------------------------------- */

	/* The offer on the page's own light paper: the navy idea above and the
	   cream app below are the coloured bands, this one stays quiet between them. */
	.shelf {
		padding: 3rem 0 2.5rem;
		scroll-margin-top: 4rem;
	}

	.shelf h2 {
		margin: 0 0 0.5rem;
		font-size: var(--step-3);
		line-height: 1.1;
	}

	.shelf-lede {
		max-width: 40rem;
		margin: 0 0 1rem;
		color: var(--ink-muted);
		font-size: var(--step-0);
		line-height: 1.5;
	}

	.perks {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 0.6rem;
		margin: 0 0 1.75rem;
		padding: 0;
		list-style: none;
	}

	.perks li {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.25rem 0.7rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		background: #fff;
		color: var(--ink);
		font-size: var(--step--1);
		font-weight: 600;
	}

	.perks li :global(svg) {
		color: var(--accent-ink);
	}

	.courses {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
	}

	/* Each course its own shelf and its own colour, so the two never blur. */
	.course-shelf {
		display: grid;
		grid-template-rows: auto 1fr;
		overflow: hidden;
		border-radius: 14px;
		color: var(--ink);
		box-shadow:
			0 0 0 1px var(--line),
			0 18px 30px -22px rgb(31 58 95 / 0.35);
	}

	/* The words on white; only the table the covers lie on carries the course's colour. */
	.course-shelf {
		background: #fff;
	}

	/* The covers fanned out on a tinted table, like books spread to choose from. */
	.fan {
		position: relative;
		display: block;
		height: 11.5rem;
		overflow: hidden;
		background:
			radial-gradient(ellipse at 50% 120%, rgb(31 58 95 / 0.18), transparent 60%),
			var(--fan-bg);
	}

	.de .fan {
		--fan-bg: #ecdcb8;
	}

	.en .fan {
		--fan-bg: #c9d9ec;
	}

	.fan img {
		position: absolute;
		bottom: 1rem;
		left: calc(50% - 3rem + (var(--i) - (var(--n) - 1) / 2) * 2.6rem);
		width: 6rem;
		height: auto;
		border-radius: 3px;
		z-index: 0;
		box-shadow: 0 18px 30px -16px rgb(0 0 0 / 0.55);
		transform: rotate(calc((var(--i) - (var(--n) - 1) / 2) * 5deg));
		transform-origin: 50% 100%;
		transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.fan.four img {
		left: calc(50% - 3rem + (var(--i) - (var(--n) - 1) / 2) * 3.6rem);
		width: 6rem;
	}

	.fan:hover img {
		transform: rotate(calc((var(--i) - (var(--n) - 1) / 2) * 8deg)) translateY(-0.6rem);
	}

	.cs-body {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.3rem;
		padding: 0.9rem 1.1rem 1rem;
	}

	.cs-course {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0;
		font-size: 0.8rem;
		font-weight: 800;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.cs-body h3 {
		margin: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.2;
		text-wrap: balance;
	}


	.cs-meta {
		margin: 0;
		color: var(--accent-ink);
		font-weight: 800;
	}

	.cs-in {
		margin: 0;
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.4;
	}

	.levels {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin: 0.3rem 0 0.6rem;
		padding: 0;
		list-style: none;
	}

	.levels a {
		display: inline-block;
		padding: 0.32rem 0.4rem;
		border: 1px solid var(--line-strong);
		border-radius: 5px;
		background: #fff;
		color: var(--ink);
		font-size: 0.72rem;
		font-weight: 700;
		text-decoration: none;
	}

	.levels a:hover {
		border-color: var(--navy);
	}

	.cs-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: auto;
		padding: 0.6rem 1.1rem;
		border-radius: 6px;
		background: var(--accent-ink);
		color: #fff;
		font-size: 0.95rem;
		font-weight: 700;
		text-decoration: none;
		box-shadow: 0 10px 18px -10px rgb(162 76 38 / 0.9);
		transition: transform 0.15s ease;
	}

	.cs-cta:hover {
		color: #fff;
		background: var(--navy);
		transform: translateY(-2px);
	}

	/* -- smaller screens ------------------------------------------------------------ */

	/* No room for words and picture side by side: the words first, then the picture. */
	/* A narrower desk: the same row, the picture a size smaller. */
	@media (max-width: 71.99rem) {
		.stage {
			--page: 12rem;
			--zoom: 0.68;
			--gap: 6rem;
		}
		.band {
			gap: 2rem;
		}
	}

	@media (max-width: 65.99rem) {
		.stage {
			--page: 14rem;
			--zoom: 0.75;
		}
		.band {
			grid-template-columns: minmax(0, 1fr);
			gap: 2rem;
		}
		.head {
			max-width: 44rem;
		}
	}

	/* A phone: the page and the app take turns, so the section is one screen
	   tall and not two; the tabs above pick, and "scan" on the page turns it over. */
	@media (max-width: 46rem) {
		.stage {
			--zoom: 1;
			grid-template-columns: minmax(0, 1fr);
			justify-items: center;
		}
		.faces {
			display: flex;
			justify-content: center;
			gap: 0.4rem;
			margin-bottom: 1rem;
		}
		.faces button {
			display: inline-flex;
			align-items: center;
			gap: 0.4rem;
			padding: 0.45rem 0.95rem;
			border: 1px solid rgb(255 255 255 / 0.35);
			border-radius: 999px;
			background: transparent;
			color: #fff;
			font: inherit;
			font-size: 0.9rem;
			font-weight: 700;
			cursor: pointer;
		}
		.faces button[aria-pressed='true'] {
			border-color: #f0a57c;
			background: #f0a57c;
			color: var(--navy);
		}
		.side-label,
		.bridge,
		.stage:not(.app-face) .phone-col,
		.stage.app-face .book-col,
		.stage.app-face .scan-go {
			display: none;
		}
		/* Too narrow for the open book: its right page alone, large enough to read. */
		.book {
			grid-template-columns: minmax(0, 1fr);
		}
		.book::after,
		.page.left {
			display: none;
		}
		.doc {
			top: auto;
			left: -9%;
			bottom: -5%;
			width: 36%;
		}
		.phone {
			width: 100%;
		}
		.book-col {
			width: min(100% - 1.5rem, 19rem);
			margin-inline-start: 1.5rem;
			padding-top: 0;
		}
		.scan-go {
			display: inline-flex;
			align-items: center;
			gap: 0.35rem;
			margin-top: 1.4rem;
			padding: 0.5rem 1rem;
			border: 0;
			border-radius: 999px;
			background: #f0a57c;
			color: var(--navy);
			font: inherit;
			font-size: 0.9rem;
			font-weight: 800;
			cursor: pointer;
			box-shadow: 0 8px 18px -8px rgb(0 0 0 / 0.7);
		}
		.scan-go span::first-letter {
			text-transform: uppercase;
		}
		.phone-col {
			width: min(100%, 17rem);
		}
	}

	@media (max-width: 40rem) {
		.courses {
			grid-template-columns: minmax(0, 1fr);
		}
		/* A phone is narrow: smaller covers, closer together, still all on the table. */
		.fan {
			height: 14rem;
		}
		.fan img,
		.fan.four img {
			bottom: 1.2rem;
			left: calc(50% - 3.5rem + (var(--i) - (var(--n) - 1) / 2) * 2.4rem);
			width: 7rem;
		}
		.fan.four img {
			left: calc(50% - 3.5rem + (var(--i) - (var(--n) - 1) / 2) * 3.4rem);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.book,
		.doc,
		.phone,
		.wire {
			animation: none;
		}
	}

	:global(html[data-effects='calm']) .book,
	:global(html[data-effects='calm']) .doc,
	:global(html[data-effects='calm']) .phone,
	:global(html[data-effects='calm']) .wire {
		animation: none;
	}
</style>
