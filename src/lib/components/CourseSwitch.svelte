<script lang="ts">
	// The course picker: which language I speak, and which one I want to learn.
	// In the bar it is a small button (my language's code, an arrow, the
	// course's flag); tap it and both choices drop down. `row` is the phone
	// menu's form: the same two choices as lines of chips.
	//
	// A course exists for the languages it is explained in: German for English
	// and five more, English for Spanish and Portuguese speakers. Either course
	// can always be marked. With English marked, Español and Português are the
	// only languages that can be: the others are greyed (the one already marked keeps its tick, greyed), a tap on one says
	// what to pick, and Go stays locked until the pair exists. Nothing changes
	// behind the reader's back. Each language is named in
	// itself, so whoever is lost in the current one still finds theirs.
	//
	// Nothing happens on a tap: both choices are only marked, and the page moves
	// once, on "Go". Before that the reader can change either one, or cancel.
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { catalog, courses } from '$lib/content';
	import { myCourses } from '$lib/state/courses.svelte';
	import { courseIn, courseLangs, learning } from '$lib/domain/learning';
	import { announce } from '$lib/a11y.svelte';
	import { lang, setLang, type UiLang } from '$lib/i18n/lang.svelte';
	import { LANG_OPTIONS } from '$lib/i18n/languages';
	import { ENGLISH_COURSE, ENGLISH_HOME, addressIn, englishPage, hasTwin, stripLang } from '$lib/i18n/paths';
	import { track } from '$lib/services/analytics';

	let { row = false, onpick }: { row?: boolean; onpick?: () => void } = $props();

	// The page that shows every course (WelcomeHome): always a line of the picker.
	const ALL_COURSES = '/courses';

	let open = $state(false);
	let root: HTMLElement | undefined = $state();

	// The picker's own few words, in each of the six languages: it is where a
	// reader in the wrong language lands, so it does not wait for a translation table.
	const WORDS: Record<UiLang, { speak: string; learn: string; de: string; en: string; inSpanish: string; change: string; go: string; cancel: string; all: string; needSpanish: string; needGerman: string; noGerman: string }> = {
		en: { speak: 'I speak', learn: 'I want to learn', de: 'German', en: 'English', inSpanish: 'explained in Spanish, Portuguese or Arabic', change: 'Change language or course', go: 'Go', cancel: 'Cancel', all: 'All courses', needSpanish: 'English is explained in Spanish, Portuguese and Arabic for now. Pick Español, Português or العربية.', needGerman: 'English is explained in Spanish, Portuguese and Arabic for now. For another language, pick German first.', noGerman: 'German is not explained in Portuguese yet. In Portuguese, pick English.' },
		es: { speak: 'Hablo', learn: 'Quiero aprender', de: 'Alemán', en: 'Inglés', inSpanish: 'explicado en español, portugués o árabe', change: 'Cambiar de idioma o de curso', go: 'Ir', cancel: 'Cancelar', all: 'Todos los cursos', needSpanish: 'Por ahora el inglés se explica en español, en portugués y en árabe. Elige Español, Português o العربية.', needGerman: 'Por ahora el inglés se explica en español, en portugués y en árabe. Para otro idioma, elige primero Alemán.', noGerman: 'El alemán todavía no se explica en portugués. En portugués, elige Inglés.' },
		pt: { speak: 'Eu falo', learn: 'Quero aprender', de: 'Alemão', en: 'Inglês', inSpanish: 'explicado em espanhol, português ou árabe', change: 'Mudar de idioma ou de curso', go: 'Ir', cancel: 'Cancelar', all: 'Todos os cursos', needSpanish: 'Por enquanto, o inglês é explicado em espanhol, em português e em árabe. Escolha Español, Português ou العربية.', needGerman: 'Por enquanto, o inglês é explicado em espanhol, em português e em árabe. Para outro idioma, escolha primeiro Alemão.', noGerman: 'O alemão ainda não é explicado em português. Em português, escolha Inglês.' },
		fr: { speak: 'Je parle', learn: 'Je veux apprendre', de: 'Allemand', en: 'Anglais', inSpanish: 'expliqué en espagnol, en portugais ou en arabe', change: 'Changer de langue ou de cours', go: 'Y aller', cancel: 'Annuler', all: 'Tous les cours', needSpanish: "Pour l'instant, l'anglais est expliqué en espagnol, en portugais et en arabe. Choisissez Español, Português ou العربية.", needGerman: "Pour l'instant, l'anglais est expliqué en espagnol, en portugais et en arabe. Pour une autre langue, choisissez d'abord Allemand.", noGerman: "L'allemand n'est pas encore expliqué en portugais. En portugais, choisissez Anglais." },
		tr: { speak: 'Konuştuğum dil', learn: 'Öğrenmek istediğim dil', de: 'Almanca', en: 'İngilizce', inSpanish: 'İspanyolca, Portekizce veya Arapça anlatılır', change: 'Dili veya kursu değiştir', go: 'Git', cancel: 'İptal', all: 'Tüm kurslar', needSpanish: 'İngilizce şimdilik İspanyolca, Portekizce ve Arapça anlatılıyor. Español, Português veya العربية seçin.', needGerman: 'İngilizce şimdilik İspanyolca, Portekizce ve Arapça anlatılıyor. Başka bir dil için önce Almanca seçin.', noGerman: 'Almanca henüz Portekizce anlatılmıyor. Portekizce için İngilizce seçin.' },
		uk: { speak: 'Я розмовляю', learn: 'Хочу вивчати', de: 'Німецька', en: 'Англійська', inSpanish: 'пояснення іспанською, португальською або арабською', change: 'Змінити мову або курс', go: 'Перейти', cancel: 'Скасувати', all: 'Усі курси', needSpanish: 'Англійську поки що пояснюємо іспанською, португальською та арабською. Виберіть Español, Português або العربية.', needGerman: 'Англійську поки що пояснюємо іспанською, португальською та арабською. Для іншої мови спершу виберіть німецьку.', noGerman: 'Німецьку ще не пояснюємо португальською. Португальською виберіть англійську.' },
		ar: { speak: 'أتحدث', learn: 'أريد أن أتعلم', de: 'الألمانية', en: 'الإنجليزية', inSpanish: 'الشرح بالإسبانية أو البرتغالية أو العربية', change: 'تغيير اللغة أو الدورة', go: 'انتقال', cancel: 'إلغاء', all: 'كل الدورات', needSpanish: 'الإنجليزية تُشرح حاليًا بالإسبانية والبرتغالية والعربية. اختر Español أو Português أو العربية.', needGerman: 'الإنجليزية تُشرح حاليًا بالإسبانية والبرتغالية والعربية. للغة أخرى، اختر الألمانية أولًا.', noGerman: 'الألمانية لا تُشرح بالبرتغالية بعد. بالبرتغالية، اختر الإنجليزية.' }
	};
	const w = $derived(WORDS[lang.current] ?? WORDS.en);
	const courseName = (id: string) => (learning(id).code === 'en' ? w.en : w.de);
	/** A course not explained in my language says which ones it is. */
	const courseNote = (id: string) => (courseLangs(id) && !courseIn(id, pickLang) ? w.inSpanish : '');
	/** A course is on offer when it is explained in the marked language. */
	const offered = (id: string) => courseIn(id, pickLang);
	/** A language is on offer when the marked course is explained in it. */
	const spoken = (code: UiLang) => courseIn(pickCourse, code);

	/** The course on screen: the page's own, else the one I am on. */
	const here = $derived(englishPage(page.url.pathname) ? ENGLISH_COURSE : myCourses.active);

	// What is marked but not yet gone to: null = as it is now.
	let markedLang = $state<UiLang | null>(null);
	let markedCourse = $state<string | null>(null);
	const pickLang = $derived(markedLang ?? lang.current);
	const pickCourse = $derived(markedCourse ?? here);
	const changed = $derived(pickLang !== lang.current || pickCourse !== here);
	/** The marked pair exists: the course is explained in the marked language. */
	const valid = $derived(offered(pickCourse));
	/** The marked course is explained in a few languages only: those are lit, the rest locked. */
	const narrow = $derived(!!courseLangs(pickCourse));

	// Said after a tap on a greyed language: what to pick first.
	let hint = $state('');
	/** On screen only after a tap on a locked language; the highlight says the rest. */
	const shown = $derived(hint);

	/** Forget the marks; in the bar, close the panel too. */
	function cancel() {
		markedLang = null;
		markedCourse = null;
		hint = '';
		open = false;
	}

	/** Mark my language, if the marked course is explained in it; else say what to pick first. */
	function speak(code: UiLang) {
		if (!spoken(code)) {
			hint = courseLangs(pickCourse) ? w.needGerman : w.noGerman;
			announce(hint);
			return;
		}
		hint = '';
		markedLang = code;
	}

	/** Mark the course; if it is not explained in the marked language, say which language it needs. */
	function learn(id: string) {
		hint = '';
		markedCourse = id;
		if (!offered(id)) announce(courseLangs(id) ? w.needSpanish : w.noGerman);
	}

	/** Go: the course first, then the language, then one move to the right page. */
	async function go() {
		if (!valid) return;
		const code = pickLang;
		const id = pickCourse;
		const langChanged = code !== lang.current;
		const courseChanged = id !== here;
		const path = page.url.pathname;
		const where = row ? 'menu' : 'nav';
		cancel();
		onpick?.();
		if (courseChanged) await myCourses.pick(id, where);
		if (langChanged) {
			track('language_picked', { from: lang.current, to: code, where: courseChanged ? 'course-picker' : row ? 'menu-picker' : 'picker' });
			setLang(code);
		}
		// Where Go lands: the picked course's home page (never straight into the
		// app). Only a change of language alone, on a page both languages have,
		// keeps the reader on that page.
		const bare = stripLang(path);
		const home = courseLangs(id) ? ENGLISH_HOME : '/';
		const dest = langChanged && !courseChanged ? bare : home;
		const address = hasTwin(dest, code) ? addressIn(code, dest) : dest;
		if (langChanged) {
			const url = new URL(location.href);
			url.searchParams.delete('lang');
			url.hash = '';
			url.pathname = address;
			location.replace(url);
			return;
		}
		if (courseChanged) announce(courseName(id));
		if (address !== path) await goto(address);
	}

	function onWindowPointer(event: PointerEvent) {
		if (open && root && !root.contains(event.target as Node)) cancel();
	}
	function onKey(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) cancel();
	}
	function onFocusOut(event: FocusEvent) {
		const next = event.relatedTarget as Node | null;
		if (next && !root?.contains(next)) cancel();
	}
</script>

<svelte:window onpointerdown={onWindowPointer} onkeydown={onKey} />

{#if myCourses.loaded}
	{#if row}
		<span class="rows">
			<span class="row" role="group" aria-label={w.speak}>
				<span class="row-label">{w.speak}</span>
				{#each LANG_OPTIONS as o (o.code)}
					<button type="button" class="choice" lang={o.code} class:off={!spoken(o.code)} class:only={narrow && spoken(o.code)} aria-disabled={!spoken(o.code)} aria-pressed={o.code === pickLang} onclick={() => speak(o.code)}>{o.name}</button>
				{/each}
			</span>
			<span class="row" role="group" aria-label={w.learn}>
				<span class="row-label">{w.learn}</span>
				{#each courses as c (c.id)}
					<button type="button" class="choice" aria-pressed={c.id === pickCourse} onclick={() => learn(c.id)}>
						<CourseFlag courseId={c.id} size="1.1rem" />
						{courseName(c.id)}
					</button>
				{/each}
			</span>
			{#if shown}<span class="hint">{shown}</span>{/if}
			<a class="all" href={ALL_COURSES} onclick={() => { cancel(); onpick?.(); }}>{w.all} <span aria-hidden="true">→</span></a>
			{#if changed}
				<span class="row acts">
					<button type="button" class="act go" disabled={!valid} onclick={go}>{w.go} <span aria-hidden="true">→</span></button>
					<button type="button" class="act" onclick={cancel}>{w.cancel}</button>
				</span>
			{/if}
		</span>
	{:else}
		<span class="switch" bind:this={root} onfocusout={onFocusOut}>
			<button
				type="button"
				class="flag-btn"
				aria-expanded={open}
				aria-controls="course-switch"
				aria-label="{w.speak}: {LANG_OPTIONS.find((o) => o.code === lang.current)?.name}, {lang.current.toUpperCase()}. {w.learn}: {courseName(here)}. {w.change}"
				title={w.change}
				onclick={() => (open ? cancel() : (open = true))}
			>
				<span class="code">{lang.current.toUpperCase()}</span>
				<span class="to" aria-hidden="true">→</span>
				<CourseFlag courseId={here} size="1.25rem" />
				<Icon name="chevronDown" size="0.8em" class={open ? 'flip' : ''} />
			</button>
			{#if open}
				<div id="course-switch" class="panel" transition:fly={{ y: -6, duration: 140, easing: cubicOut }}>
					<p class="head">{w.speak}</p>
					<div class="langs">
						{#each LANG_OPTIONS as o (o.code)}
							{@const on = o.code === pickLang}
							<button type="button" class="line" class:off={!spoken(o.code)} class:only={narrow && spoken(o.code)} lang={o.code} dir={o.dir} aria-disabled={!spoken(o.code)} aria-pressed={on} onclick={() => speak(o.code)}>
								<span class="badge" aria-hidden="true">{o.code.toUpperCase()}</span>
								<span class="name">{o.name}</span>
								{#if on}<Icon name="check" size="0.9em" stroke={3} />{/if}
							</button>
						{/each}
					</div>
					<p class="head second">{w.learn}</p>
					{#each courses as c (c.id)}
						{@const on = c.id === pickCourse}
						<button type="button" class="line" aria-pressed={on} onclick={() => learn(c.id)}>
							<CourseFlag courseId={c.id} size="1.3rem" />
							<span class="name">{courseName(c.id)}{#if courseNote(c.id)}<small class="note">{courseNote(c.id)}</small>{/if}</span>
							<small>{c.level}</small>
							{#if on}<Icon name="check" size="0.9em" stroke={3} />{/if}
						</button>
					{/each}
					<!-- Under the two courses: the page that shows them all. -->
					<a class="line all" href={ALL_COURSES} onclick={cancel}><span class="name">{w.all}</span> <span aria-hidden="true">→</span></a>
					{#if shown}<p class="hint">{shown}</p>{/if}
					<div class="foot">
						<button type="button" class="act" onclick={cancel}>{w.cancel}</button>
						<button type="button" class="act go" disabled={!valid} onclick={go}>{w.go} <span aria-hidden="true">→</span></button>
					</div>
				</div>
			{/if}
		</span>
	{/if}
{/if}

<style>
	.switch {
		position: relative;
		display: inline-flex;
	}

	.flag-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		min-height: 2.25rem;
		padding: 0.25rem 0.45rem;
		border: 1px solid transparent;
		border-radius: 6px;
		background: none;
		color: var(--ink-muted);
		font: inherit;
		cursor: pointer;
	}

	.code {
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.03em;
	}

	.flag-btn:hover,
	.flag-btn[aria-expanded='true'] {
		border-color: var(--line);
		color: var(--heading);
	}

	.flag-btn :global(.flip) {
		transform: rotate(180deg);
	}

	.panel {
		position: absolute;
		top: calc(100% + 0.5rem);
		inset-inline-end: 0;
		z-index: 60;
		display: flex;
		flex-direction: column;
		min-width: 17rem;
		padding: 0.35rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: 0 18px 36px -24px rgba(31, 58, 95, 0.55);
	}

	/* On a phone the panel is wider than the space beside the button: it hangs
	   from the bar itself, edge to edge, so it never leaves the screen. */
	@media (max-width: 40rem) {
		.switch {
			position: static;
		}
		.panel {
			inset-inline: 0.75rem;
			top: calc(100% + 0.25rem);
			min-width: 0;
		}
	}

	.head {
		margin: 0;
		padding: 0.35rem 0.6rem 0.2rem;
		color: var(--ink-muted);
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}

	.head.second {
		margin-top: 0.35rem;
		padding-top: 0.6rem;
		border-top: 1px solid var(--line);
	}

	/* Six languages, two to a line. */
	.langs {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}

	.line {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 2.5rem;
		padding: 0.35rem 0.6rem;
		border: 0;
		border-radius: 6px;
		background: none;
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		text-align: start;
		cursor: pointer;
	}

	.line:hover {
		background: var(--surface-2, var(--bg));
	}

	.line[aria-pressed='true'] {
		font-weight: 700;
		cursor: default;
	}

	/* A language the marked course is not explained in. */
	.line.off,
	.choice.off {
		opacity: 0.28;
		cursor: not-allowed;
		transition: opacity 0.2s ease;
	}

	/* The one language the marked course is explained in: a soft wash and an
	   accent badge, so it is the obvious tap while the rest fade back. */
	.line.only,
	.choice.only:not([aria-pressed='true']) {
		background: color-mix(in srgb, var(--accent-ink) 8%, transparent);
		color: var(--heading);
	}

	.choice.only:not([aria-pressed='true']) {
		border-color: var(--accent-ink);
	}

	.line.only:not([aria-pressed='true']) .badge {
		border-color: var(--accent-ink);
		background: var(--accent-ink);
		color: #fff;
	}

	.line.off:hover {
		background: none;
	}

	/* What to pick first, after a tap on a greyed choice. */
	.hint {
		max-width: 17rem;
		margin: 0.35rem 0.25rem 0;
		padding: 0.45rem 0.6rem;
		border-radius: 6px;
		background: var(--surface-2, var(--bg));
		color: var(--ink);
		font-size: 0.82rem;
		line-height: 1.35;
	}

	/* The way to the page with every course on it. */
	.all {
		color: var(--accent-ink);
		font-size: var(--step--1);
		font-weight: 600;
		text-decoration: none;
	}

	/* Cancel and Go: nothing moves before Go. */
	.foot {
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
		margin-top: 0.35rem;
		padding: 0.5rem 0.25rem 0.15rem;
		border-top: 1px solid var(--line);
	}

	.acts {
		margin-top: 0.15rem;
	}

	.act {
		min-height: 2.25rem;
		padding: 0.25rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: none;
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	.act.go {
		border-color: var(--heading);
		background: var(--heading);
		color: #fff;
	}

	/* Locked until the marked pair exists. */
	.act.go:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.name {
		flex: 1;
	}

	/* The language's code, as the bar's button shows it. */
	.badge {
		flex: none;
		min-width: 1.75rem;
		padding: 0.1rem 0.25rem;
		border: 1px solid var(--line);
		border-radius: 4px;
		color: var(--ink-muted);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		line-height: 1.3;
		text-align: center;
	}

	.line[aria-pressed='true'] .badge {
		border-color: var(--heading);
		background: var(--heading);
		color: #fff;
	}

	small {
		color: var(--ink-muted);
		font-size: 0.78rem;
	}

	.note {
		display: block;
		font-weight: 400;
	}

	/* The phone menu's two lines. */
	.rows {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.row {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
	}

	.row-label {
		color: var(--ink-muted);
		font-size: var(--step--1);
		font-weight: 600;
	}

	.choice {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.25rem;
		padding: 0.2rem 0.6rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: none;
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		cursor: pointer;
	}

	.choice[aria-pressed='true'] {
		border-color: var(--heading);
		background: var(--heading);
		color: #fff;
		cursor: default;
	}

	.flag-btn:focus-visible,
	.act:focus-visible,
	.line:focus-visible,
	.choice:focus-visible {
		outline: 2px solid var(--accent-ink);
		outline-offset: 2px;
	}
</style>
