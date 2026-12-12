// The swipe deck: the stack of exercise cards the course home deals out.
//
// Each card is one exercise with a one-line reason. Swiping right opens it,
// swiping left drops it; the deck is rebuilt from what the learner has done and
// the level they say they are at.
//
// The mix follows three findings from the learning literature:
//
//   * The "85% rule" (Wilson, Shenhav, Straccia & Cohen, Nat. Commun. 2019):
//     learning is fastest when the learner is getting roughly 85% right, so
//     about one card in four should be something they are still shaky on —
//     not more, or the deck feels like punishment; not less, or nothing sticks.
//     That is the REPAIR quota: weak, unfinished and review-due exercises.
//   * Spaced review (Leitner / Duolingo's half-life regression): a finished
//     exercise comes back after an interval that grows with how well it is
//     held — see review.ts. Overdue ones jump the queue.
//   * Interleaving (Rohrer): old and new, and different exercise types, are
//     shuffled together rather than blocked, and the deck never opens on the
//     same kind twice in a row.
//
// The rest is new material: mostly the learner's own sub-level, a taste of the
// one above, a little of the one below — plus "learn next" / "build on a
// strength" picks that connect to what is already done.
//
// New material respects what it leans on (prerequisites.ts): a reading that
// uses the numbers is dealt with a chance that grows with the number drills
// finished, the course opens with its first drills in order, the level above
// opens up as the learner gets going, and a hand never opens on an exercise
// the learner is not ready for. Nothing is ever locked: the chance has a
// floor, and a hand the rolls would leave short is filled all the same.
//
// Sameness is fought in two ways. Within a pool, cards are drawn by a
// rank-weighted lottery rather than taking the top of the list, so a good
// candidate that lost the toss today shows up tomorrow. And a pool that is
// short hands its unused slots to the others, so the deck is always full.
// On top of that, cards seen on top of recent hands wait at the back of
// their pool, and a hand is ordered so that neighbours differ in type.

import type { QuizSummary as Quiz, QuizType } from '$lib/content/types';
import { recommend, WEAK_MISTAKE_RATE, type QuizFacts, type RecommendationKind } from './recommend';
import { reviewDue, strengths } from './review';
import { estimateLevel, levelsOf } from './level';
import { credits, dealChance, peekChance, readiness, starterPath } from './prerequisites';

import { t, tk } from '$lib/i18n/t';
export type DeckKind = RecommendationKind | 'review' | 'fresh' | 'continue' | 'story' | 'play' | 'check' | 'wort';

export const DECK_KIND_LABELS: Record<DeckKind, string> = {
	continue: tk('Continue'),
	practise: tk('Practise'),
	review: tk('Review'),
	next: tk('Learn next'),
	mix: tk('Mix it up'),
	fresh: tk('Something new'),
	story: tk('Story time'),
	play: tk('Surprise!'),
	check: tk('Your level'),
	wort: tk('Wortblöcke')
};

export interface DeckCard {
	kind: DeckKind;
	quiz: Quiz;
	reason: string;
}

export interface DeckOptions {
	/** The sub-level the learner says they are at, e.g. "A2.1"; null = unknown. */
	level?: string | null;
	/** Cards the learner has swiped away; never dealt again until forgotten. */
	skipped?: Set<string>;
	/** Ids never to deal at all. */
	exclude?: Set<string>;
	/**
	 * Cards seen on top of recent hands and not played: drawn only after
	 * everything else, so a narrow pool does not deal the same ones every time.
	 */
	recent?: Set<string>;
	/** How the learner wants to move; shapes the mix. Defaults to "steady". */
	pace?: DeckPace;
	/** How many cards to deal. */
	size?: number;
	/** Epoch ms "now", for the review schedule; defaults to Date.now(). */
	now?: number;
	random?: () => number;
}

export const DEFAULT_SIZE = 12;

/**
 * The exercise the learner left part-way, dealt on top of the stack so one
 * swipe right carries on where they stopped. Null when there is none, or it
 * has been finished since (or no longer exists).
 */
export function continueCard(
	quizzes: Quiz[],
	facts: Record<string, QuizFacts>,
	lastOpenedId: string | null
): DeckCard | null {
	if (!lastOpenedId) return null;
	const quiz = quizzes.find((q) => q.id === lastOpenedId);
	if (!quiz || quiz.status === 'placeholder' || facts[quiz.id]?.done) return null;
	return { kind: 'continue', quiz, reason: t('You left this one part-way. Swipe right to pick up where you stopped.') };
}

/**
 * How the learner wants to move through the course. Each pace is a different
 * mix of the same three groups plus a different spread of levels for the new
 * material:
 *
 *   * quota — share of the deck each group gets. Steady's repair quarter sits
 *     inside the 20–30% band that keeps the learner around 85% accuracy;
 *     the others trade some of it for speed, breadth or consolidation.
 *     Explore is the "learn next" / "strength" / "mix" picks.
 *   * levels — how the fresh slots are shared out, by distance from the
 *     learner's sub-level (0 = their own, 1 = one up, -1 = one back).
 */
export type DeckPace = 'steady' | 'fast' | 'adventurous' | 'review';

export interface PaceSpec {
	label: string;
	/** One line under the label in the chooser. */
	blurb: string;
	quota: { repair: number; fresh: number; explore: number };
	levels: { offset: number; weight: number }[];
}

export const DECK_PACES: Record<DeckPace, PaceSpec> = {
	steady: {
		label: tk('Slow & steady'),
		blurb: tk('Your own level, with regular review.'),
		quota: { repair: 0.25, fresh: 0.5, explore: 0.25 },
		levels: [
			{ offset: 0, weight: 0.6 },
			{ offset: 1, weight: 0.25 },
			{ offset: -1, weight: 0.15 }
		]
	},
	fast: {
		label: tk('Fast learner'),
		blurb: tk('Mostly new, pushing a level ahead.'),
		quota: { repair: 0.15, fresh: 0.6, explore: 0.25 },
		levels: [
			{ offset: 0, weight: 0.45 },
			{ offset: 1, weight: 0.4 },
			{ offset: 2, weight: 0.15 }
		]
	},
	adventurous: {
		label: tk('Adventurous'),
		blurb: tk('A wide spread, two levels either way.'),
		quota: { repair: 0.1, fresh: 0.7, explore: 0.2 },
		levels: [
			{ offset: 0, weight: 0.3 },
			{ offset: 1, weight: 0.25 },
			{ offset: 2, weight: 0.15 },
			{ offset: -1, weight: 0.2 },
			{ offset: -2, weight: 0.1 }
		]
	},
	review: {
		label: tk('Polish up'),
		blurb: tk('Weak spots and due reviews first.'),
		quota: { repair: 0.6, fresh: 0.2, explore: 0.2 },
		levels: [
			{ offset: 0, weight: 0.6 },
			{ offset: -1, weight: 0.4 }
		]
	}
};

export const DECK_PACE_ORDER: DeckPace[] = ['steady', 'fast', 'adventurous', 'review'];

export function isDeckPace(value: unknown): value is DeckPace {
	return typeof value === 'string' && value in DECK_PACES;
}

const TYPE_LABELS: Record<QuizType, string> = {
	fillBlank: tk('grammar drill'),
	reading: tk('reading'),
	listening: tk('listening'),
	dictation: tk('dictation'),
	speakRepeat: tk('repeat aloud'),
	speaking: tk('speaking'),
	writing: tk('writing'),
	vocabulary: tk('flashcards'),
	suchbild: tk('picture hunt')
};

/** The learner-facing name of a quiz type, for the card's meta line. */
export function typeLabel(type: QuizType): string {
	return TYPE_LABELS[type];
}

/** The distinct sub-levels of a course, in ladder order. */
export const courseLevels = levelsOf;

/**
 * The sub-level the deck centres on. A level the learner picked wins
 * outright — picking A1.1 means A1.1, however far they have got. With no
 * pick ("work it out from my progress") it is the learner's overall level
 * from level.ts: the highest sub-level with real evidence, not the highest
 * they ever dipped into.
 */
export function deckLevel(
	quizzes: Quiz[],
	facts: Record<string, QuizFacts>,
	picked: string | null | undefined
): string | null {
	const levels = courseLevels(quizzes);
	if (levels.length === 0) return null;
	if (picked && levels.includes(picked)) return picked;
	return estimateLevel(quizzes, facts);
}

export function buildDeck(
	quizzes: Quiz[],
	facts: Record<string, QuizFacts>,
	options: DeckOptions = {}
): DeckCard[] {
	const skipped = options.skipped ?? new Set<string>();
	const recent = options.recent ?? new Set<string>();
	const exclude = options.exclude ?? new Set<string>();
	const size = options.size ?? DEFAULT_SIZE;
	const random = options.random ?? Math.random;
	const now = options.now ?? Date.now();
	const pace = DECK_PACES[options.pace ?? 'steady'];

	const levels = courseLevels(quizzes);
	const centre = deckLevel(quizzes, facts, options.level);
	const centreIndex = centre ? levels.indexOf(centre) : 0;
	const open = (quiz: Quiz) =>
		!exclude.has(quiz.id) && !skipped.has(quiz.id) && quiz.status !== 'placeholder';
	// The pace's level window around the centre, e.g. steady at B1.1 spans
	// A2.2–B1.2. Explore picks stay inside it: "learn next" ranks by shared
	// topics, which only exist where the learner has finished things, so
	// without a floor a learner who picked B1.1 is dealt A1.1 forever.
	const offsets = pace.levels.map((l) => l.offset);
	const reach = Math.max(1, ...offsets);
	const floor = centreIndex + Math.min(0, ...offsets);
	const levelIndex = (quiz: Quiz) => levels.indexOf(quiz.level ?? '');
	const inReach = (quiz: Quiz) => levelIndex(quiz) <= centreIndex + reach;
	const inWindow = (quiz: Quiz) => levelIndex(quiz) >= floor && inReach(quiz);
	// Below the window only real evidence earns a repair card: something left
	// part-way or going badly. "Bronze, go for silver" nudges stay in-window.
	const worthRepairing = (quiz: Quiz) => {
		if (inWindow(quiz)) return true;
		const f = facts[quiz.id];
		if (!f) return false;
		return (!f.done && f.answered > 0) || (f.answered > 0 && f.mistakeRate >= WEAK_MISTAKE_RATE);
	};

	const recs = recommend(quizzes, facts, exclude, { floorLevel: options.level });

	// ---- the opening line ---------------------------------------------------
	// At the course's first sub-level, the next of its first drills comes on
	// top (numbers, then pronouns, …), one at a time, until each is finished
	// or swiped away.
	const path = centreIndex === 0 ? starterPath(quizzes) : [];
	const step = path.findIndex((quiz) => open(quiz) && !facts[quiz.id]?.done);
	const starter: DeckCard[] =
		step < 0
			? []
			: [
					{
						kind: 'next',
						quiz: path[step],
						reason: t('Step {n} of {total} to get started: the course begins here.', {
							n: step + 1,
							total: path.length
						})
					}
				];

	// ---- prerequisites (prerequisites.ts) ----------------------------------
	// A new card is let in with a chance that grows with its finished
	// prerequisites: none one time in ten, half about one in two, all always.
	// Looking ahead waits for the learner to get going at their own level
	// (rule 6): at the first sub-level, and wherever the level is worked out
	// from progress. One roll per exercise per deal, however many pools it
	// sits in.
	const credit = credits(quizzes, facts);
	const pinned = !!options.level && levels.includes(options.level);
	const peek = centreIndex === 0 || !pinned ? peekChance(quizzes, facts, centre) : 1;
	const rolled = new Map<string, boolean>();
	const chances = new Map<string, number>();
	const ready = (card: DeckCard) => {
		const id = card.quiz.id;
		if (!rolled.has(id)) {
			const r = readiness(card.quiz, quizzes, facts, credit);
			const untouched = !facts[id]?.done && !(facts[id]?.answered ?? 0);
			const ahead = untouched && levelIndex(card.quiz) > centreIndex ? peek : 1;
			const chance = dealChance(r) * ahead;
			chances.set(id, chance);
			rolled.set(id, chance >= 1 || random() < chance);
		}
		return rolled.get(id)!;
	};

	// ---- the three groups, each ranked best-first ------------------------
	const repair = dedupe([
		...recs.practise.filter((r) => open(r.quiz) && worthRepairing(r.quiz)),
		...reviewDue(quizzes, facts, open, now).map(
			(pick): DeckCard => ({ kind: 'review', quiz: pick.quiz, reason: pick.reason })
		)
	]);
	const exploreAll = dedupe([
		...recs.next.filter((r) => open(r.quiz) && inWindow(r.quiz)),
		...strengths(quizzes, facts, open, inWindow).map(
			(pick): DeckCard => ({ kind: 'next', quiz: pick.quiz, reason: pick.reason })
		),
		...recs.mix.filter((r) => open(r.quiz) && inWindow(r.quiz))
	]);
	const freshAll = fresh(quizzes, facts, open, levels, centreIndex, pace.levels, random);
	const explore = exploreAll.filter(ready);
	const freshPool = freshAll.filter(ready);

	// ---- quotas, with spill-over ------------------------------------------
	const room = Math.max(0, size - starter.length);
	const want = {
		repair: Math.round(room * pace.quota.repair),
		explore: Math.round(room * pace.quota.explore),
		fresh: 0
	};
	want.fresh = room - want.repair - want.explore;

	const seen = new Set<string>(starter.map((card) => card.quiz.id));
	// Recently seen cards wait at the back: drawn only once the rest is used up.
	const draw = (pool: DeckCard[], n: number) => {
		const first = lottery(pool.filter((card) => !recent.has(card.quiz.id)), n, seen, random);
		return [...first, ...lottery(pool, n - first.length, seen, random)];
	};
	// The narrow pools draw first so the wide fresh pool cannot eat their
	// candidates (a "learn next" quiz is also an untouched one).
	const repairPicked = draw(repair, want.repair);
	const explorePicked = draw(explore, want.explore);
	const picked = {
		repair: repairPicked,
		explore: explorePicked,
		fresh: draw(freshPool, want.fresh)
	};
	// Whatever is left over goes to the pools that still have candidates,
	// fresh first (it is the widest), then repair, then explore.
	let short = room - picked.repair.length - picked.fresh.length - picked.explore.length;
	for (const key of ['fresh', 'repair', 'explore'] as const) {
		if (short <= 0) break;
		const pool = key === 'fresh' ? freshPool : key === 'repair' ? repair : explore;
		const extra = draw(pool, short);
		picked[key].push(...extra);
		short -= extra.length;
	}

	// The rolls never leave a hand short while there is something to deal:
	// what they held back fills the last places, the nearest to ready first.
	const fillers =
		short > 0
			? dedupe([...freshAll, ...exploreAll])
					.filter((card) => !seen.has(card.quiz.id))
					.sort((a, b) => (chances.get(b.quiz.id) ?? 0) - (chances.get(a.quiz.id) ?? 0))
					.slice(0, short)
			: [];

	// The type the learner had on top last: the hand does not open on it again.
	const lastSeen = [...recent].at(-1);
	const lastType = starter[0]?.quiz.type ?? quizzes.find((quiz) => quiz.id === lastSeen)?.type;
	// A card that got in on the small chance, with most of what it needs still
	// ahead, is there to be found by swiping, not to open the hand.
	const settled = (card: DeckCard) => readiness(card.quiz, quizzes, facts, credit) >= SETTLED;
	const hand = spreadTypes(
		interleave([picked.repair, picked.fresh, picked.explore], random),
		lastType,
		settled,
		starter.length
	);
	return [...starter.slice(0, size), ...hand, ...fillers];
}

/** Readiness from which a card may open a hand or be moved forward in it. */
const SETTLED = 0.5;
/** The places at the front of a hand kept for settled cards while there are any. */
const FRONT = 2;

/**
 * Orders a hand so that no two neighbours share an exercise type while
 * another type is left: each place takes the earliest remaining card of a
 * different type than the one before it. The order is otherwise kept, so the
 * groups stay spread through the deck.
 *
 * Only settled cards are moved forward, and the first FRONT places of the
 * hand (`taken` of them already filled) go to settled cards while any are
 * left: an exercise the learner is not ready for never lands on top because
 * of its type.
 */
function spreadTypes(
	cards: DeckCard[],
	before: QuizType | undefined,
	settled: (card: DeckCard) => boolean,
	taken = 0
): DeckCard[] {
	const left = [...cards];
	const out: DeckCard[] = [];
	let last = before;
	while (left.length > 0) {
		const front = taken + out.length < FRONT;
		const other = left.findIndex((card) => card.quiz.type !== last && settled(card));
		const anySettled = left.findIndex(settled);
		let at = 0;
		if (front && anySettled >= 0) at = other >= 0 ? other : anySettled;
		else if (left[0].quiz.type === last && other >= 0) at = other;
		const [card] = left.splice(at, 1);
		out.push(card);
		last = card.quiz.type;
	}
	return out;
}

/** Keeps the first card for each quiz id, in order. */
function dedupe(cards: DeckCard[]): DeckCard[] {
	const ids = new Set<string>();
	return cards.filter((card) => !ids.has(card.quiz.id) && ids.add(card.quiz.id));
}

/**
 * Draws `n` cards from a best-first list without replacement. Each draw is
 * weighted by rank — the top card is about twice as likely as the fourth and
 * four times as likely as the tenth — so the ranking still matters but the
 * deck is not the same list every day.
 */
function lottery(pool: DeckCard[], n: number, seen: Set<string>, random: () => number): DeckCard[] {
	const candidates = pool.filter((card) => !seen.has(card.quiz.id));
	const out: DeckCard[] = [];
	while (out.length < n && candidates.length > 0) {
		const weights = candidates.map((_, rank) => 1 / (1 + rank / 3));
		const total = weights.reduce((a, b) => a + b, 0);
		let roll = random() * total;
		let index = 0;
		while (index < candidates.length - 1 && (roll -= weights[index]) > 0) index++;
		const [card] = candidates.splice(index, 1);
		seen.add(card.quiz.id);
		out.push(card);
	}
	return out;
}

/**
 * Spreads the groups evenly through the deck, so a repair card lands about
 * every fourth position rather than all up front or all at the back. The
 * starting group is random so the first card is not always a "practise".
 */
function interleave(groups: DeckCard[][], random: () => number): DeckCard[] {
	const total = groups.reduce((n, g) => n + g.length, 0);
	const out: DeckCard[] = [];
	const cursors = groups.map(() => 0);
	let g = Math.floor(random() * groups.length);
	// Each group advances at its own pace: pick the group furthest behind its
	// fair share, which yields e.g. R F F E F F R F F E F F for 3/6/3.
	for (let i = 0; i < total; i++) {
		let best = -1;
		let bestGap = -Infinity;
		for (let k = 0; k < groups.length; k++) {
			const idx = (g + k) % groups.length;
			if (cursors[idx] >= groups[idx].length) continue;
			const gap = groups[idx].length / total - cursors[idx] / Math.max(1, i);
			if (gap > bestGap) (bestGap = gap), (best = idx);
		}
		out.push(groups[best][cursors[best]++]);
		g = (best + 1) % groups.length;
	}
	return out;
}

/**
 * Untouched exercises near the learner's level, ranked by a lottery over the
 * pace's level spread — for "steady", mostly the centre sub-level, a taste of
 * the one above, a little of the one below. Reading order inside a sub-level
 * is deliberately not kept — the ladder view has that.
 */
function fresh(
	quizzes: Quiz[],
	facts: Record<string, QuizFacts>,
	open: (quiz: Quiz) => boolean,
	levels: string[],
	centreIndex: number,
	spread: PaceSpec['levels'],
	random: () => number
): DeckCard[] {
	const untouched = (quiz: Quiz) => {
		const f = facts[quiz.id];
		return open(quiz) && !(f?.done || (f?.answered ?? 0) > 0);
	};
	const window = spread
		.map(({ offset, weight }) => ({ index: centreIndex + offset, weight }))
		.filter(({ index }) => index >= 0 && index < levels.length);

	const lists = window.map(({ index, weight }) => {
		const level = levels[index];
		const atLevel = quizzes.filter((quiz) => quiz.level === level);
		const doneHere = atLevel.filter((quiz) => facts[quiz.id]?.done).length;
		const cards = shuffle(atLevel.filter(untouched), random).map(
			(quiz): DeckCard => ({
				kind: 'fresh',
				quiz,
				reason: freshReason(level, index - centreIndex, doneHere, atLevel.length)
			})
		);
		return { cards, weight };
	});

	// Merge the per-level lists into one ranking by weighted coin toss, so the
	// top of the fresh pool is ~60% own level, ~25% one up, ~15% one back.
	const out: DeckCard[] = [];
	while (lists.some((l) => l.cards.length > 0)) {
		const live = lists.filter((l) => l.cards.length > 0);
		const total = live.reduce((n, l) => n + l.weight, 0);
		let roll = random() * total;
		let pick = live[live.length - 1];
		for (const l of live) {
			if ((roll -= l.weight) <= 0) {
				pick = l;
				break;
			}
		}
		out.push(pick.cards.shift()!);
	}
	return out;
}

function freshReason(level: string, offset: number, done: number, total: number): string {
	if (offset > 1) return t('A stretch: {level}, two steps up from where you are.', { level });
	if (offset > 0) return t('A peek at {level}, one step up from where you are.', { level });
	if (offset < 0) return t('Back at {level} — a quick one to keep it warm.', { level });
	if (done === 0) return t('Your first {level} exercise — a taste of the level.', { level });
	return t('New at {level}, where you have {done} of {total} done.', { level, done, total });
}

function shuffle<T>(items: T[], random: () => number): T[] {
	const out = [...items];
	for (let i = out.length - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[out[i], out[j]] = [out[j], out[i]];
	}
	return out;
}
