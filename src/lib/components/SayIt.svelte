<script lang="ts">
	// "Say it": the one speaking control, wherever German is shown. Tap, say
	// the line, and get two things back, both free and on the device:
	//
	//   * word by word — where the browser has speech recognition (Chrome,
	//     Edge, Safari in part), the words that came back differently are
	//     marked, and each word is a button that says it alone;
	//   * shadowing — the attempt is recorded (MediaRecorder, every current
	//     browser) and can be played back to back with the model, so the
	//     learner judges their own sound. No transcript needed, nothing sent.
	//
	// Recognition is optional by design (it is Chrome-leaning, see
	// services/speech): whatever is available runs, and the control never
	// blocks anything. Where neither works, it says so once and steps aside.
	import { onDestroy } from 'svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { t } from '$lib/i18n/t';
	import { rise } from '$lib/motion';
	import { announce } from '$lib/a11y.svelte';
	import { track } from '$lib/services/analytics';
	import { startRecording, stt, tts, type Recorder } from '$lib/services/speech';
	import { gradeSpoken, listenBudgetMs, type SpokenGrade } from '$lib/domain/spokenWords';

	let {
		text,
		locale,
		voice,
		german = false,
		compact = false,
		where,
		onresult
	}: {
		/** The German to say. */
		text: string;
		locale: string;
		/** A recorded voice for the model line (a book dialogue's speaker). */
		voice?: string;
		/** German-first pages (B1 up) label the control in German. */
		german?: boolean;
		/** An icon-only button, for a line inside a list; the result still opens below. */
		compact?: boolean;
		/** Which screen it sits on, for the usage statistics. */
		where: string;
		onresult?: (grade: SpokenGrade | null) => void;
	} = $props();

	type Phase = 'idle' | 'listening' | 'done';
	let phase = $state<Phase>('idle');
	let heard = $state('');
	let grade = $state<SpokenGrade | null>(null);
	/** The learner's own clip, as a URL for the audio element. */
	let mine = $state<string | null>(null);
	let playingMine = $state(false);
	/** Why there is nothing to listen with, once known. */
	let trouble = $state<'denied' | 'none' | 'unsupported' | null>(null);
	let canHear = $state(false);
	let canRecord = $state(false);

	let recorder: Recorder | null = null;
	let stopStt: (() => void) | null = null;
	let budget: ReturnType<typeof setTimeout> | undefined;
	let myAudio: HTMLAudioElement | null = null;
	/** Bumped per attempt, so a late result from an earlier one is dropped. */
	let attempt = 0;

	$effect(() => {
		stt.isAvailable().then((ok) => (canHear = ok));
		canRecord =
			typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';
	});

	// A new line: whatever was said about the old one is gone.
	$effect(() => {
		text;
		reset();
	});

	const L = $derived(
		german
			? {
					say: 'Nachsprechen',
					again: 'Noch einmal',
					listening: 'Ich höre …',
					stop: 'Fertig',
					heard: 'Gehört',
					tapWord: 'Tippe auf ein Wort, um es allein zu hören.',
					model: 'Vorlage hören',
					me: 'Mich hören',
					denied: 'Das Mikrofon ist blockiert. Erlaube es im Browser, um Sprechen zu üben.',
					none: 'Hier gibt es kein Mikrofon.',
					unsupported: 'Dieser Browser kann nicht aufnehmen. Sprich den Satz laut und geh weiter.',
					noHear: 'Dieser Browser erkennt keine Sprache. Vergleich dich mit der Vorlage.',
					nothing: 'Nichts gehört. Sprich näher am Mikrofon und etwas lauter.',
					band: {
						all: 'Jedes Wort ist angekommen.',
						nearly: 'Fast. Die markierten Wörter kamen anders an.',
						some: 'Die markierten Wörter noch einmal, langsam.',
						off: 'Das war ein anderer Satz. Hör ihn noch einmal.'
					}
				}
			: {
					say: t('Say it'),
					again: t('Say it again'),
					listening: t('Listening…'),
					stop: t('Done'),
					heard: t('Heard'),
					tapWord: t('Tap a word to hear it alone.'),
					model: t('Hear the model'),
					me: t('Hear yourself'),
					denied: t('The microphone is blocked. Allow it in your browser to practise speaking.'),
					none: t('No microphone here.'),
					unsupported: t('This browser cannot record. Say the line out loud and move on.'),
					noHear: t('This browser has no speech recognition. Compare yourself with the model.'),
					nothing: t('Nothing heard. Speak closer to the microphone, a little louder.'),
					band: {
						all: t('Every word landed.'),
						nearly: t('Nearly. The marked words came out differently.'),
						some: t('The marked words once more, slowly.'),
						off: t('That was a different sentence. Hear it again.')
					}
				}
	);

	function reset() {
		attempt++;
		clearTimeout(budget);
		stopStt?.();
		stopStt = null;
		void recorder?.stop();
		recorder = null;
		dropMine();
		phase = 'idle';
		heard = '';
		grade = null;
	}

	function dropMine() {
		myAudio?.pause();
		myAudio = null;
		playingMine = false;
		if (mine) URL.revokeObjectURL(mine);
		mine = null;
	}

	async function start() {
		if (phase === 'listening') return;
		reset();
		const mine_attempt = attempt;
		await tts.stop();
		phase = 'listening';
		trouble = null;

		// Recording first: it asks for the microphone, and the answer tells us
		// whether recognition is worth starting at all.
		let gotRecorder = false;
		if (canRecord) {
			const r = await startRecording();
			if (mine_attempt !== attempt) {
				if (typeof r !== 'string') void r.stop();
				return;
			}
			if (typeof r === 'string') {
				if (r === 'denied' || r === 'none') {
					trouble = r;
					phase = 'idle';
					track('speech_tried', { where, how: r });
					return;
				}
			} else {
				recorder = r;
				gotRecorder = true;
			}
		}

		let gotStt = false;
		if (canHear) {
			try {
				stopStt = await stt.listen(locale, (result) => {
					if (mine_attempt !== attempt) return;
					heard = result.transcript;
					if (result.isFinal) void finish();
				});
				gotStt = true;
			} catch {
				canHear = false;
				stopStt = null;
			}
		}

		if (!gotRecorder && !gotStt) {
			phase = 'idle';
			if (!trouble) trouble = 'unsupported';
			track('speech_tried', { where, how: 'unsupported' });
			return;
		}
		budget = setTimeout(() => void finish(), listenBudgetMs(text));
	}

	async function finish() {
		if (phase !== 'listening') return;
		const mine_attempt = attempt;
		clearTimeout(budget);
		stopStt?.();
		stopStt = null;
		const clip = recorder ? await recorder.stop() : null;
		recorder = null;
		if (mine_attempt !== attempt) return;
		if (clip) mine = URL.createObjectURL(clip);
		grade = canHear && heard.trim() ? gradeSpoken(heard, text) : null;
		phase = 'done';
		onresult?.(grade);
		track('speech_tried', {
			where,
			how: grade ? 'heard' : clip ? 'recorded' : 'nothing',
			...(grade ? { band: grade.band, score: grade.score } : {})
		});
		if (grade) {
			announce([{ text: L.heard + ':' }, { text: heard, lang: locale }, { text: L.band[grade.band] }]);
		} else if (clip) {
			announce(L.me);
		}
	}

	function sayWord(word: string) {
		void tts.speak(word, { locale });
	}

	function playModel() {
		myAudio?.pause();
		playingMine = false;
		void tts.speak(text, { locale, voice });
	}

	function playMine() {
		if (!mine) return;
		void tts.stop();
		if (playingMine) {
			myAudio?.pause();
			playingMine = false;
			return;
		}
		myAudio ??= new Audio(mine);
		myAudio.currentTime = 0;
		myAudio.onended = () => (playingMine = false);
		myAudio.onerror = () => (playingMine = false);
		playingMine = true;
		myAudio.play().catch(() => (playingMine = false));
	}

	onDestroy(() => reset());
</script>

<span class="sayit" class:compact>
	{#if phase === 'listening'}
		<button type="button" class="chip mic listening" onclick={finish} lang={german ? 'de' : undefined}>
			<Icon name="mic" size="0.95em" />
			{#if !compact}{L.listening}{/if}
			<span class="stop">{L.stop}</span>
		</button>
	{:else}
		<button
			type="button"
			class="chip mic"
			class:round={compact}
			onclick={start}
			title={compact ? L.say : undefined}
			aria-label={compact ? L.say : undefined}
			lang={german ? 'de' : undefined}
		>
			<Icon name="mic" size="0.95em" />
			{#if !compact}{phase === 'done' ? L.again : L.say}{/if}
		</button>
	{/if}

	{#if phase === 'listening' && heard}
		<span class="live" lang={locale} aria-hidden="true">{heard}</span>
	{/if}

	{#if phase === 'done'}
		<span class="result" in:rise lang={german ? 'de' : undefined}>
			{#if grade}
				<span class="words" lang={locale}>
					{#each grade.marks as mark, i (i)}
						<button
							type="button"
							class="word {mark.state}"
							onclick={() => sayWord(mark.word)}
							title={mark.state === 'hit' ? undefined : mark.heard ? `${L.heard}: ${mark.heard}` : undefined}
						>
							{mark.word}
						</button>
					{/each}
				</span>
				<span class="note" data-band={grade.band}>
					<Icon name={grade.ok ? 'check' : 'close'} size="1em" />
					{L.band[grade.band]}
					{#if grade.band !== 'all'}<span class="tap">{L.tapWord}</span>{/if}
				</span>
			{:else if canHear}
				<span class="note"><Icon name="close" size="1em" /> {L.nothing}</span>
			{:else if mine}
				<span class="note muted">{L.noHear}</span>
			{/if}

			{#if mine}
				<span class="compare">
					<button type="button" class="chip" onclick={playModel}>
						<Icon name="volume" size="0.95em" /> {L.model}
					</button>
					<button type="button" class="chip me" class:playing={playingMine} onclick={playMine}>
						<Icon name={playingMine ? 'stop' : 'play'} size="0.95em" /> {L.me}
					</button>
				</span>
			{/if}
		</span>
	{:else if trouble}
		<span class="note muted" in:rise lang={german ? 'de' : undefined}>{L[trouble]}</span>
	{/if}
</span>

<style>
	.sayit {
		display: flex;
		margin: 0;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
	}

	/* Inside a line of a list the button is an icon beside the speaker button;
	   the result still opens underneath, full width. */
	.sayit.compact {
		display: inline-flex;
		vertical-align: -0.35em;
	}

	.sayit.compact .result,
	.sayit.compact .live {
		display: block;
		width: 100%;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.48rem 0.95rem;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
		transition:
			border-color var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	.chip:hover {
		border-color: var(--accent);
		color: var(--accent-ink);
		transform: translateY(-1px);
	}

	.chip.round {
		width: 1.85em;
		height: 1.85em;
		padding: 0;
		justify-content: center;
		border-radius: 50%;
		color: var(--ink-muted);
	}

	/* While listening the mic pulses, so the live state is obvious. */
	.mic.listening {
		border-color: var(--wrong);
		color: var(--wrong);
		animation: listening 1.3s var(--ease-out) infinite;
	}

	.mic.listening .stop {
		margin-inline-start: 0.35rem;
		padding-inline-start: 0.55rem;
		border-inline-start: 1px solid currentColor;
		font-weight: 500;
	}

	:global(html[data-effects='calm']) .mic.listening {
		animation: none;
		box-shadow: 0 0 0 3px rgba(180, 69, 47, 0.32);
	}

	@keyframes listening {
		0%,
		100% {
			box-shadow: 0 0 0 0 rgba(180, 69, 47, 0.32);
		}
		70% {
			box-shadow: 0 0 0 7px rgba(180, 69, 47, 0);
		}
	}

	.live {
		display: block;
		margin: 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
		font-style: italic;
	}

	.result {
		display: flex;
		width: 100%;
		flex-direction: column;
		gap: 0.5rem;
	}

	/* The line itself is the feedback: each word carries how it came out, and
	   is a button that says it. A word that landed stays plain. */
	.words {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15rem 0.35rem;
		margin: 0;
		font-size: var(--step-0);
		font-weight: 600;
		color: var(--heading);
	}

	.word {
		padding: 0 0.15rem;
		border: 0;
		border-radius: var(--radius-sm);
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
		text-underline-offset: 0.2em;
	}

	.word:hover {
		background: var(--accent-soft);
	}

	.word.near {
		background: var(--accent-soft);
		color: var(--accent-ink);
		text-decoration: underline dotted;
	}

	.word.wrong,
	.word.miss {
		color: var(--wrong);
		text-decoration: underline wavy;
	}

	.note {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem;
		margin: 0;
		font-size: var(--step--1);
		font-weight: 600;
		color: var(--ink);
	}

	.note[data-band='all'],
	.note[data-band='nearly'] {
		color: var(--right);
	}

	.note[data-band='some'],
	.note[data-band='off'] {
		color: var(--wrong);
	}

	.note .tap,
	.note.muted {
		font-weight: 400;
		color: var(--ink-muted);
	}

	.compare {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.me.playing {
		border-color: var(--accent);
		color: var(--accent-ink);
	}
</style>
