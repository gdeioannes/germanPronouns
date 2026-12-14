<script lang="ts">
	// The optional account, wherever it is asked for: settings, the progress
	// panel, and (as the strip below the deck) the course home.
	//
	// One component rather than three forms, because the wording is the
	// promise. "Optional, and it stays optional" has to be true everywhere it
	// appears, and the honest reason to sign in — a second device — has to be
	// stated in the same breath, not buried.
	import Icon from '$lib/icons/Icon.svelte';
	import { announce } from '$lib/a11y.svelte';
	import { account } from '$lib/state/account.svelte';
	import { signInPanel } from '$lib/state/signin.svelte';
	import { track } from '$lib/services/analytics';
	import { page } from '$app/state';
	import { englishLearner } from '$lib/state/courses.svelte';
	import { accountT } from '$lib/domain/accountWording';
	import { enLang } from '$lib/i18n/tes';

	let {
		/** Omits the heading where the surrounding panel already has one. */
		heading = true,
		/** Where the sign-in link should land the learner afterwards (a path on this site). */
		returnTo = undefined,
		/** Why sign in, in this spot's own words; the default is the backup pitch. */
		reason = undefined,
		/** Off where the courses are listed right below (the account sheet). */
		coursesLink = true
	}: { heading?: boolean; returnTo?: string; reason?: string; coursesLink?: boolean } = $props();

	let email = $state('');
	let sent = $state('');

	// The English course is read in Spanish, and so is its sign-in (card, email).
	const spanish = $derived(englishLearner(page.url.pathname));
	// (Spanish, or Portuguese for a Portuguese reader: accountT and enLang() pick.)
	const f = $derived(accountT(spanish));

	/** "Last synced" as something readable, or null before the first sync. */
	const syncedAgo = $derived.by(() => {
		if (!account.lastSyncedAt) return null;
		const minutes = Math.round((Date.now() - account.lastSyncedAt) / 60000);
		if (minutes < 1) return f('just now');
		if (minutes < 60) return minutes === 1 ? f('1 minute ago') : f('{n} minutes ago', { n: minutes });
		return new Date(account.lastSyncedAt).toLocaleString(spanish ? enLang() : undefined);
	});

	async function sendLink(event: SubmitEvent) {
		event.preventDefault();
		const address = email.trim();
		if (!address) return;
		if (await account.sendLink(address, returnTo, spanish ? enLang() : undefined)) {
			// The middle of the sign-in funnel, sent the same day as the ask that
			// led here (the finished sign-in may come days later, under another id).
			track('sign_in_link_sent', { from: signInPanel.open ? signInPanel.from : 'page' });
			sent = f('Check {address} for a sign-in link.', { address });
			announce(sent);
			email = '';
		}
	}

	async function signOut() {
		await account.signOut();
		sent = '';
		announce(f('Signed out. Your progress is still here in this browser.'));
	}
</script>

{#if account.available}
	<div class="account">
		{#if heading}<h3>{f('Save your progress')}</h3>{/if}

		{#if account.signedIn}
			<p class="lede">
				{f('Signed in as')} <strong>{account.email}</strong>.
				{f('Your scores, streaks and medals are backed up, and open the same on any device you sign in on.')}
				{#if coursesLink}{f('Your courses come along too:')} <a href="/settings#courses">{f('see them')}</a>.{/if}
			</p>
			<p class="sync" role="status">
				<Icon name="cloud" size="1.05em" />
				<span>
					{#if account.sync === 'syncing'}
						{f('Syncing…')}
					{:else if account.sync === 'error'}
						{f("Couldn't reach your account. Everything is still saved in this browser, and will sync when you're back online.")}
					{:else if syncedAgo}
						{f('Last synced {when}.', { when: syncedAgo })}
					{:else}
						{f('Ready to sync.')}
					{/if}
				</span>
			</p>
			<div class="actions">
				<button class="btn-quiet" onclick={() => account.syncNow()} disabled={account.busy}>
					{f('Sync now')}
				</button>
				<button class="btn-quiet" onclick={signOut} disabled={account.busy}>{f('Sign out')}</button>
			</div>
		{:else if account.linkSent}
			<p class="lede">
				{sent || f('A sign-in link is on its way.')}
				{f("Open it on this device, or on the one you want your progress on — there's no password to remember.")}
			</p>
			<button class="btn-quiet" onclick={() => account.cancelLink()}>
				{f('Use a different address')}
			</button>
		{:else}
			<p class="lede">
				{#if reason}
					{f(reason)}
				{:else}
					{f('Your progress is already saved in this browser, and everything works signed out. Signing in is the only way to carry it to another device — and your only copy if this browser is cleared.')}
				{/if}
				{f('We email you a one-time link: no password, and nothing is shared with anyone.')}
			</p>
			<form onsubmit={sendLink}>
				<label>
					<span>{f('Your email address')}</span>
					<input type="email" bind:value={email} required autocomplete="email" />
				</label>
				<button class="btn-quiet" type="submit" disabled={account.busy}>
					{account.busy ? f('Sending…') : f('Email me a sign-in link')}
				</button>
			</form>
		{/if}

		{#if account.error && account.error !== 'needs-email'}
			<p class="bad">
				<Icon name="info" size="1.05em" />
				<span>{f(account.error)}</span>
			</p>
		{/if}
	</div>
{/if}

<style>
	h3 {
		margin: 0 0 0.6rem;
		font-size: 1.05rem;
	}

	.lede {
		margin: 0 0 1rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.sync {
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
		max-width: none;
		margin: 0 0 1rem;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}

	.bad {
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
		max-width: none;
		padding: 0.7rem 1rem;
		margin: 1rem 0 0;
		border: 1px solid var(--wrong);
		border-radius: var(--radius-sm);
		background: var(--wrong-bg);
		color: var(--wrong);
		font-size: var(--step--1);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		align-items: flex-start;
	}

	form label span {
		display: block;
		margin-bottom: 0.3rem;
		font-size: var(--step--1);
		font-weight: 600;
	}

	form input {
		min-width: min(22rem, 100%);
		padding: 0.55rem 0.8rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--ink);
		font: inherit;
	}
</style>
