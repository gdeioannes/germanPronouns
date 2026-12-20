<script lang="ts">
	import { isolateLatin } from '$lib/i18n/bidi';
	// The front page for a Spanish speaker learning English: the shared hero
	// carousel (HeroCarousel, this course's slides), the four levels, three exercises to try. Shown on / once the
	// English course is picked there, and always at /es/ingles and /pt/ingles (the
	// pages search finds). Written in Spanish, shown in Portuguese through tes().
	import { enHref, enLang, tes } from '$lib/i18n/tes';
	import Icon from '$lib/icons/Icon.svelte';
	import CourseTop from '$lib/components/board/CourseTop.svelte';
	import { ENGLISH_COURSE, ENGLISH_LEVELS, ENGLISH_TRY } from '$lib/content/englishHome';
	import { booksOf, bookCover, bookMb, bookPageHref, bookPages, bookPdf } from '$lib/content/books';
	import DownloadLabel from '$lib/components/DownloadLabel.svelte';
	import TeachersBand from '$lib/components/TeachersBand.svelte';
	import { track, trackBookDownload } from '$lib/services/analytics';
	import { storage } from '$lib/services/storage';
	import { deckLevelKey } from '$lib/domain/learning';
	import { goto } from '$app/navigation';
	import { feedback } from '$lib/state/feedback.svelte';

	let { returning = false, counts = {} }: { returning?: boolean; counts?: Record<string, number> } = $props();

	const home = $derived(enHref(`/course/${ENGLISH_COURSE}`));
	// The printed books of this course (read here, printed from this page): a level is listed once its book file exists.
	// Shown once it is printed (its size is known); the first one is the offer above the shelf.
	const books = booksOf(ENGLISH_COURSE).filter((b) => b.mb > 0);
	const first = books[0];
	const read = (level: string) => `${home}/book2/${level}`;
	// The four classic traps, as a tap-to-try sample of how the lessons teach:
	// the ones the reader's own language sets.
	const TRAPS_ES = [
		{ es: 'Es importante.', opts: ['Is important.', "It's important."], ok: 1, why: 'En inglés la frase siempre lleva sujeto. Si no hay nadie, pones it.' },
		{ es: 'Ella trabaja en un hotel.', opts: ['She works in a hotel.', 'She work in a hotel.'], ok: 0, why: 'Con he, she e it, el verbo lleva -s.' },
		{ es: 'María y su hermano', opts: ['María and his brother', 'María and her brother'], ok: 1, why: 'El hermano es de ella: her. His sería de él.' },
		{ es: 'Actualmente vivo en Lima.', opts: ['I currently live in Lima.', 'I actually live in Lima.'], ok: 0, why: 'Actually es «en realidad». «Actualmente» se dice currently o now.' }
	];
	const TRAPS_PT = [
		{ es: 'É importante.', opts: ['Is important.', "It's important."], ok: 1, why: 'Em inglês a frase sempre tem sujeito. Se não há ninguém, você usa it.' },
		{ es: 'Ela trabalha num hotel.', opts: ['She works in a hotel.', 'She work in a hotel.'], ok: 0, why: 'Com he, she e it, o verbo ganha -s.' },
		{ es: 'Maria e o irmão dela', opts: ['Maria and his brother', 'Maria and her brother'], ok: 1, why: 'O irmão é dela: her. His seria dele.' },
		{ es: 'Atualmente moro em Recife.', opts: ['I currently live in Recife.', 'I actually live in Recife.'], ok: 0, why: 'Actually quer dizer “na verdade”. “Atualmente” é currently ou now.' }
	];
	const TRAPS_AR = [
		{ es: 'أنا طالب.', opts: ['I student.', 'I am a student.'], ok: 1, why: 'العربية لا تحتاج هنا إلى فعل، أما الإنجليزية فتحتاج am، وتضع a قبل الاسم المفرد.' },
		{ es: 'هي تعمل في فندق.', opts: ['She works in a hotel.', 'She work in a hotel.'], ok: 0, why: 'مع he وshe وit يأخذ الفعل ‎-s.' },
		{ es: 'أين الهاتف؟ إنه على الطاولة.', opts: ['Where is the phone? He is on the table.', "Where is the phone? It's on the table."], ok: 1, why: 'للأشياء نقول it، لا he ولا she، مهما كان جنسها في العربية.' },
		{ es: 'بيت كبير', opts: ['a house big', 'a big house'], ok: 1, why: 'في الإنجليزية تأتي الصفة قبل الاسم ولا تتغير: a big house، big houses.' }
	].map((x) => ({ ...x, why: isolateLatin(x.why) }));
	const TRAPS = $derived(enLang() === 'pt' ? TRAPS_PT : enLang() === 'ar' ? TRAPS_AR : TRAPS_ES);
	let picked = $state<(number | undefined)[]>([]);
	// A level card opens the card deck dealing that level (the same choice as
	// the deck's own level picker), not the level's exercise list.
	async function openDeck(e: MouseEvent, level: string) {
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
		e.preventDefault();
		await storage.set(deckLevelKey(ENGLISH_COURSE), level);
		track('deck_level_picked', { course: ENGLISH_COURSE, level, from: 'home' });
		await goto(home);
	}
	const download = (e: MouseEvent, level: string, href: string) => {
		trackBookDownload(`English ${level}`, 'home');
		feedback.beforeDownload(e, { href, book: `English ${level}` });
	};
</script>

<main lang={enLang()}>
<!-- The same hero as the German front page: the shared carousel with this course's slides. -->
<!-- Someone already learning gets their route and their practice in its place. -->
<CourseTop course={ENGLISH_COURSE} startHref={home} {returning} />

<div class="body">
	<section aria-labelledby="en-levels">
		<h2 id="en-levels">{tes('Ocho niveles, todos abiertos')}</h2>
		<p class="level-test">{tes('¿Ya sabes algo de inglés?')} <a href={enHref('/ingles/nivel')}>{tes('Haz la prueba de nivel')}</a>{tes(': unos diez minutos, y el curso empieza donde te toca.')}</p>
		<ol class="levels">
			{#each ENGLISH_LEVELS as l (l.level)}
				<li>
					<a href={home} onclick={(e) => openDeck(e, l.level)}>
						<img src="/img/deck/{l.photo}.webp" alt="" width="640" height="480" loading="lazy" />
						<span class="text">
							<span class="lv tnum">{l.level}</span>
							<strong lang="en">{l.name}</strong>
							<span class="line">{tes(l.line)}</span>
							{#if counts[l.level]}<small class="tnum">{tes('{n} ejercicios', { n: counts[l.level] })}</small>{/if}
						</span>
					</a>
				</li>
			{/each}
		</ol>
	</section>

	<section aria-labelledby="en-how" class="traps-wrap">
		<h2 id="en-how">{tes('Lo que el español te hace decir')}</h2>
		<p class="traps-intro">{tes('Cuatro errores que casi todos cometemos. Toca la frase que crees que está bien.')}</p>
		<ol class="traps">
			{#each TRAPS as t, i (t.es)}
				{@const p = picked[i]}
				<li class:done={p !== undefined}>
					<p class="es">«{t.es}»</p>
					<div class="opts">
						{#each t.opts as o, j (o)}
							<button
								type="button"
								lang="en"
								class:right={p !== undefined && j === t.ok}
								class:wrong={p === j && j !== t.ok}
								disabled={p !== undefined}
								onclick={() => (picked[i] = j)}
							>
								{#if p !== undefined}<Icon name={j === t.ok ? 'check' : 'close'} size="1em" />{/if}
								{o}
							</button>
						{/each}
					</div>
					<p class="why" aria-live="polite">{#if p !== undefined}<strong>{p === t.ok ? tes('¡Bien!') : tes('Casi.')}</strong> {t.why}{/if}</p>
				</li>
			{/each}
		</ol>
		<p class="traps-foot">{tes('Así empieza cada lección: por donde el español te hace tropezar. Y cada frase tiene voz, para oírla y repetirla.')}</p>
	</section>

	<!-- The books: the same offer card and shelf as the German home page. -->
	{#if first}
		<section id="en-books" class="book-offer" aria-labelledby="en-book-title">
			<a class="book-pic" href={read(first.level)} tabindex="-1" aria-hidden="true">
				<img src={bookCover(first, enLang())} alt="" width="640" height="905" loading="lazy" />
			</a>
			<div class="book-copy">
				<p class="kicker">{tes('Nuevo · el libro · PDF gratis')}</p>
				<h2 id="en-book-title" lang="en">English {first.level} · {first.sub}</h2>
				<p>
					{tes('Doce capítulos, cada uno en un lugar real de Estados Unidos: primero las palabras, una foto, una historia, dos reglas, un documento de verdad y la práctica. Un código en cada página abre ese capítulo en la app: revisa tus respuestas, aprende las palabras con tarjetas y escucha los textos. {n} páginas.', { n: bookPages(first) })}
				</p>
				<a class="primary" href={bookPdf(first, enLang())} download onclick={(e) => download(e, first.level, bookPdf(first, enLang()))}>
					<DownloadLabel href={bookPdf(first, enLang())} en again>{tes('Descargar el PDF · {mb} MB', { mb: bookMb(first, enLang()) })}</DownloadLabel>
				</a>
				<a class="book-preview" href={read(first.level)}>{tes('Míralo por dentro primero')}</a>
			</div>
		</section>
		{#if books.length > 1}
		<section class="book-shelf" aria-labelledby="en-shelf-title">
			<h2 id="en-shelf-title">{tes('Los libros, del A1.1 al A2.2')}</h2>
			<p>{tes('Cada uno tiene doce lugares nuevos, doce historias y documentos reales en inglés. Todos gratis.')}</p>
			<ul>
				{#each books as book (book.level)}
					<li>
						<a class="shelf-pic" href={read(book.level)} tabindex="-1" aria-hidden="true">
							<img src={bookCover(book, enLang())} alt="" width="640" height="905" loading="lazy" />
						</a>
						<a class="shelf-title" href={bookPageHref(book, enLang())}><strong lang="en">English {book.level}</strong></a>
						<span class="shelf-sub" lang="en">{book.sub}</span>
						<a class="shelf-link" href={bookPdf(book, enLang())} download onclick={(e) => download(e, book.level, bookPdf(book, enLang()))}>
							<DownloadLabel href={bookPdf(book, enLang())} en size="1em">PDF · {bookMb(book, enLang())} MB</DownloadLabel>
						</a>
						<a class="shelf-link" href={read(book.level)}>{tes('Míralo por dentro')}</a>
					</li>
				{/each}
			</ul>
		</section>
		{/if}
	{/if}

	<!-- The call for English teachers: review a chapter, get the credit. -->
	<TeachersBand kind="en" --teachers-top="3.5rem" --teachers-bottom="3.5rem" />

	{#if ENGLISH_TRY.length}
		<section aria-labelledby="en-try">
			<h2 id="en-try">{tes('Prueba uno ahora')}</h2>
			<ul class="try">
				{#each ENGLISH_TRY as x (x.id)}
					<li>
						<a href="{home}/quiz/{x.id}">
							<strong lang="en">{x.name}</strong>
							<span>{tes(x.line)}</span>
							<Icon name="arrowRight" size="1em" />
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<section class="closing">
		<h2>{tes('¿Empezamos?')}</h2>
		<p>{tes('Sin cuenta, sin descargas y sin pagar nada.')}</p>
		<a class="btn" href={home}>{returning ? tes('Seguir aprendiendo') : tes('Empezar a aprender inglés')} <Icon name="arrowRight" size="1em" /></a>
	</section>
</div>
</main>

<style>

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.9rem 1.6rem;
		border-radius: 6px;
		background: #b3542b;
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}

	.btn:hover {
		background: var(--accent-ink);
	}

	.body {
		max-width: 72rem;
		margin: 0 auto;
		padding: 3rem 1.25rem 0;
	}

	.body section + section {
		margin-top: 3.5rem;
	}

	ol,
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.level-test {
		margin: -0.5rem 0 1.25rem;
		color: var(--ink-muted);
	}

	.levels {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
		gap: 1.25rem;
	}

	.levels a {
		display: flex;
		flex-direction: column;
		height: 100%;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		overflow: hidden;
		background: #fbf5e4;
		color: inherit;
		text-decoration: none;
		transition: transform var(--medium) var(--ease-out);
	}

	.levels a:hover {
		transform: translateY(-3px);
	}

	.levels img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 4 / 3;
		object-fit: cover;
	}

	.text {
		display: grid;
		gap: 0.2rem;
		padding: 1rem 1.1rem 1.2rem;
	}

	.lv {
		color: var(--accent-ink);
		font-weight: 800;
	}

	.text strong {
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		line-height: 1.2;
	}

	.line,
	small,
	.try span {
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.5;
	}

	.try li + li {
		border-top: 1px solid var(--line);
	}

	.try a {
		display: grid;
		grid-template-columns: minmax(8rem, 14rem) 1fr auto;
		align-items: center;
		gap: 0.25rem 1rem;
		padding: 0.9rem 0;
		color: inherit;
		text-decoration: none;
	}

	.try a:hover strong {
		color: var(--accent-ink);
	}

	@media (max-width: 40rem) {
		.try a {
			grid-template-columns: 1fr auto;
		}
		.try span {
			grid-row: 2;
		}
	}

	.closing {
		padding: 3rem 1.5rem;
		border-radius: var(--radius);
		background: var(--navy);
		color: #fff;
		text-align: center;
	}

	.closing p {
		margin: 0 auto 1.25rem;
	}

	.closing h2 {
		margin: 0 0 0.5rem;
		color: #fff;
	}

	.traps-wrap h2 {
		margin-bottom: 0.3rem;
	}

	.traps-intro,
	.traps-foot {
		margin: 0 0 1.5rem;
		color: var(--ink-muted);
	}

	.traps-foot {
		margin: 1.5rem 0 0;
		font-size: var(--step--1);
	}

	.traps {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
		gap: 1.25rem;
	}

	.traps li {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 1.25rem 1.2rem 1.1rem;
		border-top: 4px solid var(--accent-ink);
		border-radius: var(--radius);
		background: #fff;
		box-shadow: 0 10px 28px -20px rgb(31 58 95 / 0.55), 0 0 0 1px var(--line);
	}

	.es {
		margin: 0;
		color: var(--heading);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 700;
		line-height: 1.25;
	}

	.opts {
		display: grid;
		gap: 0.5rem;
	}

	.opts button {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 2.75rem;
		padding: 0.55rem 0.85rem;
		border: 1.5px solid var(--line);
		border-radius: 6px;
		background: #fbf5e4;
		color: inherit;
		font: inherit;
		text-align: start;
		cursor: pointer;
		transition: border-color var(--medium) var(--ease-out), transform var(--medium) var(--ease-out);
	}

	.opts button:not(:disabled):hover {
		border-color: var(--accent-ink);
		transform: translateX(2px);
	}

	.opts button:disabled {
		cursor: default;
		opacity: 0.55;
	}

	.opts button.right,
	.opts button.wrong {
		opacity: 1;
		font-weight: 700;
	}

	.opts button.right {
		border-color: var(--right);
		background: var(--right-bg);
		color: var(--right);
	}

	.opts button.wrong {
		border-color: var(--wrong);
		background: var(--wrong-bg);
		color: var(--wrong);
		text-decoration: line-through;
	}

	.why {
		min-height: 3em;
		margin: 0;
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.5;
	}

	.why strong {
		color: var(--heading);
	}

	/* -- the books: the German home page's offer card and shelf, style for style -- */

	.primary {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.95rem 1.8rem;
		border-radius: 6px;
		background: var(--accent-ink);
		color: #fff;
		font-size: var(--step-0);
		font-weight: 700;
		text-decoration: none;
		box-shadow: 0 14px 30px -16px rgba(201, 104, 59, 0.8);
		transition:
			transform var(--medium) var(--ease-out),
			box-shadow var(--medium) var(--ease-out);
	}

	.primary:hover {
		transform: translateY(-2px);
		color: #fff;
		text-decoration: none;
		box-shadow: 0 20px 36px -18px rgba(201, 104, 59, 0.9);
	}

	.book-offer {
		display: grid;
		grid-template-columns: minmax(0, 14rem) minmax(0, 1fr);
		align-items: center;
		gap: 2.5rem;
		padding: 2rem 2.5rem;
		border-radius: var(--radius);
		border: 1px solid var(--line);
		background:
			radial-gradient(circle at 90% 10%, rgba(201, 104, 59, 0.16), transparent 45%),
			var(--accent-soft);
		scroll-margin-top: 5rem;
	}

	.book-pic {
		display: block;
		justify-self: center;
		width: min(100%, 13rem);
		transform: rotate(-4deg);
		transition: transform var(--medium) var(--ease-out);
	}

	.book-pic:hover {
		transform: rotate(-1deg) translateY(-4px);
	}

	.book-pic img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 6px;
		box-shadow:
			0 30px 50px -28px rgba(31, 58, 95, 0.7),
			0 0 0 1px rgba(31, 58, 95, 0.08);
	}

	.kicker {
		margin: 0 0 0.5rem;
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.book-copy h2 {
		margin-bottom: 0.8rem;
	}

	.book-copy p {
		margin: 0 0 1rem;
		color: var(--ink-muted);
		line-height: 1.6;
	}

	.book-copy .primary {
		margin-top: 0.4rem;
	}

	.book-preview {
		display: inline-block;
		margin-inline-start: 1rem;
		font-size: var(--step--1);
	}

	@media (max-width: 56rem) {
		.book-offer {
			grid-template-columns: minmax(0, 1fr);
			padding: 1.5rem 1.25rem;
			text-align: center;
		}
		.book-pic {
			width: min(60%, 11rem);
		}
	}

	.book-shelf h2 {
		margin: 0 0 0.35rem;
	}

	.book-shelf p {
		margin: 0 0 1.25rem;
		color: var(--ink-muted);
	}

	.book-shelf ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
		gap: 1.5rem 1.1rem;
		margin: 1.75rem 0 0;
	}

	.book-shelf li {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		min-width: 0;
	}

	.shelf-pic {
		display: block;
		margin-bottom: 0.45rem;
	}

	.shelf-pic img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 3px;
		box-shadow: 0 4px 14px rgb(0 0 0 / 0.16);
	}

	.shelf-title {
		color: inherit;
		text-decoration: none;
	}

	.shelf-title:hover {
		text-decoration: underline;
	}

	.shelf-sub {
		font-size: 0.85rem;
		opacity: 0.75;
	}

	.shelf-link {
		display: inline-flex;
		align-items: center;
		gap: 0.3em;
		font-size: 0.875rem;
		min-height: 1.75rem;
	}
</style>
