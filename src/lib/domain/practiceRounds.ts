// "Practice made for you": short rounds built from the learner's own answers.
// Five of them, each shown only when there is something real to put in it:
//
//   mistakes — fill-in sentences whose last answer was wrong, newest first;
//   words    — words missed in the flashcards, topped up with words from
//              finished exercises that were never checked;
//   point    — the one exercise missed most: other sentences on that point
//              (its own mistakes are in the first round already);
//   articles — nouns met so far, the article missing (German only);
//   mixed    — two sentences from each of three finished exercises.
//
// Pure: everything comes in as data, and the same data on the same day gives
// the same rounds, so the number on the board is the number on the page.

import type { FillBlankQuiz, QuizSentence, VocabCard, VocabularyQuiz } from '$lib/content/types';
import { EMPTY_WORD, isWeak, wordKey, type WordRecord } from './flashcards';
import { seededShuffle } from './lesson';
import { questionKey, type QuestionHistory, type Verdict } from './questionHistory';
import { fillBlankPool } from './spoken';

export const ROUND_IDS = ['mistakes', 'words', 'point', 'articles', 'mixed'] as const;
export type RoundId = (typeof ROUND_IDS)[number];

/** The longest a round gets. */
export const ROUND_MAX = 10;
/** From this many on, the mistakes are what to do first. */
const MISTAKES_FIRST = 3;
const WORDS_MIN = 4;
const ARTICLES_MIN = 5;
const POINT_MISSES = 2;
const POINT_SIZE = 8;
const POINT_MIN = 4;
const MIXED_QUIZZES = 3;
const MIXED_EACH = 2;
const DAY = 24 * 60 * 60 * 1000;

/** The part of a fill-in a round needs; the content file carries nothing else. */
export type PracticeFill = Pick<
	FillBlankQuiz,
	'id' | 'type' | 'title' | 'storageKeyPrefix' | 'level' | 'subjects' | 'categories' | 'sentences' | 'sentenceTemplates' | 'englishTemplates' | 'strictDiacritics' | 'help'
>;
export type PracticeDeck = Pick<VocabularyQuiz, 'id' | 'type' | 'title' | 'storageKeyPrefix' | 'level' | 'cards'>;

/** /learner/practice.<course>.<level>.json */
export interface PracticeContent {
	level: string;
	fills: PracticeFill[];
	deck: PracticeDeck | null;
}

export interface SentenceItem {
	kind: 'sentence';
	/** questionKey of the sentence: where its verdicts are filed. */
	key: string;
	quiz: PracticeFill;
	sentence: QuizSentence;
}
export interface WordItem {
	kind: 'word';
	key: string;
	card: VocabCard;
	deck: PracticeDeck;
}
export interface ArticleItem {
	kind: 'article';
	key: string;
	card: VocabCard;
	deck: PracticeDeck;
}
export type PracticeItem = SentenceItem | WordItem | ArticleItem;

export interface PracticeRound {
	id: RoundId;
	items: PracticeItem[];
	minutes: number;
	/** The exercise the "point" round is about. */
	about?: PracticeFill;
	/** How many of the items are there because they were missed (not as filling). */
	missed: number;
}

export interface PracticeSource {
	content: PracticeContent[];
	/** Question history per exercise id. */
	histories: Record<string, QuestionHistory>;
	done: ReadonlySet<string>;
	/** Last time each exercise was played, for the mixed round (longest ago first). */
	playedAt?: Record<string, number | null | undefined>;
	words: Record<string, WordRecord>;
	/** How the articles round has gone, per noun; kept apart from the words. */
	articles: Record<string, WordRecord>;
	/** The course teaches der, die, das. */
	hasArticles: boolean;
	now?: number;
}

const last = (verdicts: readonly Verdict[] | undefined) => verdicts?.[verdicts.length - 1];

/** Seconds per item: a sentence takes a read, an article a glance. */
const SECONDS: Record<PracticeItem['kind'], number> = { sentence: 18, word: 12, article: 7 };
const minutesOf = (items: readonly PracticeItem[]) =>
	Math.max(1, Math.round(items.reduce((s, i) => s + SECONDS[i.kind], 0) / 60));

function round(id: RoundId, items: PracticeItem[], missed: number, about?: PracticeFill): PracticeRound {
	return { id, items, minutes: minutesOf(items), missed, ...(about ? { about } : {}) };
}

/** Every word card the learner has met: from an exercise they finished, or answered in a deck. */
export function metCards(source: Pick<PracticeSource, 'content' | 'done' | 'words'>): { card: VocabCard; deck: PracticeDeck }[] {
	const out: { card: VocabCard; deck: PracticeDeck }[] = [];
	const seen = new Set<string>();
	for (const { deck } of source.content) {
		for (const card of deck?.cards ?? []) {
			const key = wordKey(card);
			if (seen.has(key) || !(source.done.has(card.sourceQuizId) || source.words[key])) continue;
			seen.add(key);
			out.push({ card, deck: deck! });
		}
	}
	return out;
}

/** The "Your words" bar: every word met, in three strengths. */
export function wordStrengths(source: Pick<PracticeSource, 'content' | 'done' | 'words'>): { weak: number; unchecked: number; known: number; total: number } {
	const out = { weak: 0, unchecked: 0, known: 0, total: 0 };
	for (const { card } of metCards(source)) {
		const record = source.words[wordKey(card)];
		out.total += 1;
		if (!record?.seen) out.unchecked += 1;
		else if (isWeak(record)) out.weak += 1;
		else out.known += 1;
	}
	return out;
}

/**
 * Four words met that have a drawing, to look at beside the "Your words" bar:
 * the weak ones first, then others by the day; short words only, as each has
 * a quarter of a phone's width. Fewer than four: none, as a
 * half-empty row looks broken.
 */
export function wordPictures(source: Pick<PracticeSource, 'content' | 'done' | 'words' | 'now'>, count = 4): VocabCard[] {
	const seed = String(Math.floor((source.now ?? Date.now()) / DAY));
	const drawn = seededShuffle(
		metCards(source).flatMap(({ card }) => (card.image && card.de.length <= 10 ? [card] : [])),
		`pictures|${seed}`
	);
	const weak = (card: VocabCard) => {
		const record = source.words[wordKey(card)];
		return !!record?.seen && isWeak(record);
	};
	const out = [...drawn.filter(weak), ...drawn.filter((card) => !weak(card))];
	return out.length < count ? [] : out.slice(0, count);
}

export function buildRounds(source: PracticeSource): PracticeRound[] {
	const now = source.now ?? Date.now();
	// The day, so a round changes tomorrow but not between the board and its page.
	const seed = String(Math.floor(now / DAY));
	const fills = source.content.flatMap((c) => c.fills);
	const sentencesOf = new Map<string, SentenceItem[]>();
	for (const quiz of fills) {
		const seen = new Set<string>();
		const items: SentenceItem[] = [];
		for (const sentence of fillBlankPool(quiz as FillBlankQuiz)) {
			const key = questionKey(sentence.sentence);
			if (seen.has(key) || !sentence.acceptedAnswers.length) continue;
			seen.add(key);
			items.push({ kind: 'sentence', key, quiz, sentence });
		}
		sentencesOf.set(quiz.id, items);
	}
	const verdicts = (item: SentenceItem) => source.histories[item.quiz.id]?.[item.key];
	const rounds: PracticeRound[] = [];

	// -- your mistakes
	const wrong = [...sentencesOf.values()]
		.flat()
		.filter((item) => last(verdicts(item))?.c === false)
		.sort((a, b) => last(verdicts(b))!.at - last(verdicts(a))!.at);
	const mistakes = wrong.slice(0, ROUND_MAX);
	// One or two are no round to begin with: they wait behind the others.
	if (mistakes.length >= MISTAKES_FIRST) rounds.push(round('mistakes', mistakes, mistakes.length));

	// -- words
	const met = metCards(source);
	const record = (card: VocabCard) => source.words[wordKey(card)] ?? EMPTY_WORD;
	const weak = met
		.filter(({ card }) => isWeak(record(card)))
		.sort((a, b) => (record(b.card).lastWrong ?? '').localeCompare(record(a.card).lastWrong ?? ''));
	const unchecked = seededShuffle(
		met.filter(({ card }) => !record(card).seen),
		`words|${seed}`
	);
	const words = [...weak, ...unchecked]
		.slice(0, ROUND_MAX)
		.map(({ card, deck }): WordItem => ({ kind: 'word', key: wordKey(card), card, deck }));
	if (words.length >= WORDS_MIN) rounds.push(round('words', words, Math.min(weak.length, ROUND_MAX)));

	// -- one point: the exercise with the most misses, other sentences of it
	const inMistakes = new Set(mistakes.map((i) => `${i.quiz.id}|${i.key}`));
	const points = fills
		.map((quiz) => {
			const items = sentencesOf.get(quiz.id)!;
			const misses = new Map<string, number>();
			let total = 0;
			let at = 0;
			for (const item of items) {
				for (const v of verdicts(item) ?? []) {
					if (v.c) continue;
					total += 1;
					at = Math.max(at, v.at);
					misses.set(item.sentence.categoryLabel, (misses.get(item.sentence.categoryLabel) ?? 0) + 1);
				}
			}
			return { quiz, items, misses, total, at };
		})
		.filter((p) => p.total >= POINT_MISSES)
		.sort((a, b) => b.total - a.total || b.at - a.at);
	for (const p of points) {
		// The category missed most first; inside it, what was never answered, then what was answered longest ago.
		const fresh = seededShuffle(
			p.items.filter((i) => !inMistakes.has(`${i.quiz.id}|${i.key}`)),
			`point|${seed}`
		).sort(
			(a, b) =>
				(p.misses.get(b.sentence.categoryLabel) ?? 0) - (p.misses.get(a.sentence.categoryLabel) ?? 0) ||
				(last(verdicts(a))?.at ?? 0) - (last(verdicts(b))?.at ?? 0)
		);
		if (fresh.length < POINT_MIN) continue;
		rounds.push(round('point', fresh.slice(0, POINT_SIZE), p.total, p.quiz));
		break;
	}

	// -- articles
	if (source.hasArticles) {
		const nouns = seededShuffle(
			met.filter(({ card }) => card.kind === 'noun' && /^(der|die|das)$/.test(card.article ?? '') && card.plural !== '(Pl.)' && !/plural/i.test(card.en)),
			`articles|${seed}`
		);
		const of = (card: VocabCard) => source.articles[wordKey(card)] ?? EMPTY_WORD;
		// Missed here, then missed in the cards, then never asked, then the ones asked least.
		const rank = (card: VocabCard) => (isWeak(of(card)) ? 0 : isWeak(record(card)) ? 1 : !of(card).seen ? 2 : 2 + of(card).streak);
		const articles = [...nouns]
			.sort((a, b) => rank(a.card) - rank(b.card))
			.slice(0, ROUND_MAX)
			.map(({ card, deck }): ArticleItem => ({ kind: 'article', key: wordKey(card), card, deck }));
		if (articles.length >= ARTICLES_MIN) {
			rounds.push(round('articles', articles, articles.filter((i) => isWeak(of(i.card))).length));
		}
	}

	// -- mixed check
	const finished = fills
		.filter((q) => source.done.has(q.id))
		.sort((a, b) => (source.playedAt?.[a.id] ?? 0) - (source.playedAt?.[b.id] ?? 0));
	if (finished.length >= MIXED_QUIZZES) {
		const picks = finished.slice(0, MIXED_QUIZZES).map((quiz) =>
			seededShuffle(
				sentencesOf.get(quiz.id)!.filter((i) => !inMistakes.has(`${i.quiz.id}|${i.key}`)),
				`mixed|${seed}`
			).slice(0, MIXED_EACH)
		);
		// Turn and turn about, so two questions on one point never follow each other.
		const items = Array.from({ length: MIXED_EACH }, (_, i) => picks.flatMap((p) => p.slice(i, i + 1))).flat();
		if (items.length >= MIXED_QUIZZES) rounds.push(round('mixed', items, 0));
	}

	if (mistakes.length && mistakes.length < MISTAKES_FIRST) rounds.push(round('mistakes', mistakes, mistakes.length));
	return rounds;
}

/** When each round was last finished, by id. */
export type RoundLog = Partial<Record<RoundId, number>>;

export function parseRoundLog(raw: string | null): RoundLog {
	try {
		const value = JSON.parse(raw ?? 'null') as Record<string, unknown> | null;
		if (!value || typeof value !== 'object') return {};
		return Object.fromEntries(ROUND_IDS.flatMap((id) => (typeof value[id] === 'number' ? [[id, value[id]]] : [])));
	} catch {
		return {};
	}
}

export const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();

/** The rounds as the board lists them: what is still to do today first, what was done today last. */
export function orderRounds(rounds: readonly PracticeRound[], log: RoundLog, now = Date.now()): (PracticeRound & { doneToday: boolean })[] {
	const marked = rounds.map((r) => ({ ...r, doneToday: sameDay(log[r.id] ?? 0, now) }));
	return [...marked.filter((r) => !r.doneToday), ...marked.filter((r) => r.doneToday)];
}
