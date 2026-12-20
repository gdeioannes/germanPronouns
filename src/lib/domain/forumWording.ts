// One forum, two rooms. The topics of the English course (for Spanish
// speakers) and those of the German course live in the same collection, with
// the same sign-in and the same moderation; what a learner sees is their own
// course's room: its topics only, and for English the pages in Spanish or
// Portuguese, the languages that course is read in.
//
// A topic belongs to the English room when its `courseId` says so. Everything
// else (the German course's topics, and the general ones written before
// courses were recorded) is the German room's.
import { fill, t as realT, type Vars } from '$lib/i18n/t';
import { lang } from '$lib/i18n/lang.svelte';
import { AR_FORUM } from '$lib/i18n/ar-english';
import { isolateLatin } from '$lib/i18n/bidi';

// Arabic: each English run isolated once, as t() does.
const AR = Object.fromEntries(Object.entries(AR_FORUM).map(([k, v]) => [k, isolateLatin(v)]));
import { ENGLISH_COURSE } from '$lib/i18n/paths';
import type { ForumThread } from '$lib/domain/forum';

/** The topic is one of the English course's. */
export const englishTopic = (thread: Pick<ForumThread, 'courseId'> | null | undefined): boolean => thread?.courseId === ENGLISH_COURSE;

/** The topic belongs to the room being shown. */
export const inRoom = (thread: Pick<ForumThread, 'courseId'>, english: boolean): boolean => englishTopic(thread) === english;

/** The course a topic written by hand is filed under: only the English room marks its own. */
export const roomCourse = (english: boolean): string | undefined => (english ? ENGLISH_COURSE : undefined);

// The forum pages' texts in Spanish, by the English string the page gives.
const ES: Record<string, string> = {
	// The front page.
	Forum: 'Foro',
	'What learners ask, share and report, exercise by exercise. Every exercise has a chat button at the top: a question, a tip or a problem posted there lands here too, with a link back to the exercise.':
		'Lo que preguntan, comparten y reportan quienes aprenden inglés, ejercicio por ejercicio. Cada ejercicio tiene un botón de chat arriba: una pregunta, un consejo o un problema publicado ahí aparece también aquí, con un enlace al ejercicio.',
	'New topic': 'Nuevo tema',
	'Sign in to post': 'Inicia sesión para publicar',
	'House rules': 'Reglas del foro',
	'Be kind. Everyone here is learning, and a mistake in German is the whole point of asking.':
		'Sé amable. Aquí todos estamos aprendiendo, y un error en inglés es justo el motivo para preguntar.',
	'Post in English or German, about German, the course or the site. No advertising, no politics, no personal data of other people.':
		'Escribe en español o en inglés, sobre el inglés, el curso o el sitio. Sin publicidad, sin política y sin datos personales de otras personas.',
	'Post only text you wrote yourself. Short quotes from the exercises are fine.':
		'Publica solo textos que hayas escrito tú. Las citas breves de los ejercicios están bien.',
	'Anything insulting, discriminatory or illegal is removed, and the account that posted it is closed.':
		'Todo lo que sea ofensivo, discriminatorio o ilegal se elimina, y la cuenta que lo publicó se cierra.',
	'Every topic and reply has a Report link. Use it, and a moderator looks at the post.':
		'Cada tema y cada respuesta tiene un enlace Reportar. Úsalo y un moderador revisará la publicación.',
	'Your posts show the name you chose and stay on the site until you delete them.':
		'Tus publicaciones muestran el nombre que elegiste y permanecen en el sitio hasta que las borres.',
	'The privacy notice says what is stored.': 'El aviso de privacidad (en inglés) dice qué se guarda.',
	'The forum is not switched on for this site yet.': 'El foro todavía no está activo en este sitio.',
	'Replies to your topics': 'Respuestas a tus temas',
	', last by {name}': ', la última de {name}',
	Boards: 'Secciones',
	All: 'Todo',
	Languages: 'Idiomas',
	'All languages': 'Todos los idiomas',
	'Search topics': 'Buscar temas',
	'Loading topics…': 'Cargando temas…',
	'Nothing matches “{q}”': 'Nada coincide con “{q}”',
	' in the newest topics': ' en los temas más recientes',
	'Nothing here yet.': 'Todavía no hay nada aquí.',
	'Start the first topic': 'Sé el primero en preguntar',
	'Sign in': 'Inicia sesión',
	' to start the first topic.': ' para abrir el primer tema.',
	'Nothing open here: every topic on this board has been answered or fixed.':
		'No hay nada abierto aquí: todos los temas de esta sección ya están respondidos o corregidos.',
	'Show all languages': 'Mostrar todos los idiomas',
	// The boards.
	Questions: 'Preguntas',
	Tips: 'Consejos',
	Problems: 'Problemas',
	Ideas: 'Ideas',
	General: 'General',
	'Why is it "dem" here? Ask, and help others.': '¿Por qué se dice "an hour"? Pregunta y ayuda a otros.',
	'How you remember a rule, a word, an ending.': 'Cómo recuerdas una regla, una palabra, una terminación.',
	'A wrong answer, a typo, a clip that will not play.': 'Una respuesta incorrecta, una errata, un audio que no suena.',
	'What should the course do next?': '¿Qué debería traer el curso después?',
	'Everything else.': 'Todo lo demás.',
	// A topic's state.
	Open: 'Abierto',
	Answered: 'Respondido',
	Fixed: 'Corregido',
	open: 'abierto',
	answered: 'respondido',
	fixed: 'corregido',
	// A row of the list.
	'New reply': 'Respuesta nueva',
	', question {n}': ', pregunta {n}',
	// A new topic.
	'Posting needs an account, so a reply has someone to go to. One email, no password — and you come straight back here.':
		'Para publicar necesitas una cuenta, así una respuesta tiene a quién llegar. Un correo, sin contraseña, y vuelves directo aquí.',
	Board: 'Sección',
	'Reporting a mistake in an exercise? The flag button on the exercise itself files it with the question number already filled in. This form works too — say which exercise it is.':
		'¿Vas a reportar un error en un ejercicio? El botón de chat del propio ejercicio lo envía con el número de pregunta ya puesto. Este formulario también sirve: di de qué ejercicio se trata.',
	Title: 'Título',
	'One line that says what it is about': 'Una línea que diga de qué se trata',
	'Your post': 'Tu mensaje',
	"I don't want to be notified about replies": 'No quiero que me avisen de las respuestas',
	'Posting…': 'Publicando…',
	'Post the topic': 'Publicar el tema',
	Cancel: 'Cancelar',
	// Posting as.
	'Your public name': 'Tu nombre público',
	Save: 'Guardar',
	'Two to {n} characters, and not an email address.': 'De dos a {n} caracteres, y que no sea un correo electrónico.',
	'Posting as': 'Publicas como',
	Change: 'Cambiar',
	// One topic.
	Topic: 'Tema',
	Like: 'Me gusta',
	Unlike: 'Ya no me gusta',
	'Sign in to like': 'Inicia sesión para dar me gusta',
	'Loading…': 'Cargando…',
	'Not here': 'No está aquí',
	"That topic does not exist, was deleted, or is still waiting for a moderator's check.":
		'Ese tema no existe, fue borrado o todavía espera la revisión de un moderador.',
	'Back to the forum': 'Volver al foro',
	'Waiting for a check.': 'En espera de revisión.',
	'Only its author and the moderators can see this topic until it is approved.':
		'Solo su autor y los moderadores pueden ver este tema hasta que se apruebe.',
	Approve: 'Aprobar',
	Report: 'Reportar',
	About: 'Sobre',
	' · question {n}': ' · pregunta {n}',
	'Translate into English ↗': 'Traducir al inglés ↗',
	'Mark as': 'Marcar como',
	'Notify me about replies': 'Avísame de las respuestas',
	"Don't notify me": 'No me avises',
	'Yes, delete the topic': 'Sí, borrar el tema',
	Delete: 'Borrar',
	'No replies yet': 'Todavía no hay respuestas',
	author: 'autor',
	'Your reply': 'Tu respuesta',
	'Post reply': 'Publicar respuesta',
	'Sign in to reply. One email, no password — and you come straight back here.':
		'Inicia sesión para responder. Un correo, sin contraseña, y vuelves directo aquí.',
	'Reply posted.': 'Respuesta publicada.',
	'Marked {status}.': 'Marcado como {status}.',
	'Approved: everyone can see it now.': 'Aprobado: ahora todos pueden verlo.',
	'Report a forum post: {title}': 'Reporte de una publicación del foro: {title}',
	'a reply by {name}': 'una respuesta de {name}',
	'the topic by {name}': 'el tema de {name}',
	'Reporting {where} in {link}.': 'Reporto {where} en {link}.',
	'Why it should be looked at: ': 'Por qué habría que revisarla: ',
	// Firestore's failures (services/forum describeForumError).
	'That was not allowed. Posts without an account need two minutes between them and may not contain links.':
		'Eso no está permitido. Las publicaciones sin cuenta necesitan dos minutos entre una y otra y no pueden llevar enlaces.',
	'No connection. Try again when you are back online.': 'No hay conexión. Inténtalo de nuevo cuando vuelvas a estar en línea.',
	'The forum is not fully set up yet (a database index is missing).': 'El foro todavía no está del todo listo (falta un índice en la base de datos).',
	'Something went wrong. Please try again.': 'Algo salió mal. Inténtalo de nuevo.'
};

// The same in Brazilian Portuguese, for the English room as Portuguese readers see it.
const PT: Record<string, string> = {
	"Forum": "Fórum",
	"What learners ask, share and report, exercise by exercise. Every exercise has a chat button at the top: a question, a tip or a problem posted there lands here too, with a link back to the exercise.": "O que perguntam, compartilham e relatam as pessoas que aprendem inglês, exercício por exercício. Cada exercício tem um botão de chat no alto: uma pergunta, uma dica ou um problema publicado ali aparece aqui também, com um link para o exercício.",
	"New topic": "Novo tópico",
	"Sign in to post": "Entre para publicar",
	"That was not allowed. Posts without an account need two minutes between them and may not contain links.": "Isso não é permitido. Publicações sem conta precisam de dois minutos entre uma e outra e não podem ter links.",
	"No connection. Try again when you are back online.": "Sem conexão. Tente de novo quando estiver on-line.",
	"The forum is not fully set up yet (a database index is missing).": "O fórum ainda não está totalmente pronto (falta um índice no banco de dados).",
	"Something went wrong. Please try again.": "Algo deu errado. Tente de novo.",
	"House rules": "Regras do fórum",
	"Be kind. Everyone here is learning, and a mistake in German is the whole point of asking.": "Seja gentil. Aqui todo mundo está aprendendo, e um erro em inglês é justamente o motivo para perguntar.",
	"Post in English or German, about German, the course or the site. No advertising, no politics, no personal data of other people.": "Escreva em português, em espanhol ou em inglês, sobre o inglês, o curso ou o site. Sem publicidade, sem política e sem dados pessoais de outras pessoas.",
	"Post only text you wrote yourself. Short quotes from the exercises are fine.": "Publique só textos escritos por você. Citações curtas dos exercícios podem.",
	"Anything insulting, discriminatory or illegal is removed, and the account that posted it is closed.": "Tudo o que for ofensivo, discriminatório ou ilegal é removido, e a conta que publicou é encerrada.",
	"Every topic and reply has a Report link. Use it, and a moderator looks at the post.": "Cada tópico e cada resposta tem um link Denunciar. Use-o e um moderador vai revisar a publicação.",
	"Your posts show the name you chose and stay on the site until you delete them.": "Suas publicações mostram o nome que você escolheu e ficam no site até você apagá-las.",
	"The privacy notice says what is stored.": "O aviso de privacidade (em inglês) diz o que é guardado.",
	"The forum is not switched on for this site yet.": "O fórum ainda não está ativo neste site.",
	"Replies to your topics": "Respostas aos seus tópicos",
	", last by {name}": ", a última de {name}",
	"Boards": "Seções",
	"All": "Tudo",
	"Languages": "Idiomas",
	"All languages": "Todos os idiomas",
	"Search topics": "Buscar tópicos",
	"Loading topics…": "Carregando tópicos…",
	"Nothing matches “{q}”": "Nada corresponde a “{q}”",
	" in the newest topics": " nos tópicos mais recentes",
	"Nothing here yet.": "Ainda não há nada aqui.",
	"Start the first topic": "Abra o primeiro tópico",
	"Sign in": "Entre",
	" to start the first topic.": " para abrir o primeiro tópico.",
	"Nothing open here: every topic on this board has been answered or fixed.": "Nada em aberto aqui: todos os tópicos desta seção já foram respondidos ou corrigidos.",
	"Show all languages": "Mostrar todos os idiomas",
	"Questions": "Perguntas",
	"Tips": "Dicas",
	"Problems": "Problemas",
	"Ideas": "Ideias",
	"General": "Geral",
	"Why is it \"dem\" here? Ask, and help others.": "Por que se diz \"an hour\"? Pergunte e ajude os outros.",
	"How you remember a rule, a word, an ending.": "Como você lembra uma regra, uma palavra, uma terminação.",
	"A wrong answer, a typo, a clip that will not play.": "Uma resposta errada, um erro de digitação, um áudio que não toca.",
	"What should the course do next?": "O que o curso deveria trazer depois?",
	"Everything else.": "Todo o resto.",
	"Open": "Aberto",
	"Answered": "Respondido",
	"Fixed": "Corrigido",
	"open": "aberto",
	"answered": "respondido",
	"fixed": "corrigido",
	"New reply": "Resposta nova",
	", question {n}": ", pergunta {n}",
	"Posting needs an account, so a reply has someone to go to. One email, no password — and you come straight back here.": "Para publicar você precisa de uma conta, assim uma resposta tem para quem ir. Um e-mail, sem senha, e você volta direto para cá.",
	"Board": "Seção",
	"Reporting a mistake in an exercise? The flag button on the exercise itself files it with the question number already filled in. This form works too — say which exercise it is.": "Vai relatar um erro em um exercício? O botão de chat do próprio exercício envia com o número da pergunta já preenchido. Este formulário também serve: diga de qual exercício se trata.",
	"Title": "Título",
	"One line that says what it is about": "Uma linha que diga do que se trata",
	"Your post": "Sua mensagem",
	"I don't want to be notified about replies": "Não quero ser avisado das respostas",
	"Posting…": "Publicando…",
	"Post the topic": "Publicar o tópico",
	"Cancel": "Cancelar",
	"Your public name": "Seu nome público",
	"Save": "Salvar",
	"Two to {n} characters, and not an email address.": "De dois a {n} caracteres, e que não seja um e-mail.",
	"Posting as": "Você publica como",
	"Change": "Mudar",
	"Topic": "Tópico",
	"Like": "Curtir",
	"Unlike": "Descurtir",
	"Sign in to like": "Entre para curtir",
	"Loading…": "Carregando…",
	"Not here": "Não está aqui",
	"That topic does not exist, was deleted, or is still waiting for a moderator's check.": "Esse tópico não existe, foi apagado ou ainda espera a revisão de um moderador.",
	"Back to the forum": "Voltar ao fórum",
	"Waiting for a check.": "Aguardando revisão.",
	"Only its author and the moderators can see this topic until it is approved.": "Só o autor e os moderadores podem ver este tópico até ele ser aprovado.",
	"Approve": "Aprovar",
	"Report": "Denunciar",
	"About": "Sobre",
	" · question {n}": " · pergunta {n}",
	"Translate into English ↗": "Traduzir para o inglês ↗",
	"Mark as": "Marcar como",
	"Notify me about replies": "Avise-me das respostas",
	"Don't notify me": "Não me avise",
	"Yes, delete the topic": "Sim, apagar o tópico",
	"Delete": "Apagar",
	"No replies yet": "Ainda não há respostas",
	"author": "autor",
	"Your reply": "Sua resposta",
	"Post reply": "Publicar resposta",
	"Sign in to reply. One email, no password — and you come straight back here.": "Entre para responder. Um e-mail, sem senha, e você volta direto para cá.",
	"Reply posted.": "Resposta publicada.",
	"Marked {status}.": "Marcado como {status}.",
	"Approved: everyone can see it now.": "Aprovado: agora todos podem ver.",
	"Report a forum post: {title}": "Denúncia de uma publicação do fórum: {title}",
	"a reply by {name}": "uma resposta de {name}",
	"the topic by {name}": "o tópico de {name}",
	"Reporting {where} in {link}.": "Denuncio {where} em {link}.",
	"Why it should be looked at: ": "Por que deveria ser revisada: "
};

export type ForumT = (en: string, vars?: Vars) => string;

/**
 * The forum pages' t(): the German room's pages are written in English and
 * stay as they are; the English room reads them in Spanish, and a text this
 * table lacks goes to the interface translation (the report kinds are there).
 */
export function forumT(english: boolean): ForumT {
	if (!english) return fill;
	const table = lang.pt ? PT : lang.ar ? AR : ES;
	return (en, vars) => (en in table ? fill(table[en], vars) : realT(en, vars));
}

/** "3 replies" / "3 respuestas" / "3 respostas". */
export function repliesLabel(n: number, english: boolean): string {
	if (english && lang.pt) return `${n} resposta${n === 1 ? '' : 's'}`;
	if (english && lang.ar) return n === 1 ? 'رد واحد' : n === 2 ? 'ردّان' : n <= 10 ? `${n} ردود` : `${n} ردًا`;
	if (english) return `${n} respuesta${n === 1 ? '' : 's'}`;
	return `${n} repl${n === 1 ? 'y' : 'ies'}`;
}

/** "2 more topics in other languages." */
export function moreLangsLabel(n: number, english: boolean): string {
	if (english && lang.pt) return `Mais ${n} tópico${n === 1 ? '' : 's'} em outros idiomas.`;
	if (english && lang.ar) return n === 1 ? 'موضوع آخر بلغات أخرى.' : `${n} مواضيع أخرى بلغات أخرى.`;
	if (english) return `${n} tema${n === 1 ? '' : 's'} más en otros idiomas.`;
	return `${n} more topic${n === 1 ? '' : 's'} in other languages.`;
}

/** domain/forum `ago()` in Spanish: "ahora mismo", "hace 5 min", "hace 3 días", then a date. */
export function agoEs(at: number | null | undefined, now = Date.now()): string {
	if (!at) return '';
	if (lang.pt) return agoPt(at, now);
	if (lang.ar) return agoAr(at, now);
	const s = Math.max(0, Math.round((now - at) / 1000));
	if (s < 45) return 'ahora mismo';
	const m = Math.round(s / 60);
	if (m < 60) return `hace ${m} min`;
	const h = Math.round(m / 60);
	if (h < 24) return `hace ${h} hora${h === 1 ? '' : 's'}`;
	const d = Math.round(h / 24);
	if (d < 14) return `hace ${d} día${d === 1 ? '' : 's'}`;
	return new Date(at).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** The same in Portuguese: "agora mesmo", "há 5 min", "há 3 dias", then a date. */
function agoPt(at: number, now: number): string {
	const s = Math.max(0, Math.round((now - at) / 1000));
	if (s < 45) return 'agora mesmo';
	const m = Math.round(s / 60);
	if (m < 60) return `há ${m} min`;
	const h = Math.round(m / 60);
	if (h < 24) return `há ${h} hora${h === 1 ? '' : 's'}`;
	const d = Math.round(h / 24);
	if (d < 14) return `há ${d} dia${d === 1 ? '' : 's'}`;
	return new Date(at).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** The same in Arabic: "الآن", "منذ 5 دقائق", "منذ 3 أيام", then a date (Arabic counts: 1, 2, 3–10, 11+). */
function agoAr(at: number, now: number): string {
	const count = (n: number, one: string, two: string, few: string, many: string) =>
		n === 1 ? `منذ ${one}` : n === 2 ? `منذ ${two}` : n <= 10 ? `منذ ${n} ${few}` : `منذ ${n} ${many}`;
	const s = Math.max(0, Math.round((now - at) / 1000));
	if (s < 45) return 'الآن';
	const m = Math.round(s / 60);
	if (m < 60) return count(m, 'دقيقة', 'دقيقتين', 'دقائق', 'دقيقة');
	const h = Math.round(m / 60);
	if (h < 24) return count(h, 'ساعة', 'ساعتين', 'ساعات', 'ساعة');
	const d = Math.round(h / 24);
	if (d < 14) return count(d, 'يوم', 'يومين', 'أيام', 'يومًا');
	return new Date(at).toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Every English string the Spanish table carries (the test checks the pages against it). */
export const forumSpanishKeys = (): string[] => Object.keys(ES);

/** Every English string the Portuguese table carries. */
export const forumPortugueseKeys = (): string[] => Object.keys(PT);

/** Every English string the Arabic table carries. */
export const forumArabicKeys = (): string[] => Object.keys(AR_FORUM);
