import { loadChangelog } from '$lib/i18n/changelog.svelte';

// The entries' translation is here before the page shows: prerendered in its
// language under /tr/changelog, and no English flash on a click.
export const load = () => loadChangelog();
