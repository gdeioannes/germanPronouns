// The app's changelog, newest first. Written for learners, not developers:
// each release is a short story of what changed for them, grouped under the
// day it shipped. The /changelog page renders this list, so adding a release
// here is all it takes to publish one.
//
// One list, two readers. An entry belongs to the German course unless it
// says otherwise (`course`): the English course's entries are written in
// Spanish and show on /es/ingles/novedades only; an entry about the whole
// site ('all': a feature every course gets) shows on both pages, in English
// on /changelog and, from its `es` text, in Spanish on the English one.

import { tk } from '$lib/i18n/t';

/** The English course (i18n/paths ENGLISH_COURSE), named here so the content has no path imports. */
const ENGLISH = 'en_cert_a1';

export type ChangelogEntry = {
  /** ISO date, used for <time datetime> and sorting. */
  date: string;
  /** A short release name. */
  title: string;
  /** What changed, one learner-facing sentence per item. */
  items: string[];
  /** Marks the big milestones so the page can set them apart. */
  highlight?: boolean;
  /** A page with more about this release, linked under its list. */
  link?: { href: string; label: string };
  /**
   * The one-line notice at the top of every page after this release
   * (ReleaseBanner.svelte): a short title and one specific sentence that
   * names what changed, so a reader knows whether it concerns their book.
   * Both go through t(): add them to tr/ar/uk/fr/es. Without it the banner
   * falls back to its generic line.
   */
  banner?: { title: string; text: string };
  /**
   * Whose release it is. Left out: the German course's (every entry before
   * the second course). 'en_cert_a1': the English course's own, written in
   * Spanish (title, items, link, banner). 'all': the whole site's.
   */
  course?: 'en_cert_a1' | 'all';
  /** A whole-site entry in Spanish, for the English course's page; without it the entry stays off that page. */
  es?: { title: string; items: string[]; link?: { href: string; label: string } };
  /**
   * An English-course or whole-site entry in Portuguese, for the English
   * course's page as Portuguese readers see it; without it the entry stays
   * off their page (they joined after the Spanish-only history).
   */
  pt?: { title: string; items: string[]; link?: { href: string; label: string }; banner?: { title: string; text: string } };
  /** The same in Arabic, for the English course's page as Arabic readers see it (they joined in December 2026). */
  ar?: { title: string; items: string[]; link?: { href: string; label: string }; banner?: { title: string; text: string } };
};

/** The languages the English course's page is read in (i18n/paths ENGLISH_LANGS). */
type EnglishReader = 'es' | 'pt' | 'ar';

/** What the German course's page shows: everything but the English course's own releases. */
export const germanChangelog = (): ChangelogEntry[] => changelog.filter((e) => e.course !== ENGLISH);

/**
 * What the English course's page shows, in Spanish: its own releases, and
 * the whole site's that carry a Spanish text. In Portuguese or Arabic: every
 * entry that carries a text in that language.
 */
export function englishChangelog(l: EnglishReader = 'es'): ChangelogEntry[] {
  const out: ChangelogEntry[] = [];
  for (const e of changelog) {
    if (l !== 'es') {
      const own = e[l];
      if ((e.course === ENGLISH || e.course === 'all') && own) out.push({ ...e, ...own, banner: own.banner });
    } else if (e.course === ENGLISH) out.push(e);
    else if (e.course === 'all' && e.es) out.push({ ...e, title: e.es.title, items: e.es.items, link: e.es.link, banner: undefined });
  }
  return out;
}

/** The English course's newest release with a banner line: the notice at the top of its pages. */
export const englishBannerRelease = (l: EnglishReader = 'es'): ChangelogEntry | undefined => englishChangelog(l).find((e) => e.banner);

/** The newest release that brought its own banner line, if any. */
export const bannerRelease = (): ChangelogEntry | undefined => germanChangelog().find((e) => e.banner);

export const changelog: ChangelogEntry[] = [
  {
    date: "2027-01-01",
    title: "New year, new books: all twelve redesigned and rewritten",
    highlight: true,
    items: [
      "All twelve German books, A1.1 to C2.2, start the year as a new edition. Every chapter now has twelve pages in the same order: a photo of the place, the same photo with its words pinned on, a story, two grammar pages, a real document, three pages of practice, a words page, a writing page and a page to close the chapter.",
      "1,870 new exercises for pen and paper, about thirteen in every chapter: build sentences from word tiles, find the mistake, fill a table, read a chat, label the photo, solve a crossword, write about yourself. The first line of many exercises is already solved in blue handwriting, so you see how it works before you start.",
      "A new look: white paper, navy ink and one yellow highlighter. der, die and das keep their blue, red and green, and no other colour competes with them. The new design is also made to be easier and cheaper to print: white pages with little colour use less ink.",
      "Where a practice page has room left, a box called “Meine Fehler” collects the sentences you got wrong. Write them again correctly and read them aloud the next day.",
      "Every chapter ends with a score you add up yourself: two Mini-Checks, a picture check of the chapter's words and “Weißt du noch?” with questions from earlier chapters. One line tells you whether to go on or what to repeat.",
      "The A1 and A2 books come in six languages as before: English, Turkish, Arabic, Ukrainian, French and Spanish. From B1 on the books explain in German. All of them are still free PDFs with no sign-up.",
      "The codes on the pages open the same audio and exercises as before. “Read online” on the site still shows the previous layout for now: the PDF is the new book.",
      "In the middle of a printed older book? Keep going: the edition before this one stays free to download, on each book's page under “Previous edition”. To know which one you have, look at the bottom of any page: the edition is printed there (“Ed. 7”, for example). The new books carry it on the cover and on every page too.",
      "The chapter pages in the app now show each exercise with the number printed in the new book. Where the edition before had another number, it stands small under it (“Ed. 7: 2”), so you find your exercise with either printout. Before release, a program followed every code in the new books to its target: 6,139 codes in 32 books.",
      "How it was made: written and laid out with AI (Claude Fable 5.2). Every book was then read twice by a second AI reviewer (Claude Sonnet) and every page was checked for layout, in every language. No human proofreader has read these editions: if you find a mistake, please tell us.",
    ],
    link: { href: "/books", label: "All twelve books" },
    banner: { title: "New year, new books", text: "All twelve German books have a new edition: a new design and 1,870 new exercises for pen and paper." },
  },
  {
    date: "2027-01-01",
    course: "all",
    title: "Every book chapter has its own conversation",
    items: [
      "The speaking box of a book chapter sends you to an exercise where you copy a prompt into your own AI assistant and talk. Until now several chapters of one book shared one exercise, so the prompt was word for word the same: in the A2.1 book, chapters 3, 5, 6, 7 and 11 all began with your weekend.",
      "Now each of these chapters has a conversation of its own, about the chapter's place and its grammar: 117 conversations in the twelve German books, A1.1 to C2.2.",
      "On the speaking exercise you see a new row, “Book chapter”. Tap your chapter and the prompt changes to that chapter's conversation.",
      "The codes printed in your book still work. They open the exercise as before, and you pick your chapter there.",
      "Thank you to the learner who asked about this on Instagram.",
      "How it was done: by AI (Claude Fable 5.2).",
    ],
    es: {
      title: "Cada capítulo del libro tiene su propia conversación",
      items: [
        "El recuadro de hablar de un capítulo del libro te lleva a un ejercicio donde copias una petición en tu propio asistente de IA y hablas. Hasta ahora varios capítulos de un mismo libro compartían un solo ejercicio, así que la petición era la misma, palabra por palabra.",
        "Ahora cada uno de esos capítulos tiene su propia conversación, sobre el lugar del capítulo y su gramática: 81 conversaciones en los ocho libros de inglés, de A1.1 a B2.2.",
        "En el ejercicio de hablar ves una fila nueva, «Capítulo del libro». Toca tu capítulo y la petición cambia a la conversación de ese capítulo.",
        "Los códigos impresos en tu libro siguen funcionando. Abren el ejercicio como antes, y allí eliges tu capítulo.",
        "Además se revisó cada enlace de una página del libro a su ejercicio, y se corrigieron los títulos y las notas que nombraban otra tarea. Los libros de A1.1 a B2.1 están reimpresos como edición nueva, en español, portugués y árabe.",
        "Cómo se hizo: con IA (Claude Fable 5.2).",
      ],
    },
    pt: {
      title: "Cada capítulo do livro tem a sua própria conversa",
      items: [
        "O quadro de fala de um capítulo do livro leva você a um exercício em que você copia um pedido para o seu próprio assistente de IA e fala. Até agora vários capítulos de um mesmo livro dividiam um só exercício, então o pedido era o mesmo, palavra por palavra.",
        "Agora cada um desses capítulos tem a sua própria conversa, sobre o lugar do capítulo e a sua gramática: 81 conversas nos oito livros de inglês, do A1.1 ao B2.2.",
        "No exercício de fala você vê uma linha nova, “Capítulo do livro”. Toque no seu capítulo e o pedido muda para a conversa daquele capítulo.",
        "Os códigos impressos no seu livro continuam funcionando. Eles abrem o exercício como antes, e ali você escolhe o seu capítulo.",
        "Além disso, cada link de uma página do livro para o seu exercício foi conferido, e os títulos e as notas que indicavam outra tarefa foram corrigidos. Os livros do A1.1 ao B2.1 foram reimpressos como nova edição, em espanhol, português e árabe.",
        "Como foi feito: com IA (Claude Fable 5.2).",
      ],
    },
    ar: {
      title: "لكل فصل في الكتاب محادثته الخاصة",
      items: [
        "مربع التحدث في فصل الكتاب يأخذك إلى تمرين تنسخ فيه طلبًا إلى مساعد الذكاء الاصطناعي الخاص بك ثم تتحدث. حتى الآن كانت عدة فصول من الكتاب نفسه تشترك في تمرين واحد، فكان الطلب هو نفسه كلمة بكلمة.",
        "الآن لكل فصل من هذه الفصول محادثته الخاصة، عن مكان الفصل وقواعده: 81 محادثة في كتب الإنجليزية الثمانية، من A1.1 إلى B2.2.",
        "في تمرين التحدث ترى صفًّا جديدًا، «فصل الكتاب». اضغط على فصلك فيتغير الطلب إلى محادثة ذلك الفصل.",
        "الرموز المطبوعة في كتابك ما زالت تعمل. تفتح التمرين كما من قبل، وهناك تختار فصلك.",
        "كذلك روجع كل رابط من صفحة الكتاب إلى تمرينها، وصُحّحت العناوين والملاحظات التي كانت تشير إلى مهمة أخرى. أُعيدت طباعة الكتب من A1.1 إلى B2.1 في طبعة جديدة، بالإسبانية والبرتغالية والعربية.",
        "كيف تم ذلك: بالذكاء الاصطناعي (Claude Fable 5.2).",
      ],
    },
  },
  {
    date: "2026-12-29",
    course: "all",
    title: "Writing corrections that say why",
    items: [
      "In a writing exercise you copy a correction request into your own AI assistant. That request is new. Every fix now comes with its reason in a few words, so you see why “mit den Freund” has to be “mit dem Freund”, and not only that it does.",
      "The score now comes in three parts: Task (40 points), Accuracy (40 points) and Variety (20 points). You see where the points went, and the app adds them up itself instead of trusting the assistant's sum.",
      "A longer text gets more corrections: 4 at A1, rising to 8 at C1 and C2. Before, it was 4 at every level.",
      "The app now checks each fix against your text. A correction that quotes words you never wrote is left out, and it is not saved to your list of things to work on.",
      "How it was done: by AI (Claude Fable 5.2).",
    ],
    es: {
      title: "Correcciones de escritura que dicen por qué",
      items: [
        "En un ejercicio de escritura copias una petición de corrección en tu propio asistente de IA. Esa petición es nueva. Cada corrección trae ahora su razón en pocas palabras, así ves por qué «she go» tiene que ser «she goes», y no solo que es así.",
        "La puntuación viene ahora en tres partes: Tarea (40 puntos), Precisión (40 puntos) y Variedad (20 puntos). Ves adónde se fueron los puntos, y la aplicación los suma ella misma en lugar de fiarse de la suma del asistente.",
        "Un texto más largo recibe más correcciones: 4 en A1, y hasta 8 en C1 y C2. Antes eran 4 en todos los niveles.",
        "La aplicación comprueba ahora cada corrección con tu texto. Una corrección que cita palabras que nunca escribiste se deja fuera y no se guarda en tu lista de cosas por trabajar.",
        "Cómo se hizo: con IA (Claude Fable 5.2).",
      ],
    },
    pt: {
      title: "Correções de escrita que dizem o porquê",
      items: [
        "Em um exercício de escrita você copia um pedido de correção para o seu próprio assistente de IA. Esse pedido é novo. Cada correção agora vem com o motivo em poucas palavras, então você vê por que “she go” tem que ser “she goes”, e não só que é assim.",
        "A nota agora vem em três partes: Tarefa (40 pontos), Precisão (40 pontos) e Variedade (20 pontos). Você vê para onde foram os pontos, e o aplicativo soma tudo sozinho em vez de confiar na soma do assistente.",
        "Um texto mais longo recebe mais correções: 4 no A1, chegando a 8 no C1 e no C2. Antes eram 4 em todos os níveis.",
        "O aplicativo agora confere cada correção com o seu texto. Uma correção que cita palavras que você nunca escreveu fica de fora e não é salva na sua lista de pontos para trabalhar.",
        "Como foi feito: com IA (Claude Fable 5.2).",
      ],
    },
    ar: {
      title: "تصحيحات كتابة تقول السبب",
      items: [
        "في تمرين الكتابة تنسخ طلب تصحيح إلى مساعد الذكاء الاصطناعي الخاص بك. هذا الطلب جديد. كل تصحيح يأتي الآن مع سببه في كلمات قليلة، فترى لماذا يجب أن تصير «she go» «she goes»، لا أنها خطأ فقط.",
        "الدرجة تأتي الآن في ثلاثة أجزاء: المهمة (40 نقطة) والدقة (40 نقطة) والتنوّع (20 نقطة). ترى أين ذهبت النقاط، والتطبيق يجمعها بنفسه بدلًا من الاعتماد على جمع المساعد.",
        "النص الأطول يحصل على تصحيحات أكثر: 4 في A1، وتصل إلى 8 في C1 وC2. قبل ذلك كانت 4 في كل المستويات.",
        "التطبيق يقارن الآن كل تصحيح بنصك. التصحيح الذي يقتبس كلمات لم تكتبها يُترك جانبًا ولا يُحفظ في قائمة ما تعمل عليه.",
        "كيف صُنعت: بمساعدة الذكاء الاصطناعي (Claude Fable 5.2).",
      ],
    },
  },
  {
    date: "2026-12-29",
    title: "From a book straight into practice, and a matching game for countries",
    items: [
      "On the pages of the books A1.1 to A2.2, the button beside the download now says “Try the first exercise · 2 min”. It opens an exercise of that book’s level that starts with a game, with nothing to read first. After a download, the panel offers the same exercise under chapter 1.",
      "“Länder, Sprachen & Nationalitäten” (A1.1) now starts with a matching game: eight countries, each beside its German name. Pair them again, then the questions begin.",
      "Why: in December most people who took a book never opened an exercise, and half of those who opened one left before the first answer. The exercises that start with a game are finished far more often.",
    ],
  },
  {
    date: "2026-12-29",
    course: "en_cert_a1",
    title: "Del libro al primer ejercicio, en un toque",
    items: [
      "En las páginas de los libros A1.1 a B2.1, el botón junto a la descarga ahora dice «Prueba el primer ejercicio · 2 min». Abre un ejercicio del nivel de ese libro que empieza con un juego de parejas, sin nada que leer antes.",
      "Después de una descarga, el panel ofrece el mismo ejercicio debajo del capítulo 1.",
    ],
    pt: {
      title: "Do livro ao primeiro exercício, em um toque",
      items: [
        "Nas páginas dos livros A1.1 a B2.1, o botão ao lado do download agora diz “Experimente o primeiro exercício · 2 min”. Ele abre um exercício do nível daquele livro que começa com um jogo de pares, sem nada para ler antes.",
        "Depois de um download, o painel oferece o mesmo exercício embaixo do capítulo 1.",
      ],
    },
    ar: {
      title: "من الكتاب إلى التمرين الأول بنقرة واحدة",
      items: [
        "في صفحات الكتب من A1.1 إلى B2.1، صار الزر الذي بجانب التنزيل يقول «جرّب التمرين الأول · دقيقتان». يفتح تمرينًا من مستوى ذلك الكتاب يبدأ بلعبة مطابقة، من دون أي شيء تقرؤه قبله.",
        "بعد التنزيل، تعرض اللوحة التمرين نفسه تحت الفصل الأول.",
      ],
    },
  },
  {
    date: "2026-12-29",
    course: "en_cert_a1",
    title: "Libros B1: cada palabra tiene su dibujo",
    items: [
      "En los libros B1.1 y B1.2, todas las palabras de la página de palabras de cada capítulo tienen ahora una tarjeta con dibujo. Antes, 254 palabras salían solo en una lista de texto debajo de las tarjetas: casi una de cada tres.",
      "Hay 228 dibujos nuevos. Muchas son ideas y no cosas, así que cada una tiene una escena pequeña: un pescador que abre mucho los brazos con un pez diminuto para «exaggeration», un eslabón roto en una cadena para «weakness», una persona que mira el tren que se va para «regret».",
      "Los dos libros se imprimieron otra vez: es la 2.ª edición, en español, portugués y árabe. Si descargaste el PDF antes, vuelve a descargarlo.",
      "Cómo se hizo: con IA. Las descripciones las escribió Claude Fable 5.2 y los dibujos los hizo un modelo de imágenes (Gemini). Se miró cada dibujo y se repitieron los que salieron mal.",
    ],
    pt: {
      title: "Livros B1: cada palavra tem o seu desenho",
      items: [
        "Nos livros B1.1 e B1.2, todas as palavras da página de palavras de cada capítulo agora têm um cartão com desenho. Antes, 254 palavras apareciam só em uma lista de texto embaixo dos cartões: quase uma em cada três.",
        "São 228 desenhos novos. Muitas são ideias e não coisas, então cada uma tem uma cena pequena: um pescador que abre bem os braços com um peixe minúsculo para “exaggeration”, um elo quebrado em uma corrente para “weakness”, uma pessoa que olha o trem indo embora para “regret”.",
        "Os dois livros foram impressos de novo: é a 2.ª edição, em espanhol, português e árabe. Se você baixou o PDF antes, baixe de novo.",
        "Como foi feito: com IA. As descrições foram escritas pelo Claude Fable 5.2 e os desenhos foram feitos por um modelo de imagens (Gemini). Cada desenho foi conferido e os que saíram ruins foram refeitos.",
      ],
    },
    ar: {
      title: "كتابا B1: لكل كلمة رسمتها",
      items: [
        "في كتابَي B1.1 وB1.2، صار لكل كلمة في صفحة الكلمات من كل فصل بطاقة مصوّرة. قبل ذلك كانت 254 كلمة تظهر في قائمة نصية فقط تحت البطاقات: نحو كلمة من كل ثلاث.",
        "هناك 228 رسمة جديدة. كثير من هذه الكلمات أفكار لا أشياء، فلكل واحدة مشهد صغير: صيّاد يفتح ذراعيه واسعًا ومعه سمكة صغيرة جدًا لكلمة «exaggeration»، وحلقة مكسورة في سلسلة لكلمة «weakness»، وشخص ينظر إلى قطار يغادر من دونه لكلمة «regret».",
        "طُبع الكتابان من جديد: هذه الطبعة الثانية، بالإسبانية والبرتغالية والعربية. إذا كنت قد نزّلت ملف PDF من قبل فنزّله مرة أخرى.",
        "كيف صُنعت: بمساعدة الذكاء الاصطناعي. كتب Claude Fable 5.2 الأوصاف، ورسم الصور نموذج للصور (Gemini). فُحصت كل رسمة وأُعيد رسم ما لم يخرج جيدًا.",
      ],
    },
  },
  {
    date: "2026-12-20",
    course: "all",
    title: "Print just the chapter you need",
    items: [
      "The Print button in a book now asks what you want on paper: the chapter you are looking at, a few chapters you tick, or the whole book. One chapter is about a dozen pages instead of well over a hundred, so this week's lesson no longer costs a whole ink cartridge.",
      "The pages come out exactly as they are in the book, with the same page numbers and the same page codes, so the answers at the back and the app still match. Tick “Add the answers” and the right answers page prints with the chapter.",
      "Printing on both sides of the paper? One tick puts a blank page first, so the big photo and its words still face each other when you staple the sheets.",
      "On a computer, every chapter's page in the app has a new “Print this chapter” button that takes you straight there.",
      "How it was done: by AI (Claude Fable 5.2).",
    ],
    es: {
      title: "Imprime solo el capítulo que necesitas",
      items: [
        "El botón Imprimir de un libro ahora pregunta qué quieres en papel: el capítulo que estás viendo, algunos capítulos que marcas o el libro entero. Un capítulo son alrededor de una docena de páginas en lugar de mucho más de cien, así que la lección de esta semana ya no cuesta un cartucho de tinta completo.",
        "Las páginas salen exactamente como están en el libro, con los mismos números de página y los mismos códigos de página, así que las soluciones del final y la aplicación siguen coincidiendo. Marca «Añadir las soluciones» y la página de soluciones correcta se imprime con el capítulo.",
        "¿Imprimes por las dos caras del papel? Una casilla pone una página en blanco al principio, para que la foto grande y sus palabras sigan quedando una frente a la otra cuando engrapas las hojas.",
        "En una computadora, la página de cada capítulo en la aplicación tiene un botón nuevo, «Imprimir este capítulo», que te lleva directo allí.",
        "Cómo se hizo: con IA (Claude Fable 5.2).",
      ],
    },
    pt: {
      title: "Imprima só o capítulo de que você precisa",
      items: [
        "O botão Imprimir de um livro agora pergunta o que você quer no papel: o capítulo que você está vendo, alguns capítulos que você marca ou o livro inteiro. Um capítulo tem cerca de uma dúzia de páginas em vez de bem mais de cem, então a lição desta semana não custa mais um cartucho de tinta inteiro.",
        "As páginas saem exatamente como estão no livro, com os mesmos números de página e os mesmos códigos de página, então as respostas do final e o aplicativo continuam batendo. Marque “Incluir as respostas” e a página de respostas certa é impressa junto com o capítulo.",
        "Vai imprimir nos dois lados do papel? Uma caixinha coloca uma página em branco no começo, para que a foto grande e as palavras dela continuem frente a frente quando você grampear as folhas.",
        "No computador, a página de cada capítulo no aplicativo tem um botão novo, “Imprimir este capítulo”, que leva você direto para lá.",
        "Como foi feito: com IA (Claude Fable 5.2).",
      ],
    },
    ar: {
      title: "اطبع الفصل الذي تحتاجه فقط",
      items: [
        "زر الطباعة في الكتاب يسألك الآن ماذا تريد على الورق: الفصل الذي تنظر إليه، أو بعض الفصول التي تختارها، أو الكتاب كله. الفصل الواحد نحو اثنتي عشرة صفحة بدلًا من أكثر من مئة بكثير، فلم يعد درس هذا الأسبوع يكلّفك خرطوشة حبر كاملة.",
        "تخرج الصفحات تمامًا كما هي في الكتاب، بأرقام الصفحات نفسها ورموز الصفحات نفسها، فتبقى الإجابات في آخر الكتاب والتطبيق متطابقة معها. ضع علامة على «أضف الإجابات» فتُطبع صفحة الإجابات الصحيحة مع الفصل.",
        "هل تطبع على وجهَي الورقة؟ علامة واحدة تضع صفحة فارغة في البداية، فتبقى الصورة الكبيرة وكلماتها متقابلتين عندما تثبّت الأوراق بالدبّاسة.",
        "على الحاسوب، في صفحة كل فصل في التطبيق زر جديد، «اطبع هذا الفصل»، يأخذك إلى هناك مباشرة.",
        "كيف صُنعت: بمساعدة الذكاء الاصطناعي (Claude Fable 5.2).",
      ],
    },
  },
  {
    date: "2026-12-20",
    course: "all",
    title: "Two-sided printing that works like the book",
    items: [
      "Printing a chapter on both sides of the paper is now a clear choice in the Print panel, “One side” or “Both sides”, instead of a small tick box at the bottom that was easy to miss.",
      "With both sides, the first sheet is a title page instead of a blank one: the chapter’s name and pages, and where to find the same pages in the app. It is mostly white paper with grey type, so it costs very little ink, and it makes a cover when you staple the chapter.",
      "Thanks to it, the big photo that opens each chapter and its words land on facing pages, the way they are in the book.",
      "The panel also says what to set in your printer’s window: two-sided, flipped on the long edge. Flipped on the short edge, every back page comes out upside down.",
      "How it was done: by AI (Claude Opus 5.5).",
    ],
    es: {
      title: "Imprimir por las dos caras, como en el libro",
      items: [
        "Imprimir un capítulo por las dos caras del papel ahora es una elección clara en el panel Imprimir, «Por una cara» o «Por las dos caras», en lugar de una casilla pequeña al final que era fácil pasar por alto.",
        "Por las dos caras, la primera hoja es una portada en lugar de una página en blanco: el nombre y las páginas del capítulo, y dónde encontrar las mismas páginas en la aplicación. Es casi todo papel blanco con letra gris, así que gasta muy poca tinta, y sirve de tapa cuando engrapas el capítulo.",
        "Gracias a ella, la foto grande que abre cada capítulo y sus palabras quedan en páginas enfrentadas, como en el libro.",
        "El panel también dice qué elegir en la ventana de tu impresora: doble cara, dando la vuelta por el borde largo. Si le das la vuelta por el borde corto, cada página de atrás sale al revés.",
        "Cómo se hizo: con IA (Claude Opus 5.5).",
      ],
    },
    pt: {
      title: "Impressão frente e verso, como no livro",
      items: [
        "Imprimir um capítulo nos dois lados do papel agora é uma escolha clara no painel Imprimir, “Em um lado” ou “Nos dois lados”, em vez de uma caixinha pequena no final que era fácil de não ver.",
        "Nos dois lados, a primeira folha é uma capa em vez de uma página em branco: o nome e as páginas do capítulo, e onde achar as mesmas páginas no aplicativo. É quase toda papel branco com letra cinza, então gasta pouquíssima tinta, e serve de capa quando você grampeia o capítulo.",
        "Graças a ela, a foto grande que abre cada capítulo e as palavras dela ficam em páginas frente a frente, como no livro.",
        "O painel também diz o que escolher na janela da sua impressora: frente e verso, virando pela borda longa. Virando pela borda curta, cada página de trás sai de cabeça para baixo.",
        "Como foi feito: com IA (Claude Opus 5.5).",
      ],
    },
    ar: {
      title: "طباعة على الوجهين كما في الكتاب",
      items: [
        "صارت طباعة فصل على وجهَي الورقة خيارًا واضحًا في لوحة الطباعة، «على وجه واحد» أو «على الوجهين»، بدلًا من مربع صغير في الأسفل كان من السهل ألا تراه.",
        "عند الطباعة على الوجهين تكون الورقة الأولى صفحة عنوان بدلًا من صفحة فارغة: اسم الفصل وصفحاته، وأين تجد الصفحات نفسها في التطبيق. معظمها ورق أبيض وحروف رمادية، فلا تستهلك إلا القليل جدًا من الحبر، وتصلح غلافًا عندما تثبّت أوراق الفصل بالدبّاسة.",
        "بفضلها تقع الصورة الكبيرة التي يبدأ بها كل فصل وكلماتها على صفحتين متقابلتين، كما في الكتاب.",
        "وتقول اللوحة أيضًا ماذا تختار في نافذة الطابعة: الطباعة على الوجهين، مع القلب على الحافة الطويلة. إذا قلبت على الحافة القصيرة خرجت كل صفحة خلفية مقلوبة.",
        "كيف صُنعت: بمساعدة الذكاء الاصطناعي (Claude Opus 5.5).",
      ],
    },
  },
  {
    date: "2026-12-20",
    course: "en_cert_a1",
    title: "B2 revisado línea por línea: ejercicios, libros y audio",
    items: [
      "Leímos otra vez todo el nivel B2, en la aplicación y en los dos libros, y corregimos lo que encontramos: unas 140 correcciones en los ejercicios y unas 450 en los libros.",
      "Lo más frecuente: preguntas en las que cabían dos respuestas, la respuesta correcta siempre en el mismo lugar, ejercicios de los libros que repetían palabra por palabra los ejemplos de la página de gramática (ahora llevan frases nuevas) y explicaciones que no coincidían con el ejercicio.",
      "El español es ahora más neutro: «extrañar» en lugar de «echar de menos», «rápido» en lugar de «deprisa», «carro» en lugar de «auto».",
      "Los datos de las historias verdaderas se comprobaron de nuevo. Se corrigieron tres: el año de la carta de Gideon (1962), una frase sobre Seattle después del incendio y otra sobre los primeros carros eléctricos. Se quitaron dos cifras que no pudimos confirmar.",
      "Los libros B2.1 y B2.2 salen en 2.ª edición con estas correcciones, y ahora todas sus palabras y frases tienen audio.",
      "Cómo se hizo: con IA (Claude Fable 5.2).",
    ],
    pt: {
      title: "B2 revisado linha por linha: exercícios, livros e áudio",
      items: [
        "Lemos de novo todo o nível B2, no aplicativo e nos dois livros, e corrigimos o que encontramos: cerca de 140 correções nos exercícios e cerca de 450 nos livros.",
        "O mais frequente: perguntas em que cabiam duas respostas, a resposta certa sempre no mesmo lugar, exercícios dos livros que repetiam palavra por palavra os exemplos da página de gramática (agora trazem frases novas) e explicações que não combinavam com o exercício.",
        "A versão em português também foi lida inteira, linha por linha: cerca de 400 correções. Tiramos palavras que tinham ficado em espanhol («Hoy», «Escucha»), trocamos formas de Portugal por formas do Brasil («se diz» em vez de «diz-se») e corrigimos traduções de palavras. Os títulos dos exercícios do B2 agora aparecem em português.",
        "Os dados das histórias verdadeiras foram conferidos de novo. Três foram corrigidos: o ano da carta de Gideon (1962), uma frase sobre Seattle depois do incêndio e outra sobre os primeiros carros elétricos. Tiramos dois números que não conseguimos confirmar.",
        "Os livros B2.1 e B2.2 saem em 2.ª edição com essas correções, e agora todas as palavras e frases deles têm áudio.",
        "Como foi feito: com IA (Claude Fable 5.2).",
      ],
    },
  },
  {
    date: "2026-12-20",
    course: "en_cert_a1",
    title: "El curso de inglés, ahora en árabe",
    highlight: true,
    items: [
      "Desde hoy, el curso entero también se explica en árabe, en languagequiz.org/ar/ingles: los 346 ejercicios de A1.1 a B2.2, cada lección y los ocho libros en PDF, gratis.",
      "No es el curso en español traducido: está pensado para quien habla árabe. Donde el español compara con el español, el árabe compara con el árabe: el verbo to be que la frase árabe no necesita, a y an, it para las cosas, el adjetivo delante del sustantivo.",
      "La lección de los falsos amigos se escribió de nuevo: ya no trata de palabras que se parecen al español, sino de las trampas de quien habla árabe, como مكتبة, que en árabe es a la vez library y bookstore.",
      "Cada frase se comparó con el inglés original, unas 16.000, para que «she» no se convierta en «él» ni un pasado en presente.",
      "El árabe se lee de derecha a izquierda y el inglés al revés: en los libros y en la aplicación, las frases en inglés guardan ahora su orden y su puntuación.",
      "El árabe se leyó tres veces. La tercera lectura, nivel por nivel, corrigió unas 900 líneas más: personas cambiadas (she convertido en «tú»), glosas equivocadas y afirmaciones falsas sobre el árabe.",
      "Al leerlo aparecieron errores del curso original, ya corregidos en español, portugués y árabe: en A1.1, dos frases de los posesivos pedían la respuesta equivocada (ahora «Tom has a sister. ____ sister is Eva.»); dos explicaciones nombraban otra palabra; una regla de as if llevaba un ejemplo que no la seguía. Los libros A2.1 y B2.1 salen en nueva edición con dos correcciones pequeñas.",
      "Cómo se hizo: con IA (Claude Opus 5.5).",
    ],
    pt: {
      title: "O curso de inglês, agora em árabe",
      items: [
        "A partir de hoje, o curso inteiro também é explicado em árabe, em languagequiz.org/ar/ingles: os 346 exercícios do A1.1 ao B2.2, cada lição e os oito livros em PDF, de graça.",
        "Não é o curso em espanhol traduzido: ele foi pensado para quem fala árabe. Onde o espanhol compara com o espanhol, o árabe compara com o árabe: o verbo to be de que a frase árabe não precisa, a e an, it para as coisas, o adjetivo antes do substantivo.",
        "A lição dos falsos amigos foi escrita de novo: não trata mais de palavras parecidas com o espanhol, e sim das armadilhas de quem fala árabe, como مكتبة, que em árabe é ao mesmo tempo library e bookstore.",
        "Cada frase foi comparada com o inglês original, cerca de 16.000, para que «she» não vire «ele» nem um passado vire presente.",
        "O árabe se lê da direita para a esquerda e o inglês ao contrário: nos livros e no aplicativo, as frases em inglês agora mantêm a ordem e a pontuação.",
        "O árabe foi lido três vezes. A terceira leitura, nível por nível, corrigiu cerca de 900 linhas a mais: pessoas trocadas (she virando «você»), traduções de palavras erradas e afirmações falsas sobre o árabe.",
        "Nessa leitura apareceram erros do curso original, já corrigidos em espanhol, português e árabe: no A1.1, duas frases dos possessivos pediam a resposta errada (agora «Tom has a sister. ____ sister is Eva.»); duas explicações citavam outra palavra; uma regra de as if trazia um exemplo que não a seguia. Os livros A2.1 e B2.1 saem em nova edição com duas correções pequenas.",
        "Como foi feito: com IA (Claude Opus 5.5).",
      ],
    },
    ar: {
      title: "الإنجليزية الآن بشرح عربي، من A1 إلى B2",
      items: [
        "من اليوم، الدورة كلها مشروحة بالعربية: 346 تمرينًا من A1.1 إلى B2.2، وكل درس، والكتب الثمانية بصيغة PDF، مجانًا وبلا حساب.",
        "لم ننقل الشرح من الإسبانية كما هو، بل كتبناه للناطق بالعربية: الفعل to be الذي لا تحتاجه الجملة العربية، وa وan، وit للأشياء، والصفة التي تأتي قبل الاسم.",
        "درس الكلمات المتشابهة كُتب من جديد حول الكلمات التي تُربك الناطق بالعربية، مثل «مكتبة» التي تعني library وbookstore معًا.",
        "قارنّا كل جملة بأصلها الإنجليزي، نحو 16,000 جملة، حتى لا تصير she «هو» ولا يتحوّل الماضي إلى حاضر. وقُرئ الشرح العربي ثلاث مرات، وصحّحت القراءة الثالثة نحو 900 سطر.",
        "العربية تُكتب من اليمين والإنجليزية من اليسار: في الكتب وفي التطبيق تحافظ الجمل الإنجليزية الآن على ترتيبها وعلامات ترقيمها.",
        "كل جملة إنجليزية مسموعة بصوت طبيعي.",
        "كيف صُنعت: بمساعدة الذكاء الاصطناعي (Claude Opus 5.5).",
      ],
      link: { href: "/ar/ingles/libros", label: "الكتب الثمانية" },
      banner: { title: "جديد: الدورة بالعربية", text: "دورة الإنجليزية كلها، من A1 إلى B2، والكتب الثمانية، صارت مشروحة بالعربية." },
    },
  },
  {
    date: "2026-12-19",
    course: "en_cert_a1",
    title: "Nivel B2: dos niveles nuevos y sus libros",
    highlight: true,
    items: [
      "El curso llega a B2 con dos niveles nuevos y 81 ejercicios: B2.1 «Turning points» (cambios, trabajo, dinero, salud y ciudades) y B2.2 «Ideas and arguments» (ciencia, noticias, la ley y el debate). El curso tiene ahora 346 ejercicios, de A1.1 a B2.2.",
      "B2.1 enseña el past perfect continuous, lo que ibas a hacer (was going to, was about to), los mixed conditionals, it's time y would rather, needn't have y was supposed to, be bound to, la pasiva de «se dice que», las participle clauses y formas como seem to have done.",
      "B2.2 enseña las cleft sentences (What I need is…), la inversión (Never have I…), el énfasis, las relativas formales (whom, whose, in which), los verbos para contar lo que dijo otro, las palabras de prudencia (arguably, it seems), el registro formal y las diferencias entre el inglés americano y el británico.",
      "Las lecturas y las escuchas cuentan historias verdaderas: el Pony Express, el río que Chicago hizo correr al revés, el año sin verano, el Dust Bowl, el puente de Tacoma que se cayó con el viento, el engaño de la Luna de 1835, el diccionario de Webster y el lago Mono.",
      "Dos libros nuevos, gratis en PDF: B2.1 «Turning Points» y B2.2 «Ideas and Arguments», 198 páginas cada uno, con una tarjeta ilustrada para cada palabra. Ya son ocho libros, de A1.1 a B2.2.",
      "La prueba de nivel llega ahora hasta B2.",
      "Cómo se hizo: con IA (Claude Opus 5.5).",
    ],
    pt: {
      title: "Nível B2: dois níveis novos e seus livros",
      items: [
        "O curso chega ao B2 com dois níveis novos e 81 exercícios: B2.1 «Turning points» (mudanças, trabalho, dinheiro, saúde e cidades) e B2.2 «Ideas and arguments» (ciência, notícias, a lei e o debate). O curso tem agora 346 exercícios, do A1.1 ao B2.2.",
        "O B2.1 ensina o past perfect continuous, o que você ia fazer (was going to, was about to), os mixed conditionals, it's time e would rather, needn't have e was supposed to, be bound to, a passiva de «dizem que», as participle clauses e formas como seem to have done.",
        "O B2.2 ensina as cleft sentences (What I need is…), a inversão (Never have I…), a ênfase, as relativas formais (whom, whose, in which), os verbos para contar o que outra pessoa disse, as palavras de cautela (arguably, it seems), o registro formal e as diferenças entre o inglês americano e o britânico.",
        "As leituras e os áudios contam histórias verdadeiras: o Pony Express, o rio que Chicago fez correr ao contrário, o ano sem verão, o Dust Bowl, a ponte de Tacoma que caiu com o vento, a farsa da Lua de 1835, o dicionário de Webster e o lago Mono.",
        "Quatro livros novos em português, grátis em PDF: B1.1, B1.2, B2.1 e B2.2, com 198 páginas cada um. Agora são oito livros, do A1.1 ao B2.2.",
        "O teste de nível agora vai até o B2.",
        "Como foi feito: com IA (Claude Opus 5.5).",
      ],
    },
  },
  {
    date: "2026-12-19",
    course: "all",
    title: "The matching game fits on one screen",
    items: [
      "The matching game now shows at most 8 pairs at a time, so the whole board fits on the screen and you no longer scroll up and down to find a partner.",
      "An exercise with 9 words still plays all of them: when you clear the board, the next one starts with the word that was left out.",
      "How it was done: by AI (Claude Opus 5.5).",
    ],
    es: {
      title: "El juego de parejas cabe en una pantalla",
      items: [
        "El juego de parejas muestra ahora como máximo 8 parejas a la vez, así que todo el tablero cabe en la pantalla y ya no tienes que subir y bajar para encontrar una pareja.",
        "Un ejercicio con 9 palabras sigue usándolas todas: cuando completas el tablero, el siguiente empieza con la palabra que había quedado fuera.",
        "Cómo se hizo: con IA (Claude Opus 5.5).",
      ],
    },
    pt: {
      title: "O jogo de pares cabe numa tela",
      items: [
        "O jogo de pares agora mostra no máximo 8 pares de cada vez, então o tabuleiro inteiro cabe na tela e você não precisa mais subir e descer para achar um par.",
        "Um exercício com 9 palavras continua usando todas: quando você completa o tabuleiro, o próximo começa com a palavra que tinha ficado de fora.",
        "Como foi feito: com IA (Claude Opus 5.5).",
      ],
    },
  },
  {
    date: "2026-12-17",
    course: "all",
    title: "The book opens on the page you need",
    items: [
      "The small “Book · ch. 3” label on an exercise now opens the page of the book that explains what you are practising. Until now it took the first page of the chapter that mentioned the exercise, often the photo page with the words: the modal verbs opened there, not on their grammar page. Some exercises even opened the wrong chapter.",
      "The page opens at a size you can read, on a phone too. When the exercise belongs to one part of the page, that part stays outlined, and “Back to the exercise” stays at the top while you read.",
      "On a phone, all the pages of a chapter on the App side are now on the screen at once. You no longer slide the row sideways to find the next one.",
      "How it was done: by AI (Claude Opus 5.5). A script followed all 735 links, and every one reaches its page: 276 mark the exact part, the others open the page from the top. It was tried at phone and computer sizes, not yet on a real phone.",
    ],
    es: {
      title: "El libro se abre en la página que necesitas",
      items: [
        "La pequeña etiqueta «Libro · cap. 3» de un ejercicio abre ahora la página del libro que explica lo que estás practicando. Hasta ahora abría la primera página del capítulo que mencionaba el ejercicio, muchas veces la página con la foto y las palabras: «a, an, the» se abría ahí y no en su página de gramática. Algunos ejercicios abrían incluso el capítulo equivocado.",
        "La página se abre en un tamaño que se puede leer, también en el teléfono. Cuando el ejercicio corresponde a una parte de la página, esa parte queda marcada con un borde, y «Volver al ejercicio» sigue arriba mientras lees.",
        "En el teléfono, todas las páginas de un capítulo en el lado de la App caben ahora en la pantalla. Ya no tienes que deslizar la fila hacia un lado para encontrar la siguiente.",
        "Cómo se hizo: con IA (Claude Opus 5.5). Un programa siguió los 735 enlaces y todos llegan a su página: 276 marcan la parte exacta y los demás abren la página desde arriba. Se probó en tamaños de teléfono y de computadora, todavía no en un teléfono real.",
      ],
    },
    pt: {
      title: "O livro abre na página de que você precisa",
      items: [
        "A pequena etiqueta “Livro · cap. 3” de um exercício agora abre a página do livro que explica o que você está praticando. Até agora ela abria a primeira página do capítulo que citava o exercício, muitas vezes a página com a foto e as palavras: “a, an, the” abria ali, e não na sua página de gramática. Alguns exercícios abriam até o capítulo errado.",
        "A página abre num tamanho que dá para ler, no celular também. Quando o exercício corresponde a uma parte da página, essa parte fica contornada, e “Voltar ao exercício” continua no alto enquanto você lê.",
        "No celular, todas as páginas de um capítulo no lado do App agora cabem na tela. Não é mais preciso deslizar a fileira para o lado para achar a próxima.",
        "Como foi feito: com IA (Claude Opus 5.5). Um programa seguiu os 735 links e todos chegam à sua página: 276 marcam a parte exata e os outros abrem a página do começo. Foi testado em tamanhos de celular e de computador, ainda não num celular de verdade.",
      ],
    },
  },
  {
    date: "2026-12-17",
    course: "all",
    title: "Book chapters that read like the book",
    items: [
      "A book chapter on the site is now laid out as it is on paper, one page at a time: the words, the reading, the grammar, everyday reading, the practice, and a last page with what you can do now. Swipe, use the arrows, or pick a page from the list.",
      "The grammar pages are all there, with their tables and examples. Before, only their exercises were.",
      "On the words page, tap a word on the photo to hear it and to see its plural and its meaning.",
      "The exercises look like the printed ones: you circle a word or write on the line, and the check comes in green and red. A listening exercise has its own button for the recording.",
      "How it was done: by AI (Claude).",
    ],
    es: {
      title: "Capítulos que se leen como el libro",
      items: [
        "Un capítulo del libro en el sitio tiene ahora el mismo diseño que en papel, página por página: las palabras, la lectura, la gramática, la lectura de todos los días, la práctica y una última página con lo que ya sabes hacer. Desliza, usa las flechas o elige una página de la lista.",
        "Las páginas de gramática están completas, con sus tablas y ejemplos. Antes solo estaban sus ejercicios.",
        "En la página de las palabras, toca una palabra en la foto para oírla y ver su significado.",
        "Los ejercicios se ven como los impresos: rodeas una palabra o escribes en la línea, y la corrección llega en verde y rojo. Un ejercicio de escucha tiene su propio botón para la grabación.",
        "Cómo se hizo: con IA (Claude).",
      ],
    },
    pt: {
      title: "Capítulos que se leem como o livro",
      items: [
        "Um capítulo do livro no site agora tem o mesmo desenho do papel, uma página de cada vez: as palavras, a leitura, a gramática, a leitura do dia a dia, a prática e uma última página com o que você já sabe fazer. Deslize, use as setas ou escolha uma página na lista.",
        "As páginas de gramática estão completas, com suas tabelas e exemplos. Antes só havia os exercícios delas.",
        "Na página das palavras, toque numa palavra na foto para ouvi-la e ver o que significa.",
        "Os exercícios se parecem com os impressos: você circula uma palavra ou escreve na linha, e a correção vem em verde e vermelho. Um exercício de escuta tem seu próprio botão para a gravação.",
        "Como foi feito: com IA (Claude).",
      ],
    },
  },
  {
    date: "2026-12-17",
    course: "all",
    title: "Say it: more time, and a clear result",
    items: [
      "In the speaking exercises a phrase now passes from 60%. You see your score, and after a small mistake, the word that was heard and the word it should be. The last screen counts the phrases you passed.",
      "You go on to the next phrase once this one passes, or after three tries. Without a microphone, or in a browser that cannot understand speech, you can go on too: nobody gets stuck.",
      "The microphone gives you more time. You can pause inside a sentence, and your last words are no longer cut off. On Android it no longer records while it listens, which could keep it from hearing you.",
      "Times, prices and numbers count however your browser writes them. Say “halb zehn” and it is right, even when it comes back as 9:30.",
      "A correction: the help said that nothing leaves your device. Your recording stays on it, but to understand speech your browser may use its own online service. The help now says so.",
      "How it was done: by AI (Claude).",
    ],
    es: {
      title: "Dilo: más tiempo y un resultado claro",
      items: [
        "En los ejercicios de hablar, una frase se aprueba ahora desde el 60%. Ves tu puntuación y, tras un pequeño error, la palabra que se oyó y la que debería ser. La última pantalla cuenta las frases que superaste.",
        "Pasas a la frase siguiente cuando superas esta, o después de tres intentos. Sin micrófono, o con un navegador que no entiende el habla, también puedes seguir: nadie se queda atascado.",
        "El micrófono te da más tiempo. Puedes hacer una pausa dentro de una frase, y tus últimas palabras ya no se cortan. En Android ya no graba mientras escucha, porque eso podía impedir que te oyera.",
        "Las horas, los precios y los números cuentan como sea que los escriba tu navegador. Di «half past nine» y es correcto, aunque vuelva como 9:30.",
        "Una corrección: la ayuda decía que nada sale de tu dispositivo. Tu grabación se queda en él, pero para entender el habla tu navegador puede usar su propio servicio en línea. Ahora la ayuda lo dice.",
        "Cómo se hizo: con IA (Claude).",
      ],
    },
    pt: {
      title: "Diga: mais tempo e um resultado claro",
      items: [
        "Nos exercícios de fala, uma frase agora passa a partir de 60%. Você vê sua pontuação e, depois de um pequeno erro, a palavra que foi ouvida e a que deveria ser. A última tela conta as frases em que você passou.",
        "Você vai para a próxima frase quando passa nesta, ou depois de três tentativas. Sem microfone, ou num navegador que não entende a fala, você também pode seguir: ninguém fica preso.",
        "O microfone dá mais tempo a você. Dá para fazer uma pausa no meio da frase, e suas últimas palavras não são mais cortadas. No Android ele não grava mais enquanto escuta, o que podia impedir que ouvisse você.",
        "Horas, preços e números contam, seja como for que o navegador os escreva. Diga “half past nine” e está certo, mesmo que volte como 9:30.",
        "Uma correção: a ajuda dizia que nada sai do seu aparelho. Sua gravação fica nele, mas, para entender a fala, o navegador pode usar o próprio serviço on-line. A ajuda agora diz isso.",
        "Como foi feito: com IA (Claude).",
      ],
    },
  },
  {
    date: "2026-12-16",
    course: "all",
    title: "Your route, and practice made for you",
    highlight: true,
    items: [
      "Once you have done an exercise, the top of the course's home page is yours. On the left, Your route: the level as a walk through the chapters of its book, each exercise a stop, your medals on the ones behind you, and one card that says where you are, with the only Start button. A photo of the place the chapter is about sits on that card, and “The rules of this part” opens the chapter's grammar page in the book.",
      "On the right, Practice made for you: short rounds of up to ten questions, built from your own answers. Your mistakes: the sentences you got wrong last time. Weak words: the words you missed in the flashcards, and some you have never checked. One exercise by name: the point you miss most, with other sentences on it. der, die, das?: nouns you know, article missing. Mixed check: two sentences from each of three exercises you finished a while ago. Every round says how many minutes it takes.",
      "In a round every question comes once; one you miss comes back at the end until you get it right. Pick the answer, or press “Type it instead” and write it yourself. At the end you see what is worth another look, and the next round to take.",
      "A round counts for the sentence or the word itself, so a mistake you get right at first sight leaves the list. The streaks and medals of the exercises it came from do not move.",
      "Under the rounds, Your words: how many words you have met so far, how many you know, how many to repeat and how many you have not checked yet, with four of them drawn as on their flashcards; tap one to hear it.",
      "Both courses have it, German and English, in every language of the site. Someone new to the site still sees the photos and the Start button: the route appears with the first exercise.",
      "How it was done: by AI (Claude Opus 5.5 and Claude Fable 5.1). Eight designs were drawn and seven turned down before this one; nothing counts streaks, nothing is locked.",
    ],
    banner: { title: "Your route", text: "Once you have done an exercise, the home page opens on your route through the level and short practice rounds built from your own answers." },
    es: {
      title: "Tu ruta y una práctica hecha para ti",
      items: [
        "En cuanto haces un ejercicio, la parte de arriba de la página de inicio del curso es tuya. A la izquierda, Tu ruta: el nivel como un recorrido por los capítulos de su libro, cada ejercicio una parada, tus medallas en las que ya pasaste, y una sola tarjeta que dice dónde estás, con el único botón de Empezar. En esa tarjeta hay una foto del lugar del capítulo, y «Las reglas de esta parte» abre la página de gramática del capítulo en el libro.",
        "A la derecha, Práctica hecha para ti: rondas cortas de hasta diez preguntas, armadas con tus propias respuestas. Tus errores: las oraciones que fallaste la última vez. Palabras flojas: las que fallaste en las tarjetas y algunas que nunca has comprobado. Un ejercicio por su nombre: el tema que más fallas, con otras oraciones. Repaso mixto: dos oraciones de cada uno de tres ejercicios que terminaste hace tiempo. Cada ronda dice cuántos minutos lleva.",
        "En una ronda cada pregunta sale una vez; la que fallas vuelve al final hasta que la aciertas. Elige la respuesta o pulsa «Mejor la escribo» y escríbela tú. Al final ves qué merece otro vistazo y la siguiente ronda.",
        "Una ronda cuenta para la oración o la palabra misma: un error que aciertas a la primera sale de la lista. Las rachas y medallas de los ejercicios de donde vienen no se mueven.",
        "Debajo de las rondas, Tus palabras: cuántas has visto hasta ahora, cuántas sabes, cuántas te quedan por repetir y cuántas no has comprobado aún, con cuatro de ellas dibujadas como en sus tarjetas; toca una para oírla.",
        "Lo tienen los dos cursos, inglés y alemán, en todos los idiomas del sitio. Quien llega nuevo sigue viendo las fotos y el botón de Empezar: la ruta aparece con el primer ejercicio.",
        "Cómo se hizo: con IA (Claude Opus 5.5 y Claude Fable 5.1). Se dibujaron ocho diseños y se descartaron siete antes de este; nada cuenta rachas, nada está bloqueado.",
      ],
    },
    pt: {
      title: "Sua rota e uma prática feita para você",
      items: [
        "Assim que você faz um exercício, a parte de cima da página inicial do curso passa a ser sua. À esquerda, Sua rota: o nível como um percurso pelos capítulos do livro, cada exercício uma parada, suas medalhas nas que ficaram para trás, e um único cartão que diz onde você está, com o único botão de Começar. Nesse cartão há uma foto do lugar do capítulo, e «As regras desta parte» abre a página de gramática do capítulo no livro.",
        "À direita, Prática feita para você: rodadas curtas de até dez perguntas, montadas com as suas próprias respostas. Seus erros: as frases que você errou da última vez. Palavras fracas: as que você errou nos flashcards e algumas que nunca verificou. Um exercício pelo nome: o ponto que você mais erra, com outras frases. Revisão mista: duas frases de cada um de três exercícios que você terminou há tempo. Cada rodada diz quantos minutos leva.",
        "Numa rodada cada pergunta aparece uma vez; a que você erra volta no final até você acertar. Escolha a resposta ou toque em «Prefiro escrever» e escreva você mesmo. No final você vê o que merece outro olhar e a próxima rodada.",
        "Uma rodada conta para a própria frase ou palavra: um erro que você acerta de primeira sai da lista. As sequências e medalhas dos exercícios de onde elas vêm não mudam.",
        "Abaixo das rodadas, Suas palavras: quantas você já viu, quantas sabe, quantas faltam repetir e quantas ainda não verificou, com quatro delas desenhadas como nos flashcards; toque numa para ouvir.",
        "Os dois cursos têm isso, inglês e alemão, em todas as línguas do site. Quem chega agora continua vendo as fotos e o botão de Começar: a rota aparece com o primeiro exercício.",
        "Como foi feito: com IA (Claude Opus 5.5 e Claude Fable 5.1). Oito desenhos foram feitos e sete descartados antes deste; nada conta sequências, nada fica bloqueado.",
      ],
      banner: { title: "Sua rota", text: "Depois do primeiro exercício, a página inicial abre na sua rota pelo nível e em rodadas curtas de prática feitas com as suas respostas." },
    },
  },
  {
    date: "2026-12-16",
    title: "This page, in your language",
    items: [
      "What's new can now be read in Turkish, Arabic, Ukrainian, French and Spanish: everything since November 2026. Older entries stay in English, and a line shows where they begin.",
      "You find it in the menu under About and at the foot of every page. From now on, each new entry comes in all of these languages.",
      "How it was done: translated by AI (Claude Sonnet agents) and checked by AI (Claude Opus 5.5): every entry by script, and a part of each language by reading. If something sounds off, please tell us.",
    ],
  },
  {
    date: "2026-12-16",
    title: "Two small things put right",
    items: [
      "An exercise you left half-way is offered again for two weeks. After that it stops coming up first, so something you opened a month ago no longer stands in the way of what comes next.",
      "In Turkish, Arabic, Ukrainian, French and Spanish, the link to every correction of the November review led to a page saying it was not in your language. It now opens the list, in English.",
    ],
  },
  {
    date: "2026-12-16",
    course: "en_cert_a1",
    title: "Los ánimos, en inglés",
    items: [
      "Cuando aciertas en un ejercicio del curso de inglés, los ánimos salen ahora en inglés: «Well done!», «Five in a row!». Antes salían en alemán, la lengua del otro curso.",
      "Un ejercicio que dejaste a medias se te vuelve a ofrecer durante dos semanas. Después deja de salir el primero, para que algo que abriste hace un mes no tape lo que sigue.",
      "Cómo se hizo: con IA (Claude Opus 5.5).",
    ],
    pt: {
      title: "Os elogios, em inglês",
      items: [
        "Quando você acerta em um exercício do curso de inglês, os elogios agora aparecem em inglês: “Well done!”, “Five in a row!”. Antes apareciam em alemão, a língua do outro curso.",
        "Um exercício que você deixou pela metade volta a ser oferecido durante duas semanas. Depois ele deixa de aparecer primeiro, para que algo aberto há um mês não fique na frente do que vem a seguir.",
        "Como foi feito: com IA (Claude Opus 5.5).",
      ],
    },
  },
  {
    date: "2026-12-15",
    course: "en_cert_a1",
    title: "Los códigos de los libros abren la app otra vez",
    items: [
      "Si escaneabas el código de una página del libro y elegías «App», salía «página no encontrada». Pasaba en todas las páginas de los cuatro libros, de A1.1 a A2.2. Ya está arreglado: «App» abre los ejercicios de esa página.",
      "Como el sitio recuerda tu elección, después del primer error fallaban también todos los códigos siguientes. Ahora funcionan todos, sin hacer nada.",
    ],
  },
  {
    date: "2026-12-15",
    course: "en_cert_a1",
    title: "El curso, también explicado en portugués",
    items: [
      "El curso de inglés ahora también se explica en portugués de Brasil, en languagequiz.org/pt/ingles: los seis niveles de A1.1 a B1.2, cada ejercicio y los libros en PDF. La versión en español no cambia.",
      "Al traducirlo encontramos errores pequeños en el español y los corregimos: 14 en A1 y A2 (por ejemplo, «Cuatro números» donde eran cinco) y 2 en B1.2 (una cifra con punto en vez de coma y una frase repetida).",
    ],
    pt: {
      title: "O curso de inglês, agora explicado em português",
      items: [
        "Todo o curso de inglês agora é explicado em português do Brasil: os seis níveis, de A1.1 a B1.2, os 265 exercícios e a prova de nível.",
        "Os livros também: um PDF grátis por nível, com as mesmas páginas da edição em espanhol, as explicações e as instruções em português.",
        "Feito para quem fala português: as comparações com a nossa língua são verdadeiras para o português (o exercício de falsos amigos agora avisa que assistir é to watch e atender é to answer), e a prova de nível mostra as traduções em português.",
        "Como foi feito: com IA (Claude Opus 5.5). Cada nível foi traduzido por um agente e revisado por outro.",
      ],
      banner: { title: "Novo: o curso em português", text: "Todo o curso de inglês, de A1 a B1, e os livros agora são explicados em português." },
    },
  },
  {
    date: "2026-12-15",
    course: "en_cert_a1",
    title: "Los libros de B1 ya están aquí",
    items: [
      "Dos libros nuevos, gratis en PDF: B1.1 «Life Stories» y B1.2 «Opinions and the News», 198 páginas cada uno. Ya son seis libros, de A1.1 a B1.2.",
      "Cada libro tiene doce capítulos en lugares reales de Estados Unidos: un faro del lago Superior, Whittier en Alaska, las cataratas del Niágara, el North End de Boston, la isla de Roanoke, el lago Tahoe y más.",
      "Cada capítulo tiene catorce páginas, dos más que en los libros A: la historia es más larga y ocupa dos páginas (el texto en inglés en una, la traducción y las preguntas en la otra), y la práctica ocupa tres. Lo demás es igual: palabras sobre una foto, dos páginas de gramática, un documento de la vida real y una página para escribir. Cada página con ejercicios tiene un código que la abre en la app.",
      "En los «Rodea» de los libros B1, la respuesta correcta ya no está siempre en el mismo lugar.",
      "Cómo se hizo: con IA (Claude Opus 5.5 y Claude Fable 5.2). Cada capítulo lo escribió un agente y lo revisó otro. Si encuentras un error, escríbenos desde el ejercicio.",
    ],
  },
  {
    date: "2026-12-14",
    title: "The matching game, in more places",
    items: [
      "23 more exercises now start with the matching game as their bronze step: you see the words side by side, hear them, then find the pairs again. Among them are numbers 11–100, the time (halb zehn is 9:30!), the body, modal verbs, possessives, polite requests, the dative prepositions, seit/vor/für, the weather, the comparative, e-mail phrases and the grammar words.",
      "Every word deck's bronze step is now the matching game too: eight words of one topic at a time. Turning a card and rating yourself is still there, under Remember, as practice without a medal.",
    ],
  },
  {
    date: "2026-12-14",
    course: "en_cert_a1",
    title: "El juego de parejas",
    items: [
      "33 ejercicios empiezan ahora con el juego de parejas como paso de bronce: ves las palabras en inglés junto a su significado, las oyes, y luego las vuelves a emparejar. Entre ellos: los números, los pronombres, los días, los verbos irregulares, los phrasal verbs y los falsos amigos.",
      "El bronce de cada mazo de vocabulario también es ahora el juego de parejas, con ocho palabras de un mismo tema. Girar la tarjeta y puntuarte sigue ahí, en «Recordar», como práctica sin medalla.",
    ],
  },
  {
    date: "2026-12-14",
    course: "en_cert_a1",
    title: "Nivel B1: dos niveles nuevos",
    highlight: true,
    items: [
      "El curso llega a B1 con dos niveles nuevos y 88 ejercicios: B1.1 «Life stories» (experiencias, historias y hábitos) y B1.2 «Opinions and the news» (noticias, misterios del pasado y opiniones). El curso tiene ahora 265 ejercicios.",
      "B1.1 enseña el present perfect continuous, los tiempos de un relato con el past perfect, would y be used to, el second conditional y wish, las deducciones con must be y can't be, el reported speech y los question tags.",
      "B1.2 enseña las preguntas y órdenes en reported speech, la pasiva en todos los tiempos, have something done, el third conditional, should have, must have y might have, las relativas con comas, el future continuous y el future perfect, y cómo dar tu opinión y contrastar ideas.",
      "Las lecturas y las escuchas cuentan historias verdaderas: el hombre que viajó dentro de una caja para escapar de la esclavitud, el pueblo de Alaska que vive en un solo edificio, el verano en que las cataratas del Niágara se quedaron sin agua, la inundación de melaza de Boston y la colonia perdida de Roanoke.",
      "Las explicaciones siguen en español, con los nombres de la gramática en inglés, como los vas a encontrar en otros libros y clases.",
      "Nuevo tipo de ejercicio en B1: ordenar palabras. En 63 preguntas tocas las fichas en el orden correcto para armar la frase, en vez de escribirla.",
      "La prueba de nivel llega ahora hasta B1: tiene palabras, gramática, una lectura y una escucha de los dos niveles nuevos.",
      "Los libros de B1 llegaron al día siguiente (ver «Los libros de B1 ya están aquí»).",
      "Cómo se hizo: con IA (Claude Opus 5.5). Cada mitad de nivel la escribió un agente y la revisaron otros dos, uno después del otro.",
    ],
  },
  {
    date: "2026-12-14",
    course: "en_cert_a1",
    title: "Libros A1 y A2: cada palabra tiene su dibujo",
    items: [
      "En los cuatro libros (A1.1, A1.2, A2.1 y A2.2), todas las palabras de la página de palabras de cada capítulo tienen ahora una tarjeta con dibujo. Antes, 372 palabras salían solo en una lista de texto debajo de las tarjetas.",
      "Hay 331 dibujos nuevos: los colores, los países y las nacionalidades, las monedas de Estados Unidos, la calle y el metro, el hotel, el correo electrónico y el contrato de alquiler, entre otros.",
      "Las palabras difíciles de dibujar también tienen el suyo. Los adjetivos se ven en una comparación (un elefante y un ratón para «big» y «small»), los números con la cifra escrita, los idiomas con un saludo («Hello!», «Bonjour !») y las ideas con una escena pequeña (un pájaro que sale de la jaula para «freedom»).",
      "Lo ves ya en el libro que se lee en la web. El PDF para descargar sigue siendo la primera edición, con la lista de texto: los dibujos entrarán en la próxima.",
      "Cómo se hizo: con IA. Las descripciones las escribió Claude y los dibujos los hizo un modelo de imágenes (Gemini); cinco se dibujaron a mano como gráficos. Se revisó cada dibujo, pero no cada página. Dos, «obvious» y «actually», son provisionales y se van a cambiar.",
    ],
  },
  {
    date: "2026-12-14",
    course: "all",
    title: "Book pages: Read it. Hear it. Speak it. Check it.",
    items: [
      "Every book’s page now says in four verbs what the book and the app do together: read it in the book; hear it, speak it and check it in the free app. The four verbs also sit on a round seal on the cover.",
      "A new button next to the download, “Try chapter 1 in the app”, opens the book’s first chapter in the app.",
      "The section about the app now names speaking: repeat after the voice, then talk about the chapter with your own AI. The flashcards line made way for it; the flashcards themselves are still in the app.",
      "The small tip that appeared after a few wrong answers (“Take your time with mistakes”) is gone: it was closed 40 times out of the 54 it was shown. The exercise still waits after a wrong answer, and the switch is still in Settings.",
      "How it was done: by AI (Claude).",
    ],
    es: {
      title: "Páginas de los libros: Léelo. Escúchalo. Dilo. Compruébalo.",
      items: [
        "La página de cada libro dice ahora en cuatro verbos lo que hacen juntos el libro y la app: léelo en el libro; escúchalo, dilo y compruébalo en la app gratuita. Los cuatro verbos están también en un sello redondo sobre la portada.",
        "Un botón nuevo junto a la descarga, «Prueba el capítulo 1 en la app», abre el primer capítulo del libro en la app.",
        "La sección sobre la app ahora nombra el hablar: repite después de la voz y luego habla del capítulo con tu propia IA.",
        "El aviso pequeño que salía después de varios errores ya no aparece. El ejercicio sigue esperando después de una respuesta incorrecta, y puedes cambiarlo en Ajustes.",
        "Cómo se hizo: con IA (Claude).",
      ],
    },
  },
  {
    date: "2026-12-12",
    course: "all",
    title: "The home page: the app and the books, side by side",
    items: [
      "The first photo on the home page now has two buttons: one opens the course app, the other the books. On a phone they sit on the photo itself.",
      "The English course's home page has the same header as the German one: six photos to swipe through, from Monument Valley to a lake in Minnesota, each showing one thing the course gives you.",
      "How it was done: by AI (Claude Fable 5.2).",
    ],
    es: {
      title: "La página de inicio: la app y los libros, uno junto al otro",
      items: [
        "La primera foto de la página de inicio tiene ahora dos botones: uno abre la app del curso y el otro los libros. En el teléfono están sobre la foto.",
        "La página de inicio del curso de inglés tiene la misma cabecera que la del curso de alemán: seis fotos para deslizar, de Monument Valley a un lago de Minnesota, y cada una muestra algo que el curso te da.",
        "Cómo se hizo: con IA (Claude Fable 5.2).",
      ],
    },
  },
  {
    date: "2026-12-12",
    course: "all",
    title: "The card deck deals what you are ready for",
    items: [
      "The deck used to shuffle a whole level, so a beginner could get a reading before the grammar it uses. Now every exercise knows which drills it builds on, and it comes up more often the more of them you have finished: rarely with none, always with all.",
      "A new course starts in order: the first four drills come on top one at a time (in German: numbers, pronouns, articles, plural), and readings and listenings join as soon as their drills are done.",
      "Exercises from the next level stay away at the start and come in gradually as you finish the drills of your own level.",
      "More variety: two cards of the same kind no longer follow each other when there is another kind to show, and a card you saw and did not play waits a few hands before it returns.",
      "Nothing is locked. Every exercise is still open in the list of all exercises, and an exercise you have started is never held back.",
      "How it was checked: by simulation, not with learners yet. 200 simulated beginners per course played 30 exercises each. Before, about 14 of the 30 were exercises with less than half of their drills done; now it is between one and two.",
      "How it was done: by AI (Claude Fable 5.2 and Claude Opus 5.5). The list of which exercise builds on which was made from each exercise's topics.",
    ],
    es: {
      title: "El mazo reparte lo que ya puedes hacer",
      items: [
        "Antes el mazo mezclaba todo el nivel, y a un principiante le podía tocar una lectura antes de la gramática que usa. Ahora cada ejercicio sabe en qué ejercicios de práctica se apoya, y aparece más seguido cuantos más hayas terminado: casi nunca con ninguno, siempre con todos.",
        "El curso empieza en orden: los cuatro primeros ejercicios salen arriba uno por uno (saludos, alfabeto, números y pronombres), y las lecturas y las escuchas llegan en cuanto terminas su práctica.",
        "Los ejercicios del nivel siguiente no aparecen al principio y van entrando poco a poco, a medida que terminas la práctica de tu nivel.",
        "Más variedad: ya no salen dos tarjetas del mismo tipo seguidas cuando hay otro tipo para mostrar, y una tarjeta que viste y no jugaste espera unas manos antes de volver.",
        "Nada está bloqueado. Todos los ejercicios siguen abiertos en la lista de todos los ejercicios, y un ejercicio que ya empezaste nunca se retiene.",
        "Cómo se comprobó: con una simulación, todavía no con estudiantes. 200 principiantes simulados por curso jugaron 30 ejercicios cada uno. Antes, unos 15 de los 30 eran ejercicios con menos de la mitad de su práctica hecha; ahora son entre uno y dos.",
        "Cómo se hizo: con IA (Claude Fable 5.2 y Claude Opus 5.5). La lista de qué ejercicio se apoya en cuál se hizo a partir de los temas de cada ejercicio.",
      ],
    },
  },
  {
    date: "2026-12-12",
    course: "en_cert_a1",
    title: "Ejercicios más cortos, todo en español y fotos revisadas",
    items: [
      "Cada ejercicio se termina ahora en menos de seis minutos: las lecturas y las escuchas hacen seis preguntas, los textos con huecos tienen como máximo dieciséis y las conversaciones duran cinco minutos.",
      "Los títulos de los ejercicios, los nombres de los niveles y las etiquetas están en español, y las explicaciones usan palabras de América Latina: carro, jugo, tarea, mesero, enojado.",
      "Ocho ejercicios nuevos: una escritura y un dictado más en cada nivel. El curso tiene ahora 177 ejercicios.",
      "Revisamos una por una las 169 fotos del curso y de los libros. Cambiamos doce y retocamos siete, para que no se reconozca a ninguna persona y no aparezca ninguna marca. En los textos ya no hay nombres de marcas, y los correos de ejemplo terminan en example.com.",
      "El libro A2.2 tiene doce dibujos nuevos junto a sus palabras, en los capítulos 9 a 12.",
      "Los cuatro libros están reimpresos con estos cambios. Si ya descargaste uno, descárgalo otra vez antes de imprimirlo.",
      "Cómo se hizo: con IA (Claude Fable 5.2).",
    ],
    link: { href: "/es/ingles/libros", label: "Los libros" },
  },
  {
    date: "2026-12-11",
    course: "en_cert_a1",
    title: "Versión 1: empieza el curso de inglés",
    highlight: true,
    banner: {
      title: "Versión 1",
      text: "Curso nuevo: este mes actualizaremos la app y los libros.",
    },
    items: [
      "El curso de inglés para hispanohablantes ya está abierto: cuatro niveles, de A1.1 a A2.2, con lecciones cortas, ejercicios, lecturas, diálogos, dictados y tarjetas. Todo se lee en voz alta en inglés americano y se explica en español.",
      "Cuatro libros gratuitos en PDF, uno por nivel, acompañan al curso. Cada página con ejercicios tiene un código que la abre en la app.",
      "Esta es la primera versión. Durante este mes revisaremos y mejoraremos el contenido de la app y de los libros, y cada cambio aparecerá en esta página. Si descargaste un libro, descarga la edición más reciente antes de imprimirlo.",
      "El foro tiene una sala propia para este curso, en español: ahí verás solo las preguntas y los reportes sobre el inglés.",
    ],
    link: { href: "/es/ingles/libros", label: "Los libros" },
  },
  {
    date: "2026-12-11",
    title: "English for Spanish speakers: a second course, A1 to A2",
    items: [
      "Un curso de inglés para hispanohablantes: an English course explained in Spanish, four levels from A1.1 to A2.2, with short lessons, drills, true stories, dialogues, dictations, picture hunts and flashcards, all read aloud in American English.",
      "It shows when the site is in Spanish. Choose what you are learning with the small flag beside the course button in the bar: one tap changes between German and English, and each course keeps its own progress and its own pins. The courses you follow are also in Settings.",
    ],
    link: { href: "/es/ingles", label: "Curso de inglés" },
  },
  {
    date: "2026-12-11",
    title: "Say it: word-by-word speaking feedback, everywhere German is shown",
    items: [
      "Tap the microphone beside a line and say it. Where your browser understands speech (Chrome, Edge, partly Safari), each word you said comes back marked: plain if it landed, underlined if it came out differently. Tap any word to hear it alone.",
      "Your attempt is also recorded, so you can hear the model and then yourself, back to back. This works in every browser, needs no speech recognition, and the recording never leaves your device.",
      "The microphone is now on dictation lines after the check, on every line of the book dialogues, on the flashcards and in the repeat-aloud exercises. Numbers you say as digits count, and words the recognizer runs together are still matched.",
      "Nothing is sent to us and nothing is paid for: it all runs in your browser. See the privacy notice, section 5.",
    ],
  },
  {
    date: "2026-12-09",
    title: "Old documents typed out, and every quick check in German",
    banner: {
      title: tk('Eight books reprinted'),
      text: tk('B1.1 to C2.2: old documents in Fraktur or handwriting are now typed out under the photo. A1.1 to A2.2 did not change.'),
    },
    items: [
      "From B1.1 to C2.2, 23 real old documents in the books (a lease from 1932, a wanted notice from 1818, a newspaper from 1914, a handwritten poem and more) now have their text typed out in today's letters under the photo, so you can read them even if Fraktur or old handwriting is new to you. The eight books are reprinted.",
      "The quick checks after each rule, from B1 to C2, are now all in German. 286 of them were still in English; the English (or your language) is behind the English button, like the rest of the explanation.",
      "How it was done: by AI (Claude Fable 5.2; the five translations by Claude Sonnet agents).",
    ],
  },
  {
    date: "2026-12-09",
    title: "Max's story fits together, and the counts are right",
    banner: {
      title: tk('B2.1 reprinted'),
      text: tk('B2.1 is now the 7th edition: one comic was corrected. The other eleven books did not change.'),
    },
    items: [
      "In the A1.1 listening \"Max stellt sich vor\", Max now works in an office in Hamburg, as in the books, not as a student in Munich. The recording, the questions, the picture and all five translations follow.",
      "In the B2.1 home-office comic, Max works from Portugal for three weeks instead of living there; he lives in Hamburg in every book. B2.1 is reprinted as the 7th edition, and the line is recorded again.",
      "The book's \"In the app\" notes now give the real number of questions: every reading and listening text asks 8 per attempt, and the next attempt asks others. The size shown on the app page says 8 too.",
      "Three dictation intros (A2.1, A2.2, B1.1) said fifteen sentences; a run is ten, from a pool of thirty, and they now say so.",
      "How it was done: by AI (Claude Fable 5.2).",
    ],
  },
  {
    date: "2026-12-09",
    title: "Every mistake explained, also at the end of a run",
    items: [
      "At the end of a run of ten, the sentences you got wrong are listed with the reason, as the card gave it after the mistake. From B1 the reason is in German, with the English (or your language) behind the button.",
      "In the long gap texts from B1 to C2, the reasons under your mistakes are now in German too, like every other explanation at those levels, and the English is one tap away. The button shows them in Turkish, Arabic, Ukrainian, French or Spanish when you study in one of those languages.",
      "In Turkish, Arabic, Ukrainian, French and Spanish, the search results and the home page now say what the course really covers: A1 to C2, with A1 and A2 explained in your language.",
      "Tapping a word that only exists in the plural (die Ferien, die Daten, die Unterlagen, die Geschwister, die Nebenkosten and 12 more) now says plural, no longer feminine or neuter.",
      "Two example sentences about Max in the A2.2 and B1.1 word lists no longer contradict his story: he settled in Hamburg, not Leipzig, and the university place in Köln is his sister's. The printed books get this with their next edition.",
    ],
  },
  {
    date: "2026-12-08",
    title: "Every book and every exercise read again",
    highlight: true,
    banner: {
      title: tk('All twelve books reprinted'),
      text: tk('Every book from A1.1 to C2.2 was read again from cover to cover and revised. If you downloaded a book, download it again.'),
    },
    items: [
      "The whole course was read again, line by line: all 501 exercises, the word decks and the twelve books from A1.1 to C2.2, then the chats, Ja oder Nein, the stories and the word lists. About 330 lines changed: German wording, facts and dates in the reading texts, explanations that did not match their example, and answer keys.",
      "The five translations (Turkish, Arabic, Ukrainian, French, Spanish) were compared with the English line by line by script. About 220 lines were brought up to date, among them book tables in Spanish and reading texts whose paragraphs had run together.",
      "The books are reprinted: A1.1 and A1.2 are the 7th edition, A2.1, A2.2, B2.1, B2.2, C1.1 and C1.2 the 6th, B1.1 and B1.2 the 5th. C2.1 and C2.2 carry the changes in their 5th edition. Your edition is in the footer of every page.",
      "How it was done: by AI. Claude Fable 5.2 read the German and English text and made the changes; the translations were checked by script, not read in full.",
    ],
  },
  {
    date: "2026-12-08",
    title: "Pronomen starts with a matching game",
    items: [
      "The pronoun exercise (ich, du, er, sie …) now opens on its idea in one line and the nine pronouns: tap a German word to hear it, press GO, and the German side is shuffled for you to match.",
      "The matching game is the exercise's bronze step, in place of choosing from four: every try counts, right or wrong, ten tries to a run, and eight right earns bronze, as on every other step. Typing with a hint (silver) and with no help (gold) are unchanged.",
      "A medal you already won in this exercise stays yours.",
    ],
  },
  {
    date: "2026-12-05",
    title: "C2.1 and C2.2, guided: five days per chapter and 480 new words",
    highlight: true,
    banner: {
      title: tk('C2.1 and C2.2 reprinted'),
      text: tk('Both C2 books are now guided editions: a fifth day in every chapter, 480 new words, corrected exercises. If you downloaded C2.1 or C2.2, download them again. The other books did not change.'),
    },
    items: [
      "C2.1 and C2.2 are rebuilt like the A, B1, B2 and C1 books, so now every book from A1.1 to C2.2 is a guided edition: every chapter is five days of about 20 minutes, and the fifth day is new. It has about twenty new words with a sentence each, eight phrases to take away, a look back at earlier chapters, a short text to write after a model, and a chapter check that tells you whether to go on. Both books are now the fifth edition, 174 pages each (they had 150). The books explain in German, so everything new is in German too; the words keep their English meaning.",
      "480 new words, each one checked by script against every word page from A1.1 to C2.2, so none repeats a word you have met. 91 nouns that keep the same form in the plural now say so instead of 'no plural'.",
      "Listening: every C2 chapter now has its own Hören code, chosen for the chapter's grammar. Before, 19 of the 24 chapters pointed at a speaking exercise, a picture hunt or a recording another chapter used too. Six listening exercises built on another recording now print that recording's code.",
      "How it was checked: by AI agents. Claude Sonnet agents proofread every new line the way a German teacher would, read screenshots of every page the way a learner would, and worked through all 80 C2 exercises in the app; the main model that built the edition (Claude Opus) checked every finding before it was applied. That fixed about 300 things, among them real facts: the dollar cost 4.20 marks in 1914, not four years before 1923; the world economic crisis came six years after 1923, not ten; Karlsruhe is about 500 km from Berlin; suspending the debt brake needs the majority of the Bundestag's members; Fernsprecher has three syllables, like Telefon. 37 explanations in reading and listening exercises that were still in English are in German now.",
      "Then everything that had changed was read again from start to end by fresh agents, 2 million characters, with no list of what the earlier rounds had found, and the corrections of that round were checked once more. That found more: the Second Senate was chaired by a woman when it read the 2023 budget ruling; Kant, not Arendt, coined 'das radikal Böse'; a letter dated before the hours it bills; a caption that contradicted its own story; Einspruch, not Widerspruch, against a fine. The check of the checks found three of the main model's own fixes applied twice by a re-run; they are corrected, and the tool now refuses to apply a fix twice.",
      "A last read before release, by a stronger model (Claude Fable 5.2) than the earlier readers: all of it once more, German and the five translations. About 75 more corrections in German, among them example sentences that contradicted the books' own story (Max looking back on ten years in Hamburg, where he has never lived; the cup as an heirloom, though chapter 12 of C2.1 says it was a present), a 'find the mistake' sentence that had no mistake, an intro that listed five prepositions its text does not contain, and facts: Wirecard's chief executive was out on bail on the day of the insolvency filing, the Bundestag's inquiry took about nine months, about 1,600 complaints (not hundreds of thousands) went to Karlsruhe against the 1983 census, Twain's verb 'in his mouth' is from 1889. 95 more corrections in the translations (fr 14, es 16, tr 29, uk 17, ar 19).",
      "Pictures and photos: five new drawings where a word showed another word's picture (a wrought-iron gate for the football goal, a fountain pen for der Kuli), 42 words now use the corrected drawings of the earlier books (a framed picture had stood for die Mauer, a ceiling lamp for die Decke), and the two chapter-10 photos replaced in November are pinned on what they show.",
      "In the app: the C2 flashcard decks now hold every word of their book (C2.1 has 850 cards, C2.2 840). Everything new or changed is in Arabic, Spanish, French, Turkish and Ukrainian too, about 1,000 strings per language, translated by Claude Sonnet agents and reviewed twice by two more agents per language; the two reviews corrected 310 translations, among them women turned into men again, Patina translated as rust, an understatement turned into a euphemism, and an intro that said Germans trust their constitutional court less, not more. 1,110 new words and sentences are recorded in the studio voice.",
      "In all the guided books, at their next reprint: a gap inside a sentence now flows with the sentence, so a long sentence no longer prints its words around the gap in the wrong order; each chapter check names the page with its own answers instead of the first answer page; and the code label on the listening pages at the back no longer touches the picture. The download addresses stay the same; earlier printings are kept.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-12-04",
    title: "C1.1 and C1.2, guided: five days per chapter and 480 new words",
    highlight: true,
    banner: {
      title: tk('C1.1 and C1.2 reprinted'),
      text: tk('Both C1 books are now guided editions: a fifth day in every chapter, 480 new words, corrected exercises. If you downloaded C1.1 or C1.2, download them again. The other books did not change.'),
    },
    items: [
      "C1.1 and C1.2 are rebuilt like the A, B1 and B2 books: every chapter is five days of about 20 minutes, and the fifth day is new. It has about twenty new words with a sentence each, eight phrases to take away, a look back at earlier chapters, a short text to write after a model, and a chapter check that tells you whether to go on. Both books are now the fifth edition, 174 pages each (they had 150). The books explain in German, so everything new is in German too; the words keep their English meaning.",
      "480 new words, each one checked by script against every word page from A1.1 to C1.2, so none repeats a word you have met. 72 nouns that keep the same form in the plural (das Fenster, die Fenster) now say so instead of 'no plural', and der Hammer has its real plural, die Hämmer.",
      "Listening: every C1 chapter now has its own Hören code, chosen for the chapter's grammar. Before, 13 chapters pointed at a speaking exercise, a picture hunt or a recording another chapter used too. A listening exercise built on another recording now prints that recording's code; before, 11 of them played a different text than the one they asked about.",
      "How it was checked: by AI agents. Claude Sonnet agents proofread every new line the way a German teacher would, read screenshots of every page the way a learner would, and worked through all 82 C1 exercises in the app; the main model that built the edition (Claude Opus) checked every finding before it was applied. That fixed about 300 things: gap sentences that copied their own example, items with two right answers, instructions that did not fit their exercise, words asked before a page had taught them, intros that promised phrases their text does not contain (gleichwohl, indes, demnach in an essay that has none of them), dictation intros that said twelve sentences where there are thirty, and right answers the app did not accept.",
      "Then everything that had changed was read again from start to end by fresh agents, 1.9 million characters, with no list of what the earlier rounds had found, and the corrections of that round were checked once more. That found real-world facts (there are now over 100,000 Stolpersteine, not tens of thousands; Dessau housed the Bauhaus for seven years, not fourteen; the 2022 Benin agreement was signed by the German foreign minister and her Nigerian counterpart), stories that contradicted themselves (Opa Heinz turned down retraining at sixty but was 49 when his pit closed; Maya passed on her third attempt in the chapter where her third test fails), and English explanations a German fix had left behind.",
      "Pictures and photos: 22 new drawings where a word showed another word's picture (a palace for die Burg, a cinema screen for die Bühne, a park bench for die Bank as a bank), and 52 words now use the corrected drawings of the earlier books. One photo page still carried the word pins of a photo replaced in November (wallpaper pinned on a tree): it is pinned on what the photo shows.",
      "In the app: the C1 flashcard decks now hold every word of their book (C1.1 has 889 cards, C1.2 887). Everything new or changed is in Arabic, Spanish, French, Turkish and Ukrainian too, about 990 strings per language, translated by Claude Sonnet agents and reviewed twice by two more agents per language; the second review still found 70 real errors, among them the Bible translated as the Gospel and replication as simulation. 1,090 new words and sentences are recorded in the studio voice.",
      "In all the guided books, at their next reprint: listening pages with many questions get a flatter picture instead of smaller type, the picture check puts each picture beside a longer line so article and noun fit, and the German writing prompts no longer name a number of sentences the page may not have room for. The download addresses stay the same; earlier printings are kept.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-12-03",
    title: "B2.1 and B2.2, guided: five days per chapter and 480 new words",
    highlight: true,
    banner: {
      title: tk('B2.1 and B2.2 reprinted'),
      text: tk('Both B2 books are now guided editions: a fifth day in every chapter, 480 new words, corrected exercises. If you downloaded B2.1 or B2.2, download them again. The other books did not change.'),
    },
    items: [
      "This continues the guided editions of the A and B1 books: B2.1 and B2.2 are rebuilt the same way. Every chapter is five days of about 20 minutes, and the fifth day is new: about twenty new words with a sentence each, eight phrases to take away, a look back at earlier chapters, a short text to write after a model, and a chapter check that tells you whether to go on. Both books are now the fifth edition, 174 pages each (they had 150). From B2 the books explain in German, so everything new is in German too; the words keep their English meaning.",
      "480 new words, each one checked by script against every word page from A1.1 to B2.2, so none repeats a word you have met. Together the eight A–B2 books now teach about 3,300 different words on their word pages. Nouns that keep the same form in the plural (der Fehler, die Fehler) now say so instead of 'no plural', and der Hammer has its real plural, die Hämmer.",
      "How it was checked: by AI agents. A Claude Sonnet agent proofread every new line the way a German teacher would; six Sonnet agents read screenshots of every page the way a learner would; eight more worked through all 89 B2 exercises in the app; two more checked every new flashcard; and the main model that built the edition (Claude Fable or Claude Opus) read every finding before it was applied. Together that fixed about 420 things: gaps with two right answers, words asked before a page had taught them, instructions that did not fit their exercise, a wrong rule (nicht at the end of the sentence; welche for Wasser and Geld), a wrong fact (the Bürgerrat handed over its report in February 2024, not January), right answers the app did not accept (sich bewerben auf, Anstelle, Mit guter Planung), a reading text that said 'Hätte der Sommer anders gewettert', and intros that promised seven questions where there are sixteen.",
      "Then the corrections themselves were checked: every chapter, exercise and flashcard that had changed was read again from start to end by fresh agents, 1.7 million characters, with no list of what the first round had found. That read found 44 more things, and 31 were real. Most were half-done corrections: the German had been fixed, but the English explanation beside it still said the old thing (a farmer still called Rainer, a baker still leaving at four, a rule still with the verb before auch). One was a slip no line-by-line check can see: a hut built in 1892, by its own sign on the document page, that the dialogue three pages later said could not have existed in 1938. All of it is corrected in this edition.",
      "Pictures and photos: 35 words showed another word's drawing (a school building for das Klassenzimmer, a sausage for das Fleisch, a house for die Hütte). They are redrawn or swapped for the corrected ones. Three photo pages still carried the word pins of a photo that had been replaced in November: a laptop and an office chair pinned on a plywood café bench. They are pinned on what the photos show.",
      "Listening: every B2 chapter now has its own Hören code. Before, only five chapters of B2.1 had one; the others pointed at a speaking exercise or a picture hunt, and one debate served three chapters. The box under each code describes that chapter's recording.",
      "In the app: the B2 flashcard decks now hold every word of their book (B2.1 has 979 cards, B2.2 908), each card reviewed. Everything new or changed is in Arabic, Spanish, French, Turkish and Ukrainian too (translated by Claude Sonnet agents and reviewed by a second agent per language), and 1,069 new words and sentences are recorded in the studio voice.",
      "In all the books: a long speaker name in a conversation (Bürgermeisterin, Journalistin) no longer breaks across two lines; the other books get that at their next reprint. The download addresses stay the same; earlier printings are kept.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-12-02",
    title: "Every conversation now has a voice for each speaker",
    highlight: true,
    items: [
      "Why: this was long overdue. When Maya ordered a coffee, Maya, the waiter and Lena all spoke in the same voice, so the listening text sounded like one person talking to herself. In a real conversation you hear who is speaking before you understand a word, and telling voices apart is half of listening. The content review we ran with Claude had already put it at the top of the audio faults, and you noticed it too.",
      "In the books: every conversation in the reading part of a chapter is recorded again, with a different voice for each person. That is 142 chapters across all twelve books, from A1.1 to C2.2, and about 1,450 lines. Open a chapter in the app, go to Lesen and press Listen to it all (Alles hören from B1) to hear the whole scene, or tap the play button beside one line to hear just that person.",
      "The people you meet again keep their voice in every book: Maya sounds like Maya in A1.1 and in C2.2, and so do Lena, Max, Frau Huber, Vroni and the others. Everyone else, from the waiter to the judge, gets a voice of their own that no one else in the same scene has. The narrator keeps the voice you already know, so you can always tell the story apart from the people in it. In all, more than twenty different studio voices now speak in the books.",
      "In the exercises: 41 of the 48 listening conversations already had a voice for each speaker. The last seven are recorded again too: Im Café (A1.2), Eine Debatte (B2.1), Fachinterview (B2.2), Diskussionsrunde (C1.1), and Reportage, the Interview and the Hörspiel (C1.2). In the Hörspiel, Anna, the stranger at her door and the narrator are now three different voices.",
      "Nothing changes in the printed books or in the texts themselves: only how they sound.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-12-02",
    title: "B1.1 and B1.2, guided: five days per chapter and 480 new words",
    highlight: true,
    items: [
      "This continues the work on the four A books: B1.1 and B1.2 are rebuilt the same way. Every chapter is five days of about 20 minutes, and the fifth day is new: about twenty new words with a sentence each, eight phrases to take away, a look back at earlier chapters, a short text to write after a model, and a chapter check that tells you whether to go on. Both books are now the fourth edition, 174 pages each (they had 150).",
      "From B1 the books explain in German, so everything new is in German too: the instructions, the model texts, the checklists and the day plan. The words keep their English meaning. Nouns show their plural, and nouns that keep the same form (der Drucker, die Drucker) now say so instead of 'no plural'.",
      "480 new words: each one was checked against every word page from A1.1 to B1.2, so none repeats a word you have met. Together the six books now teach about 2,540 different words on their word pages.",
      "How it was checked: by AI agents. A Claude Sonnet agent proofread every new line the way a German teacher would; six Sonnet agents read screenshots of every page the way a learner would; eight more went through all 84 B1 exercises in the app; and the main model that built the edition (Claude Fable 5.2 or Claude Opus) read every change once more. Together that fixed about 500 things: gaps with two right answers, words asked before a page had taught them, instructions that did not fit their exercise, numbers that were wrong in a listening text (Mara is five minutes late, not ten), a wrong fact (Robert Koch got his microscope for his 28th birthday), right answers the app did not accept, and intros that quoted sentences the text does not say.",
      "Pictures and documents: about sixty drawings showed a different thing than their word (a hard hat for the knight's Helm, a globe for the Glaskugel, a picture frame for die Mauer). They are redrawn or replaced. The CV in B1.2 is set new, large and dark, and the old law page and the rail form are printed bigger, so you can read what the exercises ask about.",
      "Listening: every B1 chapter now has its own Hören code. Before, several chapters shared one recording. The eleven new ones fit their chapter's grammar: the phone call about holidays for polite questions, the radio feature on parental leave for the genitive, the MP3 feature for the passive with modal verbs, and so on.",
      "In the app: the B1 flashcard decks now hold every word of their book (B1.1 has 816 cards, B1.2 856), and a book page sends you only to exercises whose grammar you have already had. Everything new or changed is in Arabic, Spanish, French, Turkish and Ukrainian too (translated by Claude Sonnet agents), and every new word and sentence is recorded in the studio voice.",
      "All the other books are reprinted as well, with one small change: on the big photo pages the page number now sits on a dark label, so you can read it on every photo. That makes A1.1 and A1.2 the sixth edition, A2.1 and A2.2 the fifth, and B2.1 to C2.2 the fourth, in every language. The download addresses stay the same; earlier printings are kept.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-12-01",
    title: "Our Instagram, on the site and in every book",
    items: [
      "Why: @language.quiz is where we show first what is new: new books, new editions, new exercises and texts. And every day there is one short, funny bit of German, like die Glühbirne, the 'glow pear'. Until now it was a small link under the newsletter form that hardly anyone saw.",
      "On the home page you now see today's post itself, with its picture and its joke. Tap the picture to play the short video right there, without leaving the site. The footer of every page shows the same post in one line.",
      "After your fourth finished exercise, a small note shows today's post once. Close it and it does not come back.",
      "The site shows the post from our own server: nothing is loaded from Instagram, and Instagram sets no cookie.",
      "Every book has two new pages at the end: a page about our Instagram, with a real post from it (a different one in each book) and a big code to follow, and a lined page for your own notes. The books are reprinted in every language: A1.1 and A1.2 as the fifth edition, A2.1 and A2.2 as the fourth, B1.1 to C2.2 as the third.",
    ],
    link: { href: "https://www.instagram.com/language.quiz/", label: "@language.quiz on Instagram" },
  },
  {
    date: "2026-12-01",
    title: "The A1 corrections continue: A2.1 and A2.2, guided, with 479 new words",
    highlight: true,
    items: [
      "This continues the work that began with A1.1 and A1.2 on 29 November: the same review, the same five-day chapters and the same checks, now for the two A2 books. With it, all four beginner books have been rebuilt and corrected the same way.",
      "The goal: the A2 books had the same short chapters as the old A1 books, and they repeated many words you already knew. Now they work like the guided A1 books: every chapter is five days of about 20 minutes, and the fifth day brings about twenty new words with a sentence each, eight phrases to take away, a look back at earlier chapters, a text to write after a model, and a chapter check that tells you whether to go on. Both books are now the third edition, 172 pages each.",
      "More words: every new word was checked against all four A books, so none of the 479 repeats one you have met. Together the A books now teach about 1,660 different words on their word pages, up from about 1,180. Nouns on the new pages show their plural, and nouns that keep the same form in the plural (das Fenster, die Fenster) now say so instead of 'no plural'.",
      "How it was checked: by AI agents. A Claude Sonnet agent proofread every new line the way a German teacher would, Sonnet agents read screenshots of every page the way a learner would, and another went through every A2 exercise in the app. Claude Fable 5.2 or Claude Opus checked each finding before it was applied. Together that fixed about 300 things: exercises that pointed to a picture that was not there, gaps with two right answers, words asked before a page had taught them, a few wrong facts (Richard Benz was 13, not 14), and one wrong accepted answer. Twenty-one drawings that showed a different word were redrawn, from die Erde to die Seilbahn.",
      "In the app, the flashcard decks of A1.1 to A2.2 now hold every word of their book, with the book's pictures: A1.1 has 716 cards, A1.2 711, A2.1 749 and A2.2 878. A book page now sends you only to exercises whose grammar you have already had.",
      "The A2 check also found faults in the A1 books, so A1.1 and A1.2 are reprinted as the fourth edition: the last answers page no longer cuts off its last answer, the exercises no longer touch the fact boxes, and the speakers' names in the listening transcripts are no longer glued to the text. Nothing else changed in them.",
      "All four books and the new exercises are in Arabic, Spanish, French, Turkish and Ukrainian too, translated by Claude Sonnet agents, and every new word and sentence is recorded in the studio voice. The download addresses stay the same; earlier printings are kept.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-11-30",
    title: "Trying counts: fix your mistakes and learn from them",
    highlight: true,
    items: [
      "Why: the numbers showed that learners who get 6 or 7 of 10 keep going just as often as those who get 8, but they walked away with nothing. We want to reward the trying, and we want a mistake to teach something rather than just turn red. So a run that falls short no longer ends in a dead end.",
      "After a run with mistakes, the summary now offers a fix round: just the sentences you got wrong, once more. Score 6 or 7 of 10 and fix them all, and the exercise gets its tick. Score 8 or 9 and it is a quick practice round. Medals still come only from a clean run, so nothing is cheapened. More than five wrong, and the app sends you back to the rule first, because another run would not help yet.",
      "The fix round is built to make you think, not remember. Where the drill has one, you get a new sentence on the same point rather than the one you just saw. Under it, what you typed last time is shown struck through, and a Show the rule button opens the exact rule card for that answer. It works in fill-in drills, flashcards, the picture hunt and dictation.",
      "Mistakes come back the next day. A sentence or a dictation line you got wrong opens your next run, at least sixteen hours later, marked From last time, up to three of them. Get it right once and it stops. The wait is on purpose: repeating a fix a minute later is memory; a day later it is learning.",
      "Dictation, which was the weakest exercise, is rebuilt. Every dictation now has thirty lines, as one continuing story per level, instead of a dozen you heard again every run. Beginners get a gentler way in: the line is shown with one or two words missing, and you type only those by ear. It is on by default in A1 and a tap away on every level. Only the missing words are graded, so a typo in one of them is a slip, not a miss. Medals stay for whole lines.",
      "Reading and listening texts ask eight questions per visit and now hold about sixteen, so a second try asks new questions about the same text. That is 1,212 new questions across all twelve levels, A1.1 to C2.2, written by Claude Sonnet agents and checked twice by AI, by a second Sonnet agent and then in a review round, not by a teacher: every answer sits in a quoted sentence of the text, and no question repeats one you have already had. The new A1 and A2 questions and dictation lines are translated by Claude into Arabic, Spanish, French, Turkish and Ukrainian, and every new line is recorded in the studio voice.",
    ],
    link: { href: "/settings#after-miss", label: "Wait after a miss, in Settings" },
  },
  {
    date: "2026-11-29",
    title: "A1.1 and A1.2, guided: five days a chapter, in six languages",
    highlight: true,
    items: [
      "The goal: the two beginner books were the most used and the thinnest on words. Each chapter is now five short days of about 20 minutes: words and story, the first rule, the second rule with a real document, practice, and a fifth day of more words, a writing task with a model text, a look back at earlier chapters and a chapter check. The contents page is a tick list of all 60 days, about ten weeks at one a day.",
      "How it was built: the English edition first, read through by two Claude Sonnet agents, one asked to read it as a teacher and one as a beginner, then measured page by page so lines give way before the type shrinks. Then the five translations by Claude Sonnet translator agents, one language at a time, and a second pass in which another Sonnet agent read every new sentence against the English and the German. That pass corrected about 200 lines, most often a polite Sie text that had been translated as du. Every page of all twelve PDFs was then checked for text that ran off the page or over another line; three faults were found and fixed.",
      "Every PDF now carries its edition: a small mark in the footer of every page, the edition in the file's properties, and a list of editions on the download page. A1.1 and A1.2 are the third edition, 172 pages each. The download is always the newest edition; earlier printings are kept.",
      "The download links have moved: each book is now a folder named after its level, with one file per language, so a link such as /books/v2/A1.1/tr.pdf reads as what it is. Old links stop working.",
      "Also in the books: the compass points and a few other small pictures that misled at thumbnail size are redrawn; English labels appear under German exercise labels in the English edition; every listening and dictation exercise offers the text for a learner with no sound.",
    ],
    link: { href: "/books", label: "The books" },
  },
  {
    date: "2026-11-28",
    title: "The newsletter and Instagram, in the books and on the site",
    items: [
      "Every book now shows you how to stay in touch: a band on the first page, one at the end of each chapter, and a page at the very end. Each has a code for the weekly newsletter and one for Instagram. In the PDF you can tap them.",
      "The band has four short messages with four small figures: a bird with a letter, a mail carrier with a pile of books, a reader, and a dachshund. Each chapter's band is in that chapter's colour.",
      "All 32 book PDFs were printed again with it: the twelve books, and A1.1 to A2.2 in Arabic, Spanish, French, Turkish and Ukrainian. The German and the exercises did not change. Each book is one page longer, 148 pages.",
      "The newsletter sign-up on the site has the same look, in four colours, and now links to Instagram too: @language.quiz.",
      "The newsletter is still one email a week, in English, and the sign-up still says so in every language.",
    ],
  },
  {
    date: "2026-11-27",
    title: "From an exercise to its page in the book",
    items: [
      "Every exercise now shows a small label, Book · ch. 1, with the chapter of the book it belongs to. The cards on the course home show it too.",
      "Tap it and the book opens online at the page the exercise practises, with that part of the page marked for a moment. You choose whether it opens in a new tab or in the same one, and a link at the top takes you back to the exercise.",
      "It works for all twelve levels and in all six languages. An exercise that practises a photo page of words opens at the top of that page.",
      "After a book download starts, you can leave your email right there to hear when a corrected edition of the book is ready. The books are corrected about once a month, and a PDF does not update itself. It stays optional: the download never waits for it.",
    ],
  },
  {
    date: "2026-11-27",
    title: "A weekly email, if you want one",
    items: [
      "You can now get one short email a week with what is new: lessons, reading and listening texts, new book editions and what was fixed. The sign-up is at the bottom of every page and on its own page, Newsletter.",
      "Signing up takes your email address and nothing else. You get one email to confirm first, and every issue ends with a link that unsubscribes you with one click.",
      "It is separate from the optional account: an address used to sign in is never put on the list. The privacy notice says what is stored and who sends the emails.",
      "The newsletter itself is always in English. The sign-up is in all six languages of the site, and says so.",
    ],
  },
  {
    date: "2026-11-26",
    title: "Arabic: every level, A1 to C2",
    items: [
      "In Arabic mode, the button under each German explanation now opens Arabic from B1.1 to C2.2: rules, tips, examples, why an answer is right, and the meanings on the flashcards. Arabic was the last of the six languages to stop at A2.",
      "Where the English compared German with English, the Arabic compares it with Arabic: the cases next to رفع, نصب and جرّ, relative clauses next to الذي, Partizip I and II next to اسم الفاعل and اسم المفعول, the Konjunktiv next to لو and كأنّ.",
      "The 32 newer reading and listening exercises in A1 and A2 are now in Arabic too, and tapping any German word in A1–A2 shows its Arabic meaning.",
      "Arrows in Arabic explanations (geht → ging) pointed the wrong way, back at the first word. They now point the way the line is read.",
      "In Arabic, a German line at the start of a lesson that began with a hyphen or a bracket had that piece thrown to the other end (-(e)n in Akkusativ). It now reads as written.",
      "Six small mistakes in the English explanations, found while translating, are corrected in every language.",
    ],
  },
  {
    date: "2026-11-25",
    title: "The whole course, read and corrected",
    highlight: true,
    link: { href: "/changelog/review-2026-11", label: "See every correction" },
    items: [
      "Every line of German in the course was read again by AI: Claude Sonnet proofreading agents went through all twelve levels of the app, the twelve books, the chats, Ja oder Nein, the stories, the grammar charts and the word library. Claude Fable 5.2 or Claude Opus checked each finding before it was applied. About 290 things were corrected.",
      "Most are small: a comma, a capital letter, a word that a German would not use there. Some matter more: a rule that was explained wrongly, an answer key that accepted a wrong form, a word list with the wrong article or plural.",
      "The full list is public, with the old wording, the new one and the reason for each change, in the review report linked below.",
      "The corrections are in the app now, in all six languages, and in the books, which are in their second edition. If you downloaded a book before 25 November, download it again from the Books page.",
      "The grammar charts PDF was printed again too, with two small corrections.",
    ],
  },
  {
    date: "2026-11-25",
    title: "Version numbers, and a note when the material changes",
    items: [
      "The app and the books now carry a version number: 2026.11.25. It is at the bottom of every page and at the top of this one, so you can tell which version you are looking at.",
      "Every book says which edition it is on its imprint page, and the Books page says which edition is current. If the two differ, your PDF is old.",
      "When the material changes, a line at the top of the site says so, with links to what changed and to the new books. Close it and it stays closed until the next release.",
    ],
  },
  {
    date: "2026-11-25",
    title: "Recordings checked, one by one",
    items: [
      "Some short words and verb forms had recordings that were clipped or rushed. Tschüss! in the first speaking exercise was almost a click.",
      "All 29,690 recordings were checked for this by a script that measures how fast each one speaks, and about 900 were recorded again. Every sentence that changed in the review has a new recording as well.",
      "From now on a recording that comes out too short is thrown away and made again before it reaches you.",
    ],
  },
  {
    date: "2026-11-25",
    title: "Fixed from your forum reports",
    items: [
      "Word library: Eltern, Großeltern, Leute and Pommes are now shown as plural-only nouns with the right cases (mit den Eltern, not mit der Eltern). Gäste is no longer a word of its own: it is the plural of der Gast.",
      "Word library: 124 nouns that said no plural now show their plural, among them Wohnung, Zimmer, Gast, Termin and Tourist. Nouns that really have none, like Milch or Geduld, still say so.",
      "Word library: das Herz no longer shows a wrong dative, die Erkältung is a cold and not the flu, die Limousine is an ordinary saloon car, and der Tourist moved out of the professions.",
      "Passiv (Präteritum): the diagram now says which line is which, and a new card explains the difference between wurde gebaut and war gebaut.",
      "Fill-in sentences: an English hint in brackets, like (be understood better), is no longer explained word by word as if it were German.",
      "Flashcards: feminine words such as die Österreicherin showed der. Fixed, together with a few cards that explained a verb with the meaning of its preposition.",
      "Thank you to everyone who reported these. Reports from the forum go straight into the next version.",
    ],
  },
  {
    date: "2026-11-24",
    title: "Pin it and come back to it",
    highlight: true,
    items: [
      "New: pins. A pin button in every exercise saves the whole exercise, or just the question on your screen, so you can come back to it later.",
      "Everything you pin is on one page, Pinned. From there you can open an exercise again or practise your pinned questions in one round.",
      "Once you have a pin, a pin with a number appears in the top bar, next to the course button. One tap takes you to your list.",
      "Pins need no account. If you are signed in, they follow you to your other devices.",
    ],
  },
  {
    date: "2026-11-24",
    title: "A tidier top bar",
    items: [
      "The top bar has fewer things in it and one clear way in: the dark blue button opens the course. Share keeps its yellow and sits with the links.",
      "The Library menu is in three short groups: things to read on screen, things to print, and games. Literature has its own icon, so it no longer looks like the course books.",
      "Feedback moved into the About menu. Signing in is now the small person icon at the end of the bar; once you are signed in it shows your first letter.",
      "The bar shows which page you are on, and its links are easier to hit.",
      "Inside the course, the buttons in the bar now have one size and sit on one line, in the same order as on the home page.",
      "On tablets and small laptops the links fold into Menu sooner, so nothing gets squeezed.",
    ],
  },
  {
    date: "2026-11-24",
    title: "Time to read your mistake",
    items: [
      "After a wrong answer the exercise now waits for you. Read the right answer and why, then tap Next when you are ready. Before, it moved on by itself.",
      "Prefer the old pace? Settings has a switch for it: Wait for Next after a wrong answer. A second switch makes it wait after a small spelling slip too.",
      "The grammar charts stay open for download two days longer, until 26 November, and the books page now shows them first.",
      "On a phone, the Share with a friend band at the end of a page is smaller.",
      "The old one-book-per-level pages (Deutsch A1 to C2) are gone. Their links now open the bookshelf, where the twelve current books are.",
    ],
  },
  {
    date: "2026-11-22",
    title: "Grammar charts for your wall: a test run",
    highlight: true,
    items: [
      "New: German Grammar Charts, 36 wall charts in one free PDF. Each chart is one A4 page about one thing that is hard to remember: der, die or das, the four cases, where the verb goes, adjective endings, the tenses, verbs with their prepositions, and more, from A1 to C1.",
      "Print a chart, hang it up, and scan its code: it opens the app's quizzes for exactly that chart, and shows which ones you have already done.",
      "This is a test edition, and the download is open for a short time only. A clock next to the download button shows how long is left.",
      "Tell us what you think: every chart's page has five stars and a box for mistakes you find. No account needed. What you report goes into the next edition.",
      "You find the charts under Library → Grammar charts and on the home page. For now they are in English only.",
    ],
  },
  {
    date: "2026-11-22",
    title: "Send it to a friend",
    items: [
      "Every page can now be passed on. Look for the yellow: a yellow button or icon always means share. It is in the top bar, in each exercise, in the book reader and at the end of every page.",
      "One tap opens a panel that shows your message the way it will arrive. Change the words if you like, then send it by WhatsApp, Telegram or email, copy the link, or show a QR code to someone sitting next to you.",
      "Finished a round? Share my score sends the exercise with your result. Your friend sees what you got and, after their own round, both scores side by side.",
      "The level test and the word check have Share my result, and the download panel offers to send the books on once your PDF has started.",
      "All of this works in English, Turkish, Arabic, Ukrainian, French and Spanish, and a link sent from one of those languages opens in it.",
    ],
  },
  {
    date: "2026-11-22",
    title: "Vote for the next free German book",
    items: [
      "The literature page now lists thirty German classics, five for each level from A1 to C2, from Max und Moritz and Heidi to Effi Briest and Faust. Every one is free to read and has a picture and a short summary.",
      "Vote for the books you would like to read next. The one with the most votes is the next we turn into a free book with notes, like Kafka's Die Verwandlung.",
      "Choose the language you want the notes in: English, Spanish, French, Turkish, Arabic or Ukrainian. The summaries switch to that language too.",
      "After you vote, a share button lets you send the poll to friends: with their votes, your book could be next.",
      "The Kafka PDF now saves with its real name, and the margin wording on the literature page is clearer.",
    ],
  },
  {
    date: "2026-11-22",
    title: "From the PDF straight into its first chapter",
    items: [
      "After you download a course book, the panel now shows that book's first chapter in the app: one tap opens it, with the dialogues to hear, the answers to check and the words to practise. Free, no account.",
      "The download panel now speaks Turkish, Arabic, Ukrainian, French and Spanish too. Before, in those languages the PDF simply downloaded and nothing told you it had started.",
      "If you start the download without answering who the book is for, the panel now stays for a moment to confirm the download, with a link in case it did not start.",
    ],
  },
  {
    date: "2026-11-22",
    title: "Lessons: one rule, then you try it",
    items: [
      "A lesson no longer has to be read to the end before the first question. After the first rule and its quick check, Try it now takes you straight to the exercise.",
      "Keep learning carries on with the next rule, and the Learn switch brings you back to where you stopped, so nothing of the lesson is lost.",
      "The first screen of a lesson now says so: it names how many rules there are and that you practise after the first one. This works the same in English, Turkish, Arabic, Ukrainian, French and Spanish.",
    ],
  },
  {
    date: "2026-11-22",
    title: "Turkish: every level, A1 to C2",
    items: [
      "In Turkish mode, the button under each German explanation now opens Turkish from B1.1 to C2.2: rules, tips, examples, why an answer is right, and the meanings on the flashcards.",
      "Where the English compared German with English, the Turkish compares it with Turkish: -miş next to Konjunktiv I, -erdi next to würde, Turkish participles before the noun next to German relative clauses, -il/-in next to the Passiv.",
      "The 32 newer reading and listening exercises in A1 and A2 are now in Turkish too, and tapping any German word in A1–A2 shows its Turkish meaning.",
    ],
  },
  {
    date: "2026-11-22",
    title: "C1 and C2 explained in Spanish too",
    items: [
      "Spanish now reaches the top: in Spanish mode, the button under each German explanation opens Spanish from C1.1 to C2.2 as well, so every level from A1 to C2 can be read in Spanish.",
      "The language picker now says how far each language goes: French, Ukrainian and Spanish explain A1 to C2, Turkish and Arabic A1 to A2. Before, every language said A1 to A2.",
      "The language can now be changed from the top bar on every page, the course included: a globe and the short name (EN, ES, FR …) open the same list as on the home page.",
      "Inside the course, picking a language that does not explain the level on screen yet asks first, in that language, with Switch anyway or Cancel. Progress is kept either way.",
      "In French, Spanish, Turkish and Ukrainian, the home page, the About page and the course answer no longer say only A1 and A2 are in that language: they say every level is explained in it.",
      "Thirteen small slips in the English explanations fixed, in every language: a harbour called he, a café hunt asking for a rug that is not in the picture, an answer note naming the wrong wrong answer (einste), and examples that left out part of their German.",
      "The A2.1 book's last page no longer runs off the bottom: the answers to the longer texts now close the answers pages, and the picture credits have their page to themselves.",
    ],
  },
  {
    date: "2026-11-21",
    title: "B1 and B2 explained in Spanish on request",
    items: [
      "From B1 on, the explanations are in German. In Spanish mode, the button under each one now opens Spanish instead of English, from B1.1 to B2.2: rules, tips, examples, why an answer is right, and the meanings on the flashcards.",
      "Where the English compared German with English, the Spanish compares it with Spanish: the subjuntivo next to Konjunktiv I and II, the impersonal se next to the Passiv, cuyo next to dessen and deren, cuanto más … más next to je … desto.",
    ],
  },
  {
    date: "2026-11-21",
    title: "German explained in Spanish, A1 to A2",
    highlight: true,
    items: [
      "Choose Español on the home page or in Settings and the whole site speaks Spanish: menus, help, and every A1–A2 lesson and exercise, rewritten for Spanish speakers (der/die/das next to el/la, the cases next to lo/le, sein for both ser and estar, Sie conjugated like usted, the ch in Bach as the Spanish jota).",
      "Neutral Spanish for Spain and Latin America alike: where the words differ, both are given (billete/boleto, móvil/celular). The four A1–A2 books come in Spanish too, as free PDFs, and tapping a German word shows its meaning in Spanish.",
      "Every A1–A2 page has its own Spanish address under /es/. From B1 on, the explanations are in German with the English button, as in the other languages. The Spanish was written with AI: please tell us when something sounds off.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Corrections, C1.2 to C2.2",
    items: [
      "Flashcards: the C1.2, C2.1 and C2.2 decks no longer have cards cut in half (von, sein, Wo gehobelt wird) or cards whose German side was only a hint from an exercise (Schach und Bahn, über- inseparable, Möglichkeit als Wendung). Verbs like widersprechen and kosten now show their case on the back of the card.",
      "A dozen explanations corrected or made clearer, among them warteten … kämen in indirect speech, der Gefangene as an adjective used as a noun, sparsam as the positive word, Hobel and Klüpfel, the Fugen-s, zuzüglich and when a Bußgeldbescheid becomes rechtskräftig.",
      "German examples that had English labels inside them are now German throughout, and nine C2.1 introductions give the right number of sentences.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Explained in Ukrainian all the way to C2",
    items: [
      "The Ukrainian button under the German explanations now works up to the last level: C1.2, C2.1 and C2.2 are in Ukrainian too, with every rule, example, check and why, and the word meanings in the flashcards and picture hunts.",
      "Idioms get Ukrainian equivalents where there is one (der Bärendienst is «ведмежа послуга»), and wordplay that cannot travel keeps the German word beside the Ukrainian.",
      "Written with AI: please tell us when something sounds off.",
    ],
  },
  {
    date: "2026-11-20",
    title: "German FAQ: 36 questions everyone asks",
    items: [
      "New in the Library menu: the German FAQ. Why are all nouns capitalized? Der, die or das? Why is the verb at the end? Why does halb drei mean 2:30? Thirty-six questions, each with a short answer, a full explanation with tables and examples, and the exercises that practise it.",
      "Each answer also points to what else helps on the site: the noun and verb library, the verb pages, the games, the level pages and the books.",
      "A search box finds a question by any word in it, with or without umlauts: madchen finds Mädchen.",
      "The home page no longer jumps straight into the course when you come back. Continue learning is one tap away.",
    ],
  },
  {
    date: "2026-11-20",
    title: "B1 to C1.1 explained in Ukrainian on request",
    items: [
      "In Ukrainian, the button under the German explanations now opens Ukrainian instead of English from B1.1 to C1.1: every rule, example, check and why, and the word meanings. C1.2 to C2.2 follow.",
      "More corrections found on the way, in every language: a German slip in a B1.2 text (the lift's replacement, not the lift, was ordered), aufeinander, the word order of es mir, abschließend, and C1.1 flashcards that had been cut in half (einer Sache müde sein, als ob / als wenn).",
    ],
  },
  {
    date: "2026-11-20",
    title: "French: read aloud in French, shorter search titles",
    items: [
      "From B1, the French line behind « Français » under each sentence is now marked as French, so a screen reader reads it in a French voice instead of an English one.",
      "The French home page and placement test have shorter titles, so search results show them in full.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Corrections, B1 to C2",
    items: [
      "Flashcards: nine B1.1 cards that showed an adjective with a noun's meaning are gone, and a few meanings are fixed (wir führen, sich wenden an, vor Kälte, das Bezugswort).",
      "Each flashcard deck now states its real number of cards.",
      "About twenty explanations were corrected or made clearer, among them nachdem and bevor, the order of es and ihm, the litotes, ums Leben kommen and when a Bescheid becomes rechtskräftig.",
      "More German is spoken in the recorded voice: the B2.1 word lists, the grammar words in the A2.2 flashcards, and every verb form in the Word Library's verb tables.",
    ],
  },
  {
    date: "2026-11-20",
    title: "B1 to C2 explained in French on request",
    items: [
      "From B1 the explanations are in German. In French, the button under them now says « En français » and opens the explanation in French, not in English: every rule, example, check and why, up to C2.",
      "The word meanings from B1 on (flashcards, word lists, picture hunts) are in French too.",
      "Written with AI: please tell us when something sounds off.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Every level open in your language",
    items: [
      "In Turkish, Arabic, Ukrainian and French you can now go all the way to C2. A1–A2 is in your language; from B1 on the explanations are in German, with the English button beside them, as for everyone at that level.",
      "All twelve books are on the shelf, and the level check, the start page and Settings offer every level from A1.1 to C2.2.",
      "The word library, the stories, Kafka's Die Verwandlung, Wortblöcke, Ja oder Nein? and Schreib mir! open in every language too, in English for now.",
      "Scanning the audio code in a book now plays the recordings in every language, with the player's buttons in your language.",
    ],
  },
  {
    date: "2026-11-20",
    title: "German explained in French, A1 to A2",
    highlight: true,
    items: [
      "Choose Français on the home page or in Settings and the whole site speaks French: menus, help, and every A1–A2 lesson and exercise, rewritten for French speakers (der/die/das next to le/la, the cases next to le/lui, the Perfekt next to the passé composé).",
      "The four A1–A2 books come in French too, as free PDFs, and tapping a German word shows its meaning in French.",
      "Every A1–A2 page has its own French address under /fr/. The French was written with AI: please tell us when something sounds off.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Wortblöcke: a tidier ring",
    items: [
      "The meanings in the ring no longer overlap. They sit on fixed points like a compass: labels on the right grow to the right, labels on the left grow to the left, the star stays at the bottom.",
      "Five meanings per word on bronze, seven on silver and gold. A word keeps the same arrangement for the whole game, so pressing it again shows the same ring.",
      "While the ring is open the board dims a little, so the meanings are easy to read. With ring controls on, the tray shows only your stars.",
    ],
  },
  {
    date: "2026-11-20",
    title: "Downloads start right away",
    items: [
      "Only your first book download asks who the book is for. Every download after that starts at once.",
      "While a book downloads, a small card shows you something else that is free here: Wortblöcke, Kafka's Die Verwandlung, Maya's mystery story, the Schreib mir! chat or the level check. A different one each time.",
      "Tapping a download button twice no longer counts as two readers, so our numbers show how many people really take each book.",
    ],
  },
  {
    date: "2026-11-19",
    title: "Wortblöcke: press, slide, answer",
    items: [
      "New ring controls in Wortblöcke: tap the compass at the top to switch them on. Press a word and its possible meanings open in a ring around your finger. Slide to the meaning, keep sliding to the article (der up, das lower right, die lower left) and let go. One stroke, no searching in the tray. Tapping works too.",
      "Got a hint star? It waits in the ring straight down: flick to it to see and hear the word.",
      "The game's start screen no longer hides the top bar, so Back is always in reach, and Back now takes you to where you came from: home or your deck.",
      "Wortblöcke has its own place on the home page, with a little board that plays by itself and the best score so far.",
    ],
  },
  {
    date: "2026-11-19",
    title: "Find your page in the book",
    items: [
      "The bar above the book on screen now shows the page you are on, out of all the pages. Type another page number and press Enter to jump straight there, or use the arrows to turn one page (or one pair of pages) at a time.",
      "On a phone the bar is one tidy row of icons, and the page box floats at the foot of the screen, right under your thumb.",
      "On a smaller screen the buttons no longer squeeze together and cut off their names.",
    ],
  },
  {
    date: "2026-11-19",
    title: "Your say on the books",
    items: [
      "When you press Download on a book, a small panel asks who it is for: you, your class, your child or someone else. One tap on an answer starts the download, or press Start the download and skip the question. If you teach a class, you can tell us your school or course too.",
      "When you scan a code in a printed book and work on that page, a card asks how the book is going, once per book. If something isn't right, you can tell us what's missing or report a mistake. We already know which page you came from, so you only say what's wrong.",
      "Happy with a book? Share it with a friend in one tap, and if you like, write a sentence about it. With your permission, we may show it on the books page under \"What readers say\".",
    ],
  },
  {
    date: "2026-11-19",
    title: "Tell us how you like the site",
    items: [
      "After a while of practice, at the end of a good run, a small card in the corner asks how you like the site. One tap on the stars and it's done, and the × closes it. It never covers the exercise.",
      "If something isn't working for you, a low rating opens two short boxes: what didn't work, and what would help you learn German better. Both are optional and anonymous, and no login is needed.",
      "The card doesn't nag. After a rating it waits a week before asking again. After a close it waits until the next day, and after three closes in a row it stays away for a month.",
      "Want to say something now? The new Feedback button with the star in the top bar is always there.",
    ],
  },
  {
    date: "2026-11-18",
    title: "Read the book on screen like a book",
    items: [
      "The web version of each book has a toolbar: one page at a time, or two pages side by side as the printed book opens, with the cover on its own. A + and − zoom from 25 to 300 per cent, Fit width fills the screen across, and Fit page shows a whole page, or a whole pair of pages, at once. Your choice is remembered.",
      "Zooming or changing the view keeps the spot you were reading where it is, and the pages grow or shrink around it in a short, smooth zoom.",
      "When the book is bigger than the screen, the mouse pointer becomes a hand and you can drag the book around. A drag never opens a page code by accident.",
      "On a phone the book pages were squeezed to a narrower sheet than the printed one and a few lines ran past the foot of the page; both are fixed, and the pages on screen are now laid out exactly as in the PDF.",
    ],
  },
  {
    date: "2026-11-18",
    title: "Every picture checked, every photographer named",
    items: [
      "We looked at every photo in the books and the app again. Forty-three were swapped for new ones: photos where a private person is the main subject, posters and pictures made by someone else, and a few whose photographer could not be named. Captions changed where the new photo shows something else.",
      "Seven documents in the books are now set by us instead of photographed: the timetable in A1.2, the cinema listing in A2.2, the job advert in B1.1, the CV in B1.2, the poster in B2.1, the flyer in B2.2, and in C2.2 a job reference written in the famous code of German references (\"stets bemüht\"), with new exercises. The exercises on the others stay the same.",
      "Every photo now names its photographer exactly as they ask, with the licence and a link. A new page, Picture credits, lists them all, and each short credit under a photo links to it.",
      "The books and the credits page say what was made with AI: the word pictures (Google Gemini) and, with our editing, the texts (Anthropic Claude).",
      "The printed books have an imprint on page 2, and the photos that print across two pages are sharper.",
    ],
  },
  {
    date: "2026-11-18",
    title: "Easier to find, easier to use",
    items: [
      "Search titles that were too long for a results page are shorter now, among them some Turkish and Ukrainian pages and the A2 exercise on man, jemand and niemand, so the full title shows in a search result. The \"Where do you start?\" page now tells search engines what it is.",
      "The little dots under the photos on the home page are now big enough to tap with a thumb, and the language button and the \"Swipe for more\" label on the photos are darker, so their white text is easy to read on any picture.",
      "On a narrow phone nothing runs off the side of the screen any more: the home page in Turkish, the picture exercises in the web version of the books, the word lists and the dictionary all fit.",
      "Screen readers now read each exercise in the web version of the books by its title. Before, most exercises were announced without a name. The page tabs of the app quiz lists read the page and how many quizzes you have done, and the chapter pages have a clearer layout for screen readers.",
      "The button on the \"not in your language yet\" notice has a deeper colour, so its white text is easy to read.",
    ],
  },
  {
    date: "2026-11-18",
    title: "Arabic, right to left all the way",
    items: [
      "In Arabic, things now move the way the page reads. The study notes and the More panel slide in from the left edge instead of sweeping across the screen, lesson steps and pages slide in from the side you read towards, and a new question comes in from the right direction.",
      "The Learn | Practise switch no longer jumps out of its frame in Arabic, and the Choose / Type / No help bar is rounded at both ends again.",
      "Arrows on buttons kept pointing the wrong way while the mouse was over them; now they stay turned the Arabic way.",
      "Counts read the right way round: \"1 / 16\" no longer shows as \"16 / 1\" in lessons, chapters, the progress panel and the level check.",
      "The timelines in the lessons (seit, vor, für …) run left to right as one picture, as in the German, instead of putting the past on the future side.",
      "Smaller things: the German label above a sentence sits on the right like the rest of the page, the word under \"Question 1 of 10\" has its dot on the correct side, chat bubbles have their tail on the speaker's side, the grip on the phone panel is centred, and boxes, badges and cards keep their inner spacing on the correct side.",
      "The Arabic books: each chapter's opening photo runs across both pages as one picture again, with the words pinned on the right things, page numbers and the coloured edge tab sit on the outer edge of the page, and the title bar above the book keeps \"12 chapters\" in one piece.",
    ],
  },
  {
    date: "2026-11-18",
    title: "Your book and the app, page by page",
    highlight: true,
    items: [
      "The code at the top of every book page now asks once: Book or App. Book opens the page on the web, where your answers are checked against the key, the words become flashcards and the text is read aloud. App opens the app's quizzes for that very page. Your choice is remembered for the next code, and a Book | App switch at the top lets you change it any time.",
      "Every page of all twelve books, A1.1 to C2.2, has its own list of app quizzes. Each card says which exercise of the page it goes with and what you do in it, with its picture, its size and your medal once you have won it. From B1 on the lists are in German, like the books.",
      "Inside a quiz from a page list, the page is your deck: back goes to the page, and previous and next stay on it. Done quizzes turn green, each page tab counts what you have done, and the chapter shows how far along you are in per cent.",
      "The web version of each chapter got a new look, with the chapter's own photos, the reading as a chat, the word pictures up front and tidier exercise cards.",
      "The printed books explain the app on page 2, end every chapter with a line about it, and close each practice page with a gold challenge: finish the page on paper, then win gold in its app quizzes and tick them off. All books were printed again, including the Turkish, Arabic and Ukrainian editions.",
    ],
  },
  {
    date: "2026-11-16",
    title: "German for Ukrainian speakers: німецька з поясненнями українською",
    highlight: true,
    items: [
      "The site now speaks Ukrainian too: pick Українська in the language picker on the home page (or in Settings), and menus, buttons, help and the About page come up in Ukrainian.",
      "Levels A1.1 to A2.2 are fully in Ukrainian, with every lesson, explanation, hint and exercise written for Ukrainian speakers. The German cases are compared with the Ukrainian ones, du and Sie with ти and Ви, and German sounds are spelled in Ukrainian letters.",
      "The four A1–A2 books have Ukrainian editions, as free PDFs with their own covers, and tapping any German word shows its meaning in Ukrainian.",
      "Every A1–A2 page also has its own Ukrainian address under /uk/, so someone searching in Ukrainian can land straight on a lesson.",
    ],
  },
  {
    date: "2026-11-16",
    title: "The \"Your book\" line can be closed",
    items: [
      "The \"Your book\" shortcut on the course home used to stay forever once you had opened a chapter of the printed book in the app. It now has a × that hides it; opening a chapter again brings it back for that chapter.",
    ],
  },
  {
    date: "2026-11-15",
    title: "B1.2: eight new texts, in the app and in the book",
    items: [
      "Five readings of about 350 words with real facts: the Meistertrunk legend of Rothenburg and what the records say, the Elbe flood of 2002 in Dresden, Robert Koch and the tuberculosis bacterium, the airship Hindenburg, and how Germany learned to separate its waste.",
      "Three new listening pieces: a missed train on the morning of a job interview, an intern who deleted a folder on the server, and a radio feature on the invention of the MP3 in Erlangen.",
      "The facts were checked by Claude against web sources; the two friends, the intern and the radio speakers are invented. Every text shows a free-licence photo of its subject, with credit. Help is in German first, with English behind the button.",
      "The B1.2 word deck grew from 321 to 380 cards, each new card with a sentence from its text, and the B1.2 book gained the \"Mehr lesen und hören\" section with all eight texts. With this, every level from A1.1 to C2.2 has its eight new texts: 96 texts in all.",
    ],
  },
  {
    date: "2026-11-15",
    title: "B1.1: eight new texts, in the app and in the book",
    items: [
      "Five readings of about 350 words with real facts: the German four-day-week experiment of 2024, the country of 600,000 clubs, dual vocational training, the basic-income pilot with 122 people, and the allotment garden with its own federal law.",
      "Three new listening pieces: an interview with an electrician from Seville who stayed, a phone call with HR about holiday entitlement, and a feature on parental leave.",
      "The facts were checked by Claude against web sources; the interview, the phone call and the father in the feature are invented. Every text shows a free-licence photo of its subject, with credit. Help is in German first, with English behind the button.",
      "The B1.1 word deck grew from 286 to 346 cards, each new card with a sentence from its text, and the B1.1 book gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "A2.2: eight new texts, in the app and in the book",
    items: [
      "Five readings of about 200 words with real facts: how beer is brewed under a law from 1516, how the Brothers Grimm collected their tales, Dirndl and Lederhose, renting a flat in Germany, and the citizenship test.",
      "Three new listening scenes: advice at the pharmacy, a radio quiz describing two famous Germans, and a flat viewing in Leipzig.",
      "The facts were checked by Claude against web sources; the three scenes are invented. Every text shows a free-licence photo of its subject, with credit.",
      "The A2.2 word deck grew from 321 to 403 cards, each new card with a sentence from its text, and the A2.2 book, in all three editions, gained the \"Mehr lesen und hören\" section with all eight texts. With this, every level from A1.1 to C2.2 has its eight new texts: 96 texts in all.",
    ],
  },
  {
    date: "2026-11-15",
    title: "A2.1: eight new texts, in the app and in the book",
    items: [
      "Five readings of about 200 words with real facts: the first German train in 1835, Bertha Benz's drive of 1888, Germany's weather records, the 632-year building site of Cologne Cathedral, and where the Germans go on holiday.",
      "Three new listening scenes: asking the way in Heidelberg, choosing a present for a grandmother's eightieth, and an interview about a nurse's first day in Germany.",
      "The facts were checked by Claude against web sources; the three scenes are invented. Every text shows a free-licence photo of its subject, with credit.",
      "The A2.1 word deck grew from 248 to 307 cards, each new card with a sentence from its text, and the A2.1 book, in all three editions, gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "A1.2: eight new texts, in the app and in the book",
    items: [
      "Five short readings of about 150 words with real facts: three thousand kinds of bread, how the bottle deposit works, the city with more bicycles than people, the quiet German Sunday, and the night the Berlin Wall opened.",
      "Three new listening scenes: a visit to the doctor, a birthday invitation on the phone, and an interview with a baker who gets up at three.",
      "The facts were checked by Claude against web sources; the three scenes are invented. Every text shows a free-licence photo of its subject, with credit.",
      "The A1.2 word deck grew from 239 to 291 cards, each new card with a sentence from its text, and the A1.2 book, in all three editions, gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "A1.1: eight new texts, in the app and in the book",
    items: [
      "Five short readings of about 130 words with real facts: Hamburg in numbers, why so many Germans are called Müller, the four German-speaking countries, three flags and their stories, and the Sunday fish market at five in the morning.",
      "Three new listening scenes: a hotel booking spelled with A wie Anton, two friends in a Vienna coffee house, and a Monday morning hunt for a lost key.",
      "The facts were checked by Claude against web sources; the three scenes are invented. Every text shows a free-licence photo of its subject, with credit.",
      "The A1.1 word deck grew from 302 to 347 cards, each new card with a sentence from its text, and the A1.1 book, in all three editions, gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "C2.2: eight new texts, in the app and in the book",
    items: [
      "Five essays of about 750 words on language and thought: the ten-year fight over the spelling reform, Hannah Arendt and the banality of evil, the 23 Austrian words written into a European treaty, the non-word of the year, and the purists who invented Bahnsteig and Abteil.",
      "Three new listening exercises: a feature on the official notice nobody understands, a conversation with an interpreter who waits for the German verb, and a radio essay on Kleist's thinking while speaking.",
      "The facts were checked by Claude against web sources; the advice-centre scene and the interpreter are invented. All eight texts show a free-licence photo of their subject, with credit.",
      "The C2.2 word deck grew from 364 to 423 cards, each new card with a sentence from its text, and the C2.2 book gained the \"Mehr lesen und hören\" section with all eight texts. With this, every level from B2.1 to C2.2 has its eight new texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "C2.1: eight new texts, in the app and in the book",
    items: [
      "Five essays of about 750 words on economy and law: the year 1923 when money weighed nothing, the sixty-billion ruling that shook a government, the Wirecard billions that never existed, the world market leaders nobody knows, and Kafka's man from the country before the law.",
      "Three new listening exercises: a feature on workers in the supervisory board, a defence lawyer's closing speech, and a conversation about the court in Karlsruhe.",
      "The facts were checked by Claude against web sources; the trial and the two radio scenes are invented. All eight texts show a free-licence photo of their subject, with credit.",
      "The C2.1 word deck grew from 299 to 362 cards, each new card with a sentence from its text, and the C2.1 book gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "C1.2: eight new texts, in the app and in the book",
    items: [
      "Five essays of about 700 words: fourteen years of Bauhaus, who the Benin Bronzes belong to, the Sunday-evening crime ritual, the eternal fear of English words, and the cinema after streaming.",
      "Three new listening exercises: a feature on the forged diaries of 1983, an interview with a literary translator, and a feature on the radio play that frightened a country in 1951.",
      "The facts were checked by Claude against web sources; the interview and the features are invented scenes. Three texts show a free-licence photo of their subject, with credit.",
      "The C1.2 word deck grew from 263 to 417 cards, each new card with a sentence from its text, and the C1.2 book gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "C1.1: eight new texts, in the app and in the book",
    items: [
      "Five essays of about 750 words: where the Grimms' tales really came from, the Humboldt myth, the replication crisis in psychology, whether you think differently in German, and how a word gets into the dictionary.",
      "Three new listening exercises: a lecture on Gutenberg and his trial, a talk on the spelling reform and the fight over the ß, and a panel taking stock of 25 years of bachelor's degrees.",
      "The facts were checked by Claude against web sources; the lecture, the talk and the panel are invented scenes. Four texts show a free-licence photo of their subject, with credit.",
      "The C1.1 word deck grew from 274 to 407 cards, each new card with a sentence from its text, and the C1.1 book gained the \"Mehr lesen und hören\" section with all eight texts.",
    ],
  },
  {
    date: "2026-11-15",
    title: "B2.2: eight new texts, in the app and in the book",
    items: [
      "Five new reading texts of about 500 words: the Krefeld insect study, the Wadden Sea, two discoveries made by accident (X-rays and penicillin), the return of the wolves, and the bottle deposit that missed its own goal.",
      "Three new listening exercises with several voices: a town planner's talk on heat in cities, an interview with a sleep researcher about starting school later, and a public meeting on dimming the street lights.",
      "The facts were checked by Claude against web sources; the talk, the interview and the meeting are invented scenes about real debates. Six texts show a free-licence photo of their subject, with credit.",
      "The B2.2 word deck grew from 304 to 438 cards, each new card with a sentence from its text, and the B2.2 book gained the \"Mehr lesen und hören\" section with all eight texts, their questions and the answers.",
    ],
  },
  {
    date: "2026-11-15",
    title: "B2.1: the new texts in the book and in the word deck",
    items: [
      "The B2.1 book has a new section, \"Mehr lesen und hören\": the eight new texts on paper, each with its questions, a code that plays the recording, and the answers in the key. The PDF grew from 131 to 147 pages.",
      "The B2.1 word deck grew from 383 to 513 cards with the words of the new texts, and each new card shows the sentence from the text it came from on its back.",
    ],
  },
  {
    date: "2026-11-14",
    title: "B2.1: eight new texts to read and to listen to",
    items: [
      "B2.1 has five new reading texts of about 500 words each, nearly twice as long as the ones before: a village that owns its own power grid, a Spanish city that closed its centre to cars in 1999, voting at 16, a citizens' assembly drawn by lot, and two readers' letters that answer each other.",
      "Three new listening exercises with several voices: a radio debate about a speed limit on the motorway, an interview with a 26-year-old village mayor, and a town council deciding what happens to its open-air pool.",
      "The facts in these texts were checked by Claude against web sources. The interview, the council meeting and the letters are invented scenes about real debates.",
      "Each new text shows a photo of its subject, with the photographer's credit.",
      "Every question explains its answer, and the answer options are evened out so the longest one no longer gives the answer away.",
    ],
  },
  {
    date: "2026-11-12",
    title: "Turkish and Arabic pages search engines can find",
    items: [
      "Every A1–A2 page now has its own Turkish address under /tr/ and its own Arabic address under /ar/, already written in that language, so someone searching in Turkish or Arabic can land straight on a lesson in their language.",
      "Each page tells search engines about its English, Turkish and Arabic versions, so each reader is shown theirs.",
      "Opening such an address sets the site to that language, and the language picker takes you to the same page in the language you choose. Links inside the site keep you on those addresses.",
      "Some leftover English in Turkish and Arabic is translated now: the \"In progress\" badge, the medal hints, the section names and 65 rule titles in the lessons.",
    ],
  },
  {
    date: "2026-11-11",
    title: "Turkish and Arabic: every exercise opens, every answer stays German",
    items: [
      "Some A1–A2 exercises did not open in Turkish (and Arabic) when you tapped or swiped their card: they open now.",
      "A few German answers that look like English words, such as \"bin\" and \"hat\", were shown translated as if they meant a rubbish bin or a hat. They are German again, in the exercises and in the Turkish and Arabic books.",
      "In Arabic, the card's swipe hint and buttons now match the swipe: skip on the left, start on the right.",
    ],
  },
  {
    date: "2026-11-11",
    title: "German for Arabic speakers: الألمانية بشرح عربي",
    items: [
      "The site now speaks Arabic too: pick العربية in the language picker on the home page (or in Settings), and the whole site turns right to left, with menus, buttons, help and the About page in Arabic.",
      "Levels A1.1 to A2.2 are fully in Arabic: every lesson, explanation, hint and exercise, written for Arabic speakers. The German cases are compared with Arabic i'rab, the articles with «ال», and German sounds are spelled in Arabic letters.",
      "The four A1–A2 books have Arabic editions, as free PDFs with their own covers, and tapping any German word shows its meaning in Arabic.",
      "German always reads left to right inside the Arabic, so every full stop and question mark stays where German puts it.",
    ],
    highlight: true,
  },
  {
    date: "2026-11-11",
    title: "How did this one go last time?",
    items: [
      "Fill-in and dictation cards now carry a small row of dots in the corner: one dot for each earlier time you met that very sentence, green for right, red for wrong, newest on the right. A sentence you have never seen shows nothing.",
      "So before you answer, you can see whether this is one you keep getting right or one that keeps catching you, and slow down instead of guessing.",
      "Up to six past answers are kept per sentence, and they travel with your synced progress between devices.",
    ],
  },
  {
    date: "2026-11-11",
    title: "German for Turkish speakers: Türkçe açıklamalı Almanca",
    items: [
      "The site now speaks Turkish too: pick Türkçe in the new language picker on the home page (or in Settings), and menus, buttons, help and the About page are all in Turkish.",
      "Levels A1.1 to A2.2 are fully in Turkish: every lesson, explanation, hint and exercise, rewritten for Turkish speakers rather than translated word for word — the accusative compared with Turkish -i, the dative with -e, and German sounds spelled in Turkish letters.",
      "The four A1–A2 books have Turkish editions, as free PDFs with their own covers, and tapping any German word shows its meaning in Turkish.",
      "In Turkish, the site shows only what is already in Turkish, so you never land on an English page by surprise. The English site is unchanged.",
    ],
    highlight: true,
  },
  {
    date: "2026-11-11",
    title: "Your data, in your hands",
    items: [
      "Settings has a new Your data section: Download my data saves everything the site stores about you as one file — your progress in this browser and, if you are signed in, your synced progress, account details and forum posts.",
      "Signed in, you can now close your account yourself: it deletes your synced progress, your forum name, topics, replies and likes, and your sign-in address, without writing to anyone. Your progress in this browser stays unless you tick the box to delete it too.",
    ],
  },
  {
    date: "2026-11-10",
    title: "Your level, offline and out loud",
    items: [
      "Each level's page has a new Save offline button: it downloads every exercise, book chapter and recording of that level, so you can study on the U-Bahn or a flight without a connection.",
      "Your book in the app now reads every line and every word card in a real recorded voice, in all twelve books, instead of your device's voice.",
      "Ja oder Nein? has six new themes for higher levels, with questions written in the grammar of the level: Which colleague are you? and Which neighbour are you? at B1, What kind of arguer are you? and Which tenant are you? at B2, What kind of reader are you? at C1 and What kind of speaker are you? at C2.",
      "The game now deals the themes of your level first, and never one above it, and every question, old and new, is read aloud in a recorded voice.",
      "In the second Maya story, most of the narration and the voices of Oma Hartmann and the courier are now properly acted.",
    ],
    highlight: true,
  },
  {
    date: "2026-11-10",
    title: "A written reason under every miss, A1 to C2",
    items: [
      "All 3,839 fill-in sentences across all twelve levels now carry their own explanation: miss a gap and you see the rule as it applies to that very sentence — why it is fährt, why im Park, why dessen and not deren. From B1 the reason is in German, with English one tap away.",
    ],
    highlight: true,
  },
  {
    date: "2026-11-10",
    title: "Every mistake explained, for real",
    items: [
      "Fill-in exercises now say why: a wrong answer shows the right one and the rule behind it — a matched note about that exact slip, or the hint that used to disappear the moment you answered. From B1 the note is in German, with English one tap away.",
      "The picture hunt teaches on a missed article: \"it's die, not der\" now comes with the ending rule, the same tip the flashcards give.",
      "Speaking exercises show the tutor's corrections with your score, not just a number: what you said, the right way, and why.",
      "In speaking and writing reports, the tutor's reason for each fix is kept and shown instead of being stripped out.",
      "The book's word cards no longer read notes like \"(+ gen.)\" or arrows aloud — you hear only the German.",
    ],
  },
  {
    date: "2026-11-10",
    title: "Easier to find in a search",
    items: [
      "Search engines now get a complete map of the site: the start page and the Wortblöcke puzzle were missing from it.",
      "A mistyped address shows a proper \"page not found\" message right away, with a link back to the start.",
    ],
  },
  {
    date: "2026-11-09",
    title: "Photos everywhere, one calm style",
    items: [
      "The home page's How it works, the About page and the exercise lists of each level now show real photos of Germany instead of the old drawings.",
      "Buttons, cards and panels across the site share the same small corners, from Settings to the games.",
      "On the home page you can swipe through the slides one at a time, with your finger or the mouse, and each slide's button sits right under its headline.",
      "The course page opens straight on your cards, without a title above them.",
      "Two dark night photos in the deck are brighter, and one photo in the B2.2 book was cropped.",
    ],
  },
  {
    date: "2026-11-08",
    title: "Your book and the app, working together",
    items: [
      "Every page of the twelve books now has a small code. Scan it or type it in, and that chapter opens in the app: check your answers against the key, learn the chapter's words with flashcards, and hear the texts read aloud.",
      "The app remembers where you are in your book, so the course home shows your book and the chapter you are on.",
      "The Book button on each level opens the book to read online, with Print and Download. The separate level workbooks are gone: the books replace them. The worksheet page now prints your own practice sheet.",
      "A new home page: real photos of life in Germany, and a few slides on how the course works.",
      "The deck has a new look: each card shows a photo from its book chapter, and the same photo is inside the exercise instead of the old drawings.",
      "Cards, buttons and exercise screens share one calmer style, with smaller corners and no coloured stripes.",
      "Stories now live under Games in the Library menu, and no longer turn up in the deck or the exercise list. The sing-along songs are gone for now.",
    ],
    highlight: true,
  },
  {
    date: "2026-11-08",
    title: "From B1, German comes first",
    items: [
      "All twelve books are on one page now, The books, in the Library menu. Reading a book online has the menu on top and a way back to where you came from.",
      "In the books, words without a picture sit in a tidy list under the picture tiles instead of leaving holes, and a few more words got their picture.",
      "From B1 up, translations of sentences wait behind an English button, so you try the German first. Word meanings are still one tap away. If you prefer them always on, there is a switch in Settings.",
      "The B1 to C2 books no longer print a translation under each reading.",
      "Every explanation from B1 to C2 is now in German, in the app and in the books, written for your level. In the app, an English button next to each rule shows it in English whenever you need it.",
      "A new A2.2 lesson, Grammatikwörter, teaches the German words for grammar first, and the B1 to C2 books list them with their English at the front."
    ],
  },
  {
    date: "2026-11-06",
    title: "Eleven new books: the whole course, from A1 to C2",
    items: [
      "There is now a free book for every level, A1.1 to C2.2: twelve books of 131 pages each. Download them from the shelf on the home page, or look inside first.",
      "Each chapter is one place: words pinned on a photo, a funny story, two grammar pages, a real German document to read and the practice.",
      "Every QR code in the PDFs is also a link, so you can tap straight through to the listening, the tutor and the exercises.",
    ],
    highlight: true,
  },
  {
    date: "2026-11-06",
    title: "The codes in the A1.1 book are now links",
    items: [
      "In the A1.1 PDF you can now click or tap any QR code: the listening, the tutor and the exercise open straight away, without a second phone to scan with.",
      "Each code now has its full short address printed next to it, so on paper you can type it into a browser if your camera will not read the code.",
    ],
  },
  {
    date: "2026-11-06",
    title: "Schreib mir! moves out of the deck and into the Library",
    items: [
      "Schreib mir! characters no longer turn up in your deck, and a chat you have started no longer comes back in every hand. The deck is for exercises and quick surprises.",
      "Schreib mir! is now in the Library menu, and you do not have to meet anyone first: every character is open, except the ones hidden behind a secret ending. The list opens on your own level, and the level chips show the others.",
      "Your chats and the characters who like you are all still there. If a chat ends without a like, you can try that character again from the start.",
    ],
  },
  {
    date: "2026-11-05",
    title: "The A1.1 book: a real cover, and nothing cut off",
    items: [
      "Deutsch A1.1 · Erste Schritte has a proper front and back cover. The front is the Munich market with its German words pinned on the stall, the seller and the apples; the back shows all twelve places, what you can do after the book, and a code to the site.",
      "Fixed: on about fifty pages a fact box, an exercise or a word list ran past the foot of the page and was cut off, and some \"Schreib mit!\" boxes had no lines left to write on. Every page now fits: crowded pages set their type a little smaller, and each chapter's opening page gives its words more room.",
      "The home page now offers the new A1.1 book as the free download, with its cover. The old whole-A1 book and its test-copy offer are gone for now, until a new A1 book is ready.",
      "Die Verwandlung, the annotated Kafka reader: the text sits 5 mm further from the binding, so the printed book is easier to read near the spine.",
    ],
  },
  {
    date: "2026-11-04",
    title: "Wortblöcke: medals, more help, and games you can come back to",
    highlight: true,
    items: [
      "Pick a medal before you play. Bronze colors every block by its article, in the app's own article colors — blue der, pink-red die, green das, as in word help and the gender tables; ochre for words without one — so the colors teach while you stack.",
      "Silver plays with colors that have nothing to do with articles (ochre, plum, slate, orange): the color tells you nothing, you have to know. Gold deals the fewest stars, and a missed article is no longer written on the block for you — the lesson line still shows it.",
      "Bronze is generous with hint stars: three in the tray from the first move, up to three at once, and a new one about every second word. Silver deals some, gold few.",
      "A word revealed by a star now also stays in the lesson line above the tray until your next move, just like the lesson after a mistake.",
      "Your game is saved as you play. Leave mid-game — Back, another page, closing the tab — and the start screen greets you with the unfinished game (medal, level, points): Weiterspielen picks up exactly where you were, New game starts fresh. A finished game clears its save.",
      "Back now steps out one level: from a game to the medal choice, from there to your deck. Your medal is remembered, shown by the level badge while you play, printed as a small ribbon next to your name on this device's Bestenliste, and can be switched on the game-over card before Nochmal.",
      "The der/die/das buttons and lessons in the game use the same app article colors too.",
      "A lost golden set now costs one block more: the board refills like for like and drops one extra on top.",
    ],
  },
  {
    date: "2026-10-31",
    title: "Wortblöcke remembers the words you miss",
    items: [
      "Every word you miss goes into your word book, and the game deals it back — about every fourth new block is one of your learning words — until you answer it right twice in a row. Then it graduates, with a little 📖 Gelernt! on the board.",
      "The lesson after a mistake no longer fades on a timer: the right word, article and translation stay under the board until your next move. Read at your own pace — this is a learning app.",
      "A missed word stays marked on the board: tap it any time to see and hear its meaning again, free of charge (marked words pay silver, as shown words always did).",
      "The game-over card now tells your learning story: how many new words you met, how many learning words came back, and how many you learned for good.",
      "Golden sets now follow the board in BOTH directions: a same-color word that comes to touch the gold turns golden and joins the set, just as a cut-off word drops out — what you see hanging together is exactly what you must clear.",
    ],
  },
  {
    date: "2026-10-31",
    title: "The level test wears the quizzes' clothes",
    items: [
      "The placement test's answers are now drawn by the very same component as the course quizzes — the serif choice buttons with their little number chips — so your first screen and your daily practice look like one app. Future restyles hit both at once.",
      "Its question card matches too: the same width, padding, terracotta category label and sentence type as a deck quiz, instead of the test's own look-alike.",
      "The level line above the test now moves only when a whole part is done (words, grammar, reading, listening) — a marker drifting after every single answer pulled your eye away from the question.",
    ],
  },
  {
    date: "2026-10-30",
    title: "Wortblöcke: a word puzzle in a falling-block well",
    highlight: true,
    items: [
      "A new game: German words are blocks of letter squares in four colors, stacked in a well. Pair a block with its English in the tray — either order — and name the article for a noun. Every word is spoken as you earn it.",
      "Fill a row in ONE color and everything connected to it turns golden: match one golden word and you are in an all-or-nothing run — clear the whole set for the jackpot, miss once and it dissolves without points.",
      "Mistakes drop new blocks onto the board, Tetris-style; overflow the top and the game is over. The board warns you when space runs short.",
      "Move and rotate blocks to engineer your lines — you start with one of each, and right articles, landslides and golden lines earn more.",
      "The words are the course's own, level by level: points climb you from A1.1 towards C2.2, the grid grows with you, and past C2 the Meister tier brings Fernweh, Mumpitz, Tohuwabohu and friends.",
      "Find it under Wortblöcke in the footer, or let it turn up in your deck as a surprise alongside the stories, songs, chats and Ja oder Nein?",
      "Polished after a design review: words are written as German writes them (nouns with their capital letter), tapping a block speaks it, and a missed article is worn on the block from then on — read it every time you look, though it only pays silver now that it has been shown.",
      "When the board pulses with Achtung, earned words stop refilling: matching your way out of danger is now a real rescue. And the game-over card tells the whole story — score, level, words earned, lines won, and your best.",
      "Fairer endings: a word too long for the current grid waits for a bigger level instead of ending the game, a block stands up when only standing fits, and the game is over only when truly nothing can land any more. Wortblöcke also joined the Library menu.",
      "An arcade Bestenliste: make the top hundred and sign it with five letters in proper letter boxes — and with the World tab, your name goes onto a global board every player can see. The champions greet you right on the title screen.",
      "A golden line is now ONE connected shape: the gold floods only through touching same-color words, distant lines are their own sets, and bigger grids plus a no-full-width rule keep the board honest. Long words always lie flat — no more impossible pillars.",
      "Much more to learn: each level's word bag grew to as many as 220 words (the decks plus the word check's hand-picked bank), never-played words always come first, and repeats return longest-forgotten first.",
      "Nicer hands: drag a chip onto its block if you prefer, the grabbed word grows its own arrow and rotate handles (only the moves that are possible), and the next words wait in a little dock under the top bar.",
      "A hint star sometimes turns up among the chips: spend it on any word to see and hear what it means — shown words pay silver. Perfect clears, long words and first-try articles all pay bonuses.",
      "An illustrated So-spielst-du guide opens before your first game, with little pictures of every rule, and the word audio now answers instantly instead of after a cloud round-trip.",
      "Every word in every level's bag now has its own studio recording — the 126 that used to fall back to the device voice (compass nouns, the fancy C-level words) were recorded, so the whole game speaks in the same natural voice.",
      "The how-to-play sheet behaves on phones: it fits the screen, the rules scroll under your finger, the start button stays pinned at the bottom, and a close button is always there — even on your very first visit.",
      "Every mistake teaches now: a wrong pairing, a wrong article or a lost golden set shows and speaks the right word with its article and translation — on a readable white pill over the block, and full-size on the tray line for a few seconds.",
      "A word already wearing its article badge goes straight to the der/die/das question when you tap it — the meaning is in view, no need to pair it again. A small ✕ puts the question away for later (never mid-run).",
      "The high-score name is a real text box drawn as five letter cells: type, correct and move the caret like anywhere else — the invisible-input trick that left phone keyboards dead is gone, and all five letters stay visible.",
      "No more twin chips: two different German words that share one English translation (lila and violett are both purple) can no longer be on the board at the same time — tapping the right meaning was being counted wrong when you caught the twin.",
      "Golden sets now follow the board honestly: when clearing other words shuffles the stack and a golden word loses touch with its line, its gold comes off and it is out of the set — only what still hangs together must be cleared.",
      "A golden word wearing its article badge starts the run straight from the der/die/das question when you tap it — and until you actually pick an article, the ✕ lets you back out, because the run only begins with your answer.",
      "On a computer the game now fills the same comfortable column as the course's quizzes instead of a narrow phone strip — bigger board, bigger letters; phones look exactly as before.",
      "Fixed a run-breaking bug: when a golden run's FIRST word was a noun, the game lost track of its own set after the article was answered — every further golden word was refused with “Erst die goldene Zeile!”. Runs now accept all their words again.",
    ],
  },
  {
    date: "2026-10-29",
    title: "A friendlier first ten minutes",
    items: [
      "The placement test's progress strip is now the level line itself: twelve stops from A1.1 to C2.2, with a marker that drifts as your answers move you up or down, plus how many minutes are left. One glance says how far you are and where you are landing.",
      "Every question now sits on a card like the ones in your deck, with the next card peeking out underneath, and a short breather separates the four parts: Words done, next Grammar.",
      "In a hurry? You can skip the rest of the test at any point: you land on the result with our best guess so far and pick your level yourself.",
      "The test feels alive now: cards slide in, every tap answers with a small sound and a highlight, the recording shows it is playing, a little walker and their dachshund cross the page as you go, and your result arrives with a proper celebration.",
      "The level picker on the result page is drawn as a staircase, and picking a level tells you in plain words what it means.",
      "The very first screen opens with a scene: a walker and a dachshund with a suitcase setting off along the stepping stones from A1 to C2. The three ways in arrive one after the other, and your choice is confirmed before the page moves on.",
      "All of it respects the Calm effects setting and your system's reduced-motion preference.",
    ],
  },
  {
    date: "2026-10-28",
    title: "Start at your level, and the new A1.1 book",
    highlight: true,
    items: [
      "Your first visit now asks where you start: new to German, find my level, or I know my level. Nobody has to begin at A1.1 by default any more.",
      "A placement test, about ten minutes: tap the words you know, twelve grammar gaps that get harder or easier as you answer, one text to read and one to listen to. It tells you the sub-level to start at and sets your deck there in one tap. Find it any time under Your level.",
      "Deutsch A1.1, the new book, is free to download: twelve chapters, each a real place in Germany, with the words pinned to the photo, a story, two grammar pages, a real sign or menu to read, and the practice. 131 pages.",
      "The top menu is simpler: the twelve levels moved to the footer.",
    ],
  },
  {
    date: "2026-10-26",
    title: "Offline, an imprint, and the gaps the review found",
    items: [
      "The site now works offline: every page, picture and audio clip you have opened once stays on your device, so a lesson started at home carries on in the U-Bahn. New releases arrive on the next online visit.",
      "A legal page with the imprint and a full privacy notice, linked from every footer: what is stored, which services are involved, and what your rights are.",
      "The forum has house rules, and every topic and reply has a Report link that opens a pre-filled report for a moderator.",
      "C2.2 gets its dictation, the only level that had none: twelve sentences of a research abstract on sleep and memory, with the formulas, the written-language prepositions and the compounds that only the ear decides.",
      "A1.1 now teaches four things its own syllabus promised: möchte joins sein and haben, kein and keine join the article grid, ordinal numbers (der erste Mai, der dritte Juni) join the big numbers, and the points of the compass join the countries.",
      "The A1.2 flashcards finally hold the body words the Körper exercise teaches, and the A1.1 deck gets its languages, nationalities, the compass and die Familie: 302 cards at A1.1 and 239 at A1.2.",
      "The multi-speaker listening passages (the job interview, the radio survey, the podcast and the C2.2 panel) are now heard with a different voice per speaker.",
      "About four hundred new flashcard pictures for B1 to C2: the office, the surgery, the workshop, the park, the building site, the lab, the hospital ward, the theatre, the airport, the farm, the antique shop and the harbour.",
      "The A1 study book follows the course: möchte stands beside sein and haben, kein and keine sit in the article table, and the countries page teaches im Norden, im Süden, im Osten, im Westen. The A1.1 PDF is reprinted.",
    ],
  },
  {
    date: "2026-10-25",
    title: "C2.2 on paper: Zwischen den Zeilen",
    highlight: true,
    items: [
      "The C2.2 PDF is now a 58-page study book written for paper, the last of the twelve. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Twenty topics in three parts. Between the lines: Pflicht and Neigung, ausgerechnet and erst, what a hint really asks, saying it one step up, die Steuer and das Steuer, the idioms of commentary and Latin words like de facto. Official and academic German: Es ist davon auszugehen, kraft and binnen, the nominal style, an official letter in plain words, mit Dr. Weber, der Leiterin, Er soll es gewusst haben, Das lässt sich lösen and Kaum war er da. Argument and literature: holding your ground in a debate, the Erörterung, Marillen and Velo, writing a review and two comic poems.",
      "Seven listening exercises with QR codes, a picture dictionary of 32 words from the antique shop and the harbour, and every practice page filled to the bottom.",
    ],
  },
  {
    date: "2026-10-25",
    title: "C2.1 on paper: Stil & Register",
    highlight: true,
    items: [
      "The C2.1 PDF is now a 58-page study book written for paper. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Twenty topics in three parts. Words and register: business and law, kriegen, bekommen and erhalten, words that belong together, sparsam or geizig, durchaus and keineswegs, proverbs and eine der größten Städte. Building words and sentences: der Opfer gedenken, long compounds, glaubwürdig and termingerecht, sich verrechnen and ersteigern, Um ein Haar wäre ich gestürzt, indes and wiewohl, and saying it in another grammar. Style and texts: the Konjunktiv I in reports, rhetorical devices, giving a speech, leading a discussion, satire and a short story.",
      "Seven listening exercises with QR codes, a picture dictionary of 32 words from the workshop and the farm, and every practice page filled to the bottom.",
    ],
  },
  {
    date: "2026-10-25",
    title: "More to write in every study book",
    highlight: true,
    items: [
      "The practice pages in all ten study books, A1.1 to C1.2, ended half empty. They are filled now: about 400 new exercises, sized to the room on each page.",
      "New kinds of exercise: find the mistake (one typical error to correct), say it another way, translate from English, and write about yourself. Every answer is in the key at the back.",
      "When you have to write a whole sentence, the line now runs the full width under it, so there is room for your handwriting.",
      "The review pages have more mixed practice too, and every new exercise uses only German the book has already taught.",
    ],
  },
  {
    date: "2026-10-25",
    title: "Forum links work when you reload",
    items: [
      'Reloading a forum topic, or opening a link to one someone sent you, showed "Page not found". The topic now opens, every time.',
    ],
  },
  {
    date: "2026-10-25",
    title: "We count less about your visit",
    items: [
      "The site's anonymous visit statistics now record only the big moments: opening a page, starting and finishing an exercise, signing in, downloading, posting and sharing. Single swipes, rounds and taps are no longer counted.",
      "Nothing is counted until you tap, click or press a key, so automated visitors stay out of the numbers. As before, there are no cookies and nothing that identifies you.",
    ],
  },
  {
    date: "2026-10-24",
    title: "Flashcards tell you the gender rule",
    items: [
      'Miss a noun in the flashcards, and the back of the card now tells you its ending rule: "words ending in -ung are always die", "-chen are almost always das", "-er are usually der".',
      'When the noun breaks the rule, the card says so: "words ending in -er are usually der, but Mutter is an exception." Exceptions are where the article trips you up, so they get a warning of their own.',
    ],
  },
  {
    date: "2026-10-24",
    title: "Tap a word, get the right meaning",
    items: [
      'Tap "arm" and you now get "poor", not the body part. In "die Kluft zwischen Arm und Reich" the panel explains the phrase too. Thanks for the report!',
      'More words that shared a spelling with a noun now show their own meaning: recht, stolz, wert, perfekt, taub, deutsch, kraft, and verbs like träumen, frühstücken, duschen, begriff (begreifen), gerät (geraten) and angeboten (anbieten).',
      '"Sieben" at the start of a sentence is seven again, not a kitchen sieve. "Morgen" at the start of a sentence reminds you it often means tomorrow.',
      'In reported speech, "wolle", "solle" and "müsse" now say "wants", "should" and "must" instead of all saying "could".',
    ],
  },
  {
    date: "2026-10-24",
    title: "The forum shows what still needs an answer",
    items: [
      'The forum list now shows only open topics. Answered topics wait, folded, under "Answered" at the bottom, next to "Fixed". One click opens either, and search still finds every topic.',
    ],
  },
  {
    date: "2026-10-24",
    title: "One voice at a time: for screen readers and for hearing",
    items: [
      'New setting: "Say questions and answers aloud". It is on by default. If you use a screen reader, turn it off, so the course\'s voice and your screen reader don\'t talk over each other. The play buttons still work, and the picture hunt\'s Listen step still says its word, because that word is the question.',
      'With "Show the text in listening exercises" on, the picture hunt\'s Listen step writes the word you hear: the noun only, never its article.',
      "Leave an exercise right after answering, and the answer is no longer spoken on the next page.",
      "The Accessibility section of the About page now lists exactly what the course does for screen readers, the keyboard, hearing, seeing, typing and motion.",
    ],
  },
  {
    date: "2026-10-24",
    title: "The picture hunt asks out loud",
    items: [
      "After you answer in the picture hunt or the flashcards, the voice says the right word, right or wrong, while you still see it: sound, picture and word together.",
      "Every step of the picture hunt now says its question aloud, once, as soon as it appears. Bronze says it whole: \"Wo ist die Brille?\". Silver says only the noun, \"Brille\", so the article stays yours to choose. Gold, as before, says only the noun.",
      "After a first-try find on bronze the voice no longer repeats the answer you just heard, so the run moves on faster. After a miss, and on silver and gold, you still hear the answer with its article.",
    ],
  },
  {
    date: "2026-10-24",
    title: "Your level: how many German words do you know?",
    highlight: true,
    items: [
      "New in the menu: Your level. The word check shows you German words, screen by screen, and you tap the ones you know. It takes about two minutes, and the words get harder as you go.",
      "A few words on every screen are made up. Tapping them lowers your result, so tap only the words you are sure about. It keeps the answer honest.",
      "At the end you see about how many German words you know, your level, a bar for every level from A1.1 to C2.2, and the words to learn next. No marks, no medals.",
      "It also suggests a level and a pace for your deck, and one tap sets your deck up that way. Or choose your own.",
      "Your checks are kept on the Your level page, so the next one shows how many words you gained. Once a month the check turns up in your deck as a card too.",
    ],
  },
  {
    date: "2026-10-24",
    title: "Sharper covers on the study books",
    items: [
      "The covers of the A1.1 to B1.2 study books were blurry when printed. They are sharp now, in the PDFs too.",
    ],
  },
  {
    date: "2026-10-24",
    title: "C1.2 on paper: Andeuten & Formulieren",
    highlight: true,
    items: [
      "The C1.2 PDF is now a 54-page study book written for paper. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Twenty topics in three parts. How sure you are, and who says so: culture and the media, Er dürfte im Stau stehen, Das Bild soll gestohlen worden sein, reporting in the Konjunktiv I, saying it at the right strength, Das hätte vermieden werden können, and particles and irony. Words and forms: be-, ver- and ent-, úmfahren and umfáhren, word families, die Eltern and die Studierenden, idioms of commentary, and mit dessen Hilfe. Texts and register: holding a text together, saying it in another grammar, a report in the nominal style, from a chat to a formal e-mail, phrases for a talk, a forum post and a complaint, and reading literature.",
      "Eight listening exercises with QR codes — four experts on free museums, a radio report on volunteers, hedges, irony, a dictation of idioms, an interview on heat in the city, a column on always being reachable and a radio play — and a picture dictionary of 32 words from the newsroom and the airport.",
    ],
  },
  {
    date: "2026-10-24",
    title: "C1.1 on paper: Verdichten & Verbinden",
    highlight: true,
    items: [
      "The C1.1 PDF is now a 54-page study book written for paper. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Twenty topics in three parts. The language of research: the words of a study, packing a sentence into a noun phrase and unpacking it again, anlässlich, mangels and zwecks, sich einer Sache bewusst, zur Anwendung kommen, and choosing a tense on purpose. Passive substitutes and participles: Er bekam das Buch geschenkt, überschaubar and nachvollziehbar, der zu prüfende Antrag, In Berlin angekommen, …, long noun phrases, and describing a graph. Connecting an argument: sofern, zumal and geschweige denn, gleichwohl and mithin, every adverbial link in three forms, weder … noch, presenting a topic and writing a summary.",
      "Seven listening exercises with QR codes — why music moves us, a dictation of academic German, a graph, a panel on tablets in school, an essay on boredom, a lecture on language and thought and a talk on the attention economy — and a picture dictionary of 32 words from the hospital room, the backstage and the lecture hall.",
      "In the B2.1 and B2.2 books, a few diagrams that ran off the right edge of the page now fit.",
    ],
  },
  {
    date: "2026-10-24",
    title: "B2.1 on paper: Berichten & Argumentieren",
    highlight: true,
    items: [
      "The B2.1 PDF is now a 54-page study book written for paper. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Twenty topics in three parts. Passing on what others say: politics and the news, Er sagt, er sei krank, the reported past, questions and requests, indirect questions, and the fixed little words after verbs, describing words and nouns (warten auf, stolz auf, die Kritik an). The passive and its friends: muss gelöst werden, ist gebaut worden, wird geöffnet or ist geöffnet, Hier wird getanzt, lassen, der um acht ankommende Zug, and the endings that give the gender away. Arguing: trotzdem, daher and sonst, the order of the middle of a sentence, wegen des Regens and nach dem Essen, dass or zu, Du brauchst nicht zu kommen, and writing a Stellungnahme.",
      "Five listening exercises with QR codes — the radio news, a dictation, a letter to the paper, a text about working from home and a debate about a car-free city centre — and a picture dictionary of 32 words from the hotel lobby, the building site and the polling station.",
    ],
  },
  {
    date: "2026-10-24",
    title: "B2.2 on paper: Was wäre, wenn?",
    highlight: true,
    items: [
      "The B2.2 PDF is now a 54-page study book written for paper. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Twenty topics in three parts. What isn't so: the environment, Wenn ich reich wäre …, Du hättest anrufen sollen, als ob, Er wird den Zug verpasst haben, Er soll reich sein, and eben, halt, schon and wohl. The written style: aufgrund and infolge, nouns made from verbs, bei Regen and durch Sparen, eine Entscheidung treffen, die geplanten Maßnahmen, Das lässt sich lösen, and endings like -lich, -los and -bar. Arguing well: five ways to say although, während and dagegen, wer, was and wo, damit and dadurch, jemand and welche, and a complaint letter that gets an answer.",
      "Five listening exercises with QR codes — a text about the climate, a dictation of what-ifs, a doctor on the radio, a book review and a talk about sleep — and a picture dictionary of 32 words from the eco flat and the lab.",
    ],
  },
  {
    date: "2026-10-23",
    title: 'A third song: "Wie bitte?", and a page for all songs',
    items: [
      "New song: Max's first date with Lena, survived on five German words. Too loud, too fast, a plate of snails and the bill: Wie bitte?, Noch einmal, bitte, Langsam, bitte, Ich kenne das Wort nicht, Was bedeutet …?, Können Sie das erklären? and Ich verstehe nur Bahnhof.",
      "It turns up in your A1.1 deck after the listening exercise where you introduce yourself, and the English for every German line is right under the lyrics.",
      "Songs in the menu now opens a page with all the songs. Each one has its own play button, so you can listen right there, and a link to its lyrics.",
      "A song's page keeps the menu at the top, and its back arrow takes you to the list of songs.",
    ],
  },
  {
    date: "2026-10-23",
    title: "The picture hunt: a walkthrough, half points and flip cards",
    items: [
      "The first time you open a picture hunt, a short walkthrough shows how it works: find the thing, zoom in, what the colors mean and the three medals. The ? button brings it back.",
      "Found it on a later try? That is now half a point, shown in yellow on the run bar, instead of a miss. A find on the first try is still green, and a thing that had to be shown is red.",
      "The Listen step now says only the noun, without der, die or das, so the article is yours to know. Every word is recorded in the same natural voice as the rest of the course.",
      "Cards turns the room into flip cards of its words, to learn them before you hunt. They have their own runs and medals.",
      "Audio on phones: the spoken question plays even when the hunt moves on by itself, without a tap first.",
    ],
  },
  {
    date: "2026-10-23",
    title: "B1.2 on paper: the sixth study book",
    highlight: true,
    items: [
      "The B1.2 PDF is now a 46-page study book written for paper. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Seventeen topics: technology, the written past (sagte, brachte, ging, kam), the past before the past, nachdem, bevor and während, the passive now and in the past, rules on signs, the nouns that grow an -n, um … zu, damit and indem, dessen and deren, zwar … aber, Hätte ich doch …!, trotz and wegen, das lachende Kind, denn, doch, ja and mal, -heit and -keit, and writing a story where something goes wrong.",
      "Timelines show what happened first: Als ich ankam, war der Zug schon abgefahren — and where nachdem, bevor, während, seit and bis sit.",
      "Three listening exercises with QR codes — an office computer disaster, a train announcement and a podcast about stress — and a picture dictionary of 32 words.",
    ],
  },
  {
    date: "2026-10-22",
    title: "Kafka as a printed book",
    items: [
      "Die Verwandlung with the words in the margin is now also a paperback, a hardcover and a Kindle book on Amazon. The links are under the free PDF on the Literature page and on the book's own page; the PDF stays free.",
    ],
  },
  {
    date: "2026-10-22",
    title: "B1.1 on paper: the fifth study book",
    highlight: true,
    items: [
      "The B1.1 PDF is now a 46-page study book written for paper, like the A books. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Seventeen topics: the world of work, adjective endings after der, after ein and with no article at all, bigger and best before a noun, die Deutschen and etwas Neues, würde, hätte and wäre, the future with werden, der Kollege, mit dem …, the genitive, als, wenn and obwohl, falls and da, zu + verb, es gibt and es lohnt sich, worauf and darauf, and formal and informal e-mails.",
      "Every topic has a drawing that explains it: the path from job advert to contract, the window of -e endings, cut the d- and glue the rest, a chart for the three jobs of werden, and one for als or wenn.",
      "Two listening exercises with QR codes — a job interview and a radio survey — and a picture dictionary of 32 words.",
    ],
  },
  {
    date: "2026-10-21",
    title: "A2.2 on paper: the fourth study book",
    highlight: true,
    items: [
      "The A2.2 PDF is now a 46-page study book written for paper, like the books before it. It replaces the old generated workbook and is on the Workbooks shelf with its own cover.",
      "Seventeen topics: where things are and where they go (Wo? and Wohin?), ich freue mich, weil and dass, wenn and deshalb, polite wrapped questions, verbs with their little word, at the doctor's, clothes and the endings of describing words, advice with sollte, der Mann, der …, the past of fairy tales, das wird gemacht, am schnellsten, building words, when-how-where, dates and e-mails.",
      "Wo? is taught with pictures: a cat on, in, under, next to, in front of and behind a basket — then you describe a living room yourself.",
      "Two listening exercises with QR codes — a voicemail about a museum visit and a trip to the doctor — and a picture dictionary of 32 new words.",
    ],
  },
  {
    date: "2026-10-21",
    title: "More pictures and diagrams in the study books",
    items: [
      "A1.1: the endings of the present, the vowel change (fahren – du fährst) and the five plurals are now shown as words built from their parts.",
      "A2.1: Woher? Wo? Wohin? is drawn as coming from — being at — going to, the weather words are shown with pictures before you practise them, and der, dieser and welcher share their endings in one diagram.",
      "In the A2.1 weather exercise you now describe a street with four kinds of weather, instead of the same pictures that teach the words.",
    ],
  },
  {
    date: "2026-10-21",
    title: "A2.1 on paper: the third study book",
    highlight: true,
    items: [
      "The A2.1 PDF is now a 40-page study book written for paper, like A1.1 and A1.2. It replaces the old 52-page workbook and is on the Workbooks shelf with its own cover.",
      "Fourteen topics: the past with haben and sein, war, hatte and konnte, the dative (dem, der, den, mir, dir, ihm and the little words that take it), where from, where and where to, seit, vor and für, the weather, comparing, welcher and dieser, man, jemand and nichts, and telling the story of your weekend.",
      "New drawings to learn from: a timeline that shows seit, vor, in and für at a glance, a decision chart for haben or sein, and sentences cut into boxes for who gets what.",
      "Two listening exercises with QR codes — a trip to Italy and a weather report — and an e-mail to a friend to write yourself.",
      "A new picture dictionary of 32 words, drawn for this book, and all the answers at the back.",
    ],
  },
  {
    date: "2026-10-21",
    title: "Kafka with the words in the margin",
    items: [
      "The Die Verwandlung PDF no longer opens each stage with a list of words to learn first. Each word is now explained in the margin, beside the line it is on, with a thin line pointing to it.",
      "855 words are explained instead of 524, and a word that comes back later is explained again wherever there is room on the page, so you never have to page back for it.",
      "A dictionary at the back lists every word from A to Z with the page that explains it.",
      "Fixed: Achsel was given as armpit; in Kafka's German it means shoulder.",
    ],
  },
  {
    date: "2026-10-21",
    title: "A1.2 on paper: the second study book",
    highlight: true,
    items: [
      "The A1.2 PDF is now a 48-page study book written for paper, like A1.1. It replaces the old 70-page workbook and is on the Workbooks shelf with its own cover.",
      "Seventeen topics on two facing pages each: den and einen, kein and nicht, mein and unser, the helper verbs, the time, days and months, verbs that split, nach, in and zu, ordering in a café, shopping, telling people what to do, your first past tense and more.",
      "The rules are drawn, not just explained: clock faces for halb and Viertel, sentences cut into boxes so you see where the verb goes, small decision charts for kein or nicht and haben or sein, and arrows for who does what to whom.",
      "Three listening exercises with QR codes: a phone message, an announcement at the station and an order in a café.",
      "It starts where A1.1 ends: words from A1.1 aren't taught again, and where a topic builds on A1.1, a small box reminds you.",
      "Two review spreads, a one-page summary to stick on the wall, a picture dictionary of 32 words and all the answers at the back.",
    ],
  },
  {
    date: "2026-10-21",
    title: "The A1.1 book, a little clearer",
    items: [
      "der, die and das are now printed in their colors — blue, red and green, as in the rest of the site.",
      "Where the verb goes in a question is now drawn as a sentence in boxes, du or Sie? is a small decision chart, and im, am and beim are shown as in + dem, an + dem, bei + dem.",
      "Fixed: the bottom of pages 2 and 3 showed a line of computer code instead of the book's title.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Fixed problems get their own list in the forum",
    items: [
      "Once a reported problem has been put right, its topic leaves the main forum list, so what you see first is what still needs doing.",
      "Open \"Fixed\" at the bottom of the forum to see everything that has been corrected. Search still finds fixed topics, so you can check before reporting something again.",
    ],
  },
  {
    date: "2026-10-20",
    title: "A1.1 on paper: a real study book",
    highlight: true,
    items: [
      "The A1.1 PDF is now a 40-page study book written for paper, instead of the exercises printed out. It replaces the old 55-page workbook.",
      "Find it on the Workbooks shelf, with its own cover, or with the PDF button next to A1.1 on your course page.",
      "Fourteen topics, each on two facing pages: the left page teaches, with tables, diagrams and pictures, and the right page is for your pencil: write, match, circle, sort into columns, label and even color in.",
      "Nothing is asked before it is taught: every German word on a practice page is on a learn page first, this one or an earlier one.",
      "Two review spreads, a one-page summary of A1.1 to stick on the wall, a picture dictionary of 40 words and all the answers at the back, with each answer in bold.",
      "QR codes take you to the audio for the listening exercises and to more practice on the site. The book prints well on A4, in color or black and white. A1.2 and the higher levels are being redone the same way, and show \"Work in progress\" until they are ready.",
      "The whole Deutsch A1 book is no longer offered as one big PDF: the A1.1 book replaces it, and A1.2 follows.",
    ],
  },
  {
    date: "2026-10-20",
    title: "A weak-spot sheet that is really about your weak spots",
    items: [
      "\"My weak spots\" on the printable sheet now prints only what you got wrong, not whole exercises, with the weakest exercise first, so even half a sheet does the most good.",
      "It reads your recent answers, your last run and your medals: a mistake you have since fixed fades, and one slip no longer outranks a steady run of misses.",
      "Flashcard words you keep missing now come onto the sheet too: the English, and a line for the German with its article.",
      "In the menu, \"Workbooks (PDF)\" is now \"Printable sheets\". Levels whose book is still being redone say \"PDF · work in progress\" on the course page.",
    ],
  },
  {
    date: "2026-10-20",
    title: "See what went wrong in a text with gaps",
    items: [
      "When you check a long text with gaps, every gap you missed is now listed in its own sentence: what you wrote struck through, the right answer beside it, and one line on why.",
      "\"Read the corrected text\" shows the whole text filled in, with the gaps you missed marked, and can read it aloud.",
      "The right answer under a missed gap is now a green label you can actually read, instead of tiny text.",
    ],
  },
  {
    date: "2026-10-20",
    title: "No help now means no help",
    items: [
      "On the no-help step, nouns lose their gender colors until you answer, because a color gives away der, die or das. The Word help switch is hidden on that step for the same reason.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Small fixes",
    items: [
      "The word card at the start of your deck now shows only while your cards are being dealt, never on the way back from an exercise. It stays up to five seconds: swipe it away when you are ready, or tap it to keep it.",
      "Reading, listening and other scored exercises now show the medal you actually won, not always bronze.",
      "Word help works in chats and stories opened from a link.",
      "In Schreib mir!, the translation of a word you tap now opens on top of the next message instead of under it.",
      "Two grammar hints in the higher levels were wrong and are fixed.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Ja oder Nein? starts again: ten new questions about you",
    highlight: true,
    items: [
      "Ten new themes, all new: which German city, food, drink, season, animal, party guest, traveller, flatmate and friend are you, and how German are you, really? Each theme has ten rounds of twelve questions instead of eight.",
      "The result is now your type in percent, with a short profile, your mix of all five types as one bar, what your Ja and Nein say about the way you swipe, who you get on with and who you clash with.",
      "The whole result fits on one phone screen, with no scrolling.",
      "Sharing sends your type and your mix, never your answers. Your friend's link opens the same twelve questions, shows your card first, and after they play it puts the two of you side by side.",
    ],
  },
  {
    date: "2026-10-20",
    title: "A word to read while your cards are dealt",
    items: [
      "When the deck opens, it now shows a card with one odd German word or a small fact about Germany while your cards are shuffled: Kummerspeck, Treppenwitz, why you never wish a German happy birthday early. Once your cards are ready, tap it to go straight to them.",
      "When you come back to the site, you land on your deck straight away, without the front page loading first.",
      "The back arrow on menu pages, like the forum, the literature shelf or the stories, now takes you back where you came from: home or your deck.",
      "Ja oder Nein? and Schreib mir! have left the menu. You meet them in your deck, as surprises.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Read Die Verwandlung online, and ask for the next book",
    items: [
      "Kafka's Die Verwandlung can now be read on the site, in the same twelve stages as the PDF: the hard words first, then the text, then the notes. The PDF is still there for anyone who would rather print it.",
      "Under the literature shelf, a new link asks which book should come next. It opens the forum, where you can ask for a book or back someone else's pick. Only books whose author died more than 70 years ago can go on the shelf.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Go for the next medal in one tap",
    items: [
      "When you win a medal, the first button at the end of the run is now \"Try for silver\" (or gold), and it starts a fresh run on that way of playing. Reading, listening and other scored exercises offer the next medal the same way.",
      "Your progress panel now shows how much of the course's medals you have won, in percent, where gold counts three times bronze.",
      "The course page opens much faster.",
    ],
  },
  {
    date: "2026-10-20",
    title: "Easier to read on a phone, and with a screen reader",
    items: [
      "Grammar tables too wide for a phone now turn into small cards, each value labelled with its column, instead of hiding columns off the side of the screen.",
      "Timelines in the lessons no longer let their labels run into each other; on a phone each label gets a row of its own. Long German words in the sentence diagrams break at a syllable instead of pushing past the edge.",
      "On a phone, the menu now scrolls on its own, so its last links can always be reached.",
      "Screen readers: pop-up windows now take focus, close with Escape and give focus back; the step dots say whether a section was right or wrong; Schreib mir! messages and German titles are read in a German voice.",
    ],
  },
  {
    date: "2026-10-19",
    title: "Literature: read Kafka in German",
    highlight: true,
    items: [
      "A new Literature shelf, in the Library menu: German classics in their original words, annotated for English speakers and free to download as a PDF.",
      "The first book is Kafka's Die Verwandlung, in twelve short reading stages. Each stage opens with the hard words and their English meaning, 524 in all, and 76 notes at the foot of the pages explain the German worth noticing: old subjunctives, idioms, Prague time-telling, and the moment Gregor's sister stops calling him \"he\".",
      "The home page shows the new book, with its own little corner label next to the one for the printed A1 book. Each label takes you to its book and goes away for good once you click it.",
    ],
  },
  {
    date: "2026-10-18",
    title: "Every level's PDF, one tap from the course page",
    items: [
      "Each level on the course page now has a PDF button next to its name: the printable workbook for that level, downloaded straight away. The workbook shelf also offers the whole Deutsch A1 book as one PDF, exactly as it is printed.",
      "The printed book passed the print service's checks: its pages are US Letter with proper margins, the running heads and page numbers sit clear of the edges, the chapter photographs are cropped to fit, and the cover matches the spine for 170 pages.",
    ],
  },
  {
    date: "2026-10-18",
    title: "Deutsch A1, the printed book",
    highlight: true,
    items: [
      "The first level is now a real book: Deutsch A1, Erste Schritte and Im Alltag in one volume, 150 pages in color, US Letter size, ready for print on demand. Every lesson, every exercise, the diagrams, the picture dictionaries and the picture hunts are on paper, with the answers upside down under each unit.",
      "Paper and phone work together: each unit carries a QR code that opens the same exercise in the app, and the listening, dictation and repeat-after-me units carry a second code that opens a player with every recording. Scan the book's own code and the app shows a checklist of the book, so what you did on paper counts here too.",
      "At the back: the key with every transcript, dictation sentence and picture-hunt list, the grammar tables of the book, an A to Z word index, and the audio index for readers without a camera.",
      "It is a work in progress, not a finished book, and that is the point of the offer on the home page: the first readers who are interested get a test copy for free, printing and postage included. Write through the contact page, read it for a week or two, and say what you think.",
    ],
  },
  {
    date: "2026-10-18",
    title: "Gold always asks a real question",
    items: [
      "Some exercises had a no-help way with nothing to go on: \"Ich sehe zwei ____ .\" with no English line and no clue. We went through every exercise, on every level, and checked what each of the three ways actually shows you. Every gold step now gives you the German sentence and its English meaning, and nothing more.",
      "This fixes the numbers, plurals, countries and languages, the first adjectives, and the past-tense modal verbs, where the small label above the card used to give the verb away. Numbers over 100 and the pronoun exercises now say the word in the English line instead of leaving a second gap.",
      "The long texts with gaps keep a bare clue on the no-help way, such as \"sein\" or \"the bed\", and only drop the grammar note. Before, seven of the twelve texts could not be filled in without the hint.",
      "Picture hunts: if your device has no German voice, the listening way shows the question in writing instead of staying silent. A wrongly tapped object no longer reveals its article while you are being asked for one.",
      "Every short reading and listening text now has six questions instead of five, so silver can be earned there too: five of six.",
    ],
  },
  {
    date: "2026-10-18",
    title: "Three ways to play every exercise, and a medal for each",
    highlight: true,
    items: [
      "Most exercises now have a switch above them with three ways to play: an easier one, the usual one and one with no help. Pass a run of ten on one of them, with eight right, and you earn its medal: bronze for the easier way, silver for the usual one, gold for no help. A medal is never taken away.",
      "Fill-in exercises: choose the answer from four, type it with the word in brackets to help, or type it with no brackets and no hint. The no-help way uses each exercise's hardest sentences, and we wrote hundreds of new ones so every exercise has at least ten.",
      "Every one of the 3,400 fill-in sentences now comes with three wrong answers to choose from. They are the mistakes learners really make, like \"gegeht\" or \"in der Büro\", and each one has been checked so it is never also right.",
      "Flashcards: remember, choose or write the word with its article. Picture hunts: find what the word names, find it and choose der, die or das, or just listen, find it and write it. The long texts with gaps: choose each gap, type it with its hint, or type it with no hints.",
      "Reading, listening, dictation, speaking and writing earn their medal by score: bronze for a pass, silver for most of the way to full marks, gold for full marks.",
      "Winning a medal is now a moment: it swings in the stamp, then flies into its place on the switch.",
      "The words to repeat in a flashcard deck now show their progress on the card. A word you missed once leaves the list after one right answer, a word you keep missing after up to three. The count on the switch goes down as you go.",
      "Medals you had already won are kept, and medals now sync between your devices when you are signed in.",
      "We also corrected about a hundred fill-in sentences that marked a right answer as wrong, such as \"Sei\" beside \"Seid\", \"Können Sie\" beside \"Könnten Sie\", and \"Montag bis Freitag\".",
      "Flashcards fit on one phone screen with no scrolling.",
    ],
  },
  {
    date: "2026-10-18",
    title: "Exercises that no longer give away the answer",
    items: [
      "In some fill-in exercises, the small label above the sentence gave away the answer: \"ich → mich\" over \"Ich freue ___ auf das Wochenende\". The labels now only give the clue, such as \"ich\", and never the word you have to find.",
      "This is fixed in 16 exercises: reflexive pronouns, war and hatte, comparatives and superlatives, the imperative, verbs with prepositions, dative prepositions, relative pronouns, \"it\" as ihn/sie/es, and the C1–C2 connectors, academic phrases and vocabulary.",
      "Clues in brackets no longer work the answer out for you either: \"(zu + dem = zum)\" is now \"(zu + dem)\", and \"(gern → lieber)\" is now \"(gern)\".",
    ],
  },
  {
    date: "2026-10-18",
    title: "Meet Schreib mir! characters in your deck, and come back straight to it",
    items: [
      "Schreib mir! characters are now met in your course deck only. When one turns up there and you open their card, you have met them, and their chat stays open for you on the Schreib mir! page as well.",
      "The Schreib mir! page is now one list of your contacts, part of the app with its menu and footer: who liked you (with what they know about you and their Sunday voice note), chats still open, chats that ended without a like, and everyone you have not met yet as a blurred portrait with a question mark. The level chips filter the whole list.",
      "Once you have met a Schreib mir! character, a heart sits in the top bar. It counts the characters who liked you, and one tap opens your contacts, so you can read your chats again.",
      "To make room, Forum and Settings have moved into the Menu. The Menu button shows a dot when someone has replied to you on the forum.",
      "A new ? in the top bar explains the screen you are on. For the deck it shows a labelled picture of the screen and diagrams of how each pace mixes your cards, when finished exercises come back and how surprises turn up. Schreib mir! gets the same: labelled pictures of your contact list and of a chat, how a character moves from blurred to liked, and how your sentence scores move the hearts. There is help too for Ja oder Nein?, the stories, the word library and the forum.",
      "Coming back to the site takes you straight to your deck, so you can carry on where you left off. The front page is still one tap away on the logo.",
    ],
  },
  {
    date: "2026-10-17",
    title: "No more tickets: surprises just turn up",
    items: [
      "Tickets are gone. Ja oder Nein?, Schreib mir! characters, story episodes and songs are now surprises in your deck, and every one that turns up can be played straight away. Nothing to save up, nothing locked.",
      "A hand holds at most one surprise, so the exercises stay the main thing. Each time the deck deals, it decides once whether a surprise comes, and then which kind, from the kinds that still have something for you. Finished every story? Then it is one of the others.",
      "A good run makes a surprise in your next hand more likely.",
      "Prefer to just learn? Settings has a new switch, Games and stories in the deck. Turn it off and the deck deals only exercises.",
      "Ja oder Nein? and Schreib mir! are now in the Library menu next to Stories and Songs, so you can play them whenever you like.",
    ],
  },
  {
    date: "2026-10-17",
    title: "Schreib mir!: fifty-one strangers who want to chat",
    highlight: true,
    items: [
      "A new game, Schreib mir!: swipe through profiles, match with someone, and chat with them in German. There are fifty-one of them, from Helga, an 81-year-old DJ with a party in her cellar, to Bernd, a flatmate who eats everything, paper included, with the most at A1 and A2 and a few strange ones waiting at C1 and C2.",
      "You never pick from ready-made answers. Every reply is a sentence you build yourself from word tiles, and what you say steers the chat: tell Helga you are bringing friends and the night goes one way, tell her you are coming alone and it goes another.",
      "Each sentence gets a small score for how well it is built. A perfect one makes your match warmer, a nearly-right one gets a friendly reply with the right version quoted back, and one they cannot follow gets a confused \"Hä?\". If they lose interest completely, they delete you.",
      "There is no second try. Every chat is played once, so what you said stays said, and the ending is the one you earned.",
      "Matches send photos and voice notes, and some replies only make sense if you looked closely or listened carefully. Every line they send can be played aloud.",
      "Win them over and you get a like and their number in your contacts. The contacts page keeps everyone you have won, with the chat to read again, and the ending card can be sent to a friend.",
      "The characters also turn up in your course deck now and then, as one of its surprises. A chat you have started comes back in every hand until it ends. The Schreib mir! page in the menu lets you browse them all.",
    ],
  },
  {
    date: "2026-10-14",
    title: "A hundred rounds of Ja oder Nein?, fifty personas, and tickets",
    highlight: true,
    items: [
      "Ja oder Nein? is now a hundred themed rounds of eight on ten shelves: Rund um die Uhr, Auf dem Teller, Regeln und Ordnung, Draußen, Nachtleben, Zuhause, Stadt gegen Land, Durchs Jahr, Unterwegs and Typisch Deutsch?. Each round is a little tour of one theme, from Brot to Silvester to Die Deutsche Bahn, eight hundred questions in all.",
      "Every shelf has five personas of its own, fifty in total, from Krustenfan and Mett-Mensch to Berghain-Schlange, Rot-Geher:in and Balkonien-Urlauber:in. A round ends on one of its shelf's five, and the result is yours to keep.",
      "Your personas have a page: ten shelves of five, the ones you have earned in color, the rest a question mark. Play a round again and you may land on a different one. One tap sends the whole collection as a grid of squares, with your count out of fifty.",
      "The deck deals the rounds in turn, one shelf after another, and the card names the round it holds. On the persona page you can also pick any round by hand.",
      "Send a result and your friend gets the same round: the link in the message opens those eight questions, with a line that dares them to answer back.",
      "The card runs on tickets. You get one with your first deck, another every twelve hours, and you can hold two at a time. While you have one, the card has a one-in-three chance of turning up in each hand you deal, and playing it from the deck spends the ticket. Swipe it away and it waits for a later hand; the ticket stays yours. The card shows how many you hold.",
      "A good run can win a ticket: finish an exercise with eight of ten or better and there is a one-in-four chance, one in eight if you already hold one. Winning one is a proper celebration, and the run summary says so.",
      "Story episodes come to your deck in order: Episode 1 only after you have finished the prologue, Episode 2 after that. The Stories page still lets you open any episode. Once you have finished them all, the deck stops dealing them.",
      "The learner on the front page no longer sits offset and cropped on the first open on a phone.",
    ],
  },
  {
    date: "2026-10-12",
    title: "Ja oder Nein?, and a better first lesson",
    items: [
      "A surprise card turns up in your deck: Ja oder Nein? Ten quick questions about life in Germany against a sky that will not sit still. Some are yes or no (Döner um vier Uhr morgens? Socken in Sandalen?), some are this or that (Oktoberfest oder Weihnachtsmarkt? Kreuzberg oder Prenzlauer Berg?), and you swipe towards your answer. Nothing is marked. At the end you find out who you are tonight, from Nachtbus-Legende to Gemütlichkeits-Guru, with one German word to keep.",
      "The result is made to be sent: a message in German that lists every one of your answers, with a switch to English for a friend who reads none, and one tap for WhatsApp, the share sheet or the clipboard. There are a hundred questions, and no round repeats one until you have been through them all.",
      "The card is a sure thing in your first minutes with the app and a rare visitor after that. Swipe it away and it stays away for a couple of days.",
      "The very first lesson, Zahlen 0–10, starts with the number board instead of a menu: hear the eleven numbers, read them, write three. Only then come the three missions, as things to do with the numbers rather than a way to skip them.",
      "Order the round and Last U-Bahn home deal new numbers every time you play. The friends can shout any count from one to ten and the station announcer knows every platform, so a second night is never the same as the first.",
      "The numbers drill asks for platforms and favourite numbers, not only bare equations.",
    ],
  },
  {
    date: "2026-10-11",
    title: "The spoken exercises behave",
    items: [
      "The six roleplays now come with a scene and a part for each of you (a colleague back from holiday, a radio host who disagrees with you, a journalist who asks the wrong questions), and the A2 storytelling exercise comes with its story beats. Until now the prompt told your assistant to play \"the role in MATERIAL\" and there was none, so it made one up.",
      "The picture at the start of a speaking exercise only appears where it belongs to the topic. A debate no longer opens with you describing a sofa, and when there is a picture, describing it is a warm-up on top of the conversation rather than three of its seven answers.",
      "Every speaking exercise names the mistakes it cares about most, and that list now actually reaches your assistant, so the four fixes in the report are the four that matter at your level.",
      "Sessions are as long as they claim: the beginner sessions that teach first get seven minutes instead of four, and the C2 conversations get ten answers to cover their six points.",
      "The score box reads reports that only say \"FINAL SCORE: 84 / 100\", and the fixes are saved however your assistant decorates them: bold, bulleted or numbered. Before, those reports counted as no score and no fixes.",
      "A pass over every spoken and written exercise, done by Claude the way a teacher would do it (not by a teacher). The checkpoints now hand the assistant the actual questions, items and situations to use, so a Perfekt check asks about where you went and an irreal-past check gives you three things that went wrong. The C1 nominalisation check became a six-item packing game, the C1 and C2 conversations got a running order with the register switches and objections written in, and the capstone reads you the opening of Kafka's \"Vor dem Gesetz\" to interpret. Beginners are addressed as du, the forms they have learned. Writing requests now state the length, and the scoring no longer counts the same slip twice. Saying \"Ende\" ends any session with a report.",
      "The Copy step now tells you what the session will be before you copy anything: the kind of exercise, the scene, how many answers and minutes, and what the tutor listens for. The prompt ends with a one-line reminder of the same, which is where an assistant pays most attention. The C1 summary task comes with its own source study, so the correction can check your summary against it, and writing requests list the words the task was built around.",
    ],
  },
  {
    date: "2026-10-11",
    title: "You can write German now, and have it corrected",
    highlight: true,
    items: [
      "A new kind of exercise: writing, and there is one in every level. You write a real text yourself and the app builds a correction request that carries what you wrote. Paste it into your own AI, and it marks your own German rather than setting you a fresh task. It starts with six sentences about yourself and ends, twelve levels later, with an argued essay.",
      "The writing box is a proper little editor: a sheet of writing paper, a row of ä ö ü ß for keyboards that do not have them, bold and italic, bullet points, a word and character count, and a full-screen button for the long ones. The asterisks that mark bold never reach the correction, so nobody tries to correct them.",
      "The box tells you how long the text should be, and the length grows with the level: a few sentences at A1, a proper text at C2. You cannot send it until it is long enough, so there is always something real to correct.",
      "The task sits above the box while you need it and folds away to one line once you are writing, so the page gives the room to your own words. One tap brings it back.",
      "The four fixes the correction gives you are saved under \"Work on these next time\". Your next speaking or writing exercise quietly brings one or two of them back and tells you whether you have improved, so the same slip does not survive for long.",
      "When the score comes back there is somewhere to go: try again, the next exercise, or your deck. Try again brings your own text back rather than a blank sheet, so you can mend the four things the correction found and send it round once more. Your draft also survives closing the page by accident.",
      "A text that comes back under its pass mark is marked for another go instead of being given a medal for turning up.",
      "A round of content corrections across the course: the vocabulary decks had twelve nonsense cards built from the wrong half of an exercise, twenty nouns were marked as having no plural when they do, and all twenty-four picture hunts promised you a pair of glasses that only two of the rooms contained.",
    ],
  },
  {
    date: "2026-10-10",
    title: "A forum, and a Report button on every exercise",
    highlight: true,
    items: [
      "There is a forum now, at Forum in the menu. Four boards: ask a question about German, report a problem with an exercise, suggest something, or just say hello. Anyone can read it; writing needs the e-mail sign-in, and you pick the name you post under.",
      "Every exercise has a Report button. It opens a small panel with the exercise and the question you are looking at already filled in, so a wrong article or a crooked audio clip takes one sentence and a tap to tell us about.",
      "Topics and replies can be liked, and the forum has a search box that looks through everything on the board as you type.",
      "When someone answers you, a dot appears on the Forum link, and the forum page says which of your topics have new replies. The quiz's report panel tells you too, if the answer was to something you reported there. Each topic has a \"don't notify me\" switch if you would rather not hear about it again.",
      "Signing in is no longer hidden in the settings: the same panel opens from the top bar, the menu, the front page and the forum, and the link we e-mail you brings you back to the page you were on when you asked for it.",
    ],
  },
  {
    date: "2026-10-10",
    title: "A new front door, menus that take you places, and 188 more verbs",
    highlight: true,
    items: [
      "The home page was redrawn around what you actually do here: swipe. A learner sits with the course's cards swirling out of her phone, and the picture itself is the way in. Under it, the four things that matter — nothing locked, learning that is fun, repetition at your own pace, and mysteries to solve — and a How it works in three steps, each with an exercise you can try on the spot.",
      "The top menu now takes you somewhere instead of scrolling the front page. Three groups: Levels lists all twelve modules by name, Library holds the word library, the printable workbooks, the stories and the songs, and About has the about page, what's new and contact. On a phone the same groups sit under Menu, the twelve levels as a tight three-column grid. The \"something new\" dot moves to About, and to Menu on a phone.",
      "Stories has a shelf of its own: every episode with its picture, its level and a line about the case, so you pick an episode instead of being dropped into one. The cover of each story lists the other episodes too.",
      "The song page has a playlist under the lyrics: every song with its own play button and a link to the exercise that drills what it teaches. Pressing play on another song takes you there and starts it straight away.",
      "The word library front page shows its three collections as cards — nouns by theme, verbs conjugated in five tenses, and the small words A to Z — each with how many it holds.",
      "188 more verbs in the library, from buchstabieren and rauchen to ankommen, mitkommen and zurückkommen, every one conjugated in full. That is 354 in all, so every verb the course uses now has its own page.",
      "The deck works out your level from everything you have done, not from the highest thing you ever finished. One peek at a C2 exercise after a month of A1 no longer makes the deck treat you as a C2 learner: a level counts as yours once there is real evidence at it, and a finish that went badly counts for little. The deck, the suggestions, the story and song cards and the level chip now all agree.",
      "In a picture hunt the two modes — find it, or find it and name its article — are now one small switch beside the question, and the nudges float over the top of the picture instead of taking a row of their own, so the room gets the whole card.",
      "The cards behind the top one in your deck now peek out above it as neat colored edges, like a pile of cards, instead of fanning out below.",
      "The what's new and contact pages have the same top bar as the rest of the site.",
    ],
  },
  {
    date: "2026-10-09",
    title: "Bigger, flatter picture hunts",
    items: [
      "The picture in a picture hunt always fills the whole width of the card again. On a short screen it used to shrink to fit the height; now the page scrolls a little instead, so the small things stay big enough to tap.",
      "The kitchen, the supermarket and the antique shop are redrawn straight from the front, like the other rooms, instead of as a box seen from a corner above. Everything sits where you expect it, and the objects are larger.",
      "In the supermarket, das Brötchen made way for das Fließband, the checkout belt — the bread roll never came out clearly enough to find.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Picture hunts: find the word in the room",
    highlight: true,
    items: [
      "Every module has two new picture hunts, next to its flashcards: a busy, lived-in room — a living room and a classroom at the start, a carpenter's workshop and a harbour at the end — and the question \"Wo ist der Heizkörper?\". You tap the thing in the picture.",
      "Each room hides 32 things, a fair mix of der, die and das, and a run of ten never asks the same one twice. Every word you find is also added to that module's flashcard deck.",
      "Tap the wrong object and it tells you what you touched, and you keep looking — the answer only lights up after three misses. A tap on bare wall costs nothing, and a tap just beside the right thing counts, because fingers are wider than a piece of chalk.",
      "Once you have passed a run, the hunt gets harder: the question hides the article — \"Wo ist ___ Tür?\" — and after you find it you choose der, die or das yourself.",
      "On a phone the picture fills the whole width, and you can pinch to zoom (or use the + and − buttons) to reach the small things.",
      "Each find shows its label in its gender's color, then leaves a small tick, so you can see what you have found without labels covering the room. Every question can be heard read aloud.",
    ],
  },
  {
    date: "2026-10-08",
    title: "The number missions give you a fair chance",
    items: [
      "In Call Kim, the smudged digits are now ones you have already heard next to a printed digit, so you can match the sound to the number. The first number used to hide a zwei and a vier you had never seen written.",
      "The phone keypad shows each number's German word under the digit, like the letters on a real keypad: 2 zwei, 3 drei.",
      "When the right person picks up and reads out the next number, the call now shrinks to a bar at the top of the chat. You can dial along while they talk instead of hanging up and replaying the voice note. The bar keeps their words, the English and a replay button, with only the number left out — that part you catch by ear.",
      "The U-Bahn platform signs spell out the number for the first two trains; the last two are by ear alone. At the bar you see the word next to your fingers: 2 · zwei.",
      "German lines in all three missions now carry little pictures next to the words to remember: drei 3️⃣, Bier 🍺, Gleis 🚉, Kaffee ☕.",
    ],
  },
  {
    date: "2026-10-08",
    title: "One word panel at a time",
    items: [
      "Tapping a word for its meaning used to leave the last panel open if the two words were in different sentences, so reading through a text left a trail of them until you tapped the background. Now tapping any word closes the one before it.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Syncing between phone and computer works now",
    items: [
      "Signing in worked, but the sync behind it did not: the cloud copy refused every save, so each device kept showing \"Couldn't reach your account\" and the two never met. The cloud now accepts your own progress and nobody else's, and the first sync merges what each device had.",
      "If you signed in before today, press Sync now in Settings on each device once. Nothing was lost in the meantime — it was all still in each browser.",
    ],
  },
  {
    date: "2026-10-08",
    title: "The finished bar folds away instead of disappearing",
    items: [
      "Closing the bar at the end of an exercise used to leave you with no way to try again or move on, short of going back to the deck. It now folds into a small \"Finished\" pill in the corner; tap it and the bar is back with Try again, Next quiz and your deck.",
      "The More menu has a Start over button too, so a run that is going badly can be restarted at any point, not only once it is finished.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Tap any word, not just the nouns",
    highlight: true,
    items: [
      "Every German word in the course can now be tapped for what it means in English — verbs in whatever form the sentence happens to use them, prepositions, and the small words like doch, sich and zwar that are in every sentence and in nobody's vocabulary list.",
      "It works in reading and listening texts, in the questions, in the fill-in exercises, in a dictation once you have revealed the line, in the Learn lessons, in the Help Memory examples and in the story dialogue.",
      "Nouns look exactly as they did: colored blue, red or green for der, die and das, and showing their article and plural when you tap them. Every other word stays unmarked until you hover or tab to it, so a text still reads like a text.",
      "The meanings are written for someone learning, not copied from a translator. \"der\" tells you it is also the feminine dative and genitive; \"weil\" tells you it sends the verb to the end; \"gern\" explains that \"ich esse gern\" means \"I like eating\".",
      "Each word in the panel can be played out loud, and nouns and verbs link through to their full page in the Word Library.",
      "There is a new page listing the small words A–Z, searchable from either language: ask what \"obwohl\" means, or ask which German word means \"although\".",
      "All of it is the same Word help switch as before — in Settings, or on the exercise itself when you would rather be tested than helped.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Sign in if you want to — and a dictation that listens properly",
    highlight: true,
    items: [
      "You can now sign in with your email address and keep your progress across devices: start on the laptop, carry on from the phone. No password — you get a link in your inbox and tapping it signs you in.",
      "It stays optional. Nothing in the course is behind a login, signing out leaves everything in this browser exactly as it was, and the only things stored are your email address and your own scores. Find it in Settings, in your progress panel, or as the one quiet line under your deck that you can wave away for good.",
      "If you have already practised on this device, nothing is thrown away when you sign in: the two copies are merged, and the better of the two wins for every exercise — the higher score, the longer streak, the better medal.",
      "And if you had been practising on two devices before signing in, you get asked rather than told. The first sign-in shows you both side by side — exercises finished, best streak, medals, when each was last practised — and you choose: keep both, which loses nothing, or keep one and drop the other. Nothing is written until you have picked.",
      "Dictation is now graded word by word instead of all-or-nothing. A missing comma, a dropped umlaut or a typo counts as right — \"nearly\" — and only half a sentence counts as a miss, with the words to listen for again marked in the line.",
      "Dictation is played in runs of ten like the other drills, with the same bar, the same streak carried between visits, the same medals and the same card at the end. A line you miss comes back round a couple of questions later, and a quiz with more lines than a run hands you a different ten each time.",
      "A dictation or fill-in exercise no longer jumps back to its first line while you are part-way through a run.",
      "New look for the app: a drawn logo in the top bar, a sharp icon on your home screen and a new picture when you share a link.",
      "The front page now says what the course is before it counts what is in it.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Finding your own exercise, and a card that shows you the swipe",
    items: [
      "The way to the full list is now called the Exercise library, and it sits in the row under your card as a button of its own, next to Skip and Let's go. Picking an exercise yourself is a normal way to use the course, not something to go hunting for.",
      "On your first visit a hand sweeps across the top card to show you what it is for: swipe right to start the exercise, left to drop it. It disappears for good the moment you swipe, press a button or use the arrow keys, and it stands still if you have calm effects on.",
    ],
  },
  {
    date: "2026-10-07",
    title: "Story mode: voices that act, a map you can read",
    items: [
      "Every voice in Lost in Berlin and The Empty Room was re-recorded with an acting brief: Maya whispers into her recorder and lands her jokes, the baker is warm, the caretaker grumbles through the intercom, and the fast-talking stranger is now genuinely fast instead of a recording sped up.",
      "The Kiez map was redrawn: cobbles on the square, a fountain, windows on the houses, a dashed centre line on the streets, two arches under the bridge. A street-map pin drops where you stand, so finding a place starts from somewhere.",
      "When Maya's credibility runs out and a chapter restarts, the room number, the directions and every other detail stay the same. They only change when you start a story over from the beginning.",
    ],
  },
  {
    date: "2026-10-07",
    title: 'A second song: "Der, die, das"',
    items: [
      'A1.1 has an article rap: one day in Berlin told in English, with every noun of the level wearing its der, die or das. The story explains the words, the beat fixes the article. It sits after "Artikel im Nominativ" and comes round as a "Sing along" card in your deck.',
    ],
  },
  {
    date: "2026-10-07",
    title: 'A song to shout: "Ich bin Max"',
    items: [
      'A1.1 has a sing-along: a rap about landing in Berlin with zero German, getting everything wrong, and ending up with the whole sein table by heart. Find it at the top of the level, or wait for the orange "Sing along" card in your deck.',
      'The song page has the recording, the lyrics, and a "heard it" tick so the card stops coming round. No score, no medal — just sing.',
    ],
  },
  {
    date: "2026-10-06",
    title: "Runs and medals: the bar only moves forward",
    highlight: true,
    items: [
      'Grammar drills and flashcard decks are now played in runs of ten. The bar fills with every answer, right or wrong, and the run ends when it is full — a slip near the end no longer sends you back to the start. Finishing a run marks the exercise either way: a green tick from eight of ten right, a "try again" mark below that, so your deck shows which drills want another go.',
      "Your streak is its own thing: right answers in a row, carried on from run to run and visit to visit. A miss just starts it again at zero. There are no lives to lose any more.",
      "Medals come from the streak, whenever it happens: eight in a row is bronze, sixteen silver, twenty-four gold — mid-run, at the end, or three runs later. Each one gets a celebration of its own, bigger than the one for a finished run.",
      "Every run ends on a card: how many you got right, your best streak, the medal once the exercise is done, and the sentences you missed. Try again and the bar starts fresh with the streak still running.",
      "A sentence you miss comes back round a couple of questions later in the same run, and your runs are kept on record so the deck can tell a drill that needs more repetitions from one you hold.",
      "The same mark — medal, green tick or \"try again\" — now appears wherever an exercise is listed: the level page, the flashcard shelf in the word library, and the worksheet builder.",
    ],
  },
  {
    date: "2026-10-05",
    title: "A new first story: Lost in Berlin",
    highlight: true,
    items: [
      "Know no German at all? Start here. Maya lands in Berlin with a dead phone and a rain-soaked address, and you get her from the airport to the right doorbell.",
      "Everything is something to do: tap the right sign in the picture, steer Maya across a map with links, rechts and geradeaus, get off at the right U-Bahn stop by listening, and talk your way through a bakery, a fast-talking stranger and a grumpy intercom.",
      'You learn your first German along the way, from Hallo and Entschuldigung to "Ich verstehe nicht" and "Einen Pfannkuchen, bitte", plus a few Berlin facts.',
      "Every word in Maya’s notebook now has a play button with a recorded voice.",
      "The Empty Room, the second story, now waits for you in the middle of A1.1, once you have learned the German it needs.",
      "In every story you can now rearrange the words you build a sentence from: tap a placed word to take it back, then Check.",
    ],
  },
  {
    date: "2026-10-05",
    title: "The deck respects your level",
    items: [
      'Pick a level in the deck chooser and the "Learn next" and "Mix it up" cards now stay around it. Before, they could keep offering the first level no matter what you picked.',
      'Older exercises still come back when they need to: something you left part-way, a weak spot, or a review that is due. Medal nudges ("bronze, go for silver") only appear near your level.',
    ],
  },
  {
    date: "2026-10-05",
    title: "Build the sentence: word tiles",
    highlight: true,
    items: [
      "Word-order exercises are now built from word tiles. Tap them into the gap to practise verb second, verb last after weil, dass and wenn, indirect questions and the order of time, manner and place, from A1.2 up to C2.",
      "One tile is always a wrong form, so the word order has to be right and so does the word. Tap a placed tile to take it back.",
      "On a keyboard, number keys 1–9 place a tile, Backspace takes back the last one and Enter checks.",
      "The printable workbooks list the same words in brackets, in scrambled order, for you to write into the gap in the right order.",
    ],
  },
  {
    date: "2026-10-05",
    title: "Gentler corrections, sharper answers",
    items: [
      "A right answer now simply turns green instead of being typed out again.",
      'When relaxed correction lets a small slip through, you see it: "Correct — mind the spelling: schon → schön", with a little extra time to read it.',
      'Telling the time explains more: the minutes always come first, there is no "und", and the regional forms "zehn vor halb drei" and "drei Viertel elf" are accepted.',
      "A round of answer-key corrections across the course, so fewer right answers get marked wrong.",
    ],
  },
  {
    date: "2026-10-05",
    title: "Fits the smallest phones",
    items: [
      "Long German words now wrap at the edge of the screen instead of pushing the page sideways.",
      "Workbook tables scroll inside their card on a phone, and the workbook contents list uses one column.",
      "Settings with four choices lay them out two by two on narrow screens.",
      "Story mode captions wrap onto a second line instead of being cut off.",
    ],
  },
  {
    date: "2026-10-04",
    title: "A practice reminder in your calendar",
    items: [
      "New in Settings: pick your days and a time, and add a repeating practice reminder to Google Calendar, Apple Calendar, Outlook or any other calendar.",
      "Tapping the reminder takes you straight back to your course. Nothing is sent to us, and you can change or delete it in your calendar at any time.",
    ],
  },
  {
    date: "2026-10-04",
    title: "Open to more learners: accessibility",
    highlight: true,
    items: [
      "Works with screen readers: right and wrong answers, corrections and results are read out, and German is read in a German voice.",
      'Everything works from the keyboard, with a "Skip to content" link, and you no longer lose your place when the screen changes.',
      'New "Wait for me" answer reveal in Settings: exercises only move on when you press Next or Enter.',
      'A new setting adds a "Show the text" button to dictations and listening exercises, for when you can\'t hear the audio.',
      "Clearer text colors and a more visible answer box, and noun genders now differ by underline as well as color.",
      '"Calm effects" now also stops the pulsing on the audio and microphone buttons.',
      "Read more in the new Accessibility section of the About page, linked from the footer.",
    ],
  },
  {
    date: "2026-10-04",
    title: "Privacy, in plain sight",
    items: [
      "A new Privacy section in Settings spells out what the site keeps: no cookies, no account, no personal data — just anonymous, aggregate statistics.",
      '"Start over" now also erases the one on-device statistics marker, along with your progress.',
    ],
  },
  {
    date: "2026-10-02",
    title: "Story mode begins, and a workbook for every level",
    highlight: true,
    items: [
      "First steps of Story mode: illustrated mystery episodes that teach A1.1 German through a story you follow.",
      "Printable workbooks for every level from A1.1 to C2.2, laid out like the lessons with pictures and a fold-away answer column.",
      "Audio now speaks only the German — hints and symbols are no longer read aloud.",
    ],
  },
  {
    date: "2026-10-01",
    title: "A new course home",
    items: [
      "The course home is now a swipeable card deck: pick a pace — steady, fast, adventurous or review — and work through it card by card.",
      "Every card in the deck got its own picture.",
      "A slimmer header leaves more room for the exercises.",
    ],
  },
  {
    date: "2026-09-30",
    title: "Recorded audio across all levels",
    items: [
      "Natural recorded pronunciation for the spoken text in every level, A1.1 through C2.2.",
      "Fixed the on-screen keyboard covering the answer field on phones.",
      "Questions shuffle more sensibly, so repeats feel fresh.",
    ],
  },
  {
    date: "2026-09-28",
    title: "Built for your phone",
    items: [
      "Every quiz now fits on one screen — notes and extras slide up as panels instead of pushing the exercise around.",
      'Celebrations got friendlier, and a new "Calm effects" setting turns them down if you prefer quiet.',
      "Long exercises are split into steps that are paged to your screen.",
    ],
  },
  {
    date: "2026-09-27",
    title: "Flashcards for every sub-level",
    items: [
      "A flashcard deck for each of the 12 sub-levels, built from the vocabulary of its lessons.",
      "A round of corrections across the course content.",
    ],
  },
  {
    date: "2026-09-25",
    title: "A clearer front door",
    items: [
      "A redesigned home page that explains the course and takes you straight to the right level.",
      "New navigation tabs so the word library and settings are always one tap away.",
    ],
  },
  {
    date: "2026-09-23",
    title: "A fuller course",
    items: [
      "Much more content from A1 to C2: new exercises, richer explanations and more examples at every level.",
    ],
  },
  {
    date: "2026-09-22",
    title: "The app, rebuilt",
    highlight: true,
    items: [
      "Language Quiz was rebuilt from the ground up as a fast, lightweight web app — it loads quicker and works better on every device.",
      "Every level is open from the start: begin wherever suits you.",
      "Relaxed correction is now the default — a missing umlaut or full stop no longer counts against you, and the exact spelling is still shown.",
      "Fill-in-the-blank fields sit right inside the sentence again.",
    ],
  },
  {
    date: "2026-09-21",
    title: "One course, full focus",
    items: [
      "The app now concentrates on a single, complete German course from A1 to C2.",
      "The coin economy and the apartment mini-game were retired to keep the focus on learning.",
    ],
  },
  {
    date: "2026-09-08",
    title: "A fresh start page",
    items: [
      "A redesigned landing page and start screen that take you into the course in fewer taps.",
      "Smarter AI study prompts, and fixes to the printable PDFs and the Help Memory.",
    ],
  },
  {
    date: "2026-08-22",
    title: "Find your level, speak out loud",
    items: [
      "A placement test that finds your level and starts you in the right place.",
      "Talk 1.0: speaking practice — take a prompt to your favourite voice assistant and bring your score back.",
      "New language pairs: English ↔ Spanish joined the catalogue.",
      "An in-app poll so you can vote on what gets built next.",
    ],
  },
  {
    date: "2026-07-07",
    title: "The word library arrives",
    items: [
      "A browsable library of German nouns and verbs, with articles, plurals and conjugations.",
      "A course finder to discover everything on offer.",
      "Clear legal notes: Language Quiz is an independent study aid.",
    ],
  },
  {
    date: "2026-07-02",
    title: "More languages",
    items: [
      "A language and course selector on the menu.",
      "Chinese ↔ English courses, including handwriting practice with stroke scoring.",
    ],
  },
  {
    date: "2026-06-29",
    title: "Private by design",
    items: [
      "Cookieless, privacy-first analytics — no consent banner, because nothing personal is collected.",
      "A faster app all round.",
    ],
  },
  {
    date: "2026-06-26",
    title: "Your own apartment",
    items: [
      "A playful apartment you furnished with coins earned by studying, with a shop and a room editor.",
      "Upgraded German grammar content behind the scenes.",
    ],
  },
  {
    date: "2026-06-23",
    title: "The full ladder, with ears",
    highlight: true,
    items: [
      "A complete course from A1 to C2, with listening and dictation exercise types.",
      "Natural text-to-speech with male and female voices, so every sentence can be heard.",
    ],
  },
  {
    date: "2026-06-20",
    title: "Quests and more courses",
    items: [
      "A quest chain that unlocks the next exercise as you keep your streak going.",
      "Spoken audio in exercises for the first time.",
      "New courses: travel German, everyday emotions, and German for Spanish speakers.",
      "The first version of relaxed correction: small slips no longer sink an answer.",
    ],
  },
  {
    date: "2026-06-13",
    title: "Der, die, das",
    items: [
      "The article trainer: learn each noun with its gender, plural and small built-in quizzes.",
      "The Help Memory: a reference you can open next to any exercise.",
      "Printable PDF worksheets, streak counters, prepositions and plurals.",
    ],
  },
  {
    date: "2026-06-08",
    title: "Language Quiz is born",
    highlight: true,
    items: [
      "The very first version: a free quiz for German pronouns and articles, with instant feedback and a little celebration for every correct answer.",
    ],
  },
];
