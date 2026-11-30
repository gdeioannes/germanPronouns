import { fixItems, fixOffer, type FixOffer } from '$lib/domain/fixRound';
import { progress } from '$lib/state/progress.svelte';
import { track } from '$lib/services/analytics';
import { announce } from '$lib/a11y.svelte';
import { t } from '$lib/i18n/t';

// The fix round's state, shared by every drill that plays runs of ten
// (fill-in, flashcards, picture hunt, dictation). The rules are in
// domain/fixRound.ts; this keeps the round itself: the run's misses, the
// questions of a round, how it went, and the tick a 6–7 run earns by fixing
// every mistake.
//
// A drill uses it like this:
//   * on a miss during the run: `noteMiss(item, typed)`;
//   * at the run's end: `finish(right, total, extra)`;
//   * the summary's button: `start()` → the first question to pose;
//   * every answer in a round: `answer(correct, typed)`; then `advance()` →
//     the next question, or undefined when the round is over.
// While `active`, the drill keeps the round's answers out of its run, its
// score, its saved place and the ladder.

export class FixRound<T> {
	/** What the finished run's summary offers. */
	offer = $state<FixOffer>('none');
	/** Mistakes still to fix: the run's at first, then what a round left. */
	left = $state.raw<T[]>([]);
	/** The round in play: its questions, the mistakes they stand for, the one on screen, its misses. */
	round = $state.raw<{ items: T[]; from: T[]; i: number; missed: T[] } | null>(null);
	/** How the last round went. */
	result = $state<{ right: number; total: number } | null>(null);
	/** Every mistake of a 6–7 run fixed: the run now counts as passed. */
	fixed = $state(false);
	/** What was typed on a miss, for "Last time: …". */
	readonly lastTyped = new Map<T, string>();

	/** The run's misses, per ladder step: each step plays its own run. */
	private misses = new Map<number, T[]>();
	private shown = new Set<T>();

	constructor(
		private readonly opts: {
			quizId: () => string;
			prefix: () => string;
			/** Where a NEW question on the same point comes from; none = the same item again. */
			pool?: () => T[];
			same?: (a: T, b: T) => boolean;
			/** The tick was earned: the page celebrates. */
			onFixed?: () => void;
		}
	) {}

	get active(): boolean {
		return this.round !== null;
	}

	/** The question on screen in a round. */
	get item(): T | undefined {
		return this.round ? this.round.items[this.round.i] : undefined;
	}

	/** The item on screen is a new sentence, not the one missed. */
	isNew(item: T | undefined): boolean {
		return !!this.round && !!item && !this.round.from.includes(item);
	}

	/** A miss in the run (not in a round), on ladder step `step`. */
	noteMiss(item: T, typed?: string, step = 0): void {
		const list = this.misses.get(step) ?? [];
		if (!list.includes(item)) this.misses.set(step, [...list, item]);
		if (typed) this.lastTyped.set(item, typed);
	}

	/**
	 * The run is over. `extra` are misses known only from the run's saved
	 * place (a run resumed after a reload). Only the misses of `step`, the
	 * step whose run ended, count; that step starts over.
	 */
	finish(right: number, total: number, extra: T[] = [], step = 0): void {
		const all = [...(this.misses.get(step) ?? [])];
		this.misses.delete(step);
		for (const x of extra) if (!all.includes(x)) all.push(x);
		this.left = all;
		this.offer = fixOffer(right, total, all.length);
		if (this.offer !== 'none') track('fixit_shown', { quiz: this.opts.quizId(), offer: this.offer, n: all.length });
	}

	/** Starts a round on what is left; returns its first question. */
	start(): T | undefined {
		const from = this.left;
		if (!from.length) return undefined;
		const items =
			this.opts.pool && this.opts.same ? fixItems(from, this.opts.pool(), this.opts.same, this.shown) : [...from];
		for (const item of items) this.shown.add(item);
		this.round = { items, from, i: 0, missed: [] };
		this.result = null;
		track('fixit_started', { quiz: this.opts.quizId(), offer: this.offer, n: items.length });
		return items[0];
	}

	/** An answer in the round. */
	answer(correct: boolean, typed?: string): void {
		const item = this.item;
		if (!this.round || item === undefined) return;
		if (typed) this.lastTyped.set(item, typed);
		if (!correct) this.round = { ...this.round, missed: [...this.round.missed, item] };
	}

	/** The next question of the round, or undefined once it is over (then `result` is set). */
	async advance(): Promise<T | undefined> {
		const round = this.round;
		if (!round) return undefined;
		if (round.i + 1 < round.items.length) {
			this.round = { ...round, i: round.i + 1 };
			return round.items[round.i + 1];
		}
		const total = round.items.length;
		// A miss in the round stays to fix: the question the learner just saw.
		this.left = round.missed;
		this.result = { right: total - round.missed.length, total };
		const earns = this.offer === 'tick' && this.left.length === 0;
		track('fixit_done', { quiz: this.opts.quizId(), offer: this.offer, right: this.result.right, total, tick: earns });
		this.round = null;
		if (earns) {
			this.fixed = true;
			await progress.markRunFixed(this.opts.prefix());
			this.opts.onFixed?.();
		}
		announce(
			this.left.length === 0
				? earns
					? t('All fixed — the exercise has its tick.')
					: t('All fixed.')
				: t('{right} of {total} fixed.', { right: this.result.right, total })
		);
		return undefined;
	}

	/** What RunSummary's `fix` prop takes. */
	summary(onStart: () => void, onLearn?: () => void) {
		return { offer: this.offer, count: this.left.length, result: this.result, fixed: this.fixed, onStart, onLearn };
	}
}
