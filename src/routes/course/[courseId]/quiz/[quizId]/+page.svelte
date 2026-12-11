<script lang="ts">
	import { t } from '$lib/i18n/t';
	// The quiz page. Dispatches on `quiz.type` to the right renderer — the
	// Svelte equivalent of the Dart DbQuizLoader's kind switch.
	//
	// The exercise owns the screen: the page is exactly one screen tall and
	// never scrolls. Everything that is not the exercise — the study notes, the
	// way to the neighbouring exercises, the site's links — sits behind the two
	// buttons in the header and opens in a panel in front of the quiz (see
	// Sheet). Quizzes with more than a screen of material run as sections
	// instead of a scroll (see quiz/Steps).
	import HelpMemory, { hasStudyNotes } from '$lib/components/HelpMemory.svelte';
	import Lesson from '$lib/components/Lesson.svelte';
	import { buildLesson, hasLesson } from '$lib/domain/lesson';
	import Seo from '$lib/components/Seo.svelte';
	import {
		breadcrumbLd,
		learningResourceLd,
		quizDescription,
		quizTitle,
		shareImage,
		topicOf,
		type Crumb
	} from '$lib/seo';
	import Sheet from '$lib/components/Sheet.svelte';
	import ExercisePosts from '$lib/components/forum/ExercisePosts.svelte';
	import SideTip from '$lib/components/SideTip.svelte';
	import PinButton from '$lib/components/PinButton.svelte';
	import { dismissTip, noteFinishedRun, sideTip } from '$lib/state/sideTip.svelte';
	import { INSTAGRAM, INSTAGRAM_HANDLE, latestPost, type InstaPost } from '$lib/domain/instagram';
	import { account } from '$lib/state/account.svelte';
	import { openSignIn } from '$lib/state/signin.svelte';
	import { offlineSupported, savedLevels } from '$lib/offline/saveLevel';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import DoneMark from '$lib/components/DoneMark.svelte';
	import DictationQuiz from '$lib/components/quiz/DictationQuiz.svelte';
	import FillBlankQuiz from '$lib/components/quiz/FillBlankQuiz.svelte';
	import InlineClozeQuiz from '$lib/components/quiz/InlineClozeQuiz.svelte';
	import NumberTasks from '$lib/components/quiz/NumberTasks.svelte';
	import PassageQuiz from '$lib/components/quiz/PassageQuiz.svelte';
	import SpeakRepeatQuiz from '$lib/components/quiz/SpeakRepeatQuiz.svelte';
	import SpeakingQuiz from '$lib/components/quiz/SpeakingQuiz.svelte';
	import WritingQuiz from '$lib/components/quiz/WritingQuiz.svelte';
	import SuchbildQuiz from '$lib/components/quiz/SuchbildQuiz.svelte';
	import VocabularyQuiz from '$lib/components/quiz/VocabularyQuiz.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { QUIZ_TYPE_ICONS } from '$lib/icons/paths';
	import { fade, fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { isInlineCloze, type VocabularyQuiz as VocabularyQuizData } from '$lib/content/types';
	import { courseNotes, type ExercisePostKind, type ExerciseVideo, type QuestionRef, type ReportTarget } from '$lib/domain/forum';
	import { countForQuiz } from '$lib/services/forum';
	import VIDEOS from '$content/videos/de_cert_a1.json';
	import { cloudConfigured } from '$lib/services/firebase';
	import { SettingsKeys } from '$lib/domain/keys';
	import { celebrate, celebrateMedal } from '$lib/motion/fx.svelte';
	import { scoreMedal, TIER_LABELS, type RibbonTier } from '$lib/domain/progress';
	import type { ClimbOffer } from '$lib/state/ladderRun.svelte';
	import RibbonBadge from '$lib/components/RibbonBadge.svelte';
	import { learning as taughtLanguage } from '$lib/domain/learning';
	import { markGoodRun } from '$lib/domain/surprise';
	import { playSound } from '$lib/services/sounds';
	import { progress } from '$lib/state/progress.svelte';
	import { storage } from '$lib/services/storage';
	import { clearOpened, clearSpot, markOpened } from '$lib/state/resume';
	import { track, trackOnce } from '$lib/services/analytics';
	import ShareButton from '$lib/components/ShareButton.svelte';
	import { readScore, share, shareLink, type SharedScore } from '$lib/services/share';
	import { announce, modal } from '$lib/a11y.svelte';
	import { onMount, setContext, tick, untrack } from 'svelte';
	import { BOOK_CHIP } from '$lib/components/quiz/BookChip.svelte';
	import type { PageData } from './$types';
	import { inLang, inLangQuiz, localGloss } from '$lib/i18n/content.svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import { BOOK_PARAM, listQuizHref, loadList, placeInList, type QuizList } from '$lib/state/bookOpen';
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { feedback } from '$lib/state/feedback.svelte';

	let { data }: { data: PageData } = $props();
	const { course, next, previous, related, position, levelCount, levelTitle, deck } = $derived(data);
	// In Turkish mode the exercise and its word list come through the level's
	// Turkish overlay (English content stays the source).
	const quiz = $derived(inLangQuiz(data.quiz));
	// The word list comes from the shared noun collection (English meanings):
	// in Turkish each meaning is the Turkish gloss, else the level's overlay.
	const vocab = $derived(
		lang.limited
			? data.vocab?.map((v) => ({ ...v, english: localGloss(v.noun, 'noun') ?? inLang(v.english, data.quiz.level) }))
			: data.vocab
	);

	/**
	 * "?from=<quizId>" opens the deck on one exercise's words. Read after
	 * mount: the page is prerendered, so the query is only known in the browser.
	 */
	let focusWord = $state<string | null>(null);
	onMount(() => {
		focusWord = new URLSearchParams(window.location.search).get('from');
	});
	const deckHref = $derived(
		deck && deck.id !== quiz.id ? `/course/${course.id}/quiz/${deck.id}?from=${quiz.id}` : null
	);

	const path = $derived(`/course/${course.id}/quiz/${quiz.id}`);
	const levelPath = $derived(`/course/${course.id}/level/${quiz.level}`);
	const crumbs: Crumb[] = $derived([
		{ name: 'Home', path: '/' },
		{ name: course.name, path: `/course/${course.id}` },
		...(quiz.level ? [{ name: data.levelCrumb ?? levelTitle ?? quiz.level, path: levelPath }] : []),
		{ name: topicOf(quiz.title), path }
	]);

	// The printed book: the page this exercise belongs to, opened in the book's
	// live preview (the reader), which leads back here. The panels show it as a
	// small chip (FillBlankQuiz, Lesson); the top bar has no room for one more.
	const bookPlace = $derived(data.bookPlace);
	const bookChip = $derived.by(() => {
		if (!bookPlace) return null;
		const part = bookPlace.parts.find((p) => p.here) ?? bookPlace.parts[0];
		return {
			label: t('Book · ch. {n}', { n: bookPlace.chapter.n }),
			title: t('Open this page of the book: {book}, chapter {n}', { book: bookPlace.bookTitle, n: bookPlace.chapter.n }),
			href: `/course/${course.id}/book2/${bookPlace.level}?at=${bookPlace.chapter.id}/${part?.id ?? 'woerter'}${part && part.at >= 0 ? `&n=${part.at}` : ''}&quiz=${quiz.id}`,
			// A plain tap asks where to open the book; a middle click or Ctrl+click
			// already says "new tab" and goes straight through.
			ask: (e: MouseEvent) => {
				if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return bookOpened('tab');
				e.preventDefault();
				bookAsk = true;
			}
		};
	});
	/** The "open the book here, or in a new tab?" panel. */
	let bookAsk = $state(false);
	// Every panel places the chip itself (quiz/BookChip); this is where it reads from.
	setContext(BOOK_CHIP, {
		get chip() {
			return bookChip;
		}
	});
	/** One event per trip to the book, with how it was opened. */
	function bookOpened(how: 'tab' | 'here') {
		bookAsk = false;
		track('quiz_to_book', { course: course.id, quiz: quiz.id, level: quiz.level ?? '', how });
	}

	const hasNotes = $derived(hasStudyNotes(quiz, vocab));
	let notesOpen = $state(false);
	let moreOpen = $state(false);

	// The exercise's posts: questions, tips and problem reports, in a panel
	// (ExercisePosts). The exercise tells the page which question is up, and a
	// post is filed with that already written in. Shown when the build has a
	// Firebase project to post to, in every interface language.
	const canPost = cloudConfigured();
	let postsOpen = $state(false);
	/** What the panel's form opens on: 'report' from "Report a problem", else the list. */
	let postsStart = $state<ExercisePostKind | null>(null);
	let question = $state<QuestionRef | null>(null);
	/** The course's notes on this exercise (its written common mistakes). */
	const notes = $derived(courseNotes(quiz.help));
	/** Approved learner posts here, from one light REST count; null until known. */
	let learnerPosts = $state<number | null>(null);
	/** Explainer videos picked for this exercise (assets/content/videos). */
	const videos = $derived(((VIDEOS as Record<string, unknown>)[quiz.id] as ExerciseVideo[] | undefined) ?? []);
	const postCount = $derived((learnerPosts ?? 0) + notes.length + videos.length);
	/** The last answer was wrong: the chat button offers "Ask" until the next question. */
	let missed = $state(false);
	$effect(() => {
		const id = quiz.id;
		learnerPosts = null;
		if (!canPost || !browser) return;
		void countForQuiz(id).then((n) => {
			if (quiz.id === id) learnerPosts = n;
		});
	});
	function openPosts(start: ExercisePostKind | null = null) {
		postsStart = start;
		postsOpen = true;
	}
	const reportTarget = $derived<ReportTarget>({
		courseId: course.id,
		courseName: course.name,
		quizId: quiz.id,
		quizTitle: topicOf(quiz.title),
		quizType: quiz.type,
		level: quiz.level,
		question
	});

	// A quiz with a lesson (the pilot, see domain/lesson) teaches in two modes
	// that take turns on the stage: Learn, then Practise. The lesson replaces
	// the notes panel for it.
	const lessonSteps = $derived(hasLesson(quiz) ? buildLesson(quiz, vocab) : null);
	let mode = $state<'learn' | 'practise'>('learn');
	const learning = $derived(!!lessonSteps && mode === 'learn');
	/**
	 * The exercise opened on its first question (QuizBase.opensOn) and its
	 * lesson has not been read: a line above the question offers it. Gone
	 * once the lesson is opened, and once the run is finished.
	 */
	let lessonOffer = $state(false);

	// -- how far a visit to this exercise got ------------------------------------
	// One record per exercise opened, kept in memory and reported ONCE: on
	// `quiz_completed` when the run is finished, else as `quiz_left` when the
	// learner goes (another page, another exercise, the tab hidden or closed).
	// It replaces an event per lesson step and per question mark, which made up
	// a quarter of all events for the same answer: where did they stop?
	type Visit = {
		id: string;
		course: string;
		type: string;
		/** Lesson steps there are (0 = the exercise has no lesson). */
		of: number;
		/** The furthest lesson step reached (0 = the opening screen). */
		lesson: number;
		/** How the lesson was left: skip, early, end, switch; '' = still in it, or none. */
		how: string;
		/** Questions answered in this run. */
		answered: number;
		lastQuestion: string;
		/** Finished: `quiz_completed` has said it all, until "Try again". */
		done: boolean;
		/** Time with the page actually on screen. */
		visibleMs: number;
		visibleSince: number;
		/** What the last `quiz_left` reported, so a second leave only counts if it got further. */
		sent: string;
	};
	let visit: Visit | null = null;

	/** The record for the exercise on screen; the one before it is reported first. */
	function visitNow(): Visit {
		if (visit?.id === quiz.id) return visit;
		sendLeft();
		visit = {
			id: quiz.id,
			course: course.id,
			type: quiz.type,
			of: lessonSteps?.length ?? 0,
			lesson: 0,
			how: '',
			answered: 0,
			lastQuestion: '',
			done: false,
			visibleMs: 0,
			visibleSince: browser && document.visibilityState === 'visible' ? Date.now() : 0,
			sent: ''
		};
		return visit;
	}

	/** Seconds on screen so far, capped at an hour (a tab left open is not study time). */
	function visitSeconds(v: Visit): number {
		const ms = v.visibleMs + (v.visibleSince ? Date.now() - v.visibleSince : 0);
		return Math.min(3600, Math.round(ms / 1000));
	}

	/**
	 * Seconds on the opening screen before leaving it counts as a visit: less
	 * is a mis-tap or passing through, and would only add noise.
	 */
	const LEFT_MIN_SECONDS = 5;

	/**
	 * Reports an unfinished visit, if it got further than last reported. A
	 * visit that did nothing is reported too (lesson 0, answered 0) once it
	 * stayed LEFT_MIN_SECONDS: the opening screen is where most leave, and
	 * without it they were invisible.
	 */
	function sendLeft() {
		const v = visit;
		if (!v || v.done) return;
		if (v.lesson === 0 && v.answered === 0 && visitSeconds(v) < LEFT_MIN_SECONDS) return;
		const state = `${v.lesson}|${v.answered}|${v.how}`;
		if (state === v.sent) return;
		v.sent = state;
		track('quiz_left', {
			course: v.course,
			quiz: v.id,
			type: v.type,
			answered: v.answered,
			seconds: visitSeconds(v),
			...(v.of ? { lesson: v.lesson, lesson_of: v.of, lesson_how: v.how || 'open' } : {})
		});
	}

	onMount(() => {
		// A hidden tab is the last moment a phone reliably gives: the page may
		// never run again. So the visit is reported then, and again later only
		// if the learner came back and got further.
		const onVisibility = () => {
			if (!visit) return;
			if (document.visibilityState === 'hidden') {
				if (visit.visibleSince) visit.visibleMs += Date.now() - visit.visibleSince;
				visit.visibleSince = 0;
				sendLeft();
			} else if (!visit.visibleSince) visit.visibleSince = Date.now();
		};
		document.addEventListener('visibilitychange', onVisibility);
		window.addEventListener('pagehide', sendLeft);
		return () => {
			document.removeEventListener('visibilitychange', onVisibility);
			window.removeEventListener('pagehide', sendLeft);
			// Leaving for another page of the site.
			sendLeft();
			visit = null;
		};
	});

	function lessonStep(index: number, _kind: string) {
		const v = visitNow();
		v.lesson = Math.max(v.lesson, index);
	}

	function onQuestion(q: QuestionRef | null) {
		// The exercise calls this from inside its own effect: reading `question`
		// tracked would make that effect depend on what it writes, and loop.
		const before = untrack(() => question);
		if (q?.number !== before?.number || q?.text !== before?.text) missed = false;
		question = q;
		if (!q) return;
		const v = visitNow();
		const key = `${q.number}:${q.text}`;
		if (key === v.lastQuestion) return;
		// A new question on screen means the one before it was answered.
		if (v.lastQuestion) v.answered += 1;
		v.lastQuestion = key;
	}

	async function readSeen(): Promise<string[]> {
		try {
			const raw = await storage.get(SettingsKeys.seenHelpMemory);
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	}

	/** Leaves the lesson for the exercise, and remembers it was taught. */
	async function practise(how: 'skip' | 'early' | 'end' | 'switch' = 'switch') {
		// How the lesson was left goes into the visit's record (see visitNow):
		// with the furthest step reached, this is where a lesson loses its readers.
		if (mode === 'learn' && lessonSteps) visitNow().how = how;
		mode = 'practise';
		const id = quiz.id;
		await tick();
		document.querySelector<HTMLInputElement>('.stage .exercise input:not([disabled])')?.focus();
		const seen = await readSeen();
		if (!seen.includes(id)) await storage.set(SettingsKeys.seenHelpMemory, JSON.stringify([...seen, id]));
	}

	// A first visit to an exercise opens its notes unprompted, so the rule is
	// read before the first question rather than discovered by failing. They
	// sit in front of the quiz, one tap from gone, so this costs nothing to
	// dismiss. Keyed per quiz: the next exercise opens on its own notes.
	// A lesson quiz instead opens on Learn the first time and on Practise
	// after that — unless it is a game, which always opens on the game: the
	// lesson is there under Learn for whoever wants it.
	/** The quiz the notes were last considered for — each gets one look. */
	let notesCheckedFor: string | null = null;
	$effect(() => {
		const id = quiz.id;
		if (id === notesCheckedFor) return;
		notesCheckedFor = id;
		// Paired with quiz_completed: the gap between them is the drop-off.
		// `from: 'book'` when opened from a book page's quiz list (its `?book` flag).
		// Once per exercise per visit: a reload, or coming back to it from the
		// deck, is the same start.
		untrack(() =>
			trackOnce(
				'quiz_started',
				{
					course: course.id,
					quiz: id,
					type: quiz.type,
					...(browser && page.url.searchParams.has(BOOK_PARAM) ? { from: 'book' } : {})
				},
				id
			)
		);
		notesOpen = false;
		moreOpen = false;
		postsOpen = false;
		missed = false;
		question = null;
		lessonOffer = false;
		// Reports the exercise just left, and opens this one's record.
		untrack(visitNow);
		mode = 'learn';
		if (untrack(() => quiz.game)) {
			mode = 'practise';
			return;
		}
		if (untrack(() => lessonSteps)) {
			// From a book page's quiz list: the rule was read on paper, and the
			// reader came to check themselves. The lesson stays under Learn.
			if (browser && page.url.searchParams.has(BOOK_PARAM)) {
				mode = 'practise';
				return;
			}
			// An exercise that opens on its first question (QuizBase.opensOn):
			// the lesson is offered in a line above it until it has been read.
			// With a matching game as its first medal step (QuizBase.warmup), the
			// game opens on "the idea" and links the lesson itself: no offer line.
			if (untrack(() => quiz.opensOn === 'practise' || !!quiz.warmup)) {
				mode = 'practise';
				untrack(visitNow).how = 'offered';
				if (untrack(() => !!quiz.warmup)) return;
				(async () => {
					const seen = await readSeen();
					if (seen.includes(id) || id !== notesCheckedFor) return;
					lessonOffer = true;
				})();
				return;
			}
			(async () => {
				const seen = await readSeen();
				if (seen.includes(id) && id === notesCheckedFor) mode = 'practise';
			})();
			return;
		}
		if (!untrack(() => hasNotes)) return;
		(async () => {
			const seen = await readSeen();
			if (seen.includes(id) || id !== notesCheckedFor) return;
			// Recorded before opening, so nothing racing this can open it twice.
			await storage.set(SettingsKeys.seenHelpMemory, JSON.stringify([...seen, id]));
			if (id === notesCheckedFor) notesOpen = true;
		})();
	});

	let finished = $state(false);
	/** The "finished" bar can be waved away to look back over the answers. */
	let doneDismissed = $state(false);
	/** Bumped by "Try again": the exercise remounts and starts over. */
	let attempt = $state(0);

	/**
	 * Try again, for every kind: the exercise is mounted afresh. A drill gets
	 * a fresh bar and a fresh run of ten (its streak is in the store and
	 * carries on); a passage starts from its first question.
	 */
	function tryAgain() {
		attempt += 1;
		finished = false;
		doneDismissed = false;
		ladderOffer = null;
		myScore = null;
		// A new run: counted and timed from here.
		if (visit?.id === quiz.id) {
			visit.done = false;
			visit.answered = 0;
			visit.lastQuestion = '';
			visit.sent = '';
		}
	}

	// -- sharing ---------------------------------------------------------------
	// The finished bar's Share sends the exercise on with the score in the link
	// ("?score=9-10", services/share); whoever opens that link sees what there
	// is to beat, and after their own run the two scores side by side. No
	// account and no server: the score rides in the address.

	/** This run's score, for the kinds that have one. */
	let myScore = $state<SharedScore | null>(null);
	/** The score in the link this exercise was opened from, if a friend sent it. */
	let friend = $state<SharedScore | null>(null);
	$effect(() => {
		// Client only: a prerendered page has no query string.
		friend = browser ? readScore(page.url.search) : null;
	});

	const shareText = $derived(
		taughtLanguage(course.id).code !== 'de'
			? myScore
				? `I got ${myScore.right} of ${myScore.total} on this ${taughtLanguage(course.id).name} exercise: “${topicOf(quiz.title)}”. Can you beat it?`
				: `A free ${taughtLanguage(course.id).name} exercise: “${topicOf(quiz.title)}”`
			: myScore
			? t('I got {right} of {total} on this German exercise: “{topic}”. Can you beat it?', {
					right: myScore.right,
					total: myScore.total,
					topic: topicOf(quiz.title)
				})
			: t('A free German exercise: “{topic}”', { topic: topicOf(quiz.title) })
	);

	let shareCopied = $state(false);
	/** "Share this exercise" in the More panel. */
	async function shareExercise() {
		const outcome = await share({ where: 'quiz', url: shareLink('quiz'), text: shareText, props: { quiz: quiz.id } });
		if (outcome !== 'copied') return;
		shareCopied = true;
		announce(t('Link copied'));
		setTimeout(() => (shareCopied = false), 2400);
	}

	/** A medal-ladder drill's next medal, reported by the drill once it finishes. */
	let ladderOffer = $state<ClimbOffer | null>(null);

	// A picture hunt can turn into flip cards of its room's words, to learn
	// them before hunting. The cards keep their own runs and medals (their own
	// storage prefix), and finishing a round of them does not finish the hunt.
	let cards = $state(false);
	/** A round of cards is over: the bar offers another, or the way up. */
	let cardsDone = $state(false);
	let cardsOffer = $state<ClimbOffer | null>(null);
	const roomDeck = $derived<VocabularyQuizData | null>(
		quiz.type === 'suchbild'
			? {
					id: `${quiz.id}-cards`,
					type: 'vocabulary',
					title: quiz.title,
					level: quiz.level,
					storageKeyPrefix: `${quiz.storageKeyPrefix}_cards`,
					cards: quiz.spots.map((s) => ({
						kind: 'noun',
						de: s.de,
						article: s.article,
						en: s.en,
						plural: s.plural,
						sourceQuizId: quiz.id
					}))
				}
			: null
	);

	function showCards(on: boolean) {
		cards = on;
		cardsDone = false;
		cardsOffer = null;
		question = null;
	}

	function cardsRoundFinished(passed: boolean) {
		cardsDone = true;
		if (passed) celebrate();
		else playSound('complete');
	}

	/** Another round of cards: the deck remounts, still in cards mode. */
	function cardsAgain() {
		cardsDone = false;
		cardsOffer = null;
		attempt += 1;
	}

	$effect(() => {
		// Remembered so the deck can offer it again if the learner leaves early.
		markOpened(quiz.id);
		finished = false;
		doneDismissed = false;
		ladderOffer = null;
		cards = false;
		cardsDone = false;
		cardsOffer = null;
		myScore = null;
	});

	// The ribbon reads this quiz's stored medals, which load lazily: without
	// them a scored exercise shows the bronze for finishing, whatever it won.
	// Untracked, because loading writes the stats this effect would read.
	$effect(() => {
		const prefix = quiz.storageKeyPrefix;
		untrack(async () => {
			if (!progress.loaded) await progress.load();
			await progress.hydrateStats([prefix]);
		});
	});

	const ribbon = $derived(
		progress.loaded
			? progress.markFor(quiz.type, quiz.id, quiz.storageKeyPrefix)
			: null
	);

	/** Marks the quiz done — the quest set, the finished bar. Idempotent. */
	async function markDone(passed = true) {
		if (finished) return;
		finished = true;
		// The run's own numbers, read before anything awaits: how it went (the
		// score, for the kinds that have one), how long it took on screen, and
		// how much of the lesson was read first.
		const v = visitNow();
		const run = {
			passed,
			seconds: visitSeconds(v),
			// The last question has no successor to count it.
			answered: v.answered + (v.lastQuestion ? 1 : 0),
			...(myScore ? { right: myScore.right, total: myScore.total } : {}),
			...(v.of ? { lesson: v.lesson, lesson_of: v.of, lesson_how: v.how || 'open' } : {})
		};
		v.done = true;
		// The next run (Try again) is timed from here.
		v.visibleMs = 0;
		if (v.visibleSince) v.visibleSince = Date.now();
		await progress.markCompleted(quiz.type, quiz.id);
		await progress.markQuestCompleted(quiz.id);
		await progress.markPlayed(quiz.storageKeyPrefix);
		clearOpened(quiz.id);
		clearSpot(quiz.storageKeyPrefix);
		track('quiz_completed', { course: v.course, quiz: v.id, type: v.type, ...run });
		// After a handful of finished exercises: one mention of the weekly email.
		// It waits past the star card's own delay, and gives way if that card
		// came up.
		// The one-time asks (state/sideTip): sign in from the 2nd finished
		// exercise, save the level offline from the 3rd, the weekly email from
		// the 5th; one per finish.
		const doneId = quiz.id;
		setTimeout(() => {
			if (!finished || quiz.id !== doneId) return;
			const level = offlineLevel;
			void noteFinishedRun(progress.questCount, feedback.card, {
				// Signing in is English-only (AccountCard), like the strip under the deck.
				canSignIn: account.available && !account.signedIn && !lang.limited,
				offlineReady: async () => !!level && offlineSupported() && !(await savedLevels())[level],
				// The post is a bit of German: the German course only.
				instaReady: taughtLanguage(course.id).code === 'de' && !!(instaPost = latestPost())
			});
		}, 3000);
	}

	/** Today's Instagram post, for its one-time tip (picked when the tip may come up). */
	let instaPost = $state<InstaPost | null>(null);

	/** The level a "save offline" tip offers: this exercise's book level. */
	const offlineLevel = $derived(bookPlace?.level ?? quiz.level ?? '');

	/** A play-through kind finished: mark it and celebrate, once per visit. */
	async function complete() {
		if (finished) return;
		await markDone();
		celebrate();
		feedback.moment(quiz.level ?? '');
	}

	/**
	 * A scored attempt earned `medal` ("5 of 6 right"). Kept when it beats the
	 * best so far — and a new best is a medal moment, the stamp in its metal;
	 * anything else gets the ordinary finish.
	 */
	async function award(medal: RibbonTier | null, line: string) {
		const better = medal ? await progress.recordScoreMedal(quiz.storageKeyPrefix, medal) : false;
		if (medal && better) celebrateMedal(medal, 0, null, line);
		else celebrate();
	}

	/** A passage (or a spoken text) passed: mark it, then its medal. */
	async function completeScored(medal: RibbonTier | null, line: string) {
		if (finished) return;
		await markDone();
		await award(medal, line);
		feedback.moment(quiz.level ?? '');
	}

	/**
	 * A passage's questions: two thirds right passes. Every attempt goes into
	 * the answer history, a failed one too, so its misses count as weak spots.
	 */
	function passageFinished(passed: boolean, correct: number, total: number) {
		if (passed) myScore = { right: correct, total };
		void progress.recordPassage(
			quiz.storageKeyPrefix,
			Array.from({ length: total }, (_, i) => ({ correct: i < correct }))
		);
		if (passed) void completeScored(scoreMedal(correct, total, 2 / 3), t('{correct} of {total} right', { correct, total }));
	}

	/**
	 * A drill's run ended. Every finished run marks the exercise, whatever
	 * the score — the mark itself says how it went (done tick, or try again).
	 * A pass gets the fireworks; a weaker run just the chime. The medal, if
	 * the streak earned one, was celebrated on the answer that crossed it.
	 */
	function runFinished(passed: boolean, right?: number, total?: number) {
		myScore = right !== undefined && total ? { right, total } : null;
		void markDone(passed);
		doneDismissed = false;
		if (passed) celebrate();
		else playSound('complete');
		// A good run makes a surprise in the next hand more likely (domain/surprise).
		if (passed) markGoodRun();
		// …and is the moment the feedback card may ask (state/feedback).
		if (passed) feedback.moment(quiz.level ?? '');
	}

	/**
	 * A fix round fixed every mistake of a 6–7 run (domain/fixRound): the
	 * run now counts as passed, so it gets the pass's fireworks. The ribbon
	 * follows on its own (progress.markFor reads the fixed run).
	 */
	function runFixed() {
		celebrate();
		markGoodRun();
		feedback.moment(quiz.level ?? '');
	}

	/** Too many mistakes to fix: back to the lesson, or the notes. */
	function learnAgain() {
		if (lessonSteps) openLesson();
		else notesOpen = true;
	}

	/** To the lesson; whoever opens it needs no further offer of it. */
	function openLesson() {
		mode = 'learn';
		lessonOffer = false;
	}

	/**
	 * A writing attempt ended. It always counts as an attempt, so the way on is
	 * there whatever the score, but the attempt is recorded so a text that came
	 * back under its pass mark is marked for another go rather than given a
	 * bronze for turning up.
	 */
	async function writingFinished(passed: boolean, score: number, medal: RibbonTier | null) {
		await progress.recordRun(quiz.storageKeyPrefix, {
			right: passed ? 10 : 0,
			total: 10,
			// A text is one piece of work, not a streak of answers.
			bestStreak: 0
		});
		void markDone(passed);
		doneDismissed = false;
		if (passed) {
			markGoodRun();
			await award(medal, t('Score {score}', { score }));
		} else playSound('complete');
	}

	// Opened from a book page's quiz list (state/bookOpen): "Next" follows that
	// list, and its end leads back to the list.
	// The page's list is then this quiz's deck: back, previous and next all
	// stay inside it.
	let bookList = $state<QuizList | null>(null);
	$effect(() => {
		// Client only: a prerendered page has no query string.
		bookList = browser && page.url.searchParams.has(BOOK_PARAM) ? loadList() : null;
	});
	const inList = $derived(placeInList(bookList, data.quiz.id));
	const listHref = (id: string) => listQuizHref(course.id, id);
	const nextHref = $derived(
		inList
			? inList.next
				? listHref(inList.next.id)
				: inList.list.href
			: next
				? `/course/${course.id}/quiz/${next.id}`
				: `/course/${course.id}`
	);
	const nextLabel = $derived(inList ? (inList.next ? t('Next on this page') : t('Back to the page')) : t('Next quiz'));
	const nextTitle = $derived(inList?.next ? inList.next.title : next ? topicOf(next.title) : t('Back to your deck'));
	const backHref = $derived(inList ? inList.list.href : `/course/${course.id}`);
	const backLabel = $derived(inList ? t('Back to the page') : t('Back to your deck'));
	/** Back to the swipe deck for the next card. */
	const homeHref = $derived(`/course/${course.id}`);
	/** The kinds whose medal is the attempt's score: the same exercise again is the way up. */
	const SCORED: string[] = ['reading', 'listening', 'dictation', 'speaking', 'writing'];

	/**
	 * What the finish bar offers first. A ladder drill whose step is won goes
	 * for the next medal up, on that medal's step. A scored kind holding
	 * bronze or silver goes for the next medal too. Anything else: Try again.
	 */
	const climbOffer = $derived.by((): ClimbOffer | null => {
		if (ladderOffer) return ladderOffer;
		if (!SCORED.includes(quiz.type) || (quiz.type === 'reading' && isInlineCloze(quiz))) return null;
		if (ribbon === 'bronze') return { tier: 'silver', go: tryAgain };
		if (ribbon === 'silver') return { tier: 'gold', go: tryAgain };
		return null;
	});

	/** What the finish bar says the exercise was marked as. */
	const markedAs = $derived(ribbon === 'retry' ? t('Marked for another go.') : t('Marked complete.'));

	// Finishing never navigates on its own, and Enter is NOT a shortcut out:
	// the quizzes use Enter to skip to the next question, so a learner still
	// in the rhythm of a run would be thrown back to the deck mid-thought.
	// Leaving is always an explicit tap (or Tab + Enter) on the finished bar.
</script>

<Seo
	title={quizTitle(quiz)}
	description={quizDescription(quiz)}
	{path}
	type="article"
	image={quiz.level ? shareImage('level', quiz.level, course.id) : undefined}
	imageAlt={quiz.level ? `${taughtLanguage(course.id).code === 'en' ? 'Inglés' : taughtLanguage(course.id).name} ${quiz.level}: ${topicOf(quiz.title)}` : undefined}
	jsonLd={[learningResourceLd(quiz, path, course.name, `/course/${course.id}`), breadcrumbLd(crumbs)]}
/>

<div class="screen" class:with-done={finished && !doneDismissed}>
	<header class="top">
		<a class="back" href={backHref} aria-label={backLabel} title={backLabel}>
			<Icon name="arrowLeft" size="1.15em" />
		</a>

		<span class="kind" data-kind={quiz.type} aria-hidden="true">
			<Icon name={QUIZ_TYPE_ICONS[quiz.type]} size="1.1em" />
		</span>

		<div class="title">
			<p class="where tnum">
				{#if inList}<bdi>{inList.list.label}</bdi>{' · '}<bdi>{t('{i} of {n}', { i: inList.n, n: inList.list.quizzes.length })}</bdi>
				{:else if quiz.level}<bdi>{quiz.level}</bdi>{#if position}{' · '}<bdi>{t('{i} of {n}', { i: position, n: levelCount })}</bdi>{/if}{:else}{quiz.type}{/if}
			</p>
			<h1 lang={course.learnLocale}>{quiz.title}</h1>
		</div>

		{#if ribbon}
			<span class="ribbon"><DoneMark mark={ribbon} animate={finished} width={16} /></span>
		{/if}

		<div class="tools">
			{#if lessonSteps}
				<!-- One switch between the two modes: it shows where you are, and a
				     tap flips to the other side. The lesson is half the page, not a
				     footnote to it, so the switch sits where the notes button would. -->
				<button
					type="button"
					class="mode-switch"
					role="switch"
					aria-checked={!learning}
					aria-label="Practise mode"
					title={learning ? t('Switch to the exercise') : t('Switch to the lesson')}
					onclick={() => (learning ? practise() : openLesson())}
				>
					<span class="side" class:on={learning}>
						<Icon name="book" size="1em" /><span class="side-label">{t('Learn')}</span>
					</span>
					<span class="knob" aria-hidden="true"></span>
					<span class="side" class:on={!learning}>
						<Icon name="pen" size="1em" /><span class="side-label">{t('Practise')}</span>
					</span>
				</button>
			{:else if hasNotes}
				<button
					type="button"
					class="tool notes"
					aria-haspopup="dialog"
					aria-expanded={notesOpen}
					aria-controls="notes-{quiz.id}"
					title={t('Notes')}
					onclick={() => (notesOpen = true)}
				>
					<Icon name="book" size="1.1em" />
					<span class="tool-label">{t('Notes')}</span>
				</button>
			{/if}
			<PinButton
				source={{
					courseId: course.id,
					quizId: quiz.id,
					quizTitle: topicOf(quiz.title),
					quizType: quiz.type,
					level: quiz.level
				}}
				question={question?.text ?? null}
			/>
			{#if canPost}
				<!-- Questions, tips and problems about this exercise. The count is
				     there only when there is something to read; after a wrong
				     answer the button says "Ask" until the next question. -->
				<button
					type="button"
					class="tool posts-tool"
					class:asking={missed}
					aria-haspopup="dialog"
					aria-expanded={postsOpen}
					aria-controls="posts-{quiz.id}"
					aria-label={missed
						? `${t('Ask')}: ${t('Questions and tips about this exercise')}`
						: postCount
							? `${t('Questions and tips about this exercise')}: ${postCount}`
							: t('Questions and tips about this exercise')}
					title={t('Questions and tips about this exercise')}
					onclick={() => openPosts()}
				>
					<Icon name="chat" size="1.1em" />
					{#if missed}<span class="ask" aria-hidden="true">{t('Ask')}</span>
					{:else if postCount}<span class="count tnum" aria-hidden="true">{postCount}</span>{/if}
				</button>
			{/if}
			<!-- On a phone the header is full: sharing is in the More panel there. -->
			<span class="share-tool">
				<ShareButton where="quiz" tone="accent" label={t('Share')} text={shareText} props={{ quiz: quiz.id }} />
			</span>
			<button
				type="button"
				class="tool"
				aria-haspopup="dialog"
				aria-expanded={moreOpen}
				aria-controls="more-{quiz.id}"
				aria-label={t('More')}
				title={t('More')}
				onclick={() => (moreOpen = true)}
			>
				<Icon name="menu" size="1.1em" />
				<span class="tool-label">{t('More')}</span>
			</button>
		</div>
	</header>

	{#if quiz.status === 'placeholder'}
		<!-- The content is real and complete; the drill behind it is the
		     minimum. Said plainly so nobody mistakes thin for finished. -->
		<p class="preview">{t('Preview — the explanation is complete, the exercise is still being expanded.')}</p>
	{/if}

	{#if friend && !finished}
		<!-- Opened from a friend's shared result: what there is to beat. -->
		<p class="challenge">
			<Icon name="trophy" size="1em" />
			<span>{t('A friend got {right} of {total} here. Your turn.', { right: friend.right, total: friend.total })}</span>
		</p>
	{/if}

	{#if lessonOffer && lessonSteps && !learning && !finished}
		<p class="challenge lesson-offer">
			<Icon name="book" size="1em" />
			<span>{t('New to this? The short lesson explains it first.')}</span>
			<button type="button" class="offer-go" onclick={openLesson}>{t('Open the lesson')}</button>
		</p>
	{/if}

	<main class="stage">
		{#if lessonSteps}
			<div class="pane" class:parked={!learning} inert={!learning}>
				<Lesson steps={lessonSteps} locale={course.learnLocale} level={quiz.level} germanNotes={quiz.help?.german} {deckHref} onPractise={practise} onStep={lessonStep} />
			</div>
		{/if}
		<div class="pane exercise" class:parked={learning} inert={learning}>
		{#key attempt}
		{#if quiz.game === 'numberTasks' && quiz.type === 'fillBlank'}
			<NumberTasks {quiz} locale={course.learnLocale} onFinish={complete} />
		{:else if quiz.type === 'fillBlank'}
			<FillBlankQuiz
				{quiz}
				locale={course.learnLocale}
				onAnswer={(correct) => (missed = !correct)}
				onRunFinished={runFinished}
				onTryAgain={tryAgain}
				onClimbOffer={(o) => (ladderOffer = o)}
				onFixed={runFixed}
				onLearn={lessonSteps || hasNotes ? learnAgain : undefined}
				onFixing={(on) => (doneDismissed = on)}
				{onQuestion}
			/>
		{:else if quiz.type === 'reading'}
			<!-- Two shapes share this type: a passage with questions, and the "big
			     text" cloze with inline blanks. The presence of inlineBlanks tells
			     them apart. -->
			{#if isInlineCloze(quiz)}
				<InlineClozeQuiz
					{quiz}
					locale={course.learnLocale}
					onFinish={(passed) => passed && complete()}
					onTryAgain={tryAgain}
					onClimbOffer={(o) => (ladderOffer = o)}
					{onQuestion}
				/>
			{:else}
				<PassageQuiz
					{quiz}
					locale={course.learnLocale}
					mode="read"
					onFinish={passageFinished}
					{onQuestion}
				/>
			{/if}
		{:else if quiz.type === 'listening'}
			<PassageQuiz
				{quiz}
				locale={course.learnLocale}
				mode="listen"
				onFinish={passageFinished}
				{onQuestion}
			/>
		{:else if quiz.type === 'dictation'}
			<DictationQuiz
				{quiz}
				locale={course.learnLocale}
				onRunFinished={runFinished}
				onFixed={runFixed}
				onLearn={lessonSteps || hasNotes ? learnAgain : undefined}
				onFixing={(on) => (doneDismissed = on)}
				{onQuestion}
			/>
		{:else if quiz.type === 'speakRepeat'}
			<SpeakRepeatQuiz {quiz} locale={course.learnLocale} onFinish={complete} {onQuestion} />
		{:else if quiz.type === 'speaking'}
			<SpeakingQuiz
				{quiz}
				courseId={course.id}
				learnLocale={course.learnLocale}
				uiLang={lang.local ?? course.uiLang}
				onFinish={(passed, score, medal) => passed && completeScored(medal, t('Score {score}', { score }))}
			/>
		{:else if quiz.type === 'writing'}
			<!-- A saved correction ends the attempt whatever the score: the learner
			     wrote a whole text, so the way on (try again, next, the deck) has
			     to be there even when it came back under the pass mark. -->
			<WritingQuiz
				{quiz}
				courseId={course.id}
				learnLocale={course.learnLocale}
				uiLang={lang.local ?? course.uiLang}
				onFinish={writingFinished}
			/>
		{:else if quiz.type === 'vocabulary'}
			<VocabularyQuiz
				{quiz}
				courseId={course.id}
				locale={course.learnLocale}
				onRunFinished={runFinished}
				onTryAgain={tryAgain}
				onClimbOffer={(o) => (ladderOffer = o)}
				{focusWord}
				onFixed={runFixed}
				onLearn={lessonSteps || hasNotes ? learnAgain : undefined}
				onFixing={(on) => (doneDismissed = on)}
				{onQuestion}
			/>
		{:else if quiz.type === 'suchbild' && cards && roomDeck}
			<div class="cards-bar">
				<button type="button" class="btn btn-ghost" onclick={() => showCards(false)}>
					<Icon name="arrowLeft" size="1em" /> {t('Back to the picture')}
				</button>
				{#if cardsDone}
					{#if cardsOffer}
						<button type="button" class="btn" onclick={cardsOffer.go}>
							<RibbonBadge tier={cardsOffer.tier} width={11} /> {t('Try for {medal}', { medal: t(TIER_LABELS[cardsOffer.tier]).toLocaleLowerCase(lang.current) })}
						</button>
					{:else}
						<button type="button" class="btn" onclick={cardsAgain}>
							<Icon name="repeat" size="1em" /> {t('Another round')}
						</button>
					{/if}
				{/if}
			</div>
			<VocabularyQuiz
				quiz={roomDeck}
				courseId={course.id}
				locale={course.learnLocale}
				onRunFinished={cardsRoundFinished}
				onTryAgain={cardsAgain}
				onClimbOffer={(o) => (cardsOffer = o)}
				{onQuestion}
			/>
		{:else if quiz.type === 'suchbild'}
			<SuchbildQuiz
				{quiz}
				locale={course.learnLocale}
				onRunFinished={runFinished}
				onTryAgain={tryAgain}
				onClimbOffer={(o) => (ladderOffer = o)}
				{onQuestion}
				onCards={() => showCards(true)}
				onFixed={runFixed}
				onLearn={lessonSteps || hasNotes ? learnAgain : undefined}
				onFixing={(on) => (doneDismissed = on)}
				active={!learning}
			/>
		{/if}
		{/key}
		</div>
	</main>
</div>

<!-- Once, on the first miss that waits for Next: that can be changed. -->
<SideTip
	open={sideTip.id === 'wait-after-miss'}
	title={t('Take your time with mistakes')}
	text={t('After a wrong answer, the exercise now waits so you can read why. Prefer to keep going? You can change this in Settings.')}
	actionLabel={t('Open Settings')}
	actionHref="/settings#after-miss"
	ondismiss={(acted) => dismissTip(acted)}
/>

<!-- Once, after the fifth finished exercise: there is a weekly email. -->
<SideTip
	open={sideTip.id === 'newsletter'}
	title={t("What's new, once a week")}
	text={t('New lessons, new texts and new book editions in one short email a week. Free, and one click to stop.') + (lang.limited ? ' ' + t('The newsletter is always in English.') : '')}
	actionLabel={t('Get the email')}
	actionHref="/newsletter?from=results"
	dismissLabel={t('Not now')}
	ondismiss={(acted) => dismissTip(acted)}
/>

<!-- Once, from the 2nd finished exercise: keep the progress safe.
     English only, like the sign-in form it opens. -->
<SideTip
	open={sideTip.id === 'save-place'}
	title="Save your place"
	text="Your progress is kept in this browser only. Sign in with your email to keep it safe and carry on from your phone too."
	actionLabel="Sign in"
	onaction={() => openSignIn('tip')}
	dismissLabel={t('Not now')}
	ondismiss={(acted) => dismissTip(acted)}
/>

<!-- Once, from the 3rd finished exercise: the level works offline, a
     reason to open the app on the way. -->
<SideTip
	open={sideTip.id === 'save-offline'}
	title={t('Take {level} with you', { level: offlineLevel })}
	text={t('Save every exercise, book chapter and recording of {level} on this device. It then works on the U-Bahn or a flight, without a connection.', { level: offlineLevel })}
	actionLabel={t('Save offline')}
	actionHref={`/course/${course.id}/level/${offlineLevel}#offline`}
	dismissLabel={t('Not now')}
	ondismiss={(acted) => dismissTip(acted)}
/>

<!-- Once, from the 4th finished exercise: today's Instagram post, a reason
     to come back tomorrow. -->
<SideTip
	open={sideTip.id === 'instagram' && !!instaPost}
	title={t('Learn something fun every day')}
	text={(instaPost?.word ? `${instaPost.word}: ${instaPost.text} ` : '') + t('One funny bit of German a day, and the news when something new lands here.')}
	image={instaPost?.image}
	actionLabel={t('Follow {handle}', { handle: INSTAGRAM_HANDLE })}
	actionHref={INSTAGRAM}
	external
	dismissLabel={t('Not now')}
	ondismiss={(acted) => {
		if (acted) track('instagram_open', { where: 'tip', slug: instaPost?.slug ?? '' });
		void dismissTip(acted);
	}}
/>

{#if finished && !doneDismissed}
	<!-- Floats over the foot of the exercise rather than pushing it: the page
	     stays one screen. Dismissable, to look back over the answers — it
	     folds to a pill rather than vanishing, so the way on is never lost. -->
	<aside class="done" transition:fly={{ y: 40, duration: 320, easing: cubicOut }}>
		<p class="done-line">
			<Icon name="check" size="1.15em" />
			<span>
				<strong>{t('Finished.')}</strong> {markedAs}
				{#if friend && myScore}
					<span class="versus">{t('You: {a} of {b}. Your friend: {c} of {d}.', { a: myScore.right, b: myScore.total, c: friend.right, d: friend.total })}</span>
				{/if}
			</span>
			<button type="button" class="done-close" aria-label={t('Hide')} onclick={() => (doneDismissed = true)}>
				<Icon name="close" size="1em" />
			</button>
		</p>
		<!-- The same three ways on for every kind of exercise. -->
		<div class="done-actions">
			{#if climbOffer}
				<!-- A medal won: the first way on is the next one up, not the same again. -->
				<button type="button" class="btn" onclick={climbOffer.go}>
					<RibbonBadge tier={climbOffer.tier} width={11} /> {t('Try for {medal}', { medal: t(TIER_LABELS[climbOffer.tier]).toLocaleLowerCase(lang.current) })}
				</button>
			{:else}
				<button type="button" class="btn" class:btn-ghost={ribbon !== 'retry'} onclick={tryAgain}>
					<Icon name="repeat" size="1em" /> {t('Try again')}
				</button>
			{/if}
			<a class="btn" class:btn-ghost={ribbon === 'retry' || !!climbOffer} href={nextHref} title={nextTitle}>
				{nextLabel} <Icon name="arrowRight" size="1em" />
			</a>
			{#if inList}
				<a class="btn btn-ghost" href={inList.list.href}>
					<Icon name="book" size="1em" /> {inList.list.label}
				</a>
			{:else}
				<a class="btn btn-ghost" href={homeHref}>
					<Icon name="cards" size="1em" /> {t('Deal me another card')}
				</a>
			{/if}
			<!-- The one moment a learner has something to send: the run just done. -->
			<ShareButton
				where="quiz_done"
				look="ghost"
				label={myScore ? t('Share my score') : t('Share')}
				text={shareText}
				score={myScore}
				props={{ quiz: quiz.id }}
			/>
		</div>
	</aside>
{:else if finished}
	<button
		type="button"
		class="done-pill"
		transition:fly={{ y: 20, duration: 240, easing: cubicOut }}
		aria-label={t('Show the finished bar: try again, next quiz or your deck')}
		onclick={() => (doneDismissed = false)}
	>
		<Icon name="check" size="1em" />
		<span>{t('Finished')}</span>
		<Icon name="chevronDown" size="0.9em" />
	</button>
{/if}

{#if hasNotes && !lessonSteps}
	<Sheet bind:open={notesOpen} title={t('Study notes')} id="notes-{quiz.id}">
		<HelpMemory {quiz} locale={course.learnLocale} {vocab} {deckHref} />
		{#snippet footer()}
			<button type="button" class="btn to-exercise" onclick={() => (notesOpen = false)}>
				{t('Start the exercise')} <Icon name="arrowRight" size="1em" />
			</button>
		{/snippet}
	</Sheet>
{/if}

{#if bookPlace && bookChip && bookAsk}
	<!-- A small dialog in the middle of the screen, close to the chip that was
	     tapped: one question, two answers. -->
	<div class="ask-layer">
		<button type="button" class="ask-scrim" tabindex="-1" aria-label={t('Close')} onclick={() => (bookAsk = false)} transition:fade={{ duration: 140 }}></button>
		<div
			class="ask"
			role="dialog"
			aria-modal="true"
			aria-labelledby="book-ask-title"
			tabindex="-1"
			use:modal={() => (bookAsk = false)}
			transition:fly={{ y: 12, duration: 200, easing: cubicOut }}
		>
			<button type="button" class="ask-x" aria-label={t('Close')} onclick={() => (bookAsk = false)}><Icon name="close" size="1em" /></button>
			<div class="ask-head">
				<img src="/img/book-{bookPlace.level.toLowerCase().replace('.', '-')}-front.webp" alt="" />
				<div>
					<p class="book-eyebrow"><bdi lang={course.learnLocale}>{bookPlace.bookTitle}</bdi> · {t('Chapter {n}', { n: bookPlace.chapter.n })}</p>
					<h2 id="book-ask-title">{t('Open the book')}</h2>
					<p class="ask-chapter" lang={course.learnLocale}>{bookPlace.chapter.title}</p>
				</div>
			</div>
			<div class="ask-actions">
				<a class="btn" href={bookChip.href} target="_blank" rel="noopener" onclick={() => bookOpened('tab')}>
					<Icon name="external" size="1em" /> {t('In a new tab')}
				</a>
				<a class="btn btn-ghost" href={bookChip.href} onclick={() => bookOpened('here')}>
					<Icon name="bookClosed" size="1em" /> {t('Here')}
				</a>
			</div>
		</div>
	</div>
{/if}

<Sheet bind:open={moreOpen} title={t('More')} id="more-{quiz.id}">
	<!-- Plain links to the neighbours, always in the page: they are how a
	     reader (and a crawler) moves through the course without the course
	     page. -->
	<nav class="pager" aria-label={t('More exercises')}>
		{#if inList}
			{#if inList.prev}
				<a href={listHref(inList.prev.id)} rel="prev">
					<small>{t('Previous on this page')}</small>
					<span><Icon name="arrowLeft" size="1em" /> <span lang={course.learnLocale}>{inList.prev.title}</span></span>
				</a>
			{:else}
				<a href={inList.list.href}>
					<small>{t('Back to the page')}</small>
					<span><Icon name="arrowLeft" size="1em" /> {inList.list.label}</span>
				</a>
			{/if}
			{#if inList.next}
				<a class="to-next" href={listHref(inList.next.id)} rel="next">
					<small>{t('Next on this page')}</small>
					<span><span lang={course.learnLocale}>{inList.next.title}</span> <Icon name="arrowRight" size="1em" /></span>
				</a>
			{/if}
		{:else if previous}
			<a href="/course/{course.id}/quiz/{previous.id}" rel="prev">
				<small>{t('Previous')}</small>
				<span><Icon name="arrowLeft" size="1em" /> <span lang={course.learnLocale}>{topicOf(previous.title)}</span></span>
			</a>
		{/if}
		{#if next && !inList}
			<a class="to-next" href="/course/{course.id}/quiz/{next.id}" rel="next">
				<small>{t('Next')}</small>
				<span><span lang={course.learnLocale}>{topicOf(next.title)}</span> <Icon name="arrowRight" size="1em" /></span>
			</a>
		{/if}
	</nav>

	<!-- Restart sits with the shortcuts: a run going badly can be started over
	     without finishing it, and the folded finished bar never strands the
	     learner. Next and the deck are already the cards above and "Your deck". -->
	<div class="shortcuts">
		<button type="button" onclick={() => { moreOpen = false; tryAgain(); }}>
			<Icon name="repeat" size="1.05em" /> {finished ? t('Try again') : t('Start over')}
		</button>
		<button type="button" onclick={shareExercise}>
			<Icon name={shareCopied ? 'check' : 'share'} size="1.05em" /> {shareCopied ? t('Link copied') : t('Share this exercise')}
		</button>
		<a href="/course/{course.id}"><Icon name="cards" size="1.05em" /> {t('Your deck')}</a>
		{#if quiz.level}
			<a href={levelPath}><Icon name="book" size="1.05em" /> {levelTitle ?? quiz.level}</a>
		{/if}
		<a href="/settings" rel="nofollow"><Icon name="settings" size="1.05em" /> {t('Settings')}</a>
		{#if canPost}
			<button type="button" onclick={() => { moreOpen = false; openPosts('report'); }}>
				<Icon name="flag" size="1.05em" /> {t('Report a problem')}
			</button>
		{/if}
		<a href="/forum"><Icon name="forum" size="1.05em" /> Forum</a>
	</div>

	{#if related.length}
		<!-- The nearest exercises in the same level: a reader who came in from
		     a search has somewhere to go besides forward and back. -->
		<section class="related" aria-labelledby="related-heading">
			<h2 id="related-heading">{t('More at {level}', { level: levelTitle ?? quiz.level ?? '' })}</h2>
			<ul>
				{#each related as r (r.id)}
					<li>
						<a href="/course/{course.id}/quiz/{r.id}">
							<span class="kind" data-kind={r.type}><Icon name={QUIZ_TYPE_ICONS[r.type]} size="1em" /></span>
							<span lang={course.learnLocale}>{topicOf(r.title)}</span>
						</a>
					</li>
				{/each}
			</ul>
			{#if quiz.level}<p><a href={levelPath}>{t('Every {level} exercise', { level: quiz.level })} <Icon name="arrowRight" size="1em" /></a></p>{/if}
		</section>
	{/if}

	{#if data.photoCredit}
		<!-- The exercise's photo, as its licence asks (Wikimedia Commons). -->
		<p class="photo-credit">{t('Photo: {credit}, Wikimedia Commons', { credit: data.photoCredit })}</p>
	{/if}

	<SiteFooter share={false} />
</Sheet>

{#if canPost}
	<!-- Posted from here rather than on the forum page, so the exercise and the
	     question on screen are already written in. -->
	<Sheet bind:open={postsOpen} title={t('About this exercise')} id="posts-{quiz.id}">
		<ExercisePosts
			target={reportTarget}
			open={postsOpen}
			{notes}
			{videos}
			startWith={postsStart}
			onCount={(n) => (learnerPosts = Math.max(0, n - notes.length - videos.length))}
		/>
	</Sheet>
{/if}

<style>
	/* Exactly one screen: the header, then the exercise taking the rest. */
	.screen {
		display: flex;
		flex-direction: column;
		height: 100dvh;
		max-width: 46rem;
		margin: 0 auto;
		padding: 0.6rem 1.25rem calc(0.75rem + env(safe-area-inset-bottom));
	}

	.top {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		flex: none;
		padding-bottom: 0.6rem;
		margin-bottom: 0.75rem;
		border-bottom: 1px solid var(--line);
	}

	.back {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.4rem;
		height: 2.4rem;
		flex: none;
		margin-inline-start: -0.4rem;
		border-radius: 50%;
		color: var(--ink-muted);
		transition:
			background var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out);
	}

	.back:hover {
		background: var(--surface-alt);
		color: var(--accent-ink);
	}

	.title {
		flex: 1;
		min-width: 0;
	}

	.where {
		margin: 0;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	h1 {
		margin: 0.05rem 0 0;
		font-size: var(--step-1);
		line-height: 1.2;
		overflow: hidden;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	.ribbon {
		display: inline-flex;
		flex: none;
	}

	.tools {
		display: flex;
		gap: 0.4rem;
		flex: none;
	}

	.tool {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		height: 2.5rem;
		padding: 0 0.9rem;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface);
		color: var(--heading);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	.tool:hover {
		transform: translateY(-1px);
		border-color: var(--accent);
		color: var(--accent-ink);
	}

	/* The notes are the one thing worth reaching for mid-exercise: filled, so
	   they are found without being looked for. */
	.tool.notes {
		border-color: var(--accent);
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.ask-layer {
		position: fixed;
		inset: 0;
		z-index: 60;
		display: grid;
		place-items: center;
		padding: 1rem;
	}

	.ask-scrim {
		position: absolute;
		inset: 0;
		border: 0;
		background: rgb(31 58 95 / 0.32);
		cursor: default;
	}

	.ask {
		position: relative;
		width: min(24rem, 100%);
		padding: 1.1rem 1.1rem 1rem;
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 16px;
		box-shadow: 0 18px 50px rgb(0 0 0 / 0.22);
	}

	.ask:focus {
		outline: none;
	}

	.ask-x {
		position: absolute;
		inset-block-start: 0.5rem;
		inset-inline-end: 0.5rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.25rem;
		height: 2.25rem;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--ink-muted);
		cursor: pointer;
	}

	.ask-head {
		display: grid;
		grid-template-columns: 3.4rem 1fr;
		gap: 0.85rem;
		align-items: center;
		margin-bottom: 1rem;
		padding-inline-end: 1.75rem;
	}

	.ask-head img {
		width: 100%;
		border-radius: 3px;
		box-shadow: 0 2px 8px rgb(0 0 0 / 0.18);
	}

	.book-eyebrow {
		margin: 0;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.ask h2 {
		margin: 0.1rem 0 0.1rem;
		font-size: var(--step-1);
	}

	.ask-chapter {
		margin: 0;
		color: var(--ink-muted);
	}

	.ask-actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem;
	}

	.ask-actions .btn {
		justify-content: center;
		padding-inline: 0.6rem;
		white-space: nowrap;
	}

	.tool.notes:hover {
		background: var(--accent-ink);
		color: #fff;
	}

	/* Icons only, at every width: the words beside them crowded the title
	   into a sliver. Each button keeps its name for a screen reader (aria-label)
	   and as a tooltip (title). */
	.tool {
		position: relative;
		justify-content: center;
		width: 2.5rem;
		padding: 0;
	}

	/* The Learn ⇄ Practise switch keeps its words (it is the page's main
	   choice); only on a phone does it drop to its two icons, below. */
	/* The chat button: an icon with a count, or "Ask" after a miss. */
	.tool.posts-tool {
		width: auto;
		min-width: 2.5rem;
		gap: 0.25rem;
		padding: 0 0.55rem;
	}

	.posts-tool .count {
		font-size: 0.8rem;
		font-weight: 800;
	}

	.posts-tool.asking {
		border-color: var(--accent);
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.posts-tool .ask {
		font-size: 0.8rem;
		font-weight: 800;
	}

	@media (prefers-reduced-motion: no-preference) {
		.posts-tool.asking {
			animation: ask-in var(--medium) var(--ease-spring);
		}
	}

	@keyframes ask-in {
		from {
			transform: scale(0.85);
		}
	}

	.tool-label {
		/* Not display:none — the words stay for a screen reader. */
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	/* Learn ⇄ Practise: one switch. The two labels sit either side of a knob
	   that slides to the live one; the whole thing is a single button, so a
	   tap anywhere flips it. */
	.mode-switch {
		position: relative;
		display: inline-grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		height: 2.5rem;
		padding: 0.2rem;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface);
		font: inherit;
		cursor: pointer;
		transition: border-color var(--fast) var(--ease-out);
	}

	.mode-switch:hover {
		border-color: var(--accent);
	}

	.mode-switch .side {
		position: relative;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		height: 2.1rem;
		padding: 0 0.85rem;
		border-radius: 4px;
		color: var(--ink-muted);
		font-size: var(--step--1);
		font-weight: 700;
		transition: color var(--medium) var(--ease-out);
	}

	.mode-switch .side.on {
		color: var(--paper);
	}

	/* The knob: the filled half, sliding under whichever side is live. */
	.mode-switch .knob {
		position: absolute;
		top: 0.2rem;
		bottom: 0.2rem;
		inset-inline-start: 0.2rem;
		width: calc(50% - 0.2rem);
		border-radius: 4px;
		background: var(--navy);
		transition: transform var(--medium) var(--ease-spring);
	}

	.mode-switch[aria-checked='true'] .knob {
		transform: translateX(calc(100% * var(--flip)));
	}

	@media (prefers-reduced-motion: reduce) {
		.mode-switch .knob {
			transition: none;
		}
	}

	/* The lesson and the exercise take turns on the stage; the one waiting is
	   hidden (and inert), still in the page for readers who never run JS. */
	.pane {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
	}

	.pane.parked {
		display: none;
	}

	/* A friend's score to beat, from a shared link: one quiet line. */
	.challenge {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		flex: none;
		max-width: none;
		margin: -0.25rem 0 0.6rem;
		padding: 0.4rem 0.7rem;
		border-radius: var(--radius-sm);
		background: var(--accent-soft);
		color: var(--accent-ink);
		font-size: var(--step--1);
		font-weight: 700;
	}

	/* The lesson, offered above an exercise that opened on its first question. */
	.lesson-offer {
		flex-wrap: wrap;
		font-weight: 600;
	}
	.lesson-offer .offer-go {
		margin-inline-start: auto;
		padding: 0.25rem 0.7rem;
		border: 1px solid currentColor;
		border-radius: var(--radius-sm);
		background: var(--paper);
		color: inherit;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}
	.lesson-offer .offer-go:hover {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--paper);
	}

	.share-tool {
		display: inline-flex;
		align-items: center;
	}

	.preview {
		flex: none;
		margin: -0.25rem 0 0.6rem;
		font-size: var(--step--1);
		color: var(--ochre, #8a6d1f);
		font-weight: 600;
	}

	/* The exercise gets the rest of the screen. A short one sits near the top
	   — centred, it floated in the middle of a tall window with a gulf of
	   empty page above it — and a sectioned one (Steps) fills it. Scrolling
	   here is only a safety net for a very small screen. */
	.stage {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		padding-top: 0.25rem;
		overflow-y: auto;
	}

	/* The same tinted disc the course-home list uses, so a quiz keeps its
	   identity between the two views. */
	.kind {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.2rem;
		height: 2.2rem;
		flex: none;
		border-radius: 50%;
		background: var(--surface-alt);
		color: var(--ink-muted);
	}

	.kind[data-kind='reading'] {
		background: #e6ecf3;
		color: var(--navy);
	}
	.kind[data-kind='fillBlank'] {
		background: #ebe7f4;
		color: #55478a;
	}
	.kind[data-kind='vocabulary'],
	.kind[data-kind='suchbild'] {
		background: #f9e7ee;
		color: #a33a63;
	}
	.kind[data-kind='speakRepeat'] {
		background: #fbe9e2;
		color: #b5522a;
	}
	.kind[data-kind='speaking'] {
		background: var(--accent-soft);
		color: var(--accent-ink);
	}
	.kind[data-kind='listening'] {
		background: #e8efe9;
		color: var(--forest);
	}
	.kind[data-kind='dictation'] {
		background: #f4eddc;
		color: var(--ochre-ink);
	}

	/* A picture hunt's flip cards: the way back to the room above the deck. */
	.cards-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin-bottom: 0.6rem;
	}

	/* -- finished bar -------------------------------------------------------- */

	/* Room under the exercise while the bar is up, so it covers nothing. */
	.with-done .stage {
		padding-bottom: 8.5rem;
	}

	.done {
		position: fixed;
		left: 50%;
		bottom: calc(1rem + env(safe-area-inset-bottom));
		z-index: 60;
		width: min(44rem, calc(100% - 1.5rem));
		transform: translateX(-50%);
		padding: 0.9rem 1.1rem 1rem;
		border: 1px solid var(--right);
		border-radius: var(--radius);
		background: var(--right-bg);
		box-shadow: 0 18px 40px -18px rgb(20 32 52 / 0.45);
	}

	.done-line {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0 0 0.75rem;
		max-width: none;
		color: var(--right);
	}

	.versus {
		display: block;
		font-size: var(--step--1);
		font-weight: 700;
	}

	.done-close {
		display: inline-flex;
		flex: none;
		margin-inline-start: auto;
		padding: 0.3rem;
		border: 0;
		border-radius: 50%;
		background: none;
		color: var(--ink-muted);
		cursor: pointer;
	}

	.done-actions {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	/* The folded bar: one pill in the corner, out of the answers' way. */
	.done-pill {
		position: fixed;
		inset-inline-end: calc(0.9rem + env(safe-area-inset-right));
		bottom: calc(0.9rem + env(safe-area-inset-bottom));
		z-index: 60;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.45rem 0.85rem;
		border: 1px solid var(--right);
		border-radius: 6px;
		background: var(--right-bg);
		color: var(--right);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		box-shadow: 0 12px 28px -14px rgb(20 32 52 / 0.45);
		cursor: pointer;
	}

	.done-pill:hover {
		border-color: var(--accent);
	}


	/* -- panels -------------------------------------------------------------- */

	.to-exercise {
		width: 100%;
		justify-content: center;
	}

	.pager {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
	}

	.pager a {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		color: var(--heading);
		font-weight: 600;
		font-size: var(--step--1);
		text-decoration: none;
		transition: border-color var(--fast) var(--ease-out);
	}

	.pager a:hover {
		border-color: var(--accent);
	}

	.pager a span {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
	}

	.pager small {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.pager .to-next {
		grid-column: 2;
		text-align: end;
		align-items: flex-end;
	}

	.shortcuts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1rem;
	}

	.shortcuts a,
	.shortcuts button {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.45rem 0.85rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		color: var(--ink);
		font-size: var(--step--1);
		font-weight: 600;
		text-decoration: none;
		background: none;
		font-family: inherit;
		cursor: pointer;
	}

	.shortcuts a:hover,
	.shortcuts button:hover {
		border-color: var(--accent);
		color: var(--accent-ink);
	}

	.photo-credit { margin: 1rem 0 0; font-size: 0.75rem; color: var(--ink-muted); }
	.related { margin-top: 1.5rem; padding-top: 1.1rem; border-top: 1px solid var(--line); }
	.related h2 { margin: 0 0 0.5rem; font-size: var(--step-0); }
	.related ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 0.2rem; }
	.related li a { display: flex; align-items: center; gap: 0.6rem; padding: 0.45rem 0.6rem; border-radius: var(--radius-sm); color: inherit; text-decoration: none; font-size: var(--step--1); }
	.related li a:hover { background: var(--surface-alt); }
	.related li .kind { width: 1.7rem; height: 1.7rem; }
	.related p { margin: 0.6rem 0 0; font-size: var(--step--1); }
	.related p a { display: inline-flex; align-items: center; gap: 0.3rem; font-weight: 700; text-decoration: none; }

	/* A phone: the header shrinks to one line so the exercise keeps the screen. */
	@media (max-width: 36rem) {
		.screen {
			padding: 0.4rem 0.85rem calc(0.6rem + env(safe-area-inset-bottom));
		}
		.top {
			gap: 0.45rem;
			padding-bottom: 0.45rem;
			margin-bottom: 0.55rem;
		}
		.top > .kind {
			display: none;
		}
		/* The title has a row of its own under the buttons: beside them it had
		   ninety pixels and read "Personalp…", "Lesen:…", "Hören:…". One line,
		   with where-you-are in front of it. */
		.top {
			flex-wrap: wrap;
			row-gap: 0.3rem;
		}
		.top > .back {
			margin-inline-end: auto;
		}
		.title {
			order: 5;
			flex: 1 1 100%;
			display: flex;
			align-items: baseline;
			gap: 0.5rem;
		}
		.where {
			flex: none;
		}
		h1 {
			display: block;
			min-width: 0;
			font-size: var(--step-0);
			white-space: nowrap;
			text-overflow: ellipsis;
		}
		.tool {
			width: 2.35rem;
			height: 2.35rem;
		}
		.share-tool {
			display: none;
		}
		.mode-switch {
			height: 2.35rem;
		}
		.mode-switch .side {
			height: 1.95rem;
			padding: 0 0.75rem;
			font-size: var(--step-0);
		}
		/* The book and the pen carry the meaning; the words stay for a
		   screen reader that reads the switch's two halves. */
		.mode-switch .side-label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}

		/* Tight to the header: the on-screen keyboard rises over the lower
		   half, and the answer field must stay above it. */
		/* Four ways on, two by two. */
		.done-actions :global(.btn) {
			flex: 1 1 calc(50% - 0.3rem);
			padding-inline: 0.6rem;
		}
		.with-done .stage {
			padding-bottom: 11rem;
		}
	}
</style>
