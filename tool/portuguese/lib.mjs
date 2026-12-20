// The English course (en_cert_a1) in Portuguese: finds the SPANISH it is
// explained in, which Portuguese replaces. The English being learned stays.
// Same overlay format as tool/turkish (German course), other detection: there
// English is the learner's language, here it is the language learned.
//   tool/portuguese/es/<level>/app/<quiz id>.json      { path: Spanish }
//   tool/portuguese/es/<level>/book/<chapter id>.json  { path: Spanish }
//   tool/portuguese/pt/<level>/...                     the translator's Portuguese
//   tool/portuguese/ar/<level>/...                     Arabic (every tool takes --lang=ar)
import { readFileSync } from 'node:fs';
import { completeBookBlocks, completeChoices, completeTables, leaves } from '../turkish/lib.mjs';

export const COURSE = 'en_cert_a1';
/** The language replacing the Spanish: Portuguese, or another with `--lang=ar`. */
export const LANG = process.argv.find((a) => a.startsWith('--lang='))?.slice(7) ?? 'pt';
export const SOURCE = 'es';
export const DIR = 'tool/portuguese';
export const LEVELS = ['a1_1', 'a1_2', 'a2_1', 'a2_2', 'b1_1', 'b1_2', 'b2_1', 'b2_2'];
export const levelName = (id) => id.toUpperCase().replace('_', '.');
export const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
export const plainArgs = () => process.argv.slice(2).filter((a) => !a.startsWith('--'));
export const words = (s) => (s.match(/\p{L}+/gu) ?? []).length;

const bundle = readJson(`assets/content/courses/${COURSE}.json`);
export const quizzesOf = (level) => bundle.quizzes.filter((q) => q.level === levelName(level));

/** Always the learner's language (Spanish here): sent whole, the translator keeps any English in it. */
const LEARNER_KEYS = new Set([
	'en', 'english', 'why', 'intro', 'hook', 'remember', 'trap', 'caption', 'explanation',
	'explanationSections', 'exam', 'known', 'today', 'note', 'hint', 'translation',
	'passageTranslation', 'questionTranslation', 'optionsTranslation', 'practisePoints',
	'priorityErrors', 'scoringCriteria', 'scoringNote', 'material', 'topic', 'q', 'subtitle',
	'canDo', 'instructions', 'instruction', 'prompt', 'task', 'meaning', 'gloss', 'lede', 'tip',
	'summary', 'body', 'whyEn', 'categoryLabel', 'subjectColumnLabel', 'themes'
]);
/** English (the language learned), names or machinery: never translated. */
const NEVER = new Set([
	'id', 'image', 'storageKeyPrefix', 'type', 'level', 'covers', 'kind', 'gender', 'article',
	'plural', 'pl', 'focus', 'de', 'key', 'values', 'acceptedAnswers', 'accepted', 'tiles',
	'subjectKey', 'sourceQuizId', 'scene', 'mode', 'prep', 'color', 'game', 'voiceGender',
	'digital', 'time', 'passage', 'passageTitle', 'inlineTemplate', 'targetVocabulary',
	'forms', 'result', 'role', 'question', 'quiz', 'listenQuiz', 'speakQuiz', 'accent', 'world',
	'url', 'photo', 'credit', 'file', 'src', 'license', 'author', 'speaker', 'speakers', 'tone',
	'audio', 'n', 'hot', 'icon', 'status', 'version', 'spot', 'pairs', 'imageDescription',
	'sceneAlt', 'for', 'persons', 'opensOn', 'names', 'extras', 'big', 'say'
]);

// Every word the course's English uses: a string with a word outside it is Spanish (or mixed).
const english = new Set();
const ENGLISH_FIELDS = new Set(['de', 'acceptedAnswers', 'passage', 'question', 'targetVocabulary', 'forms', 'tiles', 'inlineTemplate', 'passageTitle', 'focus']);
const addWords = (s) => {
	for (const w of s.toLowerCase().match(/\p{L}+(?:'\p{L}+)?/gu) ?? []) english.add(w);
};
for (const [, s, k] of leaves(bundle.quizzes)) if (ENGLISH_FIELDS.has(k)) addWords(s.replace(/\([^)]*\)/g, ' '));
for (const l of LEVELS) for (const [, s, k] of leaves(readJson(`assets/content/book2/${COURSE}/${l}.json`))) if (['de', 'big', 'say'].includes(k)) addWords(s);
// Spanish words the English set picked up from names and quotes, and Spanish's own short words.
const SPANISH = /(?<!\p{L})(el|la|los|las|del|al|de|que|y|o|es|son|un|una|unos|con|por|para|se|lo|le|les|tu|tus|su|sus|mi|mis|más|como|cuando|pero|muy|también|este|esta|estos|hay|está|sí|qué|cómo|dónde|cuál|sin|ya|entre|sobre|hasta|desde)(?!\p{L})|[áéíóúñü¿¡«»]/iu;
for (const w of ['el', 'la', 'los', 'las', 'del', 'de', 'que', 'y', 'o', 'es', 'son', 'un', 'una', 'con', 'por', 'para', 'se', 'lo', 'le', 'tu', 'su', 'mi', 'como', 'pero', 'muy', 'este', 'esta', 'hay', 'sin', 'ya']) english.delete(w);

/** Spanish (or Spanish with English in it) in this string? */
// Spanish word endings named on their own ("-dad", "-ción / -miento"): "dad"
// is an English word, so the word test alone would keep "-dad" as English.
const SPANISH_ENDING = /(?<![\p{L}-])-(dad|ción|miento|mente|eza|ura|oso|osa|ble|ista|ismo)(?!\p{L})/u;

export function spanish(s) {
	if (SPANISH.test(s) || SPANISH_ENDING.test(s)) return true;
	return (s.toLowerCase().match(/\p{L}+(?:'\p{L}+)?/gu) ?? []).some((w) => w.length > 1 && !english.has(w));
}

function wanted(key, s) {
	if (!s.trim() || NEVER.has(key)) return false;
	if (/^[\d\s.,:;·–—\-+=/()%€$?!…_]*$/.test(s)) return false;
	return LEARNER_KEYS.has(key) || spanish(s);
}

function strings(o, extra = {}) {
	const out = {};
	for (const [p, s, k] of leaves(o)) if (wanted(k, s)) out[p] = s;
	completeChoices(o, out);
	completeTables(o, out);
	return { ...out, ...extra };
}

/** { path: Spanish } of one exercise of the built bundle, its title included. */
export function quizStrings(quiz) {
	const { title, ...rest } = quiz;
	const out = strings(rest);
	(rest.help?.tips ?? []).forEach((tip, i) => {
		if (typeof tip?.title === 'string' && tip.title.trim()) out[`help.tips[${i}].title`] = tip.title;
	});
	if (title?.trim()) out.title = title;
	return out;
}

/** { path: Spanish } of one book chapter. */
export function chapterStrings(chapter) {
	const out = strings(chapter);
	completeBookBlocks(chapter, out);
	// A block's `word` glosses an English `big`: the gloss is Spanish here, the rule in
	// completeBookBlocks also picks a block title, which can be English; both go, the translator keeps English.
	return out;
}

/** The book's own lines outside the chapters. */
export function bookFrontStrings(book) {
	const { chapters: _c, _comment, names: _n, extras: _e, ...rest } = book;
	return strings(rest);
}
