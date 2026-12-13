<script lang="ts">
	// The German placement test: the shared test (PlacementTest) with the German
	// course's words, items and lines. About ten minutes, A1 to C2; the result
	// sets the deck's level.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import PlacementTest, { type PlacementWording } from '$lib/components/PlacementTest.svelte';
	import { page } from '$app/state';
	import { breadcrumbLd } from '$lib/seo';
	import { LEVEL_MEANING } from '$lib/domain/wordCheck';
	import { t } from '$lib/i18n/t';
	import { withLang } from '$lib/i18n/paths';
	import { lang } from '$lib/i18n/lang.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const courseHref = $derived(page.data.site?.courseHref ?? `/course/${data.courseId}`);

	const wording: PlacementWording = {
		get wordsHint() {
			return t('Tap the German words you know. Some are made up: leave those.');
		},
		meaning: (level) => t(LEVEL_MEANING[level] ?? ''),
		share: (level) => t('My German level: {level}. Find yours in ten minutes, free:', { level }),
		get sharePath() {
			return withLang(lang.local, '/level-check/test');
		}
	};
</script>

<Seo
	title={t('German placement test: find your level | Language Quiz')}
	description={t('A free ten-minute German placement test from A1 to C2: words, grammar, reading and listening, and the level to start learning at.')}
	path="/level-check/test"
	jsonLd={[breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Your level', path: '/level-check' }, { name: 'Placement test', path: '/level-check/test' }])]}
/>

<SiteNav {courseHref} compact />

<PlacementTest {data} {wording} {courseHref} />
