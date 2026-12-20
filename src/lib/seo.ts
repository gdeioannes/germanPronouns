// Everything a page needs to describe itself to search engines and social
// cards, in one place — so the canonical host, the organisation, the default
// image and the title shape can never drift between routes.

import type { Quiz, QuizType } from '$lib/content/types';
import { lang, type LocalLang } from '$lib/i18n/lang.svelte';
import { SEARCH_TOPICS } from '$lib/content/searchTopics';
import { learning } from '$lib/domain/learning';
import { tesk } from '$lib/i18n/tes';

export const SITE_URL = 'https://languagequiz.org';
export const SITE_NAME = 'Language Quiz';
export const DEFAULT_IMAGE = `${SITE_URL}/og/default.png`;
/** The English course's own card (Spanish), for its home and course pages. */
export const ENGLISH_IMAGE = `${SITE_URL}/og/default-en.png`;
/** Spanish; shown through tes() (Portuguese for a Portuguese reader). */
export const ENGLISH_IMAGE_ALT = tesk('Language Quiz: aprende inglés gratis, A1 a B2, con audio');
export const DEFAULT_IMAGE_ALT =
	'Language Quiz - learn German free, A1 to C2, with audio';

/**
 * The languages pages are written in. English is the bare site; the Turkish
 * and Arabic twins of the A1–A2 pages live under /tr/ and /ar/.
 */
export const DEFAULT_LANG = 'en';
export const LOCALES: Record<string, { ogLocale: string }> = {
	en: { ogLocale: 'en_GB' },
	tr: { ogLocale: 'tr_TR' },
	ar: { ogLocale: 'ar_AR' },
	uk: { ogLocale: 'uk_UA' },
	fr: { ogLocale: 'fr_FR' },
	es: { ogLocale: 'es_ES' },
	pt: { ogLocale: 'pt_BR' }
};

/** One translated twin of a page, for its hreflang link. */
export type Alternate = { lang: string; path: string };

/** The publisher, as schema.org wants it named on every page. */
export const ORGANIZATION = {
	'@type': 'Organization',
	name: SITE_NAME,
	url: SITE_URL,
	logo: `${SITE_URL}/icons/Icon-512.png`
} as const;

/** Absolute URL for a site path, the same form the sitemap lists. */
export function absoluteUrl(path: string): string {
	if (/^https?:/.test(path)) return path;
	return SITE_URL + (path.startsWith('/') ? path : `/${path}`);
}

/**
 * Cuts text to a meta-description length on a word boundary. Search results
 * show roughly 155 characters; anything longer is truncated mid-word by them.
 */
export function clip(text: string, max = 155): string {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (clean.length <= max) return clean;
	const cut = clean.slice(0, max - 1);
	const at = cut.lastIndexOf(' ');
	return `${(at > 60 ? cut.slice(0, at) : cut).replace(/[,;:.\s—–-]+$/, '')}…`;
}

/** The first sentence or two of a text, up to a description's length. */
export function lead(text: string, max = 155): string {
	const sentences = text.replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+/g) ?? [text];
	let out = '';
	for (const s of sentences) {
		if ((out + s).trim().length > max) break;
		out += s;
	}
	return out.trim() || clip(text, max);
}

/** "A1.1 · Artikel im Nominativ" → "Artikel im Nominativ". */
export function topicOf(title: string): string {
	return title.replace(/^[ABC][12](?:\.\d)?\s*·\s*/, '').trim();
}

/** The language an exercise teaches: English exercise ids start "en_". */
const taught = (quiz: { id: string }) => learning(quiz.id).name;

/** "A1.1" → "A1". */
export function cefrOf(level: string | undefined): string {
	return (level ?? '').slice(0, 2);
}

const KIND_LABEL: Record<QuizType, string> = {
	fillBlank: 'exercise',
	reading: 'reading exercise',
	listening: 'listening exercise',
	dictation: 'dictation',
	speakRepeat: 'pronunciation practice',
	speaking: 'speaking practice',
	writing: 'writing task',
	vocabulary: 'vocabulary flashcards',
	suchbild: 'vocabulary picture hunt'
};

/** The name schema.org's learningResourceType expects. */
const RESOURCE_TYPE: Record<QuizType, string> = {
	fillBlank: 'Exercise',
	reading: 'Reading exercise',
	listening: 'Listening exercise',
	dictation: 'Dictation',
	speakRepeat: 'Pronunciation exercise',
	speaking: 'Speaking exercise',
	writing: 'Writing exercise',
	vocabulary: 'Flashcards',
	suchbild: 'Picture vocabulary game'
};

/**
 * Search wording for the Turkish and Arabic pages. Written as people search
 * in each language, not translated word for word: Turkish learners look for
 * "konu anlatımı" (a topic explained), Arabic ones for «شرح» and «تمارين».
 * Each kind already names German, so a title reads "<topic> – <kind> A1".
 */
const LOCAL_SEO: Record<
	Exclude<LocalLang, 'pt'>,
	{ kind: Record<QuizType, string>; german: string; free: string; level: string; levelLine: (level: string, n: number) => string }
> = {
	tr: {
		kind: {
			fillBlank: 'Almanca konu anlatımı ve alıştırma',
			reading: 'Almanca okuma alıştırması',
			listening: 'Almanca dinleme alıştırması',
			dictation: 'Almanca dikte',
			speakRepeat: 'Almanca telaffuz alıştırması',
			speaking: 'Almanca konuşma alıştırması',
			writing: 'Almanca yazma alıştırması',
			vocabulary: 'Almanca kelime kartları',
			suchbild: 'resimli Almanca kelime oyunu'
		},
		german: 'Almanca',
		free: 'Türkçe açıklamalı, kurallar, örnekler ve seslendirmeyle, ücretsiz.',
		level: 'Almanca konu anlatımı ve alıştırmalar',
		levelLine: (level, n) => `Türkçe açıklamalı ${n} ücretsiz Almanca ${level} alıştırması, her cümle sesli.`
	},
	ar: {
		kind: {
			fillBlank: 'شرح وتمارين اللغة الألمانية',
			reading: 'تمرين قراءة بالألمانية',
			listening: 'تمرين استماع بالألمانية',
			dictation: 'إملاء بالألمانية',
			speakRepeat: 'تمرين نطق ألماني',
			speaking: 'تمرين محادثة بالألمانية',
			writing: 'تمرين كتابة بالألمانية',
			vocabulary: 'بطاقات مفردات ألمانية',
			suchbild: 'لعبة مفردات ألمانية بالصور'
		},
		german: 'الألمانية',
		free: 'بشرح عربي، مع القواعد والأمثلة والصوت، مجانًا.',
		level: 'شرح وتمارين اللغة الألمانية',
		levelLine: (level, n) => `${n} تمرينًا مجانيًا في الألمانية ${level} بشرح عربي، وكل جملة مسموعة.`
	},
	uk: {
		kind: {
			fillBlank: 'німецька граматика: пояснення і вправи',
			reading: 'вправа з читання німецькою',
			listening: 'вправа з аудіювання німецькою',
			dictation: 'диктант німецькою',
			speakRepeat: 'вправа з вимови німецькою',
			speaking: 'вправа з говоріння німецькою',
			writing: 'вправа з письма німецькою',
			vocabulary: 'картки з німецькими словами',
			suchbild: 'гра з німецькими словами в картинках'
		},
		german: 'німецька',
		free: 'З поясненнями українською, правилами, прикладами й аудіо, безкоштовно.',
		level: 'німецька мова: пояснення і вправи',
		levelLine: (level, n) => `${n} безкоштовних вправ з німецької ${level} з поясненнями українською, кожне речення з аудіо.`
	},
	fr: {
		kind: {
			fillBlank: 'grammaire allemande : cours et exercices',
			reading: 'exercice de lecture en allemand',
			listening: 'exercice de compréhension orale en allemand',
			dictation: 'dictée en allemand',
			speakRepeat: 'exercice de prononciation allemande',
			speaking: "exercice d'expression orale en allemand",
			writing: "exercice d'expression écrite en allemand",
			vocabulary: 'fiches de vocabulaire allemand',
			suchbild: 'jeu de vocabulaire allemand en images'
		},
		german: 'allemand',
		free: 'Expliqué en français, avec règles, exemples et audio, gratuit.',
		level: 'allemand : cours et exercices',
		levelLine: (level, n) => `${n} exercices d'allemand ${level} gratuits, expliqués en français, chaque phrase avec audio.`
	},
	es: {
		kind: {
			fillBlank: 'gramática alemana: explicación y ejercicios',
			reading: 'ejercicio de comprensión lectora en alemán',
			listening: 'ejercicio de comprensión auditiva en alemán',
			dictation: 'dictado en alemán',
			speakRepeat: 'ejercicio de pronunciación alemana',
			speaking: 'ejercicio de expresión oral en alemán',
			writing: 'ejercicio de expresión escrita en alemán',
			vocabulary: 'tarjetas de vocabulario alemán',
			suchbild: 'juego de vocabulario alemán con imágenes'
		},
		german: 'alemán',
		free: 'Explicado en español, con reglas, ejemplos y audio, gratis.',
		level: 'alemán: explicaciones y ejercicios',
		levelLine: (level, n) => `${n} ejercicios gratis de alemán ${level}, explicados en español, cada frase con audio.`
	}
};

/** The same words for the English course, which is read in Spanish, Portuguese and Arabic. */
const ENGLISH_SEO_ES: (typeof LOCAL_SEO)['es'] = {
	kind: {
		fillBlank: 'gramática inglesa: explicación y ejercicios',
		reading: 'ejercicio de comprensión lectora en inglés',
		listening: 'ejercicio de comprensión auditiva en inglés',
		dictation: 'dictado en inglés',
		speakRepeat: 'ejercicio de pronunciación inglesa',
		speaking: 'ejercicio de expresión oral en inglés',
		writing: 'ejercicio de expresión escrita en inglés',
		vocabulary: 'tarjetas de vocabulario inglés',
		suchbild: 'juego de vocabulario inglés con imágenes'
	},
	german: 'inglés',
	free: 'Explicado en español, con reglas, ejemplos y audio, gratis.',
	level: 'inglés: explicaciones y ejercicios',
	levelLine: (level, n) => `${n} ejercicios gratis de inglés ${level}, explicados en español, cada frase con audio.`
};

const ENGLISH_SEO_PT: (typeof LOCAL_SEO)['es'] = {
	kind: {
		fillBlank: 'gramática inglesa: explicação e exercícios',
		reading: 'exercício de leitura em inglês',
		listening: 'exercício de compreensão auditiva em inglês',
		dictation: 'ditado em inglês',
		speakRepeat: 'exercício de pronúncia em inglês',
		speaking: 'exercício de conversação em inglês',
		writing: 'exercício de redação em inglês',
		vocabulary: 'flashcards de vocabulário em inglês',
		suchbild: 'jogo de vocabulário em inglês com imagens'
	},
	german: 'inglês',
	free: 'Explicado em português, com regras, exemplos e áudio, grátis.',
	level: 'inglês: explicações e exercícios',
	levelLine: (level, n) => `${n} exercícios grátis de inglês ${level}, explicados em português, cada frase com áudio.`
};

const ENGLISH_SEO_AR: (typeof LOCAL_SEO)['es'] = {
	kind: {
		fillBlank: 'قواعد الإنجليزية: شرح وتمارين',
		reading: 'تمرين قراءة بالإنجليزية',
		listening: 'تمرين استماع بالإنجليزية',
		dictation: 'إملاء بالإنجليزية',
		speakRepeat: 'تمرين نطق إنجليزي',
		speaking: 'تمرين محادثة بالإنجليزية',
		writing: 'تمرين كتابة بالإنجليزية',
		vocabulary: 'بطاقات مفردات إنجليزية',
		suchbild: 'لعبة مفردات إنجليزية بالصور'
	},
	german: 'الإنجليزية',
	free: 'بشرح عربي، مع القواعد والأمثلة والصوت، مجانًا.',
	level: 'الإنجليزية: شرح وتمارين',
	levelLine: (level, n) => `${n} تمرينًا مجانيًا في الإنجليزية ${level}، بشرح عربي، وكل جملة مسموعة.`
};

/** The words for this page's course in the reader's language. */
const localWords = (l: LocalLang, id: string) =>
	learning(id).code === 'en' ? (l === 'pt' ? ENGLISH_SEO_PT : l === 'ar' ? ENGLISH_SEO_AR : ENGLISH_SEO_ES) : LOCAL_SEO[l === 'pt' ? 'es' : l];

/** "A1: " — French puts a narrow no-break space (U+202F) before the colon and semicolon, as fr.ts does. */
function levelLead(level: string, l: LocalLang | null): string {
	return l === 'fr' ? `${level} : ` : `${level}: `;
}

/** The level page's title and description in a second language, or null in English. */
export function localLevelSeo(title: string, level: string, canDo: string[] | undefined, n: number, courseId = '') {
	const l = lang.local;
	if (!l) return null;
	const words = localWords(l, courseId);
	const sep = l === 'ar' ? '؛ ' : l === 'fr' ? ' ; ' : '; ';
	return {
		title: titleWithSite(`${title} (${level}) – ${words.level}`),
		description: clip(`${canDo?.length ? `${levelLead(level, l)}${canDo.slice(0, 2).join(sep)}. ` : ''}${words.levelLine(level, n)}`)
	};
}

/**
 * A page title with the site name appended when it still fits: a result
 * shows about 60 characters, and what people searched for comes first.
 */
export function titleWithSite(title: string, max = 65): string {
	const full = `${title} | ${SITE_NAME}`;
	return full.length <= max ? full : title;
}

/**
 * Search title for an exercise: the topic first (what people type), then
 * level and kind. Kept near 60 characters, the width a result shows.
 */
export function quizTitle(quiz: Quiz): string {
	const topic = topicOf(quiz.title);
	const local = lang.local;
	if (local) {
		const level = quiz.type === 'vocabulary' ? (quiz.level ?? '') : cefrOf(quiz.level);
		const words = localWords(local, quiz.id);
		const kind = `${words.kind[quiz.type]} ${level}`.trim();
		const german = `${words.german} ${level}`.trim();
		const fits = [`${topic} – ${kind} | ${SITE_NAME}`, `${topic} – ${kind}`, `${topic} – ${german}`];
		return fits.find((t) => t.length <= 70) ?? shortenTopic(topic, german);
	}
	// There is a deck per sub-level, all called "Wortschatz": the sub-level is
	// what keeps the A1.1 and A1.2 decks from sharing one title.
	const level = quiz.type === 'vocabulary' ? (quiz.level ?? '') : cefrOf(quiz.level);
	const german = `${taught(quiz)} ${level}`.trim();
	const kind = `${german} ${KIND_LABEL[quiz.type]}`;
	// The A1–B2 drills lead with the English term people search for.
	const english = SEARCH_TOPICS[quiz.id];
	if (english) {
		const fits = [`${english} – ${kind} | ${SITE_NAME}`, `${english} – ${kind}`];
		return fits.find((t) => t.length <= 70) ?? `${english} – ${german}`;
	}
	// Longest first; a long topic sheds the site name, then the kind.
	const fits = [`${topic} – ${kind} | ${SITE_NAME}`, `${topic} – ${kind}`, `${topic} – ${german}`];
	return fits.find((t) => t.length <= 70) ?? shortenTopic(topic, german);
}

/**
 * A topic too long on its own ("Adverbialsätze II: konzessiv, konsekutiv, …")
 * keeps its head and as much of its list as fits, cut at a comma or space.
 */
function shortenTopic(topic: string, german: string): string {
	const room = 70 - ` – ${german}`.length - 1;
	const cut = topic.slice(0, room);
	const at = Math.max(cut.lastIndexOf(','), cut.lastIndexOf(' '));
	return `${(at > 20 ? cut.slice(0, at) : cut).replace(/[\s,:;–-]+$/, '')}… – ${german}`;
}

/** Meta description for an exercise, from the opening of its explanation. */
export function quizDescription(quiz: Quiz): string {
	const intro = quiz.help?.intro;
	const cefr = cefrOf(quiz.level);
	const local = lang.local;
	if (local) {
		const opening = intro
			? `${levelLead(cefr, local)}${lead(intro, 150)}`
			: `${localWords(local, quiz.id).kind[quiz.type]} ${levelLead(cefr, local)}${topicOf(quiz.title)}.`;
		if (opening.length >= 100) return clip(opening);
		const padded = `${opening} ${localWords(local, quiz.id).free}`.replace(/\s+/g, ' ');
		return padded.length <= 155 ? padded : clip(opening);
	}
	if (intro) {
		const opening = `${cefr}: ${lead(intro, 150)}`;
		// One short sentence is too thin for a result snippet: say what the page offers.
		if (opening.length >= 100) return clip(opening);
		// Padding is added whole or not at all: clipped, it would end "…examples and…".
		const padded = `${opening} Free ${KIND_LABEL[quiz.type]} with rules, examples and audio.`.replace(/\s+/g, ' ');
		return padded.length <= 155 ? padded : clip(opening);
	}
	return clip(
		`Free ${taught(quiz)} ${cefr} ${KIND_LABEL[quiz.type]}: ${topicOf(quiz.title)}. Rules, examples and audio, no sign-up.`
	);
}

/**
 * The share image for a page. One is drawn per CEFR level and per exercise
 * kind (tool/og-images.mjs writes them to static/og/), so a shared quiz link
 * previews as "A1 · Reading" rather than as the generic site card.
 */
export function shareImage(kind: 'level' | 'type' | 'words', key: string, courseId?: string): string {
	// The English course has its own level cards (level-en-a1-1.png), in Spanish.
	const own = kind === 'level' && courseId && learning(courseId).code === 'en' ? 'en-' : '';
	return `${SITE_URL}/og/${kind}-${own}${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: crumbs.map((c, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: c.name,
			item: absoluteUrl(c.path)
		}))
	};
}

/** The site itself, once, on the home page. */
export function websiteLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: SITE_NAME,
		// The other ways people type the name: it tells a search engine the
		// brand belongs to the home page, not to whichever page says it most.
		alternateName: ['LanguageQuiz', 'languagequiz.org'],
		description:
			'Free language courses with books and audio exercises: German A1–C2, explained in English and five other languages, and English A1–B2 for Spanish speakers.',
		url: SITE_URL,
		inLanguage: lang.current,
		publisher: ORGANIZATION
	};
}

/** A course, as the home page and the course page both describe it. */
/**
 * schema.org accessibility metadata (the W3C/DAISY vocabulary): what the
 * course does for screen readers, keyboards and learners who need more time.
 * Only claims what the app actually does — see the About page's
 * accessibility note, which says the same in prose.
 */
const ACCESSIBILITY = {
	accessibilityAPI: ['ARIA'],
	accessibilityControl: ['fullKeyboardControl', 'fullMouseControl', 'fullTouchControl'],
	accessibilityFeature: [
		'ARIA',
		'alternativeText',
		'displayTransformability',
		'readingOrder',
		'structuralNavigation',
		'timingControl'
	],
	accessibilityHazard: ['noFlashingHazard', 'noMotionSimulationHazard', 'noSoundHazard'],
	accessibilitySummary:
		'Aims at WCAG 2.2 AA. Works with a keyboard and screen readers: answers, corrections and results are announced, and German text is marked as German so it is read in a German voice. No time limits ("Wait for me" setting), optional text for listening exercises, reduced motion on request, and text that meets contrast guidelines.'
};

/** The same summary for the English course, whose pages are read in Spanish. */
const ACCESSIBILITY_SUMMARY_EN =
	'Busca cumplir WCAG 2.2 AA. Funciona con teclado y con lectores de pantalla: las respuestas, las correcciones y los resultados se anuncian, y el texto en inglés está marcado como inglés para que se lea con voz inglesa. Sin límites de tiempo (ajuste «Espérame»), texto opcional en los ejercicios de escucha, menos movimiento si se pide y texto con el contraste recomendado.';

/** Exercises built on audio: the text is the alternative a learner can switch on. */
const AUDIO_TYPES = new Set<QuizType>(['listening', 'dictation', 'speakRepeat']);

function accessibilityOf(type: QuizType | undefined, courseOrQuizId: string) {
	const audio = !!type && AUDIO_TYPES.has(type);
	const english = learning(courseOrQuizId).code === 'en';
	return {
		accessMode: audio ? ['textual', 'auditory', 'visual'] : ['textual', 'visual'],
		accessModeSufficient: audio
			? [
					{ '@type': 'ItemList', itemListElement: ['auditory', 'textual'], description: 'Audio with on-screen text' },
					{ '@type': 'ItemList', itemListElement: ['textual'], description: 'Text only, with "Show the text" switched on' }
				]
			: [{ '@type': 'ItemList', itemListElement: ['textual'], description: 'Text only' }],
		...ACCESSIBILITY,
		accessibilityFeature: audio
			? [...ACCESSIBILITY.accessibilityFeature, 'transcript']
			: ACCESSIBILITY.accessibilityFeature,
		accessibilitySummary: english ? ACCESSIBILITY_SUMMARY_EN : ACCESSIBILITY.accessibilitySummary
	};
}

export function courseLd(course: { id: string; name: string; tagline: string }, extra: object = {}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Course',
		name: course.name,
		description: course.tagline,
		url: absoluteUrl(`/course/${course.id}`),
		educationalLevel: course.id.startsWith('en_') ? 'CEFR A1–B2' : lang.limited ? 'CEFR A1–A2' : 'CEFR A1–C2',
		inLanguage: lang.current,
		teaches: learning(course.id).name,
		isAccessibleForFree: true,
		provider: ORGANIZATION,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', category: 'Free' },
		// The course as a whole includes listening, so it is described with audio.
		...accessibilityOf('listening', course.id),
		hasCourseInstance: {
			'@type': 'CourseInstance',
			courseMode: 'online',
			courseWorkload: 'PT10M'
		},
		...extra
	};
}

/**
 * An exercise: a LearningResource that is also a schema.org Quiz, since
 * every one of them is answered rather than just read.
 */
export function learningResourceLd(quiz: Quiz, path: string, courseName: string, coursePath: string) {
	const cefr = cefrOf(quiz.level);
	return {
		'@context': 'https://schema.org',
		'@type': ['LearningResource', 'Quiz'],
		name: topicOf(quiz.title),
		description: quizDescription(quiz),
		url: absoluteUrl(path),
		inLanguage: [lang.current, learning(quiz.id).code],
		learningResourceType: RESOURCE_TYPE[quiz.type],
		educationalLevel: cefr ? `CEFR ${cefr}` : undefined,
		teaches: topicOf(quiz.title),
		about: { '@type': 'Thing', name: `${taught(quiz)} language` },
		isAccessibleForFree: true,
		interactivityType: 'active',
		educationalUse: 'practice',
		...accessibilityOf(quiz.type, quiz.id),
		provider: ORGANIZATION,
		isPartOf: { '@type': 'Course', name: courseName, url: absoluteUrl(coursePath) }
	};
}

/** A dictionary entry (a noun or verb page) as a DefinedTerm. */
export function definedTermLd(term: {
	name: string;
	description: string;
	path: string;
	setPath: string;
	setName: string;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'DefinedTerm',
		name: term.name,
		description: term.description,
		url: absoluteUrl(term.path),
		inLanguage: 'de',
		inDefinedTermSet: {
			'@type': 'DefinedTermSet',
			name: term.setName,
			url: absoluteUrl(term.setPath)
		}
	};
}

/** What a "Schreib mir!" chat page needs to describe itself. */
export type ChatSeo = { id: string; name: string; level: string; goal: string; focus?: string };

/**
 * Search title for one chat: who and what first, then the level. The
 * game's own name goes last, as the part a searcher is least likely to type.
 */
export function chatTitle(chat: ChatSeo): string {
	const fits = [
		`Chat with ${chat.name} in German (${chat.level}) – Schreib mir! | ${SITE_NAME}`,
		`Chat with ${chat.name} in German (${chat.level}) – Schreib mir!`,
		`Chat with ${chat.name} in German (${chat.level})`
	];
	return fits.find((t) => t.length <= 70) ?? fits[fits.length - 1];
}

/**
 * Meta description for a chat: the goal is the hook, so it leads; the
 * level and how the game is played follow while they fit.
 */
export function chatDescription(chat: ChatSeo): string {
	const opening = `German ${chat.level} chat game. Your goal: ${chat.goal}`;
	const padded = `${opening} Build each answer from word tiles, free.`.replace(/\s+/g, ' ');
	return padded.length <= 155 ? padded : clip(opening);
}

/**
 * A browser game that teaches: a LearningResource that is also a Game, so
 * the play pages can surface for the game and for the German they drill.
 */
export function gameLd(game: { name: string; description: string; path: string; level?: string; teaches?: string }) {
	return {
		'@context': 'https://schema.org',
		'@type': ['LearningResource', 'Game'],
		name: game.name,
		description: game.description,
		url: absoluteUrl(game.path),
		inLanguage: ['en', 'de'],
		learningResourceType: 'Game',
		educationalLevel: game.level ? `CEFR ${cefrOf(game.level)}` : undefined,
		teaches: game.teaches ?? 'German',
		about: { '@type': 'Thing', name: 'German language' },
		isAccessibleForFree: true,
		interactivityType: 'active',
		educationalUse: 'practice',
		provider: ORGANIZATION
	};
}

/**
 * An annotated edition on the literature shelf: a Book whose free PDF is
 * the offer. `workExample` is this edition; the book itself is the author's.
 */
export function bookLd(book: {
	id: string;
	author: string;
	title: string;
	en: string;
	year: number;
	level: string;
	blurb: string;
	pdf: { href: string; pages: number };
	cover: string;
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Book',
		name: book.title,
		alternateName: book.en,
		author: { '@type': 'Person', name: book.author },
		datePublished: String(book.year),
		inLanguage: 'de',
		description: book.blurb,
		image: absoluteUrl(book.cover),
		url: absoluteUrl(`/literature#${book.id}`),
		educationalLevel: `CEFR ${book.level}`,
		isAccessibleForFree: true,
		workExample: {
			'@type': 'Book',
			name: `${book.title}, annotated for English speakers`,
			bookFormat: 'https://schema.org/EBook',
			inLanguage: ['de', 'en'],
			numberOfPages: book.pdf.pages,
			publisher: ORGANIZATION,
			isAccessibleForFree: true,
			encoding: { '@type': 'MediaObject', contentUrl: absoluteUrl(book.pdf.href), encodingFormat: 'application/pdf' },
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' }
		}
	};
}

/**
 * A book read online in stages: the Book, each stage a Chapter of it, so a
 * result can show the parts and a stage page is known to belong to the book.
 */
export function readingBookLd(
	book: { author: string; title: string; en: string; year: number; level: string; blurb: string; cover: string },
	path: string,
	stages: { name: string; path: string }[]
) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Book',
		name: book.title,
		alternateName: book.en,
		author: { '@type': 'Person', name: book.author },
		datePublished: String(book.year),
		inLanguage: 'de',
		description: book.blurb,
		image: absoluteUrl(book.cover),
		url: absoluteUrl(path),
		educationalLevel: `CEFR ${book.level}`,
		isAccessibleForFree: true,
		publisher: ORGANIZATION,
		hasPart: stages.map((s, i) => ({
			'@type': 'Chapter',
			position: i + 1,
			name: s.name,
			url: absoluteUrl(s.path)
		}))
	};
}

/** One reading stage of a book, as a Chapter that is also a learning resource. */
export function readingStageLd(stage: {
	name: string;
	description: string;
	path: string;
	position: number;
	level: string;
	words: number;
	book: { author: string; title: string; path: string };
}) {
	return {
		'@context': 'https://schema.org',
		'@type': ['Chapter', 'LearningResource'],
		name: stage.name,
		description: stage.description,
		url: absoluteUrl(stage.path),
		position: stage.position,
		inLanguage: ['de', 'en'],
		wordCount: stage.words,
		learningResourceType: 'Reading',
		educationalLevel: `CEFR ${stage.level}`,
		about: { '@type': 'Thing', name: 'German language' },
		isAccessibleForFree: true,
		author: { '@type': 'Person', name: stage.book.author },
		publisher: ORGANIZATION,
		isPartOf: { '@type': 'Book', name: stage.book.title, url: absoluteUrl(stage.book.path) }
	};
}

/**
 * The course's own books on /books: an ItemList whose items are the Books
 * themselves, each a free PDF of one level. This is what lets a search result
 * or an AI answer say "free German textbook, A1.1, PDF, 131 pages" and link
 * the file, rather than only knowing the page has a list.
 */
export function bookShelfLd(
	books: { level: string; sub: string; anchor: string; page?: string; pdf: string; cover: string; languages: string[]; name?: string }[],
	meta: { pages: number; edition: number; date: string; name: string; about?: string }
) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: meta.name,
		numberOfItems: books.length,
		itemListElement: books.map((b, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			item: {
				'@type': ['Book', 'LearningResource'],
				'@id': absoluteUrl(b.page ?? `/books#${b.anchor}`),
				name: b.name ?? `Deutsch ${b.level} · ${b.sub}`,
				url: absoluteUrl(b.page ?? `/books#${b.anchor}`),
				image: absoluteUrl(b.cover),
				bookFormat: 'https://schema.org/EBook',
				bookEdition: String(meta.edition),
				datePublished: meta.date,
				numberOfPages: meta.pages,
				inLanguage: b.languages,
				educationalLevel: `CEFR ${b.level}`,
				learningResourceType: 'Textbook',
				about: { '@type': 'Thing', name: meta.about ?? 'German language' },
				author: ORGANIZATION,
				publisher: ORGANIZATION,
				isAccessibleForFree: true,
				encoding: { '@type': 'MediaObject', contentUrl: absoluteUrl(b.pdf), encodingFormat: 'application/pdf' },
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' }
			}
		}))
	};
}

/** A page that lists things (stories, books): an ItemList of links. */
export function itemListLd(name: string, items: { name: string; path: string }[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name,
		itemListElement: items.map((it, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: it.name,
			url: absoluteUrl(it.path)
		}))
	};
}

