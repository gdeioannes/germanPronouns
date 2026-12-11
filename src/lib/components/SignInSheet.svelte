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
	import { englishLearner } from '$lib/state/courses.svelte';
	import { accountT } from '$lib/domain/accountWording';

	// A learner of the English course signs in in Spanish (domain/accountWording).
	const spanish = $derived(englishLearner(page.url.pathname));
	const f = $derived(accountT(spanish));

	// The pathname alone at prerender time (the query string is off limits
	// there, and unknown anyway); the full address once in the browser.
	const returnTo = $derived(
		typeof window === 'undefined' ? page.url.pathname : page.url.pathname + page.url.search
	);
</script>

<!-- Signing in is English, and Spanish for the English course: the other
     second languages have no sign-in sheet. -->
{#if account.available && (!lang.limited || spanish)}
	<Sheet bind:open={signInPanel.open} title={account.signedIn ? f('Your account') : f('Sign in')} id="sign-in-sheet">
		<p class="why">
			{f('Everything works without an account. Signing in backs your progress up, carries it to your phone, and lets you post on the forum.')}
		</p>
		<AccountCard heading={false} {returnTo} reason="One email, no password." />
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
</style>
