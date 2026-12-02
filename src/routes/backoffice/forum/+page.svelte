<script lang="ts">
	// The moderator's forum desk: posts made without an account wait here until
	// approved, the switch for posting without an account, and a one-time fix
	// for topics written before approval existed. Only a forum moderator (a
	// forum_admins/{uid} document) gets anything: the Firestore rules refuse
	// everyone else, so this page is only the view. Not in the sitemap, noindex.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { page } from '$app/state';
	import { account } from '$lib/state/account.svelte';
	import { forum } from '$lib/state/forum.svelte';
	import { openSignIn } from '$lib/state/signin.svelte';
	import { ago, categoryLabel, LANG_NAMES, postLang, reportKindLabel, translateHref, type ForumThread } from '$lib/domain/forum';
	import {
		anonPostingOpen,
		approveThread,
		backfillVisible,
		deleteThread,
		describeForumError,
		listThreads,
		setAnonPosting
	} from '$lib/services/forum';

	let waiting = $state<ForumThread[]>([]);
	let anonOpen = $state<boolean | null>(null);
	let phase = $state<'idle' | 'loading' | 'ready'>('idle');
	let error = $state('');
	let fixed = $state<number | null>(null);
	let confirming = $state<string | null>(null);

	$effect(() => {
		if (account.signedIn) void forum.refresh();
	});

	$effect(() => {
		if (forum.admin && phase === 'idle') void load();
	});

	async function load() {
		phase = 'loading';
		error = '';
		try {
			const [list, open] = await Promise.all([listThreads({ visible: false, limit: 100 }), anonPostingOpen()]);
			waiting = list;
			anonOpen = open;
		} catch (cause) {
			error = describeForumError(cause);
		} finally {
			phase = 'ready';
		}
	}

	async function approve(t: ForumThread) {
		try {
			await approveThread(t.id);
			waiting = waiting.filter((x) => x.id !== t.id);
		} catch (cause) {
			error = describeForumError(cause);
		}
	}

	async function remove(t: ForumThread) {
		try {
			await deleteThread(t.id);
			waiting = waiting.filter((x) => x.id !== t.id);
			confirming = null;
		} catch (cause) {
			error = describeForumError(cause);
		}
	}

	async function toggleAnon() {
		const next = !anonOpen;
		try {
			await setAnonPosting(next);
			anonOpen = next;
		} catch (cause) {
			error = describeForumError(cause);
		}
	}

	async function fixOld() {
		try {
			fixed = await backfillVisible();
		} catch (cause) {
			error = describeForumError(cause);
		}
	}

	/** The poster's words, without a report's appended reference lines. */
	function ownText(t: ForumThread): string {
		const cut = t.body.indexOf('\n—');
		return (cut >= 0 ? t.body.slice(0, cut) : t.body).trim();
	}
</script>

<Seo title="Forum desk" description="The forum moderator's approval queue." path="/backoffice/forum" noindex />

<SiteNav courseHref={page.data.site?.courseHref ?? '/'} />

<main class="page page-wide">
	<a class="back-link" href="/backoffice"><Icon name="arrowLeft" size="1em" /> Back office</a>
	<h1>Forum desk</h1>

	{#if !account.available}
		<p class="muted">This build has no Firebase project configured.</p>
	{:else if !account.signedIn}
		<p class="muted">Sign in with a moderator's account to see this page.</p>
		<button type="button" class="btn" onclick={openSignIn}>Sign in</button>
	{:else if !forum.loaded}
		<p class="muted" role="status">Checking your account…</p>
	{:else if !forum.admin}
		<p class="muted">This account is not a forum moderator. Add a <code>forum_admins/&lt;uid&gt;</code> document in the Firebase console.</p>
	{:else}
		{#if error}<p class="err" role="alert">{error}</p>{/if}

		<section class="switch" aria-labelledby="anon-h">
			<div>
				<h2 id="anon-h">Posting without an account</h2>
				<p class="muted">
					On: anyone can post a question, tip or problem from an exercise, without signing in. Their post is
					hidden until you approve it here, may not contain links, and one browser can post once every two
					minutes. Off: posting needs the email sign-in, as before.
				</p>
			</div>
			<button type="button" class="btn" class:ghost={!anonOpen} aria-pressed={anonOpen === true} onclick={toggleAnon} disabled={anonOpen === null}>
				{anonOpen === null ? '…' : anonOpen ? 'On — switch off' : 'Off — switch on'}
			</button>
		</section>

		<section aria-labelledby="wait-h">
			<div class="head">
				<h2 id="wait-h">Waiting for approval <span class="tnum count">{waiting.length}</span></h2>
				<button type="button" class="btn ghost" onclick={load} disabled={phase === 'loading'}>
					{phase === 'loading' ? 'Loading…' : 'Refresh'}
				</button>
			</div>
			{#if phase === 'ready' && !waiting.length}
				<p class="muted">Nothing waiting.</p>
			{/if}
			<ul class="queue">
				{#each waiting as t (t.id)}
					<li>
						<p class="meta">
							<span class="chip">{categoryLabel(t.category)}</span>
							{#if t.reportKind}<span class="chip">{reportKindLabel(t.reportKind)}</span>{/if}
							{#if postLang(t) !== 'en'}<span class="chip" lang={postLang(t)}>{LANG_NAMES[postLang(t)] ?? postLang(t)}</span>{/if}
							<strong>{t.authorName}</strong> · {ago(t.createdAt)}
						</p>
						{#if t.quizTitle}
							<p class="where">
								{#if t.courseId && t.quizId}<a href="/course/{t.courseId}/quiz/{t.quizId}">{t.quizTitle}</a>{:else}{t.quizTitle}{/if}
								{#if t.level}· {t.level}{/if}
								{#if t.questionNumber}· question {t.questionNumber}{/if}
								{#if t.questionText}<span class="quote">“{t.questionText}”</span>{/if}
							</p>
						{/if}
						<p class="text" dir="auto">{ownText(t) || t.title}</p>
						<div class="actions">
							<button type="button" class="btn" onclick={() => approve(t)}><Icon name="check" size="1em" /> Approve</button>
							<a class="btn ghost" href="/forum/{t.id}">Open to answer</a>
							{#if postLang(t) !== 'en'}
								<a class="btn ghost" href={translateHref(ownText(t) || t.title)} target="_blank" rel="noopener noreferrer">Translate ↗</a>
							{/if}
							{#if confirming === t.id}
								<button type="button" class="btn danger" onclick={() => remove(t)}>Yes, delete</button>
								<button type="button" class="btn-quiet" onclick={() => (confirming = null)}>Cancel</button>
							{:else}
								<button type="button" class="btn ghost" onclick={() => (confirming = t.id)}><Icon name="trash" size="1em" /> Delete</button>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<section class="fix" aria-labelledby="fix-h">
			<h2 id="fix-h">Topics from before approval</h2>
			<p class="muted">
				Topics written before approval existed carry no "approved" mark, so the forum hides them. Run this once
				after the new database rules are deployed.
			</p>
			<button type="button" class="btn ghost" onclick={fixOld}>Mark old topics as approved</button>
			{#if fixed !== null}<p class="muted" role="status">{fixed === 0 ? 'Nothing to fix.' : `${fixed} topics marked.`}</p>{/if}
		</section>
	{/if}
</main>

<style>
	section {
		margin-top: 1.75rem;
	}

	h2 {
		margin: 0 0 0.4rem;
		font-size: var(--step-1);
	}

	.muted {
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.err {
		padding: 0.6rem 0.9rem;
		border: 1px solid var(--wrong);
		border-radius: var(--radius-sm);
		background: var(--wrong-bg);
		color: var(--wrong);
	}

	.switch {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1rem 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.switch > div {
		flex: 1 1 22rem;
		min-width: 0;
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.count {
		font-size: 0.8em;
		color: var(--ink-muted);
	}

	.queue {
		margin: 0.5rem 0 0;
		padding: 0;
		list-style: none;
	}

	.queue li {
		display: grid;
		gap: 0.4rem;
		padding: 0.9rem 0;
		border-top: 1px solid var(--line);
	}

	.meta,
	.where {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		margin: 0;
		max-width: none;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.quote {
		flex-basis: 100%;
		font-style: italic;
		color: var(--ink);
	}

	.chip {
		padding: 0.05rem 0.55rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 700;
	}

	.text {
		margin: 0;
		max-width: 70ch;
		white-space: pre-line;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.danger {
		background: var(--wrong);
		border-color: var(--wrong);
	}
</style>
