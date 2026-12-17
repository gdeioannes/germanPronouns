// Word-level feedback on a spoken attempt.
//
// The old check (answers.ts matchesSpoken) said "close enough" or "try once
// more" about the whole phrase. This aligns what the recognizer heard against
// the target word by word, so the learner sees WHICH words came out
// differently and can tap one to hear it alone.
//
// Recognizers are noisy in known ways, and the alignment forgives each:
//   * fillers and false starts ("ähm", "also") — an extra word costs little;
//   * words run together or split ("gutenmorgen", "Haus tür") — a merge or a
//     split step pairs two words with one;
//   * numbers come back as digits ("3" for "drei") — digits are read as words;
//   * umlauts, ß and punctuation differ between engines — normalizeForSpeech.
// Pronunciation itself is NOT judged here: a word the recognizer got right is
// a word that was said recognizably, which is the honest claim.

import { normalizeForSpeech, similarity } from './answers';

export type SpokenState = 'hit' | 'near' | 'wrong' | 'miss';

/** One word of the target with how it came back from the recognizer. */
export interface SpokenMark {
	/** The word as written in the target, punctuation dropped. */
	word: string;
	/** What was heard in its place; empty for a miss. */
	heard: string;
	state: SpokenState;
}

export type SpokenBand = 'all' | 'nearly' | 'some' | 'off';

export interface SpokenGrade {
	marks: SpokenMark[];
	/** Words that landed, 0–100: a near word counts half. */
	score: number;
	band: SpokenBand;
	/** At or over PASS_MARK: counts as said. */
	ok: boolean;
}

/**
 * The pass mark for a spoken line, in percent. Recognizers mishear learners'
 * accents, so one word in three may come back wrong and the line still counts.
 */
export const PASS_MARK = 60;
/** The bar for `some`, in percent. */
export const SOME_MARK = 40;

/** Credit a near word earns against a whole word. */
const NEAR_CREDIT = 0.5;
/** The edit similarity at which two words are the same word, heard badly. */
const NEAR_SIMILARITY = 0.75;
/** What a word the recognizer added costs: fillers and false starts are common. */
const EXTRA_COST = 0.3;
/** What one word of the target the recognizer did not hear at all costs. */
const MISS_COST = 1;
/** A merge or split pairs two words with one: a small surcharge over the credit. */
const JOIN_COST = 0.1;

/** Splits a phrase into the words to be said, punctuation dropped. */
export function spokenWords(text: string): string[] {
	return text
		.split(/\s+/)
		.map((w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
		.filter((w) => /[\p{L}\p{N}]/u.test(w));
}

// -- numbers ------------------------------------------------------------------

const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];

/** A whole number as German says it, 0–999 999; anything else stays as digits. */
export function germanNumber(n: number): string {
	if (!Number.isInteger(n) || n < 0 || n > 999_999) return String(n);
	if (n < 20) return ONES[n];
	if (n < 100) {
		const one = n % 10;
		const ten = Math.floor(n / 10);
		return one === 0 ? TENS[ten] : `${one === 1 ? 'ein' : ONES[one]}und${TENS[ten]}`;
	}
	if (n < 1000) {
		const h = Math.floor(n / 100);
		const rest = n % 100;
		return `${h === 1 ? 'ein' : ONES[h]}hundert${rest ? germanNumber(rest) : ''}`;
	}
	const k = Math.floor(n / 1000);
	const rest = n % 1000;
	return `${k === 1 ? 'ein' : germanNumber(k)}tausend${rest ? germanNumber(rest) : ''}`;
}

const EN_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** 0–99 in English, written as one word: the alignment joins "twenty one" to it. */
export function englishNumber(n: number): string {
	if (!Number.isInteger(n) || n < 0 || n > 99) return String(n);
	return n < 20 ? EN_ONES[n] : EN_TENS[Math.floor(n / 10)] + (n % 10 ? EN_ONES[n % 10] : '');
}

/** Figures in a German transcript that are said in more than one word: "3,50 €" is "3 Euro 50". */
function readFigures(text: string): string {
	return text
		.replace(/(\d+)[,.](\d{2})\s*(?:€|Euro\b)/gi, (_, e, c) => (c === '00' ? `${e} Euro` : `${e} Euro ${c}`))
		.replace(/€/g, ' Euro ')
		.replace(/%/g, ' Prozent')
		.replace(/°\s*C?\b|°/g, ' Grad')
		.replace(/\bkg\b/g, 'Kilo')
		.replace(/\bkm\b/g, 'Kilometer')
		.replace(/\b1\/4(?!\d)|¼/g, 'Viertel')
		.replace(/\b1\/2(?!\d)|½/g, 'halb')
		.replace(/(^|\s)1 (?=(?:Uhr|Euro)\b)/gi, '$1ein ');
}

const ORDINAL_STEMS: Record<number, string> = { 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' };

/** The ways "3." may have been said: dritte, dritten, dritter, drittes. */
function germanOrdinals(n: number): string[] {
	const stem = ORDINAL_STEMS[n] ?? germanNumber(n) + (n < 20 ? 't' : 'st');
	return ['e', 'en', 'er', 'es'].map((end) => stem + end);
}

const EN_ORDINALS: Record<number, string> = { 1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth', 9: 'ninth', 12: 'twelfth' };

/** "3rd" as it is said; "21st" is one word here, the alignment joins the two. */
function englishOrdinal(n: number): string {
	if (EN_ORDINALS[n]) return EN_ORDINALS[n];
	if (n > 20 && n % 10) return englishNumber(n - (n % 10)) + englishOrdinal(n % 10);
	return englishNumber(n).replace(/y$/, 'ie') + 'th';
}

/** Figures in an English transcript: "$4.50" is "4 dollars 50 cents", "60%" is "60 percent". */
function readEnglishFigures(text: string): string {
	return text
		.replace(/\$(\d+)\.(\d{2})\b/g, (_, d, c) => (c === '00' ? `${d} dollars` : `${d} dollars and ${Number(c)} cents`))
		.replace(/\$(\d+)/g, (_, d) => (d === '1' ? '1 dollar' : `${d} dollars`))
		.replace(/%/g, ' percent')
		.replace(/\b(\d{1,2})(?:st|nd|rd|th)\b/gi, (_, n) => englishOrdinal(Number(n)));
}

/** The ways a German says a clock time; everyday ones count in twelve hours. */
function germanTimes(h: number, m: number): string[] {
	const hour = h === 1 ? 'ein' : String(h);
	const now = String(h % 12 || 12);
	const next = String((h + 1) % 12 || 12);
	const nowHour = now === '1' ? 'ein' : now;
	if (m === 0) return [`${hour} Uhr`, `${nowHour} Uhr`, now];
	const out = [`${hour} Uhr ${m}`, `${nowHour} Uhr ${m}`];
	if (m === 30) out.push(`halb ${next}`);
	if (m === 15) out.push(`Viertel nach ${now}`, `viertel ${next}`);
	if (m === 45) out.push(`Viertel vor ${next}`, `drei viertel ${next}`);
	if (m < 30) out.push(`${m} nach ${now}`, `${m} Minuten nach ${now}`);
	if (m > 30) out.push(`${60 - m} vor ${next}`, `${60 - m} Minuten vor ${next}`);
	if (m >= 20 && m < 30) out.push(`${30 - m} vor halb ${next}`);
	if (m > 30 && m <= 40) out.push(`${m - 30} nach halb ${next}`);
	return out;
}

/** The ways English says a clock time. */
function englishTimes(h: number, m: number): string[] {
	const now = String(h % 12 || 12);
	const next = String((h + 1) % 12 || 12);
	if (m === 0) return [`${now} o'clock`, now];
	const out = [m < 10 ? `${now} oh ${m}` : `${now} ${m}`];
	if (m === 30) out.push(`half past ${now}`);
	if (m === 15) out.push(`quarter past ${now}`, `a quarter past ${now}`);
	if (m === 45) out.push(`quarter to ${next}`, `a quarter to ${next}`);
	if (m < 30) out.push(`${m} past ${now}`);
	if (m > 30) out.push(`${60 - m} to ${next}`);
	return out;
}

/** "9:30", "9:30 Uhr", "9.30 Uhr" — a dot alone is a decimal or a date. */
const CLOCK = /\b(\d{1,2})(?::(\d{2})(?:\s*Uhr\b)?|\.(\d{2})\s*Uhr\b)/i;
/** Times read out per line: a spoken line never holds more, and the readings multiply. */
const MAX_TIMES = 2;

const hours = (say: (n: number) => string) => Array.from({ length: 24 }, (_, i) => say(i + 1)).join('|');
const BARE_HOUR_DE = new RegExp(`\\b(um|ist|ab|bis|gegen|vor|nach) (\\d{1,2}|${hours(germanNumber)})(?![\\p{L}\\d:.,]| Uhr)`, 'giu');
const BARE_HOUR_EN = new RegExp(`\\b(at|is|it's|by|until|before|after) (\\d{1,2}|${hours(englishNumber)})(?![\\p{L}\\d:.,]| o['’]?clock)`, 'giu');

/**
 * "um 8" with the "Uhr" put back. Recognizers drop it, and "um acht" is the
 * same time said shorter. Only a reading: it counts where the line has an "Uhr".
 */
function withOclock(line: string, german: boolean): string {
	return german
		? line.replace(BARE_HOUR_DE, (_, p, h) => `${p} ${/^(1|eins)$/i.test(h) ? 'ein' : h} Uhr`)
		: line.replace(BARE_HOUR_EN, "$1 $2 o'clock");
}

/**
 * Every way the transcript may have been said. Recognizers write a clock time
 * in figures whatever was said: "halb zehn" and "neun Uhr dreißig" both come
 * back as "9:30", so either one has to count.
 */
function readings(heard: string, locale: string): string[] {
	const german = locale.startsWith('de');
	if (!german && !locale.startsWith('en')) return [heard];
	let lines = [german ? readFigures(heard) : readEnglishFigures(heard)];
	// "die 2. Straße": the figure hides which ending was said.
	const ordinal = german && /(^|\s)(\d{1,2})\.(?=\s|$)/.exec(lines[0]);
	if (ordinal) {
		const [line] = lines;
		const rest = line.slice(ordinal.index + ordinal[0].length);
		lines = [line, ...germanOrdinals(Number(ordinal[2])).map((said) => `${line.slice(0, ordinal.index)} ${said}${rest}`)];
	}
	for (let k = 0; k < MAX_TIMES; k++) {
		lines = lines.flatMap((line) => {
			const at = CLOCK.exec(line);
			const h = Number(at?.[1]);
			const m = Number(at?.[2] ?? at?.[3]);
			if (!at || h > 24 || m > 59) return [line];
			const rest = line.slice(at.index + at[0].length);
			return (german ? germanTimes(h, m) : englishTimes(h, m)).map((said) => line.slice(0, at.index) + said + rest);
		});
	}
	// As written, too: a line may itself hold figures ("at 6:15 p.m.").
	return [...lines, ...lines.map((line) => withOclock(line, german)), heard];
}

/**
 * The comparable key of a word: lower-cased, umlauts to digraphs, and a run of
 * digits read out in the language spoken, so "3" and "drei" are one word.
 */
export function spokenKey(word: string, locale = 'de-DE'): string {
	const english = locale.startsWith('en');
	// "T-Shirt" and "T Shirt", "wär's" and "wärs", "4-Tage-Woche" and
	// "Vier-Tage-Woche": the parts are keyed one by one, then joined.
	return (english ? expandContraction(word) : word)
		.split(/[-–'’]/)
		.map((part) => partKey(part, english))
		.join('');
}

function partKey(word: string, english: boolean): string {
	const digits = word.replace(/[.  ]/g, '');
	if (/^\d+$/.test(digits)) {
		const n = Number(digits);
		return normalizeForSpeech(english ? englishNumber(n) : germanNumber(n));
	}
	return normalizeForSpeech(word).replace(/ /g, '');
}

/** "I'm" and "I am" are one thing to a recognizer, which writes either. */
function expandContraction(word: string): string {
	return word
		.replace(/^can['’]t$/i, 'cannot')
		.replace(/^won['’]t$/i, 'willnot')
		.replace(/n['’]t\b/i, 'not')
		.replace(/['’]m$/i, 'am')
		.replace(/['’]re$/i, 'are')
		.replace(/['’]ve$/i, 'have')
		.replace(/['’]ll$/i, 'will')
		.replace(/['’]d$/i, 'would')
		.replace(/['’]s$/i, 'is');
}

/** 1 the same word, NEAR_CREDIT nearly it, 0 a different word. */
function credit(a: string, b: string): number {
	if (!a || !b) return 0;
	if (a === b) return 1;
	// Short words have no room for a near miss: "er" and "es" are different words.
	if (Math.min(a.length, b.length) < 4) return 0;
	return similarity(a, b) >= NEAR_SIMILARITY ? NEAR_CREDIT : 0;
}

type Step = 'pair' | 'miss' | 'extra' | 'merge' | 'split' | 'split3';

/**
 * Aligns the heard words against the target's, Needleman–Wunsch style with two
 * extra moves: `merge` pairs two target words with one heard word (they ran
 * together), `split` pairs one target word with two heard ones, `split3` with
 * three ("Check in Schalter").
 */
function align(target: string[], heard: string[]): Step[] {
	const n = target.length;
	const m = heard.length;
	const cost: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
	const from: Step[][] = Array.from({ length: n + 1 }, () => new Array<Step>(m + 1).fill('pair'));
	for (let i = n - 1; i >= 0; i--) {
		cost[i][m] = cost[i + 1][m] + MISS_COST;
		from[i][m] = 'miss';
	}
	for (let j = m - 1; j >= 0; j--) {
		cost[n][j] = cost[n][j + 1] + EXTRA_COST;
		from[n][j] = 'extra';
	}
	for (let i = n - 1; i >= 0; i--) {
		for (let j = m - 1; j >= 0; j--) {
			let best = cost[i + 1][j + 1] + (1 - credit(target[i], heard[j]));
			let step: Step = 'pair';
			const miss = cost[i + 1][j] + MISS_COST;
			if (miss < best) {
				best = miss;
				step = 'miss';
			}
			const extra = cost[i][j + 1] + EXTRA_COST;
			if (extra < best) {
				best = extra;
				step = 'extra';
			}
			if (i + 1 < n) {
				const c = credit(target[i] + target[i + 1], heard[j]);
				const merge = cost[i + 2][j + 1] + 2 * (1 - c) + JOIN_COST;
				if (c > 0 && merge < best) {
					best = merge;
					step = 'merge';
				}
			}
			if (j + 1 < m) {
				const c = credit(target[i], heard[j] + heard[j + 1]);
				const split = cost[i + 1][j + 2] + (1 - c) + JOIN_COST;
				if (c > 0 && split < best) {
					best = split;
					step = 'split';
				}
			}
			if (j + 2 < m) {
				const c = credit(target[i], heard[j] + heard[j + 1] + heard[j + 2]);
				const split = cost[i + 1][j + 3] + (1 - c) + JOIN_COST;
				if (c > 0 && split < best) {
					best = split;
					step = 'split3';
				}
			}
			cost[i][j] = best;
			from[i][j] = step;
		}
	}

	const steps: Step[] = [];
	let i = 0;
	let j = 0;
	while (i < n || j < m) {
		const step = from[i][j];
		steps.push(step);
		switch (step) {
			case 'pair':
				i++;
				j++;
				break;
			case 'miss':
				i++;
				break;
			case 'extra':
				j++;
				break;
			case 'merge':
				i += 2;
				j++;
				break;
			case 'split':
				i++;
				j += 2;
				break;
			case 'split3':
				i++;
				j += 3;
				break;
		}
	}
	return steps;
}

const stateOf = (c: number): SpokenState => (c === 1 ? 'hit' : c > 0 ? 'near' : 'wrong');

/** Grades what the recognizer heard against the phrase to be said, in its most favourable reading. */
export function gradeSpoken(heard: string, target: string, locale = 'de-DE'): SpokenGrade {
	// Fewest words first, so a tie goes to the plainest reading: "10:30" for
	// "halb zehn" is "halb 11", one wrong word, not "10 Uhr 30".
	return readings(heard, locale)
		.sort((a, b) => spokenWords(a).length - spokenWords(b).length)
		.map((line) => gradeReading(line, target, locale))
		.reduce((best, g) => (g.score > best.score ? g : best));
}

function gradeReading(heard: string, target: string, locale: string): SpokenGrade {
	const words = spokenWords(target);
	if (words.length === 0) return { marks: [], score: 0, band: 'off', ok: false };
	const tKeys = words.map((w) => spokenKey(w, locale));
	const hWords = spokenWords(heard);
	const hKeys = hWords.map((w) => spokenKey(w, locale));

	const marks: SpokenMark[] = [];
	let earned = 0;
	let i = 0;
	let j = 0;
	for (const step of align(tKeys, hKeys)) {
		switch (step) {
			case 'pair': {
				const c = credit(tKeys[i], hKeys[j]);
				earned += c;
				marks.push({ word: words[i], heard: hWords[j], state: stateOf(c) });
				i++;
				j++;
				break;
			}
			case 'miss':
				marks.push({ word: words[i], heard: '', state: 'miss' });
				i++;
				break;
			case 'extra':
				j++;
				break;
			case 'merge': {
				const c = credit(tKeys[i] + tKeys[i + 1], hKeys[j]);
				earned += 2 * c;
				marks.push({ word: words[i], heard: hWords[j], state: stateOf(c) });
				marks.push({ word: words[i + 1], heard: hWords[j], state: stateOf(c) });
				i += 2;
				j++;
				break;
			}
			case 'split':
			case 'split3': {
				const n = step === 'split' ? 2 : 3;
				const c = credit(tKeys[i], hKeys.slice(j, j + n).join(''));
				earned += c;
				marks.push({ word: words[i], heard: hWords.slice(j, j + n).join(' '), state: stateOf(c) });
				i++;
				j += n;
				break;
			}
		}
	}

	const score = Math.max(0, Math.min(100, Math.round((earned / words.length) * 100)));
	const band: SpokenBand = marks.every((m) => m.state === 'hit')
		? 'all'
		: score >= PASS_MARK
			? 'nearly'
			: score >= SOME_MARK
				? 'some'
				: 'off';
	return { marks, score, band, ok: band === 'all' || band === 'nearly' };
}

/**
 * How long to keep the microphone open for a phrase, in milliseconds: a
 * learner reading a line aloud for the first time is slow, and the recognizer
 * needs a moment of silence to settle.
 */
export function listenBudgetMs(text: string): number {
	const words = spokenWords(text).length;
	return Math.max(6000, Math.min(30000, 2500 + words * 800));
}
