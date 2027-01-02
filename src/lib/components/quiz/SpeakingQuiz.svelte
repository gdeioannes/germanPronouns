<script lang="ts">
	import BookChip from './BookChip.svelte';
	import { t } from '$lib/i18n/t';
	// The AI-handoff speaking exercise: render a prompt, the learner runs it in
	// their own assistant in voice mode, then pastes the report back. The app
	// reads the SCORE= line, awards the medal and banks the FIX: corrections.
	//
	// The three stages are three sections of one screen each (see Steps).
	import Burst from '../Burst.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import Steps from './Steps.svelte';
	import { pop } from '$lib/motion';
	import manifest from '$content/speaking/manifest.json';
	import template from '$content/speaking/template.en.json';
	import {
		parseSpeakingFixes,
		parseSpeakingScore,
		speakingGrade,
		speakingMedal
	} from '$lib/domain/progress';
	import {
		fixFitsLevel,
		renderSpeakingPrompt,
		resolveSession,
		withChapterFocus,
		type SpeakingManifest,
		type SpeakingTemplate
	} from '$lib/domain/speakingPrompt';
	import { SettingsKeys } from '$lib/domain/keys';
	import { scoreMedal, type RibbonTier, type SpeakingFix } from '$lib/domain/progress';
	import { storage } from '$lib/services/storage';
	import { AI_ASSISTANTS, assistantHref } from '$lib/services/aiApps';
	import type { SpeakingQuiz } from '$lib/content/types';
	import type { SpeakChapter } from '$lib/server/speakChapters';
	import { inLangChapter } from '$lib/i18n/content.svelte';
	import { progressCourse } from '$lib/domain/learning';

	let {
		quiz,
		chapters = [],
		courseId,
		learnLocale,
		uiLang,
		onFinish
	}: {
		quiz: SpeakingQuiz;
		/** The book chapters that use this exercise, each with its own conversation (server/speakChapters). */
		chapters?: SpeakChapter[];
		courseId: string;
		learnLocale: string;
		uiLang: string;
		/** The score saved: passed or not, the score, and the medal it earned. */
		onFinish: (passed: boolean, score: number, medal: RibbonTier | null) => void;
	} = $props();

	const session = $derived(resolveSession(quiz.speaking, manifest as SpeakingManifest));

	/**
	 * The book chapter the learner is on, or null for the exercise as it is.
	 * Several chapters of a book send their reader here; each has a conversation
	 * of its own. The chapter's printed code opens the page with ?chapter=<id>;
	 * a book printed before those codes existed opens it bare, and the learner
	 * picks the chapter here.
	 */
	let chapterId = $state<string | null>(null);
	const chapter = $derived.by(() => {
		const c = chapters.find((x) => x.id === chapterId) ?? null;
		if (!c || !quiz.level) return c;
		// Its topic and points in the learner's language, where the level's overlay has them (the book's own paths).
		const local = inLangChapter({ id: c.id, speak: { focus: c.focus } }, quiz.level, progressCourse(quiz.id));
		return { ...c, focus: local.speak.focus };
	});
	/** The exercise as this chapter runs it. */
	const exercise = $derived(withChapterFocus(quiz.speaking, chapter?.focus));
	// Read in the browser: the page is prerendered once, without the query.
	$effect(() => {
		quiz.id;
		const asked = new URLSearchParams(location.search).get('chapter');
		chapterId = chapters.some((c) => c.id === asked) ? asked : null;
	});
	function pickChapter(id: string | null) {
		chapterId = id;
		copied = false;
	}

	let prompt = $state('');
	let copied = $state(false);
	let report = $state('');
	let saved = $state<number | null>(null);
	/** The report's FIX: lines, shown with the score — not only banked. */
	let remembered = $state<SpeakingFix[]>([]);
	let index = $state(0);
	const labels = [t('Copy'), 'Talk', t('Score')];

	// The page is reused from one speaking quiz to the next: start it over.
	$effect(() => {
		quiz.id;
		index = 0;
		copied = false;
		report = '';
		saved = null;
		remembered = [];
	});

	// Read in the browser only, so the prerendered page keeps the web links.
	let userAgent = $state('');
	$effect(() => {
		userAgent = navigator.userAgent;
	});

	const score = $derived(parseSpeakingScore(report));
	const medal = $derived(saved === null ? null : speakingMedal(saved));

	/**
	 * What the session will be, in three lines the learner actually reads.
	 * The prompt itself is machine text they copy past; this is the brief.
	 */
	const MODE_LABELS: Record<string, string> = {
		conversation: t('A free conversation'),
		interview: t('An interview, one question at a time'),
		roleplay: 'A roleplay',
		storytelling: t('You tell a story'),
		vocabDrill: t('A vocabulary drill'),
		translationDrill: t('A translation drill'),
		wordGame: t('A word game'),
		listenRetell: t('Listen, then retell'),
		readingQa: t('Read a passage, then answer questions'),
		readingGen: t('Read a passage, then answer questions')
	};
	const brief = $derived.by(() => {
		const e = exercise;
		const what = MODE_LABELS[e.mode ?? 'conversation'] ?? 'A conversation';
		const scene =
			typeof e.material === 'string' ? e.material.match(/^(?:Scene|Game|Story beats|The message)[^\n]*/)?.[0] : undefined;
		const shape = [
			e.scaffolded ? t('the tutor teaches first, unscored') : null,
			e.describePicture && quiz.image ? t('you describe the picture to start') : null,
			t('at least {minExchanges} answers', { minExchanges: session.minExchanges }),
			t('about {durationMinutes} minutes', { durationMinutes: session.durationMinutes })
		].filter(Boolean);
		return { what, scene, shape: shape.join(' · '), points: e.practisePoints };
	});

	$effect(() => {
		// Read before the first await, so picking a chapter renders the prompt again.
		const ex = exercise;
		(async () => {
			// The learner's recent corrections ride along as PERSONAL FOCUS, so
			// the AI weaves one or two back in and reports on improvement. Only
			// fixes from this level or below: a B1 Perfekt slip has no place in
			// an A1 interview. Deduplicated, as the same slip recurs.
			const level = quiz.level ?? 'A1';
			const raw = await storage.get(`${SettingsKeys.speakingFixLogPrefix}${courseId}`);
			const fixes: SpeakingFix[] = raw ? JSON.parse(raw) : [];
			const seen = new Set<string>();
			const focus = fixes
				.filter((f) => fixFitsLevel(f.level, level))
				.filter((f) => !seen.has(f.said) && seen.add(f.said))
				.slice(0, 3);
			prompt = renderSpeakingPrompt({
				exercise: ex,
				template: template as SpeakingTemplate,
				manifest: manifest as SpeakingManifest,
				learnLang: learnLocale,
				uiLang,
				cefr: level,
				personalFocus: focus.map((f) => `"${f.said}" -> "${f.correct}"`),
				referenceNotes: flattenHelp(),
				// Only where the exercise opts in: the picture is usually the
				// module's reading scene, and it should not hijack the opening.
				pictureDescription: ex.describePicture ? (quiz.imageDescription ?? '') : ''
			});
		})();
	});

	/**
	 * The quiz's Help Memory tips as plain text — the prompt's judging
	 * standard. The intro is left out on purpose: it is written for the
	 * learner ("copy this, switch on voice mode…"), not for the tutor.
	 */
	function flattenHelp(): string {
		const parts: string[] = [];
		for (const tip of quiz.help?.tips ?? []) {
			parts.push(tip.title ? `- ${tip.title}: ${tip.text}` : `- ${tip.text}`);
		}
		return parts.join('\n');
	}

	async function copy() {
		await navigator.clipboard.writeText(prompt);
		copied = true;
		// Copied is done with: show where to paste it.
		setTimeout(() => {
			if (index === 0) index = 1;
		}, 650);
	}

	async function save() {
		if (score === null) return;
		saved = score;

		// A pasted report carries more than the score: its FIX: lines are the
		// learner's actual mistakes. Bank them for the personal-focus loop.
		// Tagged with the level, so a later, lower session can leave them out.
		const fixes = parseSpeakingFixes(report).map((f) => ({ ...f, level: quiz.level ?? 'A1' }));
		remembered = fixes.slice(0, 4);
		if (fixes.length > 0) {
			const key = `${SettingsKeys.speakingFixLogPrefix}${courseId}`;
			const raw = await storage.get(key);
			const existing = raw ? JSON.parse(raw) : [];
			await storage.set(key, JSON.stringify([...fixes, ...existing].slice(0, 40)));
		}

		await storage.set(`${quiz.storageKeyPrefix}speaking_best`, String(score));
		// Which prompt wording produced this score, so an old medal stays interpretable.
		await storage.set(`${quiz.storageKeyPrefix}speaking_template`, String(manifest.templateVersion));
		onFinish(score >= session.passScore, score, scoreMedal(score, 100, session.passScore / 100, 0.9));
	}
</script>

<Steps count={3} bind:index {labels} marks={[copied ? 'done' : null, copied ? 'done' : null, saved === null ? null : saved >= session.passScore ? 'right' : 'wrong']}>
	{#snippet step(i)}
		{#if i === 0}
			<section class="card fill">
				<BookChip float />
				<h3><span class="step tnum">1</span> {t('Copy the exercise')}</h3>
				<p class="lede">
					{t('This exercise runs in your own AI assistant, in voice mode — about {min} minutes. Copy the prompt, paste it there, and follow its instructions.', { min: session.durationMinutes })}
				</p>
				{#if quiz.image && exercise.describePicture}
					<!-- The picture the session opens with: the tutor cannot see it, the
					     prompt tells it what is there, and the learner describes it. -->
					<figure class="scene">
						<img src="/img/{quiz.image}.webp" alt={quiz.imageDescription} width="1024" height="768" />
						<figcaption>{t('Start by describing this picture — your assistant will ask you to.')}</figcaption>
					</figure>
				{/if}
				{#if chapters.length}
					<!-- Several chapters of the book share this exercise: each has its own conversation. -->
					<div class="chapters">
						<p class="chapters-ask">{t('Here from the book? Pick your chapter: each one has its own conversation.')}</p>
						<div class="chapters-list" role="group" aria-label={t('Book chapter')}>
							<button type="button" class="chapter-pick" aria-pressed={chapterId === null} onclick={() => pickChapter(null)}>{t('No chapter')}</button>
							{#each chapters as c (c.id)}
								<button type="button" class="chapter-pick" aria-pressed={chapterId === c.id} onclick={() => pickChapter(c.id)}>
									<span class="tnum">{c.n}</span>
									<span lang={learnLocale}>{c.title}</span>
								</button>
							{/each}
						</div>
						{#if chapter}<p class="chapters-topic">{chapter.focus.topic}</p>{/if}
					</div>
				{/if}
				<!-- The brief: the prompt below is for the assistant, this is for the learner. -->
				<div class="brief">
					<p class="brief-what">
						<strong>{brief.what}.</strong>
						{#if brief.scene}<span class="brief-scene">{brief.scene}</span>{/if}
					</p>
					<p class="brief-shape">{brief.shape}</p>
					<p class="brief-points">
						<span class="brief-label">{t('The tutor listens for:')}</span>
						{brief.points.join(' · ')}
					</p>
				</div>
				<pre class="prompt">{prompt}</pre>
				<button class="btn" onclick={copy}>
					<Icon name={copied ? 'check' : 'copy'} size="1em" />
					{copied ? t('Copied') : t('Copy the prompt')}
				</button>
			</section>
		{:else if i === 1}
			<section class="card center">
				<h3><span class="step tnum">2</span> {t('Open your assistant')}</h3>
				<div class="ai-links">
					{#each AI_ASSISTANTS as ai (ai.name)}
						<a href={assistantHref(ai, userAgent)} target="_blank" rel="noopener">
							<span class="ai-name">{ai.name}</span>
							<span class="ai-hint">{t('Opens in a new tab')}</span>
							<Icon name="external" size="0.9em" />
						</a>
					{/each}
				</div>
				<p class="note">
					{copied
						? t('The prompt is already on your clipboard — just paste it, switch to voice, and talk.')
						: t('Copy the prompt first (one step back), then paste it into your assistant.')}
				</p>
				<button class="btn btn-ghost" onclick={() => (index = 2)}>
					{t('I have my score')} <Icon name="arrowRight" size="1em" />
				</button>
			</section>
		{:else}
			<section class="card fill">
				<h3><span class="step tnum">3</span> {t('Bring the score back')}</h3>
				<p class="lede">
					{t('Paste the whole report the AI gives you (or just the number). The')}
					<code>SCORE=</code> {t('line is read automatically.')}
				</p>
				<textarea
					bind:value={report}
					aria-label={t('The AI\'s report, or your score')}
					rows="5"
					placeholder={t('Paste the report, or type the score')}
				></textarea>

				{#if saved === null}
					<button class="btn" onclick={save} disabled={score === null}>
						<Icon name="check" size="1em" />
						{score === null ? t('Enter a score to save') : `Save ${score} / 100`}
					</button>
				{:else}
					<div class="result" class:pass={saved >= session.passScore} in:pop>
						<Burst trigger={medal ? 1 : 0} count={30} />
						<p class="score tnum">
							{saved} <span class="of">/ 100</span>
							<span class="grade">grade {speakingGrade(saved)}</span>
						</p>
						{#if medal}
							<p class="medal">
								<Icon name="trophy" size="1.05em" /> {medal} medal
							</p>
						{:else}
							<p class="medal">{t('No medal yet — run it again when you\'re ready.')}</p>
						{/if}
					</div>

					{#if remembered.length}
						<!-- The corrections, in the open: what went wrong, the right way,
						     and the tutor's reason — not only banked for later prompts. -->
						<div class="focus" in:pop>
							<h4><Icon name="pen" size="1em" /> {t('Work on these next time')}</h4>
							<ol>
								{#each remembered as fix, n (n)}
									<li>
										<span class="said">{fix.said}</span>
										<Icon name="arrowRight" size="0.8em" />
										<span class="correct">{fix.correct}</span>
										{#if fix.why}<small class="fix-why">{fix.why}</small>{/if}
									</li>
								{/each}
							</ol>
							<p class="note">
								{t('Saved. Your next speaking or writing exercise will quietly bring one or two of them back.')}
							</p>
						</div>
					{/if}
				{/if}
			</section>
		{/if}
	{/snippet}
</Steps>

<style>
	/* A cream panel, the scene's own paper colour, so picture and caption
	   read as one framed illustration on the white card. */
	.scene {
		margin: 0 0 0.8rem;
		padding: 0.4rem 0.9rem 0.7rem;
		border-radius: var(--radius-sm);
		background: #fbf5e4;
		text-align: center;
	}

	.scene img {
		display: block;
		width: min(100%, 24rem);
		height: auto;
		max-height: min(15rem, 30dvh);
		margin: 0 auto;
		object-fit: cover;
	}

	.scene figcaption {
		margin-top: 0.2rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.card {
		padding: 1.4rem 1.6rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	/* A section that fills the screen, its one tall part (the prompt, the
	   report box) taking up the slack. */
	.card.fill {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.card.center {
		margin: auto 0;
	}

	.card.center .btn {
		margin-top: 1.2rem;
	}

	h3 {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin: 0 0 0.45rem;
		font-size: var(--step-1);
	}

	/* A numbered step badge, so the three stages read as a sequence. */
	.step {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.6em;
		height: 1.6em;
		flex: none;
		border-radius: 50%;
		background: var(--navy);
		color: #fff;
		font-family: 'Inter Variable', 'Inter', sans-serif;
		font-size: 0.62em;
		font-weight: 800;
	}

	.lede {
		margin: 0 0 1.1rem;
		max-width: var(--measure);
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	/* The brief sits above the prompt as the thing to read: three short lines
	   on paper-coloured ground, the practise points last because they are what
	   the score hangs on. */
	.brief {
		width: 100%;
		margin: 0 0 0.8rem;
		padding: 0.7rem 0.95rem;
		border-inline-start: 3px solid var(--accent);
		border-radius: 0;
		border-start-end-radius: var(--radius-sm);
		border-end-end-radius: var(--radius-sm);
		background: var(--surface-alt);
		font-size: var(--step--1);
		line-height: 1.5;
	}

	/* The chapter picker wraps into rows: never a strip to scroll sideways. */
	.chapters {
		display: grid;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}
	.chapters-ask,
	.chapters-topic {
		margin: 0;
		font-size: var(--step--1);
		line-height: 1.5;
	}
	.chapters-ask {
		color: var(--ink-muted);
	}
	.chapters-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.chapter-pick {
		display: inline-flex;
		align-items: baseline;
		gap: 0.4em;
		min-height: 2.5rem;
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: transparent;
		color: inherit;
		font: inherit;
		font-size: var(--step--1);
		text-align: start;
		cursor: pointer;
	}
	.chapter-pick .tnum {
		font-weight: 700;
	}
	.chapter-pick[aria-pressed='true'] {
		border-color: var(--accent-ink);
		box-shadow: inset 0 0 0 1px var(--accent-ink);
		color: var(--accent-ink);
		font-weight: 600;
	}

	.brief p {
		margin: 0;
		max-width: none;
	}

	.brief p + p {
		margin-top: 0.25rem;
	}

	.brief-scene {
		color: var(--ink-muted);
	}

	.brief-shape {
		color: var(--ink-muted);
	}

	.brief-label {
		font-weight: 600;
	}

	.brief-points {
		color: var(--ink);
	}

	/* The prompt is machine text the learner copies, never reads closely —
	   so it is set small, monospaced and scroll-capped. */
	.prompt {
		flex: 1;
		min-height: 5rem;
		width: 100%;
		overflow: auto;
		padding: 0.95rem 1.05rem;
		margin: 0 0 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		background: var(--surface-alt);
		font-family: ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, monospace;
		font-size: 0.78rem;
		line-height: 1.6;
		white-space: pre-wrap;
		color: var(--ink-muted);
	}

	.ai-links {
		display: flex;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	.ai-links a {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.5rem 1.05rem;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		color: var(--ink);
		text-decoration: none;
		font-weight: 600;
		font-size: var(--step--1);
		transition:
			border-color var(--fast) var(--ease-out),
			color var(--fast) var(--ease-out),
			transform var(--fast) var(--ease-out);
	}

	.ai-links a:hover {
		border-color: var(--accent);
		color: var(--accent-ink);
		transform: translateY(-1px);
	}

	/* Phones keep the compact pills; the hint only earns its space on desktop. */
	.ai-hint {
		display: none;
	}

	/* Desktop: the hand-off step becomes a centred panel of three big tiles,
	   rather than a row of small pills lost in a wide card. */
	@media (min-width: 36rem) {
		.card {
			padding: 2rem 2.4rem;
		}

		.card.center {
			display: flex;
			flex-direction: column;
			align-items: center;
			text-align: center;
			padding: 2.6rem 2.4rem;
		}

		.card.center h3 {
			margin-bottom: 1.6rem;
			font-size: var(--step-2);
		}

		.ai-links {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 1rem;
			width: 100%;
			max-width: 40rem;
		}

		.ai-links a {
			position: relative;
			flex-direction: column;
			align-items: flex-start;
			gap: 0.3rem;
			padding: 1.25rem 1.3rem 1.15rem;
			border-radius: var(--radius);
			background: var(--bg);
			text-align: start;
			box-shadow: 0 1px 0 var(--line);
		}

		.ai-links a:hover {
			transform: translateY(-3px);
			box-shadow: 0 10px 24px -14px var(--navy);
		}

		.ai-links a :global(svg) {
			position: absolute;
			top: 1.15rem;
			inset-inline-end: 1.15rem;
			color: var(--ink-muted);
			transition: color var(--fast) var(--ease-out);
		}

		.ai-links a:hover :global(svg) {
			color: var(--accent-ink);
		}

		.ai-name {
			font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
			font-size: var(--step-1);
			font-weight: 700;
			color: var(--heading);
			transition: color var(--fast) var(--ease-out);
		}

		.ai-links a:hover .ai-name {
			color: var(--accent-ink);
		}

		.ai-hint {
			display: block;
			font-size: 0.78rem;
			font-weight: 500;
			color: var(--ink-muted);
		}

		.card.center .note {
			max-width: 34rem;
			margin-top: 1.4rem;
		}

		.card.center .btn {
			margin-top: 1.6rem;
		}
	}

	.note {
		margin: 0.8rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	textarea {
		flex: 1;
		min-height: 5rem;
		max-height: 16rem;
		width: 100%;
		padding: 0.72rem 0.9rem;
		margin-bottom: 1.1rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--bg);
		font: inherit;
		font-size: var(--step--1);
		resize: vertical;
		transition:
			border-color var(--fast) var(--ease-out),
			box-shadow var(--fast) var(--ease-out);
	}

	textarea:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 3px var(--accent-soft);
	}

	.result {
		position: relative;
		width: 100%;
		padding: 1rem 1.15rem;
		border-radius: var(--radius-sm);
		background: var(--wrong-bg);
		border: 1px solid var(--wrong);
	}

	.result.pass {
		background: var(--right-bg);
		border-color: var(--right);
	}

	.score {
		display: flex;
		align-items: baseline;
		gap: 0.45rem;
		margin: 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-size: var(--step-3);
		font-weight: 700;
		line-height: 1;
		color: var(--heading);
	}

	.of {
		font-size: 0.5em;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.grade {
		margin-inline-start: auto;
		font-family: 'Inter Variable', 'Inter', sans-serif;
		font-size: 0.34em;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.medal {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin: 0.45rem 0 0;
		font-size: var(--step--1);
		text-transform: capitalize;
		color: var(--ink-muted);
	}

	/* The corrections list, as the writing exercise shows it. */
	.focus {
		align-self: stretch;
		margin-top: 1rem;
		padding: 0.9rem 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-sm);
		background: var(--surface-sunken);
	}

	.focus h4 {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin: 0 0 0.5rem;
		font-size: var(--step-0);
	}

	.focus ol {
		margin: 0;
		padding-inline-start: 1.3rem;
		display: grid;
		gap: 0.4rem;
	}

	.focus li {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0.35rem;
		font-size: var(--step--1);
	}

	.said {
		text-decoration: line-through;
		color: var(--ink-muted);
	}

	.correct {
		font-weight: 600;
	}

	.fix-why {
		flex-basis: 100%;
		font-size: var(--step--2, 0.8rem);
		color: var(--accent-ink);
	}
</style>
