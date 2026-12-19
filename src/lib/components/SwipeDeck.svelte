<script lang="ts" module>
	/** True until the first deck of this page load has mounted; that one came in the prerendered page. */
	const pageLoad = { firstDeck: true };
</script>

<script lang="ts">
	// The swipe deck — the course home's main event. A stack of exercise cards
	// dealt from what the learner has done, the pace they want and the level
	// they say they are at: drag (or arrow) right to open the exercise, left to
	// drop it. Drops persist, so a card swiped away stays away on the next
	// visit until the whole deck has been turned down, when the memory is wiped
	// and it starts again.
	//
	// Gestures are plain Pointer Events. The card follows the finger with a
	// little rotation; past the threshold — or on a quick flick — a stamp
	// ("Skip" / "Let's go") turns solid and letting go flings the card off.
	// Under it the card springs back, and a plain tap opens the exercise. The
	// card claims every touch (touch-action: none) so the browser never steals
	// a slightly diagonal swipe as a scroll. Everything the gesture does is
	// also on two buttons and the arrow keys.
	//
	// The chip above the stack opens the deck chooser: how to learn (the pace)
	// and where the learner is (the level). Both redeal the stack at once.
	import Icon from '$lib/icons/Icon.svelte';
	import { ENGLISH_TIPS, LOADING_TIPS, tipHtml } from '$lib/content/loadingTips';
	import { browser } from '$app/environment';
	import { QUIZ_TYPE_ICONS, type IconName } from '$lib/icons/paths';
	import DoneMark from '$lib/components/DoneMark.svelte';
	import InProgressBadge from '$lib/components/InProgressBadge.svelte';
	import Sheet from '$lib/components/Sheet.svelte';
	import { announce, radioKeys } from '$lib/a11y.svelte';
	import { tick } from 'svelte';
	import { DURATION, prefersReducedMotion } from '$lib/motion';
	import { storage } from '$lib/services/storage';
	import { courseKey, deckLevelKey, learning } from '$lib/domain/learning';
	import { track } from '$lib/services/analytics';
	import { clearOpened, lastOpened } from '$lib/state/resume';
	import { goto } from '$app/navigation';
	import {
		DECK_KIND_LABELS,
		DECK_PACES,
		DECK_PACE_ORDER,
		DEFAULT_SIZE,
		buildDeck,
		continueCard,
		courseLevels,
		deckLevel,
		isDeckPace,
		typeLabel,
		type DeckCard,
		type DeckPace
	} from '$lib/domain/deck';
	import { isStoryCard, storyCardHref } from '$lib/domain/stories';
	import { JA_NEIN_CARD_ID, JA_NEIN_PATH } from '$lib/domain/janein';
	import { WORT_CARD_ID, WORT_PATH } from '$lib/domain/wortbloecke';
	import { nextRound } from '$lib/domain/janeinRounds';
	import { pickSurprise, takeSurpriseChance, type SurpriseCandidate } from '$lib/domain/surprise';
	import { checkDue, parseLog, WORD_CHECK_LOG, type CheckLogEntry } from '$lib/domain/wordCheck';
	import { t } from '$lib/i18n/t';
	import { lang } from '$lib/i18n/lang.svelte';
	import { pathLang, withLang } from '$lib/i18n/paths';
	import { page } from '$app/state';
	import { progress } from '$lib/state/progress.svelte';
	import type { QuizFacts } from '$lib/domain/recommend';
	import type { CourseSummary } from '$lib/content/types';
	import { untrack, type Snippet } from 'svelte';

	let {
		course,
		facts,
		level = $bindable(null),
		title,
		aside,
		onbrowse,
		inProgress = new Set(),
		photos = {},
		bookOf = {}
	}: {
		course: CourseSummary;
		/** Every quiz's facts, or null while the page is still loading them. */
		facts: Record<string, QuizFacts> | null;
		/** The sub-level the learner picked (null = auto); the page reads it for the ring. */
		level?: string | null;
		/** The page's heading, set above the deck chip. */
		title?: Snippet;
		/** Drawn at the right of the header row (the progress ring). */
		aside?: Snippet;
		/** Opens the full exercise list; shown between the two buttons. */
		onbrowse?: () => void;
		/** Exercises started but not finished — their cards wear the marker. */
		inProgress?: Set<string>;
		/** Each exercise's card photo (lib/server/deckPhotos): warm-graded, credited. */
		photos?: Record<string, { photo: string; credit: string }>;
		/** Each exercise's chapter in the printed book (lib/server/bookPlace), for the card's book line. */
		bookOf?: Record<string, { n: number; title: string; bookTitle: string; href: string }>;
	} = $props();

	// What a photo card says on its label: what you will do, in one word,
	// and the colour that goes with it (listening blue, speaking green…).
	// `t` is a local here (the quiz type), so the translator goes by another name.
	const tr = t;
	type Look = { key: 'learn' | 'listen' | 'speak' | 'review' | 'read' | 'write'; label: string; icon: 'headphones' | 'mic' | 'pen' | 'book' | 'repeat' };
	function look(card: DeckCard): Look {
		const t = card.quiz.type;
		if (t === 'listening' || t === 'dictation') return { key: 'listen', label: tr(t === 'dictation' ? 'Dictation' : 'Listening'), icon: 'headphones' };
		if (t === 'speakRepeat' || t === 'speaking') return { key: 'speak', label: tr('Speaking'), icon: 'mic' };
		if (t === 'writing') return { key: 'write', label: tr('Writing'), icon: 'pen' };
		if (t === 'reading') return { key: 'read', label: tr('Reading'), icon: 'book' };
		if (card.kind === 'review' || card.kind === 'practise') return { key: 'review', label: tr(DECK_KIND_LABELS[card.kind]), icon: 'repeat' };
		return { key: 'learn', label: tr(DECK_KIND_LABELS[card.kind]), icon: 'pen' };
	}
	/** A photo for this card: exercises only, never the surprise cards with their own art. */
	const photoOf = (card: DeckCard) =>
		isPlayCard(card) || isWortCard(card) || isCheckCard(card) || card.kind === 'story' ? null : (photos[card.quiz.id] ?? null);
	/** How it has gone lately, out of ten, once there is enough to say. */
	function lately(card: DeckCard): number | null {
		const f = facts?.[card.quiz.id];
		return f && f.answered >= 5 ? Math.round((1 - (f.recentMistakeRate ?? f.mistakeRate)) * 10) : null;
	}

	// "quiz_" in the key puts the skips in the set that "start over" wipes.
	// The level and pace are preferences, not progress, so they survive a reset.
	// Kept per course, like the level: one course's deck never empties the other's skips.
	const SKIPPED_KEY = untrack(() => courseKey('quiz_recommend_skipped', course.id));
	const LEVEL_KEY = untrack(() => deckLevelKey(course.id));
	/** The surprises, the odd words and the games are German: the English deck deals none. */
	const taught = untrack(() => learning(course.id));
	const german = taught.code === 'de';
	const TIPS = german ? LOADING_TIPS : ENGLISH_TIPS;
	const PACE_KEY = 'deck_pace';
	/** "1" once the learner has swiped (or pressed) once: the coach never returns. */
	const COACH_KEY = 'deck_swipe_coached';
	const SKIPPED_LIMIT = 80;
	// Cards that reached the top of a hand, newest last. The next deals draw
	// them only after everything else (deck.ts `recent`), so returning from an
	// exercise does not show the same few cards again. Progress-like, so
	// "quiz_" lets start-over wipe it.
	const RECENT_KEY = untrack(() => courseKey('quiz_deck_recent', course.id));
	const RECENT_LIMIT = 8;
	let recent: string[] = [];
	/** The word check's card ("Your level"): no exercise behind it, the check's own page. */
	const CHECK_CARD_ID = 'level-check';
	const CHECK_PATH = '/level-check/words?start';
	/** How many cards of the stack are drawn behind the top one. */
	const VISIBLE = 3;

	const PACE_ICONS: Record<DeckPace, IconName> = {
		steady: 'leaf',
		fast: 'bolt',
		adventurous: 'compass',
		review: 'repeat'
	};

	let skipped = $state<string[]>([]);
	/** The exercise the learner left part-way, dealt back on top until finished. */
	let openId = $state<string | null>(null);
	let pace = $state<DeckPace>('steady');
	let deck = $state<DeckCard[]>([]);
	let loaded = $state(false);
	/** Bumped on every deal, so the stack replays its deal-in animation. */
	let dealt = $state(0);
	/** How many cards the last deal held, for the "Card 3 of 12" line. */
	let handSize = $state(0);
	let chooserOpen = $state(false);
	/** The word checks taken: the card comes when none has, or the last is a month old. */
	let checkLog = $state<CheckLogEntry[]>([]);

	const levels = $derived(courseLevels(course.quizzes));
	const centre = $derived(deckLevel(course.quizzes, facts ?? {}, level));
	/** Where the deck would sit with no level picked: the furthest finished. */
	const autoLevel = $derived(deckLevel(course.quizzes, facts ?? {}, null));
	/** The sub-levels grouped by CEFR band (A1, A2, …) for the chooser. */
	const bands = $derived.by(() => {
		const out: { name: string; levels: string[] }[] = [];
		for (const lv of levels) {
			const name = lv.split('.')[0];
			const band = out.at(-1);
			if (band?.name === name) band.levels.push(lv);
			else out.push({ name, levels: [lv] });
		}
		return out;
	});

	$effect(() => {
		if (!facts) return;
		// Reads rune state it must not subscribe to — the deal writes the deck,
		// and a pick would otherwise re-run the load.
		untrack(() => void load());
	});

	// The intro card's tip. The prerendered page carries the first tip plus a
	// tiny script that swaps in a random one before paint; in the browser the
	// component picks its own for client-side visits.
	const tipIndex = browser ? Math.floor(Math.random() * TIPS.length) : 0;
	/** Flips once after mount in Turkish, so the tip's {@html} is made again in Turkish. */
	let tipLang = $state(false);
	$effect(() => {
		tipLang = lang.limited;
	});

	// The tip card is there only while the deck is not ready. A full page load
	// paints it from the prerendered HTML, before any script, so there it is
	// always up. A deck opened inside the app (coming back from a quiz) deals
	// in a few milliseconds: the card shows only if dealing takes longer than
	// INTRO_GRACE_MS. Once up it stays INTRO_MS, can be swiped away as soon as
	// the deck is ready, and a tap keeps it until it is swiped.
	const INTRO_MS = 5000;
	const INTRO_GRACE_MS = 350;
	const SWIPE_AWAY = 90;
	/** The card is on screen (or was, until it left). */
	let introShown = $state(pageLoad.firstDeck);
	/** INTRO_MS have passed since the card appeared. */
	let introElapsed = $state(false);
	/** Tapped: stays until swiped. */
	let introPinned = $state(false);
	/** Swiped (or the status line pressed) once the deck was ready. */
	let introSwiped = $state(false);
	/** Flying off, like a played card, before it is removed. */
	let introLeaving = $state(false);
	const introDone = $derived(!introShown || introSwiped);
	// Five seconds up, deck ready, not kept: it goes by itself, the same way.
	$effect(() => {
		if (introShown && loaded && introElapsed && !introPinned && !introLeaving && !introSwiped)
			untrack(() => introFling(Math.random() < 0.5 ? -1 : 1));
	});
	$effect(() => {
		const first = pageLoad.firstDeck;
		pageLoad.firstDeck = false;
		if (first) {
			// On screen since first paint: count from there.
			const timer = setTimeout(() => (introElapsed = true), Math.max(0, INTRO_MS - performance.now()));
			return () => clearTimeout(timer);
		}
		let timer: ReturnType<typeof setTimeout> | undefined;
		const grace = setTimeout(() => {
			if (untrack(() => loaded)) return;
			introShown = true;
			timer = setTimeout(() => (introElapsed = true), INTRO_MS);
		}, INTRO_GRACE_MS);
		return () => {
			clearTimeout(grace);
			clearTimeout(timer);
		};
	});

	// -- the intro card's gesture: drag to swipe away (once ready), tap to keep --
	let introDx = $state(0);
	let introDragging = $state(false);
	let introStartX = 0;
	let introMoved = false;
	let introPointer: number | null = null;

	function introDown(e: PointerEvent) {
		if ((e.target as Element).closest('button')) return;
		introPointer = e.pointerId;
		introStartX = e.clientX;
		introMoved = false;
		introDragging = true;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function introMove(e: PointerEvent) {
		if (!introDragging || e.pointerId !== introPointer) return;
		const dx = e.clientX - introStartX;
		if (Math.abs(dx) > 6) introMoved = true;
		// Before the deck is ready the card only gives a little: nothing under it yet.
		introDx = loaded ? dx : dx * 0.15;
	}

	function introUp(e: PointerEvent) {
		if (!introDragging || e.pointerId !== introPointer) return;
		introDragging = false;
		introPointer = null;
		if (!introMoved) {
			introPinned = !introPinned;
			introDx = 0;
			announce(introPinned ? t('Kept. Swipe it away when you are ready.') : t('Released.'));
			return;
		}
		if (loaded && Math.abs(introDx) >= SWIPE_AWAY) introFling(introDx > 0 ? 1 : -1);
		else introDx = 0;
	}

	/** Sends the tip card off exactly like a played card, then drops it: the dealt deck is already under it. */
	function introFling(side: number) {
		if (introLeaving) return;
		introLeaving = true;
		introDx = side * FLING;
		window.setTimeout(() => (introSwiped = true), prefersReducedMotion() ? 0 : DURATION.slow);
	}

	function introCancel() {
		introDragging = false;
		introPointer = null;
		introDx = 0;
	}

	/** The status line, once ready, is a button too: the keyboard's way in. */
	function introContinue() {
		introFling(1);
	}

	const tipPicker =
		'<scr' +
		'ipt>try{var t=' +
		JSON.stringify(TIPS.map((tip) => tipHtml(tip, taught.code))).replace(/</g, '\\u003c') +
		';document.getElementById("intro-tip").innerHTML=t[Math.floor(Math.random()*t.length)]}catch(e){}</scr' +
		'ipt>';

	async function load() {
		try {
			const raw = await storage.get(SKIPPED_KEY);
			const parsed = raw ? JSON.parse(raw) : [];
			skipped = Array.isArray(parsed) ? parsed.map(String) : [];
		} catch {
			skipped = [];
		}
		try {
			const raw = await storage.get(RECENT_KEY);
			const parsed = raw ? JSON.parse(raw) : [];
			recent = Array.isArray(parsed) ? parsed.map(String) : [];
		} catch {
			recent = [];
		}
		const picked = await storage.get(LEVEL_KEY);
		level = picked && levels.includes(picked) ? picked : null;
		openId = await lastOpened(course.id);
		const savedPace = await storage.get(PACE_KEY);
		pace = isDeckPace(savedPace) ? savedPace : 'steady';
		coach = (await storage.get(COACH_KEY)) !== '1';
		checkLog = parseLog(await storage.get(WORD_CHECK_LOG));
		deal();
		loaded = true;
	}

	/** Rebuilds the stack; forgets the skips first if they have eaten everything. */
	function deal() {
		const known = facts ?? {};
		const resume = continueCard(course.quizzes, known, openId);
		if (!resume && openId) {
			// Finished since, or gone: nothing to come back to.
			clearOpened(openId);
			openId = null;
		}
		const exclude = new Set(resume ? [resume.quiz.id] : []);
		const size = DEFAULT_SIZE - (resume ? 1 : 0);
		deck = buildDeck(course.quizzes, known, { level, pace, size, exclude, skipped: new Set(skipped), recent: new Set(recent) });
		if (deck.length === 0 && skipped.length > 0) {
			skipped = [];
			void storage.set(SKIPPED_KEY, '[]');
			deck = buildDeck(course.quizzes, known, { level, pace, size, exclude, recent: new Set(recent) });
		}
		// Surprises: Ja oder Nein?, the word check or Wortblöcke.
		// At most one a hand, and none at all with surprises turned off in
		// Settings. One roll says whether a surprise comes, and then one kind is
		// drawn among those with something to offer (domain/surprise).
		// Turkish mode: the surprises (games, the word check) are English-only.
		if (progress.surprises && !lang.limited && german) {
			const candidates: SurpriseCandidate<() => DeckCard>[] = [
				{ kind: 'play', card: skipped.includes(JA_NEIN_CARD_ID) ? null : playCard },
				{ kind: 'check', card: checkDue(checkLog) && !skipped.includes(CHECK_CARD_ID) ? checkCard : null },
				{ kind: 'wort', card: skipped.includes(WORT_CARD_ID) ? null : wortCard }
			];
			const odds = takeSurpriseChance();
			const surprise = pickSurprise(candidates, odds.chance, Math.random, odds.first);
			odds.done(surprise !== null);
			if (surprise) {
				const slot = Math.min(surprise.slot, deck.length);
				deck = [...deck.slice(0, slot), surprise.card(), ...deck.slice(slot)];
			}
		}
		if (resume) deck = [resume, ...deck];
		handSize = deck.length;
		dealt++;
	}

	async function pickLevel(value: string | null) {
		if (value === level) return;
		level = value;
		if (level) await storage.set(LEVEL_KEY, level);
		else await storage.remove(LEVEL_KEY);
		track('deck_level_picked', { course: course.id, level: level ?? 'auto' });
		deal();
	}

	async function pickPace(value: DeckPace) {
		if (value === pace) return;
		pace = value;
		await storage.set(PACE_KEY, pace);
		track('deck_pace_picked', { course: course.id, pace });
		deal();
	}

	// ---- the gesture -------------------------------------------------------

	/** Drag distance that counts as a decision, in px — less on a narrow card. */
	let threshold = $state(110);
	/** How far the card flies when released past the threshold. */
	const FLING = 900;
	/** A release faster than this (px/ms) past FLICK_MIN px counts as a swipe. */
	const FLICK_SPEED = 0.5;
	const FLICK_MIN = 36;
	/** Movement under this many px is a tap, not a drag. */
	const TAP_SLOP = 8;

	let dx = $state(0);
	let dy = $state(0);
	let dragging = $state(false);
	/** The first-visit swipe hint over the top card. */
	let coach = $state(false);
	/** Set while the top card is flying off; the deck is inert until it lands. */
	let leaving = $state<'left' | 'right' | null>(null);
	let startX = 0;
	let startY = 0;
	let lastX = 0;
	let lastT = 0;
	/** Smoothed horizontal speed, px/ms. */
	let vx = 0;
	let moved = false;
	let pointerId: number | null = null;

	const top = $derived(deck[0] ?? null);

	// Remember each exercise card that reaches the top (see RECENT_KEY).
	$effect(() => {
		const id = top && top.kind !== 'continue' ? top.quiz.id : null;
		if (!id || !loaded) return;
		untrack(() => {
			recent = [...recent.filter((r) => r !== id), id].slice(-RECENT_LIMIT);
			void storage.set(RECENT_KEY, JSON.stringify(recent));
		});
	});
	const lean = $derived(Math.max(-1, Math.min(1, dx / threshold)));
	const decided = $derived(Math.abs(dx) >= threshold);

	/** The "Ja oder Nein?" card: no exercise behind it, a page of its own; it names the round the game will deal. */
	function playCard(): DeckCard {
		const round = nextRound(undefined, centre);
		return {
			kind: 'play',
			quiz: {
				id: JA_NEIN_CARD_ID,
				type: 'reading',
				title: round ? `Ja oder Nein? · ${round.title}` : 'Ja oder Nein?',
				storageKeyPrefix: 'play',
				level: 'Any level',
				status: 'live',
				covers: []
			},
			reason: round
				? `${round.hook} Twelve swipes, no marks, and your type in percent for your persona shelf.`
				: 'Twelve swipes, no marks, and your type in percent, ready to send to a friend.'
		};
	}
	const isPlayCard = (card: DeckCard) => card.kind === 'play';
	const isCheckCard = (card: DeckCard) => card.kind === 'check';
	const isWortCard = (card: DeckCard) => card.kind === 'wort';

	/** The Wortblöcke card: a page of its own, no exercise behind it. */
	function wortCard(): DeckCard {
		return {
			kind: 'wort',
			quiz: {
				id: WORT_CARD_ID,
				type: 'vocabulary',
				title: 'Wortblöcke',
				storageKeyPrefix: 'play',
				level: 'Any level',
				status: 'live',
				covers: []
			},
			reason:
				'A word puzzle in a falling-block well: pair the German blocks with their English, name the articles, and clear golden lines. The words climb with you, from A1 past C2.'
		};
	}

	/** The word check, offered when due: the full check, not a quiz, and no medal at the end. */
	function checkCard(): DeckCard {
		const last = checkLog.at(-1);
		return {
			kind: 'check',
			quiz: {
				id: CHECK_CARD_ID,
				type: 'vocabulary',
				title: 'Wie viele Wörter kennst du?',
				storageKeyPrefix: 'level_check',
				level: 'Any level',
				status: 'live',
				covers: []
			},
			reason: last
				? `A month since your last check: about ${last.words.toLocaleString('en-GB')} words. Tap the words you know and see how far you have come.`
				: 'Tap the German words you know and find your level in about two minutes. No marks, no medals: a level and a suggestion for your deck.'
		};
	}
	const cardFlavour = (card: DeckCard) =>
		isStoryCard(card)
			? 'interactive mystery'
			: isPlayCard(card)
					? 'swipe game · 1 min'
					: isWortCard(card)
						? 'word puzzle'
						: isCheckCard(card)
						? 'level check · 2 min'
						: t(typeLabel(card.quiz.type));

	function href(card: DeckCard) {
		if (isPlayCard(card)) {
			// The round the card names, so the game does not pick by its own level guess.
			const round = nextRound(undefined, centre);
			return round ? `${JA_NEIN_PATH}?round=${encodeURIComponent(round.key)}` : JA_NEIN_PATH;
		}
		if (isWortCard(card)) return WORT_PATH;
		if (isCheckCard(card)) return CHECK_PATH;
		// On a /tr/ or /ar/ address the exercise opens at its own twin, so the
		// address stays in the language (and shares as such).
		return storyCardHref(card) ?? withLang(pathLang(page.url.pathname), `/course/${course.id}/quiz/${card.quiz.id}`);
	}

	function onDown(event: PointerEvent) {
		if (leaving || !top || pointerId !== null) return;
		if (event.pointerType === 'mouse' && event.button !== 0) return;
		// The book chip is a link of its own: a tap on it opens the book, not the exercise.
		if ((event.target as Element).closest('a')) return;
		const el = event.currentTarget as HTMLElement;
		threshold = Math.min(110, Math.max(64, el.offsetWidth * 0.28));
		pointerId = event.pointerId;
		startX = lastX = event.clientX;
		startY = event.clientY;
		lastT = event.timeStamp;
		vx = 0;
		moved = false;
		coached();
		dragging = true;
		el.setPointerCapture(event.pointerId);
	}

	function onMove(event: PointerEvent) {
		if (!dragging || event.pointerId !== pointerId) return;
		const dt = event.timeStamp - lastT;
		if (dt > 0) vx = 0.7 * ((event.clientX - lastX) / dt) + 0.3 * vx;
		lastX = event.clientX;
		lastT = event.timeStamp;
		dx = event.clientX - startX;
		dy = (event.clientY - startY) * 0.4;
		if (!moved && Math.hypot(event.clientX - startX, event.clientY - startY) > TAP_SLOP) moved = true;
	}

	function onUp(event: PointerEvent) {
		if (!dragging || event.pointerId !== pointerId) return;
		dragging = false;
		pointerId = null;
		// A finger that stopped before lifting has no speed left.
		const speed = event.timeStamp - lastT > 80 ? 0 : vx;
		const flick = Math.abs(dx) >= FLICK_MIN && Math.abs(speed) >= FLICK_SPEED && Math.sign(speed) === Math.sign(dx);
		if (dx >= threshold || (flick && dx > 0)) fling('right');
		else if (dx <= -threshold || (flick && dx < 0)) fling('left');
		else if (!moved) {
			reset();
			fling('right');
		} else reset();
	}

	/** The browser took the pointer away (a system gesture): just spring back. */
	function onCancel(event: PointerEvent) {
		if (event.pointerId !== pointerId) return;
		dragging = false;
		pointerId = null;
		reset();
	}

	function reset() {
		dx = 0;
		dy = 0;
	}

	let stageEl = $state<HTMLElement>();

	/** The hint has done its job the moment the learner acts — by any means. */
	function coached() {
		if (!coach) return;
		coach = false;
		void storage.set(COACH_KEY, '1');
	}

	/** Sends the top card off and acts once it has gone. */
	function fling(direction: 'left' | 'right') {
		if (!top || leaving) return;
		coached();
		const card = top;
		// The card is about to be removed; if it held focus, the next one takes it.
		const cardHadFocus = !!stageEl?.contains(document.activeElement);
		leaving = direction;
		dx = direction === 'right' ? FLING : -FLING;
		const wait = prefersReducedMotion() ? 0 : DURATION.slow;
		window.setTimeout(() => {
			if (direction === 'left') {
				// Passing on the half-done one means it stops coming back on top.
				if (card.kind === 'continue') {
					clearOpened(card.quiz.id);
					openId = null;
				}
				// A "no" to a surprise (Ja oder Nein?, a story) means not now: the
				// card sits out like any skipped card until the deck runs dry.
				skipped = [...skipped.filter((id) => id !== card.quiz.id), card.quiz.id].slice(-SKIPPED_LIMIT);
				void storage.set(SKIPPED_KEY, JSON.stringify(skipped));
				deck = deck.slice(1);
				if (deck.length === 0) deal();
				const nextCard = deck[0];
				announce(
					nextCard
						? t('Skipped. Next: {title}, card {i} of {n}.', { title: nextCard.quiz.title, i: handSize - deck.length + 1, n: handSize })
						: t('Skipped. Nothing left to deal.')
				);
				if (cardHadFocus) {
					void tick().then(() => stageEl?.querySelector<HTMLElement>('.card.top, .card.empty button')?.focus());
				}
			} else {
				void goto(href(card));
			}
			reset();
			leaving = null;
		}, wait);
	}

	function onKey(event: KeyboardEvent) {
		if (!introDone) return;
		if (event.target !== event.currentTarget) return; // Enter on the book link follows the link
		if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			fling('right');
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			fling('left');
		}
	}

	// Exercises of one kind share a scene, so two cards in a row could look
	// like the same card dealt twice. Each exercise gets its own variation
	// instead, picked from its id so it always looks the same itself: a layer
	// laid over the whole band (a tint and a faint pattern, multiplied, so the
	// drawing's lines stay crisp while its paper changes), and the scene
	// sometimes mirrored and framed a little differently underneath.
	const ART_TINTS = ['#fffaf0', '#f9d9c6', '#d3e3f0', '#d8e8cc', '#e4d8f0', '#f6e1a8', '#f3d0d8'];
	const INK = 'rgb(31 58 95 / 0.09)';
	const ART_PATTERNS = [
		'none',
		`radial-gradient(${INK} 1.3px, transparent 1.8px) 0 0 / 14px 14px`,
		`repeating-linear-gradient(45deg, ${INK} 0 2px, transparent 2px 13px)`,
		`repeating-linear-gradient(-45deg, ${INK} 0 2px, transparent 2px 13px)`,
		`linear-gradient(${INK} 1px, transparent 1px) 0 0 / 18px 18px, linear-gradient(90deg, ${INK} 1px, transparent 1px) 0 0 / 18px 18px`,
		`radial-gradient(circle at 85% 15%, rgb(255 255 255 / 0.9), transparent 55%)`,
		`repeating-radial-gradient(circle at 0 100%, ${INK} 0 2px, transparent 2px 16px)`
	];

	function hash(text: string): number {
		let h = 2166136261;
		for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
		return h >>> 0;
	}

	function artStyle(quizId: string): string {
		const h = hash(quizId);
		const tint = ART_TINTS[h % ART_TINTS.length];
		const pattern = ART_PATTERNS[(h >>> 8) % ART_PATTERNS.length];
		// The scenes are drawn with the subject a little left of centre, and the
		// band is near-square on a phone, so `cover` already crops hard from the
		// sides. Keep the framing close to the middle and the zoom gentle, or an
		// unlucky card loses the subject's left edge. No mirroring, for the same
		// reason: it puts the wandering frame on the wrong side of the drawing.
		const flip = 1;
		const zoom = 1.04 + ((h >>> 4) % 4) * 0.04;
		const x = 46 + ((h >>> 13) % 9);
		const y = 35 + ((h >>> 18) % 21);
		return `--art-tint:${tint}; --art-pattern:${pattern}; --art-flip:${flip}; --art-zoom:${zoom}; --art-pos:${x}% ${y}%;`;
	}

	/** Transform for a card `depth` places into the stack (0 = top). */
	// The cards behind the top one sit straight and a touch narrower, each
	// poking out above the one in front by a few pixels, so the stack shows
	// as neat colored edges along the top — a pile of cards, not a fan.
	function stackStyle(depth: number): string {
		const scale = 1 - depth * 0.03;
		const y = -depth * 8;
		return `transform: translateY(${y}px) scale(${scale}); transform-origin: 50% 0; opacity: ${depth >= VISIBLE ? 0 : 1};`;
	}
</script>

<section class="deck" aria-label={t('Your next exercise')}>
	<header class="deck-head">
		<div class="head-main">
			{@render title?.()}
			<button
				type="button"
				class="deck-chip"
				data-pace={pace}
				aria-haspopup="dialog"
				aria-controls="deck-chooser"
				onclick={() => (chooserOpen = true)}
			>
				<Icon name={PACE_ICONS[pace]} size="1.05em" />
				<span class="chip-pace">{t(DECK_PACES[pace].label)}</span>
				<span class="chip-level tnum">{centre ?? '–'}</span>
				<Icon name="chevronDown" size="0.9em" />
			</button>
		</div>
		{@render aside?.()}
	</header>

	<div class="stage" bind:this={stageEl}>
		{#if loaded}
			{#if !top}
			<div class="card empty">
				<Icon name="trophy" size="1.6em" />
				<p><strong>{t('Nothing left to deal.')}</strong></p>
				<p>{t('Every exercise around {level} is done.', { level: centre ?? '' })}</p>
				<button type="button" class="empty-cta" onclick={() => (chooserOpen = true)}>{t('Change your deck')}</button>
			</div>
		{:else}
			{#key dealt}
				<!-- Bottom of the stack first, so the top card paints last. -->
				{#each deck.slice(0, VISIBLE + 1).reverse() as card, i (card.quiz.id)}
					{@const depth = Math.min(VISIBLE, deck.length - 1) - i}
					{@const isTop = depth === 0}
					{@const ribbon = facts?.[card.quiz.id]?.mark ?? null}
					{@const started = card.kind === 'continue' || inProgress.has(card.quiz.id)}
					{@const ph = photoOf(card)}
					{@const lk = look(card)}
					<!-- The top card is a named group, not a button: a button's insides are
					     flattened for screen readers, which hid the book chip link (axe
					     nested-interactive). Enter and the arrows still play it (onKey), and
					     the Skip / Let's go buttons below do the same as real buttons. -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex (focusable on purpose: it takes Enter and the arrows) -->
					<div
						class="card"
						class:has-photo={!!ph}
						data-look={ph ? lk.key : undefined}
						class:top={isTop}
						class:dragging={isTop && dragging}
						class:leaving={isTop && leaving}
						class:started
						data-kind={card.kind}
						style="{isTop
							? `transform: translate(${dx}px, ${dy}px) rotate(${dx / 18}deg);`
							: stackStyle(depth)} animation-delay: {i * 70}ms;"
						tabindex={isTop ? 0 : -1}
						inert={!introDone || undefined}
						role={isTop ? 'group' : undefined}
						aria-label={isTop
							? t('{title}. {kind}, card {i} of {n}, {level}, {flavour}{started}. {reason} Press Enter to start, or the left arrow to skip.', { title: card.quiz.title, kind: t(DECK_KIND_LABELS[card.kind]), i: handSize - deck.length + 1, n: handSize, level: card.quiz.level ?? '', flavour: cardFlavour(card), started: started ? t(', in progress') : '', reason: card.reason })
							: undefined}
						aria-hidden={isTop ? undefined : 'true'}
						onpointerdown={isTop ? onDown : undefined}
						onpointermove={isTop ? onMove : undefined}
						onpointerup={isTop ? onUp : undefined}
						onpointercancel={isTop ? onCancel : undefined}
						onkeydown={isTop ? onKey : undefined}
					>
						{#if isTop}
							<span class="stamp no" style="opacity:{Math.max(0, -lean)}" class:firm={decided && dx < 0}>{t('Skip')}</span>
							<span class="stamp yes" style="opacity:{Math.max(0, lean)}" class:firm={decided && dx > 0}>{t("Let's go")}</span>
						{/if}

						{#if started}
							<span class="started-badge"><InProgressBadge float /></span>
						{/if}

						{#if isPlayCard(card)}
							<!-- The game's own sky, in miniature: drifting color, the two
							     stamps you will be swiping between, and the five people you
							     might turn out to be. -->
							<div class="art-band play-sky" aria-hidden="true">
								<span class="blob a"></span>
								<span class="blob b"></span>
								<span class="blob c"></span>
								<span class="pstamp nein">Nein</span>
								<span class="pstamp ja">Ja</span>
								<span class="oder">oder?</span>
								<span class="emo e1">🍻</span>
								<span class="emo e2">🚌</span>
								<span class="emo e3">🌲</span>
								<span class="emo e4">☕</span>
								<span class="emo e5">🧹</span>
								<span class="emo e6">🌙</span>
								<span class="hand"><Icon name="swipe" size="2.4em" /></span>
							</div>
						{:else if isWortCard(card)}
							<!-- The game in miniature: a few letter blocks in the four
							     colors stacked in a well, the bottom row golden. -->
							<div class="art-band wort-band" aria-hidden="true">
								<span class="wrow"><span class="wsq navy">H</span><span class="wsq navy">A</span><span class="wsq navy">U</span><span class="wsq navy">S</span><span class="wsq forest">R</span><span class="wsq forest">O</span><span class="wsq forest">T</span></span>
								<span class="wrow"><span class="wsq terra">Z</span><span class="wsq terra">E</span><span class="wsq terra">I</span><span class="wsq terra">T</span><span class="wsq ochre">G</span><span class="wsq ochre">U</span><span class="wsq ochre">T</span></span>
								<span class="wrow gold"><span class="wsq">K</span><span class="wsq">A</span><span class="wsq">L</span><span class="wsq">T</span><span class="wsq">N</span><span class="wsq">E</span><span class="wsq">U</span></span>
							</div>
						{:else if isCheckCard(card)}
							<!-- The check in miniature: a few word chips, some tapped, one
							     of them made up (the chips are decoration; the card's title
							     and reason say what it is). -->
							<div class="art-band check-band" aria-hidden="true">
								<span class="wchip on" lang="de">das Haus</span>
								<span class="wchip" lang="de">die Gelegenheit</span>
								<span class="wchip on" lang="de">morgen</span>
								<span class="wchip fake" lang="de">verbaschen</span>
								<span class="wchip on" lang="de">die Rechnung</span>
								<span class="wchip" lang="de">beiläufig</span>
								<span class="wchip on" lang="de">freundlich</span>
							</div>
						{:else if ph}
							<!-- A real place in Germany from the level's book, warm-graded;
							     the label says what you will do. -->
							<div class="art-band photo">
								<img class="art" src="/img/deck/{ph.photo}.webp" alt="" width="1000" height="667" loading={isTop ? 'eager' : 'lazy'} draggable="false" />
								<span class="look"><Icon name={lk.icon} size="1em" /> {lk.label}</span>
								<span class="credit">{ph.credit}</span>
							</div>
						{:else if card.quiz.image}
							<!-- The quiz's scene as a cream band across the top of the card; it
							     stands in for the type disc. -->
							<div class="art-band" style={artStyle(card.quiz.id)}>
								<img class="art" src="/img/{card.quiz.image}.webp" alt="" width="1024" height="768" loading="lazy" draggable="false" />
							</div>
						{:else}
							<span class="type-disc" data-type={card.quiz.type} style={artStyle(card.quiz.id)}>
								<Icon name={isPlayCard(card) ? 'swipe' : QUIZ_TYPE_ICONS[card.quiz.type]} size="1.6em" />
							</span>
						{/if}

						<!-- Why this card, and where it sits in this hand. "Card 3 of 12"
						     rather than "10 left": a count of what is left reads as the
						     whole course running out. -->
						<p class="kind-row">
							<span class="kind-label">{t(DECK_KIND_LABELS[card.kind])}</span>
							<span class="left tnum">{isTop ? t('Card {i} of {n}', { i: handSize - deck.length + 1, n: handSize }) : ''}</span>
						</p>
						<h2 class="title" lang={course.learnLocale}>{card.quiz.title}</h2>
						<p class="reason">{card.reason}</p>
						{#if ph}
							{@const score = lately(card)}
							{#if lk.key === 'listen'}
								<p class="preview"><span class="pdot"><Icon name="headphones" size="0.95em" /></span> {t('Listen first, then answer. Play it as often as you like.')}</p>
							{:else if lk.key === 'speak'}
								<p class="preview"><span class="pdot"><Icon name="mic" size="0.95em" /></span> {t('Hear it, say it, compare. Nobody else hears you.')}</p>
							{:else if score !== null}
								<p class="preview"><span class="pbar"><span style="width:{score * 10}%"></span></span> {t('About')} <b>{score}</b>/10 {t('lately')}</p>
							{/if}
						{/if}

						<p class="meta">
							<span class="chip">{card.quiz.level}</span>
							<span class="chip">{cardFlavour(card)}</span>
							{#if bookOf[card.quiz.id]}
								{@const book = bookOf[card.quiz.id]}
								<!-- A real link: the card's drag and Enter leave it alone (onDown/onKey). -->
								<a
									class="chip book"
									href={book.href}
									tabindex={isTop ? 0 : -1}
									title={t('Open this page of the book: {book}, chapter {n}', { book: book.bookTitle, n: book.n })}
								><Icon name="bookClosed" size="1em" /> {t('Book · ch. {n}', { n: book.n })}</a>
							{/if}
							{#if ribbon}<DoneMark mark={ribbon} width={14} />{/if}
						</p>
					</div>
				{/each}
			{/key}
			{#if coach && introDone}
				<!-- First visit only: the gesture is invisible until someone says it
				     is there. A scrim over the top card, a hand that sweeps the arc
				     the finger would take, and the two directions named. Decorative
				     — the buttons below carry the same actions — so it never takes
				     a tap: the first drag goes straight through to the card. -->
				<div class="coach" aria-hidden="true">
					<div class="coach-inner">
						<div class="coach-stage">
							<svg class="coach-arc" viewBox="0 0 160 40" fill="none" aria-hidden="true">
								<path d="M12 28 Q80 2 148 28" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 7" />
							</svg>
							<svg class="coach-hand" viewBox="0 0 24 24" fill="none" aria-hidden="true">
								<g
									stroke="currentColor"
									stroke-width="1.6"
									stroke-linecap="round"
									stroke-linejoin="round"
									fill="var(--paper, #fff)"
								>
									<path
										d="M9.2 13.4V4.6a1.6 1.6 0 0 1 3.2 0V11m0-.6a1.5 1.5 0 0 1 3 0V12m0-.8a1.5 1.5 0 0 1 3 0v1.2m0-.4a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-1.6a7 7 0 0 1-5-2.1l-3.2-3.3a1.65 1.65 0 0 1 2.4-2.3l1.4 1.5"
									/>
								</g>
							</svg>
						</div>
						<p class="coach-title">{t('Swipe the card')}</p>
						<!-- Left skips, right starts, in Arabic too: the swipe is physical. -->
						<p class="coach-ways" dir="ltr">
							<span class="coach-way skip"><Icon name="arrowLeft" size="1em" stroke={2.25} /> {t('Skip it')}</span>
							<span class="coach-way go">{t('Start it')} <Icon name="arrowRight" size="1em" stroke={2.25} /></span>
						</p>
						<p class="coach-foot">{t('… or use the buttons below')}</p>
					</div>
				</div>
			{/if}
		{/if}
		{#if !introDone}
			<!-- On top of the dealt stack, like its first card. -->
			<!-- The intro card: what the deck shows while it deals, from the very
			     first paint (it is in the prerendered page, and its animation is
			     CSS, so it moves before any script runs). It stays up to five
			     seconds; once the deck is ready it can be swiped away, and a tap
			     keeps it until it is. -->
			<div
				class="card intro"
				class:ready={loaded}
				class:pinned={introPinned}
				class:dragging={introDragging}
				class:leaving={introLeaving}
				role="status"
				style="--intro-ms: {INTRO_MS}ms; transform: translateX({introDx}px) rotate({introDx / 18}deg);"
				onpointerdown={introDown}
				onpointermove={introMove}
				onpointerup={introUp}
				onpointercancel={introCancel}
			>
				<!-- A random odd word or fact. The script picks it while the page is
				     parsed, so a full load paints it straight away; on a client-side
				     visit the component's own pick shows. {@html} is not repaired on
				     hydration, so the two never fight. -->
				<!-- {@html} is not patched at hydration: in Turkish the tip is re-made once mounted. -->
				{#key tipLang}
					<p class="intro-tip" id="intro-tip">{@html tipHtml(TIPS[tipIndex], taught.code)}</p>
				{/key}
				{@html tipPicker}
				{#if introPinned}
					<span class="intro-pin" aria-hidden="true"><Icon name="check" size="0.9em" /> <span lang={taught.code}>{taught.deck.kept}</span></span>
				{/if}
				<div class="intro-foot">
					{#if loaded}
						<button type="button" class="intro-line ready" onclick={introContinue}>
							<span lang={taught.code}>{taught.deck.ready}</span> {introPinned ? t('Swipe it away when you are ready') : t('Swipe for your cards')} <span aria-hidden="true">→</span>
						</button>
					{:else}
						<span class="intro-fan" aria-hidden="true"><span></span><span></span><span></span></span>
						<p class="intro-line"><span lang={taught.code}>{taught.deck.mixing}</span> <span class="en">{t('putting your cards together')}</span></p>
					{/if}
				</div>
				<!-- Fills over the five seconds; holds still while the card is kept. -->
				<span class="intro-bar" aria-hidden="true"></span>
			</div>
		{/if}
		{/if}
	</div>

	<!-- Skip on the left, go on the right, like the swipe, also right to left. -->
	<div class="controls" dir="ltr" aria-hidden={!top}>
		<button
			type="button"
			class="ctl no"
			onclick={() => fling('left')}
			disabled={!top || !!leaving || !introDone}
			aria-label={t('Skip this exercise')}
			title={t('Skip (←)')}
		>
			<Icon name="close" size="1.2em" stroke={2.25} />
			<span>{t('Skip')}</span>
		</button>
		<button
			type="button"
			class="ctl yes"
			onclick={() => fling('right')}
			disabled={!top || !!leaving || !introDone}
			title={t("Let's go (→)")}
		>
			<Icon name="check" size="1.2em" stroke={2.25} />
			<span>{t("Let's go")}</span>
		</button>
	</div>
	{#if onbrowse}
		<!-- The full list: a quiet link, not a third button competing with the two choices. -->
		<button type="button" class="browse" onclick={onbrowse} aria-haspopup="dialog" aria-controls="all-exercises">
			{t('See all exercises')} <Icon name="arrowRight" size="0.9em" />
		</button>
	{/if}
</section>

<Sheet bind:open={chooserOpen} title={t('Your deck')} id="deck-chooser">
	<p class="q">{t('How do you want to learn?')}</p>
	<div class="paces" role="radiogroup" aria-label={t('Pace')} use:radioKeys>
		{#each DECK_PACE_ORDER as p (p)}
			<button
				type="button"
				class="pace"
				data-pace={p}
				role="radio"
				aria-checked={pace === p}
				tabindex={pace === p ? 0 : -1}
				onclick={() => pickPace(p)}
			>
				<span class="pace-icon"><Icon name={PACE_ICONS[p]} size="1.25em" /></span>
				<strong>{t(DECK_PACES[p].label)}</strong>
				<small>{t(DECK_PACES[p].blurb)}</small>
			</button>
		{/each}
	</div>

	<p class="q">{t('Where are you?')}</p>
	<button type="button" class="lv auto" aria-pressed={level === null} onclick={() => pickLevel(null)}>
		{t('Work it out from my progress')} <span class="tnum">({autoLevel ?? '–'})</span>
	</button>
	<div class="bands">
		{#each bands as band (band.name)}
			<div class="band">
				<span class="band-name">{band.name}</span>
				{#each band.levels as lv (lv)}
					<button type="button" class="lv tnum" aria-pressed={level === lv} onclick={() => pickLevel(lv)}>{lv}</button>
				{/each}
			</div>
		{/each}
	</div>
	<p class="note">{t('Pick a level and the deck centres there. “Work it out” uses the furthest level you have finished anything in.')}</p>

	{#snippet footer()}
		<button type="button" class="deal" onclick={() => (chooserOpen = false)}>
			{t('Deal {n} cards', { n: deck.length })}
		</button>
	{/snippet}
</Sheet>

<style>
	.deck {
		flex: 1;
		display: flex;
		flex-direction: column;
		width: 100%;
		max-width: 28rem;
		margin: 0 auto;
	}

	/* One row: the heading with the deck chip under it, the ring on the right. */
	.deck-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.head-main {
		min-width: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.35rem;
	}

	/* The deck chip: the current pace and level, and the way into the chooser.
	   Tinted by pace so the choice reads at a glance. */
	.deck-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		max-width: 100%;
		padding-block: 0.35rem;
		padding-inline: 0.6rem 0.75rem;
		border: 1px solid color-mix(in srgb, var(--pace) 35%, var(--line));
		border-radius: 999px;
		background: color-mix(in srgb, var(--pace) 8%, var(--surface));
		color: var(--heading);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		cursor: pointer;
		transition: border-color var(--fast) var(--ease-out);
	}

	.deck-chip:hover {
		border-color: var(--pace);
	}

	.deck-chip > :global(.icon:first-child) {
		color: var(--pace);
	}

	.chip-pace {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.chip-level {
		padding-inline-start: 0.45rem;
		border-inline-start: 1px solid var(--line-strong);
		font-weight: 800;
	}

	/* Each pace has a color; the chip and the chooser tiles both use it. */
	[data-pace] {
		--pace: var(--forest);
	}
	[data-pace='fast'] {
		--pace: var(--terracotta);
	}
	[data-pace='adventurous'] {
		--pace: var(--navy);
	}
	[data-pace='review'] {
		--pace: var(--ochre);
	}

	/* The stage: the box the cards are absolutely stacked in. It takes the
	   height the page leaves; the cap only stops a very tall monitor from
	   stretching the card into a strip. The
	   cards claim every touch (see .card.top), so a swipe never turns into a
	   scroll halfway through. */
	.stage {
		position: relative;
		flex: 1;
		width: 100%;
		min-height: 20rem;
		max-height: 44rem;
		/* Room above for the edges of the cards behind. */
		margin: 2.2rem auto 0;
	}

	/* A fresh deal: the cards drop onto the table one after another. Uses the
	   separate `translate` property so it composes with the stack transform. */
	.stage .card:not(.intro):not(.empty) {
		animation: deal-in var(--slow) var(--ease-out) backwards;
	}

	@keyframes deal-in {
		from {
			translate: 0 2.5rem;
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.stage .card:not(.intro):not(.empty) {
			animation: none;
		}
	}

	.empty-cta {
		margin-top: 0.5rem;
		padding: 0.5rem 1rem;
		border: 1px solid var(--accent);
		border-radius: 6px;
		background: var(--surface);
		color: var(--accent-ink);
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	/* -- the chooser sheet ---------------------------------------------------- */

	.q {
		margin: 0.25rem 0 0.6rem;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.q + .paces,
	.q + .lv {
		margin-bottom: 0.5rem;
	}

	.paces {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
		margin-bottom: 1.4rem;
	}

	/* Icon and name on one line, the blurb under them. */
	.pace {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: 0.25rem 0.55rem;
		padding: 0.7rem 0.8rem;
		border: 2px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		text-align: start;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	.pace:hover {
		border-color: color-mix(in srgb, var(--pace) 50%, var(--line));
	}

	.pace:active {
		transform: scale(0.98);
	}

	.pace[aria-checked='true'] {
		border-color: var(--pace);
		background: color-mix(in srgb, var(--pace) 9%, var(--surface));
	}

	.pace-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: color-mix(in srgb, var(--pace) 14%, var(--surface));
		color: var(--pace);
	}

	.pace strong {
		color: var(--heading);
		font-size: var(--step-0);
	}

	.pace small {
		grid-column: 1 / -1;
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.35;
	}

	.lv {
		padding: 0.4rem 0.75rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out);
	}

	.lv:hover {
		border-color: var(--heading);
	}

	.lv[aria-pressed='true'] {
		border-color: var(--heading);
		background: var(--heading);
		color: var(--surface);
	}

	.lv.auto {
		display: block;
		width: 100%;
		text-align: start;
		border-radius: var(--radius-sm);
		padding: 0.6rem 0.9rem;
	}

	.lv.auto span {
		opacity: 0.75;
	}

	.bands {
		display: grid;
		gap: 0.45rem;
	}

	.band {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.band-name {
		width: 2rem;
		font-weight: 800;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.note {
		margin: 1rem 0 0;
		color: var(--ink-muted);
		font-size: var(--step--1);
		line-height: 1.45;
	}

	.deal {
		display: block;
		width: 100%;
		padding: 0.8rem 1rem;
		border: 0;
		border-radius: 999px;
		background: var(--heading);
		color: var(--surface);
		font: inherit;
		font-weight: 800;
		cursor: pointer;
	}

	.deal:hover {
		background: var(--accent-ink);
	}

	.card {
		--kind: var(--navy);
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.55rem;
		padding: 1.4rem 1.5rem 1.25rem;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--surface);
		box-shadow: 0 18px 40px -24px rgba(31, 58, 95, 0.45);
		overflow: hidden;
		user-select: none;
		-webkit-user-select: none;
		will-change: transform;
		transition:
			transform var(--slow) var(--ease-out),
			opacity var(--slow) var(--ease-out),
			box-shadow var(--medium) var(--ease-out);
	}

	.card[data-kind='practise'] {
		--kind: var(--ochre);
	}
	.card[data-kind='review'] {
		--kind: var(--ochre);
	}
	.card[data-kind='next'] {
		--kind: var(--forest);
	}
	.card[data-kind='continue'] {
		--kind: var(--accent);
	}

	/* Started, not finished: an accent outline round the whole card and the
	   badge pinned over its picture, so it stands out of the stack. */
	.card.started {
		border-color: var(--accent);
		box-shadow:
			0 0 0 2px var(--accent),
			0 18px 40px -24px rgba(31, 58, 95, 0.45);
	}

	.started-badge {
		position: absolute;
		top: 1rem;
		inset-inline-start: 1rem;
		z-index: 1;
		pointer-events: none;
	}
	.card[data-kind='fresh'] {
		--kind: var(--terracotta);
	}

	/* The top card owns the touch: no browser scroll or pan to cancel the
	   pointer mid-swipe, and no long-press callout on iOS. */
	.card.top {
		cursor: grab;
		touch-action: none;
		-webkit-touch-callout: none;
	}

	.card.top:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 3px;
	}

	/* While the finger is down the card must track it, not ease after it. */
	.card.dragging {
		cursor: grabbing;
		transition: box-shadow var(--medium) var(--ease-out);
		box-shadow: 0 28px 50px -24px rgba(31, 58, 95, 0.55);
	}

	.card.leaving {
		transition: transform var(--slow) cubic-bezier(0.3, 0.6, 0.5, 1), opacity var(--slow) var(--ease-out);
		opacity: 0;
	}

	/* -- the intro card ------------------------------------------------------ */

	/* A flash card the deck shows while it deals: an odd German word or a small
	   fact, a faint watermark behind it, and a bar that fills over the wait. */
	.card.intro {
		--serif: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		/* Its contents size themselves to the card's height (see @container intro). */
		container: intro / size;
		z-index: 2;
		align-items: center;
		justify-content: center;
		gap: 0;
		padding: 1.6rem 1.4rem 3rem;
		text-align: center;
		border-top-color: var(--accent);
		background:
			radial-gradient(120% 70% at 50% 0%, rgba(201, 104, 59, 0.12), transparent 60%),
			radial-gradient(90% 60% at 50% 100%, rgba(31, 58, 95, 0.06), transparent 70%),
			var(--surface);
	}

	/* A soft light that sweeps across the card while it waits. */
	.card.intro::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(105deg, transparent 38%, rgba(255, 255, 255, 0.5) 50%, transparent 62%);
		transform: translateX(-100%);
		animation: intro-sweep 2.4s var(--ease-out) 0.4s infinite;
		pointer-events: none;
	}

	.intro-tip {
		position: relative;
		z-index: 1;
		display: grid;
		justify-items: center;
		gap: 0.55rem;
		max-width: 22rem;
		margin: 0 auto;
		animation: intro-rise 0.6s var(--ease-out) backwards;
	}

	/* The watermark: the word's first letter, huge and faint, behind the text. */
	.intro-tip :global(.tip-mark) {
		position: absolute;
		top: 50%;
		left: 50%;
		z-index: -1;
		translate: -50% -54%;
		font-family: var(--serif);
		font-size: 15rem;
		font-weight: 700;
		line-height: 1;
		color: rgba(201, 104, 59, 0.08);
		pointer-events: none;
		user-select: none;
	}

	.intro-tip :global(.tip-kind) {
		padding: 0.28rem 0.7rem;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent-ink);
		font-size: 0.66rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		white-space: nowrap;
	}
	.intro-tip :global(.tip-de) {
		margin-top: 0.4rem;
		font-family: var(--serif);
		font-size: clamp(2rem, 1.5rem + 2.2vw, 2.7rem);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: -0.01em;
		color: var(--heading);
		/* Sized so each word fits a line (see tipHtml): a phrase may wrap
		   between its words, a word is never broken in the middle. */
		overflow-wrap: normal;
		word-break: keep-all;
		text-wrap: balance;
	}
	.intro-tip :global(.tip-de.long) {
		font-size: clamp(1.7rem, 1.3rem + 1.6vw, 2.3rem);
	}
	.intro-tip :global(.tip-de.xlong) {
		font-size: clamp(1.45rem, 1.15rem + 1.3vw, 2rem);
	}
	.intro-tip :global(.tip-de.phrase) {
		font-size: clamp(1.4rem, 1.15rem + 1.2vw, 1.95rem);
		line-height: 1.12;
	}

	/* A short card (a small phone): everything steps down to fit its height. */
	@container intro (max-height: 380px) {
		.intro-tip {
			gap: 0.3rem;
		}
		.intro-tip :global(.tip-mark) {
			font-size: 9rem;
		}
		.intro-tip :global(.tip-kind) {
			padding: 0.18rem 0.55rem;
			font-size: 0.6rem;
		}
		.intro-tip :global(.tip-de) {
			margin-top: 0.15rem;
			font-size: 1.75rem;
		}
		.intro-tip :global(.tip-de.long) {
			font-size: 1.55rem;
		}
		.intro-tip :global(.tip-de.xlong) {
			font-size: 1.35rem;
		}
		.intro-tip :global(.tip-de.phrase) {
			font-size: 1.3rem;
		}
		.intro-tip :global(.tip-literal) {
			font-size: 1rem;
		}
		.intro-tip :global(.tip-en) {
			padding-top: 0.35rem;
			font-size: 0.88rem;
			line-height: 1.4;
		}
		.intro-tip :global(.tip-fact) {
			margin-top: 0.2rem;
			font-size: 1.1rem;
			line-height: 1.3;
		}
		.intro-foot {
			bottom: 0.7rem;
		}
	}
	/* The literal reading, then the real meaning under a short rule. */
	.intro-tip :global(.tip-literal) {
		font-family: var(--serif);
		font-size: var(--step-1);
		font-style: italic;
		color: var(--accent-ink);
	}
	.intro-tip :global(.tip-literal)::before {
		content: '„';
	}
	.intro-tip :global(.tip-literal)::after {
		content: '“';
	}
	.intro-tip :global(.tip-en) {
		max-width: 18rem;
		padding-top: 0.6rem;
		border-top: 1px solid var(--line-strong);
		font-size: var(--step-0);
		line-height: 1.5;
		color: var(--ink);
	}
	.intro-tip :global(.tip-fact) {
		margin-top: 0.4rem;
		font-family: var(--serif);
		font-size: clamp(1.2rem, 1rem + 1.1vw, 1.6rem);
		line-height: 1.3;
		color: var(--heading);
		text-wrap: balance;
	}

	/* The card can be dragged: away once the deck is ready, a little before. */
	.card.intro {
		touch-action: pan-y;
		user-select: none;
		cursor: grab;
		transition: transform 320ms var(--ease-out);
	}
	.card.intro.dragging {
		transition: none;
		cursor: grabbing;
	}
	/* Leaves like any played card (see .card.leaving). */
	.card.intro.leaving {
		transition: transform var(--slow) cubic-bezier(0.3, 0.6, 0.5, 1), opacity var(--slow) var(--ease-out);
		opacity: 0;
		pointer-events: none;
	}

	/* Kept: a small mark in the corner, and the bar holds still. */
	.intro-pin {
		position: absolute;
		top: 0.8rem;
		inset-inline-end: 0.8rem;
		z-index: 2;
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.15rem 0.55rem;
		border-radius: 999px;
		background: var(--navy);
		color: var(--paper);
		font-size: var(--step--2);
		font-weight: 700;
		animation: intro-rise 220ms var(--ease-out) both;
	}
	.card.intro.pinned .intro-bar {
		animation-play-state: paused;
	}

	/* The foot: the little cards riffling, and what is happening. */
	.intro-foot {
		position: absolute;
		bottom: 1.15rem;
		inset-inline-start: 0;
		inset-inline-end: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.55rem;
	}
	.intro-line {
		margin: 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}
	.intro-line span {
		font-weight: 700;
		color: var(--accent-ink);
	}
	.intro-line .en {
		font-weight: 400;
		color: var(--ink-muted);
	}
	/* Ready: the line turns into the way in. */
	.intro-line.ready {
		position: relative;
		z-index: 3;
		padding: 0.35rem 0.9rem;
		border: 1px solid var(--accent);
		border-radius: 999px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		cursor: pointer;
		animation: intro-rise 260ms var(--ease-out) both;
	}
	.intro-line.ready:focus-visible {
		outline: 3px solid var(--accent);
		outline-offset: 2px;
	}

	/* Three little cards, in the deck's own kind colors, riffling. */
	.intro-fan {
		position: relative;
		width: 1.6rem;
		height: 1.5rem;
	}
	.intro-fan > span {
		position: absolute;
		inset: 0.05rem 0.3rem;
		border-radius: 0.25rem;
		border: 1px solid var(--line-strong);
		background: var(--surface);
		box-shadow: 0 4px 8px -5px rgba(31, 58, 95, 0.55);
		animation: intro-riffle 1.6s var(--ease-out) infinite;
	}
	.intro-fan > span:nth-child(1) {
		--kind: var(--ochre);
		--to: -0.55rem;
		--turn: -16deg;
	}
	.intro-fan > span:nth-child(2) {
		--kind: var(--forest);
		--to: 0rem;
		--turn: 0deg;
		animation-delay: 0.08s;
	}
	.intro-fan > span:nth-child(3) {
		--kind: var(--terracotta);
		--to: 0.55rem;
		--turn: 16deg;
		animation-delay: 0.16s;
	}

	/* The wait, as a thin bar along the bottom edge. */
	.intro-bar {
		position: absolute;
		inset-inline-start: 0;
		bottom: 0;
		height: 3px;
		width: 100%;
		background: var(--accent);
		transform-origin: left;
		animation: intro-fill var(--intro-ms, 4000ms) linear both;
	}

	@keyframes intro-rise {
		from {
			opacity: 0;
			translate: 0 0.6rem;
		}
	}
	@keyframes intro-fill {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}

	@keyframes intro-riffle {
		0%,
		100% {
			transform: translateX(0) rotate(0deg);
		}
		40%,
		60% {
			transform: translateX(var(--to)) rotate(var(--turn));
		}
	}
	@keyframes intro-sweep {
		to {
			transform: translateX(100%);
		}
	}

	/* Calm effects or reduced motion: the same card, standing still. */
	:global(html[data-effects='calm']) .card.intro::after,
	:global(html[data-effects='calm']) .intro-fan > span,
	:global(html[data-effects='calm']) .intro-tip {
		animation: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.card.intro::after,
		.intro-fan > span,
		.intro-tip {
			animation: none;
		}
	}

	.card.empty {
		align-items: center;
		justify-content: center;
		text-align: center;
		color: var(--ink-muted);
		border-top-color: var(--right);
	}

	.card.empty p {
		margin: 0;
	}

	.card.empty strong {
		color: var(--heading);
	}

	/* The two stamps sit in the top corners, tilted like a rubber stamp, and
	   fade in with the drag; past the threshold they go solid. */
	.stamp {
		position: absolute;
		top: 1.4rem;
		padding: 0.25rem 0.7rem;
		border: 3px solid currentColor;
		border-radius: 8px;
		font-size: var(--step-1);
		font-weight: 900;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		line-height: 1.1;
		pointer-events: none;
		transition: transform var(--fast) var(--ease-out);
	}

	/* Physical, like the swipe itself: right means go, in every language. */
	.stamp.no {
		right: 1.4rem;
		color: var(--wrong);
		transform: rotate(12deg);
	}

	.stamp.yes {
		left: 1.4rem;
		color: var(--right);
		transform: rotate(-12deg);
	}

	.stamp.firm {
		transform: rotate(0deg) scale(1.08);
	}

	/* The scene's own cream (its paper is levelled to this color), bleeding
	   to the card's edges; the scene's wide margins absorb the crop. */
	.art-band,
	.type-disc {
		flex: 1 1 0;
		align-self: stretch;
		min-height: 6rem;
		position: relative;
		margin: -1.4rem -1.5rem 0.2rem;
		background: #fbf5e4;
		overflow: hidden;
	}

	/* The card's own layer over everything in the band: its tint and pattern,
	   multiplied, so white paper takes the color and dark lines stay dark. */
	.art-band::after,
	.type-disc::after {
		content: '';
		position: absolute;
		inset: 0;
		background: var(--art-pattern, none), var(--art-tint, transparent);
		mix-blend-mode: multiply;
		pointer-events: none;
	}

	/* The mirror and the framing come from artStyle(). */
	.art {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: var(--art-pos, center 42%);
		/* Scaled about the centre and never below 1, so the scene always
		   covers the whole band whichever way it is flipped. */
		transform: scale(calc(var(--art-zoom, 1) * var(--art-flip, 1)), var(--art-zoom, 1));
		transform-origin: center;
		pointer-events: none;
	}

	.kind-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem;
		align-self: stretch;
		margin: 0;
	}

	.left {
		font-size: 0.72rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.kind-label {
		margin: 0;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--kind);
	}

	/* Without a scene, the band is the exercise type's own tint and icon. */
	.type-disc {
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 2rem;
		background: var(--surface-alt);
		color: var(--ink-muted);
	}

	.type-disc[data-type='reading'] { background: #e6ecf3; color: var(--navy); }
	.type-disc[data-type='fillBlank'] { background: #ebe7f4; color: #55478a; }
	.type-disc[data-type='vocabulary'],
	.type-disc[data-type='suchbild'] { background: #f9e7ee; color: #a33a63; }
	.type-disc[data-type='speakRepeat'] { background: #fbe9e2; color: #b5522a; }
	.type-disc[data-type='speaking'] { background: var(--accent-soft); color: var(--accent-ink); }
	.type-disc[data-type='listening'] { background: #e8efe9; color: var(--forest); }
	.type-disc[data-type='dictation'] { background: #f4eddc; color: var(--ochre-ink); }

	.title {
		margin: 0.35rem 0 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-2);
		font-weight: 700;
		line-height: 1.15;
		color: var(--heading);
		text-wrap: balance;
	}

	.reason {
		margin: 0;
		color: var(--ink-muted);
		line-height: 1.45;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex-wrap: wrap;
		margin: auto 0 0;
	}

	.chip.book {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		background: none;
		border: 1px solid var(--line-strong);
		font-weight: 600;
		color: var(--ink-muted);
		text-decoration: none;
		cursor: pointer;
	}
	.chip.book:hover,
	.chip.book:focus-visible {
		color: var(--ink);
		border-color: var(--accent);
	}

	.chip {
		padding: 0.15rem 0.6rem;
		border-radius: 4px;
		background: var(--surface-alt);
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--ink);
	}

	/* Below the stack: Skip and Let's go, the go button twice as wide. */
	.controls {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: 0.6rem;
		margin: 1.1rem auto 0;
		width: 100%;
	}

	.ctl {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		min-height: 3.25rem;
		padding: 0 1rem;
		border: 1.5px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step-0);
		font-weight: 700;
		cursor: pointer;
		transition:
			transform var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out);
	}

	.ctl.yes {
		border-color: var(--accent-ink);
		background: var(--accent-ink);
		color: #fff;
		box-shadow: 0 12px 26px -14px var(--accent-ink);
	}

	.ctl:hover:not(:disabled) {
		transform: translateY(-2px);
	}

	.ctl.no:hover:not(:disabled) {
		border-color: var(--ink);
	}

	.ctl:active:not(:disabled) {
		transform: scale(0.98);
	}

	.ctl:disabled {
		opacity: 0.35;
		cursor: default;
	}

	/* The way to the full list: a quiet text link under the two buttons. */
	.browse {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		margin: 0.9rem auto 0;
		padding: 0.3rem 0.4rem;
		border: 0;
		background: none;
		color: var(--ink-muted);
		font: inherit;
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: underline;
		text-decoration-color: var(--line-strong);
		text-underline-offset: 3px;
		cursor: pointer;
	}

	.browse:hover {
		color: var(--ink);
		text-decoration-color: currentColor;
	}

	/* The cards behind the top one show as plain paper edges, not strips of
	   their photos and colours. */
	.card:not(.top):not(.intro):not(.empty) {
		border-color: var(--line);
		background: var(--paper-mid);
		box-shadow: none;
	}
	.card:not(.top):not(.intro):not(.empty) > * {
		visibility: hidden;
	}

	/* -- photo cards -------------------------------------------------------- */

	.card.has-photo {
		--look: var(--accent-ink);
		--look-soft: #f7e6dd;
	}
	.card[data-look='listen'] { --look: #1f5fa8; --look-soft: #e6eef8; }
	.card[data-look='speak'] { --look: #3f7d4a; --look-soft: #e7f1e8; }
	.card[data-look='review'] { --look: #8a6412; --look-soft: #f6eedb; }
	.card[data-look='read'] { --look: var(--navy); --look-soft: #e8edf3; }
	.card[data-look='write'] { --look: #6b3f8a; --look-soft: #f0e8f5; }

	/* The photo is the band: no tint or pattern over it. It takes the room the
	   words leave and gives way first, so the card's text is never cut off. */
	.art-band.photo {
		min-height: 3.25rem;
		background: var(--look-soft);
	}
	.art-band.photo::after {
		display: none;
	}
	.art-band.photo .art {
		transform: none;
		object-position: center 55%;
	}

	/* The label says what you will do; the kind row then only counts. */
	.look {
		position: absolute;
		inset-inline-start: 0.75rem;
		top: 0.75rem;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.28rem 0.6rem;
		border-radius: 4px;
		background: var(--look);
		color: #fff;
		font-size: 0.74rem;
		font-weight: 800;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}
	.card.has-photo .kind-label {
		visibility: hidden;
	}
	.card.has-photo.started .look {
		top: 3rem;
	}

	.credit {
		position: absolute;
		inset-inline-start: 40%;
		inset-inline-end: 0.5rem;
		bottom: 0.3rem;
		overflow: hidden;
		font-size: 0.6rem;
		color: rgb(255 255 255 / 0.9);
		text-align: end;
		text-overflow: ellipsis;
		text-shadow: 0 1px 2px rgb(0 0 0 / 0.8);
		white-space: nowrap;
	}

	.preview {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		align-self: stretch;
		margin: 0;
		padding: 0.5rem 0.7rem;
		border-radius: 6px;
		background: var(--look-soft);
		font-size: var(--step--1);
		color: var(--ink);
	}

	.pdot {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		width: 1.8rem;
		height: 1.8rem;
		border-radius: 50%;
		background: var(--look);
		color: #fff;
	}

	.pbar {
		flex: 1;
		height: 7px;
		border-radius: 4px;
		background: var(--surface);
	}

	.pbar span {
		display: block;
		height: 100%;
		border-radius: 4px;
		background: var(--look);
	}

	/* A laptop or desktop: a slightly wider deck, so the taller card keeps a
	   card's proportions. */
	@media (min-width: 48rem) {
		.deck {
			max-width: 32rem;
		}
	}

	@media (max-width: 36rem) {
		.stage {
			/* Still room above for the edges of the cards behind. */
			margin-top: 1.6rem;
			min-height: 16rem;
		}
		.card {
			padding: 1rem 1.1rem 0.9rem;
			gap: 0.4rem;
		}
		.art-band,
		.type-disc {
			margin: -1rem -1.1rem 0.2rem;
		}
		.title {
			font-size: var(--step-1);
		}
		.reason {
			font-size: var(--step--1);
		}
		.stamp {
			top: 1rem;
			font-size: var(--step-0);
		}
		.controls {
			margin-top: 0.8rem;
			gap: 0.5rem;
		}
		.ctl {
			min-height: 3rem;
			padding: 0 0.7rem;
		}
	}
	/* ---- the first-visit swipe coach -----------------------------------
	   A scrim over the top card with a hand sweeping the arc a finger would
	   take. Pointer-transparent, so the very first drag reaches the card
	   underneath and dismisses it. */
	.coach {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		padding: 1rem;
		border-radius: var(--radius);
		background: rgb(27 42 61 / 0.62);
		backdrop-filter: blur(2px);
		pointer-events: none;
		z-index: 5;
		animation: coach-in var(--slow) var(--ease-out) backwards;
	}

	.coach-inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.55rem;
		max-width: 18rem;
		padding: 1.1rem 1.3rem 0.95rem;
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: 0 22px 44px -24px rgb(0 0 0 / 0.75);
		text-align: center;
	}

	.coach-stage {
		position: relative;
		width: 10rem;
		height: 3.4rem;
	}

	.coach-arc {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		color: var(--line-strong, var(--line));
	}

	.coach-hand {
		position: absolute;
		left: 50%;
		top: 0.45rem;
		width: 2.4rem;
		height: 2.4rem;
		margin-left: -1.2rem;
		color: var(--heading);
		filter: drop-shadow(0 4px 8px rgb(0 0 0 / 0.2));
		animation: coach-sweep 3s ease-in-out infinite;
	}

	.coach-title {
		margin: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 700;
		color: var(--heading);
	}

	.coach-ways {
		display: flex;
		gap: 0.4rem;
		margin: 0;
		flex-wrap: wrap;
		justify-content: center;
	}

	.coach-way {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.25rem 0.6rem;
		border-radius: 999px;
		font-size: var(--step--1);
		font-weight: 700;
	}

	.coach-way.skip {
		background: rgb(180 69 47 / 0.12);
		color: var(--wrong);
	}

	.coach-way.go {
		background: rgb(45 90 61 / 0.12);
		color: var(--right);
	}

	.coach-foot {
		margin: 0;
		font-size: var(--step--1);
		color: var(--ink);
		opacity: 0.7;
	}

	@keyframes coach-in {
		from {
			opacity: 0;
		}
	}

	/* The arc: out to the right, back across to the left, home again — with a
	   tilt, so it reads as a hand rather than a sliding sticker. */
	@keyframes coach-sweep {
		0%,
		100% {
			transform: translate(0, 0) rotate(0deg);
			opacity: 1;
		}
		8% {
			transform: translate(0, 0.15rem) rotate(0deg);
		}
		28% {
			transform: translate(2.6rem, -0.5rem) rotate(14deg);
			opacity: 1;
		}
		38% {
			transform: translate(3rem, -0.3rem) rotate(14deg);
			opacity: 0;
		}
		48% {
			transform: translate(0, 0) rotate(0deg);
			opacity: 0;
		}
		56% {
			opacity: 1;
		}
		76% {
			transform: translate(-2.6rem, -0.5rem) rotate(-14deg);
			opacity: 1;
		}
		86% {
			transform: translate(-3rem, -0.3rem) rotate(-14deg);
			opacity: 0;
		}
		94% {
			transform: translate(0, 0) rotate(0deg);
			opacity: 0;
		}
	}

	/* Calm effects and reduced motion: the same words, standing still. */
	:global(html[data-effects='calm']) .coach,
	:global(html[data-effects='calm']) .coach-hand {
		animation: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.coach,
		.coach-hand {
			animation: none;
		}
	}

	/* ---- the story card: the one card in the hand that is an EVENT -------
	   A night card: ink-navy, a breathing golden glow, and a slow torch beam
	   sweeping the scene — the episode's own flashlight. All motion is
	   switched off for calm effects and reduced motion. */
	.card[data-kind='story'] {
		background: linear-gradient(170deg, #24415f 0%, var(--navy) 55%, #16293f 100%);
		border-color: var(--ochre);
		animation: story-glow 3.2s ease-in-out infinite;
	}
	@keyframes story-glow {
		0%,
		100% {
			box-shadow:
				0 10px 28px rgb(0 0 0 / 0.28),
				0 0 0 1px rgb(217 164 65 / 0.55),
				0 0 18px rgb(217 164 65 / 0.3);
		}
		50% {
			box-shadow:
				0 10px 28px rgb(0 0 0 / 0.28),
				0 0 0 1px rgb(217 164 65 / 0.9),
				0 0 34px rgb(217 164 65 / 0.55);
		}
	}
	/* The torch beam: a soft diagonal bar of warm light crossing the scene. */
	.card[data-kind='story'] .art-band::before {
		content: '';
		position: absolute;
		inset: -20%;
		background: linear-gradient(
			105deg,
			transparent 38%,
			rgb(255 232 170 / 0.5) 48%,
			rgb(255 244 210 / 0.75) 50%,
			rgb(255 232 170 / 0.5) 52%,
			transparent 62%
		);
		mix-blend-mode: soft-light;
		transform: translateX(-70%);
		animation: story-torch 5.5s ease-in-out infinite;
		pointer-events: none;
		z-index: 1;
	}
	@keyframes story-torch {
		0%,
		12% {
			transform: translateX(-70%);
		}
		55%,
		68% {
			transform: translateX(70%);
		}
		100% {
			transform: translateX(-70%);
		}
	}
	/* Night typography: warm light on dark paper. */
	.card[data-kind='story'] .kind-label {
		color: var(--ochre-ink);
		letter-spacing: 0.1em;
	}
	.card[data-kind='story'] .kind-label::before {
		content: '✦ ';
	}
	.card[data-kind='story'] .kind-row .left,
	.card[data-kind='story'] .reason {
		color: #c6d2e0;
	}
	.card[data-kind='story'] .title {
		color: #fbf8f3;
	}
	.card[data-kind='story'] .meta .chip {
		color: #fbf8f3;
		border-color: rgb(251 248 243 / 0.35);
		background: rgb(251 248 243 / 0.08);
	}
	.card[data-kind='story'] .stamp.yes {
		color: var(--ochre-ink);
		border-color: var(--ochre);
	}
	/* Calm effects / reduced motion: the night card stays, the motion goes. */
	:global(html[data-effects='calm']) .card[data-kind='story'],
	:global(html[data-effects='calm']) .card[data-kind='story'] .art-band::before {
		animation: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.card[data-kind='story'],
		.card[data-kind='story'] .art-band::before {
			animation: none;
		}
	}
	/* ---- the play card: "Ja oder Nein?", a sky in a card ------------------- */
	.card[data-kind='play'] {
		--kind: #7c3aed;
		border-top-color: transparent;
		background:
			linear-gradient(var(--surface), var(--surface)) padding-box,
			linear-gradient(120deg, #ff4d6d, #ffb347, #38d39f, #4cc9f0, #7c3aed, #ff4d6d) border-box;
		border: 1px solid transparent;
	}

	/* The play card's band: the game's sky in miniature. */
	.play-sky {
		display: block;
		min-height: 11rem;
		background: #1b1035;
		color: #fff;
	}

	.play-sky::after {
		/* No paper tint here: the colors are the point. */
		background: none;
	}

	.play-sky .blob {
		position: absolute;
		width: 16rem;
		height: 16rem;
		border-radius: 50%;
		filter: blur(26px);
		opacity: 0.9;
		mix-blend-mode: screen;
		animation: play-drift 9s ease-in-out infinite alternate;
	}

	.play-sky .blob.a {
		top: -6rem;
		inset-inline-start: -4rem;
		background: radial-gradient(circle, #ff4d6d, transparent 65%);
	}

	.play-sky .blob.b {
		inset-inline-end: -5rem;
		top: -3rem;
		background: radial-gradient(circle, #4cc9f0, transparent 65%);
		animation-duration: 11s;
		animation-delay: -4s;
	}

	.play-sky .blob.c {
		inset-inline-start: 30%;
		bottom: -9rem;
		background: radial-gradient(circle, #ffb347, transparent 65%);
		animation-duration: 13s;
		animation-delay: -7s;
	}

	@keyframes play-drift {
		to {
			transform: translate(2.5rem, 1.5rem) scale(1.2);
		}
	}

	.play-sky .pstamp {
		position: absolute;
		top: 1.3rem;
		padding: 0.15rem 0.6rem;
		border: 3px solid currentColor;
		border-radius: 8px;
		background: rgb(255 255 255 / 0.9);
		font-size: var(--step-1);
		font-weight: 900;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		line-height: 1.1;
	}

	.play-sky .pstamp.nein {
		inset-inline-start: 1.2rem;
		color: var(--wrong);
		transform: rotate(-12deg);
	}

	.play-sky .pstamp.ja {
		inset-inline-end: 1.2rem;
		color: var(--right);
		transform: rotate(12deg);
	}

	.play-sky .oder {
		position: absolute;
		left: 50%;
		top: 1.5rem;
		transform: translateX(-50%) rotate(-4deg);
		font-family: var(--font-display, inherit);
		font-size: var(--step-2);
		font-weight: 700;
		font-style: italic;
		color: #fff;
		text-shadow: 0 2px 12px rgb(0 0 0 / 0.5);
	}

	.play-sky .hand {
		position: absolute;
		left: 50%;
		bottom: 1.1rem;
		transform: translateX(-50%);
		color: #fff;
		filter: drop-shadow(0 2px 8px rgb(0 0 0 / 0.5));
		animation: play-wave 1.6s ease-in-out infinite;
	}

	@keyframes play-wave {
		0%,
		100% {
			transform: translateX(-50%) rotate(-10deg);
		}
		50% {
			transform: translateX(-50%) rotate(10deg);
		}
	}

	.play-sky .emo {
		position: absolute;
		font-size: 1.6rem;
		filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.4));
		animation: play-float 4s ease-in-out infinite;
	}

	.play-sky .e1 {
		inset-inline-start: 8%;
		bottom: 22%;
	}
	.play-sky .e2 {
		inset-inline-start: 24%;
		bottom: 8%;
		animation-delay: -1s;
	}
	.play-sky .e3 {
		inset-inline-end: 8%;
		bottom: 24%;
		animation-delay: -2s;
	}
	.play-sky .e4 {
		inset-inline-end: 24%;
		bottom: 8%;
		animation-delay: -3s;
	}
	.play-sky .e5 {
		inset-inline-start: 44%;
		top: 44%;
		animation-delay: -1.5s;
	}
	.play-sky .e6 {
		inset-inline-end: 40%;
		top: 38%;
		font-size: 1.1rem;
		animation-delay: -2.5s;
	}

	@keyframes play-float {
		50% {
			transform: translateY(-6px) rotate(6deg);
		}
	}

	:global(html[data-effects='calm']) .play-sky .blob,
	:global(html[data-effects='calm']) .play-sky .hand,
	:global(html[data-effects='calm']) .play-sky .emo {
		animation: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.play-sky .blob,
		.play-sky .hand,
		.play-sky .emo {
			animation: none;
		}
	}

	.card[data-kind='play'] .kind-label::before {
		content: '✨ ';
	}

	/* ---- the check card: "Your level", word chips on green paper ----------- */
	.card[data-kind='check'] {
		--kind: var(--forest);
	}

	.wort-band {
		display: flex;
		flex-direction: column;
		gap: 3px;
		align-items: center;
		justify-content: flex-end;
		min-height: 9.5rem;
		padding: 1rem;
		background: #f1ede4;
	}

	.wort-band::after {
		background: none;
	}

	.wrow {
		display: flex;
		gap: 2px;
	}

	.wsq {
		display: grid;
		place-items: center;
		width: 1.5rem;
		height: 1.6rem;
		border-radius: 5px;
		background: var(--navy);
		color: #fff;
		font-weight: 700;
		font-size: 0.78rem;
		box-shadow: inset 0 -2px 0 rgb(0 0 0 / 0.18);
	}

	.wsq.terra {
		background: var(--terracotta);
	}

	.wsq.forest {
		background: var(--forest);
	}

	.wsq.ochre {
		background: var(--ochre);
	}

	.wrow.gold .wsq {
		background: var(--ochre);
		box-shadow:
			inset 0 -2px 0 rgb(0 0 0 / 0.18),
			0 0 0 1.5px #fff6dd;
	}

	.check-band {
		display: flex;
		flex-wrap: wrap;
		align-content: center;
		justify-content: center;
		gap: 0.45rem;
		min-height: 9.5rem;
		padding: 1rem;
		background: #e8efe9;
	}

	.check-band::after {
		background: none;
	}

	.wchip {
		position: relative;
		z-index: 1;
		padding: 0.3rem 0.75rem;
		border: 1.5px solid color-mix(in srgb, var(--forest) 45%, transparent);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
		font-size: var(--step--1);
		font-weight: 600;
		white-space: nowrap;
	}

	.wchip.on {
		border-color: var(--forest);
		background: var(--forest);
		color: #fff;
	}

	.wchip.on::before {
		content: '✓ ';
	}

	/* The made-up one, struck through: the card's own joke on the rule. */
	.wchip.fake {
		color: var(--ink-muted);
		text-decoration: line-through wavy var(--accent);
	}

	.card[data-kind='check'] .kind-label::before {
		content: '📏 ';
	}

	.card[data-kind='check'] .stamp.yes {
		color: var(--forest);
	}

	.card[data-kind='play'] .stamp.yes {
		color: #7c3aed;
	}

</style>
