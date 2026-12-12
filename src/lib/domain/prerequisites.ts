// What an exercise leans on, and how ready the learner is for it.
//
// The deck shuffles a sub-level instead of walking it in order, so without
// this a beginner could be dealt a reading about prices before the numbers
// drill. The rules, the same for every course and every level:
//
//   0. THE LIST: assets/content/prerequisites/<course>.json names, for every
//      exercise, the exercises it needs first. It is hand-editable;
//      `npm run prereqs` (tool/prerequisites.mjs) adds new exercises with the
//      automatic rule in 1 as a first guess and never touches an existing
//      entry. docs/prerequisites.md is the same list with titles. An exercise
//      missing from the list (not generated yet) falls back to rule 1.
//   1. The automatic rule: an exercise depends on the drills listed BEFORE
//      it in its own sub-level that teach one of its topics (`covers`). A drill is a grammar drill or
//      the flashcard deck: the exercises that teach. Readings, listenings,
//      dictations, speaking, writing and picture hunts never count as a
//      prerequisite, but they can have them; so can a drill that builds on an
//      earlier one (Zahlen 11–20 leans on Zahlen 0–10).
//   2. Only the same sub-level counts. Earlier sub-levels are taken as known,
//      so someone who placed at B1.1 is not held back by A1 drills.
//   3. Credit (credits): a finished prerequisite counts 1, a started one
//      STARTED_CREDIT. A finished drill also gives full credit to the drills
//      it builds on itself: whoever finished Zahlen 11–20 is not sent back
//      for Zahlen 0–10 before a text with numbers.
//   4. Readiness = credit / number of prerequisites. The chance an exercise
//      is let into the deck is MIN_CHANCE plus the rest scaled by readiness
//      (dealChance): 0 of 8 one time in ten, 4 of 8 about one in two, 8 of 8
//      always, like anything without prerequisites. So nothing is ever
//      locked, and an exercise the learner has already started or finished
//      is always ready.
//   5. The course opens in a line: at the first sub-level, the next unfinished
//      of its first STARTER_SIZE grammar drills is dealt on top, one at a
//      time, in order, until each is finished or swiped away (starterPath).
//   6. Looking ahead grows with progress (peekChance): exercises from above
//      the learner's sub-level are let in with a chance that grows with the
//      drills finished at their own, from never with none, slowly at first,
//      to the pace's normal share at PEEK_FULL of them. It applies at the course's first
//      sub-level (a beginner has nothing to peek from) and whenever the deck
//      works the level out from progress: there, finished peeks raise the
//      level, so unchecked they pull a learner up a level they have barely
//      begun. A level the learner picked above the first is left alone:
//      whoever placed at B1.1 has a base, and asked for that mix.
//   7. No same-again: cards the learner saw on top of recent hands without
//      playing them (DeckOptions.recent) go to the back of every pool, so
//      they only come back when nothing else is left to deal.
//   8. Variety: a hand is ordered so that two cards of the same type do not
//      follow each other while another type is left, and it does not open
//      on the type the learner had on top last (deck.ts spreadTypes).
//   9. Not ready, not on top: an exercise with under half of what it needs
//      is never moved forward for variety and never takes the first two
//      places of a hand while a ready card is left (deck.ts SETTLED, FRONT).
//      It is there to be found by swiping, not to open the hand.
//  10. Always a full hand: if the rolls leave a hand short, what they held
//      back fills its last places, the nearest to ready first.
//
// Checked by simulation on both courses (200 newcomers, 30 exercises each):
// about 1.5 of the 30 played with under half their prerequisites, the first
// text at exercise 5–6, at most one or two exercises from the level above
// in the first 15, runs of one type about 3–4 long, every hand full.

import type { QuizSummary as Quiz, QuizType } from '$lib/content/types';
import type { QuizFacts } from './recommend';
import deList from '$content/prerequisites/de_cert_a1.json';
import enList from '$content/prerequisites/en_cert_a1.json';

/** The authored lists of every course, by exercise id (ids are unique across courses). */
const LIST: Record<string, string[]> = { ...deList, ...enList };

/** The types that teach: only these count as a prerequisite. */
const TEACHING: ReadonlySet<QuizType> = new Set(['fillBlank', 'vocabulary']);

/** The chance an exercise with none of its prerequisites done still gets in. */
export const MIN_CHANCE = 0.1;

/** The chance an exercise is let into a deal, from its readiness. */
export function dealChance(ready: number): number {
	return ready >= 1 ? 1 : MIN_CHANCE + (1 - MIN_CHANCE) * Math.max(0, ready);
}

/** What a started, unfinished prerequisite counts for. */
export const STARTED_CREDIT = 0.5;

/** The share of the learner's own drills at which looking ahead is back to normal. */
export const PEEK_FULL = 0.75;

/** How many drills the course opens with, in order. */
export const STARTER_SIZE = 4;

const cache = new WeakMap<Quiz[], Map<string, string[]>>();

/** Each exercise's prerequisites (ids): the authored list, else the automatic rule. */
export function prerequisites(quizzes: Quiz[]): Map<string, string[]> {
	const known = cache.get(quizzes);
	if (known) return known;
	const derived = derivePrerequisites(quizzes);
	const out = new Map(quizzes.map((quiz) => [quiz.id, LIST[quiz.id] ?? derived.get(quiz.id) ?? []]));
	cache.set(quizzes, out);
	return out;
}

/** Rule 1, from list order and shared topics. Keep in step with tool/prerequisites.mjs. */
export function derivePrerequisites(quizzes: Quiz[]): Map<string, string[]> {
	const out = new Map<string, string[]>();
	// Drills seen so far, per sub-level, in list order.
	const taught = new Map<string, Quiz[]>();
	for (const quiz of quizzes) {
		const level = quiz.level ?? '';
		const before = taught.get(level) ?? [];
		const topics = new Set(quiz.covers ?? []);
		const req = before.filter((drill) => (drill.covers ?? []).some((topic) => topics.has(topic)));
		out.set(
			quiz.id,
			req.map((drill) => drill.id)
		);
		if (TEACHING.has(quiz.type) && quiz.status !== 'placeholder') taught.set(level, [...before, quiz]);
	}
	return out;
}

/**
 * What each exercise counts for as a prerequisite, 0–1 (rule 3): finished 1,
 * started STARTED_CREDIT, and everything a finished drill builds on 1.
 */
export function credits(quizzes: Quiz[], facts: Record<string, QuizFacts>): Map<string, number> {
	const req = prerequisites(quizzes);
	const out = new Map<string, number>();
	const known = (id: string) => {
		if (out.get(id) === 1) return;
		out.set(id, 1);
		for (const below of req.get(id) ?? []) known(below);
	};
	for (const quiz of quizzes) {
		const f = facts[quiz.id];
		if (f?.done && TEACHING.has(quiz.type)) known(quiz.id);
		else if (f?.done) out.set(quiz.id, 1);
		else if ((f?.answered ?? 0) > 0 && !out.has(quiz.id)) out.set(quiz.id, STARTED_CREDIT);
	}
	return out;
}

/** 0–1: how much of what an exercise needs the learner has behind them (rule 4). */
export function readiness(
	quiz: Quiz,
	quizzes: Quiz[],
	facts: Record<string, QuizFacts>,
	credit: Map<string, number> = credits(quizzes, facts)
): number {
	const f = facts[quiz.id];
	if (f?.done || (f?.answered ?? 0) > 0) return 1;
	const req = prerequisites(quizzes).get(quiz.id) ?? [];
	if (req.length === 0) return 1;
	return req.reduce((sum, id) => sum + (credit.get(id) ?? 0), 0) / req.length;
}

/**
 * Rule 6: the chance an exercise from above `level` is let in while the
 * learner is centred on it. 0 with no drill finished there, 1 from PEEK_FULL
 * of them.
 */
export function peekChance(quizzes: Quiz[], facts: Record<string, QuizFacts>, level: string | null): number {
	const drills = quizzes.filter(
		(quiz) => quiz.level === level && quiz.type === 'fillBlank' && quiz.status !== 'placeholder'
	);
	if (drills.length === 0) return 1;
	const share = drills.filter((quiz) => facts[quiz.id]?.done).length / drills.length;
	// Squared: next to nothing over the first few drills, then it opens up.
	return Math.min(1, share / PEEK_FULL) ** 2;
}

/** The course's opening line: the first grammar drills of its first sub-level, in order. */
export function starterPath(quizzes: Quiz[], size = STARTER_SIZE): Quiz[] {
	const first = quizzes.find((quiz) => quiz.status !== 'placeholder')?.level;
	return quizzes
		.filter((quiz) => quiz.level === first && quiz.type === 'fillBlank' && quiz.status !== 'placeholder')
		.slice(0, size);
}
