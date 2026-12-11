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
	/** Nearly or better: counts as said. */
	ok: boolean;
}

/** The bar for `nearly`, in percent. */
export const NEARLY_MARK = 70;
/** The bar for `some`, in percent. */
export const SOME_MARK = 50;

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

/**
 * The comparable key of a word: lower-cased, umlauts to digraphs, and a run of
 * digits read out in German, so "3" and "drei" are one word.
 */
export function spokenKey(word: string): string {
	const digits = word.replace(/[.  ]/g, '');
	if (/^\d+$/.test(digits)) return normalizeForSpeech(germanNumber(Number(digits)));
	return normalizeForSpeech(word);
}

/** 1 the same word, NEAR_CREDIT nearly it, 0 a different word. */
function credit(a: string, b: string): number {
	if (!a || !b) return 0;
	if (a === b) return 1;
	// Short words have no room for a near miss: "er" and "es" are different words.
	if (Math.min(a.length, b.length) < 4) return 0;
	return similarity(a, b) >= NEAR_SIMILARITY ? NEAR_CREDIT : 0;
}

type Step = 'pair' | 'miss' | 'extra' | 'merge' | 'split';

/**
 * Aligns the heard words against the target's, Needleman–Wunsch style with two
 * extra moves: `merge` pairs two target words with one heard word (they ran
 * together), `split` pairs one target word with two heard ones.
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
		}
	}
	return steps;
}

const stateOf = (c: number): SpokenState => (c === 1 ? 'hit' : c > 0 ? 'near' : 'wrong');

/** Grades what the recognizer heard against the phrase to be said. */
export function gradeSpoken(heard: string, target: string): SpokenGrade {
	const words = spokenWords(target);
	if (words.length === 0) return { marks: [], score: 0, band: 'off', ok: false };
	const tKeys = words.map(spokenKey);
	const hWords = spokenWords(heard);
	const hKeys = hWords.map(spokenKey);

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
			case 'split': {
				const c = credit(tKeys[i], hKeys[j] + hKeys[j + 1]);
				earned += c;
				marks.push({ word: words[i], heard: `${hWords[j]} ${hWords[j + 1]}`, state: stateOf(c) });
				i++;
				j += 2;
				break;
			}
		}
	}

	const score = Math.max(0, Math.min(100, Math.round((earned / words.length) * 100)));
	const band: SpokenBand = marks.every((m) => m.state === 'hit')
		? 'all'
		: score >= NEARLY_MARK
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
	return Math.max(3500, Math.min(12000, 2500 + words * 600));
}
