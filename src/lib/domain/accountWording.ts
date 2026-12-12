// Signing in, in Spanish, for the learners of the English course: that
// course is read in Spanish only, and its forum room needs an account to
// post. Everywhere else signing in stays English (and hidden in the other
// second languages, whose flow has not been translated).
//
// The texts are looked up by the English string the component gives; one the
// table lacks goes to the interface translation.
import { fill, t as realT, type Vars } from '$lib/i18n/t';

const ES: Record<string, string> = {
	// The card (AccountCard).
	'Save your progress': 'Guarda tu progreso',
	'just now': 'ahora mismo',
	'{n} minutes ago': 'hace {n} minutos',
	'1 minute ago': 'hace 1 minuto',
	'Check {address} for a sign-in link.': 'Revisa {address}: te enviamos un enlace para iniciar sesión.',
	'Signed out. Your progress is still here in this browser.': 'Sesión cerrada. Tu progreso sigue aquí, en este navegador.',
	'Signed in as': 'Sesión iniciada como',
	'Your scores, streaks and medals are backed up, and open the same on any device you sign in on.':
		'Tus puntos, rachas y medallas tienen copia de seguridad y se abren igual en cualquier dispositivo en el que inicies sesión.',
	'Your courses come along too:': 'Tus cursos también van contigo:',
	'see them': 'verlos',
	'Syncing…': 'Sincronizando…',
	"Couldn't reach your account. Everything is still saved in this browser, and will sync when you're back online.":
		'No pudimos conectar con tu cuenta. Todo sigue guardado en este navegador y se sincronizará cuando vuelvas a tener conexión.',
	'Last synced {when}.': 'Última sincronización: {when}.',
	'Ready to sync.': 'Listo para sincronizar.',
	'Sync now': 'Sincronizar ahora',
	'Sign out': 'Cerrar sesión',
	'A sign-in link is on its way.': 'Tu enlace para iniciar sesión va en camino.',
	"Open it on this device, or on the one you want your progress on — there's no password to remember.":
		'Ábrelo en este dispositivo o en el que quieras tener tu progreso: no hay contraseña que recordar.',
	'Use a different address': 'Usar otro correo',
	'We email you a one-time link: no password, and nothing is shared with anyone.':
		'Te enviamos por correo un enlace de un solo uso: sin contraseña, y no compartimos nada con nadie.',
	'Your progress is already saved in this browser, and everything works signed out. Signing in is the only way to carry it to another device — and your only copy if this browser is cleared.':
		'Tu progreso ya está guardado en este navegador y todo funciona sin iniciar sesión. Iniciar sesión es la única forma de llevarlo a otro dispositivo, y tu única copia si se borran los datos de este navegador.',
	'Your email address': 'Tu correo electrónico',
	'Sending…': 'Enviando…',
	'Email me a sign-in link': 'Envíame un enlace para iniciar sesión',
	// The reasons a page gives for signing in.
	'One email, no password.': 'Un correo, sin contraseña.',
	'Sign in to post on the forum and to be told when someone replies.': 'Inicia sesión para publicar en el foro y saber cuándo alguien te responde.',
	'Sign in to reply on the forum.': 'Inicia sesión para responder en el foro.',
	// The sheet (SignInSheet) and the bar.
	'Your account': 'Tu cuenta',
	'Sign in': 'Iniciar sesión',
	Account: 'Cuenta',
	'Everything works without an account. Signing in backs your progress up, carries it to your phone, and lets you post on the forum.':
		'Todo funciona sin cuenta. Iniciar sesión guarda una copia de tu progreso, lo lleva a tu celular y te permite publicar en el foro.',
	Done: 'Listo',
	'Not now': 'Ahora no',
	'Your courses': 'Tus cursos',
	Current: 'En curso',
	Open: 'Abrir',
	'Add or remove a course': 'Añadir o quitar un curso',
	Settings: 'Ajustes',
	'All settings': 'Todos los ajustes',
	'Download or delete your data': 'Descargar o borrar tus datos',
	// Where the emailed link lands (/signin).
	'Signing in': 'Iniciando sesión',
	"Accounts aren't switched on for this site. Your progress is saved in this browser, as it always has been.":
		'Las cuentas no están activas en este sitio. Tu progreso está guardado en este navegador, como siempre.',
	'Back to the course': 'Volver al curso',
	'One moment — checking your link…': 'Un momento: estamos comprobando tu enlace…',
	'Signed in. Your progress is being saved to your account.': 'Sesión iniciada. Tu progreso se está guardando en tu cuenta.',
	'Go to settings': 'Ir a los ajustes',
	"This link was opened in a different browser from the one that asked for it. Type the address you asked from, to confirm it's you.":
		'Este enlace se abrió en un navegador distinto del que lo pidió. Escribe el correo desde el que lo pediste para confirmar que eres tú.',
	Confirm: 'Confirmar',
	'That link could not be used.': 'Ese enlace no se pudo usar.',
	'Nothing is lost: your progress is in this browser either way. You can ask for a fresh link from settings.':
		'No se pierde nada: tu progreso está en este navegador de todos modos. Puedes pedir un enlace nuevo desde los ajustes.',
	'Back to settings': 'Volver a los ajustes',
	// What can go wrong (state/account describe()).
	'That link is not a sign-in link. Ask for a new one.': 'Ese enlace no es para iniciar sesión. Pide uno nuevo.',
	"That doesn't look like an email address.": 'Eso no parece un correo electrónico.',
	'That link has already been used, or has expired. Ask for a new one.': 'Ese enlace ya se usó o caducó. Pide uno nuevo.',
	'No connection. Your progress is safe in this browser, and will sync when you are back online.':
		'No hay conexión. Tu progreso está a salvo en este navegador y se sincronizará cuando vuelvas a estar en línea.',
	'Signing in is not available right now. Your progress is safe in this browser.':
		'Ahora mismo no se puede iniciar sesión. Tu progreso está a salvo en este navegador.',
	'Signing in is not available from this address. Your progress is safe in this browser.':
		'No se puede iniciar sesión desde esta dirección. Tu progreso está a salvo en este navegador.',
	'Too many tries. Wait a minute, then ask for a new link.': 'Demasiados intentos. Espera un minuto y pide un enlace nuevo.',
	"Your progress couldn't be saved to the cloud. It is still safe in this browser.":
		'Tu progreso no se pudo guardar en la nube. Sigue a salvo en este navegador.',
	'Something went wrong. Your progress is safe in this browser.': 'Algo salió mal. Tu progreso está a salvo en este navegador.'
};

export type AccountT = (en: string, vars?: Vars) => string;

/** The account texts' t(): English as written, or Spanish for a learner of the English course. */
export function accountT(spanish: boolean): AccountT {
	if (!spanish) return fill;
	return (en, vars) => (en in ES ? fill(ES[en], vars) : realT(en, vars));
}

/** Every English string the Spanish table carries (the test checks the components against it). */
export const accountSpanishKeys = (): string[] => Object.keys(ES);
