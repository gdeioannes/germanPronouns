<script lang="ts">
	// Settings: the courses the learner follows, which one is on, and the ones
	// they could add. Leaving a course keeps its progress. In Spanish: the
	// second course (English) exists for Spanish readers only.
	import { onMount } from 'svelte';
	import CourseFlag from '$lib/components/CourseFlag.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { myCourses } from '$lib/state/courses.svelte';
	import { learning } from '$lib/domain/learning';
	import { announce } from '$lib/a11y.svelte';

	onMount(() => void myCourses.load());

	const courses = $derived(myCourses.list);
	const name = (id: string) => learning(id).nameEs;
	const Name = (id: string) => name(id)[0].toUpperCase() + name(id).slice(1);
	const mine = $derived(courses.filter((c) => myCourses.following.includes(c.id)));
	const others = $derived(courses.filter((c) => !myCourses.following.includes(c.id)));
	const note = (id: string) => {
		const c = courses.find((x) => x.id === id)!;
		return `${c.level} · ${c.levels.length} niveles`;
	};

	async function use(id: string) {
		await myCourses.pick(id, 'settings');
		announce(`Ahora tu curso es el de ${name(id)}.`);
	}
	async function leave(id: string) {
		await myCourses.unfollow(id);
		announce(`${Name(id)} ya no está en tu lista. Tu progreso se guarda.`);
	}
</script>

<ul class="courses">
	{#each mine as c (c.id)}
		<li>
			<CourseFlag courseId={c.id} size="1.9rem" />
			<span class="name"><strong>{Name(c.id)}</strong><small>{note(c.id)}</small></span>
			{#if c.id === myCourses.active}
				<span class="on"><Icon name="check" size="1em" stroke={2.5} /> Lo estoy aprendiendo</span>
			{:else}
				<button type="button" onclick={() => use(c.id)}>Cambiar a {name(c.id)}</button>
			{/if}
			<a href="/course/{c.id}">Abrir</a>
			{#if mine.length > 1}
				<button type="button" class="x" onclick={() => leave(c.id)} aria-label="Quitar {name(c.id)} de tu lista" title="Quitar de tu lista">
					<Icon name="close" size="0.95em" />
				</button>
			{/if}
		</li>
	{/each}
	{#each others as c (c.id)}
		<li class="other">
			<CourseFlag courseId={c.id} size="1.9rem" />
			<span class="name"><strong>{Name(c.id)}</strong><small>{note(c.id)}</small></span>
			<button type="button" onclick={() => use(c.id)}>Empezar {name(c.id)}</button>
		</li>
	{/each}
</ul>

<style>
	.courses {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 0.85rem;
		padding: 0.7rem 0;
		border-top: 1px solid var(--line);
	}

	li:first-child {
		border-top: 0;
	}

	.name {
		display: grid;
		flex: 1 1 10rem;
	}

	small {
		color: var(--ink-muted);
		font-size: var(--step--1);
	}

	.on {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--accent-ink);
		font-size: var(--step--1);
		font-weight: 700;
	}

	button {
		padding: 0.45rem 0.9rem;
		border: 1px solid var(--line-strong);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
		font: inherit;
		font-size: var(--step--1);
		font-weight: 600;
		cursor: pointer;
	}

	button:hover {
		border-color: var(--navy);
	}

	.x {
		display: inline-flex;
		min-width: 2rem;
		min-height: 2rem;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: 0;
		background: none;
		color: var(--ink-muted);
	}

	a {
		font-size: var(--step--1);
	}
</style>
