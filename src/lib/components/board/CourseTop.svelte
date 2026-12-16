<script lang="ts">
	// The first part of a course's home page: the photos for someone new, the
	// board (their route and their practice) for someone already learning.
	import HeroCarousel from '$lib/components/HeroCarousel.svelte';
	import LearnerBoard from './LearnerBoard.svelte';
	import { lang } from '$lib/i18n/lang.svelte';

	let { course, startHref, returning }: { course: string; startHref: string; returning: boolean } = $props();

	/** The board's data did not come: the photos, with their "Continue", are a good second best. */
	let failed = $state(false);
	const board = $derived(returning && !failed);

	// app.html hides the photos for a returning learner until this is decided.
	$effect(() => {
		if (board || failed) delete document.documentElement.dataset.returning;
	});
</script>

<div class="course-top">
	{#if board}
		<!-- Afresh in another language: what it loads comes translated. -->
		{#key lang.current}
			<LearnerBoard courseId={course} onfail={() => (failed = true)} />
		{/key}
	{:else}
		<HeroCarousel {course} {startHref} {returning} />
	{/if}
</div>
