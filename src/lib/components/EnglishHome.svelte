<script lang="ts">
	// The front page for a Spanish speaker learning English: one photo and one
	// way in, the four levels, three exercises to try. Shown on / once the
	// English course is picked there, and always at /es/ingles (the page search
	// finds). Written in Spanish: the course is read in Spanish only.
	import Icon from '$lib/icons/Icon.svelte';
	import { ENGLISH_COURSE, ENGLISH_LEVELS, ENGLISH_TRY } from '$lib/content/englishHome';
	import { creditShort } from '$lib/domain/credits';
	import { booksOf, bookCover, bookMb, bookPageHref, bookPages, bookPdf } from '$lib/content/books';
	import { trackBookDownload } from '$lib/services/analytics';
	import { feedback } from '$lib/state/feedback.svelte';

	let { returning = false, counts = {} }: { returning?: boolean; counts?: Record<string, number> } = $props();

	const home = `/es/course/${ENGLISH_COURSE}`;
	const credit = creditShort('en_hero');
	// The printed books of this course (read here, printed from this page): a level is listed once its book file exists.
	// Shown once it is printed (its size is known); the first one is the offer above the shelf.
	const books = booksOf(ENGLISH_COURSE).filter((b) => b.mb > 0);
	const first = books[0];
	const read = (level: string) => `${home}/book2/${level}`;
	const download = (e: MouseEvent, level: string, href: string) => {
		trackBookDownload(`English ${level}`, 'home');
		feedback.beforeDownload(e, { href, book: `English ${level}` });
	};
</script>

<main lang="es">
<section class="hero">
	<img
		src="/img/hero/en_hero-2400.webp"
		srcset="/img/hero/en_hero-1200.webp 1200w, /img/hero/en_hero-2400.webp 2400w"
		sizes="100vw"
		alt="Una carretera recta en el desierto de Utah, con las rocas de Monument Valley al fondo"
		fetchpriority="high"
	/>
	<div class="shade"></div>
	<div class="copy">
		<p class="eyebrow">Inglés para hispanohablantes · A1 y A2</p>
		<h1>Aprende inglés en voz alta y a tu ritmo.</h1>
		<a class="btn" href={home}>{returning ? 'Seguir aprendiendo' : 'Empezar a aprender inglés'} <Icon name="arrowRight" size="1em" /></a>
		<p class="lede">Tarjetas de cinco minutos: una lección corta, un ejercicio y una voz para cada frase. Explicado en español, desde los errores típicos de quien habla español. Gratis y sin cuenta.</p>
	</div>
	<p class="credit">Monument Valley, Estados Unidos{#if credit} · <a href="/credits#en_hero">{credit}</a>{/if}</p>
</section>

<div class="body">
	<section aria-labelledby="en-levels">
		<h2 id="en-levels">Cuatro niveles, todos abiertos</h2>
		<ol class="levels">
			{#each ENGLISH_LEVELS as l (l.level)}
				<li>
					<a href="{home}/level/{l.level}">
						<img src="/img/deck/{l.photo}.webp" alt="" width="640" height="480" loading="lazy" />
						<span class="text">
							<span class="lv tnum">{l.level}</span>
							<strong lang="en">{l.name}</strong>
							<span class="line">{l.line}</span>
							{#if counts[l.level]}<small class="tnum">{counts[l.level]} ejercicios</small>{/if}
						</span>
					</a>
				</li>
			{/each}
		</ol>
	</section>

	<section aria-labelledby="en-how">
		<h2 id="en-how">Inglés americano, explicado desde el español</h2>
		<ul class="how">
			<li><strong>Las trampas de siempre, primero.</strong> <span>El sujeto que no se puede quitar, la -s de <i lang="en">she works</i>, <i lang="en">his</i> y <i lang="en">her</i>, los falsos amigos: cada lección empieza donde el español te hace tropezar.</span></li>
			<li><strong>Todo se oye.</strong> <span>Cada frase tiene voz. Hay dictados, diálogos y ejercicios para repetir en voz alta los sonidos que el español no tiene.</span></li>
			<li><strong>Textos que apetece leer.</strong> <span>Lugares reales y datos curiosos de Estados Unidos y del mundo que habla inglés, con preguntas y la traducción a un toque.</span></li>
		</ul>
	</section>

	<!-- The books: the same offer card and shelf as the German home page. -->
	{#if first}
		<section id="en-books" class="book-offer" aria-labelledby="en-book-title">
			<a class="book-pic" href={read(first.level)} tabindex="-1" aria-hidden="true">
				<img src={bookCover(first, 'es')} alt="" width="640" height="905" loading="lazy" />
			</a>
			<div class="book-copy">
				<p class="kicker">Nuevo · el libro · PDF gratis</p>
				<h2 id="en-book-title" lang="en">English {first.level} · {first.sub}</h2>
				<p>
					Doce capítulos, cada uno en un lugar real de Estados Unidos: primero las palabras, una foto, una historia, dos reglas, un documento de verdad y la práctica. Un código en cada página abre ese capítulo en la app: revisa tus respuestas, aprende las palabras con tarjetas y escucha los textos. {bookPages(first)} páginas.
				</p>
				<a class="primary" href={bookPdf(first, 'es')} download onclick={(e) => download(e, first.level, bookPdf(first, 'es'))}>
					<Icon name="download" size="1.05em" /> Descargar el PDF · {bookMb(first, 'es')} MB
				</a>
				<a class="book-preview" href={read(first.level)}>Míralo por dentro primero</a>
			</div>
		</section>
		{#if books.length > 1}
		<section class="book-shelf" aria-labelledby="en-shelf-title">
			<h2 id="en-shelf-title">Los libros, del A1.1 al A2.2</h2>
			<p>Cada uno tiene doce lugares nuevos, doce historias y documentos reales en inglés. Todos gratis.</p>
			<ul>
				{#each books as book (book.level)}
					<li>
						<a class="shelf-pic" href={read(book.level)} tabindex="-1" aria-hidden="true">
							<img src={bookCover(book, 'es')} alt="" width="640" height="905" loading="lazy" />
						</a>
						<a class="shelf-title" href={bookPageHref(book)}><strong lang="en">English {book.level}</strong></a>
						<span class="shelf-sub" lang="en">{book.sub}</span>
						<a class="shelf-link" href={bookPdf(book, 'es')} download onclick={(e) => download(e, book.level, bookPdf(book, 'es'))}>
							<Icon name="download" size="1em" /> PDF · {bookMb(book, 'es')} MB
						</a>
						<a class="shelf-link" href={read(book.level)}>Míralo por dentro</a>
					</li>
				{/each}
			</ul>
		</section>
		{/if}
	{/if}

	{#if ENGLISH_TRY.length}
		<section aria-labelledby="en-try">
			<h2 id="en-try">Prueba uno ahora</h2>
			<ul class="try">
				{#each ENGLISH_TRY as x (x.id)}
					<li>
						<a href="{home}/quiz/{x.id}">
							<strong lang="en">{x.name}</strong>
							<span>{x.line}</span>
							<Icon name="arrowRight" size="1em" />
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<section class="closing">
		<h2>¿Listo?</h2>
		<p>Sin cuenta, sin descargas y sin pagar nada.</p>
		<a class="btn" href={home}>{returning ? 'Seguir aprendiendo' : 'Empezar a aprender inglés'} <Icon name="arrowRight" size="1em" /></a>
	</section>
</div>
</main>

<style>
	.hero {
		position: relative;
		display: grid;
		align-items: end;
		min-height: min(38rem, 84vh);
		overflow: hidden;
		color: #fff;
	}

	.hero img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.shade {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(16 20 28 / 0.82), rgb(16 20 28 / 0.35) 55%, rgb(16 20 28 / 0.1));
	}

	.copy {
		position: relative;
		width: min(72rem, 100%);
		margin: 0 auto;
		padding: 6rem 1.25rem 3.5rem;
	}

	.copy .eyebrow {
		margin: 0 0 0.5rem;
		color: #fff;
		font-weight: 600;
	}

	h1 {
		max-width: 16ch;
		margin: 0 0 1.25rem;
		color: #fff;
		font-size: clamp(2.2rem, 6vw, 4rem);
		line-height: 1.05;
	}

	.lede {
		max-width: 34rem;
		margin: 1.1rem 0 0;
		font-size: var(--step-0);
	}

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

	.credit {
		position: absolute;
		right: 1rem;
		bottom: 0.6rem;
		margin: 0;
		font-size: 0.72rem;
		opacity: 0.85;
	}

	.credit a {
		color: inherit;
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

	.how {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 1.25rem 2rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.how li {
		padding-top: 0.9rem;
		border-top: 2px solid var(--heading);
	}

	.how strong {
		display: block;
		margin-bottom: 0.3rem;
		color: var(--heading);
	}

	.how span {
		color: var(--ink-muted);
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
