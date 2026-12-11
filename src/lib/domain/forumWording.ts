// One forum, two rooms. The topics of the English course (for Spanish
// speakers) and those of the German course live in the same collection, with
// the same sign-in and the same moderation; what a learner sees is their own
// course's room: its topics only, and for English the pages in Spanish, the
// one language that course is read in.
//
// A topic belongs to the English room when its `courseId` says so. Everything
// else (the German course's topics, and the general ones written before
// courses were recorded) is the German room's.
import { fill, t as realT, type Vars } from '$lib/i18n/t';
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

export type ForumT = (en: string, vars?: Vars) => string;

/**
 * The forum pages' t(): the German room's pages are written in English and
 * stay as they are; the English room reads them in Spanish, and a text this
 * table lacks goes to the interface translation (the report kinds are there).
 */
export function forumT(english: boolean): ForumT {
	if (!english) return fill;
	return (en, vars) => (en in ES ? fill(ES[en], vars) : realT(en, vars));
}

/** "3 replies" / "3 respuestas". */
export function repliesLabel(n: number, english: boolean): string {
	if (english) return `${n} respuesta${n === 1 ? '' : 's'}`;
	return `${n} repl${n === 1 ? 'y' : 'ies'}`;
}

/** "2 more topics in other languages." */
export function moreLangsLabel(n: number, english: boolean): string {
	if (english) return `${n} tema${n === 1 ? '' : 's'} más en otros idiomas.`;
	return `${n} more topic${n === 1 ? '' : 's'} in other languages.`;
}

/** domain/forum `ago()` in Spanish: "ahora mismo", "hace 5 min", "hace 3 días", then a date. */
export function agoEs(at: number | null | undefined, now = Date.now()): string {
	if (!at) return '';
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

/** Every English string the Spanish table carries (the test checks the pages against it). */
export const forumSpanishKeys = (): string[] => Object.keys(ES);
