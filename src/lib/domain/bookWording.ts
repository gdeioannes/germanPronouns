// The words of a printed book (Book v2) that belong to the course it teaches,
// not to the engine that draws it. Book2.svelte, the chapter page in the app,
// the page codes and the audio ask this table, per course:
//
//   - `lang`: the language taught (the `de` fields of the book JSON);
//     `reader`: the language the explanations and glosses (`en` fields) are in;
//   - `L`: labels printed in the language taught ("Wusstest du?", "Did you know?");
//   - `R`: the reader-language texts of the page, by the English string the
//     German book gives to t(); a key the table lacks falls through to the
//     real t(), so the German course needs no entries at all;
//   - switches for what only makes sense for one language: article colours,
//     the newsletter band, the cities of the cover.
//
// Adding a course: add a wording below, register it in WORDINGS, and the
// tests (bookWording.test.ts) say which keys it still lacks.
import { t as realT, fill, type Vars } from '$lib/i18n/t';
import { lang } from '$lib/i18n/lang.svelte';
import { AR_BOOK } from '$lib/i18n/ar-english';
import { isolateLatin } from '$lib/i18n/bidi';

export interface Sitting {
	n: number;
	/** The day's name in the language taught. */
	de: string;
	/** The t() key of its gloss in the reader's language (see R). */
	en: string;
	parts: readonly string[];
}

export interface Labels {
	didYouKnow: string;
	/** The ruled-lines prompt label of a page in the language taught. */
	yourTurn: string;
	pageChallenge: string;
	codeWords: string;
	codeReading: string;
	codeCheck: string;
	transcript: string;
	wordsInAction: string;
	listen: string;
	speak: string;
	inApp: string;
	listenSpeakCan: string;
	grammar: string;
	extrasTitle: string;
	extrasCount: (n: number) => string;
	extraListen: string;
	extraRead: string;
	toRead: string;
	textQuestions: string;
	extraListenIntro: string;
	extraReadAfterIntro: string;
	extraQuestionsIntro: string;
	extraSummary: string;
	extraKey: string;
	myNotes: string;
	credits: string;
	miniCheck: string;
	pictureCheck: string;
	recall: string;
	/** The part names of the answer key, in page order (domain/book2 chapterExercises). */
	parts: { reading: string; grammar: string; document: string; practice: string; more: string };
	/** The chapter's word, for "Kapitel 3: Title" on the app's pages. */
	chapter: string;
	/** The app's chapter page: heading words. */
	words: string;
	practise: string;
	moreWords: string;
	moreWriting: string;
	/** The tabs of the chapter page, by part id. */
	partTitle: Record<string, string>;
	/** The demo quiz card on the app page: before, the word picked, after. */
	demo: [string, string, string];
}

export interface Imprint {
	lang: string;
	/** A line above the imprint while a course's books are new: this is a first version, still being improved. */
	notice?: string;
	title: string;
	rights: string;
	publisher: string;
	country: (c: string) => string;
	version: string;
	current: string;
	ai: string;
}

/** The reader-language lines only a book of long chapters prints (book2.ts Chapter.long: fourteen pages). */
export interface LongWording {
	/** How this book works: the chapters' page count. */
	pages: string;
	/** How this book works: where the translation of the reading is. */
	translation: string;
	/** How this book works: the practice pages. */
	practice: string;
	/** The second reading page's label. */
	after: string;
	/** A practice page's label; {pi} of {n}. */
	practise: string;
	/** The ruled lines of the last practice page. */
	wrong: string;
	/** The ruled lines under the reading's tasks: retell the story. */
	retell: string;
}

export interface BookWording {
	/** Lines for long chapters, in the reader's language (absent: the book has none). */
	long?: LongWording;
	course: string;
	/** The language taught, as a lang attribute. */
	lang: string;
	/** The reader's language. */
	reader: string;
	/** The locale the book's lines are read in (tool/gen-audio.mjs). */
	locale: string;
	/** Nouns carry der/die/das, coloured; the "three colours" paragraph. */
	articles: boolean;
	/** Every plural is printed whole ("pl. children"), not only when it is not an ending. */
	wholePlurals: boolean;
	/** The newsletter band, the Instagram page and the "don't stop here" page; otherwise ruled notes pages stand in. */
	newsletter: boolean;
	/** The box of grammar words on the how-it-works page of a book whose rules are in the language taught. */
	grammarBox: boolean;
	/** The chapter whose photo is the front cover, when the book names none. */
	coverChapter?: string;
	/** Places the chapters visit, in the order the cover lists them; found in each chapter's `world`. */
	cities: string[];
	/** The line of the how-it-works page that replaces the "three colours" paragraph. */
	note: { title: string; text: string };
	/** The shelf page where the editions of this course's books are listed (a site path). */
	shelf: string;
	/** The five days of a guided chapter; the German ones (domain/book2 SITTINGS) when left out. */
	sittings?: readonly Sitting[];
	L: Labels;
	imprint: Imprint;
	/** Picture check: its title and instruction (the answer is the word as authored). */
	pictureCheck: { title: string; instruction: string; articlesOnly: boolean };
	R: Record<string, string>;
}

const GERMAN: BookWording = {
	course: 'de_cert_a1',
	lang: 'de',
	reader: 'en',
	locale: 'de-DE',
	articles: true,
	wholePlurals: false,
	newsletter: true,
	grammarBox: true,
	coverChapter: 'markt',
	cities: ['Berlin', 'München', 'Hamburg', 'Köln', 'Frankfurt', 'Leipzig', 'Dresden', 'Freiburg', 'Münster', 'Nürnberg', 'Heidelberg', 'Ulm', 'Rügen', 'Stuttgart', 'Göttingen', 'Sylt', 'Rothenburg', 'Passau', 'Karlsruhe', 'Wiesbaden', 'Papenburg', 'Wittenberg', 'Essen', 'Wien', 'Zürich'],
	note: { title: '', text: '' },
	shelf: '/books',
	L: {
		didYouKnow: 'Wusstest du?',
		yourTurn: 'Schreib mit!',
		pageChallenge: 'Seiten-Challenge: Gold auf dieser Seite',
		codeWords: 'Wortkarten',
		codeReading: 'Hören, prüfen',
		codeCheck: 'Prüfen',
		transcript: 'Abschrift',
		wordsInAction: 'Wörter in Aktion',
		listen: 'Hören',
		speak: 'Sprechen',
		inApp: 'In der App',
		listenSpeakCan: 'Hören, sprechen, können',
		grammar: 'Grammatik',
		extrasTitle: 'Mehr lesen und hören',
		extrasCount: (n) => `${n} längere Texte mit Fragen`,
		extraListen: 'Mehr hören',
		extraRead: 'Mehr lesen',
		toRead: 'Zum Nachlesen',
		textQuestions: 'Fragen zum Text',
		extraListenIntro: 'Lies zuerst die Fragen. Scanne dann den Code und hör den Text zweimal. Kreuze beim zweiten Hören an. Den Text zum Nachlesen findest du auf der nächsten Seite.',
		extraReadAfterIntro: 'Lies den Text erst, nachdem du ihn gehört hast. Unterstreiche, was du beim Hören nicht verstanden hast.',
		extraQuestionsIntro: 'Kreuze an. Zu jeder Frage passt genau eine Antwort. Such die Stelle im Text und unterstreiche sie.',
		extraSummary: 'Fass den Text in wenigen Sätzen zusammen. Schreib dann einen Satz dazu, was du selbst darüber denkst.',
		extraKey: 'Mehr lesen und hören · Lösungen',
		myNotes: 'Meine Notizen',
		credits: 'Die Fotos · picture credits',
		miniCheck: 'Mini-Check',
		pictureCheck: 'Bilder-Check',
		recall: 'Weißt du noch?',
		parts: { reading: 'Lesen', grammar: 'Grammatik', document: 'Lesen im Alltag', practice: 'Übungen', more: 'Mehr' },
		chapter: 'Kapitel',
		words: 'Wörter zuerst',
		practise: 'Übungen',
		moreWords: 'Mehr Wörter',
		moreWriting: 'Mehr Wörter, Schreiben',
		partTitle: { woerter: 'Wörter', lesen: 'Lesen', 'grammatik-1': 'Grammatik 1', 'grammatik-2': 'Grammatik 2', alltag: 'Alltag', 'uebungen-1': 'Übungen 1', 'uebungen-2': 'Übungen 2', mehr: 'Mehr' },
		demo: ['Wie ', 'heißt', ' du?']
	},
	imprint: {
		lang: 'de',
		title: 'Impressum',
		rights: 'Alle Rechte vorbehalten, mit Ausnahme der Fotos, die unter ihren eigenen Lizenzen stehen (Bildnachweise hinten im Buch).',
		publisher: 'Herausgeber',
		country: (c) => (c === 'Germany' ? 'Deutschland' : c),
		version: 'Version',
		current: 'Die aktuelle Ausgabe liegt immer unter languagequiz.org/books.',
		ai: 'Texte und Übungen: Language Quiz, geschrieben mit KI-Unterstützung (Anthropic Claude). Abgebildete Dokumente wie Stundenplan, Anzeige oder Zeugnis sind, wo nicht anders genannt, für dieses Buch gesetzt; Personen und Firmen darin sind erfunden. Language Quiz ist unabhängig und nicht mit einem Prüfungsanbieter verbunden.'
	},
	pictureCheck: { title: 'Bilder-Check', instruction: '', articlesOnly: true },
	R: {}
};

/**
 * English for Spanish speakers (American English; explanations in Spanish).
 * Reader texts name no other language and no place outside the U.S.; no
 * exam provider is named anywhere.
 */
const ENGLISH: BookWording = {
	course: 'en_cert_a1',
	lang: 'en',
	reader: 'es',
	locale: 'en-US',
	articles: false,
	wholePlurals: true,
	newsletter: true,
	grammarBox: false,
	cities: ['New York', 'Los Angeles', 'Chicago', 'San Francisco', 'Boston', 'Seattle', 'Austin', 'Miami', 'Denver', 'Portland', 'New Orleans', 'Washington', 'Philadelphia', 'Nashville', 'Atlanta', 'San Diego', 'Honolulu', 'Las Vegas', 'Houston', 'Phoenix', 'Savannah', 'Minneapolis', 'Detroit', 'Pittsburgh', 'Albuquerque', 'Salt Lake City', 'Memphis', 'Baltimore'],
	note: {
		title: '¿A o an? · A or an?',
		text: 'Delante de un sonido de consonante se dice a (a book), delante de un sonido de vocal, an (an apple). Cuenta el sonido, no la letra: an hour, a university. Cuando oigas la palabra en el audio, fíjate en cuál de las dos suena.'
	},
	shelf: '/ingles',
	sittings: [
		{ n: 1, de: 'Words and story', en: 'words and story', parts: ['woerter', 'lesen'] },
		{ n: 2, de: 'Grammar 1', en: 'the first rule', parts: ['grammatik-1'] },
		{ n: 3, de: 'Grammar 2 and real life', en: 'the second rule, real life', parts: ['grammatik-2', 'alltag'] },
		{ n: 4, de: 'Practice', en: 'practice', parts: ['uebungen-1', 'uebungen-2'] },
		{ n: 5, de: 'Writing and review', en: 'writing and review', parts: ['mehr'] }
	],
	long: {
		pages: 'Todos los capítulos tienen las mismas catorce páginas, así siempre sabes dónde estás:',
		translation: 'La traducción está en la página de al lado: lee primero en inglés.',
		practice: 'Práctica, tres páginas.',
		after: 'Reading · después de leer',
		practise: 'Practice · práctica {pi} de {n}',
		wrong: 'Escribe correctamente, una vez cada una, las cosas que fallaste en estas páginas.',
		retell: 'Cuenta la historia con tus palabras, en inglés: cuatro o cinco frases, sin mirar el texto.'
	},
	L: {
		didYouKnow: 'Did you know?',
		yourTurn: 'Your turn!',
		pageChallenge: 'Page challenge: gold on this page',
		codeWords: 'Word cards',
		codeReading: 'Listen, check',
		codeCheck: 'Check',
		transcript: 'Transcript',
		wordsInAction: 'Words in action',
		listen: 'Listen',
		speak: 'Speak',
		inApp: 'In the app',
		listenSpeakCan: 'Listen, speak, I can',
		grammar: 'Grammar',
		extrasTitle: 'More reading and listening',
		extrasCount: (n) => `${n} textos más largos con preguntas`,
		extraListen: 'More listening',
		extraRead: 'More reading',
		toRead: 'To read afterwards',
		textQuestions: 'Questions about the text',
		extraListenIntro: 'Read the questions first. Then scan the code and listen to the text twice. Tick your answers the second time. You will find the text to read on the next page.',
		extraReadAfterIntro: 'Read the text only after you have heard it. Underline what you did not understand when you listened.',
		extraQuestionsIntro: 'Tick one answer for each question. Only one answer fits. Find the place in the text and underline it.',
		extraSummary: 'Sum up the text in a few sentences. Then write one sentence about what you think of it.',
		extraKey: 'More reading and listening · Answers',
		myNotes: 'My notes',
		credits: 'The photos · picture credits',
		miniCheck: 'Mini-check',
		pictureCheck: 'Picture check',
		recall: 'Do you remember?',
		parts: { reading: 'Reading', grammar: 'Grammar', document: 'Reading the real thing', practice: 'Practice', more: 'More' },
		chapter: 'Chapter',
		words: 'Words first',
		practise: 'Practice',
		moreWords: 'More words',
		moreWriting: 'More words, writing',
		partTitle: { woerter: 'Words', lesen: 'Reading', 'grammatik-1': 'Grammar 1', 'grammatik-2': 'Grammar 2', alltag: 'Everyday', 'uebungen-1': 'Practice 1', 'uebungen-2': 'Practice 2', mehr: 'More' },
		demo: ['What ', 'is', ' your name?']
	},
	imprint: {
		lang: 'es',
		notice: 'Versión 1, diciembre de 2026. Edición nueva, en revisión: descarga la más reciente antes de imprimir.',
		title: 'Aviso legal',
		rights: 'Todos los derechos reservados, salvo las fotos, que tienen sus propias licencias (los créditos de las imágenes están al final del libro).',
		publisher: 'Editor',
		country: (c) => (c === 'Germany' ? 'Alemania' : c),
		version: 'Versión',
		current: 'La edición más reciente está siempre en languagequiz.org/es/ingles.',
		ai: 'Textos y ejercicios: Language Quiz, escritos con apoyo de IA (Anthropic Claude). Los documentos que aparecen, como horarios, anuncios o certificados, están compuestos para este libro salvo que se indique otra cosa; las personas y empresas que aparecen son inventadas. Language Quiz es independiente y no está vinculado con ningún proveedor de exámenes.'
	},
	pictureCheck: {
		title: 'Picture check',
		instruction: 'Escribe la palabra en inglés de cada imagen. No mires la página de palabras.',
		articlesOnly: false
	},
	R: {
		// Words of the page in the pattern "English · español".
		'Schreib mit! · your turn': 'Your turn! · Ahora tú',
		'Auch hier · also here': 'Also here · también aquí',
		'Wörter zuerst · words first': 'Words first · palabras primero',
		'Lesen · reading': 'Reading · lectura',
		'Lesen im Alltag · reading the real thing': 'Reading the real thing · leer lo auténtico',
		'Übungen · practise {pi} of 2': 'Practice · práctica {pi} de 2',
		'Mehr Wörter · more words': 'More words · más palabras',
		'Sätze zum Mitnehmen · sentences to take away': 'Sentences to take away · frases para llevar',
		'Wiederholen · look back and write': 'Review · repasa y escribe',
		'Schreiben · write': 'Writing · escribe',
		'Kapitel-Check · your score': 'Chapter check · tus puntos',
		'Ich kann … · I can': 'I can … · yo puedo',
		'Meine Notizen · my notes': 'My notes · mis notas',
		'Bildwörterbuch · picture dictionary': 'Picture dictionary · diccionario con imágenes',
		'Lösungen · the key': 'Answers · las soluciones',
		'Notizen · notes': 'Notes · notas',
		'Tag {n} · day {n} of 5': 'Day {n} of 5 · día {n} de 5',
		'The app · die App': 'The app · la app',
		'Right!': 'Right!',
		'Language Quiz': 'Language Quiz',
		'· German for English speakers': '· Inglés para hispanohablantes',
		// The five days.
		'words and story': 'palabras e historia',
		'the first rule': 'la primera regla',
		'the second rule, real life': 'la segunda regla, la vida real',
		'practice': 'práctica',
		'writing and review': 'escritura y repaso',
		// Cover and back cover.
		'for complete beginners': 'para empezar desde cero',
		'German in {n} real places: the words pinned on the things, a story in each place, and the grammar the story needs.': 'Inglés en {n} lugares reales de Estados Unidos: las palabras sobre las cosas, una historia en cada lugar y la gramática que la historia necesita.',
		'German, one place at a time.': 'Inglés, un lugar a la vez.',
		// The newsletter and Instagram pages. The account's daily post is a German word: said as it is.
		"On Instagram we show first what's new: new books, new editions of this one, new exercises and texts on the site. And every day, one short bit of German that sticks.":
			'En Instagram mostramos primero lo nuevo: libros nuevos, nuevas ediciones de este, ejercicios y textos nuevos en el sitio.',
		'Got this from a friend? All twelve books, with audio:': '¿Te lo pasó alguien? Todos los libros de inglés, gratis:',
		'Scan the code with your phone camera.': 'Escanea el código con la cámara de tu celular.',
		'A word every day': 'Y un extra',
		'Short, funny, and you will not forget it.': 'La cuenta también enseña otro idioma: una palabra curiosa cada día.',
		'Geschafft! · You finished {level}': '¡Lo lograste! · Terminaste {level}',
		'Your German is just getting started. Every week we add something new, and all of it is free. One short email tells you what arrived.':
			'Tu inglés apenas empieza. Cada semana añadimos algo nuevo, y todo es gratis. Un correo breve te cuenta qué llegó.',
		'A Späti at midnight. A market in Munich. A flat in Prenzlauer Berg, Sunday cake at Oma’s, the fish market at five in the morning. Twelve chapters, twelve real places, and the German you need in each of them.': 'Un diner a medianoche, un mercado de agricultores, un autobús en la ciudad, una oficina de correos, un parque un sábado por la mañana. Cada capítulo es un lugar real de Estados Unidos y el inglés que necesitas en él.',
		'Every chapter opens on a photograph with the words pinned to the things, so the first German you learn is what you can see.': 'Cada capítulo empieza con una fotografía con las palabras sobre las cosas, así que el primer inglés que aprendes es lo que puedes ver.',
		'Real German.': 'Inglés real.',
		'A price board, a doorbell, a menu, a form at the Bürgeramt': 'Un cartel de precios, un timbre, un menú, un formulario de la oficina de correos',
		'the texts Germany actually prints, photographed and read.': 'los textos que realmente se imprimen en Estados Unidos, fotografiados y leídos.',
		'The whole course, A1 to C2, is free at languagequiz.org. This book is its paper half.': 'El curso completo es gratis en languagequiz.org. Este libro es su mitad en papel.',
		'Start free, at your level.': 'Empieza gratis, en tu nivel.',
		// How this book works.
		'Every chapter is one place:': 'Cada capítulo es un lugar:',
		'a market in Munich, a Späti at midnight, a flat in Berlin, the Bürgeramt': 'un diner, un mercado de agricultores, un apartamento, la oficina de correos',
		'A real place, with the words pinned on the things.': 'Un lugar real, con las palabras sobre las cosas.',
		'The rest of the chapter\'s words, with pictures. Cover the English, test yourself.': 'Las demás palabras del capítulo, con imágenes. Tapa el español y ponte a prueba.',
		'Maya, Lena and Max in the situation.': '{names} en la situación.',
		'The English is underneath, small.': 'La traducción al español está debajo, en pequeño.',
		'Two pages, two rules, a Mini-Check at the foot of each.': 'Dos páginas, dos reglas y un Mini-check al pie de cada una.',
		'A photographed sign, menu, form or board, as Germany prints it.': 'Un cartel, menú, formulario o tablón fotografiado, tal como se imprime en Estados Unidos.',
		'Say every German word out loud as you write it. The ruled lines at the foot of a page are yours: the sentences you want to keep, the mistakes you made twice.': 'Di en voz alta cada palabra en inglés mientras la escribes. Las líneas del pie de página son tuyas: las frases que quieres guardar y los errores que cometiste dos veces.',
		'Plurals.': 'Plurales.',
		'Under a noun, “pl. -e” is the ending its plural adds (der Tisch, die Tische). “pl. die Häuser” is the whole plural, where the word itself changes. Printing one chapter? Print the answer pages at the back too.': 'Debajo de un sustantivo, “pl. children” es el plural completo cuando la palabra cambia. Si no hay nada, el plural es regular: se añade -s o -es. “sin plural” significa que la palabra no se usa en plural. ¿Imprimes un solo capítulo? Imprime también las páginas de respuestas del final.',
		'The box at the foot of a page is a fact about Germany, not grammar. Skip it or read it; it is there because the place deserved it.': 'El recuadro al pie de la página es un dato sobre Estados Unidos, no gramática. Léelo o sáltalo; está ahí porque el lugar lo merecía.',
		'Every page says which day it belongs to. A day is about 20 minutes, with one new rule at most: stop there, even if you want more. Twelve chapters, five days each, and you are through in ten weeks.': 'Cada página dice a qué día pertenece. Un día dura unos 20 minutos y trae como máximo una regla nueva: para ahí, aunque quieras más. Cinco días por capítulo, y el libro avanza a tu ritmo.',
		// The app, and the page codes.
		'Every page of this book is also in the app: the same words, the same grammar, the same people, cut into small quizzes. Every answer is corrected at once, and you win medals. Scan a page code and choose App. Or open languagequiz.org, where a deck of cards picks quizzes from your book’s level every day.': 'Cada página de este libro también está en la app: las mismas palabras, la misma gramática, las mismas personas, en pequeños quizzes. Cada respuesta se corrige al instante y ganas medallas. Escanea el código de una página y elige App. O abre languagequiz.org, donde una baraja elige cada día quizzes de tu nivel.',
		// Words and chapter ends.
		'Write down every German word you can read on the photo, with its article if it is a noun.': 'Escribe cada palabra en inglés que puedas leer en la foto.',
		'Write three sentences of your own with the rule of this page. Use words from the word page.': 'Escribe tres frases propias con la regla de esta página. Usa palabras de la página de palabras.',
		'Done? Tick what you can. Check each page with its code, or with the answers on page {keyPage}. Circle what you got wrong and come back to it in a week.': '¿Listo? Marca lo que ya sabes hacer. Revisa cada página con su código o con las respuestas de la página {keyPage}. Rodea lo que hiciste mal y vuelve a ello en una semana.',
		'Word pictures: made with AI (Google Gemini) for Language Quiz. Diagrams and design: Language Quiz.': 'Imágenes de palabras: creadas con IA (Google Gemini) para Language Quiz. Diagramas y diseño: Language Quiz.',
		// Learn blocks and the app's chapter page.
		'In Germany': 'En Estados Unidos',
		'I thought of you: a free German book with audio, level {level}. No sign-up, nothing to pay.': 'Pensé en ti: un libro gratuito de inglés con audio, nivel {level}. Sin registro y sin pagar nada.',
		'English': 'Español',
		'Show the German': 'Mostrar el inglés',
		'The German for {time}': 'El inglés de {time}'
	}
};

/** The English course read in Brazilian Portuguese (você): same book, the reader texts in Portuguese. */
const ENGLISH_PT: BookWording = {
	...ENGLISH,
	reader: 'pt',
	note: {
		title: 'A ou an? · A or an?',
		text: 'Antes de um som de consoante se diz a (a book), antes de um som de vogal, an (an apple). Conta o som, não a letra: an hour, a university. Quando ouvir a palavra no áudio, repare em qual das duas soa.'
	},
	shelf: '/ingles',
	long: {
		pages: 'Todos os capítulos têm as mesmas catorze páginas, assim você sempre sabe onde está:',
		translation: 'A tradução está na página ao lado: leia primeiro em inglês.',
		practice: 'Prática, três páginas.',
		after: 'Reading · depois de ler',
		practise: 'Practice · prática {pi} de {n}',
		wrong: 'Escreva corretamente, uma vez cada, o que você errou nestas páginas.',
		retell: 'Conte a história com suas palavras, em inglês: quatro ou cinco frases, sem olhar o texto.'
	},
	L: { ...ENGLISH.L, extrasCount: (n) => `${n} textos mais longos com perguntas` },
	imprint: {
		lang: 'pt',
		notice: 'Versão 1, dezembro de 2026. Edição nova, em revisão: baixe a mais recente antes de imprimir.',
		title: 'Informações legais',
		rights: 'Todos os direitos reservados, exceto as fotos, que têm suas próprias licenças (os créditos das imagens estão no fim do livro).',
		publisher: 'Editor',
		country: (c) => (c === 'Germany' ? 'Alemanha' : c),
		version: 'Versão',
		current: 'A edição mais recente está sempre em languagequiz.org/pt/ingles.',
		ai: 'Textos e exercícios: Language Quiz, escritos com apoio de IA (Anthropic Claude). Os documentos que aparecem, como horários, anúncios ou certificados, foram compostos para este livro, salvo indicação em contrário; as pessoas e empresas que aparecem são inventadas. A Language Quiz é independente e não tem vínculo com nenhuma organização de exames.'
	},
	pictureCheck: {
		title: 'Picture check',
		instruction: 'Escreva a palavra em inglês de cada imagem. Não olhe a página de palavras.',
		articlesOnly: false
	},
	R: {
		'Schreib mit! · your turn': 'Your turn! · Agora é você',
		'Auch hier · also here': 'Also here · também aqui',
		'Wörter zuerst · words first': 'Words first · palavras primeiro',
		'Lesen · reading': 'Reading · leitura',
		'Lesen im Alltag · reading the real thing': 'Reading the real thing · ler o autêntico',
		'Übungen · practise {pi} of 2': 'Practice · prática {pi} de 2',
		'Mehr Wörter · more words': 'More words · mais palavras',
		'Sätze zum Mitnehmen · sentences to take away': 'Sentences to take away · frases para levar',
		'Wiederholen · look back and write': 'Review · revise e escreva',
		'Schreiben · write': 'Writing · escreva',
		'Kapitel-Check · your score': 'Chapter check · seus pontos',
		'Ich kann … · I can': 'I can … · eu consigo',
		'Meine Notizen · my notes': 'My notes · minhas anotações',
		'Bildwörterbuch · picture dictionary': 'Picture dictionary · dicionário com imagens',
		'Lösungen · the key': 'Answers · as respostas',
		'Notizen · notes': 'Notes · anotações',
		'Tag {n} · day {n} of 5': 'Day {n} of 5 · dia {n} de 5',
		'The app · die App': 'The app · o app',
		'Right!': 'Right!',
		'Language Quiz': 'Language Quiz',
		'· German for English speakers': '· Inglês para falantes de português',
		'words and story': 'palavras e história',
		'the first rule': 'a primeira regra',
		'the second rule, real life': 'a segunda regra, a vida real',
		'practice': 'prática',
		'writing and review': 'escrita e revisão',
		'for complete beginners': 'para começar do zero',
		'German in {n} real places: the words pinned on the things, a story in each place, and the grammar the story needs.': 'Inglês em {n} lugares reais dos Estados Unidos: as palavras sobre as coisas, uma história em cada lugar e a gramática de que a história precisa.',
		'German, one place at a time.': 'Inglês, um lugar de cada vez.',
		"On Instagram we show first what's new: new books, new editions of this one, new exercises and texts on the site. And every day, one short bit of German that sticks.":
			'No Instagram mostramos primeiro o que há de novo: livros novos, novas edições deste, exercícios e textos novos no site.',
		'Got this from a friend? All twelve books, with audio:': 'Recebeu de alguém? Todos os livros de inglês, grátis:',
		'Scan the code with your phone camera.': 'Escaneie o código com a câmera do seu celular.',
		'A word every day': 'E um extra',
		'Short, funny, and you will not forget it.': 'A conta também ensina outro idioma: uma palavra curiosa por dia.',
		'Geschafft! · You finished {level}': 'Conseguiu! · Você terminou o {level}',
		'Your German is just getting started. Every week we add something new, and all of it is free. One short email tells you what arrived.':
			'Seu inglês está só começando. Toda semana acrescentamos algo novo, e tudo é grátis. Um e-mail curto conta o que chegou.',
		'A Späti at midnight. A market in Munich. A flat in Prenzlauer Berg, Sunday cake at Oma’s, the fish market at five in the morning. Twelve chapters, twelve real places, and the German you need in each of them.': 'Um diner à meia-noite, uma feira de produtores, um ônibus na cidade, uma agência dos correios, um parque num sábado de manhã. Cada capítulo é um lugar real dos Estados Unidos e o inglês de que você precisa nele.',
		'Every chapter opens on a photograph with the words pinned to the things, so the first German you learn is what you can see.': 'Cada capítulo começa com uma fotografia com as palavras sobre as coisas: o primeiro inglês que você aprende é o que você vê.',
		'Real German.': 'Inglês real.',
		'A price board, a doorbell, a menu, a form at the Bürgeramt': 'Uma tabela de preços, uma campainha, um cardápio, um formulário dos correios',
		'the texts Germany actually prints, photographed and read.': 'os textos que de fato se imprimem nos Estados Unidos, fotografados e lidos.',
		'The whole course, A1 to C2, is free at languagequiz.org. This book is its paper half.': 'O curso completo é grátis em languagequiz.org. Este livro é a sua metade em papel.',
		'Start free, at your level.': 'Comece grátis, no seu nível.',
		'Every chapter is one place:': 'Cada capítulo é um lugar:',
		'a market in Munich, a Späti at midnight, a flat in Berlin, the Bürgeramt': 'um diner, uma feira de produtores, um apartamento, a agência dos correios',
		'A real place, with the words pinned on the things.': 'Um lugar real, com as palavras sobre as coisas.',
		'The rest of the chapter\'s words, with pictures. Cover the English, test yourself.': 'As outras palavras do capítulo, com imagens. Cubra o português e teste-se.',
		'Maya, Lena and Max in the situation.': '{names} na situação.',
		'The English is underneath, small.': 'A tradução em português está embaixo, em letra pequena.',
		'Two pages, two rules, a Mini-Check at the foot of each.': 'Duas páginas, duas regras e um Mini-check no pé de cada uma.',
		'A photographed sign, menu, form or board, as Germany prints it.': 'Uma placa, cardápio, formulário ou quadro fotografado, do jeito que se imprime nos Estados Unidos.',
		'Say every German word out loud as you write it. The ruled lines at the foot of a page are yours: the sentences you want to keep, the mistakes you made twice.': 'Diga em voz alta cada palavra em inglês enquanto a escreve. As linhas no pé da página são suas: as frases que você quer guardar e os erros que cometeu duas vezes.',
		'Plurals.': 'Plurais.',
		'Under a noun, “pl. -e” is the ending its plural adds (der Tisch, die Tische). “pl. die Häuser” is the whole plural, where the word itself changes. Printing one chapter? Print the answer pages at the back too.': 'Embaixo de um substantivo, “pl. children” é o plural completo quando a palavra muda. Se não houver nada, o plural é regular: acrescenta-se -s ou -es. “sem plural” significa que a palavra não se usa no plural. Vai imprimir um só capítulo? Imprima também as páginas de respostas do fim.',
		'The box at the foot of a page is a fact about Germany, not grammar. Skip it or read it; it is there because the place deserved it.': 'O quadro no pé da página é uma curiosidade sobre os Estados Unidos, não gramática. Leia ou pule; ele está ali porque o lugar merecia.',
		'Every page says which day it belongs to. A day is about 20 minutes, with one new rule at most: stop there, even if you want more. Twelve chapters, five days each, and you are through in ten weeks.': 'Cada página diz a que dia pertence. Um dia leva uns 20 minutos e traz no máximo uma regra nova: pare aí, mesmo que queira mais. Cinco dias por capítulo, e o livro avança no seu ritmo.',
		'Every page of this book is also in the app: the same words, the same grammar, the same people, cut into small quizzes. Every answer is corrected at once, and you win medals. Scan a page code and choose App. Or open languagequiz.org, where a deck of cards picks quizzes from your book’s level every day.': 'Cada página deste livro também está no app: as mesmas palavras, a mesma gramática, as mesmas pessoas, em pequenos quizzes. Cada resposta é corrigida na hora e você ganha medalhas. Escaneie o código de uma página e escolha App. Ou abra languagequiz.org, onde um baralho escolhe todo dia quizzes do seu nível.',
		'Write down every German word you can read on the photo, with its article if it is a noun.': 'Escreva cada palavra em inglês que você consegue ler na foto.',
		'Write three sentences of your own with the rule of this page. Use words from the word page.': 'Escreva três frases suas com a regra desta página. Use palavras da página de palavras.',
		'Done? Tick what you can. Check each page with its code, or with the answers on page {keyPage}. Circle what you got wrong and come back to it in a week.': 'Terminou? Marque o que você já consegue fazer. Confira cada página com o código dela ou com as respostas da página {keyPage}. Circule o que errou e volte a isso em uma semana.',
		'Word pictures: made with AI (Google Gemini) for Language Quiz. Diagrams and design: Language Quiz.': 'Imagens de palavras: criadas com IA (Google Gemini) para a Language Quiz. Diagramas e design: Language Quiz.',
		'In Germany': 'Nos Estados Unidos',
		'I thought of you: a free German book with audio, level {level}. No sign-up, nothing to pay.': 'Lembrei de você: um livro grátis de inglês com áudio, nível {level}. Sem cadastro e sem pagar nada.',
		'English': 'Português',
		'Show the German': 'Mostrar o inglês',
		'The German for {time}': 'O inglês de {time}'
	}
};

/**
 * The English course read in Arabic: the Portuguese wording's shape, every
 * line from AR_BOOK (tool/portuguese/ui/ar.json, by its path there: "note.title",
 * "R.<key>"), each English run isolated for right-to-left reading.
 */
function arabicWording(base: BookWording, lines: Record<string, string>): BookWording {
	// A line with a {placeholder} is isolated only once filled (readerT; Book2 for long.practise):
	// isolating "Day {n} of 5" before the number goes in splits the English run, and the digits flip.
	const line = (path: string, fallback: string) => {
		const s = lines[path] ?? fallback;
		return s.includes('{') ? s : isolateLatin(s);
	};
	const each = <T extends object>(prefix: string, o: T): T =>
		Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? line(`${prefix}.${k}`, v) : v])) as T;
	return {
		...base,
		reader: 'ar',
		note: each('note', base.note),
		long: base.long && each('long', base.long),
		L: { ...base.L, extrasCount: (n) => `${n} نصوص أطول مع أسئلة` },
		imprint: { ...each('imprint', base.imprint), lang: 'ar', country: (c) => (c === 'Germany' ? 'ألمانيا' : c) },
		pictureCheck: each('pictureCheck', base.pictureCheck),
		R: Object.fromEntries(Object.entries(base.R).map(([k, v]) => [k, line(`R.${k}`, v)]))
	};
}
const ENGLISH_AR: BookWording = arabicWording(ENGLISH_PT, AR_BOOK);

const WORDINGS: Record<string, BookWording> = { de_cert_a1: GERMAN, en_cert_a1: ENGLISH };

/** The wording of a course's books; an unknown course gets the German one (the engine's first customer). */
export const bookWording = (courseId: string | null | undefined): BookWording =>
	courseId === ENGLISH.course && lang.pt ? ENGLISH_PT : courseId === ENGLISH.course && lang.ar ? ENGLISH_AR : (WORDINGS[courseId ?? ''] ?? GERMAN);

/** Every course that prints books. */
export const bookCourses = (): string[] => Object.keys(WORDINGS);

/**
 * t() for a book page: the course's own reader text when its table has one,
 * otherwise the interface translation as ever. `{names}` is the book's cast.
 */
export function readerT(w: BookWording, names: string[] = []): (en: string, vars?: Vars) => string {
	if (!Object.keys(w.R).length) return realT;
	const cast = names.slice(0, 3).join(', ').replace(/, ([^,]*)$/, w.reader === 'pt' ? ' e $1' : w.reader === 'ar' ? ' و$1' : ' y $1');
	if (w.reader === 'ar') return (en, vars) => (en in w.R ? isolateLatin(fill(w.R[en], { names: cast, ...vars })) : realT(en, vars));
	return (en, vars) => (en in w.R ? fill(w.R[en], { names: cast, ...vars }) : realT(en, vars));
}

/** The key a Svelte component uses to find the wording of the book it is part of. */
export const BOOK_CTX = 'book-wording';
export interface BookCtx {
	w: BookWording;
	t: (en: string, vars?: Vars) => string;
}
