<script lang="ts">
	// The exercise's own corner of the forum, in a side panel: what learners
	// asked, shared and reported about this exercise, the course's notes on
	// its common mistakes, and a form to add to it. The exercise and the
	// question on screen are already filled in.
	//
	// No account needed: without one, the browser gets a silent anonymous id
	// (state/forum.svelte.ts) and the post waits for a moderator before anyone
	// else sees it — short, link-free and two minutes apart (firestore.rules).
	// The moderator switches that on or off at /backoffice/forum; while it is
	// off, posting asks for the email sign-in as before.
	import Icon from '$lib/icons/Icon.svelte';
	import AccountCard from '$lib/components/AccountCard.svelte';
	import PostingAs from '$lib/components/forum/PostingAs.svelte';
	import { announce } from '$lib/a11y.svelte';
	import {
		ANON_LIMITS,
		EXERCISE_POST_KINDS,
		LIMITS,
		REPORT_KINDS,
		ago,
		defaultName,
		hasLink,
		postTitle,
		reportBody,
		reportTitle,
		validName,
		type CourseNote,
		type ExerciseVideo,
		type ExercisePostKind,
		type ForumPost,
		type ForumThread,
		type QuestionRef,
		type ReportKind,
		type ReportTarget,
		LANG_NAMES,
		postLang,
		splitByLang
	} from '$lib/domain/forum';
	import {
		anonPostingOpen,
		createThread,
		describeForumError,
		listPosts,
		listThreads,
		myLikes,
		setLike
	} from '$lib/services/forum';
	import { track } from '$lib/services/analytics';
	import { t, tk, tn } from '$lib/i18n/t';
	import { lang } from '$lib/i18n/lang.svelte';
	import { learning } from '$lib/domain/learning';
	import { account } from '$lib/state/account.svelte';
	import { forum } from '$lib/state/forum.svelte';
	import { untrack } from 'svelte';

	let {
		target,
		/** True while the panel is on screen; the posts load then. */
		open,
		/** The exercise's written common mistakes, shown as the course's notes. */
		notes = [],
		/** Explainer videos the owner picked for this exercise: links out, never embedded. */
		videos = [],
		/** What the form starts on when the panel opens on it ("Report a problem"). */
		startWith = null,
		/** Tells the page how many posts there are, for the count on its button. */
		onCount
	}: {
		target: ReportTarget;
		open: boolean;
		notes?: CourseNote[];
		videos?: ExerciseVideo[];
		startWith?: ExercisePostKind | null;
		onCount?: (n: number) => void;
	} = $props();

	/** The language the exercise teaches: its sentences are read in that voice. */
	const taughtLang = $derived(learning(target.courseId).code);

	type Filter = 'all' | ExercisePostKind;
	type View = 'list' | 'write' | 'sent';

	let view = $state<View>('list');
	let filter = $state<Filter>('all');
	let threads = $state<ForumThread[]>([]);
	/** The learner's own posts here that still wait for a moderator. */
	let waiting = $state<ForumThread[]>([]);
	let phase = $state<'idle' | 'loading' | 'ready' | 'failed'>('idle');
	let loadedFor: string | null = null;

	// -- the form --
	let kind = $state<ExercisePostKind>('question');
	let reportKind = $state<ReportKind | ''>('');
	let text = $state('');
	let name = $state('');
	let questionNumber = $state<number | ''>('');
	let busy = $state(false);
	let error = $state<string | null>(null);
	let sent = $state<ForumThread | null>(null);
	/** Null until checked: may this browser post without an account? */
	let anonOpen = $state<boolean | null>(null);

	// -- reading a post --
	let expanded = $state<string | null>(null);
	let replies = $state<Record<string, ForumPost[]>>({});
	/** Posts about one question stay folded until asked for: they may give the answer away. */
	let revealed = $state<Set<string>>(new Set());
	let liked = $state<Set<string>>(new Set());
	let liking = false;

	const onScreen = $derived<QuestionRef | null>(target.question ?? null);
	const quizId = $derived(target.quizId ?? '');

	$effect(() => {
		if (!open || !quizId || loadedFor === quizId) return;
		loadedFor = quizId;
		void load(quizId);
	});

	// A new opening from "Report a problem" lands on the form, on Problem.
	$effect(() => {
		if (open && startWith) {
			const k = startWith;
			untrack(() => startWriting(k));
		}
	});

	async function load(id: string) {
		phase = 'loading';
		try {
			const got = await listThreads({ quizId: id, limit: 40 });
			if (id !== quizId) return;
			threads = got;
			phase = 'ready';
			onCount?.(got.length + notes.length + videos.length);
			// Only a browser that posted before has an id to look for.
			const me = await forum.identity(false).catch(() => null);
			if (me && id === quizId) {
				const mine = await listThreads({ authorUid: me.uid, limit: 50 }).catch(() => []);
				waiting = mine.filter((t) => t.quizId === id && !t.visible);
			}
		} catch {
			phase = 'failed';
		}
	}

	const counts = $derived({
		all: threads.length + notes.length + videos.length,
		question: threads.filter((t) => t.category === 'question').length + notes.length,
		tip: threads.filter((t) => t.category === 'tip').length,
		report: threads.filter((t) => t.category === 'report').length
	});
	const shown = $derived(filter === 'all' ? threads : threads.filter((t) => t.category === filter));
	/** Your language and English first; posts in other languages fold below. */
	const byLang = $derived(splitByLang(shown, lang.local ?? 'en'));
	let farOpen = $state(false);
	const showNotes = $derived(filter === 'all' || filter === 'question');

	const KIND_LABEL: Record<ExercisePostKind, string> = {
		question: tk('Question'),
		tip: tk('Tip'),
		report: tk('Problem')
	};
	const FILTER_LABEL: Record<Filter, string> = {
		all: tk('All'),
		question: tk('Questions'),
		tip: tk('Tips'),
		report: tk('Problems')
	};

	// -- writing --------------------------------------------------------------

	function startWriting(k: ExercisePostKind = 'question') {
		kind = k;
		error = null;
		sent = null;
		questionNumber = onScreen?.number ?? '';
		view = 'write';
		void forum.loadAnonName().then(() => (name ||= forum.anonName));
		if (!account.signedIn && anonOpen === null) void anonPostingOpen().then((v) => (anonOpen = v));
	}

	const asAnon = $derived(!account.signedIn);
	const maxLength = $derived(asAnon ? ANON_LIMITS.body : LIMITS.body - 600);
	const textOk = $derived(kind === 'report' ? Boolean(reportKind) && (reportKind !== 'other' || text.trim().length >= 5) : text.trim().length >= 5);
	const linkInText = $derived(asAnon && (hasLink(text) || hasLink(name)));
	const nameOk = $derived(!asAnon || validName(name));
	const canSend = $derived(textOk && nameOk && !linkInText && !busy);

	const PLACEHOLDER: Record<ExercisePostKind, string> = {
		question: tk('What is unclear? For example: why is it “dem” here and not “den”?'),
		tip: tk('How do you remember this? A trick, a rhyme, a pattern you noticed.'),
		report: tk('What did you type, what did you expect, what happened?')
	};

	async function send(event: SubmitEvent) {
		event.preventDefault();
		if (!canSend) return;
		busy = true;
		error = null;
		try {
			const me = await forum.identity(true);
			if (!me) throw new Error('no identity');
			const question: QuestionRef | null =
				typeof questionNumber === 'number' && questionNumber > 0
					? onScreen && onScreen.number === questionNumber
						? onScreen
						: { number: questionNumber, total: onScreen?.total ?? 0, text: '' }
					: null;
			const where: ReportTarget = { ...target, question };
			const author = me.anon ? name.trim() : forum.name || defaultName(account.email);
			if (me.anon) await forum.rememberAnonName(author);
			const title = kind === 'report' && reportKind ? reportTitle(reportKind, where) : postTitle(text);
			// Without an account the whole body, reference lines included, must fit ANON_LIMITS.body.
			const body =
				kind === 'report'
					? reportBody(me.anon ? text.slice(0, 300) : text, where).slice(0, me.anon ? ANON_LIMITS.body : LIMITS.body)
					: text.trim().slice(0, maxLength);
			const id = await createThread(me.uid, author, {
				category: kind,
				title,
				body: body || title,
				notify: true,
				target: where,
				reportKind: kind === 'report' && reportKind ? reportKind : undefined,
				anon: me.anon,
				lang: lang.local ?? 'en'
			});
			const now = Date.now();
			const thread: ForumThread = {
				id,
				category: kind,
				title,
				body: body || title,
				authorUid: me.uid,
				authorName: author,
				createdAt: now,
				updatedAt: now,
				replyCount: 0,
				lastReplyAt: null,
				lastReplyName: null,
				status: 'open',
				notify: true,
				likeCount: 0,
				visible: !me.anon,
				anon: me.anon,
				lang: lang.local ?? 'en',
				courseId: where.courseId,
				quizId: where.quizId,
				quizTitle: where.quizTitle,
				quizType: where.quizType,
				level: where.level,
				questionNumber: question?.number,
				questionText: question?.text || undefined,
				reportKind: kind === 'report' && reportKind ? reportKind : undefined
			};
			if (me.anon) waiting = [thread, ...waiting];
			else {
				threads = [thread, ...threads];
				forum.filed(thread);
				onCount?.(threads.length + notes.length + videos.length);
			}
			sent = thread;
			view = 'sent';
			track('forum_post', { kind, anon: me.anon, quiz: quizId, course: target.courseId });
			if (kind === 'report') track('forum_report', { course: target.courseId, quiz: quizId, kind: reportKind });
			announce(t('Sent.'));
			text = '';
			reportKind = '';
		} catch (cause) {
			error = describeForumError(cause);
		} finally {
			busy = false;
		}
	}

	// -- reading --------------------------------------------------------------

	async function toggle(thread: ForumThread) {
		if (expanded === thread.id) {
			expanded = null;
			return;
		}
		expanded = thread.id;
		if (!replies[thread.id] && thread.replyCount > 0) {
			const got = await listPosts(thread.id).catch(() => []);
			replies = { ...replies, [thread.id]: got };
		}
	}

	function reveal(id: string) {
		revealed = new Set([...revealed, id]);
	}

	/** "This helped": a like on the topic. Without an account it uses the silent id. */
	async function helped(thread: ForumThread) {
		if (liking) return;
		liking = true;
		const on = !liked.has(thread.id);
		// Optimistic: the heart and the count move now, and move back if refused.
		const apply = (likedNow: boolean, delta: number) => {
			const next = new Set(liked);
			if (likedNow) next.add(thread.id);
			else next.delete(thread.id);
			liked = next;
			threads = threads.map((x) => (x.id === thread.id ? { ...x, likeCount: Math.max(0, x.likeCount + delta) } : x));
		};
		apply(on, on ? 1 : -1);
		try {
			const me = await forum.identity(true);
			if (!me) throw new Error('no identity');
			await setLike(thread.id, null, me.uid, on);
		} catch (cause) {
			apply(!on, on ? -1 : 1);
			error = describeForumError(cause);
		} finally {
			liking = false;
		}
	}

	// Which posts here this browser has liked, once there is an id to ask with.
	const idsKey = $derived(phase === 'ready' ? threads.map((x) => x.id).join(',') : '');
	$effect(() => {
		if (!idsKey) return;
		const ids = idsKey.split(',');
		void forum.identity(false).then(async (me) => {
			if (!me) return;
			const sets = await Promise.all(ids.map((id) => myLikes(id, [], me.uid).catch(() => new Set<string>())));
			liked = new Set(ids.filter((_, i) => sets[i].has('thread')));
		}).catch(() => {});
	});

	/** The learner's own words: the body without the report's appended "where" lines. */
	function ownText(thread: ForumThread): string {
		const cut = thread.body.indexOf('\n—');
		return (cut >= 0 ? thread.body.slice(0, cut) : thread.body).trim();
	}
</script>

{#snippet postItem(th: ForumThread, far: boolean)}
	{@const hidden = Boolean(th.questionNumber) && !revealed.has(th.id) && th.category !== 'report'}
	<li class="post">
		<p class="top">
			<span class="tag {th.category}">{t(KIND_LABEL[th.category as ExercisePostKind] ?? 'Question')}</span>
			{#if th.status !== 'open'}<span class="tag ok">{th.status === 'fixed' ? t('Fixed') : t('Answered')}</span>{/if}
			{#if far}<span class="tag lang" lang={postLang(th)}>{LANG_NAMES[postLang(th)] ?? postLang(th)}</span>{/if}
			<span>{th.authorName} · {ago(th.createdAt)}</span>
			{#if th.questionNumber}<span class="q tnum">{t('Question {n}', { n: th.questionNumber })}</span>{/if}
		</p>
		{#if hidden}
			<button type="button" class="reveal" onclick={() => reveal(th.id)}>
				{t('Show (it may give away the answer)')}
			</button>
		{:else}
			<p class="text" dir="auto">{th.category === 'report' ? th.title : ownText(th) || th.title}</p>
			{#if th.category === 'report' && ownText(th)}<p class="text small" dir="auto">{ownText(th)}</p>{/if}
		{/if}
		<div class="actions">
			{#if th.replyCount}
				<button type="button" class="link" aria-expanded={expanded === th.id} onclick={() => toggle(th)}>
					<Icon name="chat" size="1em" /> {tn(th.replyCount, '{n} answer', '{n} answers')}
				</button>
			{/if}
			{#if th.category === 'tip'}
				<button type="button" class="helped" class:on={liked.has(th.id)} aria-pressed={liked.has(th.id)} onclick={() => helped(th)}>
					<Icon name="heart" size="1em" /> {t('This helped')}{#if th.likeCount}<span class="tnum"> · {th.likeCount}</span>{/if}
				</button>
			{/if}
			<a class="link" href="/forum/{th.id}">{t('Open')}</a>
		</div>
		{#if expanded === th.id && replies[th.id]}
			{#each replies[th.id] as r (r.id)}
				<div class="reply">
					<span class="who">{r.authorName}</span>
					<span dir="auto">{r.body}</span>
				</div>
			{/each}
		{/if}
	</li>
{/snippet}

<div class="posts">
	{#if view === 'list'}
		<p class="intro">{t('Questions, tips and problems about this exercise, from learners and from the course.')}</p>

		<div class="filters" role="group" aria-label={t('Show')}>
			{#each ['all', ...EXERCISE_POST_KINDS] as f (f)}
				<button type="button" class="f" aria-pressed={filter === f} onclick={() => (filter = f as Filter)}>
					{t(FILTER_LABEL[f as Filter])}{#if counts[f as Filter]}<span class="n tnum">{counts[f as Filter]}</span>{/if}
				</button>
			{/each}
		</div>

		{#if waiting.length}
			<ul class="list">
				{#each waiting as w (w.id)}
					<li class="post mine">
						<p class="top">
							<span class="tag {w.category}">{t(KIND_LABEL[w.category as ExercisePostKind] ?? 'Question')}</span>
							<span class="tag wait">{t('Waiting for a check')}</span>
							<span>{t('You')} · {ago(w.createdAt)}</span>
						</p>
						<p class="text">{ownText(w) || w.title}</p>
					</li>
				{/each}
			</ul>
		{/if}

		{#if phase === 'loading'}
			<p class="muted" role="status">{t('Loading…')}</p>
		{:else if phase === 'failed'}
			<p class="muted">{t("Couldn't load the posts right now.")}</p>
		{/if}

		{#if filter === 'all' && videos.length}
			<ul class="list">
				{#each videos as v (v.id)}
					<li class="post video">
						<p class="top"><span class="tag course">{t('From the course')}</span><span>{v.kind === 'topic' ? t('A video on the same topic') : t('A video that explains this')}</span></p>
						<a class="watch" href="https://www.youtube.com/watch?v={v.id}" target="_blank" rel="noopener noreferrer">
							<span class="play" aria-hidden="true">▶</span>
							<span class="watch-text">
								<span class="watch-title" lang={v.lang ?? 'en'}>{v.title}</span>
								<span class="watch-meta">{v.channel} · {t('{n} min on YouTube', { n: v.minutes })} ↗</span>
							</span>
						</a>
					</li>
				{/each}
			</ul>
		{/if}

		<ul class="list">
			{#each byLang.near as th (th.id)}
				{@render postItem(th, false)}
			{/each}

			{#if showNotes}
				{#each notes as n, i (i)}
					<li class="post course">
						<p class="top"><span class="tag course">{t('From the course')}</span><span>{t('A common mistake')}</span></p>
						<p class="text">{t('Why not “{wrong}”?', { wrong: n.wrong })}</p>
						<div class="reply">
							<span class="who">{t('The course')}</span>
							<span><strong lang={taughtLang}>{n.right}</strong>{#if n.why}{' '}{n.why}{/if}</span>
						</div>
					</li>
				{/each}
			{/if}
		</ul>

		{#if byLang.far.length}
			<section class="far">
				<button type="button" class="fold" aria-expanded={farOpen} onclick={() => (farOpen = !farOpen)}>
					<Icon name="chat" size="1em" /> {t('In other languages ({n})', { n: byLang.far.length })}
					<span aria-hidden="true">{farOpen ? '▴' : '▾'}</span>
				</button>
				{#if farOpen}
					<ul class="list">
						{#each byLang.far as th (th.id)}
							{@render postItem(th, true)}
						{/each}
					</ul>
				{/if}
			</section>
		{/if}

		{#if phase === 'ready' && !shown.length && !(showNotes && notes.length) && !waiting.length}
			<p class="muted">{t('Nothing here yet. Be the first to ask or share.')}</p>
		{/if}

		<div class="foot">
			<button type="button" class="btn" onclick={() => startWriting(filter === 'all' ? 'question' : (filter as ExercisePostKind))}>
				<Icon name="pen" size="1em" /> {t('Ask or share')}
			</button>
			<a class="to-forum" href="/forum">{t('All exercises on the forum')} <Icon name="arrowRight" size="1em" /></a>
		</div>
	{:else if view === 'write'}
		<button type="button" class="back" onclick={() => (view = 'list')}><Icon name="arrowLeft" size="1em" /> {t('Back to the posts')}</button>

		{#if asAnon && anonOpen === false}
			<section class="gate">
				<p>{t('Posting needs a sign-in right now. It takes one email, and no password.')}</p>
				<AccountCard heading={false} returnTo={target.quizId ? `/course/${target.courseId}/quiz/${target.quizId}` : undefined} />
			</section>
		{:else}
			<form class="form" onsubmit={send}>
				<div class="seg" role="radiogroup" aria-label={t('What is it?')}>
					{#each EXERCISE_POST_KINDS as k (k)}
						<button type="button" role="radio" aria-checked={kind === k} onclick={() => (kind = k)}>{t(KIND_LABEL[k])}</button>
					{/each}
				</div>

				<div class="about">
					{#if onScreen}
						<span class="muted tnum">{t('Question {i} of {n}', { i: onScreen.number, n: onScreen.total })}</span>
						{#if onScreen.text}<span class="quote" lang={taughtLang}>{onScreen.text}</span>{/if}
					{:else}
						<span class="muted">{t('About the whole exercise')}</span>
					{/if}
				</div>

				{#if kind === 'report'}
					<label class="field">
						<span>{t('What is wrong?')}</span>
						<select bind:value={reportKind} required>
							<option value="" disabled>{t('Choose one…')}</option>
							{#each REPORT_KINDS as k (k.id)}
								<option value={k.id}>{t(k.label)}</option>
							{/each}
						</select>
					</label>
				{/if}

				{#if onScreen}
					<label class="field small">
						<span>{t('Question number')}</span>
						<input type="number" min="1" max={onScreen.total || undefined} bind:value={questionNumber} class="tnum" />
					</label>
				{/if}

				<label class="field">
					<span>{kind === 'question' ? t('Your question') : kind === 'tip' ? t('Your tip') : t('Tell us more (optional)')}</span>
					<textarea bind:value={text} rows="4" maxlength={maxLength} placeholder={t(PLACEHOLDER[kind])} dir="auto"></textarea>
					<span class="count tnum">{text.length} / {maxLength}</span>
				</label>

				{#if asAnon}
					<label class="field">
						<span>{t('Name shown with your post')}</span>
						<input type="text" bind:value={name} maxlength={LIMITS.name} autocomplete="nickname" />
					</label>
					<p class="small">{t('No account needed. Your post appears for everyone once we have checked it. Links are not allowed.')}</p>
				{:else}
					<PostingAs />
				{/if}

				{#if linkInText}
					<p class="bad" role="alert"><Icon name="info" size="1.05em" /><span>{t('Please take the link out: posts without an account may not contain links.')}</span></p>
				{/if}
				{#if error}
					<p class="bad" role="alert"><Icon name="info" size="1.05em" /><span>{error}</span></p>
				{/if}

				<button type="submit" class="btn send" disabled={!canSend}>{busy ? t('Sending…') : t('Post')}</button>
			</form>
		{/if}
	{:else if sent}
		<section class="sent" role="status">
			<p class="ok"><Icon name="check" size="1.1em" /><strong>{t('Sent')}</strong></p>
			<p>
				{#if sent.anon}
					{t('We check every post before it goes public, usually within a day. The answer will appear here, in this exercise, on this device.')}
				{:else}
					{t('It is on the forum now. When someone answers, you will see it here and on the forum.')}
				{/if}
			</p>
			<div class="actions">
				<button type="button" class="btn" onclick={() => (view = 'list')}>{t('Back to the posts')}</button>
				{#if !sent.anon}<a class="btn btn-ghost" href="/forum/{sent.id}">{t('Open the topic')}</a>{/if}
			</div>
		</section>
	{/if}
</div>

<style>
	.posts {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.intro,
	.muted {
		margin: 0;
		max-width: none;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.f {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.3rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink-muted);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	.f[aria-pressed='true'] {
		border-color: var(--navy);
		background: var(--navy);
		color: #fff;
	}

	.n {
		font-size: 0.75em;
		opacity: 0.8;
	}

	.list {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.post {
		display: grid;
		gap: 0.35rem;
		padding: 0.8rem 0;
		border-top: 1px solid var(--line);
	}

	.top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		margin: 0;
		max-width: none;
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.tag {
		padding: 0.05rem 0.5rem;
		border-radius: 999px;
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.03em;
		text-transform: uppercase;
		background: var(--surface-alt);
		color: var(--ink-muted);
	}

	.tag.question {
		background: #e6edf6;
		color: var(--navy);
	}

	.tag.tip {
		background: #f6eed7;
		color: var(--ochre-ink);
	}

	.tag.report {
		background: var(--wrong-bg);
		color: var(--wrong);
	}

	.tag.ok {
		background: var(--right-bg);
		color: var(--right);
	}

	.tag.course {
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.watch {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--surface);
		color: var(--ink);
		text-decoration: none;
		transition: border-color var(--fast) var(--ease-out);
	}

	.watch:hover {
		border-color: var(--accent);
	}

	.play {
		display: inline-grid;
		place-items: center;
		flex: none;
		width: 2.2rem;
		height: 2.2rem;
		border-radius: 50%;
		background: var(--accent-soft);
		color: var(--accent-ink);
		font-size: 0.85rem;
	}

	.watch-text {
		display: grid;
		gap: 0.1rem;
		min-width: 0;
	}

	.watch-title {
		font-weight: 700;
		color: var(--heading);
	}

	.watch-meta {
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.far {
		padding-top: 0.6rem;
		border-top: 1px solid var(--line);
	}

	.fold {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink-muted);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	.fold[aria-expanded='true'] {
		color: var(--ink);
		border-color: var(--line-strong);
	}

	.tag.lang {
		text-transform: none;
		letter-spacing: 0;
	}

	.tag.wait {
		border: 1px dashed var(--line-strong);
	}

	.q {
		margin-inline-start: auto;
	}

	.text {
		margin: 0;
		max-width: none;
		white-space: pre-line;
	}

	.text.small,
	.small {
		margin: 0;
		max-width: none;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.reveal,
	.link,
	.helped {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--accent-ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		text-decoration: none;
		cursor: pointer;
	}

	.reveal {
		justify-self: start;
		padding: 0.4rem 0.7rem;
		border: 1px dashed var(--line-strong);
		border-radius: 6px;
		color: var(--ink-muted);
	}

	.helped {
		color: var(--ink-muted);
	}

	.helped.on {
		color: var(--accent-ink);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.9rem;
	}

	.reply {
		display: grid;
		gap: 0.15rem;
		margin-inline-start: 0.6rem;
		padding: 0.45rem 0.7rem;
		border-inline-start: 3px solid var(--right);
		border-radius: 0 6px 6px 0;
		background: var(--right-bg);
		font-size: var(--step--1);
	}

	.who {
		font-size: 0.74rem;
		font-weight: 700;
		color: var(--right);
	}

	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--line);
	}

	.to-forum {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		font-size: var(--step--1);
		font-weight: 700;
		text-decoration: none;
	}

	.back {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink-muted);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	.form {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.seg {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border: 1px solid var(--line-strong);
		border-radius: 8px;
		overflow: hidden;
	}

	.seg button {
		padding: 0.55rem 0.3rem;
		border: 0;
		background: var(--surface);
		color: var(--ink-muted);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 700;
		cursor: pointer;
	}

	.seg button + button {
		border-inline-start: 1px solid var(--line-strong);
	}

	.seg button[aria-checked='true'] {
		background: var(--navy);
		color: #fff;
	}

	.about {
		display: grid;
		gap: 0.15rem;
		padding: 0.6rem 0.8rem;
		border-radius: 8px;
		background: var(--surface-alt);
		font-size: var(--step--1);
	}

	.quote {
		font-family: var(--font-serif, inherit);
		font-weight: 600;
		color: var(--heading);
	}

	.field {
		display: grid;
		gap: 0.3rem;
	}

	.field > span:first-child {
		font-size: var(--step--1);
		font-weight: 600;
	}

	.field select,
	.field textarea,
	.field input {
		width: 100%;
		padding: 0.55rem 0.8rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
	}

	.field.small input {
		width: 7rem;
	}

	.field textarea {
		resize: vertical;
		min-height: 6rem;
	}

	.count {
		justify-self: end;
		font-size: 0.74rem;
		color: var(--ink-muted);
	}

	.send {
		align-self: flex-start;
	}

	.bad {
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
		max-width: none;
		margin: 0;
		padding: 0.6rem 0.9rem;
		border: 1px solid var(--wrong);
		border-radius: var(--radius-sm);
		background: var(--wrong-bg);
		color: var(--wrong);
		font-size: var(--step--1);
	}

	.gate p,
	.sent p {
		margin: 0 0 0.9rem;
		max-width: none;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.ok {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.7rem 0.9rem;
		border: 1px solid var(--right);
		border-radius: var(--radius-sm);
		background: var(--right-bg);
		color: var(--right) !important;
	}
</style>
