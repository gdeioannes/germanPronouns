import { DEFAULT_COURSE, ENGLISH_COURSE } from '../i18n/paths';

// What differs between the languages the site teaches, in one place: German
// (the first course) and English. Components ask this instead of spelling
// out "der, die, das" or "Wo ist …?" themselves.

export interface Learning {
	/** "de", "en". */
	code: string;
	/** The language's English name. */
	name: string;
	/** Its name in itself, for a column of its words ("Deutsch"). */
	selfName: string;
	/** Its Spanish name, lower case as Spanish writes it. */
	nameEs: string;
	/** The articles a noun is learnt with. */
	articles: readonly string[];
	gender: Record<string, 'm' | 'f' | 'n'>;
	/** The picture hunt's question, in two halves round the noun. */
	where(article: string): [string, string];
	/** One to ten, the steps of a run. */
	numbers: readonly string[];
	/** "Right!" */
	right: string;
	/** Letters a foreign keyboard lacks. */
	letters: readonly string[];
	/** The deck's intro card while it is dealt. */
	deck: { mixing: string; ready: string; kept: string };
	/**
	 * The lines that name the language, already in the learner's language.
	 * German has none: its lines go through t().
	 */
	ui?: {
		chooseHint: string;
		theWord: string;
		typeIt: string;
		typeArticle: string;
		huntHint: string;
		huntFound: string;
		huntListen: string;
		writeHere: string;
		/** The matching game's bronze-step hint and its first-screen line. */
		matchHint: string;
		pairMix: string;
	};
}

const GERMAN: Learning = {
	code: 'de',
	name: 'German',
	selfName: 'Deutsch',
	nameEs: 'alemán',
	articles: ['der', 'die', 'das'],
	gender: { der: 'm', die: 'f', das: 'n' },
	where: () => ['Wo ist', '?'],
	numbers: ['eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'],
	right: 'Richtig!',
	letters: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
	deck: { mixing: 'Dein Deck wird gemischt…', ready: 'Fertig!', kept: 'bleibt' }
};

// The English course is for Spanish speakers: what the learner reads about
// it is Spanish.
const ENGLISH: Learning = {
	code: 'en',
	name: 'English',
	selfName: 'English',
	nameEs: 'inglés',
	// A picture-hunt noun is learnt with "a", "an" or, when it cannot be
	// counted or comes in the plural, "some".
	articles: ['a', 'an', 'some'],
	gender: {},
	where: () => ['Find', '.'],
	numbers: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
	right: 'That’s right!',
	letters: [],
	deck: { mixing: 'Shuffling your cards…', ready: 'Ready!', kept: 'stays' },
	ui: {
		chooseHint: 'elige la palabra en inglés entre cuatro.',
		theWord: 'La palabra en inglés',
		typeIt: 'Escribe la palabra en inglés y pulsa Enter.',
		typeArticle: 'Escribe también a o an y pulsa Enter.',
		huntHint: 'encuéntralo y elige a, an o some.',
		huntFound: 'Encontrado. Ahora: ¿a, an o some?',
		huntListen: '— solo oyes la palabra. Encuéntrala y escríbela con a, an o some.',
		writeHere: 'Write here, in English…',
		matchHint: 'une cada palabra en inglés con su significado.',
		pairMix: 'Toca una palabra para oírla. Cuando estés listo, se mezcla la columna en inglés.'
	}
};

/** By learn locale ("en-US"), course id ("en_cert_a1") or exercise id ("en_a1_1_…"). */
export function learning(localeOrCourse: string | null | undefined): Learning {
	return localeOrCourse?.startsWith('en') ? ENGLISH : GERMAN;
}

/** Every article the site's courses use, with its gender. */
export const ARTICLE_GENDERS: Record<string, 'm' | 'f' | 'n'> = { ...GERMAN.gender };

/** "der, die or das" */
export function articleChoice(l: Learning): string {
	return `${l.articles.slice(0, -1).join(', ')} or ${l.articles.at(-1)}`;
}

/**
 * The deck's level choice, kept per course. The German course keeps the key
 * it has always had, so nobody's choice is lost.
 */
export function deckLevelKey(courseId: string): string {
	return courseKey('deck_level', courseId);
}

/**
 * The course a saved progress key, or a finished exercise's id, belongs to.
 * The English course's all begin "en_a1_…", "en_a2_…"; everything else is the
 * German course's, which keeps the keys it has always had.
 */
export function progressCourse(keyOrId: string): string {
	return /^en_[a-c]\d_/.test(keyOrId) || keyOrId.endsWith(`_${ENGLISH_COURSE}`) ? ENGLISH_COURSE : DEFAULT_COURSE;
}

/**
 * A saved key that each course keeps for itself ("quiz_last_opened"). The
 * German course keeps the plain key it has always had; another course's ends
 * in its id, which is also how progressCourse() knows whose it is.
 */
export function courseKey(base: string, courseId: string): string {
	return courseId.startsWith('de_') ? base : `${base}_${courseId}`;
}

/** The English course: for Spanish speakers, so it shows in Spanish only. */
export { ENGLISH_COURSE };

/** The interface language a course is taught in, when it has only one. */
export function courseLang(courseId: string | null | undefined): 'es' | null {
	return courseId === ENGLISH_COURSE ? 'es' : null;
}
