<script lang="ts" module>
	export interface AppSampleItem {
		quizId: string;
		quiz: string;
		sentence: string;
		answer: string;
		options: string[];
		why: string;
		english?: string;
		spoken: string;
		book: { n: number; title: string; href: string };
	}
	export interface AppSample {
		items: AppSampleItem[];
		locale: string;
	}
</script>

<script lang="ts">
	// The app, shown working, on the course picker (/courses, #app: the bar's
	// App button). Two phones run the app's own pieces on the course's own
	// sentences: a quiz card (QuizChoices) that explains a miss the way every
	// exercise does, and "hear it, say it" (SpeakButton, SayIt) with the
	// recorded voice and the microphone check. Four details beside them say
	// what the app is like to use. The German | English switch is the page's.
	import QuizChoices from '$lib/components/quiz/QuizChoices.svelte';
	import BookChip, { BOOK_CHIP, type BookChipData } from '$lib/components/quiz/BookChip.svelte';
	import { setContext } from 'svelte';
	import { t } from '$lib/i18n/t';
	import { englishReader, withLang } from '$lib/i18n/paths';
	import SpeakButton from '$lib/components/SpeakButton.svelte';
	import SayIt from '$lib/components/SayIt.svelte';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { DEFAULT_COURSE, ENGLISH_COURSE } from '$lib/i18n/paths';
	import { inLang } from '$lib/i18n/content.svelte';
	import type { UiLang } from '$lib/i18n/lang.svelte';
	import { playSound } from '$lib/services/sounds';

	let {
		app,
		view,
		sample = $bindable('de'),
		names
	}: {
		app: { de: AppSample; en: AppSample };
		view: UiLang;
		sample?: 'de' | 'en';
		names: { de: string; en: string };
	} = $props();

	type Words = {
		kicker: string;
		title: string;
		lede: string;
		show: string;
		details: [string, string][];
		onPage: string;
		quizNote: string;
		sayNote: string;
		next: string;
		why: string;
		right: string;
		notQuite: string;
		listen: string;
		start: string;
	};
	const WORDS: Record<UiLang, Words> = {
		en: {
			kicker: 'The app',
			title: 'Five minutes, whenever you have them.',
			lede: 'In the browser, on any phone or computer. No account, nothing to install, nothing to pay.',
			show: 'Show me',
			details: [
				['It tells you why', 'Get one wrong and a sentence under it says why. Try it in the phone.'],
				['Every exercise knows its page', 'The book tag on each exercise opens the printed page at the very block it practises. Tap it in the phone.'],
				['Gold in the app, a tick in the book', 'Every book page lists its exercises in the app. Win gold on them, then tick the page off on paper.'],
				['Every sentence spoken', 'Natural voices read every sentence, as often as you like. Then say it yourself and see which words landed.']
			],
			onPage: 'This is on the page:',
			quizNote: 'A real exercise. Pick an answer.',
			sayNote: 'Press play, then say it yourself.',
			next: 'Next',
			why: 'Why',
			right: 'Right!',
			notQuite: 'Not quite.',
			listen: 'Listen',
			start: 'Start'
		},
		es: {
			kicker: 'La app',
			title: 'Cinco minutos, cuando los tengas.',
			lede: 'En el navegador, en cualquier teléfono o computadora. Sin cuenta, sin instalar nada y sin pagar.',
			show: 'Enséñame',
			details: [
				['Te dice por qué', 'Si fallas, una frase debajo te explica por qué. Pruébalo en el teléfono.'],
				['Cada ejercicio sabe su página', 'La etiqueta del libro en cada ejercicio abre la página impresa justo en el bloque que practica. Tócala en el teléfono.'],
				['Oro en la app, una marca en el libro', 'Cada página del libro tiene su lista de ejercicios en la app. Gana oro en ellos y marca la página en el papel.'],
				['Cada frase con voz', 'Voces naturales leen cada frase, las veces que quieras. Luego la dices tú y ves qué palabras salieron bien.']
			],
			onPage: 'Esto está en la página:',
			quizNote: 'Un ejercicio de verdad. Elige una respuesta.',
			sayNote: 'Pulsa play y luego dilo tú.',
			next: 'Siguiente',
			why: 'Por qué',
			right: '¡Bien!',
			notQuite: 'Casi.',
			listen: 'Escuchar',
			start: 'Empezar'
		},
		pt: {
			kicker: 'O app',
			title: 'Cinco minutos, quando você tiver.',
			lede: 'No navegador, em qualquer celular ou computador. Sem cadastro, sem instalar nada e sem pagar.',
			show: 'Mostrar',
			details: [
				['Ele diz o porquê', 'Errou? Uma frase logo abaixo explica por quê. Experimente no celular.'],
				['Cada exercício conhece sua página', 'A etiqueta do livro em cada exercício abre a página impressa no bloco exato que ele pratica. Toque nela no celular.'],
				['Ouro no app, um visto no livro', 'Cada página do livro tem a lista dos seus exercícios no app. Ganhe ouro neles e marque a página no papel.'],
				['Cada frase com áudio', 'Vozes naturais leem cada frase, quantas vezes você quiser. Depois você fala e vê quais palavras saíram certas.']
			],
			onPage: 'Isto está na página:',
			quizNote: 'Um exercício de verdade. Escolha uma resposta.',
			sayNote: 'Aperte o play e depois fale você.',
			next: 'Próximo',
			why: 'Por quê',
			right: 'Certo!',
			notQuite: 'Quase.',
			listen: 'Ouvir',
			start: 'Começar'
		},
		fr: {
			kicker: 'L’appli',
			title: 'Cinq minutes, quand vous les avez.',
			lede: 'Dans le navigateur, sur n’importe quel téléphone ou ordinateur. Sans compte, rien à installer, rien à payer.',
			show: 'Montrez-moi',
			details: [
				['Elle vous dit pourquoi', 'Une erreur, et une phrase juste en dessous explique pourquoi. Essayez dans le téléphone.'],
				['Chaque exercice connaît sa page', 'L’étiquette du livre sur chaque exercice ouvre la page imprimée au bloc exact qu’il entraîne. Touchez-la dans le téléphone.'],
				['De l’or dans l’appli, une coche dans le livre', 'Chaque page du livre liste ses exercices dans l’appli. Gagnez l’or, puis cochez la page sur le papier.'],
				['Chaque phrase à voix haute', 'Des voix naturelles lisent chaque phrase, autant de fois que vous voulez. Puis dites-la et voyez quels mots sont passés.']
			],
			onPage: 'C’est sur la page :',
			quizNote: 'Un vrai exercice. Choisissez une réponse.',
			sayNote: 'Appuyez sur lecture, puis dites-le.',
			next: 'Suivant',
			why: 'Pourquoi',
			right: 'Bravo !',
			notQuite: 'Presque.',
			listen: 'Écouter',
			start: 'Commencer'
		},
		tr: {
			kicker: 'Uygulama',
			title: 'Beş dakika, ne zaman vaktin olursa.',
			lede: 'Tarayıcıda, her telefonda ya da bilgisayarda. Hesap yok, kurulum yok, ödeme yok.',
			show: 'Göster',
			details: [
				['Nedenini söyler', 'Yanlış yaparsan hemen altındaki bir cümle nedenini açıklar. Telefonda dene.'],
				['Her alıştırma sayfasını bilir', 'Her alıştırmadaki kitap etiketi, basılı sayfayı tam da çalıştırdığı bölümde açar. Telefonda ona dokun.'],
				['Uygulamada altın, kitapta bir işaret', 'Kitabın her sayfası, uygulamadaki alıştırmalarını listeler. Altını kazan, sonra sayfayı kâğıt üstünde işaretle.'],
				['Her cümle sesli', 'Doğal sesler her cümleyi istediğin kadar okur. Sonra sen söylersin ve hangi kelimelerin doğru çıktığını görürsün.']
			],
			onPage: 'Bu, kitapta şu sayfada:',
			quizNote: 'Gerçek bir alıştırma. Bir cevap seç.',
			sayNote: 'Oynat, sonra kendin söyle.',
			next: 'Sonraki',
			why: 'Neden',
			right: 'Doğru!',
			notQuite: 'Az kaldı.',
			listen: 'Dinle',
			start: 'Başla'
		},
		uk: {
			kicker: 'Застосунок',
			title: 'П’ять хвилин — коли вони в тебе є.',
			lede: 'У браузері, на будь-якому телефоні чи комп’ютері. Без акаунта, без встановлення, без оплати.',
			show: 'Покажи',
			details: [
				['Пояснює чому', 'Помилився — і речення під відповіддю пояснює чому. Спробуй у телефоні.'],
				['Кожна вправа знає свою сторінку', 'Позначка книжки на кожній вправі відкриває друковану сторінку саме на тому блоці, який вона тренує. Торкнися її в телефоні.'],
				['Золото в застосунку, позначка в книжці', 'Кожна сторінка книжки має список своїх вправ у застосунку. Здобудь золото — і познач сторінку на папері.'],
				['Кожне речення озвучене', 'Природні голоси читають кожне речення скільки завгодно. Потім скажи сам і подивись, які слова вдалися.']
			],
			onPage: 'Це є на сторінці:',
			quizNote: 'Справжня вправа. Обери відповідь.',
			sayNote: 'Натисни «грати», а потім скажи сам.',
			next: 'Далі',
			why: 'Чому',
			right: 'Правильно!',
			notQuite: 'Майже.',
			listen: 'Слухати',
			start: 'Почати'
		},
		ar: {
			kicker: 'التطبيق',
			title: 'خمس دقائق، متى توفرت لك.',
			lede: 'في المتصفح، على أي هاتف أو حاسوب. بلا حساب، وبلا تثبيت، وبلا دفع.',
			show: 'أرني',
			details: [
				['يخبرك بالسبب', 'إن أخطأت، تشرح لك جملة تحت الإجابة السبب. جرّب ذلك في الهاتف.'],
				['كل تمرين يعرف صفحته', 'وسم الكتاب على كل تمرين يفتح الصفحة المطبوعة عند الفقرة نفسها التي يتدرّب عليها. المسه في الهاتف.'],
				['ذهب في التطبيق، وعلامة في الكتاب', 'كل صفحة في الكتاب تذكر تمارينها في التطبيق. اربح الذهب فيها، ثم ضع علامة على الصفحة في الورق.'],
				['كل جملة مسموعة', 'أصوات طبيعية تقرأ كل جملة كلما أردت. ثم قلها بنفسك وانظر أي الكلمات نجحت.']
			],
			onPage: 'هذا في الصفحة:',
			quizNote: 'تمرين حقيقي. اختر إجابة.',
			sayNote: 'اضغط تشغيل، ثم قلها بنفسك.',
			next: 'التالي',
			why: 'لماذا',
			right: 'صحيح!',
			notQuite: 'قريب.',
			listen: 'استمع',
			start: 'ابدأ'
		}
	};
	const w = $derived(WORDS[view]);
	const DETAIL_ICONS = ['help', 'bookClosed', 'trophy', 'headphones'] as const;

	const courseId = $derived(sample === 'en' ? ENGLISH_COURSE : DEFAULT_COURSE);
	const learnLang = $derived(sample === 'en' ? 'en' : 'de');
	/** The English course explains in Spanish; the German one in the reader's language (its overlay where there is one). */
	// The English course's lines (why, translation, exercise name) in Portuguese or Arabic for their readers.
	const enItem = (it: AppSampleItem): AppSampleItem => {
		const { why, english, quiz } = inLang({ why: it.why, english: it.english, quiz: it.quiz }, 'A1.1', ENGLISH_COURSE);
		return { ...it, why, english, quiz };
	};
	const items = $derived(sample === 'en' ? app.en.items.map(enItem) : app.de.items.map((it) => inLang(it, 'A1.1')));
	const locale = $derived(sample === 'en' ? app.en.locale : app.de.locale);
	const photo = $derived(sample === 'en' ? 'en_a1_1_foto_brownstones' : 'b2a12_tag_opener');

	// -- the quiz phone ----------------------------------------------------------
	let index = $state(0);
	let picked = $state<string | null | undefined>(undefined);
	const item = $derived(items[index % Math.max(1, items.length)]);
	/** The options in a fixed shuffle per item, so the answer is not always first. */
	const options = $derived(item ? rotate([item.answer, ...item.options], index + 1) : []);
	function rotate<T>(list: T[], by: number): T[] {
		const k = by % list.length;
		return [...list.slice(k), ...list.slice(0, k)];
	}
	const answered = $derived(picked !== undefined);
	const correct = $derived(answered && picked === item?.answer);

	function pick(choice: string | null) {
		if (answered || !item) return;
		picked = choice;
		playSound(choice === item.answer ? 'right' : 'wrong');
	}
	function next() {
		index = (index + 1) % items.length;
		picked = undefined;
	}
	// A new course in the switch starts its own first item.
	$effect(() => {
		void sample;
		index = 0;
		picked = undefined;
	});

	/** The English course's book opens in Spanish or Portuguese, the German one in the reader's language (English for Portuguese). */
	const bookHref = (href: string) => (sample === 'en' ? withLang(englishReader(view), href) : withLang(view === 'en' || view === 'pt' ? null : view, href));

	// The real book tag of the exercises ("Book · ch. 1"), fed with this item's place.
	// A tap opens the book in a new tab, so this page stays where it is.
	const chip = $derived<BookChipData | null>(
		item
			? {
					label: t('Book · ch. {n}', { n: item.book.n }),
					title: item.book.title,
					href: bookHref(item.book.href),
					ask: (e: MouseEvent) => {
						if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
						e.preventDefault();
						window.open(bookHref(item.book.href), '_blank', 'noopener');
					}
				}
			: null
	);
	setContext(BOOK_CHIP, {
		get chip() {
			return chip;
		}
	});

	const parts = (s: string) => s.split('____');
	/** The sentence the second phone speaks: the next item's, so the two phones differ. */
	const say = $derived(items[(index + 1) % Math.max(1, items.length)]);
</script>

<section id="app" class="app" aria-labelledby="app-title">
	<div class="wrap">
		<div class="copy">
			<p class="kicker">{w.kicker}</p>
			<h2 id="app-title">{w.title}</h2>
			<p class="lede">{w.lede}</p>
			<div class="switch" role="group" aria-label={w.show}>
				<span class="switch-label">{w.show}</span>
				<button type="button" aria-pressed={sample === 'de'} onclick={() => (sample = 'de')}>
					<CourseFlag courseId={DEFAULT_COURSE} size="1.25rem" /> {names.de}
				</button>
				<button type="button" aria-pressed={sample === 'en'} onclick={() => (sample = 'en')}>
					<CourseFlag courseId={ENGLISH_COURSE} size="1.25rem" /> {names.en}
				</button>
			</div>
			<ul class="details">
				{#each w.details as [title, text], i (title)}
					<li>
						<span class="ico" aria-hidden="true"><Icon name={DETAIL_ICONS[i]} size="1.2em" /></span>
						<div><strong>{title}</strong><p>{text}</p></div>
					</li>
				{/each}
			</ul>
		</div>

		{#if item}
			<div class="phones">
				<!-- 1: a quiz card, as every exercise asks and explains. -->
				<figure class="phone one">
					<div class="screen">
						<div class="q-head">
							<span class="q-title" lang={learnLang}>{item.quiz}</span>
							<BookChip compact />
							<span class="q-count tnum" dir="ltr">{index + 1} / {items.length}</span>
						</div>
						<div class="q-bar" aria-hidden="true"><i style:width="{((index + (answered ? 1 : 0)) / items.length) * 100}%"></i></div>
						{#key sample + index}
							<p class="sentence" lang={learnLang}>
								{parts(item.sentence)[0]}<span class="gap" class:filled={answered}>{answered ? item.answer : ' '}</span>{parts(item.sentence)[1]}
							</p>
							{#if item.english}<p class="hint">{item.english}</p>{/if}
							<QuizChoices
								choices={options}
								locale={learnLang}
								keys={false}
								locked={answered}
								right={answered ? item.answer : null}
								wrong={answered && !correct ? picked : null}
								selected={picked}
								onpick={pick}
							/>
							{#if answered}
								<div class="why" class:ok={correct} aria-live="polite">
									<strong>{correct ? w.right : w.notQuite}</strong>
									<span><b>{w.why}:</b> {item.why}</span>
								</div>
								<a class="on-page" href={bookHref(item.book.href)} target="_blank" rel="noopener">
									<Icon name="bookClosed" size="1.1em" />
									<span>{w.onPage} <b lang={learnLang}>{item.book.n} · {item.book.title}</b></span>
								</a>
								<button type="button" class="next" onclick={next}>{w.next} <Icon name="arrowRight" size="1em" /></button>
							{/if}
						{/key}
					</div>
					<figcaption>{w.quizNote}</figcaption>
				</figure>

				<!-- 2: hear it, say it: the recorded voice and the microphone check. -->
				{#if say}
					<figure class="phone two">
						<div class="screen">
							<img class="card-photo" src="/img/deck/{photo}.webp" alt="" loading="lazy" />
							<p class="say-line" lang={learnLang}>{say.spoken}</p>
							{#if say.english}<p class="hint">{say.english}</p>{/if}
							<div class="say-row">
								<SpeakButton text={say.spoken} {locale} label="{w.listen}: {say.spoken}" />
								<SayIt text={say.spoken} {locale} compact where="courses" />
							</div>
						</div>
						<figcaption>{w.sayNote}</figcaption>
					</figure>
				{/if}
			</div>
		{/if}
	</div>
</section>

<style>
	.app {
		padding: 5rem 0 4.5rem;
		background:
			radial-gradient(ellipse at 90% 20%, rgb(201 104 59 / 0.18), transparent 50%),
			radial-gradient(ellipse at 10% 90%, rgb(95 128 100 / 0.14), transparent 45%),
			#f6ecd6;
		scroll-margin-top: 4rem;
	}

	.wrap {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		align-items: center;
		gap: 3rem;
		max-width: 72rem;
		margin: 0 auto;
		padding: 0 1.25rem;
	}

	.kicker {
		margin: 0 0 0.6rem;
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	h2 {
		margin: 0 0 0.9rem;
		font-size: clamp(2rem, 4.2vw, 3.2rem);
		line-height: 1.05;
	}

	.lede {
		margin: 0 0 1.4rem;
		font-size: var(--step-1);
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.switch {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 2rem;
	}

	.switch-label {
		margin-inline-end: 0.25rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.switch button {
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

	.switch button[aria-pressed='true'] {
		border-color: var(--navy);
		background: var(--navy);
		color: #fff;
	}

	.switch button:focus-visible {
		outline: 2px solid var(--accent-ink);
		outline-offset: 2px;
	}

	.details {
		display: grid;
		gap: 1.2rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.details li {
		display: flex;
		gap: 0.9rem;
		align-items: flex-start;
	}

	.ico {
		display: grid;
		flex: none;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 50%;
		background: var(--navy);
		color: #fbf5e4;
	}

	.details strong {
		display: block;
		margin-bottom: 0.2rem;
		color: var(--heading);
	}

	.details p {
		margin: 0;
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.55;
	}

	/* -- the phones ------------------------------------------------------------- */

	.phones {
		position: relative;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: start;
		gap: 1.5rem;
	}

	.phone {
		margin: 0;
	}

	.phone.one {
		transform: rotate(-2deg);
	}

	.phone.two {
		margin-top: 3.5rem;
		transform: rotate(2.5deg);
	}

	.screen {
		position: relative;
		padding: 2.4rem 0.95rem 1.1rem;
		border: 0.6rem solid #10151d;
		border-radius: 2.2rem;
		background: var(--bg, #fbf5e4);
		box-shadow:
			0 0 0 2px #2c3442,
			0 40px 70px -36px rgb(31 58 95 / 0.75);
	}

	.screen::before {
		content: '';
		position: absolute;
		top: 0.5rem;
		left: 50%;
		width: 4.5rem;
		height: 1.15rem;
		border-radius: 999px;
		background: #10151d;
		transform: translateX(-50%);
	}

	figcaption {
		margin-top: 0.9rem;
		color: var(--ink-muted);
		font-size: var(--step--1);
		text-align: center;
	}

	/* The quiz card, in the quiz screen's own type. */
	.q-head {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: 0.75rem;
		font-weight: 800;
	}

	.q-head {
		align-items: center;
	}

	.q-title {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		color: var(--accent-ink);
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.q-count {
		color: var(--ink-muted);
	}

	.q-bar {
		height: 4px;
		margin: 0.5rem 0 1rem;
		border-radius: 999px;
		background: var(--line);
		overflow: hidden;
	}

	.q-bar i {
		display: block;
		height: 100%;
		background: var(--accent);
		transition: width 0.4s ease;
	}

	.sentence,
	.say-line {
		margin: 0 0 0.3rem;
		color: var(--ink);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 600;
		line-height: 1.6;
	}

	.gap {
		display: inline-block;
		min-width: 3.5rem;
		margin: 0 0.2rem;
		border-bottom: 2px solid var(--accent);
		text-align: center;
	}

	.gap.filled {
		color: var(--right);
	}

	.hint {
		margin: 0 0 0.9rem;
		color: var(--ink-muted);
		font-size: 0.8rem;
	}

	.why {
		display: grid;
		gap: 0.2rem;
		margin-top: 0.8rem;
		padding: 0.6rem 0.75rem;
		border-inline-start: 3px solid var(--wrong);
		border-radius: 6px;
		background: var(--wrong-bg);
		font-size: 0.82rem;
		line-height: 1.45;
	}

	.why.ok {
		border-color: var(--right);
		background: var(--right-bg);
	}

	.why strong {
		color: var(--heading);
	}

	/* The way back to paper, after every answer. */
	.on-page {
		display: flex;
		gap: 0.5rem;
		align-items: center;
		margin-top: 0.6rem;
		padding: 0.5rem 0.65rem;
		border: 1.5px dashed var(--accent);
		border-radius: 6px;
		color: var(--ink);
		font-size: 0.8rem;
		line-height: 1.35;
		text-decoration: none;
	}

	.on-page:hover {
		background: var(--accent-soft, #f6e3d6);
	}

	.on-page :global(svg) {
		flex: none;
		color: var(--accent-ink);
	}

	.next {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: 0.8rem;
		padding: 0.55rem 1rem;
		border: 0;
		border-radius: 6px;
		background: var(--navy);
		color: #fff;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	/* Hear it, say it: a deck card's photo over the sentence. */
	.card-photo {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 3;
		margin-bottom: 1rem;
		border-radius: 0.9rem;
		object-fit: cover;
	}

	.say-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		margin-top: 0.6rem;
	}

	@media (max-width: 64rem) {
		.wrap {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 40rem) {
		.app {
			padding: 3.5rem 0 3rem;
		}
		/* A phone: the four points as short titles in two columns (the sentence
		   under each is left out), so the section is not a long list. */
		.details {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.7rem 0.8rem;
		}
		.details li {
			gap: 0.5rem;
			align-items: center;
		}
		.details p {
			display: none;
		}
		.details strong {
			margin: 0;
			font-size: var(--step--1);
			line-height: 1.25;
		}
		.ico {
			width: 1.9rem;
			height: 1.9rem;
		}
		/* The two phones still side by side, both drawn smaller (zoom) so the
		   pair fits the screen's width: one phone tall, not two, nothing to swipe. */
		.phones {
			--zoom: 0.6;
			gap: 0.75rem;
		}
		.phone {
			width: 100%;
			zoom: var(--zoom);
		}
		.phone.two {
			margin-top: 2rem;
		}
	}
</style>
