<script lang="ts">
	import BookChip from './BookChip.svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import { t } from '$lib/i18n/t';
	import type { QuestionRef } from '$lib/domain/forum';
	// The flashcard deck. A real card: English on the front, and whatever the
	// mode — pick it from four, or write the German — the answer is revealed by
	// turning the card over. The medal ladder: a run passed in the matching
	// game (quiz/PairWarmup, eight words of one topic) earns bronze, choosing
	// silver, writing it with its article gold. Flipping a card and rating
	// yourself ("Remember") is practice beside the ladder: it counts no medal,
	// since only the learner knows whether they knew it. The back carries the
	// German with its article coloured by gender, the plural, the audio and
	// the verdict. A new card is dealt from a stack behind the current one.
	//
	// Progress is three things: the run (RUN_LENGTH cards; finishing one marks
	// the deck done, as a fill-in does, and LADDER_PASS right on one step in
	// it earns that step's medal), the streak behind the praise, and a
	// per-word record in the vocab store, from which "to repeat" draws.
	import Burst from '../Burst.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import SpeakButton from '../SpeakButton.svelte';
	import SayIt from '../SayIt.svelte';
	import { checkWritten, chooseOptions, clearsNeeded, fullForm, genderRule, isWeak, matchBoard } from '$lib/domain/flashcards';
	import { GENDER_COLORS } from '$lib/domain/gender';
	import { ARTICLE_GENDERS, learning } from '$lib/domain/learning';
	import { forSpeech } from '$lib/domain/spoken';
	import { sayAnswer } from '$lib/services/sayAnswer';
	import { drawFromShuffleBag } from '$lib/domain/shuffleBag';
	import { bumpOn, celebrate, react, shakeOn } from '$lib/motion/fx.svelte';
	import { LadderRun, type ClimbOffer } from '$lib/state/ladderRun.svelte';
	import MedalLadder from './MedalLadder.svelte';
	import RunSummary from './RunSummary.svelte';
	import FixStrip from './FixStrip.svelte';
	import { FixRound } from '$lib/state/fixRound.svelte';
	import RunTracker from './RunTracker.svelte';
	import PairWarmup from './PairWarmup.svelte';
	import { RUN_LENGTH, runPassed, STREAK_LAP_SIZE } from '$lib/domain/progress';
	import { MIN_SHOW, progress } from '$lib/state/progress.svelte';
	import { clearSpot, loadSpot, saveSpot } from '$lib/state/resume';
	import { announce } from '$lib/a11y.svelte';
	import { tick } from 'svelte';
	import { vocab } from '$lib/state/vocab.svelte';
	import { untrack } from 'svelte';
	import type { VocabCard, VocabularyQuiz } from '$lib/content/types';

	let {
		quiz,
		courseId,
		locale,
		onRunFinished,
		focusWord = null,
		onQuestion,
		onTryAgain,
		onClimbOffer,
		onFixed,
		onLearn,
		onFixing
	}: {
		quiz: VocabularyQuiz;
		courseId: string;
		locale: string;
		/** A run of RUN_LENGTH cards is over — the deck counts as done. */
		onRunFinished: (passed: boolean, right: number, total: number) => void;
		/** A source quiz id: start the deck on that quiz's words only. */
		focusWord?: string | null;
		/** The card on screen, for "Report a problem". */
		onQuestion?: (q: QuestionRef | null) => void;
		/** Starts a fresh run, as the finish bar's "Try again" does. */
		onTryAgain?: () => void;
		/** A finished run's next medal, for the finish bar's "Try for silver". */
		onClimbOffer?: (offer: ClimbOffer | null) => void;
		/** A fix round fixed every mistake of a 6–7 run: the deck now has its tick. */
		onFixed?: () => void;
		/** Opens the exercise's notes, for a run with too many mistakes to fix. */
		onLearn?: () => void;
		/** A fix round started (true) or ended (false): the page folds its finish bar meanwhile. */
		onFixing?: (on: boolean) => void;
	} = $props();

	const german = untrack(() => learning(locale).code === 'de');
	const taughtUi = untrack(() => learning(locale).ui);
	type Mode = 'write' | 'choose' | 'flip' | 'match';
	/** The ladder, easiest first: the step's index is its medal's. */
	const STEPS: { id: Mode; label: string; hint: string }[] = [
		{ id: 'match', label: t('Match'), hint: taughtUi?.matchHint ?? t('match each German word to its meaning.') },
		{ id: 'choose', label: t('Choose'), hint: taughtUi?.chooseHint ?? t('pick the German from four.') },
		{ id: 'write', label: t('Write'), hint: t('write the article and the noun yourself.') }
	];

	const ARTICLE_GENDER = ARTICLE_GENDERS;

	/** The medal ladder: the step in play, its record, and this run's count per step. */
	const run = new LadderRun(untrack(() => quiz.storageKeyPrefix), STEPS);
	/** Flip-and-rate practice, beside the ladder: on, it is the mode, and counts nothing. */
	let flipping = $state(false);
	const mode = $derived<Mode>(flipping ? 'flip' : STEPS[run.step].id);
	/** Right answers in a row, across runs: what the praise counts. */
	let streak = $state(0);
	let weakOnly = $state(false);
	/** One exercise's words only, or null for the whole deck. */
	let sourceOnly = $state<string | null>(null);
	/**
	 * A run on the repeat list, or on one exercise's words, practises a
	 * handful of words: the medals are for the whole deck, so it counts none.
	 */
	const counting = $derived(!weakOnly && !sourceOnly && !flipping);

	// The page learns the "?from=" scope after mount; take it when it arrives.
	// The learner can widen the scope again from the card.
	$effect(() => {
		const wanted = focusWord;
		if (wanted && wanted !== untrack(() => sourceOnly)) {
			sourceOnly = wanted;
			if (untrack(() => started)) next();
		}
	});

	/** The cards in play: the whole deck, one quiz's words, or the weak ones. */
	const pool = $derived.by(() => {
		let cards: readonly VocabCard[] = quiz.cards;
		if (sourceOnly) cards = cards.filter((c) => c.sourceQuizId === sourceOnly);
		if (weakOnly) cards = vocab.weakCards(courseId, cards);
		return cards.length ? cards : quiz.cards;
	});
	const weakCount = $derived(vocab.weakCount(courseId, quiz.cards));

	// A bag per pool, so switching pools restarts the cycle cleanly.
	let bag: VocabCard[] = [];
	let poolKey = '';

	// Raw, not deep state: the shuffle bag compares by identity, and a proxy
	// never equals the pool's own object.
	let current = $state.raw<VocabCard | undefined>(untrack(() => quiz.cards[0]));

	$effect(() => {
		const c = current;
		onQuestion?.(
			c
				? {
						number: quiz.cards.indexOf(c) + 1,
						total: quiz.cards.length,
						text: `${c.article ? `${c.article} ` : ''}${c.de} — ${c.en}`
					}
				: null
		);
	});
	/** Bumped on every deal, so the card element is re-created and animates in. */
	let dealt = $state(0);
	let answer = $state('');
	let options = $state<string[]>([]);
	/** Flip mode: the learner turned the card and has yet to rate it. */
	let peeking = $state(false);
	let verdict = $state<'right' | 'wrong' | null>(null);
	/** Set when a noun was right but the article was left off. */
	let missingArticle = $state(false);
	let chosen = $state<string | null>(null);
	/** The answer card, for the praise to rise from; `missKey` shakes it. */
	let cardEl = $state<HTMLElement>();
	let missKey = $state(0);
	/**
	 * How this answer moved the word on the repeat list, for the card's back:
	 * a step toward clearing it, cleared, or put on the list by a miss.
	 */
	let repeatNote = $state<
		{ kind: 'step'; streak: number; need: number } | { kind: 'cleared' } | { kind: 'added'; need: number } | null
	>(null);
	/** The last weak word was just cleared while repeating: back to the whole deck. */
	let allClear = false;
	// The run on the step in play — each step keeps its own: cards answered
	// (the bar), how many right, the longest streak inside it, and the words
	// missed.
	const results = $derived(run.current.results);
	const answered = $derived(results.length);
	const right = $derived(results.filter((r) => r === 'right').length);
	const bestInRun = $derived(run.current.bestInRun);
	const missed = $derived(run.current.missed);
	let runDone = $state(false);
	type Spot = LadderRun['saved'];
	let burst = $state(0);
	let burstSize = $state(12);
	let inputEl = $state<HTMLInputElement | null>(null);
	/** The back of the card: where focus goes once it turns over. */
	let backEl = $state<HTMLElement | null>(null);
	/** Cards missed this run, replayed before the run moves on. */
	let retry: VocabCard[] = [];
	/** The fix round (domain/fixRound): the run's missed cards, once more. */
	const fix = new FixRound<VocabCard>({
		quizId: () => quiz.id,
		prefix: () => quiz.storageKeyPrefix,
		onFixed: () => onFixed?.()
	});
	$effect(() => onFixing?.(fix.active));
	let sinceRetry = 0;
	let timers: ReturnType<typeof setTimeout>[] = [];

	const locked = $derived(verdict !== null);
	/** The card shows its back: answered, or turned over to peek. */
	const revealed = $derived(locked || peeking);
	const target = $derived(current ? fullForm(current) : '');
	const gender = $derived(current?.article ? ARTICLE_GENDER[current.article] : undefined);
	/** The ending rule the noun falls under, shown with the correction on a miss. */
	const rule = $derived(current ? genderRule(current) : null);
	const ruleColor = $derived(rule ? GENDER_COLORS[ARTICLE_GENDER[rule.article]] : undefined);

	function clearTimers() {
		for (const t of timers) clearTimeout(t);
		timers = [];
	}

	function wait(ms: number) {
		return new Promise<void>((resolve) => {
			timers.push(setTimeout(resolve, ms));
		});
	}

	function next() {
		if (allClear) {
			allClear = false;
			weakOnly = false;
		}
		const key = `${sourceOnly ?? ''}|${weakOnly}`;
		if (key !== poolKey) {
			poolKey = key;
			bag = [];
			retry = [];
		}
		if (mode === 'match') return newBoard();
		// A missed card comes back after three others, so the correction is
		// still fresh but not the very next thing on screen.
		let card: VocabCard;
		// The bag may have just dealt the card that is due; wait one more turn.
		if (retry.length && sinceRetry >= 3 && retry[0] !== current) {
			card = retry.shift()!;
			sinceRetry = 0;
		} else {
			card = drawFromShuffleBag(bag, pool, { avoidRepeat: current });
			sinceRetry++;
		}
		pose(card);
	}

	/** Deals `card` face up, with a clean answer. */
	function pose(card: VocabCard) {
		current = card;
		dealt += 1;
		answer = '';
		chosen = null;
		peeking = false;
		verdict = null;
		missingArticle = false;
		repeatNote = null;
		options = mode === 'choose' ? chooseOptions(card, quiz.cards) : [];
	}

	// The front goes inert when the card turns; focus that was on it (the
	// field, an option, "Turn the card") follows the card to its back.
	$effect(() => {
		if (!revealed) return;
		void tick().then(() => {
			const active = document.activeElement;
			if (backEl && (!active || active === document.body || !backEl.contains(active))) {
				backEl.focus({ preventScroll: true });
			}
		});
	});

	// Focus lands on the fresh field once the new card element exists.
	$effect(() => {
		dealt;
		if (mode === 'write' && !locked) inputEl?.focus();
	});

	let started = $state(false);
	$effect(() => {
		if (!untrack(() => started)) {
			started = true;
			(async () => {
				await vocab.load(courseId);
				streak = (await progress.statsFor(quiz.storageKeyPrefix)).streak;
				await run.open();
				run.restore(await loadSpot<Spot>(quiz.storageKeyPrefix));
				// The matching game always starts on a fresh board: a saved bronze
				// run (from before Match was bronze, or a board left half done)
				// starts over.
				run.runs = run.runs.map((r, i) => (i === 0 ? { results: [], counted: 0, bestInRun: 0, missed: [] } : r));
				next();
			})();
		}
		return () => {
			closed = true;
			clearTimers();
		};
	});

	/** The matching game's cards, and a counter that deals a fresh board. */
	let board = $state.raw<VocabCard[]>([]);
	let boardKey = $state(0);
	const pairs = $derived(board.map((c) => ({ id: fullForm(c), en: c.en, de: fullForm(c) })));
	function newBoard() {
		board = matchBoard(pool);
		boardKey += 1;
	}

	/**
	 * A try in the matching game is one answer on the run, as a card is: right
	 * or wrong, ten to a run, recorded on the word picked first. Returns false
	 * once the run is over.
	 */
	function matchTry(id: string, correct: boolean): boolean {
		if (runDone) return false;
		const card = board.find((c) => fullForm(c) === id);
		if (card) void vocab.record(courseId, card, correct, 'match', quiz.id);
		streak = correct ? streak + 1 : 0;
		// The run's bar moves now (the answer is logged before its first await),
		// so quick taps never count past the run's end.
		void run.answer(correct, streak, { counting, miss: card ? `${fullForm(card)} — ${card.en}` : id });
		void progress.recordAnswer(quiz.storageKeyPrefix, correct, card?.kind).then((stats) => (streak = stats.streak));
		saveSpot<Spot>(quiz.storageKeyPrefix, run.saved);
		if (run.current.results.length < RUN_LENGTH) return true;
		// The last pair slides home first; then the summary takes the board.
		timers.push(setTimeout(finishRun, 700));
		return false;
	}

	/** The page was left: an answer still waiting to be said stays quiet. */
	let closed = false;

	/** The run is over: log it, mark the deck done, show the card. */
	function finishRun() {
		runDone = true;
		void progress.recordRun(quiz.storageKeyPrefix, {
			right,
			total: RUN_LENGTH,
			bestStreak: bestInRun
		});
		// This step starts over; the other steps keep their runs.
		const left = run.afterFinish();
		if (left) saveSpot<Spot>(quiz.storageKeyPrefix, left);
		else clearSpot(quiz.storageKeyPrefix);
		const passed = runPassed(right, RUN_LENGTH);
		// A run resumed after a reload knows its earlier misses only by their words.
		// The matching game has no cards to fix.
		if (mode !== 'match') fix.finish(right, RUN_LENGTH, missed.flatMap((w) => quiz.cards.filter((c) => fullForm(c) === w).slice(0, 1)), run.step);
		onRunFinished(passed, right, RUN_LENGTH);
		announce(
			t('Run finished: {right} of {n} right — {result}. Your streak is {streak}.', { right, n: RUN_LENGTH, result: passed ? t('exercise done') : t('not this time'), streak })
		);
	}


	function setMode(m: Mode) {
		if ((m === mode && !flipping) || locked) return;
		flipping = false;
		run.setStep(STEPS.findIndex((s) => s.id === m));
		if (m === 'match') newBoard();
		else if (current) options = m === 'choose' ? chooseOptions(current, quiz.cards) : [];
		peeking = false;
		answer = '';
		chosen = null;
	}

	/** "Try for silver/gold": a fresh run, one step up the ladder. */
	function climb(to: number) {
		run.climb(to);
		onTryAgain?.();
	}

	// A finished run tells the page which medal is next, so its finish bar
	// offers that instead of the same step again.
	$effect(() => onClimbOffer?.(runDone ? run.offer(onTryAgain) : null));

	/** Flip-and-rate practice on or off; off goes back to the ladder's step. */
	function toggleFlip() {
		if (locked || runDone) return;
		flipping = !flipping;
		// Practice and the step's run never share a bar.
		run.runs = run.runs.map((r, i) => (i === run.step ? { results: [], counted: 0, bestInRun: 0, missed: [] } : r));
		peeking = false;
		answer = '';
		chosen = null;
		next();
	}

	function toggleWeak() {
		// Not after the run: a fix round deals its own cards.
		if (locked || runDone) return;
		weakOnly = !weakOnly;
		next();
	}

	function clearSource() {
		if (locked || runDone) return;
		sourceOnly = null;
		next();
	}

	/** Every mode ends here: record, turn the card, then deal the next one. */
	async function settle(correct: boolean) {
		if (!current) return;
		verdict = correct ? 'right' : 'wrong';
		const card = current;
		const wasWeak = isWeak(vocab.recordFor(courseId, card));
		const word = await vocab.record(courseId, card, correct, mode, quiz.id);
		if (!correct) repeatNote = { kind: 'added', need: clearsNeeded(word) };
		else if (wasWeak && !isWeak(word)) repeatNote = { kind: 'cleared' };
		else if (wasWeak) repeatNote = { kind: 'step', streak: word.streak, need: clearsNeeded(word) };
		// Repeating, and that was the last one: celebrate, and the next deal
		// goes back to the whole deck.
		if (weakOnly && correct && vocab.weakCount(courseId, quiz.cards) === 0) {
			allClear = true;
			celebrate('Alles wiederholt!');
		}
		// The plain streak and history run as before, for the praise, the stats
		// and the weak spots; the medal is the ladder's, so its `earned` is
		// not used here.
		const stats = await progress.recordAnswer(quiz.storageKeyPrefix, correct, card.kind);
		streak = stats.streak;
		const lapCompleted = correct && streak > 0 && streak % STREAK_LAP_SIZE === 0;
		// The ladder: the LADDER_PASSth right answer on this step in this run
		// passes it — certain now, whatever the last cards do — and a step
		// passed for the first time earns its medal, celebrated there and then.
		const medalWon = fix.active ? null : await run.answer(correct, streak, { counting, miss: target });
		const typed = correct ? undefined : (answer.trim() || chosen || undefined);
		if (fix.active) fix.answer(correct, typed);
		else if (!correct) fix.noteMiss(card, typed, run.step);
		react(correct, cardEl, streak);
		// Then the voice says the word on the back, right or wrong, while the
		// card shows its picture: sound, picture and word together.
		const said = sayAnswer(forSpeech(target), locale, () => !closed && current === card);
		if (!correct) missKey += 1;
		if (!fix.active) saveSpot<Spot>(quiz.storageKeyPrefix, run.saved);
		if (correct) {
			burstSize = lapCompleted ? 30 : 12;
			burst += 1;
		} else if (!fix.active) {
			retry.push(card);
		}
		// One announcement per answer: a second call replaces the first, so the
		// medal — a stamp and a fanfare the effects layer hides — is said here.
		const medal = medalWon ? run.announcement(medalWon) : '';
		announce([
			{ text: correct ? t('Correct.') : t('Not quite. It is:') },
			{ text: target, lang: locale },
			...(medal ? [{ text: medal }] : [])
		]);

		// The back stays up long enough to read; a miss earns a longer look.
		// Enter deals the next card straight away — once the card has turned,
		// so a miss is at least seen.
		// The run's last card moves on to the summary instead of a new deal.
		const moveOn = () => {
			skip = null;
			held = false;
			clearTimers();
			if (fix.active) void advanceFix();
			else if (answered >= RUN_LENGTH) finishRun();
			else next();
		};
		// A miss waits for Next by default (Settings can turn that off).
		const pause = progress.pauseFor(correct ? 'right' : 'wrong');
		held = pause === null;
		if (correct) wait(MIN_SHOW).then(() => (skip ??= moveOn));
		else await wait(600).then(() => (skip = moveOn));
		if (pause === null) {
			skip ??= moveOn;
			return;
		}
		await wait(pause + (correct ? 500 : 800));
		// Never cut the spoken answer off.
		await said;
		if (skip === moveOn) moveOn();
	}

	function startFix() {
		const first = fix.start();
		if (first) pose(first);
	}

	async function advanceFix() {
		const nextCard = await fix.advance();
		if (nextCard) pose(nextCard);
	}

	/** Set while an answered card is on show: deals the next one now. */
	let skip = $state<(() => void) | null>(null);
	/** The answered card waits for Next ("Wait for me", or a miss): show the button. */
	let held = $state(false);

	function onWindowKey(event: KeyboardEvent) {
		if (event.key !== 'Enter' || event.repeat || !locked || !skip) return;
		event.preventDefault();
		skip();
	}

	function submitWritten() {
		if (!current || locked || !answer.trim()) return;
		const result = checkWritten(answer, current, progress.relaxedCorrection);
		missingArticle = result.missingArticle;
		settle(result.correct);
	}

	function choose(option: string) {
		if (!current || locked) return;
		chosen = option;
		settle(option === target);
	}

	function rate(knew: boolean) {
		if (!current || locked) return;
		settle(knew);
	}

	function onKey(event: KeyboardEvent) {
		if (event.key === 'Enter') submitWritten();
	}

	const fieldSize = $derived(Math.max(answer.length + 1, target.length, 8));
	const kindLabel = $derived(
		current?.kind === 'noun' ? t('Noun · with article') : current?.kind === 'name' ? 'Name' : 'Word'
	);
	/** The card's picture, and whether it asks the question by itself. */
	const picture = $derived(current?.image ? `/img/${current.image}.webp` : null);
	const pictureAlone = $derived(!!picture && !current?.imageHint);
</script>

<svelte:window onkeydown={onWindowKey} />

<div class="controls">
	<MedalLadder
		steps={STEPS}
		record={run.record}
		active={run.step}
		right={run.current.counted}
		{counting}
		disabled={locked || runDone}
		onpick={(i) => setMode(STEPS[i].id)}
	>
		<!-- Flip a card and rate yourself: practice beside the ladder, no medal. -->
		<button
			type="button"
			class="weak"
			aria-pressed={flipping}
			disabled={locked || runDone}
			title={t('turn the card and say whether you knew it.')}
			onclick={toggleFlip}
		>
			<Icon name="cards" size="1.05em" />
			<span class="weak-label">{t('Remember')}</span>
		</button>
		<!-- The words missed and not yet fixed: tap to deal only those. -->
		<button
			type="button"
			class="weak"
			aria-pressed={weakOnly}
			disabled={locked || runDone || (weakCount === 0 && !weakOnly)}
			title={weakCount === 0
				? t('Nothing to repeat — a missed word lands here')
				: weakOnly
					? t('Back to the whole deck')
					: t('Deal only the words you have missed')}
			onclick={toggleWeak}
		>
			<Icon name="repeat" size="1.05em" />
			{#if weakCount === 0 && !weakOnly}
				<span class="weak-label">All clear</span>
			{:else}
				<span class="count tnum" use:bumpOn={weakCount}>{weakCount}</span>
				<span class="weak-label">{weakOnly ? 'repeating' : t('to repeat')}</span>
			{/if}
		</button>
	</MedalLadder>
	<BookChip compact />
</div>

{#if fix.round}
	<FixStrip
		i={fix.round.i}
		n={fix.round.items.length}
		last={current ? (fix.lastTyped.get(current) ?? null) : null}
		{locale}
	/>
{:else}
	<RunTracker
		{results}
		total={RUN_LENGTH}
		{streak}
		best={bestInRun}
		showStreak={false}
	/>
{/if}

{#if sourceOnly}
	<p class="scope">
		{t('Practising the words of one exercise ({n} cards).', { n: pool.length })}
		<button type="button" class="btn-quiet" onclick={clearSource}>{t('Whole level')}</button>
	</p>
{/if}

{#if runDone && !fix.active}
	<RunSummary
		{right}
		total={RUN_LENGTH}
		{bestInRun}
		{streak}
		earned={run.earned}
		medal={run.medal}
		{missed}
		{locale}
		passed={runPassed(right, RUN_LENGTH) || fix.fixed}
		ladder={run.summary(counting, climb)}
		fix={mode === 'match' ? null : fix.summary(startFix, onLearn)}
	/>
{:else if mode === 'match' && board.length && !fix.active}
	{#key boardKey}
		<PairWarmup
			quizId={quiz.id}
			{pairs}
			{locale}
			idea={quiz.help?.hook}
			onTry={matchTry}
			onNext={() => setMode('choose')}
			onLesson={onLearn}
			skipLabel={t('I know these')}
		/>
	{/key}
{:else if current}
	<!-- The stage holds the stack: two decorative cards behind, the live card
	     on top. Re-keying on `dealt` re-creates the live card so it deals in. -->
	<div class="stage" bind:this={cardEl} use:shakeOn={missKey} style="--gender:{gender ? GENDER_COLORS[gender] : 'var(--heading)'}">
		<Burst trigger={burst} count={burstSize} />
		<div class="stack stack-2" aria-hidden="true"></div>
		<div class="stack stack-1" aria-hidden="true"></div>

		{#key dealt}
			<!-- The deal-in animation lives on a wrapper: an animation's final
			     transform would otherwise pin the card and swallow the flip. -->
			<div class="deal">
			<div
				class="flashcard"
				class:pictured={picture}
				class:revealed
				class:right={verdict === 'right'}
				class:wrong={verdict === 'wrong'}
			>
				<!-- Front: the question and the way to answer it. -->
				<div class="face front" aria-hidden={revealed} inert={revealed}>
					<p class="label">{kindLabel}</p>
					{#if picture}
						<!-- An obvious picture asks the question alone; the English
						     stays for screen readers. An ambiguous one keeps it visible. -->
						<img class="picture" src={picture} alt="" width="512" height="512" />
					{/if}
					<p class="prompt" class:hint={picture && !pictureAlone} class:sr-only={pictureAlone}>
						{current.en}
					</p>

					{#if mode === 'write'}
						<p class="answer" lang={locale}>
							<input
								bind:this={inputEl}
								bind:value={answer}
								onkeydown={onKey}
								enterkeyhint="go"
								readonly={locked}
								size={fieldSize}
								lang={locale}
								aria-label={taughtUi?.theWord ?? t('The German word')}
								aria-invalid={verdict === 'wrong' ? 'true' : undefined}
								placeholder={current.kind === 'noun' ? `${learning(locale).articles.join(' / ')} …` : '…'}
								autocomplete="off"
								autocapitalize="off"
								autocorrect="off"
								spellcheck="false"
							/>
							<button type="button" class="go" aria-label={t('Check')} onclick={submitWritten}>
								<Icon name="arrowRight" size="1.1em" />
							</button>
						</p>
						<p class="nudge">
							{current.kind === 'noun' ? (taughtUi?.typeArticle ?? t('Type the article too, then Enter.')) : (taughtUi?.typeIt ?? t('Type the German, then Enter.'))}
						</p>
					{:else if mode === 'choose'}
						<div class="options">
							{#each options as option (option)}
								<button
									type="button"
									class="option"
									disabled={locked}
									lang={locale}
									onclick={() => choose(option)}>{option}</button
								>
							{/each}
						</div>
					{:else}
						<button type="button" class="turn" onclick={() => (peeking = true)}>
							<Icon name="repeat" size="1.1em" />
							{t('Turn the card')}
						</button>
					{/if}
				</div>

				<!-- Back: the German, big, and how it went. -->
				<div
					class="face back"
					aria-hidden={!revealed}
					inert={!revealed}
					tabindex="-1"
					data-focus-target
					bind:this={backEl}
				>
					<p class="label">{current.en}</p>
					{#if picture}
						<img class="picture thumb" src={picture} alt="" width="512" height="512" />
					{/if}
					<p class="word" lang={locale}>
						{#if current.article}<span class="article">{current.article}</span>{/if}
						<span class="de">{current.de}</span>
						<SpeakButton text={forSpeech(target)} {locale} />
						<SayIt compact text={forSpeech(target)} {locale} where="flashcard" />
					</p>
					{#if current.plural}
						<p class="plural" lang={locale}>Plural: <strong>{current.plural}</strong></p>
					{/if}
					{#if current.example}
						<p class="example" lang={locale}>{current.example}</p>
					{/if}
					{#if current.note || current.also?.length}
						<p class="plural" lang={locale}>
							{#if current.note}<strong>{current.note}</strong>{/if}{#if current.note && current.also?.length} · {/if}{#if current.also?.length}also: <strong>{current.also.join(', ')}</strong>{/if}
						</p>
					{/if}

					{#if verdict === 'right'}
						<p class="verdict right"><Icon name="check" size="1.05em" /> {t('Correct')}</p>
					{:else if verdict === 'wrong'}
						<p class="verdict wrong">
							<Icon name="close" size="1.05em" />
							{#if missingArticle}
								Right word — but a noun is learnt with its article.
							{:else if mode === 'write' && answer.trim()}
								You wrote <s lang={locale}>{answer}</s>
							{:else if mode === 'choose' && chosen}
								You chose <s lang={locale}>{chosen}</s>
							{:else}
								{t('Not yet — it comes back in a moment.')}
							{/if}
						</p>
						{#if rule}
							<!-- The ending rule, so the miss teaches the next noun too. -->
							<p class="rule" lang={lang.current}>
								{#if rule.follows}
									Tip: words ending in <strong lang={locale}>-{rule.ending}</strong> are {rule.how}
									<strong lang={locale} style="color:{ruleColor}">{rule.article}</strong>.
								{:else}
									Careful: words ending in <strong lang={locale}>-{rule.ending}</strong> are {rule.how}
									<strong lang={locale} style="color:{ruleColor}">{rule.article}</strong>, but
									<strong lang={locale}>{rule.noun}</strong> {t('is an exception.')}
								{/if}
							</p>
						{/if}
					{/if}
					{#if repeatNote}
						<!-- Where the word stands on the repeat list. -->
						<p class="repeat-note" class:cleared={repeatNote.kind === 'cleared'}>
							{#if repeatNote.kind === 'cleared'}
								<Icon name="check" size="1em" /> Cleared — off your repeat list
							{:else}
								{#if repeatNote.need > 1}
									<span class="repeat-pips" aria-hidden="true">
										{#each { length: repeatNote.need } as _, i (i)}
											<i class:on={repeatNote.kind === 'step' && i < repeatNote.streak}></i>
										{/each}
									</span>
								{/if}
								{#if repeatNote.kind === 'step'}
									{t('{i} of {n}', { i: repeatNote.streak, n: repeatNote.need })} — {repeatNote.need - repeatNote.streak === 1
										? t('one more clears it')
										: t('{n} more clear it', { n: repeatNote.need - repeatNote.streak })}
								{:else if repeatNote.need === 1}
									{t('On your repeat list — get it right once to clear it')}
								{:else}
									{t('On your repeat list — {n} right in a row clear it', { n: repeatNote.need })}
								{/if}
							{/if}
						</p>
					{/if}
					{#if locked && held}
						<button type="button" class="btn next-card" disabled={!skip} onclick={() => skip?.()}>
							{t('Next card')} <Icon name="arrowRight" size="1em" />
						</button>
					{:else if peeking && !locked}
						<div class="rate">
							<button type="button" class="btn rate-no" onclick={() => rate(false)}>
								<Icon name="close" size="1em" /> {t('Didn\'t know it')}
							</button>
							<button type="button" class="btn rate-yes" onclick={() => rate(true)}>
								<Icon name="check" size="1em" /> {t('Knew it')}
							</button>
						</div>
					{/if}
				</div>
			</div>
			</div>
		{/key}
	</div>
{:else}
	<p class="empty">{t('This deck has no cards yet.')}</p>
{/if}

<style>
	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
		margin-bottom: 1.1rem;
	}

	/* "To repeat": the last segment of the mode bar, rounded on the bar's
	   right end as the first step is on its left. The count is said in
	   words beside it — a number with only an icon read as a streak. */
	.weak {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding-block: 0;
		padding-inline: 0.75rem 0.95rem;
		border: 0;
		border-radius: 0;
		border-start-end-radius: 999px;
		border-end-end-radius: 999px;
		background: none;
		white-space: nowrap;
		color: var(--heading);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		cursor: pointer;
		transition:
			background var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			border-color var(--fast) var(--ease-out);
	}

	.weak:hover:not(:disabled) {
		background: var(--surface);
	}

	/* On: the deck is filtered, and the segment says so in terracotta. */
	.weak[aria-pressed='true'] {
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.weak:disabled {
		color: var(--ink-muted);
		opacity: 0.7;
		cursor: default;
	}

	.count {
		min-width: 1.25rem;
		padding: 0.1rem 0.35rem;
		border-radius: 999px;
		background: var(--accent);
		color: #fff;
		font-size: 0.68rem;
		font-weight: 800;
		line-height: 1.1;
		text-align: center;
	}

	.scope {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin: 0 0 0.9rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	/* ── The stage and the stack ─────────────────────────────────────────── */

	.stage {
		position: relative;
		padding: 0 0 1.1rem;
		perspective: 1400px;
	}

	/* Two cards peeking out under the live one: the deck still to come. */
	.stack {
		position: absolute;
		inset: 0 0 1.1rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: 0 6px 18px rgb(31 58 95 / 0.06);
		pointer-events: none;
	}

	.stack-1 {
		transform: translateY(0.45rem) scale(0.985);
	}

	.stack-2 {
		transform: translateY(0.9rem) scale(0.97);
		opacity: 0.75;
	}

	/* ── The card ────────────────────────────────────────────────────────── */

	.deal {
		position: relative;
		animation: deal var(--slow) var(--ease-out) backwards;
	}

	.flashcard {
		position: relative;
		display: grid;
		transform-style: preserve-3d;
		transition: transform var(--slow) var(--ease-out);
	}

	.flashcard.revealed {
		transform: rotateY(180deg);
	}

	@keyframes deal {
		from {
			transform: translateY(1.6rem) rotate(-1.5deg) scale(0.96);
			opacity: 0;
		}
		to {
			transform: translateY(0) rotate(0) scale(1);
			opacity: 1;
		}
	}

	/* Both faces sit in the same grid cell, so the card is as tall as the
	   taller face and never jumps when it turns. */
	.face {
		position: relative;
		grid-area: 1 / 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		/* Tall enough to feel like a card, never taller than the screen allows. */
		min-height: min(22rem, 48dvh);
		padding: 3rem 1.75rem 2.4rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: 0 14px 34px rgb(31 58 95 / 0.12);
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}

	/* The back carries the noun's gender colour as its top edge: it is
	   information, not decoration. The front stays plain like the deck. */
	.back {
		transform: rotateY(180deg);
		border-top: 6px solid var(--gender);
		background:
			radial-gradient(
				120% 90% at 100% 0%,
				color-mix(in srgb, var(--gender) 9%, transparent),
				transparent 60%
			),
			var(--surface);
	}

	.flashcard.right .back {
		border-top-color: var(--right);
	}

	.flashcard.wrong .back {
		border-top-color: var(--wrong);
	}

	.label {
		position: absolute;
		top: 1.25rem;
		inset-inline-start: 1.5rem;
		inset-inline-end: 1.5rem;
		margin: 0;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.back .label {
		color: var(--ink-muted);
		letter-spacing: 0.02em;
		text-transform: none;
		font-size: var(--step--1);
	}

	.prompt {
		margin: 0;
		max-width: none;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-4);
		font-variation-settings: 'opsz' 36;
		font-weight: 600;
		line-height: 1.15;
		color: var(--heading);
	}

	/* ── The picture ─────────────────────────────────────────────────────── */

	/* The generated pictures share the paper background, so they sit on the
	   card without a frame; the corners are rounded in case a theme differs. */
	.picture {
		display: block;
		width: min(17rem, 40dvh, 74vw);
		height: auto;
		margin: 0.4rem 0 0.5rem;
		border-radius: var(--radius-sm);
		user-select: none;
		-webkit-user-drag: none;
	}

	/* The pictures are painted on cream paper (PAPER in tool/gen-images.mjs
	   levels every backdrop to exactly this), so the card takes that colour
	   and the drawing sits on the card instead of in a tile. */
	.pictured .face {
		background: #fbf5e4;
	}

	/* On the back the word is the point; the picture is a reminder. */
	.thumb {
		width: 7rem;
		margin: 0 0 0.2rem;
	}

	/* Under a picture the English is a caption, not the question. */
	.prompt.hint {
		font-size: var(--step-1);
		font-weight: 500;
		color: var(--ink-muted);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
		border: 0;
	}

	/* ── Write mode ──────────────────────────────────────────────────────── */

	.answer {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		width: min(100%, 22rem);
		margin: 1.6rem 0 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-2);
		font-weight: 600;
	}

	.answer input {
		flex: 1 1 auto;
		min-width: 0;
		padding: 0.25em 0.5em;
		text-align: center;
		border: 0;
		border-bottom: 2px solid var(--accent);
		border-radius: 6px 6px 0 0;
		background: var(--surface-alt);
		font: inherit;
		font-size: 0.95em;
		color: var(--ink);
		transition: background var(--fast) var(--ease-out);
	}

	.answer input::placeholder {
		color: var(--ink-muted);
		font-weight: 400;
	}

	.answer input:focus {
		outline: none;
		background: var(--accent-soft);
		/* A heavier, darker underline: the tint alone is too faint to find. */
		border-bottom-color: var(--accent-ink);
		box-shadow: inset 0 -2px 0 var(--accent-ink);
	}

	.go {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 auto;
		width: 2.6rem;
		height: 2.6rem;
		border: 0;
		border-radius: 50%;
		background: var(--heading);
		color: var(--paper);
		cursor: pointer;
		transition: transform var(--fast) var(--ease-spring);
	}

	.go:hover {
		transform: scale(1.06);
	}

	.nudge {
		margin: 0.7rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	/* ── Choose mode ─────────────────────────────────────────────────────── */

	.options {
		display: grid;
		gap: 0.55rem;
		width: 100%;
		max-width: 30rem;
		margin-top: 1.6rem;
	}

	@media (min-width: 560px) {
		.options {
			grid-template-columns: 1fr 1fr;
		}
	}

	.option {
		padding: 0.8rem 1rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-1);
		font-weight: 600;
		color: var(--ink);
		text-align: center;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			background var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-spring);
	}

	.option:hover:not(:disabled) {
		border-color: var(--heading);
		background: var(--surface-alt);
		transform: translateY(-1px);
	}

	/* ── Flip mode ───────────────────────────────────────────────────────── */

	.turn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 1.8rem;
		padding: 0.7rem 1.2rem;
		border: 1px dashed var(--line-strong);
		border-radius: 6px;
		background: var(--surface-alt);
		font-weight: 700;
		color: var(--heading);
		cursor: pointer;
		transition: border-color var(--fast) var(--ease-out);
	}

	.turn:hover {
		border-color: var(--heading);
	}

	.next-card {
		margin-top: 1.1rem;
	}

	.rate {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.6rem;
		margin-top: 1.4rem;
	}

	.rate-no {
		background: var(--surface-alt);
		color: var(--ink);
		border: 1px solid var(--line-strong);
	}

	/* ── The back ────────────────────────────────────────────────────────── */

	.word {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: center;
		gap: 0.35em;
		margin: 0;
		max-width: none;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-4);
		font-variation-settings: 'opsz' 36;
		font-weight: 700;
		line-height: 1.1;
		color: var(--heading);
	}

	.article {
		color: var(--gender);
		font-weight: 600;
	}

	.plural {
		margin: 0.5rem 0 0;
		font-size: var(--step-0);
		color: var(--ink-muted);
	}

	.plural strong {
		color: var(--ink);
	}

	/* The word in a sentence from the text it was met in. */
	.example {
		margin: 0.6rem 0 0;
		max-width: 28ch;
		font-size: var(--step-0);
		font-style: italic;
		line-height: 1.35;
		color: var(--ink);
	}

	.verdict {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 0.42rem;
		margin: 1.3rem 0 0;
		font-size: var(--step-0);
		font-weight: 700;
	}

	.verdict.right {
		color: var(--right);
	}

	.verdict.wrong {
		color: var(--wrong);
	}

	.verdict s {
		font-weight: 600;
		opacity: 0.8;
	}

	.empty {
		color: var(--ink-muted);
	}

	.rule {
		margin: 0.45rem 0 0;
		max-width: 26rem;
		font-size: var(--step--1);
		color: var(--ink);
	}

	.repeat-note {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 0.55rem 0 0;
		font-size: var(--step--1);
		font-weight: 600;
		color: var(--accent-ink);
	}

	.repeat-note.cleared {
		color: var(--right);
		font-weight: 700;
	}

	.repeat-pips {
		display: inline-flex;
		gap: 3px;
	}

	.repeat-pips i {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		border: 1.5px solid var(--accent);
	}

	.repeat-pips i.on {
		background: var(--accent);
	}

	@media (prefers-reduced-motion: reduce) {
		.deal {
			animation: none;
		}
	}
	@media (max-width: 36rem) {
		.controls {
			flex-wrap: nowrap;
			margin-bottom: 0.5rem;
		}
		/* On a phone the icon and the count say it. */
		.weak-label {
			display: none;
		}
		.weak {
			padding-block: 0;
			padding-inline: 0.5rem 0.7rem;
		}
		.face {
			padding: 2.6rem 1.1rem 1.6rem;
		}
		.prompt,
		.word {
			font-size: var(--step-3);
		}
		.options,
		.answer,
		.turn {
			margin-top: 1.1rem;
		}
	}

	/* One screen, never a scroll — on a phone, or any short window. The card
	   takes exactly the room left under the bar, and the picture is what
	   gives way: it shrinks into whatever height is free, keeping its shape,
	   so the question and the answers always stay in view. */
	@media (max-width: 36rem), (max-height: 760px) {
		.controls,
		.scope {
			flex: none;
		}
		.stage {
			flex: 1 1 auto;
			min-height: 0;
			display: flex;
			flex-direction: column;
		}
		.deal {
			flex: 1 1 auto;
			min-height: 0;
			display: flex;
			flex-direction: column;
		}
		.flashcard {
			flex: 1 1 auto;
			min-height: 0;
			grid-template-rows: minmax(0, 1fr);
		}
		.face {
			min-height: 0;
			padding: 2.3rem 1rem 1.1rem;
		}
		.picture {
			flex: 1 1 0;
			min-height: 4.5rem;
			width: 100%;
			max-width: 17rem;
			max-height: 17rem;
			object-fit: contain;
			margin: 0.2rem 0 0.3rem;
		}
		.thumb {
			flex: 0 1 auto;
			min-height: 3rem;
			width: 100%;
			max-width: 7rem;
			object-fit: contain;
		}
	}

	/* Four answers in two rows of two: half the height of a single column. */
	@media (max-width: 36rem) {
		.options {
			grid-template-columns: 1fr 1fr;
			gap: 0.45rem;
			margin-top: 0.8rem;
		}
		.option {
			padding: 0.65rem 0.4rem;
			font-size: var(--step-0);
		}
	}
</style>
