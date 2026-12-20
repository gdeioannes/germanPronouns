<script lang="ts">
	// The page of every course, at /courses (the course picker's "All
	// courses" line leads here): two doors (German, English), what is inside
	// the site, and the two courses side by side.
	//
	// The page speaks the site's language, and its "I speak" chips set it.
	// The German door is written in that language; the English door is
	// always Spanish, since that course is explained in Spanish only. A
	// Spanish speaker gets both doors as equals; everyone else gets German
	// wide and English as the narrow door.
	import { goto } from '$app/navigation';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import BookAppShowcase, { type Showcase } from '$lib/components/BookAppShowcase.svelte';
	import AppShowcase, { type AppSample } from '$lib/components/AppShowcase.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import TeachersBand from '$lib/components/TeachersBand.svelte';
	import { BOOKS, booksOf, bookCover } from '$lib/content/books';
	import { creditShort } from '$lib/domain/credits';
	import { DEFAULT_COURSE, ENGLISH_COURSE, ENGLISH_HOME, englishReader, withLang, type EnglishLang } from '$lib/i18n/paths';
	import { courseIn } from '$lib/domain/learning';
	import { LANG_OPTIONS } from '$lib/i18n/languages';
	import { lang, setLang, type UiLang } from '$lib/i18n/lang.svelte';
	import { myCourses } from '$lib/state/courses.svelte';

	/** The book-and-app showcase, read from each course's first book (routes/courses/+page.server.ts). */
	let { showcase, app }: { showcase: { de: Showcase | null; en: Showcase | null }; app: { de: AppSample; en: AppSample } } = $props();

	type Words = {
		speak: string; learn: string; explained: string; onlySpanish: string; deLine: string; enLine: string; enStart: string; openSpanish: string;
		title: string; lede: string; insideKicker: string; insideTitle: string;
		tiles: Record<'deck' | 'hunt' | 'story' | 'books' | 'voice' | 'blocks', [string, string]>;
		show: string; inGerman: string; inEnglish: string; englishIn: string; try: string; deStart: string;
	};
	const WORDS: Record<UiLang, Words> = {
		en: {
			speak: 'I speak',
			learn: 'I want to learn',
			explained: 'Explained in English',
			onlySpanish: 'Explained in Spanish, Portuguese and Arabic only, for now',
			deLine: 'For the café, the flat, the doctor and the neighbours.',
			enLine: 'For Spanish, Portuguese and Arabic speakers: built around the mistakes they typically make.',
			enStart: 'Start English',
			openSpanish: 'Open it in Spanish',
			title: 'Pick your course.',
			lede: 'Two courses, both open: five-minute cards, every sentence spoken, a printed book for every level. No account, nothing to pay.',
			insideKicker: 'What is inside',
			insideTitle: 'Not one more list of words.',
			tiles: {
				deck: ['Swipe the deck', 'One card at a time. Not in the mood? Swipe left. Curious? Swipe right.'],
				hunt: ['Picture hunts', 'Find the lamp, the sofa, the cat. Then: der, die or das?'],
				story: ['Mysteries to read', 'Maya lands in Berlin with a wet note and no German. You solve it with her.'],
				books: ['A book for every level', 'Do a page with a pencil, scan its code, and the app checks it. Free PDFs.'],
				voice: ['Every sentence spoken', 'Hear it as often as you like, then say it and see which words landed.'],
				blocks: ['Wortblöcke', 'A word game for the bus: long German words fall, you build them.']
			},
			show: 'Show me',
			inGerman: 'German',
			inEnglish: 'English',
			englishIn: 'The English course is explained in Spanish, Portuguese and Arabic; these are in Spanish.',
			try: 'Try it in German',
			deStart: 'Start German'
		},
		es: {
			speak: 'Hablo',
			learn: 'Quiero aprender',
			explained: 'Explicado en español',
			onlySpanish: 'Por ahora, explicado solo en español',
			deLine: 'Para el café, el piso, el médico y los vecinos.',
			enLine: 'Desde los errores típicos de quien habla español. En voz alta y a tu ritmo.',
			enStart: 'Empezar inglés',
			openSpanish: 'Abrirlo en español',
			title: 'Elige tu curso.',
			lede: 'Dos cursos, los dos abiertos: tarjetas de cinco minutos, cada frase con voz y un libro impreso para cada nivel. Sin cuenta y sin pagar nada.',
			insideKicker: 'Lo que hay dentro',
			insideTitle: 'No es otra lista de palabras.',
			tiles: {
				deck: ['Desliza las tarjetas', 'Una tarjeta cada vez. ¿No te apetece? A la izquierda. ¿Te da curiosidad? A la derecha.'],
				hunt: ['Busca en el dibujo', 'Encuentra la lámpara, el sofá, el gato. Y luego: ¿der, die o das?'],
				story: ['Misterios para leer', 'Maya llega a Berlín con una nota mojada y sin saber alemán. Lo resuelves con ella.'],
				books: ['Un libro para cada nivel', 'Haz una página con lápiz, escanea su código y la app la revisa. PDF gratis.'],
				voice: ['Cada frase con voz', 'Escúchala las veces que quieras, dila tú y mira qué palabras salieron bien.'],
				blocks: ['Wortblöcke', 'Un juego para el autobús: caen palabras largas en alemán y tú las armas.']
			},
			show: 'Enséñame',
			inGerman: 'Alemán',
			inEnglish: 'Inglés',
			englishIn: '',
			try: 'Pruébalo en alemán',
			deStart: 'Empezar alemán'
		},
		pt: {
			speak: 'Eu falo',
			learn: 'Quero aprender',
			explained: 'Explicado em português',
			onlySpanish: 'Ainda não explicado em português',
			deLine: 'Para o café, o apartamento, o médico e os vizinhos.',
			enLine: 'A partir dos erros típicos de quem fala português. Em voz alta e no seu ritmo.',
			enStart: 'Começar inglês',
			openSpanish: 'Abrir em inglês',
			title: 'Escolha seu curso.',
			lede: 'Dois cursos, os dois abertos: cartões de cinco minutos, cada frase com áudio e um livro impresso para cada nível. Sem cadastro e sem pagar nada.',
			insideKicker: 'O que tem dentro',
			insideTitle: 'Não é mais uma lista de palavras.',
			tiles: {
				deck: ['Deslize os cartões', 'Um cartão de cada vez. Sem vontade? Para a esquerda. Curiosidade? Para a direita.'],
				hunt: ['Procure no desenho', 'Encontre a luminária, o sofá, o gato. E depois: der, die ou das?'],
				story: ['Mistérios para ler', 'Maya chega a Berlim com um bilhete molhado e sem saber alemão. Você resolve o caso com ela.'],
				books: ['Um livro para cada nível', 'Faça uma página a lápis, escaneie o código e o app corrige. PDF grátis.'],
				voice: ['Cada frase com áudio', 'Ouça quantas vezes quiser, fale você e veja quais palavras saíram certas.'],
				blocks: ['Wortblöcke', 'Um jogo para o ônibus: palavras longas em alemão caem e você as monta.']
			},
			show: 'Mostrar',
			inGerman: 'Alemão',
			inEnglish: 'Inglês',
			englishIn: '',
			try: 'Experimente em alemão',
			deStart: 'Começar alemão'
		},
		fr: {
			speak: 'Je parle',
			learn: 'Je veux apprendre',
			explained: 'Expliqué en français',
			onlySpanish: 'Pour l’instant, expliqué uniquement en espagnol, en portugais et en arabe',
			deLine: 'Pour le café, l’appartement, le médecin et les voisins.',
			enLine: 'Pour les hispanophones, les lusophones et les arabophones : conçu à partir de leurs erreurs typiques.',
			enStart: 'Commencer l’anglais',
			openSpanish: 'L’ouvrir en espagnol',
			title: 'Choisissez votre cours.',
			lede: 'Deux cours, tous les deux ouverts : des cartes de cinq minutes, chaque phrase lue à voix haute, un livre imprimé pour chaque niveau. Sans compte, rien à payer.',
			insideKicker: 'Ce qu’il y a dedans',
			insideTitle: 'Pas une liste de mots de plus.',
			tiles: {
				deck: ['Faites défiler les cartes', 'Une carte à la fois. Pas envie ? Glissez à gauche. Curieux ? Glissez à droite.'],
				hunt: ['Cherchez dans l’image', 'Trouvez la lampe, le canapé, le chat. Ensuite : der, die ou das ?'],
				story: ['Des mystères à lire', 'Maya arrive à Berlin avec un mot mouillé et sans un mot d’allemand. Vous menez l’enquête avec elle.'],
				books: ['Un livre pour chaque niveau', 'Faites une page au crayon, scannez son code, et l’appli la corrige. PDF gratuits.'],
				voice: ['Chaque phrase à voix haute', 'Écoutez-la autant que vous voulez, puis dites-la et voyez quels mots sont bien passés.'],
				blocks: ['Wortblöcke', 'Un jeu pour le bus : de longs mots allemands tombent, vous les construisez.']
			},
			show: 'Montrez-moi',
			inGerman: 'Allemand',
			inEnglish: 'Anglais',
			englishIn: 'Le cours d’anglais est expliqué en espagnol, en portugais et en arabe ; ces exemples sont en espagnol.',
			try: 'Essayer en allemand',
			deStart: 'Commencer l’allemand'
		},
		tr: {
			speak: 'Konuştuğum dil',
			learn: 'Öğrenmek istediğim dil',
			explained: 'Türkçe anlatım',
			onlySpanish: 'Şimdilik yalnızca İspanyolca, Portekizce ve Arapça anlatım',
			deLine: 'Kafe, ev, doktor ve komşular için.',
			enLine: 'İspanyolca, Portekizce ve Arapça konuşanlar için: onların tipik hatalarından yola çıkar.',
			enStart: 'İngilizceye başla',
			openSpanish: 'İspanyolca aç',
			title: 'Kursunu seç.',
			lede: 'İki kurs, ikisi de açık: beş dakikalık kartlar, sesli okunan her cümle, her seviye için basılı bir kitap. Hesap yok, ödeme yok.',
			insideKicker: 'İçinde neler var',
			insideTitle: 'Bir kelime listesi daha değil.',
			tiles: {
				deck: ['Kartları kaydır', 'Her seferinde bir kart. Canın istemiyor mu? Sola kaydır. Merak mı ettin? Sağa kaydır.'],
				hunt: ['Resimde bul', 'Lambayı, kanepeyi, kediyi bul. Sonra: der mi, die mi, das mı?'],
				story: ['Okunacak gizemler', 'Maya elinde ıslak bir notla ve hiç Almanca bilmeden Berlin’e gelir. Gizemi onunla birlikte çözersin.'],
				books: ['Her seviye için bir kitap', 'Bir sayfayı kalemle yap, kodunu tara, uygulama kontrol etsin. PDF’ler ücretsiz.'],
				voice: ['Her cümle sesli', 'İstediğin kadar dinle, sonra kendin söyle ve hangi kelimelerin doğru çıktığını gör.'],
				blocks: ['Wortblöcke', 'Otobüs için bir kelime oyunu: uzun Almanca kelimeler düşer, sen onları kurarsın.']
			},
			show: 'Göster',
			inGerman: 'Almanca',
			inEnglish: 'İngilizce',
			englishIn: 'İngilizce kursu İspanyolca, Portekizce ve Arapça anlatılıyor; bu örnekler İspanyolca.',
			try: 'Almanca dene',
			deStart: 'Almancaya başla'
		},
		uk: {
			speak: 'Я розмовляю',
			learn: 'Хочу вивчати',
			explained: 'Пояснення українською',
			onlySpanish: 'Поки що пояснення лише іспанською, португальською та арабською',
			deLine: 'Для кав’ярні, квартири, лікаря й сусідів.',
			enLine: 'Для тих, хто говорить іспанською, португальською чи арабською: курс побудований на їхніх типових помилках.',
			enStart: 'Почати англійську',
			openSpanish: 'Відкрити іспанською',
			title: 'Обери свій курс.',
			lede: 'Два курси, обидва відкриті: картки на п’ять хвилин, кожне речення озвучене, друкована книжка для кожного рівня. Без акаунта й без оплати.',
			insideKicker: 'Що всередині',
			insideTitle: 'Не ще один список слів.',
			tiles: {
				deck: ['Гортай картки', 'Одна картка за раз. Немає настрою? Гортай ліворуч. Цікаво? Праворуч.'],
				hunt: ['Пошук на малюнку', 'Знайди лампу, диван, кота. А тоді: der, die чи das?'],
				story: ['Детективи для читання', 'Майя прилітає до Берліна з мокрою запискою і без жодного слова німецькою. Ти розгадуєш таємницю разом із нею.'],
				books: ['Книжка для кожного рівня', 'Зроби сторінку олівцем, відскануй її код, і застосунок перевірить. PDF безкоштовно.'],
				voice: ['Кожне речення озвучене', 'Слухай скільки завгодно, потім скажи сам і подивись, які слова вдалися.'],
				blocks: ['Wortblöcke', 'Гра для автобуса: падають довгі німецькі слова, а ти їх складаєш.']
			},
			show: 'Покажи',
			inGerman: 'Німецька',
			inEnglish: 'Англійська',
			englishIn: 'Курс англійської пояснюється іспанською, португальською та арабською; ці приклади іспанською.',
			try: 'Спробувати німецькою',
			deStart: 'Почати німецьку'
		},
		ar: {
			speak: 'أتحدث',
			learn: 'أريد أن أتعلم',
			explained: 'الشرح بالعربية',
			onlySpanish: 'الشرح بالإسبانية والبرتغالية والعربية فقط حاليًا',
			deLine: 'للمقهى والشقة والطبيب والجيران.',
			enLine: 'مبنية على الأخطاء الشائعة لدى الناطقين بالعربية. بصوت مسموع وعلى مهلك.',
			enStart: 'ابدأ الإنجليزية',
			openSpanish: 'افتحها بالإسبانية',
			title: 'اختر دورتك.',
			lede: 'دورتان، وكلتاهما مفتوحة: بطاقات من خمس دقائق، وكل جملة مسموعة، وكتاب مطبوع لكل مستوى. بلا حساب، وبلا أي دفع.',
			insideKicker: 'ماذا في الداخل',
			insideTitle: 'ليست قائمة كلمات أخرى.',
			tiles: {
				deck: ['اسحب البطاقات', 'بطاقة واحدة في كل مرة. لا رغبة لك فيها؟ اسحبها يسارًا. أثارت فضولك؟ اسحبها يمينًا.'],
				hunt: ['ابحث في الصورة', 'جد المصباح والكنبة والقطة. ثم: der أم die أم das؟'],
				story: ['ألغاز للقراءة', 'تصل مايا إلى برلين ومعها ورقة مبللة، ولا تعرف كلمة ألمانية. تحلّ اللغز معها.'],
				books: ['كتاب لكل مستوى', 'حلّ صفحة بالقلم، وامسح رمزها، فيصحّحها التطبيق. ملفات PDF مجانية.'],
				voice: ['كل جملة مسموعة', 'استمع إليها كما تشاء، ثم قلها بنفسك وانظر أي الكلمات نجحت.'],
				blocks: ['Wortblöcke', 'لعبة كلمات للحافلة: تسقط كلمات ألمانية طويلة وأنت تبنيها.']
			},
			show: 'أرني',
			inGerman: 'الألمانية',
			inEnglish: 'الإنجليزية',
			englishIn: '',
			try: 'جرّبها بالألمانية',
			deStart: 'ابدأ الألمانية'
		}
	};
	// The English course's own lines: in Portuguese for a Portuguese reader, else Spanish.
	const EN_WORDS = {
		es: {
			name: 'Inglés',
			try: 'Pruébalo en inglés',
			tiles: {
				deck: ['Desliza las tarjetas', 'Una tarjeta cada vez: una lección corta y un ejercicio de cinco minutos.'],
				hunt: ['Busca en el dibujo', 'Encuentra las cosas de la sala y elige: ¿a, an o some?'],
				story: ['A town called Boring', 'Lee sobre un pueblo de Oregón que se llama «aburrido», y sus dos pueblos hermanos.'],
				books: ['Un libro para cada nivel', 'Haz una página con lápiz, escanea su código y la app la revisa. PDF gratis.'],
				voice: ['Sonidos que el español no tiene', 'Escucha cada frase, dila tú y mira qué palabras salieron bien.'],
				blocks: ['Numbers 0–20', 'Cuenta, y no confundas nunca más fourteen con forty.']
			}
		},
		pt: {
			name: 'Inglês',
			try: 'Experimente em inglês',
			tiles: {
				deck: ['Deslize os cartões', 'Um cartão de cada vez: uma lição curta e um exercício de cinco minutos.'],
				hunt: ['Procure no desenho', 'Encontre as coisas da sala e escolha: a, an ou some?'],
				story: ['A town called Boring', 'Leia sobre uma cidadezinha do Oregon que se chama “chata”, e suas duas cidades-irmãs.'],
				books: ['Um livro para cada nível', 'Faça uma página a lápis, escaneie o código e o app corrige. PDF grátis.'],
				voice: ['Sons que o português não tem', 'Ouça cada frase, fale você e veja quais palavras saíram certas.'],
				blocks: ['Numbers 0–20', 'Conte, e nunca mais confunda fourteen com forty.']
			}
		},
		ar: {
			name: 'الإنجليزية',
			try: 'جرّبها بالإنجليزية',
			tiles: {
				deck: ['اسحب البطاقات', 'بطاقة واحدة في كل مرة: درس قصير وتمرين من خمس دقائق.'],
				hunt: ['ابحث في الصورة', 'جد الأشياء في الغرفة واختر: a أم an أم some؟'],
				story: ['A town called Boring', 'اقرأ عن بلدة في ولاية أوريغون اسمها «مملّة»، وعن بلدتين توأمين لها.'],
				books: ['كتاب لكل مستوى', 'حلّ صفحة بالقلم، وامسح رمزها، فيصحّحها التطبيق. ملفات PDF مجانية.'],
				voice: ['أصوات ليست في العربية', 'استمع إلى كل جملة، وقلها بنفسك، وانظر أي الكلمات نطقتها جيدًا.'],
				blocks: ['Numbers 0–20', 'عُدّ، ولا تخلط بعد اليوم بين fourteen وforty.']
			}
		}
	} satisfies Record<EnglishLang, { name: string; try: string; tiles: Record<string, [string, string]> }>;

	/** The page is read in the site's language; the "I speak" chips change it, for the whole site. */
	const view = $derived(lang.current);
	const w = $derived(WORDS[view]);
	const dir = $derived(LANG_OPTIONS.find((o) => o.code === view)?.dir ?? 'ltr');
	/** The language the English course is read in: the reader's, if it explains it, else Spanish. */
	const enLang = $derived(englishReader(view));
	const EN = $derived(EN_WORDS[enLang]);
	/** A language that does not explain the German course (Portuguese) opens it in English. */
	const germanLang = $derived(courseIn(DEFAULT_COURSE, view) ? view : 'en');

	const germanHome = $derived(germanLang === view ? withLang(view === 'en' ? null : view, '/') : '/?lang=en');
	const englishHome = $derived(withLang(enLang, ENGLISH_HOME));
	const germanCourse = $derived(withLang(germanLang === 'en' ? null : germanLang, `/course/${DEFAULT_COURSE}`));

	/** A door saves the choice, then opens that course's own front page. */
	async function enter(e: MouseEvent, course: string, href: string) {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
		e.preventDefault();
		await myCourses.pick(course, 'welcome');
		await goto(href);
	}

	const deCredit = creditShort('b2_hallo_opener');
	const enCredit = creditShort('en_hero');

	/**
	 * The courses on offer, one card each: a new course is one more entry.
	 * `mine` = explained in the reader's language; those come first.
	 */
	const COURSES = $derived(
		[
			{
				id: DEFAULT_COURSE, name: w.inGerman, line: w.deLine, start: w.deStart, href: germanHome, mine: courseIn(DEFAULT_COURSE, view),
				img: 'bergmannstrasse', focus: '60% 60%', place: 'Bergmannstraße, Berlin', credit: deCredit,
				range: 'A1–C2'
			},
			{
				id: ENGLISH_COURSE, name: w.inEnglish, line: w.enLine, start: w.enStart, href: englishHome, mine: courseIn(ENGLISH_COURSE, view),
				img: 'en_hero', focus: '50% 60%', place: 'Monument Valley, USA', credit: enCredit,
				range: 'A1–B2'
			}
		].sort((a, b) => Number(b.mine) - Number(a.mine))
	);

	type TileId = keyof typeof WORDS.en.tiles;
	interface Tile { id: TileId; img?: string; href: string; wide?: boolean; covers?: boolean; blocks?: string[] }

	/** Which course the tiles below the hero show: every tile says its language. */
	let sample = $state<'de' | 'en'>('de');
	const sampleCourse = $derived(sample === 'de' ? DEFAULT_COURSE : ENGLISH_COURSE);

	const englishCourse = $derived(withLang(enLang, `/course/${ENGLISH_COURSE}`));
	const TILES: Tile[] = $derived(
		sample === 'de'
			? [
					{ id: 'deck', img: '/img/deck/b2a12_bahn_opener.webp', href: germanCourse },
					{ id: 'hunt', img: '/img/quest_a1_1_suchbild_wohnzimmer.webp', href: `${germanCourse}/quiz/quest_a1_1_suchbild_wohnzimmer` },
					{ id: 'story', img: '/img/story/ep0_maya_map.webp', href: '/stories' },
					{ id: 'blocks', href: '/play/wortbloecke', blocks: ['Donau', 'dampf', 'schiff', 'fahrt'] }
				]
			: [
					{ id: 'deck', img: '/img/deck/en_a1_1_foto_diner.webp', href: englishCourse },
					{ id: 'hunt', img: '/img/quest_a1_1_suchbild_wohnzimmer.webp', href: `${englishCourse}/quiz/en_a1_1_hunt_living_room` },
					{ id: 'story', img: '/img/en_a1_1_read_boring.webp', href: `${englishCourse}/quiz/en_a1_1_read_boring` },
					{ id: 'blocks', href: `${englishCourse}/quiz/en_a1_1_numbers`, blocks: ['fourteen', 'forty', 'fifteen', 'fifty'] }
				]
	);
	/** The tiles' words: the German course's in the reader's language, the English course's in Spanish or Portuguese. */
	const tileWords = $derived(sample === 'de' ? w.tiles : EN.tiles);
	const tryLabel = $derived(sample === 'de' ? w.try : EN.try);

	const COVERS = $derived(sample === 'de' ? [BOOKS[0], BOOKS[4], BOOKS[8], BOOKS[11]] : booksOf(ENGLISH_COURSE).slice(0, 4));
</script>

<main {dir} lang={view}>
	<!-- The choice, as a sentence: I speak …, I want to learn …. On a wide screen the
	     question and step 1 stand beside the courses, so the whole choice is one screen. -->
	<div class="pick" id="pick">
		<div class="pick-grid">
			<div class="side">
				<header class="top">
					<h1>{w.title}</h1>
					<p class="lede">{w.lede}</p>
				</header>

				<!-- 1: the reader's language, each named in itself. It decides what the cards say. -->
				<div class="speak" role="group" aria-labelledby="step-speak">
					<p class="step-head" id="step-speak"><span class="num" aria-hidden="true">1</span> {w.speak}</p>
					<div class="chips">
						{#each LANG_OPTIONS as o (o.code)}
							<button type="button" lang={o.code} dir={o.dir} aria-pressed={o.code === view} onclick={() => setLang(o.code)}>{o.name}</button>
						{/each}
					</div>
				</div>
			</div>

			<!-- 2: one card per course, all alike; each says whether it is explained in that language. -->
			<section class="learn" aria-labelledby="step-learn">
				<h2 class="step-head" id="step-learn"><span class="num" aria-hidden="true">2</span> {w.learn}</h2>
				<ul class="catalog">
					{#each COURSES as c (c.id)}
						<li class="offer" class:other={!c.mine}>
							<a class="pic" href={c.href} tabindex="-1" aria-hidden="true" onclick={(e) => enter(e, c.id, c.href)}>
								<img
									src="/img/hero/{c.img}-1200.webp"
									srcset="/img/hero/{c.img}-1200.webp 1200w, /img/hero/{c.img}-2400.webp 2400w"
									sizes="(max-width: 64rem) 100vw, 32rem"
									alt=""
									style:object-position={c.focus}
								/>
							</a>
							<div class="card-body">
								<h3><CourseFlag courseId={c.id} size="2rem" /> <span class="name">{c.name}</span></h3>
								<p class="line">{c.line}</p>
								<!-- How far it goes, and whether I can follow it: one line. -->
								<p class="meta">
									<span class="range tnum">{c.range}</span>
									{#if c.mine}
										<span class="status ok"><Icon name="check" size="1em" stroke={3} /> {w.explained}</span>
									{:else}
										<span class="status"><Icon name="info" size="1em" /> {w.onlySpanish}</span>
									{/if}
								</p>
								{#if c.mine}
									<a class="primary" href={c.href} onclick={(e) => enter(e, c.id, c.href)}>{c.start} <Icon name="arrowRight" size="1em" /></a>
								{:else}
									<a class="primary quiet" href={c.href} onclick={(e) => enter(e, c.id, c.href)}>{w.openSpanish} <Icon name="arrowRight" size="1em" /></a>
								{/if}
							</div>
						</li>
					{/each}
				</ul>
				<!-- On a phone the choice comes first and the introduction after it. -->
				<p class="lede after">{w.lede}</p>
				<!-- The photos' credits, off the cards: one quiet line. -->
				<p class="credits">
					{#each COURSES as c (c.id)}<span>{c.place}{#if c.credit}, {c.credit}{/if}</span>{/each}
				</p>
			</section>
		</div>
	</div>

	<!-- The idea: the book and the app as one course, and every book on the shelf (#books). -->
	<BookAppShowcase {showcase} {view} bind:sample names={{ de: w.inGerman, en: w.inEnglish }} />
	<!-- The app, working (#app): what the bar's App button opens. -->
	<AppShowcase {app} {view} bind:sample names={{ de: w.inGerman, en: w.inEnglish }} />

	<div class="body">
		<section class="inside" aria-labelledby="inside-title">
			<p class="kicker">{w.insideKicker}</p>
			<h2 id="inside-title">{w.insideTitle}</h2>
			<!-- Which language the samples are in: the switch says it, and so does every tile. -->
			<div class="sample" role="group" aria-label={w.show}>
				<span class="sample-label">{w.show}</span>
				<button type="button" aria-pressed={sample === 'de'} onclick={() => (sample = 'de')}>
					<CourseFlag courseId={DEFAULT_COURSE} size="1.3rem" /> {w.inGerman}
				</button>
				<button type="button" aria-pressed={sample === 'en'} onclick={() => (sample = 'en')}>
					<CourseFlag courseId={ENGLISH_COURSE} size="1.3rem" /> {w.inEnglish}
				</button>
			</div>
			{#if sample === 'en' && w.englishIn}<p class="sample-note">{w.englishIn}</p>{/if}
			<ul class="tiles" lang={sample === 'en' ? enLang : undefined}>
				{#each TILES as tile (sample + tile.id)}
					{@const words = tileWords[tile.id]}
					<li class:wide={tile.wide}>
						<a href={tile.href}>
							<span class="tile-flag"><CourseFlag courseId={sampleCourse} size="1.15rem" /> {sample === 'de' ? w.inGerman : EN.name}</span>
							<span class="tile-pic" class:paper={tile.covers || tile.blocks}>
								{#if tile.img}
									<img src={tile.img} alt="" loading="lazy" />
								{:else if tile.covers}
									<span class="fan">
										{#each COVERS as book, i (sample + book.level)}
											<img src={bookCover(book, sample === 'en' ? 'es' : view)} alt="" loading="lazy" style:--i={i} />
										{/each}
									</span>
								{:else}
									<span class="blocks" lang={sample} aria-hidden="true">
										{#each tile.blocks ?? [] as word (word)}<b>{word}</b>{/each}
									</span>
								{/if}
							</span>
							<span class="tile-text">
								<strong>{words[0]}</strong>
								<span>{words[1]}</span>
								<span class="tile-try">{tryLabel} <Icon name="arrowRight" size="1em" /></span>
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<!-- The call for teachers of either language: review a chapter, get the credit. -->
		<TeachersBand kind="general" --teachers-top="4.5rem" />
	</div>
</main>

<style>
	/* -- the choice: a dark stage, a paper label, two numbered steps -------- */

	.pick {
		--paper-label: #fbf5e4;
		padding: clamp(1.75rem, 4vw, 2.75rem) 1.25rem clamp(2rem, 4vw, 3rem);
		background:
			radial-gradient(60rem 30rem at 85% -10%, rgb(179 84 43 / 0.35), transparent 60%),
			radial-gradient(50rem 28rem at 0% 110%, rgb(60 110 150 / 0.3), transparent 60%),
			#131c2e;
		color: #fff;
	}

	/* One column on a phone; from a laptop up, the question beside the courses. */
	.pick-grid {
		display: grid;
		gap: 2rem 3rem;
		max-width: 84rem;
		margin-inline: auto;
	}

	.side {
		display: grid;
		gap: 1.75rem;
		align-content: start;
	}

	@media (min-width: 64rem) {
		.pick-grid {
			grid-template-columns: minmax(17rem, 21rem) minmax(0, 1fr);
			align-items: center;
		}
		.side {
			gap: 2.25rem;
		}
	}

	.top {
		display: grid;
		justify-items: center;
		gap: 1.1rem;
		text-align: center;
	}

	@media (min-width: 64rem) {
		.top {
			justify-items: start;
			text-align: start;
		}
	}

	/* The question: a paper label, a little crooked, as if pinned on. */
	h1 {
		margin: 0;
		padding: 0.55rem 1.3rem 0.7rem;
		border-radius: 4px;
		background: var(--paper-label);
		color: var(--navy);
		font-size: clamp(2.1rem, 3.5vw, 3.2rem);
		line-height: 1.05;
		text-wrap: balance;
		transform: rotate(-1.5deg);
		box-shadow: 0 22px 40px -20px rgb(0 0 0 / 0.8);
	}

	.lede {
		max-width: 42rem;
		margin: 0;
		color: rgb(255 255 255 / 0.82);
		font-size: var(--step-0);
		line-height: 1.5;
	}

	.step-head {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin: 0 0 0.9rem;
		color: var(--paper-label);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-2);
		font-weight: 700;
		line-height: 1.2;
	}

	.num {
		display: inline-grid;
		place-items: center;
		flex: none;
		width: 2.1rem;
		height: 2.1rem;
		border-radius: 50%;
		background: #b3542b;
		color: #fff;
		font-family: Inter, system-ui, sans-serif;
		font-size: 1rem;
		font-weight: 800;
	}

	/* -- 1: I speak --------------------------------------------------------- */

	.speak {
		display: grid;
		gap: 0.9rem;
	}

	.speak .step-head {
		margin: 0;
	}

	/* Six languages: a 3 × 2 grid on a phone, a row on a tablet, 2 × 3 in the side column. */
	.chips {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.5rem;
	}

	@media (min-width: 34.01rem) and (max-width: 63.99rem) {
		.chips {
			display: flex;
			flex-wrap: wrap;
		}
	}

	@media (min-width: 64rem) {
		.chips {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.chips button {
		min-height: 2.9rem;
		padding: 0.3rem 0.9rem;
		border: 2px solid rgb(255 255 255 / 0.35);
		border-radius: 999px;
		background: rgb(255 255 255 / 0.06);
		color: #fff;
		font: inherit;
		font-weight: 600;
		white-space: nowrap;
		cursor: pointer;
		transition:
			background var(--fast) var(--ease-out),
			border-color var(--fast) var(--ease-out);
	}

	.chips button:hover {
		border-color: #fff;
	}

	.chips button[aria-pressed='true'] {
		border-color: var(--paper-label);
		background: var(--paper-label);
		color: var(--navy);
	}

	.chips button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}

	/* -- 2: I want to learn: one tall photo card per course ----------------- */

	/* Not one of the page's spaced-out sections: it sits right under step 1. */
	.learn {
		margin-top: 0;
	}

	.catalog {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
		gap: 1.25rem;
	}

	.offer {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		/* As tall as the screen allows, so the buttons are on it without scrolling. */
		min-height: clamp(27rem, calc(100vh - 15rem), 35rem);
		overflow: hidden;
		border-radius: 14px;
		background: #10141c;
		box-shadow: 0 30px 50px -30px rgb(0 0 0 / 0.9);
		transition: transform var(--medium) var(--ease-out);
	}

	.offer:hover {
		transform: translateY(-6px);
	}

	/* The place the language is spoken fills the card; the words sit on its dark foot. */
	.pic {
		position: absolute;
		inset: 0;
	}

	.pic img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.9s var(--ease-out);
	}

	.pic::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(13 17 26 / 0.96) 0%, rgb(13 17 26 / 0.82) 30%, rgb(13 17 26 / 0.2) 62%, rgb(13 17 26 / 0) 100%);
	}

	.offer:hover .pic img {
		transform: scale(1.05);
	}

	.card-body {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding: 1.75rem;
		color: #fff;
		/* The photo behind is one big link; taps on the words fall through to it. */
		pointer-events: none;
	}

	.card-body a {
		pointer-events: auto;
	}

	.offer h3 {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin: 0;
		color: #fff;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: clamp(2.3rem, 3.6vw, 3.1rem);
		line-height: 1;
	}

	.offer h3 .name {
		flex: 1;
	}

	.range {
		padding: 0.3rem 0.65rem;
		border-radius: 999px;
		background: var(--paper-label);
		color: var(--navy);
		font-family: Inter, system-ui, sans-serif;
		font-size: var(--step--1);
		font-weight: 800;
	}

	.line {
		margin: 0;
		font-size: var(--step-0);
		line-height: 1.45;
		opacity: 0.92;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 0.8rem;
		margin: 0;
	}

	/* Can I follow it? The answer, said on every card. */
	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-weight: 700;
		color: rgb(255 255 255 / 0.85);
	}

	.status.ok {
		color: #a9e4b4;
	}

	.primary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		min-height: 3.4rem;
		margin-top: 0.4rem;
		padding: 0.8rem 1.4rem;
		border: 2px solid #b3542b;
		border-radius: 8px;
		background: #b3542b;
		color: #fff;
		font-size: var(--step-0);
		font-weight: 700;
		text-decoration: none;
		transition: background var(--fast) var(--ease-out);
	}

	.primary:hover {
		border-color: #c96434;
		background: #c96434;
		color: #fff;
	}

	.primary.quiet {
		border-color: rgb(255 255 255 / 0.7);
		background: rgb(255 255 255 / 0.08);
	}

	.primary.quiet:hover {
		border-color: #fff;
		background: rgb(255 255 255 / 0.18);
	}

	.primary:focus-visible {
		outline: 3px solid #fff;
		outline-offset: 3px;
	}

	.credits {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.1rem 1.25rem;
		max-width: none;
		margin: 1rem 0 0;
		color: rgb(255 255 255 / 0.5);
		font-size: 0.7rem;
	}

	/* The introduction's second place, under the courses: a phone only. */
	.lede.after {
		display: none;
	}

	/* A phone: the choice first. The label, the six languages, then the two courses, each a
	   short card (photo head, name, one line, button); the introduction comes after them. */
	@media (max-width: 34rem) {
		.pick {
			padding: 1.25rem 1rem 1.75rem;
		}
		.pick-grid {
			gap: 1.4rem;
		}
		.side {
			gap: 1.25rem;
		}
		h1 {
			font-size: 1.9rem;
		}
		.top .lede {
			display: none;
		}
		.lede.after {
			display: block;
			margin-top: 1.5rem;
			text-align: center;
		}
		.step-head {
			margin-bottom: 0.7rem;
			font-size: var(--step-1);
		}
		.num {
			width: 1.8rem;
			height: 1.8rem;
			font-size: 0.9rem;
		}
		.chips button {
			min-height: 2.75rem;
			padding-inline: 0.4rem;
			font-size: var(--step--1);
		}
		.catalog {
			gap: 1rem;
		}
		.offer {
			min-height: 0;
		}
		.card-body {
			gap: 0.6rem;
			padding: 7rem 1.1rem 1.1rem;
		}
		.offer h3 {
			font-size: 2.1rem;
		}
		.primary {
			margin-top: 0.2rem;
		}
		.credits {
			justify-content: center;
			text-align: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.offer,
		.pic img,
		.primary,
		.chips button {
			transition: none;
		}
		.offer:hover,
		.offer:hover .pic img {
			transform: none;
		}
	}

	/* -- body --------------------------------------------------------------- */

	.body {
		max-width: 72rem;
		margin: 0 auto;
		padding: 0 1.25rem 4rem;
	}

	section {
		margin-top: 4.5rem;
	}

	.kicker {
		margin: 0 0 0.5rem;
		color: var(--accent-ink);
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.09em;
		text-transform: uppercase;
	}

	h2 {
		margin: 0 0 1.25rem;
		font-size: var(--step-3);
		line-height: 1.15;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* -- what is inside: the four games, one row (book and voice have their own showcases above) -- */

	.tiles {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.1rem;
	}

	.tiles li.wide {
		grid-column: span 2;
	}

	/* The course switch above the tiles. */
	.sample {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1.25rem;
	}

	.sample-label {
		margin-inline-end: 0.25rem;
		color: var(--ink-muted);
		font-weight: 600;
	}

	.sample button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		padding: 0.4rem 1.1rem;
		border: 1.5px solid var(--line);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.sample button[aria-pressed='true'] {
		border-color: var(--navy);
		background: var(--navy);
		color: #fff;
	}

	.sample button:focus-visible {
		outline: 2px solid var(--accent-ink);
		outline-offset: 2px;
	}

	.sample-note {
		margin: -0.5rem 0 1.25rem;
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.tiles a {
		position: relative;
	}

	/* On every tile: the language you would be trying. */
	.tile-flag {
		position: absolute;
		top: 0.7rem;
		inset-inline-start: 0.7rem;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.25rem 0.6rem;
		border-radius: 999px;
		background: #fff;
		color: var(--navy);
		font-size: 0.78rem;
		font-weight: 700;
		box-shadow: 0 4px 12px -4px rgb(0 0 0 / 0.45);
	}

	.tiles a {
		display: flex;
		flex-direction: column;
		height: 100%;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		overflow: hidden;
		background: #fbf5e4;
		color: inherit;
		text-decoration: none;
		transition:
			transform var(--medium) var(--ease-out),
			box-shadow var(--medium) var(--ease-out);
	}

	.tiles a:hover {
		transform: translateY(-3px);
		box-shadow: 0 20px 40px -30px rgb(31 58 95 / 0.5);
	}

	.tile-pic {
		display: block;
		height: 12rem;
		overflow: hidden;
	}

	.tile-pic > img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.tile-pic.paper {
		display: grid;
		place-items: center;
		background: var(--accent-soft);
	}

	/* Four covers, fanned. */
	.fan {
		display: flex;
		align-items: flex-end;
		height: 100%;
		padding-top: 1.5rem;
	}

	.fan img {
		width: 6.2rem;
		height: auto;
		margin-inline: -0.7rem;
		border-radius: 3px;
		box-shadow: 0 10px 24px -10px rgb(31 58 95 / 0.7);
		transform: translateY(1.4rem) rotate(calc((var(--i) - 1.5) * 5deg));
	}

	/* The word game: a long word in falling blocks. */
	/* Low in the picture, clear of the language tag at the top. */
	.tile-pic.paper:has(.blocks) {
		place-items: end center;
		padding-bottom: 0.8rem;
	}

	.blocks {
		display: grid;
		gap: 0.25rem;
		justify-items: center;
		font-weight: 800;
	}

	.blocks b {
		padding: 0.2rem 0.8rem;
		border-radius: 4px;
		background: var(--navy);
		color: #fff;
	}

	.blocks b:nth-child(2) {
		background: var(--accent-ink);
		transform: translateX(1rem) rotate(2deg);
	}
	.blocks b:nth-child(3) {
		background: #c79a2b;
		color: #1d1b16;
		transform: translateX(-0.8rem) rotate(-3deg);
	}
	.blocks b:nth-child(4) {
		background: #557564; /* #5d7f6b was 4.45:1 under white text */
		transform: translateX(0.5rem);
	}

	.tile-text {
		display: grid;
		gap: 0.3rem;
		padding: 1rem 1.1rem 1.1rem;
	}

	.tile-text strong {
		color: var(--heading);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.2;
	}

	.tile-text span {
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.5;
	}

	.tile-text .tile-try {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin-top: 0.3rem;
		color: var(--accent-ink);
		font-weight: 700;
	}

	@media (max-width: 60rem) {
		.tiles {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 34rem) {
		.tiles {
			grid-template-columns: minmax(0, 1fr);
		}
		.tiles li.wide {
			grid-column: auto;
		}
	}
</style>
