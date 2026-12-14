<script lang="ts">
	import { creditShort } from '$lib/domain/credits';
	// The front page's hero: a carousel the visitor moves (swipe, arrows, dots,
	// keyboard; never by itself). Slide one is the message on the Bergmannstraße
	// photo, the page's only h1; the others each show one thing the course gives
	// you (levels, corrections, the books, the voice, open access) on a bright
	// moment of life in Germany.
	// Photos: the books' Commons photos, warm-graded into static/img/hero/
	// (credits on each slide; sources in assets/content/book2/de_cert_a1/_photos.json).
	import { onMount } from 'svelte';
	import SpeakButton from '$lib/components/SpeakButton.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { t } from '$lib/i18n/t';
	import { BOOKS, bookCover } from '$lib/content/books';
	import { lang } from '$lib/i18n/lang.svelte';
	import { account } from '$lib/state/account.svelte';
	import { openSignIn } from '$lib/state/signin.svelte';
	import LangSwitch from '$lib/components/LangSwitch.svelte';
	import { explainsAllLevels } from '$lib/i18n/content.svelte';
	import { booksOf } from '$lib/content/books';
	import { DEFAULT_COURSE, ENGLISH_BOOKS_PATH, ENGLISH_COURSE } from '$lib/i18n/paths';
	import { enHref, tes } from '$lib/i18n/tes';

	type Card = 'levels' | 'fix' | 'books' | 'voice' | 'open';

	interface Slide {
		img: string;
		alt: string;
		/** Where the subject sits, for the crop. */
		focus: string;
		place: string;
		/** Small line above the title. */
		kicker: string;
		title: string;
		text: string;
		/** What the slide shows of the course. */
		card?: Card;
		/** The slide's own way in; the start link when left out. */
		cta?: { label: string; href: string };
		pins?: { a: string; w: string; en: string; x: number; y: number }[];
		credit: string;
		/** The Commons photo the slide shows (its full credit is on /credits). */
		photo: string;
	}

	// Slide one says why; the others say what the course gives you, each on a
	// moment of life in Germany.
	// In a second language A1–A2 are explained in it, B1–C2 in German; the slides say so.
	const GERMAN_SLIDES: Slide[] = $derived([
		{
			img: 'bergmannstrasse',
			alt: t('Friends at an outdoor café on a summer evening in Berlin-Kreuzberg'),
			focus: '60% 60%',
			place: 'Bergmannstraße, Berlin',
			kicker: lang.limited ? t('German from A1 to C2 · up to A2 in your language') : 'German for English speakers · A1 to C2',
			title: t('Learn German. Live better in Germany.'),
			text: t('The German you need for the café, the flat, the doctor and the neighbours.'),
			pins: [
				{ a: 'der', w: 'Baum', en: t('tree'), x: 58, y: 18 },
				{ a: 'das', w: 'Café', en: t('café'), x: 80, y: 44 },
				{ a: 'die', w: 'Freunde', en: t('friends'), x: 66, y: 70 }
			],
			photo: 'b2_hallo_opener',
			credit: creditShort('b2_hallo_opener') ?? ''
		},
		{
			img: 'ostsee',
			alt: t('Blue beach chairs on the Baltic beach at Rostock'),
			focus: '50% 60%',
			place: 'Warnemünde, Ostsee',
			kicker: lang.limited ? t(explainsAllLevels() ? 'Twelve levels, all open, every one explained in your language' : 'Twelve levels, all open: four in your language') : 'Twelve levels, all open',
			title: t('Start at your level.'),
			text: lang.limited
				? t('From your first Hallo to C2: up to A2 explained in your language, then German explained in German. A short check tells you where to begin, and you can move up or back whenever you like.')
				: 'From your first Hallo to C2. A short check tells you where to begin, and you can move up or back whenever you like.',
			card: 'levels',
			cta: { label: t('Find my level'), href: '/level-check/test' },
			photo: 'b2a21_ostsee_opener',
			credit: creditShort('b2a21_ostsee_opener') ?? ''
		},
		{
			img: 'markt',
			alt: t('Fruit and vegetables piled high at the Viktualienmarkt in Munich'),
			focus: '50% 55%',
			place: 'Viktualienmarkt, München',
			kicker: t('Learn the rule, then use it'),
			title: t('Every mistake explained.'),
			text: t('Short lessons, then practice. A wrong answer is never just red: you see the right one and why.'),
			card: 'fix',
			cta: { label: t('Try an exercise'), href: '/course/de_cert_a1/quiz/quest_a1_1_artikel' },
			photo: 'b2_markt_opener',
			credit: creditShort('b2_markt_opener') ?? ''
		},
		{
			img: 'hochzeit',
			alt: t('The old registry office in Bad Honnef, a half-timbered house'),
			focus: '50% 60%',
			place: 'Altes Standesamt, Bad Honnef',
			kicker: t('On paper too'),
			title: t('A book for every level.'),
			text: lang.limited
				? t('Twelve books, the first four in your language. Each chapter is a real place in Germany. Do a page with a pencil, scan its code, and the app checks it.')
				: 'Twelve books, each chapter a real place in Germany. Do a page with a pencil, scan its code, and the app checks it.',
			card: 'books',
			cta: { label: t('See the books'), href: '/books' },
			photo: 'b2b12_hochzeit_opener',
			credit: creditShort('b2b12_hochzeit_opener') ?? ''
		},
		{
			img: 'oktoberfest',
			alt: t('Women and men in traditional dress at the Oktoberfest parade in Munich'),
			focus: '65% 55%',
			place: 'Oktoberfest, München',
			kicker: t('Listening and speaking'),
			title: t('Hear it. Say it.'),
			text: t('Every sentence read aloud, as often as you need, and speaking practice in every chapter.'),
			card: 'voice',
			photo: 'b2a22_tracht_opener',
			credit: creditShort('b2a22_tracht_opener') ?? ''
		},
		{
			img: 'chiemsee',
			alt: t('A jetty on the Chiemsee with the Alps behind'),
			focus: '50% 50%',
			place: 'Chiemsee, Bayern',
			kicker: t('Your pace, your order'),
			title: t('Open to everyone.'),
			text: t('Five minutes a day or a whole Sunday. Skip what you know, repeat what you don’t.'),
			card: 'open',
			photo: 'b2a22_camping_opener',
			credit: creditShort('b2a22_camping_opener') ?? ''
		}
	]);

	const ALL_LEVELS = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1.1', 'B1.2', 'B2.1', 'B2.2', 'C1.1', 'C1.2', 'C2.1', 'C2.2'];
	const COVERS = $derived(lang.limited ? ['a1-1', 'a1-2', 'a2-2'] : ['a1-1', 'b1-1', 'c2-2']);

	// The English course's slides (for Spanish and Portuguese speakers, written in Spanish, shown through tes()): the
	// same six, on the United States. Lines shared with the German course go
	// through t(); these are the course's own.
	const EN_HOME = $derived(enHref(`/course/${ENGLISH_COURSE}`));
	const ENGLISH_SLIDES: Slide[] = $derived(englishSlides(EN_HOME));
	/** The slides' Spanish, shown through tes() (Portuguese for a Portuguese reader). */
	function englishSlides(home: string): Slide[] {
		return [
		{
			img: 'en_hero',
			alt: tes('Una carretera recta en el desierto de Utah, con las rocas de Monument Valley al fondo'),
			focus: '50% 50%',
			place: tes('Monument Valley, Estados Unidos'),
			kicker: tes('Inglés para hispanohablantes · A1 a B1'),
			title: tes('Aprende inglés en voz alta y a tu ritmo.'),
			text: tes('El inglés que necesitas para el café, el viaje, el trabajo y la gente que conoces. Explicado en español.'),
			pins: [
				{ a: 'the', w: 'rock', en: tes('la roca'), x: 80, y: 26 },
				{ a: 'the', w: 'desert', en: tes('el desierto'), x: 82, y: 56 },
				{ a: 'the', w: 'road', en: tes('la carretera'), x: 58, y: 72 }
			],
			photo: 'en_hero',
			credit: creditShort('en_hero') ?? ''
		},
		{
			img: 'en_houses',
			alt: tes('Una fila de casas victorianas de colores en San Francisco, con los rascacielos detrás'),
			focus: '50% 60%',
			place: 'Alamo Square, San Francisco',
			kicker: tes('Seis niveles, todos abiertos'),
			title: tes('Empieza en tu nivel.'),
			text: tes('Desde tu primer Hello hasta el B1. Elige el nivel que va contigo y sube o vuelve atrás cuando quieras.'),
			card: 'levels',
			photo: 'b2en22_jeans_opener',
			credit: creditShort('b2en22_jeans_opener') ?? ''
		},
		{
			img: 'en_canyon',
			alt: tes('El Gran Cañón visto desde el borde sur, entre pinos'),
			focus: '50% 50%',
			place: 'Grand Canyon, Arizona',
			kicker: tes('Aprende la regla y úsala'),
			title: tes('Cada error, explicado.'),
			text: tes('Lecciones cortas y luego práctica. Una respuesta mal nunca es solo rojo: ves la correcta y el porqué.'),
			card: 'fix',
			cta: { label: tes('Prueba un ejercicio'), href: `${home}/quiz/en_a1_1_numbers` },
			photo: 'b2en11_canyon_opener',
			credit: creditShort('b2en11_canyon_opener') ?? ''
		},
		{
			img: 'en_library',
			alt: tes('La gran sala de lectura de la Biblioteca Pública de Boston, con lámparas verdes en las mesas'),
			focus: '50% 55%',
			place: 'Boston Public Library',
			kicker: tes('También en papel'),
			title: tes('Un libro para cada nivel.'),
			text: tes('Cuatro libros, cada capítulo en un lugar real de Estados Unidos. Haz una página con lápiz, escanea su código y la app la revisa.'),
			card: 'books',
			cta: { label: tes('Ver los libros'), href: enHref(ENGLISH_BOOKS_PATH) },
			photo: 'b2en11_letters_opener',
			credit: creditShort('b2en11_letters_opener') ?? ''
		},
		{
			img: 'en_station',
			alt: tes('El vestíbulo principal de la estación Grand Central de Nueva York'),
			focus: '50% 45%',
			place: 'Grand Central Terminal, New York',
			kicker: tes('Escuchar y hablar'),
			title: tes('Escúchalo. Dilo.'),
			text: tes('Cada frase leída en voz alta, las veces que necesites, y práctica de conversación en cada capítulo.'),
			card: 'voice',
			photo: 'b2en12_time_opener',
			credit: creditShort('b2en12_time_opener') ?? ''
		},
		{
			img: 'en_lake',
			alt: tes('Un muelle de madera con una canoa en un lago de Minnesota'),
			focus: '50% 55%',
			place: 'Maplewood State Park, Minnesota',
			kicker: tes('A tu ritmo y en tu orden'),
			title: tes('Abierto a todos.'),
			text: tes('Cinco minutos al día o un domingo entero. Sáltate lo que ya sabes y repite lo que no.'),
			card: 'open',
			photo: 'b2en21_weather_opener',
			credit: creditShort('b2en21_weather_opener') ?? ''
		}
	];
	}

	// `course`: whose front page this is. Everything below (the layout, the
	// buttons, the cards) is the same for every course; only the slides differ.
	let {
		startHref = '/start',
		returning = false,
		course = DEFAULT_COURSE
	}: { startHref?: string; returning?: boolean; course?: string } = $props();

	const english = $derived(course === ENGLISH_COURSE);
	const SLIDES: Slide[] = $derived(english ? ENGLISH_SLIDES : GERMAN_SLIDES);
	const booksHref = $derived(english ? enHref(ENGLISH_BOOKS_PATH) : '/books');
	/** The levels card and the level it marks as yours. */
	const LEVELS = $derived(english ? ALL_LEVELS.slice(0, 6) : ALL_LEVELS);
	const YOU = $derived(english ? 'A1.2' : lang.limited ? 'A2.1' : 'B1.1');
	/** The books card's covers. */
	const COVER_SRC = $derived(
		english
			? booksOf(ENGLISH_COURSE).slice(0, 3).map((b) => bookCover(b, 'es'))
			: COVERS.map((c) => (lang.limited ? bookCover(BOOKS.find((b) => b.cover === c)!, lang.current) : `/img/book-${c}-front.webp`))
	);
	/** The language learnt, for the lang attribute of its example lines. */
	const learnt = $derived(english ? 'en' : 'de');
	const startLabel = $derived(
		returning ? (english ? tes('Seguir aprendiendo') : t('Keep learning')) : english ? tes('Empezar a aprender inglés') : t('Start learning German')
	);

	let track = $state<HTMLElement>();
	let index = $state(0);

	function go(i: number) {
		if (!track) return;
		const to = Math.max(0, Math.min(SLIDES.length - 1, i));
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		track.scrollTo({ left: to * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
	}

	onMount(() => {
		if (!track) return;
		const onScroll = () => (index = Math.round(track!.scrollLeft / track!.clientWidth));
		track.addEventListener('scroll', onScroll, { passive: true });
		return () => track?.removeEventListener('scroll', onScroll);
	});

	// On a phone the words sit under the photo, and the slides differ in how
	// much they say: the hero is as tall as the slide on screen, not as the
	// tallest one, so a short slide leaves no empty dark space under it. (Until
	// this runs, the first slide alone sets the height: see the phone styles.)
	$effect(() => {
		const i = index;
		const el = track;
		if (!el) return;
		const phone = matchMedia('(max-width: 52rem)');
		const fit = () => {
			// The words are the slide's last thing in the flow: where they end, the slide ends.
			const copy = el.children[i]?.querySelector<HTMLElement>('.copy');
			el.style.height = phone.matches && copy ? `${copy.offsetTop + copy.offsetHeight}px` : '';
		};
		fit();
		addEventListener('resize', fit);
		return () => removeEventListener('resize', fit);
	});

	// Swipe with a mouse too. Touch already swipes through scroll-snap, so only
	// mouse drags are handled here: the track follows the pointer, then snaps to
	// the next or previous slide once the drag passes 50px.
	let drag: { x: number; left: number; moved: boolean } | null = null;
	let justDragged = false;

	function onDown(e: PointerEvent) {
		if (e.pointerType !== 'mouse' || e.button !== 0 || !track) return;
		drag = { x: e.clientX, left: track.scrollLeft, moved: false };
	}

	function onMove(e: PointerEvent) {
		if (!drag || !track) return;
		const dx = e.clientX - drag.x;
		if (!drag.moved && Math.abs(dx) < 6) return;
		if (!drag.moved) {
			drag.moved = true;
			track.style.scrollSnapType = 'none';
			track.setPointerCapture(e.pointerId);
		}
		track.scrollLeft = drag.left - dx;
	}

	function onUp(e: PointerEvent) {
		if (!drag || !track) return;
		const dx = e.clientX - drag.x;
		const moved = drag.moved;
		const from = Math.round(drag.left / track.clientWidth);
		drag = null;
		if (!moved) return;
		justDragged = true;
		setTimeout(() => (justDragged = false));
		track.style.scrollSnapType = '';
		go(dx < -50 ? from + 1 : dx > 50 ? from - 1 : from);
	}

	/** A drag that ends on a link must not also follow it. */
	function onClickCapture(e: MouseEvent) {
		if (justDragged) {
			e.preventDefault();
			e.stopPropagation();
		}
	}

	function onKey(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') go(index + 1);
		else if (e.key === 'ArrowLeft') go(index - 1);
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<!-- The photos keep their left-to-right layout in Arabic too: the word pins
     are placed on each photo for words on the left. Only the text turns. -->
<section class="carousel" dir="ltr" aria-roledescription="carousel" aria-label={english ? 'La vida en Estados Unidos' : t('Life in Germany')} onkeydown={onKey}>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="track"
		bind:this={track}
		aria-live="polite"
		onpointerdown={onDown}
		onpointermove={onMove}
		onpointerup={onUp}
		onpointercancel={onUp}
		onclickcapture={onClickCapture}
		ondragstart={(e) => e.preventDefault()}
	>
		{#each SLIDES as s, i (s.img)}
			<div class="slide" class:main={i === 0} role="group" aria-roledescription="slide" aria-label={t('{i} of {n}', { i: i + 1, n: SLIDES.length })}>
				<img
					class="bg"
					src="/img/hero/{s.img}-2400.webp"
					srcset="/img/hero/{s.img}-1200.webp 1200w, /img/hero/{s.img}-2400.webp 2400w"
					sizes="100vw"
					alt={s.alt}
					style:object-position={s.focus}
					loading={i === 0 ? 'eager' : 'lazy'}
					fetchpriority={i === 0 ? 'high' : 'auto'}
				/>
				<div class="shade"></div>
				{#each s.pins ?? [] as p (p.w)}
					<span class="pin" style:left="{p.x}%" style:top="{p.y}%" lang={learnt}><span><b class={p.a}>{p.a}</b> {p.w}</span><small lang={lang.current}>{p.en}</small></span>
				{/each}
					<div class="copy" dir={lang.dir}>
						<p class="eyebrow">{s.kicker}</p>
						{#if i === 0}<h1>{s.title}</h1>{:else}<h2>{s.title}</h2>{/if}
						<!-- The action comes first, right under the headline, not after the reading. -->
						<div class="actions">
							{#if i === 0}
								<!-- Slide one names the course's two parts, side by side: the app and the books. -->
								<!-- On a phone the pair sits on the photo (see the phone styles). -->
								<span class="pair">
									<a class="btn" href={startHref} tabindex={index === 0 ? 0 : -1}>{t('Open course app')} <Icon name="arrowRight" size="1em" /></a>
									<a class="btn paper" href={booksHref} tabindex={index === 0 ? 0 : -1}><Icon name="book" size="1em" /> {t('The books')} <small>{t('free PDFs')}</small></a>
								</span>
							{:else}
								<a class="btn" href={s.cta?.href ?? startHref} tabindex={i === index ? 0 : -1}>{s.cta?.label ?? startLabel} <Icon name="arrowRight" size="1em" /></a>
							{/if}
							<!-- Slide one only: the way back in for someone already learning elsewhere. -->
							{#if i === 0 && account.available && !account.signedIn && !lang.limited}
								<p class="have-account">
									{t('Already learning on another device?')}
									<button type="button" onclick={openSignIn} tabindex={i === index ? 0 : -1}>{t('Sign in')}</button>
								</p>
							{/if}
						</div>
						<p class="lede">{s.text}</p>
						{#if s.card === 'levels'}
							<ul class="card levels" class:few={english} aria-label={english ? 'Los cuatro niveles' : t('The twelve levels')}>
								{#each LEVELS as l (l)}<li class:you={l === YOU}>{l}{#if l === YOU}<small>{t('your level')}</small>{/if}</li>{/each}
							</ul>
						{:else if s.card === 'fix'}
							<div class="card fix">
								{#if english}
									<p lang="en">She <s>work</s> in a hotel.</p>
									<p class="ok" lang="en"><Icon name="check" size="0.95em" stroke={2.5} /> She <b>works</b> in a hotel.</p>
									<p class="why"><b>{t('Why:')}</b> {tes('con')} <i lang="en">he, she, it</i> {tes('el verbo lleva -s.')}</p>
								{:else}
									<p lang="de">Ich gehe in <s>der</s> Supermarkt.</p>
									<p class="ok" lang="de"><Icon name="check" size="0.95em" stroke={2.5} /> Ich gehe in <b>den</b> Supermarkt.</p>
									<p class="why"><b>{t('Why:')}</b> <i lang="de">in</i> + {t('where you go → accusative.')}</p>
								{/if}
							</div>
						{:else if s.card === 'books'}
							<div class="card books">
								<span class="covers">{#each COVER_SRC as src (src)}<img {src} alt="" loading="lazy" />{/each}</span>
								<span class="steps"><b>{t('Scan a page')}</b> → {t('checked · read aloud · flashcards')}</span>
							</div>
						{:else if s.card === 'voice'}
							<div class="card voice">
								{#if english}
									<p lang="en">“Excuse me, is this seat taken?” <SpeakButton text="Excuse me, is this seat taken?" locale="en-US" label={t('Listen')} /></p>
									<small>{tes('Disculpa, ¿está ocupado este asiento?')}</small>
								{:else}
									<p lang="de">„Entschuldigung, ist hier noch frei?“ <SpeakButton text="Entschuldigung, ist hier noch frei?" locale="de-DE" label={t('Listen')} /></p>
									<small>{t('Excuse me, is this seat free?')}</small>
								{/if}
							</div>
						{:else if s.card === 'open'}
							<ul class="card open">
								<li><Icon name="check" size="1em" stroke={2.5} /> {t('Every level open from day one')}</li>
								<li><Icon name="check" size="1em" stroke={2.5} /> {t('No account needed')}</li>
								<li><Icon name="check" size="1em" stroke={2.5} /> {t('Your first lesson takes five minutes')}</li>
							</ul>
						{/if}
					</div>
				<p class="credit">{s.place} · <a href="/credits#{s.photo}">{s.credit}</a></p>
			</div>
		{/each}
	</div>

	<button type="button" class="arrow prev" onclick={() => go(index - 1)} disabled={index === 0} aria-label={t('Previous')}>
		<Icon name="arrowLeft" size="1.2em" />
	</button>
	<button type="button" class="arrow next" onclick={() => go(index + 1)} disabled={index === SLIDES.length - 1} aria-label={t('Next')}>
		<Icon name="arrowRight" size="1.2em" />
	</button>

	<!-- The base language, on the photo's corner where a first visit sees it. -->
	{#if !english}<div class="lang"><LangSwitch /></div>{/if}

	<div class="dots">
		{#each SLIDES as s, i (s.img)}
			<button type="button" class:on={i === index} onclick={() => go(i)} aria-label={t('Slide {i}: {title}', { i: i + 1, title: s.title })} aria-current={i === index}></button>
		{/each}
		{#if index === 0}<span class="hint">{t('Swipe for more')} <Icon name="arrowRight" size="0.9em" /></span>{/if}
	</div>
</section>

<style>
	.carousel {
		position: relative;
		font-family: 'Inter Variable', Inter, system-ui, sans-serif;
	}

	.track {
		display: flex;
		height: min(42rem, 88vh);
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
		cursor: grab;
	}

	.track:active {
		cursor: grabbing;
	}

	.track::-webkit-scrollbar {
		display: none;
	}

	.track:focus-visible {
		outline: 3px solid #e8a33d;
		outline-offset: -3px;
	}

	.slide {
		position: relative;
		flex: 0 0 100%;
		display: flex;
		align-items: flex-end;
		scroll-snap-align: start;
		/* One swipe = one slide, however fast the flick. */
		scroll-snap-stop: always;
		overflow: hidden;
	}

	.bg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.shade {
		position: absolute;
		inset: 0;
		background: linear-gradient(90deg, rgba(20, 22, 26, 0.7) 0%, rgba(20, 22, 26, 0.38) 38%, rgba(20, 22, 26, 0) 62%);
	}


	.copy {
		position: relative;
		width: 100%;
		max-width: 76rem;
		margin: 0 auto;
		padding: 2rem 5.5rem 5rem;
		color: #fff;
	}

	/* Arabic: the words keep to the photo's left, as in English (the pins are
	   placed around them), in a column of their own that reads right to left.
	   On a phone the words sit under the photo, so this is wide screens only. */
	@media (min-width: 52.01rem) {
		.copy:dir(rtl) {
			padding-inline-start: max(5.5rem, calc(100% - 5.5rem - 34rem));
		}
	}

	.copy h1,
	.copy h2,
	.copy .lede,
	.copy .eyebrow {
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45), 0 2px 18px rgba(0, 0, 0, 0.45);
	}

	.eyebrow {
		color: #fff;
		margin: 0 0 0.8rem;
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	h1,
	h2 {
		max-width: 14ch;
		margin: 0 0 1rem;
		font-size: clamp(2.3rem, 1.4rem + 3.2vw, 4rem);
		line-height: 1.03;
		letter-spacing: -0.02em;
		color: #fff;
	}

	.lede {
		max-width: 32rem;
		margin: 0 0 1.5rem;
		font-size: 1.15rem;
		line-height: 1.55;
	}

	/* What the slide shows of the course: a white card under the words. */
	.card {
		max-width: 30rem;
		margin: 0 0 1.5rem;
		padding: 0.8rem 1rem;
		border-radius: var(--radius);
		background: rgba(255, 255, 255, 0.96);
		color: #14161a;
		box-shadow: 0 16px 36px -18px rgba(0, 0, 0, 0.6);
		text-shadow: none;
	}

	ul.card {
		list-style: none;
	}

	.levels {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 0.35rem;
	}

	/* A course with four levels: one row of four. */
	.levels.few {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}

	.levels li {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 0.3rem 0;
		border: 1px solid #ddd6cc;
		border-radius: 6px;
		font-size: 0.85rem;
		font-weight: 700;
	}

	.levels li.you {
		border-color: #a24c26;
		background: #a24c26;
		color: #fff;
	}

	.levels small {
		font-size: 0.6rem;
		font-weight: 600;
	}

	.fix p {
		margin: 0 0 0.3rem;
	}

	.fix s {
		color: #b4452f;
	}

	.fix .ok {
		display: flex;
		gap: 0.35rem;
		align-items: center;
		color: #3f7d4a;
		font-weight: 700;
	}

	.fix .why {
		margin: 0.5rem 0 0;
		padding-top: 0.5rem;
		border-top: 1px solid #eee;
		font-size: 0.9rem;
		color: #6e6458;
	}

	.books {
		display: flex;
		gap: 0.9rem;
		align-items: center;
	}

	.covers {
		display: flex;
		flex: none;
	}

	.covers img {
		width: 2.6rem;
		height: auto;
		margin-inline-end: -0.7rem;
		border-radius: 2px;
		box-shadow: 0 4px 10px -4px rgba(0, 0, 0, 0.5);
	}

	.steps {
		margin-inline-start: 0.6rem;
		font-size: 0.92rem;
	}

	.voice p {
		margin: 0;
		font-size: 1.1rem;
		font-weight: 700;
	}

	.voice small {
		color: #6e6458;
	}

	.open {
		display: grid;
		gap: 0.4rem;
		font-weight: 600;
	}

	.open li {
		display: flex;
		gap: 0.45rem;
		align-items: center;
	}

	.open :global(.icon) {
		color: #3f7d4a;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 3.3rem;
		padding: 0 1.8rem;
		border-radius: 6px;
		background: #a24c26;
		color: #fff;
		font-weight: 700;
		font-size: 1.05rem;
		text-decoration: none;
		box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.6);
		margin: 0 0 1.1rem;
	}

	/* The start button with, on slide one, the sign-in for returning learners beside it. */
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 0.75rem;
		margin: 0 0 1.1rem;
	}

	.actions .btn {
		margin: 0;
	}

	/* The books' button: paper white beside the app's terracotta, the same size. */
	.btn.paper {
		background: #fbf5e4;
		color: #1f3a5f;
	}

	.btn.paper small {
		font-size: 0.8rem;
		font-weight: 600;
		opacity: 0.75;
	}

	/* The two buttons as one group: in the row on a wide screen, on the photo on a phone. */
	.pair {
		display: contents;
	}

	.have-account {
		flex-basis: 100%;
		margin: 0.2rem 0;
		font-size: 0.95rem;
		color: #fff;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
	}

	.have-account button {
		padding: 0;
		border: 0;
		background: none;
		color: #fff;
		font: inherit;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 3px;
		cursor: pointer;
	}

	.have-account button:hover {
		text-decoration-thickness: 2px;
	}

	.pin {
		position: absolute;
		z-index: 1;
		display: flex;
		flex-direction: column;
		padding: 0.35rem 0.65rem;
		border-radius: 6px;
		background: #fff;
		box-shadow: 0 8px 18px -8px rgba(0, 0, 0, 0.45);
		font-weight: 700;
		font-size: 0.9rem;
		color: #14161a;
		white-space: nowrap;
	}

	.pin small {
		font-weight: 400;
		font-size: 0.7rem;
		color: #6e6458;
	}

	.der {
		color: #1f5fa8;
	}

	.die {
		color: #b4452f;
	}

	.das {
		color: #3f7d4a;
	}

	.credit {
		position: absolute;
		inset-inline-end: 0.75rem;
		bottom: 0.5rem;
		margin: 0;
		font-size: 0.68rem;
		color: rgba(255, 255, 255, 0.8);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
	}

	.arrow {
		position: absolute;
		top: 50%;
		z-index: 2;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 3rem;
		height: 3rem;
		border: 0;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.9);
		color: #14161a;
		box-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.5);
		cursor: pointer;
		transform: translateY(-50%);
	}

	.arrow:disabled {
		opacity: 0;
		pointer-events: none;
	}

	.prev {
		inset-inline-start: 1rem;
	}

	.next {
		inset-inline-end: 1rem;
	}

	.lang {
		position: absolute;
		top: 1rem;
		inset-inline-end: 1rem;
		z-index: 3;
	}

	.dots {
		position: absolute;
		left: 50%;
		bottom: 2rem;
		z-index: 2;
		display: flex;
		align-items: center;
		transform: translateX(-50%);
	}

	/* The button is a 24px tap target (WCAG 2.5.8); the small pill is drawn
	   inside it, so the dots look as before. */
	.dots button {
		display: grid;
		place-items: center;
		min-width: 1.5rem;
		height: 1.5rem;
		padding: 0 0.2rem;
		border: 0;
		background: none;
		cursor: pointer;
	}

	.dots button::before {
		content: '';
		width: 0.65rem;
		height: 0.65rem;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.55);
		transition: width 200ms ease;
	}

	.dots button.on::before {
		width: 1.8rem;
		background: #fff;
	}

	.dots button:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 0;
		border-radius: 999px;
	}

	.hint {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		margin-inline-start: 0.4rem;
		color: #fff;
		font-size: 0.8rem;
		font-weight: 600;
		/* Solid-enough backing: white text needs 4.5:1 whatever photo is behind. */
		background: rgba(0, 0, 0, 0.72);
		padding: 0.15rem 0.55rem;
		border-radius: 999px;
	}

	/* Phone: the photo on top, the words on dark under it; swipe to move. */
	@media (max-width: 52rem) {
		.track {
			height: auto;
			align-items: flex-start;
			transition: height 0.25s ease;
		}
		.slide {
			display: block;
			background: #1d2026;
		}
		/* Only the first slide gives the hero its height; the others fill it and
		   the script then fits the hero to whichever slide is on screen. */
		.slide:not(.main) {
			align-self: stretch;
			contain: size;
		}
		.bg {
			position: static;
			display: block;
			height: 19rem;
		}
		.shade,
		.pin {
			display: none;
		}
		.copy {
			/* Not a positioning box here, so slide one's buttons can sit on the photo. */
			position: static;
			padding: 1.5rem 1.25rem 2rem;
		}
		/* Slide one: the app and the books stacked on the photo's left, above
		   the dots (the left arrow is hidden on slide one), over a soft dark
		   foot so they stand off any picture. */
		.slide.main::before {
			content: '';
			position: absolute;
			top: 6rem;
			inset-inline: 0;
			height: 13rem;
			background: linear-gradient(to top, rgb(20 22 26 / 0.75), rgb(20 22 26 / 0));
			pointer-events: none;
		}
		.pair {
			position: absolute;
			top: 9.6rem;
			inset-inline-start: 0.75rem;
			display: flex;
			flex-direction: column;
			align-items: stretch;
			gap: 0.5rem;
			max-width: calc(100% - 4.5rem);
		}
		.pair .btn {
			min-width: 0;
			min-height: 3rem;
			padding: 0.3rem 1.1rem;
			font-size: 0.95rem;
			line-height: 1.15;
			box-shadow: 0 10px 24px -8px rgb(0 0 0 / 0.7);
		}
		.pair .btn small {
			display: none;
		}
		/* With the buttons up on the photo, only the sign-in line is left in the row. */
		.slide.main .actions {
			margin-bottom: 0.4rem;
		}
		/* On a phone the carousel must say it is one: dots, the hint and small
		   arrows sit on the photo, where the thumb already is, not at the foot
		   of the slide under the page's floating buttons. */
		.arrow {
			top: 9.5rem;
			width: 2.4rem;
			height: 2.4rem;
			background: rgb(255 255 255 / 0.85);
		}
		.prev {
			inset-inline-start: 0.6rem;
		}
		.next {
			inset-inline-end: 0.6rem;
		}
		.dots {
			top: 16.6rem;
			bottom: auto;
			white-space: nowrap;
			/* Centred by margins, not left: 50%, so the row may use the full
			   width; a long hint ("Daha fazlası için kaydır") then wraps inside
			   the pill only when even that is too narrow (320px). */
			left: 0;
			right: 0;
			width: fit-content;
			margin-inline: auto;
			transform: none;
			max-width: calc(100% - 1.5rem);
			box-sizing: border-box;
			padding: 0.1rem 0.5rem;
			border-radius: 999px;
			background: rgb(0 0 0 / 0.35);
		}
		.hint {
			min-width: 0;
			white-space: normal;
			line-height: 1.15;
		}
		.credit {
			top: 0.5rem;
			bottom: auto;
			inset-inline-end: 0.6rem;
		}
		/* Under the credit line, which runs along the photo's top edge here. */
		.lang {
			top: 2rem;
			inset-inline-end: 0.6rem;
		}
	}
</style>
