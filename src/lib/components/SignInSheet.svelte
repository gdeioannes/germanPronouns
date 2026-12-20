<script lang="ts">
	// The one sign-in sheet, mounted once in the root layout and opened from
	// anywhere via `openSignIn()`. The emailed link brings the learner back to
	// the page they opened it from.
	import { page } from '$app/state';
	import Sheet from '$lib/components/Sheet.svelte';
	import AccountCard from '$lib/components/AccountCard.svelte';
	import { account } from '$lib/state/account.svelte';
	import { signInPanel } from '$lib/state/signin.svelte';
	import { lang } from '$lib/i18n/lang.svelte';
	import { englishLearner, myCourses } from '$lib/state/courses.svelte';
	import { accountT } from '$lib/domain/accountWording';
	import { learning } from '$lib/domain/learning';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import Icon from '$lib/icons/Icon.svelte';

	// A learner of the English course signs in in Spanish (domain/accountWording).
	const spanish = $derived(englishLearner(page.url.pathname));
	const f = $derived(accountT(spanish));

	// The pathname alone at prerender time (the query string is off limits
	// there, and unknown anyway); the full address once in the browser.
	const returnTo = $derived(
		typeof window === 'undefined' ? page.url.pathname : page.url.pathname + page.url.search
	);

	// The courses in use: the ones the learner follows, among those their
	// language has. Read once the sheet is opened.
	$effect(() => {
		if (signInPanel.open) void myCourses.load();
	});
	const mine = $derived(myCourses.list.filter((c) => myCourses.following.includes(c.id)));
	const courseName = (id: string) => {
		const l = learning(id);
		const own = lang.pt ? l.namePt : lang.ar ? l.nameAr : l.nameEs;
		return spanish ? own[0].toUpperCase() + own.slice(1) : l.name;
	};
	const close = () => (signInPanel.open = false);
</script>

<!-- Signing in is English, and Spanish for the English course: the other
     second languages have no sign-in sheet. -->
{#if account.available && (!lang.limited || spanish)}
	<Sheet bind:open={signInPanel.open} title={account.signedIn ? f('Your account') : f('Sign in')} id="sign-in-sheet">
		<!-- The pitch is for whoever has not signed in yet. -->
		{#if !account.signedIn}
			<p class="why">
				{f('Everything works without an account. Signing in backs your progress up, carries it to your phone, and lets you post on the forum.')}
			</p>
		{/if}
		<AccountCard heading={false} {returnTo} reason="One email, no password." coursesLink={false} />

		<!-- Signed in, the sheet is the account's own page: the courses in use,
		     and the ways on to the settings. -->
		{#if account.signedIn}
			<section class="block">
				<h3>{f('Your courses')}</h3>
				<ul class="courses">
					{#each mine as c (c.id)}
						<li>
							<a href="/course/{c.id}" onclick={close}>
								<CourseFlag courseId={c.id} size="1.7rem" />
								<span class="name"><strong>{courseName(c.id)}</strong><small>{c.level}</small></span>
								{#if c.id === myCourses.active}
									<span class="on"><Icon name="check" size="1em" stroke={2.5} /> {f('Current')}</span>
								{:else}
									<span class="go">{f('Open')} <span aria-hidden="true">→</span></span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
				{#if myCourses.list.length > 1}
					<a class="more" href="/settings#courses" onclick={close}>{f('Add or remove a course')}</a>
				{/if}
			</section>

			<section class="block">
				<h3>{f('Settings')}</h3>
				<ul class="links">
					<li><a href="/settings" onclick={close}>{f('All settings')} <span aria-hidden="true">→</span></a></li>
					<li><a href="/settings#your-data" onclick={close}>{f('Download or delete your data')} <span aria-hidden="true">→</span></a></li>
				</ul>
			</section>
		{/if}
		{#snippet footer()}
			<button type="button" class="btn btn-ghost close" onclick={() => (signInPanel.open = false)}>
				{account.signedIn ? f('Done') : f('Not now')}
			</button>
		{/snippet}
	</Sheet>
{/if}

<style>
	.why {
		margin: 0 0 1rem;
		max-width: none;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.close {
		width: 100%;
	}

	.block {
		margin-top: 1.5rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--line);
	}

	h3 {
		margin: 0 0 0.5rem;
		color: var(--ink-muted);
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.courses a {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-height: 3.25rem;
		padding: 0.5rem 0.6rem;
		margin-inline: -0.6rem;
		border-radius: 6px;
		color: var(--ink);
		text-decoration: none;
	}

	.courses a:hover {
		background: var(--surface-2, var(--bg));
	}

	.name {
		display: grid;
		flex: 1;
	}

	small {
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.on,
	.go {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: var(--step--1);
		font-weight: 700;
	}

	.on {
		color: var(--accent-ink);
	}

	.go {
		color: var(--ink-muted);
	}

	.more {
		display: inline-block;
		margin-top: 0.4rem;
		font-size: var(--step--1);
	}

	.links a {
		display: flex;
		justify-content: space-between;
		gap: 0.6rem;
		padding: 0.6rem 0;
		border-top: 1px solid var(--line);
		color: var(--ink);
		font-size: var(--step--1);
		text-decoration: none;
	}

	.links li:first-child a {
		border-top: 0;
	}

	.links a:hover {
		color: var(--accent-ink);
	}
</style>
