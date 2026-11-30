import { RUN_LENGTH, runPassed } from './progress';

// The fix round: after a run with mistakes, the summary offers a short round
// of just those. What it offers depends on the score:
//
//   * every one right       → nothing to fix;
//   * more than FIX_MAX wrong → no fix round: the rule wants another read
//                              first ("learn"), then a fresh run;
//   * FIX_TICK_FROM–7 of 10 → fixing them all earns the done tick ("tick");
//   * otherwise (8–9, or 5) → a practice round, nothing to earn ("practice").
//
// Medals are never earned by a fix: they stay on clean runs.
//
// Each mistake comes back as a NEW sentence on the same point when the drill
// has one (same category, same answer), so the round tests the rule rather
// than the memory of one answer seen a minute ago; else as the same sentence.

/** The most mistakes a fix round takes on. */
export const FIX_MAX = 5;
/** Right answers (of RUN_LENGTH) from which fixing every mistake earns the tick. */
export const FIX_TICK_FROM = 6;

export type FixOffer = 'none' | 'tick' | 'practice' | 'learn';

/**
 * What a finished run's summary offers. `missed` counts the distinct items
 * missed — a sentence missed twice is fixed once.
 */
export function fixOffer(right: number, total: number, missed: number): FixOffer {
	if (total <= 0 || missed <= 0 || right >= total) return 'none';
	// A half point (picture hunt) is a mistake to fix too: the cap counts both.
	if (Math.max(total - right, missed) > FIX_MAX) return 'learn';
	if (!runPassed(right, total) && right / total >= FIX_TICK_FROM / RUN_LENGTH) return 'tick';
	return 'practice';
}

/**
 * The questions of a fix round, one per missed item: a sibling from `pool`
 * that `same` pairs with it, else the missed item itself. No sibling is used
 * twice, and nothing in `avoid` (already shown) is picked.
 */
export function fixItems<T>(
	missed: T[],
	pool: T[],
	same: (a: T, b: T) => boolean,
	avoid: Iterable<T> = [],
	random: () => number = Math.random
): T[] {
	const taken = new Set<T>([...missed, ...avoid]);
	return missed.map((m) => {
		const options = pool.filter((p) => !taken.has(p) && same(p, m));
		if (!options.length) return m;
		const pick = options[Math.floor(random() * options.length)];
		taken.add(pick);
		return pick;
	});
}
