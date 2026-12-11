// Which of a text's questions an attempt asks. A reading or listening text
// can carry more questions than one attempt asks (PASSAGE_ASK): the first
// attempt asks the first PASSAGE_ASK — the authored set, translated in every
// language — and each attempt after that prefers the questions the last one
// did not ask, so trying again is a new set of questions on the same text.
// Always in authored order, which follows the text.

/** Questions one attempt at a reading or listening text asks. */
export const PASSAGE_ASK = 8;

/**
 * Indices into the text's questions for this attempt. `last` is the previous
 * attempt's pick, or null on a first attempt.
 */
export function pickQuestions(
	total: number,
	last: number[] | null,
	ask = PASSAGE_ASK,
	random: () => number = Math.random
): number[] {
	const all = Array.from({ length: total }, (_, i) => i);
	if (total <= ask) return all;
	if (!last) return all.slice(0, ask);
	const shuffle = (xs: number[]) => {
		const out = [...xs];
		for (let i = out.length - 1; i > 0; i--) {
			const j = Math.floor(random() * (i + 1));
			[out[i], out[j]] = [out[j], out[i]];
		}
		return out;
	};
	const unseen = shuffle(all.filter((i) => !last.includes(i)));
	const seen = shuffle(all.filter((i) => last.includes(i)));
	return [...unseen, ...seen].slice(0, ask).sort((a, b) => a - b);
}

/** A saved pick still fits a text of `total` questions. */
export function validPick(pick: unknown, total: number, ask = PASSAGE_ASK): pick is number[] {
	return (
		Array.isArray(pick) &&
		pick.length === Math.min(total, ask) &&
		pick.every((i) => Number.isInteger(i) && i >= 0 && i < total) &&
		new Set(pick).size === pick.length
	);
}
