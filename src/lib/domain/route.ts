// "Your route": a level as a walk of short parts, for the board a returning
// learner sees on the home page (components/board/LearnerBoard.svelte).
//
// A level is 30 to 50 exercises, too long to look at as one list, so it is
// cut into parts named after the chapters of the level's printed book. The
// book prints an exercise in several chapters (it repeats them as practice);
// here each has exactly one place.
//
// The route is a suggested order and nothing more: every stop is always open.

import type { QuizSummary, QuizType } from '$lib/content/types';

export type RouteQuiz = Pick<QuizSummary, 'id' | 'type' | 'title' | 'storageKeyPrefix' | 'level' | 'covers'> & {
	/** Roughly how long it takes, from its content (server/learnerRoute). */
	minutes: number;
};

export interface RoutePart {
	/** The book chapter's id. */
	id: string;
	n: number;
	title: string;
	/** The book page with this part's rules; null when the chapter prints none. */
	rules: string | null;
	/** The chapter's opening photo, warm-graded (/img/deck/<id>.webp), with the credit its licence asks for. */
	photo: { id: string; credit: string } | null;
	/** Exercise ids, in the order to do them. */
	stops: string[];
}

export interface RouteLevel {
	level: string;
	parts: RoutePart[];
}

/** /learner/route.<course>.json: all the board needs to draw the route. */
export interface CourseRoute {
	courseId: string;
	learnLocale: string;
	quizzes: RouteQuiz[];
	levels: RouteLevel[];
}

/** A book chapter, as much as spreading needs: which exercises its pages list. */
export interface ChapterLists {
	id: string;
	n: number;
	appQuizzes?: Record<string, { quiz: string }[] | undefined>;
}

/**
 * Gives every exercise of a level its one chapter, going through them in
 * course order. An exercise never comes before one it builds on; among the
 * chapters that list it, one that teaches it wins over one that repeats it,
 * then the emptier one, so the parts stay short. One no chapter lists follows
 * the exercise before it.
 */
export function spreadOverChapters(
	quizIds: readonly string[],
	chapters: readonly ChapterLists[],
	prerequisites: (id: string) => readonly string[]
): Map<string, number> {
	const out = new Map<string, number>();
	if (!chapters.length) return out;
	const first = Math.min(...chapters.map((c) => c.n));
	// Exercise → chapter → whether a teaching page lists it (rather than a practice page).
	const listed = new Map<string, Map<number, boolean>>();
	for (const c of chapters) {
		for (const [page, entries] of Object.entries(c.appQuizzes ?? {})) {
			for (const { quiz } of entries ?? []) {
				const places = listed.get(quiz) ?? new Map<number, boolean>();
				places.set(c.n, places.get(c.n) || !page.startsWith('uebungen'));
				listed.set(quiz, places);
			}
		}
	}
	const load = new Map<number, number>();
	let previous = first;
	for (const id of quizIds) {
		const floor = Math.max(first, ...prerequisites(id).map((p) => out.get(p) ?? first));
		const open = [...(listed.get(id) ?? [])].filter(([n]) => n >= floor);
		const teaching = open.filter(([, teaches]) => teaches);
		const candidates = (teaching.length ? teaching : open).map(([n]) => n);
		const n = candidates.length
			? candidates.sort((a, b) => (load.get(a) ?? 0) - (load.get(b) ?? 0) || a - b)[0]
			: Math.max(floor, previous);
		out.set(id, n);
		load.set(n, (load.get(n) ?? 0) + 1);
		previous = n;
	}
	return out;
}

export interface HereOptions {
	isDone: (id: string) => boolean;
	/** The exercise the learner was last in (state/resume). */
	lastOpened?: string | null;
}

/** Where the learner is on a level: the exercise they left half-way, else the first one not done. */
export function hereOn(level: RouteLevel, { isDone, lastOpened = null }: HereOptions): { id: string; resumed: boolean } | null {
	const stops = level.parts.flatMap((p) => p.stops);
	if (lastOpened && stops.includes(lastOpened) && !isDone(lastOpened)) return { id: lastOpened, resumed: true };
	const next = stops.find((id) => !isDone(id));
	return next ? { id: next, resumed: false } : null;
}

/**
 * The level the board opens on: the one picked; else the level of the
 * exercise left half-way (that is where the learner really is); else the one
 * their progress points to.
 */
export function boardLevel(
	route: Pick<CourseRoute, 'levels' | 'quizzes'>,
	{ picked, lastOpened, isDone, estimate }: { picked: string | null; lastOpened: string | null; isDone: (id: string) => boolean; estimate: string | null }
): string {
	const known = (level: string | null | undefined): level is string => !!level && route.levels.some((l) => l.level === level);
	if (known(picked)) return picked;
	const left = lastOpened && !isDone(lastOpened) ? route.quizzes.find((q) => q.id === lastOpened)?.level : null;
	if (known(left)) return left;
	return known(estimate) ? estimate : route.levels[0].level;
}

/**
 * The parts on show before "Show the whole route": the learner's, the one
 * after, and before it the last one they did something in (exercises are often
 * done out of order), or simply the one before.
 */
export function nearbyParts(parts: readonly RoutePart[], here: string | null, isDone: (id: string) => boolean = () => false): RoutePart[] {
	const at = here ? parts.findIndex((p) => p.stops.includes(here)) : parts.length - 1;
	if (at <= 0) return parts.slice(0, 3);
	const worked = parts.slice(0, at).findLast((p) => p.stops.some(isDone));
	return [worked ?? parts[at - 1], ...parts.slice(at, at + 2)];
}

/** A text is never promised as nothing, nor as a quarter of an hour or more. */
const within = (minutes: number) => Math.min(15, Math.max(2, Math.round(minutes)));

/** Minutes an exercise takes: a run of ten answers, or the text read (and heard) plus its questions. */
export function minutesFor(type: QuizType, words = 0, questions = 0): number {
	switch (type) {
		case 'reading':
			return within(words / 80 + questions * 0.4);
		case 'listening':
			return within((words / 130) * 2 + questions * 0.4);
		case 'writing':
			return 10;
		case 'speaking':
		case 'dictation':
			return 5;
		case 'speakRepeat':
		case 'suchbild':
			return 3;
		default:
			return 4;
	}
}
