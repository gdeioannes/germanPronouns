// Leaving an exercise half-way should cost nothing. Two records make that so:
//
//   last opened — the exercise the learner was last in. The swipe deck puts it
//                 back on top, as a "Continue" card, until it is finished.
//   spot        — where inside a question-by-question exercise they stopped
//                 (the line, the answers so far), so opening it again carries
//                 on rather than starting over. Streak quizzes (grammar drills,
//                 flashcards) need none: their streak is already saved.
//
// Both keys contain "quiz_", so "start over" wipes them with the rest.
// Each course has its own "last opened": an exercise opened in one course
// never takes the Continue card away from the other.
import { storage } from '$lib/services/storage';
import { courseKey, progressCourse } from '$lib/domain/learning';
import { DEFAULT_COURSE } from '$lib/i18n/paths';

const lastOpenedKey = (courseId: string) => courseKey('quiz_last_opened', courseId);
/** A spot older than this is stale: the learner has moved on. */
const SPOT_MAX_AGE = 14 * 24 * 60 * 60 * 1000;

const spotKey = (prefix: string) => `${prefix}quiz_resume_spot`;

async function readJson(key: string): Promise<unknown> {
	try {
		const raw = await storage.get(key);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}

/** Notes the exercise the learner just opened. */
export function markOpened(quizId: string): void {
	void storage.set(lastOpenedKey(progressCourse(quizId)), JSON.stringify({ id: quizId, at: Date.now() }));
}

/** The exercise the learner was last in, in one course, within the last two weeks, or null. */
export async function lastOpened(courseId: string = DEFAULT_COURSE): Promise<string | null> {
	const value = (await readJson(lastOpenedKey(courseId))) as { id?: unknown; at?: unknown } | null;
	if (!value || typeof value.id !== 'string') return null;
	// Left weeks ago: not half-way any more. The same life as the saved spot,
	// which is gone by then too. (A record from before the timestamp stays.)
	if (typeof value.at === 'number' && Date.now() - value.at > SPOT_MAX_AGE) return null;
	return value.id;
}

/** Forgets the last-opened exercise (finished, or swiped away), if it is this one. */
export function clearOpened(quizId: string): void {
	void (async () => {
		const courseId = progressCourse(quizId);
		if ((await lastOpened(courseId)) !== quizId) return;
		await storage.remove(lastOpenedKey(courseId));
	})();
}

/** Saves where in an exercise the learner is. `T` is the quiz's own shape. */
export function saveSpot<T extends object>(prefix: string, spot: T): void {
	void storage.set(spotKey(prefix), JSON.stringify({ ...spot, at: Date.now() }));
}

/** The saved spot, or null when there is none or it has gone stale. */
export async function loadSpot<T extends object>(prefix: string): Promise<T | null> {
	const value = (await readJson(spotKey(prefix))) as (T & { at?: number }) | null;
	if (!value || typeof value !== 'object') return null;
	if (!value.at || Date.now() - value.at > SPOT_MAX_AGE) return null;
	return value;
}

export function clearSpot(prefix: string): void {
	void storage.remove(spotKey(prefix));
}

/**
 * The exercises started but not finished: a saved spot, an answer given, or
 * the one last opened — and not completed. Progress must be loaded (and the
 * streak quizzes' stats hydrated) so completion reads true.
 */
export async function inProgressIds(
	quizzes: { id: string; storageKeyPrefix: string }[],
	isDone: (quizId: string) => boolean
): Promise<Set<string>> {
	const keys = new Set(await storage.keys());
	const opened = quizzes.length ? await lastOpened(progressCourse(quizzes[0].id)) : null;
	const out = new Set<string>();
	for (const quiz of quizzes) {
		if (isDone(quiz.id)) continue;
		const prefix = quiz.storageKeyPrefix;
		if (quiz.id === opened || keys.has(spotKey(prefix)) || keys.has(`${prefix}quiz_answer_history`)) {
			out.add(quiz.id);
		}
	}
	return out;
}
