// What a returning learner's board and practice page are drawn from: the
// course's route and the rounds built from their answers. Both data files are
// prerendered (server/learnerRoute) and fetched only here, so a newcomer's
// home page never loads them.
import { learning, courseKey } from '$lib/domain/learning';
import { inLangQuiz, loadOverlay } from '$lib/i18n/content.svelte';
import type { QuestionHistory } from '$lib/domain/questionHistory';
import type { QuizFacts } from '$lib/domain/recommend';
import type { CourseRoute } from '$lib/domain/route';
import { parseRoundLog, type PracticeContent, type PracticeSource, type RoundId, type RoundLog } from '$lib/domain/practiceRounds';
import { storage } from '$lib/services/storage';
import { loadQuizFacts } from './facts';
import { progress } from './progress.svelte';
import { vocab } from './vocab.svelte';

/** Rounds are built from this many levels at most, the ones played last: each is a file to fetch. */
const PRACTICE_LEVELS = 3;

const files = new Map<string, Promise<unknown>>();

function fetchJson<T>(file: string): Promise<T> {
	let pending = files.get(file);
	if (!pending) {
		pending = fetch(`/learner/${file}`).then((r) => {
			if (!r.ok) throw new Error(`${file}: ${r.status}`);
			return r.json();
		});
		files.set(file, pending);
		// A failed load is tried again next time, not remembered.
		pending.catch(() => files.delete(file));
	}
	return pending as Promise<T>;
}

export interface LearnerRoute {
	route: CourseRoute;
	facts: Record<string, QuizFacts>;
}

export async function loadLearnerRoute(courseId: string): Promise<LearnerRoute> {
	const [route] = await Promise.all([fetchJson<CourseRoute>(`route.${courseId}.json`), progress.ensureLoaded()]);
	await progress.hydrateStats(route.quizzes.map((q) => q.storageKeyPrefix));
	return { route, facts: await loadQuizFacts(route.quizzes) };
}

/** Where the articles round keeps each noun's record: apart from the words, since knowing "die" is not knowing the word. */
export const articleBook = (courseId: string) => `articles_${courseId}`;

/** Everything practiceRounds.buildRounds needs, for the levels the learner has played. */
export async function loadPractice(courseId: string, { route, facts }: LearnerRoute): Promise<PracticeSource> {
	const played = new Map<string, number>();
	for (const q of route.quizzes) {
		const f = facts[q.id];
		if (!q.level || !(f?.done || f?.answered)) continue;
		played.set(q.level, Math.max(played.get(q.level) ?? 0, f.lastPlayedAt ?? 0));
	}
	const levels = [...played].sort((a, b) => b[1] - a[1]).slice(0, PRACTICE_LEVELS).map(([level]) => level);
	const [raw] = await Promise.all([
		Promise.all(levels.map((l) => fetchJson<PracticeContent>(`practice.${courseId}.${l.toLowerCase().replace('.', '_')}.json`))),
		vocab.load(courseId),
		vocab.load(articleBook(courseId)),
		...levels.map((l) => loadOverlay(l, courseId))
	]);
	// In the learner's language, as on the exercise itself.
	const content = raw.map((c): PracticeContent => ({ ...c, fills: c.fills.map((q) => inLangQuiz(q)), deck: c.deck ? inLangQuiz(c.deck) : null }));
	const histories: Record<string, QuestionHistory> = {};
	for (const c of content) for (const q of c.fills) histories[q.id] = await progress.historyOf(q.storageKeyPrefix);
	return {
		content,
		histories,
		done: new Set(Object.keys(facts).filter((id) => facts[id].done)),
		playedAt: Object.fromEntries(Object.entries(facts).map(([id, f]) => [id, f.lastPlayedAt])),
		words: vocab.all(courseId),
		articles: vocab.all(articleBook(courseId)),
		hasArticles: learning(courseId).code === 'de'
	};
}

// "quiz_" in the key: "start over" clears it with the rest of the course's progress.
const logKey = (courseId: string) => courseKey('practice_quiz_rounds', courseId);

export async function roundLog(courseId: string): Promise<RoundLog> {
	return parseRoundLog(await storage.get(logKey(courseId)));
}

export async function markRound(courseId: string, id: RoundId): Promise<void> {
	const log = await roundLog(courseId);
	await storage.set(logKey(courseId), JSON.stringify({ ...log, [id]: Date.now() }));
}
