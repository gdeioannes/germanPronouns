// The pairing warm-up (components/quiz/PairWarmup): before an early drill's
// first question, its words stand in two columns, English beside German, to
// read and hear. "GO!" shuffles the German column, and the learner pairs the
// two sides again. Each pair that is found slides back into its row, so the
// finished board is the table they started from.
//
// The words come from the drill itself: `warmup.pairs` names subjects of a
// fillBlank quiz, whose `display` is the English (translated by the
// learner's-language overlay like every subject) and whose value in the
// first category is the German. A drill whose table pairs the wrong things
// (Possessivartikel: "Vater → mein"), or that has no table (the English
// course), writes its pairs out instead: `{ en, de }`, the overlay
// translating `en` as it does every `en`.

import type { FillBlankQuiz } from '$lib/content/types';

export interface WarmupPair {
	/** The subject key: one per row. */
	id: string;
	/** The learner's side (English, or the overlay's language). */
	en: string;
	/** The German side. */
	de: string;
}

/** The warm-up's rows, in the order authored; empty when there is none. */
export function warmupPairs(quiz: FillBlankQuiz): WarmupPair[] {
	const keys = quiz.warmup?.pairs ?? [];
	const values = quiz.categories[0]?.values ?? [];
	const out: WarmupPair[] = [];
	for (const [n, id] of keys.entries()) {
		if (typeof id !== 'string') {
			if (id.en && id.de) out.push({ id: `p${n}`, en: id.en, de: id.de });
			continue;
		}
		const i = quiz.subjects.findIndex((s) => s.key === id);
		if (i < 0) continue;
		const subject = quiz.subjects[i];
		// A board of names: the subject in the learner's language beside its
		// German name, for tables whose values contain the prompt.
		if (quiz.warmup?.names) {
			if (subject.english) out.push({ id, en: subject.english, de: subject.display });
			continue;
		}
		const de = values[i];
		if (!de) continue;
		out.push({ id, en: subject.display, de });
	}
	return out;
}

/**
 * Whether a German tile answers an English row. Tiles that read the same
 * are the same answer: the two "sie" (she, they) are told apart by the
 * sentence and its verb, which is the drill's job, not the warm-up's.
 */
export function pairMatches(pairs: WarmupPair[], rowId: string, tileId: string): boolean {
	const row = pairs.find((p) => p.id === rowId);
	const tile = pairs.find((p) => p.id === tileId);
	return !!row && !!tile && row.de === tile.de;
}

/**
 * A new order for the German column in which no tile keeps its row, nor
 * sits beside a tile that reads the same: every pair has to be looked for.
 * Falls back to a plain shuffle when no such order turns up.
 */
export function shuffleTiles(ids: string[], random: () => number = Math.random): string[] {
	let best = [...ids];
	for (let attempt = 0; attempt < 50; attempt++) {
		const next = [...ids];
		for (let i = next.length - 1; i > 0; i--) {
			const j = Math.floor(random() * (i + 1));
			[next[i], next[j]] = [next[j], next[i]];
		}
		best = next;
		if (next.every((id, i) => id !== ids[i])) return next;
	}
	return best;
}

/**
 * The column after a pair is found: the tile moves into the row it answers,
 * and the tile that was there takes its old place. A found row never holds
 * a loose tile, so a swap never breaks an earlier pair.
 */
export function placeTile(order: string[], tileId: string, row: number): string[] {
	const from = order.indexOf(tileId);
	if (from < 0 || from === row || row < 0 || row >= order.length) return order;
	const next = [...order];
	[next[from], next[row]] = [next[row], next[from]];
	return next;
}
