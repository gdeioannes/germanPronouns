<script lang="ts">
	// The invitation to teachers: one band on each home page asking teachers to
	// look through the books and the app and say what they would correct or
	// add. Nothing is paid (the site is free); their ideas go into the site, and
	// their name onto the project if they want it there. The button opens the
	// contact page.
	//
	//   general  /courses, the page of every course: German or English teachers
	//   de       the German course's home: German teachers
	//   en       the English course's home: English teachers, in Spanish or Portuguese
	//
	// Three readings, in this order: who it is for and what we ask (the
	// heading), what to do (one line), the terms (the small print) and the button.
	//
	// The words live here and not in the t() tables: one small table, read in
	// the page's own language. The picture is static/img/teachers_invite.webp
	// (Gemini, the site's picture-book style, on the paper colour of this band).
	import Icon from '$lib/icons/Icon.svelte';
	import { lang, type UiLang } from '$lib/i18n/lang.svelte';
	import { enHref, enLang } from '$lib/i18n/tes';
	import { track } from '$lib/services/analytics';
	import { onMount } from 'svelte';

	type Kind = 'general' | 'de' | 'en';
	let { kind }: { kind: Kind } = $props();

	type Words = { title: Record<Kind, string>; lead: string; note: string; cta: string };
	const WORDS: Record<UiLang, Words> = {
		en: {
			title: {
				general: 'Do you teach German or English? We’d love your help.',
				de: 'Do you teach German? We’d love your help.',
				en: 'Do you teach English? We’d love your help.'
			},
			lead: 'Look through our free books and the app, and tell us what you would correct or add.',
			note: 'This is a free project, so we cannot offer payment. Your ideas become part of the site, and your name joins the project’s collaborators, if you like.',
			cta: 'Get in touch'
		},
		es: {
			title: {
				general: '¿Enseñas alemán o inglés? Nos encantaría contar con tu ayuda.',
				de: '¿Enseñas alemán? Nos encantaría contar con tu ayuda.',
				en: '¿Enseñas inglés? Nos encantaría contar con tu ayuda.'
			},
			lead: 'Revisa nuestros libros gratuitos y la app, y cuéntanos qué corregirías o añadirías.',
			note: 'Es un proyecto gratuito, así que no podemos ofrecer un pago. Tus ideas pasan a formar parte del sitio y tu nombre se suma a los colaboradores del proyecto, si quieres.',
			cta: 'Escríbenos'
		},
		pt: {
			title: {
				general: 'Você ensina alemão ou inglês? Adoraríamos contar com a sua ajuda.',
				de: 'Você ensina alemão? Adoraríamos contar com a sua ajuda.',
				en: 'Você ensina inglês? Adoraríamos contar com a sua ajuda.'
			},
			lead: 'Dê uma olhada nos nossos livros gratuitos e no app, e conte o que você corrigiria ou acrescentaria.',
			note: 'É um projeto gratuito, por isso não podemos oferecer pagamento. Suas ideias passam a fazer parte do site e seu nome entra na lista de colaboradores do projeto, se você quiser.',
			cta: 'Fale conosco'
		},
		fr: {
			title: {
				general: 'Vous enseignez l’allemand ou l’anglais ? Votre aide serait précieuse.',
				de: 'Vous enseignez l’allemand ? Votre aide serait précieuse.',
				en: 'Vous enseignez l’anglais ? Votre aide serait précieuse.'
			},
			lead: 'Parcourez nos livres gratuits et l’appli, et dites-nous ce que vous corrigeriez ou ajouteriez.',
			note: 'C’est un projet gratuit : nous ne pouvons donc pas proposer de rémunération. Vos idées feront partie du site et votre nom rejoindra les collaborateurs du projet, si vous le souhaitez.',
			cta: 'Écrivez-nous'
		},
		tr: {
			title: {
				general: 'Almanca ya da İngilizce mi öğretiyorsunuz? Yardımınız bizi çok sevindirir.',
				de: 'Almanca mı öğretiyorsunuz? Yardımınız bizi çok sevindirir.',
				en: 'İngilizce mi öğretiyorsunuz? Yardımınız bizi çok sevindirir.'
			},
			lead: 'Ücretsiz kitaplarımıza ve uygulamaya göz atın; neyi düzeltir ya da eklerdiniz, bize yazın.',
			note: 'Bu ücretsiz bir proje, bu yüzden ücret öneremiyoruz. Fikirleriniz sitenin bir parçası olur; isterseniz adınız da projeye katkıda bulunanlar arasında yer alır.',
			cta: 'Bize yazın'
		},
		uk: {
			title: {
				general: 'Викладаєте німецьку чи англійську? Будемо раді вашій допомозі.',
				de: 'Викладаєте німецьку? Будемо раді вашій допомозі.',
				en: 'Викладаєте англійську? Будемо раді вашій допомозі.'
			},
			lead: 'Перегляньте наші безкоштовні книжки й застосунок і розкажіть, що б ви виправили чи додали.',
			note: 'Це безкоштовний проєкт, тому запропонувати оплату ми не можемо. Ваші ідеї стануть частиною сайту, а ваше ім’я, якщо захочете, з’явиться серед учасників проєкту.',
			cta: 'Напишіть нам'
		},
		ar: {
			title: {
				general: 'هل تدرّس الألمانية أو الإنجليزية؟ يسعدنا أن تساعدنا.',
				de: 'هل تدرّس الألمانية؟ يسعدنا أن تساعدنا.',
				en: 'هل تدرّس الإنجليزية؟ يسعدنا أن تساعدنا.'
			},
			lead: 'تصفّح كتبنا المجانية والتطبيق، وأخبرنا بما كنت ستصحّحه أو تضيفه.',
			note: 'هذا مشروع مجاني، لذلك لا نستطيع تقديم مقابل مادي. أفكارك ستصبح جزءًا من الموقع، وسيُضاف اسمك إلى المساهمين في المشروع إن أردت.',
			cta: 'راسلنا'
		}
	};

	// The English course is read in Spanish or Portuguese only; the other two
	// bands follow the site's language.
	const view = $derived<UiLang>(kind === 'en' ? enLang() : lang.current);
	const w = $derived(WORDS[view] ?? WORDS.en);
	const href = $derived(kind === 'en' ? enHref('/contact') : '/contact');

	// Two events, so the share of readers who answer can be read off:
	// teachers_call_seen, once per visit to the page, when half the band is on
	// screen, and teachers_call_click on the button. Both say which band
	// (from) and in which language it was read.
	let band = $state<HTMLElement>();
	onMount(() => {
		if (!band || !('IntersectionObserver' in window)) return;
		const seen = new IntersectionObserver(
			(entries) => {
				if (!entries.some((e) => e.isIntersecting)) return;
				seen.disconnect();
				track('teachers_call_seen', { from: kind, lang: view });
			},
			{ threshold: 0.5 }
		);
		seen.observe(band);
		return () => seen.disconnect();
	});
</script>

<aside bind:this={band} id="teachers" class="teachers" lang={view} aria-labelledby="teachers-title-{kind}">
	<div class="pic" aria-hidden="true">
		<img src="/img/teachers_invite.webp" alt="" width="512" height="384" loading="lazy" />
	</div>
	<div class="copy">
		<h2 id="teachers-title-{kind}">{w.title[kind]}</h2>
		<p class="lead">{w.lead}</p>
		<a class="go" {href} onclick={() => track('teachers_call_click', { from: kind, lang: view })}>
			{w.cta} <Icon name="arrowRight" size="1em" />
		</a>
		<p class="note">{w.note}</p>
	</div>
</aside>

<style>
	.teachers {
		display: grid;
		grid-template-columns: minmax(0, 19rem) minmax(0, 1fr);
		align-items: center;
		gap: 1.5rem 2.75rem;
		margin: var(--teachers-top, 5rem) 0 var(--teachers-bottom, 0);
		padding: 2rem 2.5rem;
		border: 1px solid var(--line, #e5e5e5);
		border-radius: var(--radius, 8px);
		/* The paper the picture is drawn on, so it has no edge. */
		background: #fbf5e4;
		color: var(--ink, #2a2a28);
		text-align: start;
		scroll-margin-top: 5rem;
	}

	/* The drawing has wide paper margins: shown larger than its box, they are cut off. */
	.pic {
		aspect-ratio: 5 / 4;
		overflow: hidden;
	}

	.pic img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(1.25);
	}

	/* First reading. */
	h2 {
		max-width: 26ch;
		margin: 0 0 0.7rem;
		color: var(--navy, #1f3a5f);
		font-size: var(--step-3);
		line-height: 1.12;
		text-wrap: balance;
	}

	/* Second reading. */
	.lead {
		max-width: 46ch;
		margin: 0 0 1.4rem;
		font-size: var(--step-1);
		line-height: 1.4;
	}

	.go {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		min-height: 3.2rem;
		padding: 0.85rem 1.7rem;
		border-radius: 6px;
		background: var(--accent-ink, #a24c26);
		color: #fff;
		font-size: var(--step-0);
		font-weight: 700;
		text-decoration: none;
		transition: transform var(--medium, 0.2s) var(--ease-out, ease-out);
	}

	.go:hover {
		background: var(--navy, #1f3a5f);
		color: #fff;
		text-decoration: none;
		transform: translateY(-2px);
	}

	.go:focus-visible {
		outline: 3px solid var(--navy, #1f3a5f);
		outline-offset: 3px;
	}

	/* Third reading. */
	.note {
		max-width: 58ch;
		margin: 1.1rem 0 0;
		color: var(--ink-muted, #6e6458);
		font-size: var(--step--1);
		line-height: 1.5;
	}

	@media (max-width: 50rem) {
		.teachers {
			grid-template-columns: minmax(0, 1fr);
			padding: 1.25rem 1.25rem 1.75rem;
			text-align: center;
		}
		.pic {
			width: min(100%, 17rem);
			margin-inline: auto;
		}
		h2,
		.lead,
		.note {
			margin-inline: auto;
		}
		.go {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.go {
			transition: none;
		}
		.go:hover {
			transform: none;
		}
	}

	@media print {
		.teachers {
			display: none;
		}
	}
</style>
