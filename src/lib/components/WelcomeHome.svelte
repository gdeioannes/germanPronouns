<script lang="ts">
	// The front page for someone who has not picked a course yet: two doors
	// (German, English), what is inside the site, and the two courses side by
	// side. A DRAFT, shown at /dev/home only.
	//
	// The page speaks the visitor's language: `view` starts from the browser's
	// languages and the "I speak" chips change it. The German door is written
	// in that language; the English door is always Spanish, since that course
	// is explained in Spanish only. A Spanish speaker gets both doors as
	// equals; everyone else gets German wide and English as the narrow door.
	//
	// Draft limits: the words exist in English and Spanish (the other four
	// languages read English until translated), and the chips change only this
	// page, not the saved site language.
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { BOOKS, booksOf, bookCover } from '$lib/content/books';
	import { creditShort } from '$lib/domain/credits';
	import { DEFAULT_COURSE, ENGLISH_COURSE, ENGLISH_HOME, withLang } from '$lib/i18n/paths';
	import { LANG_OPTIONS } from '$lib/i18n/languages';
	import { LOCAL_LANGS, type UiLang } from '$lib/i18n/lang.svelte';
	import { myCourses } from '$lib/state/courses.svelte';

	let { german = 0, english = 0 }: { german?: number; english?: number } = $props();

	const WORDS = {
		en: {
			speak: 'I speak',
			title: 'Pick your course.',
			lede: 'Two courses, both open: five-minute cards, every sentence spoken, a printed book for every level. No account, nothing to pay.',
			deKicker: 'From your first Hallo to C2',
			deTitle: 'Learn German',
			deLine: 'For the café, the flat, the doctor and the neighbours. Explained in English.',
			deGo: 'Open the German course',
			enNote: 'For Spanish speakers',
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
			englishIn: 'The English course is explained in Spanish, so these are in Spanish.',
			try: 'Try it in German',
			offerKicker: 'The courses',
			offerTitle: 'Pick one. Change whenever you like.',
			deName: 'German',
			deFacts: ['{n} exercises', '12 levels, A1.1 to C2.2', '12 books, free PDFs', 'Explained in 6 languages'],
			deStart: 'Start German',
			check: 'Not a beginner? Find my level',
			free: 'Both courses are open to everyone: no account, no trial, no ads.'
		},
		es: {
			speak: 'Hablo',
			title: 'Elige tu curso.',
			lede: 'Dos cursos, los dos abiertos: tarjetas de cinco minutos, cada frase con voz y un libro impreso para cada nivel. Sin cuenta y sin pagar nada.',
			deKicker: 'Del primer Hallo al C2',
			deTitle: 'Aprende alemán',
			deLine: 'Para el café, el piso, el médico y los vecinos. Explicado en español.',
			deGo: 'Abrir el curso de alemán',
			enNote: 'Explicado en español',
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
			offerKicker: 'Los cursos',
			offerTitle: 'Elige uno. Cambia cuando quieras.',
			deName: 'Alemán',
			deFacts: ['{n} ejercicios', '12 niveles, del A1.1 al C2.2', '12 libros, PDF gratis', 'Explicado en 6 idiomas'],
			deStart: 'Empezar alemán',
			check: '¿No empiezas de cero? Busca tu nivel',
			free: 'Los dos cursos están abiertos a todos: sin cuenta, sin prueba y sin anuncios.'
		}
	};
	// The English course's own lines: Spanish, whoever is reading.
	const EN = {
		kicker: 'Inglés para hispanohablantes · A1 y A2',
		title: 'Aprende inglés',
		line: 'Desde los errores típicos de quien habla español. En voz alta y a tu ritmo.',
		go: 'Abrir el curso de inglés',
		name: 'Inglés',
		facts: ['{n} ejercicios', '4 niveles, del A1.1 al A2.2', '4 libros, PDF gratis', 'Explicado en español'],
		start: 'Empezar inglés',
		try: 'Pruébalo en inglés',
		tiles: {
			deck: ['Desliza las tarjetas', 'Una tarjeta cada vez: una lección corta y un ejercicio de cinco minutos.'],
			hunt: ['Busca en el dibujo', 'Encuentra las cosas de la sala y elige: ¿a, an o some?'],
			story: ['A town called Boring', 'Lee sobre un pueblo de Oregón que se llama «aburrido», y sus dos pueblos hermanos.'],
			books: ['Un libro para cada nivel', 'Haz una página con lápiz, escanea su código y la app la revisa. PDF gratis.'],
			voice: ['Sonidos que el español no tiene', 'Escucha cada frase, dila tú y mira qué palabras salieron bien.'],
			blocks: ['Numbers 0–20', 'Cuenta, y no confundas nunca más fourteen con forty.']
		}
	};

	/** The language the page is read in: the browser's first one the site speaks. */
	let view = $state<UiLang>('en');
	onMount(() => {
		for (const l of navigator.languages ?? [navigator.language]) {
			const code = l.toLowerCase().slice(0, 2);
			if (code === 'en' || (LOCAL_LANGS as string[]).includes(code)) {
				view = code as UiLang;
				break;
			}
		}
	});
	const w = $derived(view === 'es' ? WORDS.es : WORDS.en);
	const spanish = $derived(view === 'es');
	const dir = $derived(LANG_OPTIONS.find((o) => o.code === view)?.dir ?? 'ltr');

	const germanHome = $derived(withLang(view === 'en' ? null : view, '/'));
	const englishHome = `/es${ENGLISH_HOME}`;
	const germanCourse = $derived(withLang(view === 'en' ? null : view, `/course/${DEFAULT_COURSE}`));

	const fact = (s: string, n: number) => s.replace('{n}', String(n));

	/** A door saves the choice, then opens that course's own front page. */
	async function enter(e: MouseEvent, course: string, href: string) {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
		e.preventDefault();
		await myCourses.pick(course, 'welcome');
		await goto(href);
	}

	const deCredit = creditShort('b2_hallo_opener');
	const enCredit = creditShort('en_hero');

	type TileId = keyof typeof WORDS.en.tiles;
	interface Tile { id: TileId; img?: string; href: string; wide?: boolean; covers?: boolean; blocks?: string[] }

	/** Which course the tiles below the hero show: every tile says its language. */
	let sample = $state<'de' | 'en'>('de');
	const sampleCourse = $derived(sample === 'de' ? DEFAULT_COURSE : ENGLISH_COURSE);

	const englishCourse = `/es/course/${ENGLISH_COURSE}`;
	const TILES: Tile[] = $derived(
		sample === 'de'
			? [
					{ id: 'deck', img: '/img/deck/b2a12_bahn_opener.webp', href: germanCourse, wide: true },
					{ id: 'hunt', img: '/img/quest_a1_1_suchbild_wohnzimmer.webp', href: `${germanCourse}/quiz/quest_a1_1_suchbild_wohnzimmer` },
					{ id: 'story', img: '/img/story/ep0_maya_map.webp', href: '/stories' },
					{ id: 'books', href: '/books', covers: true, wide: true },
					{ id: 'voice', img: '/img/deck/b2a12_biergarten_opener.webp', href: `${germanCourse}/quiz/quest_a1_1_sprechen_vorstellung` },
					{ id: 'blocks', href: '/play/wortbloecke', blocks: ['Donau', 'dampf', 'schiff', 'fahrt'] }
				]
			: [
					{ id: 'deck', img: '/img/deck/en_a1_1_foto_diner.webp', href: englishCourse, wide: true },
					{ id: 'hunt', img: '/img/quest_a1_1_suchbild_wohnzimmer.webp', href: `${englishCourse}/quiz/en_a1_1_hunt_living_room` },
					{ id: 'story', img: '/img/en_a1_1_read_boring.webp', href: `${englishCourse}/quiz/en_a1_1_read_boring` },
					{ id: 'books', href: `/es${ENGLISH_HOME}/libros`, covers: true, wide: true },
					{ id: 'voice', img: '/img/deck/en_a1_1_foto_goldengate.webp', href: `${englishCourse}/quiz/en_a1_1_speak_sounds` },
					{ id: 'blocks', href: `${englishCourse}/quiz/en_a1_1_numbers`, blocks: ['fourteen', 'forty', 'fifteen', 'fifty'] }
				]
	);
	/** The tiles' words: the German course's in the reader's language, the English course's in Spanish. */
	const tileWords = $derived(sample === 'de' ? w.tiles : EN.tiles);
	const tryLabel = $derived(sample === 'de' ? w.try : EN.try);

	const COVERS = $derived(sample === 'de' ? [BOOKS[0], BOOKS[4], BOOKS[8], BOOKS[11]] : booksOf(ENGLISH_COURSE).slice(0, 4));
	const DE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
	const EN_LEVELS = ['A1', 'A2'];
</script>

<main {dir} lang={view === 'es' ? 'es' : 'en'}>
	<!-- The two doors: each half is a photo of where the language is spoken, and the way in. -->
	<section class="doors" class:even={spanish}>
		<a class="door de" href={germanHome} onclick={(e) => enter(e, DEFAULT_COURSE, germanHome)}>
			<img
				src="/img/hero/bergmannstrasse-2400.webp"
				srcset="/img/hero/bergmannstrasse-1200.webp 1200w, /img/hero/bergmannstrasse-2400.webp 2400w"
				sizes="(max-width: 48rem) 100vw, 60vw"
				alt=""
				fetchpriority="high"
			/>
			<span class="shade"></span>
			<span class="door-copy">
				<span class="door-kicker"><CourseFlag courseId={DEFAULT_COURSE} size="1.4rem" /> {w.deKicker}</span>
				<span class="door-title">{w.deTitle}</span>
				<span class="door-line">{w.deLine}</span>
				<span class="door-go">{w.deGo} <Icon name="arrowRight" size="1em" /></span>
			</span>
			<span class="credit">Bergmannstraße, Berlin{#if deCredit} · {deCredit}{/if}</span>
		</a>
		<a class="door en" lang="es" href={englishHome} onclick={(e) => enter(e, ENGLISH_COURSE, englishHome)}>
			<img
				src="/img/hero/en_hero-2400.webp"
				srcset="/img/hero/en_hero-1200.webp 1200w, /img/hero/en_hero-2400.webp 2400w"
				sizes="(max-width: 48rem) 100vw, 50vw"
				alt=""
			/>
			<span class="shade"></span>
			<span class="door-copy">
				<span class="door-kicker"><CourseFlag courseId={ENGLISH_COURSE} size="1.4rem" /> {EN.kicker}</span>
				<span class="door-title">{EN.title}</span>
				<span class="door-line">{EN.line}</span>
				<span class="door-go">{EN.go} <Icon name="arrowRight" size="1em" /></span>
			</span>
			<span class="credit">Monument Valley, Estados Unidos{#if enCredit} · {enCredit}{/if}</span>
		</a>
		<!-- The question sits on the seam between the two photos. -->
		<div class="seam">
			<h1>{w.title}</h1>
		</div>
	</section>

	<!-- Whoever is in the wrong language finds theirs here, each named in itself. -->
	<div class="speak" role="group" aria-label={w.speak}>
		<span class="speak-label">{w.speak}</span>
		{#each LANG_OPTIONS as o (o.code)}
			<button type="button" lang={o.code} dir={o.dir} aria-pressed={o.code === view} onclick={() => (view = o.code)}>{o.name}</button>
		{/each}
	</div>

	<div class="body">
		<p class="lede">{w.lede}</p>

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
			<ul class="tiles" lang={sample === 'en' ? 'es' : undefined}>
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

		<section class="offer" aria-labelledby="offer-title">
			<p class="kicker">{w.offerKicker}</p>
			<h2 id="offer-title">{w.offerTitle}</h2>
			<div class="courses">
				<article class="course">
					<header>
						<CourseFlag courseId={DEFAULT_COURSE} size="2.4rem" />
						<h3>{w.deName}</h3>
						<span class="range tnum">A1–C2</span>
					</header>
					<ol class="ladder" aria-hidden="true">
						{#each DE_LEVELS as l (l)}<li>{l}</li>{/each}
					</ol>
					<ul class="facts">
						{#each w.deFacts as f (f)}<li><Icon name="check" size="0.95em" stroke={3} /> {fact(f, german)}</li>{/each}
					</ul>
					<a class="primary" href={germanHome} onclick={(e) => enter(e, DEFAULT_COURSE, germanHome)}>{w.deStart} <Icon name="arrowRight" size="1em" /></a>
					<a class="second" href={withLang(view === 'en' ? null : view, '/level-check/test')}>{w.check}</a>
				</article>
				<article class="course" lang="es">
					<header>
						<CourseFlag courseId={ENGLISH_COURSE} size="2.4rem" />
						<h3>{EN.name}</h3>
						<span class="range tnum">A1–A2</span>
					</header>
					<ol class="ladder" aria-hidden="true">
						{#each DE_LEVELS as l (l)}<li class:off={!EN_LEVELS.includes(l)}>{l}</li>{/each}
					</ol>
					<ul class="facts">
						{#each EN.facts as f (f)}<li><Icon name="check" size="0.95em" stroke={3} /> {fact(f, english)}</li>{/each}
					</ul>
					<a class="primary" href={englishHome} onclick={(e) => enter(e, ENGLISH_COURSE, englishHome)}>{EN.start} <Icon name="arrowRight" size="1em" /></a>
					{#if !spanish}<span class="second plain" lang="en">{w.enNote}</span>{/if}
				</article>
			</div>
			<p class="free">{w.free}</p>
		</section>
	</div>
</main>

<style>
	/* -- the two doors ------------------------------------------------------ */

	.doors {
		position: relative;
		display: flex;
		min-height: min(40rem, 82vh);
		background: #10141c;
	}

	.door {
		position: relative;
		flex: 1.6 1 0;
		display: flex;
		align-items: flex-end;
		min-width: 0;
		overflow: hidden;
		color: #fff;
		text-decoration: none;
		transition: flex-grow 0.45s var(--ease-out);
	}

	/* German is the wide door for everyone but a Spanish speaker, who gets two equal ones. */
	.door.en {
		flex-grow: 1;
	}
	.even .door {
		flex-grow: 1;
	}

	@media (hover: hover) and (min-width: 48.01rem) {
		.doors:hover .door {
			flex-grow: 1;
		}
		.doors .door:hover {
			flex-grow: 2;
		}
	}

	.door img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.9s var(--ease-out);
	}

	.door.de img {
		object-position: 60% 60%;
	}

	.door:hover img,
	.door:focus-visible img {
		transform: scale(1.04);
	}

	.shade {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(16 20 28 / 0.88), rgb(16 20 28 / 0.4) 55%, rgb(16 20 28 / 0.25));
	}

	.door-copy {
		position: relative;
		display: grid;
		gap: 0.5rem;
		width: 100%;
		max-width: 34rem;
		padding: 2rem clamp(1.25rem, 4vw, 3rem) 3.25rem;
	}

	.door.en .door-copy {
		margin-inline-start: 0;
	}

	.door-kicker {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-size: var(--step--1);
		font-weight: 600;
	}

	.door-title {
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: clamp(2.1rem, 4.6vw, 3.6rem);
		font-weight: 700;
		line-height: 1.02;
	}

	.door-line {
		max-width: 26rem;
		font-size: var(--step-0);
		line-height: 1.45;
		opacity: 0.92;
	}

	.door-go {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		justify-self: start;
		margin-top: 0.6rem;
		padding: 0.85rem 1.4rem;
		border-radius: 6px;
		background: #b3542b;
		font-weight: 700;
		transition: background var(--medium) var(--ease-out);
	}

	.door:hover .door-go {
		background: var(--accent-ink);
	}

	.door:focus-visible {
		outline: 3px solid #fff;
		outline-offset: -6px;
	}

	.credit {
		position: absolute;
		inset-inline-end: 0.9rem;
		bottom: 0.5rem;
		font-size: 0.68rem;
		opacity: 0.8;
	}

	/* The question: a paper label pinned where the photos meet. */
	.seam {
		position: absolute;
		top: clamp(1.25rem, 6vh, 3.5rem);
		inset-inline: 0;
		display: flex;
		justify-content: center;
		padding: 0 1rem;
		pointer-events: none;
	}

	h1 {
		margin: 0;
		padding: 0.7rem 1.5rem 0.8rem;
		border-radius: 4px;
		background: #fbf5e4;
		color: var(--navy);
		font-size: clamp(1.5rem, 3.4vw, 2.6rem);
		line-height: 1.1;
		text-align: center;
		transform: rotate(-1.5deg);
		box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.7);
	}

	@media (max-width: 48rem) {
		.doors {
			flex-direction: column;
			min-height: 0;
		}
		.door {
			flex: none;
			min-height: 21rem;
		}
		.door.de {
			min-height: 25rem;
		}
		.door-copy {
			padding-bottom: 2.25rem;
		}
	}

	/* -- I speak ------------------------------------------------------------ */

	.speak {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		padding: 0.9rem 1rem;
		border-bottom: 1px solid var(--line);
		background: var(--surface);
	}

	.speak-label {
		margin-inline-end: 0.35rem;
		color: var(--ink-muted);
		font-size: var(--step--1);
		font-weight: 600;
	}

	.speak button {
		min-height: 2.25rem;
		padding: 0.2rem 0.8rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: none;
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		cursor: pointer;
	}

	.speak button[aria-pressed='true'] {
		border-color: var(--heading);
		background: var(--heading);
		color: #fff;
	}

	.speak button:focus-visible {
		outline: 2px solid var(--accent-ink);
		outline-offset: 2px;
	}

	/* -- body --------------------------------------------------------------- */

	.body {
		max-width: 72rem;
		margin: 0 auto;
		padding: 0 1.25rem 4rem;
	}

	.lede {
		max-width: 46rem;
		margin: 3rem auto 0;
		color: var(--heading);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.45;
		text-align: center;
	}

	section {
		margin-top: 4.5rem;
	}

	.doors {
		margin-top: 0;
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

	ul,
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* -- what is inside: six tiles, two of them wide ------------------------ */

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
	.blocks {
		display: grid;
		gap: 0.3rem;
		justify-items: center;
		font-weight: 800;
	}

	.blocks b {
		padding: 0.3rem 0.8rem;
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
		background: #5d7f6b;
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

	/* -- the courses, side by side ------------------------------------------ */

	.courses {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(19rem, 100%), 1fr));
		gap: 1.25rem;
	}

	.course {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		padding: 1.75rem 1.75rem 1.5rem;
		border: 1px solid var(--line);
		border-top: 5px solid var(--navy);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.course header {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.course h3 {
		flex: 1;
		margin: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-3);
		line-height: 1;
	}

	.range {
		color: var(--accent-ink);
		font-weight: 800;
	}

	/* The six CEFR letters as steps: lit as far as the course goes. */
	.ladder {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		align-items: end;
		gap: 0.3rem;
		height: 4.2rem;
	}

	.ladder li {
		display: grid;
		place-items: end center;
		padding-bottom: 0.25rem;
		border-radius: 4px 4px 0 0;
		background: var(--navy);
		color: #fff;
		font-size: 0.75rem;
		font-weight: 700;
	}

	.ladder li:nth-child(1) { height: 35%; }
	.ladder li:nth-child(2) { height: 48%; }
	.ladder li:nth-child(3) { height: 61%; }
	.ladder li:nth-child(4) { height: 74%; }
	.ladder li:nth-child(5) { height: 87%; }
	.ladder li:nth-child(6) { height: 100%; }

	.ladder li.off {
		background: none;
		border: 1px dashed var(--line-strong, var(--line));
		border-bottom: 0;
		color: var(--ink-muted);
	}

	.facts {
		display: grid;
		gap: 0.45rem;
	}

	.facts li {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.facts :global(.icon) {
		color: var(--accent-ink);
	}

	.primary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		margin-top: auto;
		padding: 0.95rem 1.6rem;
		border-radius: 6px;
		background: var(--accent-ink);
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}

	.primary:hover {
		color: #fff;
		transform: translateY(-2px);
	}

	.second {
		min-height: 1.5rem;
		font-size: var(--step--1);
		text-align: center;
	}

	.second.plain {
		color: var(--ink-muted);
	}

	.free {
		margin: 1.5rem 0 0;
		color: var(--ink-muted);
		text-align: center;
	}
</style>
