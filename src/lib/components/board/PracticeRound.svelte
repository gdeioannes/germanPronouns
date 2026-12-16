<script lang="ts">
	// One custom round (domain/practiceRounds): every question once, the missed
	// ones again at the end until they are right, then what came of it. Not the
	// exercise screen: an exercise has runs of ten, three steps and medals, and
	// a round has none of those. The first answer to each question is filed
	// under its own sentence or word, so a mistake got right at first sight
	// leaves the list, and nothing else of the exercise it came from moves.
	// The second go, seconds after seeing the answer, is rehearsal: it is not
	// filed, or every mistake would leave the list at the end of every round.
	import Icon from '$lib/icons/Icon.svelte';
	import GermanText from '$lib/components/GermanText.svelte';
	import EnglishLine from '$lib/components/EnglishLine.svelte';
	import SpeakButton from '$lib/components/SpeakButton.svelte';
	import QuizChoices from '$lib/components/quiz/QuizChoices.svelte';
	import { BLANK, canonicalGapAnswer, gapCount, matchesGaps, splitGapAnswer } from '$lib/domain/answers';
	import { choicesFor, cueParts } from '$lib/domain/fillLadder';
	import { checkWritten, chooseOptions, fullForm, genderRule } from '$lib/domain/flashcards';
	import { courseOfQuiz, hidesEnglish } from '$lib/domain/germanFirst';
	import { labelGloss } from '$lib/domain/labelGloss';
	import { seededRandom } from '$lib/domain/lesson';
	import type { PracticeItem, PracticeRound } from '$lib/domain/practiceRounds';
	import { fillBlankPool, filledSentence, forSpeech, revealedParts } from '$lib/domain/spoken';
	import { answerTileIds, joinTiles, tileBank } from '$lib/domain/tiles';
	import { articleBook } from '$lib/state/learner';
	import { dictionary } from '$lib/state/dictionary.svelte';
	import { MIN_SHOW, progress } from '$lib/state/progress.svelte';
	import { vocab } from '$lib/state/vocab.svelte';
	import { sayAnswer } from '$lib/services/sayAnswer';
	import { announce } from '$lib/a11y.svelte';
	import { freshen } from '$lib/motion';
	import { react, shakeOn } from '$lib/motion/fx.svelte';
	import { explainedInLang, frameText } from '$lib/i18n/content.svelte';
	import { labelLang, t } from '$lib/i18n/t';
	import { lang } from '$lib/i18n/lang.svelte';
	import type { FillBlankQuiz } from '$lib/content/types';
	import { onDestroy, tick, untrack } from 'svelte';

	export interface Outcome {
		item: PracticeItem;
		/** Right the first time it was asked. */
		first: boolean;
	}

	let {
		round,
		courseId,
		locale,
		ondone
	}: {
		round: PracticeRound;
		courseId: string;
		locale: string;
		ondone: (outcomes: Outcome[]) => void;
	} = $props();

	// The page keys this component by round, so the items never change under it.
	const items = untrack(() => round.items);
	let queue = $state.raw<PracticeItem[]>([...items]);
	const current = $derived(queue[0]);
	/** How the first try went, by place in the round. */
	let firsts = $state<(boolean | null)[]>(items.map(() => null));
	let fixed = $state<boolean[]>(items.map(() => false));
	let streak = 0;
	/** The first pass is over: what is left are the misses. */
	const again = $derived(firsts.every((f) => f !== null));

	let verdict = $state<'right' | 'wrong' | null>(null);
	let answers = $state<string[]>(['']);
	let built = $state<number[]>([]);
	let chosen = $state<string | null>(null);
	let note = $state<string | null>(null);
	let whyOpen = $state(false);
	let missKey = $state(0);
	let cardEl = $state<HTMLElement>();
	let inputEls = $state<HTMLInputElement[]>([]);
	let goOn = $state<(() => void) | null>(null);
	const locked = $derived(verdict !== null);

	// -- how the learner answers ----------------------------------------------
	const TYPING = 'practice_typing';
	/** Typed instead of picked: a choice that stays for the next round. */
	let typing = $state(read());
	function read(): boolean {
		try {
			return localStorage.getItem(TYPING) === 'true';
		} catch {
			return false;
		}
	}
	async function setTyping(on: boolean) {
		typing = on;
		answers = new Array(gaps).fill('');
		built = [];
		try {
			localStorage.setItem(TYPING, String(on));
		} catch {
			// Storage blocked: it holds for this round.
		}
		await tick();
		if (on) inputEls[0]?.focus();
	}

	// -- the question ------------------------------------------------------------
	const sentence = $derived(current?.kind === 'sentence' ? current.sentence : null);
	const quiz = $derived(current?.kind === 'sentence' ? current.quiz : null);
	const card = $derived(current && current.kind !== 'sentence' ? current.card : null);
	const level = $derived(current?.kind === 'sentence' ? current.quiz.level : current?.deck.level);
	const strict = $derived(quiz?.strictDiacritics === true);
	const gaps = $derived(sentence ? Math.max(1, gapCount(sentence.sentence)) : 1);
	const segments = $derived.by(() => {
		const split = (sentence?.sentence ?? '').split(BLANK);
		return split.length > 1 ? split : [split[0], ''];
	});
	const parts = $derived(segments.map((s) => cueParts(s, (word) => dictionary.lookup(word) !== null)));
	const canonical = $derived(sentence ? revealedParts(sentence, strict) : ['']);
	const tiled = $derived(!!sentence?.tiles?.length && !typing);
	const bank = $derived.by(() => {
		if (!sentence?.tiles?.length) return [];
		const needed = answerTileIds(sentence);
		return tileBank(sentence).filter((tile) => needed.has(tile.id));
	});
	const tileText = (id: number) => bank.find((tile) => tile.id === id)?.text ?? '';
	/** The subject the sentence does not name itself ("ich", "der Tisch"); never for a word-order item, which it would solve. */
	const subject = $derived.by(() => {
		if (!sentence || !quiz || sentence.tiles?.length) return null;
		const found = quiz.subjects?.find((s) => s.key === sentence.subjectKey)?.display;
		return found && !sentence.sentence.includes(found) ? found : null;
	});

	const choices = $derived.by(() => {
		if (!current || tiled) return [];
		if (current.kind === 'article') return ['der', 'die', 'das'];
		if (current.kind === 'word') return chooseOptions(current.card, current.deck.cards, seededRandom(`${current.key}|choices`));
		return choicesFor(current.sentence, fillBlankPool(current.quiz as FillBlankQuiz));
	});
	/** Picked from buttons. An article always is; a question with nothing to pick between is typed. */
	const choosing = $derived(!tiled && (current?.kind === 'article' || (!typing && choices.length > 1)));
	const rightChoice = $derived(
		!current ? null : current.kind === 'article' ? (current.card.article ?? null) : current.kind === 'word' ? fullForm(current.card) : (current.sentence.acceptedAnswers[0] ?? null)
	);
	/** The whole answer as it is heard and as the summary lists it. */
	const spoken = $derived(sentence ? filledSentence(sentence.sentence, canonical) : card ? forSpeech(fullForm(card)) : '');

	const why = $derived.by((): { text: string; en?: string; german: boolean } | null => {
		if (verdict !== 'wrong') return null;
		if (sentence?.why) {
			const german = !!quiz?.help?.german;
			return { text: sentence.why, en: german ? sentence.whyEn : undefined, german };
		}
		if (sentence?.hint) return { text: sentence.hint, german: false };
		// The ending that gives the gender away (German only).
		const rule = card && locale.startsWith('de') ? genderRule(card) : null;
		if (!rule) return null;
		const vars = { ending: rule.ending, article: rule.article };
		return {
			text: !rule.follows
				? t('Most nouns ending in -{ending} are {article}. This one is an exception.', vars)
				: rule.how.includes('always')
					? t('Nouns ending in -{ending} are nearly always {article}.', vars)
					: t('Nouns ending in -{ending} are mostly {article}.', vars),
			german: false
		};
	});

	const filled = $derived(tiled ? built.length > 0 : answers.every((a) => a.trim()));

	// -- answering -----------------------------------------------------------------
	let timer: ReturnType<typeof setTimeout> | undefined;
	let gone = false;
	onDestroy(() => {
		gone = true;
		clearTimeout(timer);
	});

	function pick(option: string | null) {
		if (option === null || locked || !current) return;
		chosen = option;
		if (current.kind === 'sentence') {
			const typed = splitGapAnswer(option, gaps) ?? [option];
			void settle(matchesGaps(typed, current.sentence.acceptedAnswers, progress.relaxedCorrection, strict));
		} else void settle(option === rightChoice);
	}

	function check() {
		if (!current || locked || !filled) return;
		if (current.kind === 'sentence') {
			const typed = tiled ? [joinTiles(built.map(tileText))] : answers.map((a) => a.trim());
			const correct = matchesGaps(typed, current.sentence.acceptedAnswers, progress.relaxedCorrection, strict);
			if (correct && !tiled) {
				const proper = canonicalGapAnswer(typed, current.sentence.acceptedAnswers, progress.relaxedCorrection, strict);
				if (proper.some((p, i) => p !== typed[i])) note = t('Correct — mind the spelling:') + ' ' + proper.join(' … ');
			}
			if (!correct) note = t('You wrote: {text}', { text: typed.join(' … ') });
			void settle(correct);
			return;
		}
		const { correct, missingArticle } = checkWritten(answers[0], current.card, progress.relaxedCorrection);
		if (missingArticle) note = t('The word is right. It needs its article.');
		else if (!correct) note = t('You wrote: {text}', { text: answers[0].trim() });
		void settle(correct);
	}

	async function settle(correct: boolean) {
		const item = current;
		const place = items.indexOf(item);
		verdict = correct ? 'right' : 'wrong';
		streak = correct ? streak + 1 : 0;
		react(correct, cardEl, streak);
		if (!correct) missKey += 1;
		const first = firsts[place] === null;
		if (first) firsts[place] = correct;
		else if (correct) fixed[place] = true;

		if (!first) {
			// Rehearsal: see the top of the file.
		} else if (item.kind === 'sentence') await progress.recordQuestion(item.quiz.storageKeyPrefix, item.key, correct);
		else if (item.kind === 'word') await vocab.record(courseId, item.card, correct, typing ? 'write' : 'choose', item.deck.id);
		else await vocab.record(articleBook(courseId), item.card, correct, 'choose');

		if (correct) announce(t('Correct.{medal}', { medal: '' }));
		else announce([{ text: t('Not quite. The answer is:') }, { text: spoken, lang: locale }, ...(why ? [{ text: why.text, lang: why.german ? locale : undefined }] : [])]);

		const said = sayAnswer(spoken, locale, () => !gone && current === item && locked);
		const on = () => {
			if (gone || current !== item || !locked) return;
			clearTimeout(timer);
			next(correct);
		};
		setTimeout(() => {
			if (!gone && current === item && locked) goOn = on;
		}, MIN_SHOW);
		const pause = progress.pauseFor(correct ? (note ? 'spelling' : 'right') : 'wrong');
		if (pause === null) return;
		const started = Date.now();
		await said;
		if (gone || current !== item) return;
		timer = setTimeout(on, Math.max(0, (note || why ? Math.max(pause * 2, 2500) : pause) - (Date.now() - started)));
	}

	function next(wasRight: boolean) {
		const [head, ...rest] = queue;
		// A miss goes to the end and comes back until it is right.
		const left = wasRight ? rest : [...rest, head];
		if (!left.length) {
			ondone(items.map((item, i) => ({ item, first: firsts[i] === true })));
			return;
		}
		goOn = null;
		verdict = null;
		chosen = null;
		note = null;
		whyOpen = false;
		built = [];
		// A single miss left is the same question again: a new array makes the card start over.
		queue = left;
		answers = new Array(gaps).fill('');
		if (typing && !choosing) void tick().then(() => inputEls[0]?.focus());
	}

	function onKey(event: KeyboardEvent) {
		if (event.ctrlKey || event.metaKey || event.altKey || !current) return;
		const target = event.target as HTMLElement | null;
		const field = !!target?.closest('input, textarea, select');
		if (event.key === 'Enter') {
			// A focused button does its own thing, except the answer just given, which is spent.
			if (!locked && !field && target?.closest('a, button')) return;
			if (locked && target?.closest('a, button.speak, .why button')) return;
			event.preventDefault();
			if (event.repeat) return;
			if (locked) goOn?.();
			else if (field) {
				const empty = answers.findIndex((a) => !a.trim());
				if (empty >= 0) inputEls[empty]?.focus();
				else check();
			} else if (filled && !choosing) check();
		} else if (!field && !locked && /^[1-9]$/.test(event.key)) {
			const at = Number(event.key) - 1;
			if (choosing && choices[at]) pick(choices[at]);
			else if (tiled && bank[at] && !built.includes(bank[at].id)) built = [...built, bank[at].id];
		} else if (!field && !locked && tiled && event.key === 'Backspace' && built.length) {
			event.preventDefault();
			built = built.slice(0, -1);
		}
	}

	/** Keeps the phone keyboard from folding away under a tap on Check or Next. */
	const holdFocus = (e: PointerEvent) => e.preventDefault();
	const size = (gap: number) => Math.max((answers[gap] ?? '').length + 1, (canonical[gap] ?? '').length, 6);
	const shownAnswer = (gap: number) => (locked ? canonical[gap] : (answers[gap] ?? ''));
</script>

<svelte:window onkeydown={onKey} />

<div
	class="dots"
	role="img"
	aria-label={t('{done} of {n} answered', { done: firsts.filter((f) => f !== null).length, n: items.length })}
>
	{#each items as item, i (i)}
		<i class:now={item === current} class:right={firsts[i] === true} class:fixed={fixed[i]} class:miss={firsts[i] === false && !fixed[i]}></i>
	{/each}
</div>

{#if current}
	<section class="card" bind:this={cardEl} use:freshen={queue} use:shakeOn={missKey}>
		<p class="from">
			{#if again}<b><Icon name="repeat" size="0.95em" /> {t('Once more')}</b>{/if}
			{#if quiz}<span lang={labelLang(quiz.title) ?? (courseId.startsWith('de') ? 'de' : undefined)}>{frameText(quiz.title, courseId)}</span>{/if}
		</p>

		{#if sentence && quiz}
			{#if sentence.categoryLabel !== quiz.title}
				<p class="label" lang={labelLang(sentence.categoryLabel)}>{sentence.categoryLabel}</p>
				{#if !hidesEnglish(quiz.level, courseOfQuiz(quiz.id)) && labelGloss(sentence.categoryLabel)}
					<p class="gloss">{t(labelGloss(sentence.categoryLabel)!)}</p>
				{/if}
			{/if}
			{#if subject}<p class="subject">{subject}</p>{/if}

			<p class="sentence" lang={locale}>
				{#each segments as _s, i (i)}{#each parts[i] as part, p (p)}{#if part.german}<GermanText text={part.text} />{:else}<span lang={lang.current}>{part.text}</span>{/if}{/each}{#if i < gaps}{#if tiled}<span
							class="gap build"
							class:right={verdict === 'right'}
							class:wrong={verdict === 'wrong'}
							role="group"
							aria-label={t('Your sentence')}
							>{#if locked}{canonical[0]}{:else if built.length}{#each built as id (id)}<button type="button" class="tile placed" onclick={() => (built = built.filter((b) => b !== id))}>{tileText(id)}</button>{/each}{:else}<span class="hint">{t('tap the words below')}</span>{/if}</span
						>{:else if choosing || locked}<span class="gap" class:open={!locked} class:right={verdict === 'right'} class:wrong={verdict === 'wrong'}
							>{#if locked}{shownAnswer(i)}{:else}<span class="sr-only">…</span>{/if}</span
						>{:else}<input
							bind:this={inputEls[i]}
							bind:value={answers[i]}
							size={size(i)}
							lang={locale}
							aria-label={gaps > 1 ? t('Your answer, gap {i}', { i: i + 1 }) : t('Your answer')}
							enterkeyhint="go"
							autocomplete="off"
							autocapitalize="off"
							autocorrect="off"
							spellcheck="false"
						/>{/if}{/if}{/each}
				{#if locked}<SpeakButton text={spoken} {locale} label={t('Listen')} />{/if}
			</p>
			{#if sentence.english}
				<p class="english"><EnglishLine text={sentence.english} level={quiz.level} shown={locked} /></p>
			{/if}
		{:else if card}
			<div class="word" class:pictured={!!card.image}>
				{#if card.image}<img src="/img/{card.image}.webp" alt="" width="132" height="132" />{/if}
				<div>
					{#if current.kind === 'article'}
						<p class="sentence" lang={locale}>
							<span class="gap" class:open={!locked} class:right={verdict === 'right'} class:wrong={verdict === 'wrong'}>{#if locked}{card.article}{:else}<span class="sr-only">…</span>{/if}</span>
							{card.de}
							{#if locked}<SpeakButton text={spoken} {locale} label={t('Listen')} />{/if}
						</p>
						<p class="english">{card.en}</p>
					{:else}
						<p class="meaning">{card.en}</p>
						{#if locked || !choosing}
							<p class="sentence answer" lang={locale}>
								{#if locked}
									<span class="gap" class:right={verdict === 'right'} class:wrong={verdict === 'wrong'}>{fullForm(card)}</span>
									<SpeakButton text={spoken} {locale} label={t('Listen')} />
								{:else}
									<input
										bind:this={inputEls[0]}
										bind:value={answers[0]}
										size="14"
										lang={locale}
										aria-label={t('Your answer')}
										enterkeyhint="go"
										autocomplete="off"
										autocapitalize="off"
										autocorrect="off"
										spellcheck="false"
									/>
								{/if}
							</p>
						{/if}
						{#if !locked && !choosing && card.article}<p class="english">{t('With its article.')}</p>{/if}
					{/if}
				</div>
			</div>
			{#if locked && card.example}<p class="example" lang={locale}><GermanText text={card.example} /></p>{/if}
		{/if}

		{#if choosing}
			<div class:three={current.kind === 'article'}>
				<QuizChoices {choices} {locale} {locked} right={rightChoice} wrong={verdict === 'wrong' ? chosen : null} onpick={pick} />
			</div>
		{:else if tiled}
			<div class="bank" role="group" aria-label={t('Words to place')} lang={locale}>
				{#each bank as tile (tile.id)}
					<button type="button" class="tile" disabled={locked || built.includes(tile.id)} onclick={() => (built = [...built, tile.id])}>{tile.text}</button>
				{/each}
			</div>
		{/if}

		{#if note}<p class="note">{note}</p>{/if}
		{#if why}
			<div class="why">
				<Icon name="book" size="1em" />
				<div>
					<p lang={why.german ? locale : undefined}>{why.text}</p>
					{#if why.en}
						{#if whyOpen}<p class="why-en">{why.en}</p>{:else}
							<button type="button" onclick={() => (whyOpen = true)}>{explainedInLang(level) ? t('In your language') : t('English')}</button>
						{/if}
					{/if}
				</div>
			</div>
		{/if}

		<div class="foot">
			{#if verdict}
				<p class="verdict {verdict}"><Icon name={verdict === 'right' ? 'check' : 'close'} size="1.05em" /> {verdict === 'right' ? t('Correct') : t('Not quite. It comes back at the end.')}</p>
				<button type="button" class="btn" disabled={!goOn} onpointerdown={holdFocus} onclick={() => goOn?.()}>{t('Next')} <Icon name="arrowRight" size="1em" /></button>
			{:else}
				{#if current.kind !== 'article' && (choices.length > 1 || sentence?.tiles?.length)}
					<button type="button" class="mode" onclick={() => setTyping(!typing)}>
						<Icon name={typing ? 'cards' : 'pen'} size="1em" />
						{typing ? t('Pick the answer instead') : t('Type it instead')}
					</button>
				{:else}<span></span>{/if}
				{#if !choosing}
					<button type="button" class="btn" disabled={!filled} onpointerdown={holdFocus} onclick={check}>{t('Check')}</button>
				{/if}
			{/if}
		</div>
	</section>
{/if}

<style>
	.dots {
		display: flex;
		gap: 5px;
		margin: 0 0 1rem;
	}

	.dots i {
		flex: 1;
		height: 7px;
		border-radius: 4px;
		background: var(--paper-highest);
		transition: background var(--medium) var(--ease-out);
	}

	.dots i.now {
		background: var(--navy);
	}

	.dots i.right,
	.dots i.fixed {
		background: var(--right);
	}

	.dots i.fixed {
		background: linear-gradient(90deg, var(--terracotta) 50%, var(--right) 50%);
	}

	.dots i.miss {
		background: var(--terracotta);
	}

	.card {
		padding: clamp(1.1rem, 4vw, 1.75rem);
	}

	.from {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 0.8rem;
		margin: 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.from:empty {
		display: none;
	}

	.from b {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		color: var(--accent-ink);
	}

	.label {
		margin: 0.5rem 0 0;
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--accent-ink);
	}

	.label:dir(rtl) {
		text-align: right;
	}

	.gloss {
		margin: 0.1rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.subject,
	.sentence,
	.meaning,
	.example {
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
	}

	.subject {
		margin: 0.4rem 0 0;
		font-size: var(--step-1);
		font-weight: 700;
		color: var(--heading);
	}

	.sentence {
		margin: 0.5rem 0 0;
		max-width: none;
		font-size: var(--step-2);
		font-weight: 600;
		line-height: 1.9;
		color: var(--ink);
	}

	.sentence.answer {
		margin: 0;
	}

	.meaning {
		margin: 0;
		font-size: var(--step-2);
		font-weight: 600;
		color: var(--heading);
	}

	.word {
		display: flex;
		align-items: center;
		gap: 1.1rem;
		margin-top: 0.5rem;
	}

	.word > div {
		min-width: 0;
	}

	.word img {
		flex: none;
		width: clamp(5.5rem, 26vw, 8.25rem);
		height: auto;
		border-radius: var(--radius);
	}

	.example {
		margin: 0.6rem 0 0;
		font-size: var(--step-0);
		color: var(--ink-muted);
	}

	/* The gap: an empty slot while picking, the answer itself once given. */
	.gap {
		padding: 0.05em 0.3em;
		border-bottom: 2px solid var(--accent);
		border-radius: 5px 5px 0 0;
		background: var(--surface-alt);
	}

	.gap.open {
		display: inline-block;
		width: 4.2em;
		height: 1.25em;
		vertical-align: -0.25em;
	}

	.gap.right {
		border-bottom-color: var(--right);
		background: var(--right-bg);
		color: var(--right);
	}

	.gap.wrong {
		border-bottom-color: var(--wrong);
		background: var(--wrong-bg);
		color: var(--wrong);
	}

	.sentence input {
		max-width: 100%;
		padding: 0.05em 0.3em;
		border: 0;
		border-bottom: 2px solid var(--accent);
		border-radius: 5px 5px 0 0;
		background: var(--surface-alt);
		font: inherit;
		font-size: 0.95em;
		text-align: center;
		color: var(--ink);
	}

	.sentence input:focus {
		outline: none;
		background: var(--accent-soft);
		border-bottom-color: var(--accent-ink);
		box-shadow: inset 0 -2px 0 var(--accent-ink);
	}

	.build {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.3em;
		min-width: 6em;
	}

	.hint {
		font-family: 'Inter Variable', Inter, system-ui, sans-serif;
		font-size: var(--step--1);
		font-weight: 500;
		color: var(--ink-muted);
	}

	.bank {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 1rem 0 0;
	}

	.tile {
		min-height: 2.75rem;
		padding: 0.5rem 0.95rem;
		border: 1.5px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-0);
		font-weight: 600;
		color: var(--heading);
		cursor: pointer;
	}

	.tile:hover:not(:disabled) {
		border-color: var(--accent);
	}

	.tile:disabled {
		opacity: 0.3;
		cursor: default;
	}

	.tile.placed {
		min-height: 0;
		padding: 0 0.35em;
		border: 0;
		background: var(--accent-soft);
		font-size: 0.95em;
		color: var(--ink);
	}

	.english {
		margin: 0.35rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	/* Three articles: one row. */
	.three :global(.choices) {
		grid-template-columns: repeat(3, 1fr);
	}

	.three :global(.choice) {
		justify-content: center;
	}

	.note {
		margin: 0.8rem 0 0;
		font-size: var(--step--1);
		font-weight: 600;
		color: var(--ink);
	}

	.why {
		display: flex;
		gap: 0.6rem;
		margin: 0.9rem 0 0;
		padding: 0.7rem 0.9rem;
		border-radius: var(--radius-sm);
		background: var(--accent-soft);
		color: var(--ink);
	}

	.why :global(.icon) {
		flex: none;
		margin-top: 0.25em;
		color: var(--accent-ink);
	}

	.why p {
		margin: 0;
	}

	.why-en {
		margin-top: 0.35rem !important;
		color: var(--ink-muted);
	}

	.why button {
		margin-top: 0.3rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--accent-ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 3px;
		cursor: pointer;
	}

	.foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		min-height: 2.75rem;
		margin-top: 1rem;
	}

	.verdict {
		display: flex;
		align-items: center;
		gap: 0.42rem;
		margin: 0;
		font-size: var(--step--1);
		font-weight: 600;
	}

	.verdict.right {
		color: var(--right);
	}

	.verdict.wrong {
		color: var(--wrong);
	}

	.foot .btn {
		flex: none;
	}

	.mode {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 2.75rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink-muted);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	.mode:hover {
		color: var(--accent-ink);
	}
</style>
