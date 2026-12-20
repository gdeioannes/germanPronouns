// The English course's own words. The English course is written in Spanish,
// so what its pages say in the code (a heading, a button, a search title) is
// Spanish, the way t() keys are English. tes() shows that Spanish in the
// reader's English-course language: Portuguese through PT_ES (pt-es.ts),
// Arabic through AR_ES (ar-es.ts), else the Spanish itself.
//
//   tes('Curso de inglés')
//   tes('Descargar el PDF · {mb} MB', { mb: 12 })   // placeholders as in t()
//
// tes.test.ts finds every tes('…') and tesk('…') in src/ and fails on one
// that PT_ES lacks, or whose {placeholders} differ.

import { lang } from './lang.svelte';
import { fill, type Vars } from './t';
import { PT_ES } from './pt-es';
import { AR_ES } from './ar-es';
import { englishReader, withLang, type EnglishLang } from './paths';
import { isolateLatin } from './bidi';

// Arabic: each English run isolated once, as t() does for ar.ts.
const AR_SHOWN = Object.fromEntries(Object.entries(AR_ES).map(([k, v]) => [k, isolateLatin(v)]));
const TABLES: Partial<Record<EnglishLang, Record<string, string>>> = { pt: PT_ES, ar: AR_SHOWN };

/** The Spanish line in the learner's English-course language. Reactive, like t(). */
export function tes(es: string, vars?: Vars): string {
	return fill(TABLES[enLang()]?.[es] ?? es, vars);
}

/** Marks a Spanish line kept in a constant; the place that shows it calls tes(). */
export const tesk = (es: string): string => es;

/** The language the English course is read in now: Spanish, Portuguese or Arabic. */
export function enLang(): EnglishLang {
	return englishReader(lang.current);
}

/** An English-course page's address in the reader's language: "/ingles" → "/pt/ingles" or "/es/ingles". */
export function enHref(path: string): string {
	return withLang(enLang(), path);
}
