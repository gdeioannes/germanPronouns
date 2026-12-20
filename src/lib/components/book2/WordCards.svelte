<script lang="ts">
	import { t } from '$lib/i18n/t';
	import { bookContext } from './bookContext';
	// A chapter's words as flashcards, spaced over days (domain/bookStudy):
	// the picture and the English first, then the German with its article and
	// plural, spoken. "I knew it" sends a word further away each time; "not
	// yet" brings it back today. The schedule is one per book, so a word met
	// again in a later chapter keeps its place.
	import { onMount } from 'svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import SpeakButton from '$lib/components/SpeakButton.svelte';
	import SayIt from '$lib/components/SayIt.svelte';
	import { storage } from '$lib/services/storage';
	import { tts } from '$lib/services/speech';
	import { dueWords, learntCount, parseBoxes, review, wordsKey, type WordBoxes } from '$lib/domain/bookStudy';
	import { forSpeech } from '$lib/domain/spoken';

	interface Word {
		de: string;
		en: string;
		pl?: string;
		image?: string;
	}

	// The course's labels and article switch (domain/bookWording); German outside a book.
	const bk = bookContext();
	let {
		words,
		level,
		course,
		german = false,
		onused
	}: { words: Word[]; level: string; /** The course, when it is not the German one (the schedule is kept per course). */ course?: string; german?: boolean; /** A card was turned (usage statistics). */ onused?: () => void } = $props();

	/** A sitting is short: a handful of cards is what a phone break holds. */
	const SITTING = 15;

	let boxes = $state<WordBoxes>({});
	let queue = $state<Word[]>([]);
	let shown = $state(false);
	let loaded = $state(false);
	let doneToday = $state(0);

	const card = $derived(queue[0] ?? null);
	const learnt = $derived(learntCount(words, boxes));
	const article = (de: string) => (bk.w.articles ? (/^(der|die|das) /.exec(de)?.[1] ?? '') : '');
	const bare = (de: string) => (bk.w.articles ? de.replace(/^(der|die|das) /, '') : de);
	const NO_PLURAL: Record<string, string> = { es: 'sin plural', pt: 'sem plural', ar: 'بلا جمع' };
	const plural = (pl?: string) => (!pl ? '' : pl === '–' ? (NO_PLURAL[bk.w.reader] ?? 'no plural') : bk.w.wholePlurals ? `pl. ${pl}` : pl);

	onMount(async () => {
		boxes = parseBoxes(await storage.get(wordsKey(level, course)));
		queue = dueWords(words, boxes, Date.now()).slice(0, SITTING);
		loaded = true;
	});

	function show() {
		shown = true;
		onused?.();
		if (card) void tts.speak(forSpeech(card.de), { locale: bk.w.locale });
	}

	async function answer(known: boolean) {
		if (!card) return;
		boxes = review(boxes, card.de, known, Date.now());
		await storage.set(wordsKey(level, course), JSON.stringify(boxes));
		const [first, ...rest] = queue;
		// Not yet: the card comes back at the end of this sitting.
		queue = known ? rest : [...rest, first];
		if (known) doneToday++;
		shown = false;
	}

	function allAgain() {
		queue = [...words].sort(() => Math.random() - 0.5).slice(0, SITTING);
		shown = false;
	}
</script>

<div class="cards">
	<p class="meta">
		{german ? `${words.length} Wörter · ${learnt} sitzen schon` : t('{n} words · {learnt} learnt', { n: words.length, learnt })}
	</p>
	{#if !loaded}
		<div class="card"></div>
	{:else if card}
		<div class="card" aria-live="polite">
			{#if card.image}<img src="/img/{card.image}.webp" alt="" />{/if}
			<p class="en">{card.en}</p>
			{#if shown}
				<p class="de" lang={bk.w.lang}>
					{#if article(card.de)}<b class="art {article(card.de)}">{article(card.de)}</b>{/if}
					{bare(card.de)}
					<SpeakButton text={forSpeech(card.de)} locale={bk.w.locale} label="Listen to {card.de}" />
					<SayIt compact text={forSpeech(card.de)} locale={bk.w.locale} {german} where="bookcards" />
				</p>
				{#if plural(card.pl)}<p class="pl" lang={bk.w.lang}>{plural(card.pl)}</p>{/if}
			{/if}
		</div>
		<div class="actions">
			{#if !shown}
				<button type="button" class="btn" onclick={show}>{german ? 'Zeigen' : bk.t('Show the German')}</button>
			{:else}
				<button type="button" class="btn ghost" onclick={() => answer(false)}>{german ? 'Noch nicht' : t('Not yet')}</button>
				<button type="button" class="btn" onclick={() => answer(true)}><Icon name="check" size="1em" stroke={2.5} /> {german ? 'Wusste ich' : t('I knew it')}</button>
			{/if}
		</div>
		<p class="left">{queue.length} {german ? 'Karten noch' : t('cards to go')}</p>
	{:else}
		<div class="card done">
			<p class="en">{doneToday ? (german ? `${doneToday} Wörter für heute. Gut gemacht.` : bk.w.reader === 'es' ? `${doneToday} palabras por hoy. Bien hecho.` : bk.w.reader === 'pt' ? `${doneToday} palavras por hoje. Muito bem.` : bk.w.reader === 'ar' ? `${doneToday} كلمة لليوم. أحسنت.` : `${doneToday} words for today. Well done.`) : german ? 'Heute ist kein Wort fällig.' : t('No words are due today.')}</p>
			<p class="pl">{german ? 'Die Karten kommen wieder, wenn du sie fast vergessen hast.' : t('The cards come back just before you would forget them.')}</p>
		</div>
		<div class="actions">
			<button type="button" class="btn ghost" onclick={allAgain}>{german ? 'Trotzdem üben' : t('Practise anyway')}</button>
		</div>
	{/if}
</div>

<style>
	.cards {
		max-width: 26rem;
	}

	.meta,
	.left {
		margin: 0 0 0.6rem;
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.left {
		margin-top: 0.6rem;
	}

	.card {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		min-height: 15rem;
		padding: 1.25rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		text-align: center;
	}

	.card img {
		width: 7rem;
		height: 7rem;
		object-fit: contain;
	}

	.en {
		margin: 0;
		font-size: 1.1rem;
		color: var(--ink-muted);
	}

	.de {
		display: flex;
		gap: 0.4rem;
		align-items: center;
		margin: 0.3rem 0 0;
		font-size: 1.6rem;
		font-weight: 800;
		color: var(--heading);
	}

	.art.der {
		color: #1f5fa8;
	}

	.art.die {
		color: #b4452f;
	}

	.art.das {
		color: #3f7d4a;
	}

	.pl {
		margin: 0;
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.actions {
		display: flex;
		gap: 0.6rem;
		margin-top: 0.8rem;
	}

	.btn {
		display: inline-flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 2.9rem;
		border: 2px solid var(--accent-ink);
		border-radius: 8px;
		background: var(--accent-ink);
		color: #fff;
		font: inherit;
		font-weight: 700;
		cursor: pointer;
	}

	.btn.ghost {
		background: transparent;
		color: var(--accent-ink);
	}
</style>
