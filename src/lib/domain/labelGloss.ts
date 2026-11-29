// What the German label above a fill-in question means, in plain words.
//
// The label is the exercise's own category ("bestimmt (der/die/das)",
// "Partizip II"): German, often grammar shorthand, and the key a learner's
// statistics are stored under, so it is never renamed. A beginner could not
// read it. On the levels explained in the learner's language (A1–A2) the card
// prints this gloss under it; the key is English and goes through t().
//
// Labels that already say it ("sein (to be)", "können (can)") or are a plain
// pronoun (ich, du) have no entry and get no second line.
import { tk } from '$lib/i18n/t';

const GLOSS: Record<string, string> = {
	'Auf Deutsch': tk('in German'),
	'Welches Pronomen?': tk('Which pronoun?'),
	'Welches Pronomen? (Akkusativ)': tk('Which pronoun? As the object: me, you, him'),
	'bestimmt (der/die/das)': tk('the'),
	'unbestimmt (ein/eine)': tk('a, an'),
	'verneint (kein/keine)': tk('no, not a'),
	'bestimmt (den/die/das)': tk('the, as the object'),
	'unbestimmt (einen/eine/ein)': tk('a, an, as the object'),
	'Plural (die …)': tk('more than one'),
	'Welches Fragewort?': tk('Which question word?'),
	'Welche Farbe?': tk('Which colour?'),
	'Wer ist das?': tk('Who is that?'),
	'Woher? — Ich komme …': tk('Where from?'),
	'Sprache — Man spricht …': tk('the language people speak there'),
	'Nationalität — Er ist …': tk('nationality, for a man'),
	'Nationalität — Sie ist …': tk('nationality, for a woman'),
	'Himmelsrichtung — von Deutschland aus': tk('north, south, east or west, seen from Germany'),
	'Wo? — Ich bin …': tk('Where?'),
	'Wo? — auf / vor / unter': tk('Where? on, in front of, under'),
	'… die Frau (-in)': tk('the woman'),
	'… die Frauen (-innen)': tk('the women'),
	Komposita: tk('long words built from short ones'),
	'Name des Buchstabens': tk('the name of the letter'),
	'Buchstabiert → Wort': tk('spelled out: which word is it?'),
	'mein (my, Nom.)': tk('as the subject'),
	'dein (your, Nom.)': tk('as the subject'),
	'sein (his, Nom.)': tk('as the subject'),
	'ihr (her, Nom.)': tk('as the subject'),
	'mein (my, Akk.)': tk('as the object'),
	'der/das-Wort (Nom.)': tk('a der or das word, as the subject'),
	'die-Wort & Plural': tk('a die word, or more than one'),
	'der-Wort (Akk.)': tk('a der word, as the object'),
	Verneinung: tk('saying no: nicht or kein'),
	umgangssprachlich: tk('the everyday way'),
	offiziell: tk('the official way, with 24 hours'),
	'Welcher Tag/Monat?': tk('Which day or month?'),
	'Datum (Ordinalzahl)': tk('the date: first, second, third'),
	'Wann? / Wie lange?': tk('When? How long?'),
	'Artikel (Akkusativ)': tk('the article, as the object'),
	Präposition: tk('the little word: für, ohne, durch …'),
	Verbform: tk('the verb in its right form'),
	'Partizip II': tk('the past form: ge…'),
	'haben oder sein? (er …)': tk('haben or sein?'),
	Höflich: tk('the polite way'),
	Dativ: tk('to whom? mir, dir, Ihnen'),
	Konnektor: tk('the joining word: und, oder, aber, denn'),
	'Verb an Position 2': tk('the verb in second place'),
	'Menge / Preis': tk('amount or price'),
	'Körperteil (mit Artikel)': tk('part of the body, with der, die or das'),
	'Possessiv & tun': tk('my or your, and tut or tun'),
	'Wohin?': tk('Where to?')
};

/** The gloss for a category label, as a t() key; null when the label needs none. */
export function labelGloss(label: string | undefined): string | null {
	return (label && GLOSS[label]) || null;
}

/** Every label that has a gloss (for the test that keeps the map in step with the course). */
export const GLOSSED_LABELS = Object.keys(GLOSS);
