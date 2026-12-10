<script lang="ts">
	// One newsletter issue on the site: the same stories as the email (one file
	// feeds both, content/newsletter), each with its longer text. The email's
	// "read more" links land on a story's anchor here. A link that was for
	// subscribers only (`exclusive`) is not shown: the page says so and offers
	// the sign-up instead. English only, like the newsletter itself.
	import Seo from '$lib/components/Seo.svelte';
	import SiteNav from '$lib/components/SiteNav.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import NewsletterSignup from '$lib/components/NewsletterSignup.svelte';
	import Icon from '$lib/icons/Icon.svelte';
	import { SITE_URL, breadcrumbLd } from '$lib/seo';
	import { page } from '$app/state';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const issue = $derived(data.issue);
	const path = $derived(`/newsletter/${issue.slug}`);
	const external = (href: string) => href.startsWith('http');
</script>

<Seo
	title="{issue.headlineEn} Newsletter {issue.number}, {issue.month}"
	description={issue.description}
	{path}
	type="article"
	image="{SITE_URL}{issue.hero.img}"
	imageAlt={issue.hero.alt}
	jsonLd={[
		breadcrumbLd([
			{ name: 'Home', path: '/' },
			{ name: 'Newsletter', path: '/newsletter' },
			{ name: `${issue.number}, ${issue.month}`, path }
		])
	]}
/>

<SiteNav courseHref={page.data.site?.courseHref ?? '/'} />

<main class="page">
	<a class="back-link" href="/newsletter"><Icon name="arrowLeft" size="1em" /> Newsletter</a>

	<article>
		<header class="mast">
			<img class="hero" src={issue.hero.img} alt={issue.hero.alt} width="1120" height="640" />
			<div class="band">
				<p class="kicker">Newsletter · {issue.number} · {issue.month}</p>
				<h1 lang="de">{issue.headline}</h1>
				<p class="sub">{issue.headlineEn}</p>
			</div>
		</header>

		<section id={issue.id} class="story first">
			<h2>{issue.title}</h2>
			<p class="summary">{issue.summary}</p>
			<!-- The longer text replaces the email's short one: together they repeat each other. -->
			{#each issue.long ?? [issue.lead] as para (para)}
				<p>{para}</p>
			{/each}
			<a class="btn" href={issue.cta.href}>{issue.cta.label} <Icon name="arrowRight" size="1em" /></a>
		</section>

		{#each issue.items as story (story.id)}
			<section id={story.id} class="story">
				{#if story.badge}
					<p class="badge">★ {story.badge}</p>
				{:else if story.kicker}
					<p class="kicker">{story.kicker}</p>
				{/if}
				<h2>{story.title}</h2>
				<p class="summary">{story.summary}</p>
				{#each story.long ?? [story.text] as para (para)}
					<p>{para}</p>
				{/each}
				{#if story.img}
					<img class="shot" src={story.img} alt={story.alt ?? ''} loading="lazy" />
				{/if}
				{#if story.exclusive}
					<p class="note">{story.siteNote}</p>
					<p class="actions">
						<a class="btn" href="#signup">Get the newsletter <Icon name="arrowRight" size="1em" /></a>
						{#if story.siteLink}
							<a class="btn btn-ghost" href={story.siteLink.href}>{story.siteLink.label}</a>
						{/if}
					</p>
				{:else}
					<a class="btn" href={story.link.href} rel={external(story.link.href) ? 'noopener' : undefined}>
						{story.link.label} <Icon name="arrowRight" size="1em" />
					</a>
				{/if}
			</section>
		{/each}

		{#if issue.more}
			<section id="more" class="story">
				{#if issue.more.kicker}<p class="kicker">{issue.more.kicker}</p>{/if}
				<h2>{issue.more.title}</h2>
				<ul class="more">
					{#each issue.more.items as m (m.href + m.label)}
						<li><a href={m.href}>{m.label} <Icon name="arrowRight" size="0.9em" /></a></li>
					{/each}
				</ul>
			</section>
		{/if}
	</article>

	<section id="signup" class="signup">
		<h2>Get the next one by email</h2>
		<p class="lede">New lessons, new texts, corrected books, and now and then a gift that is only for subscribers.</p>
		<NewsletterSignup where="issue" />
	</section>

	<p class="credits">Photo: {issue.credits.join(' · ')}</p>
</main>

<SiteFooter />

<style>
	.mast {
		margin: 0.75rem 0 0;
		border-radius: var(--radius);
		overflow: hidden;
		background: var(--navy);
	}

	.hero {
		display: block;
		width: 100%;
		height: auto;
	}

	.band {
		padding: 1.5rem 1.5rem 1.6rem;
	}

	.band .kicker {
		color: #f0b89c;
	}

	h1 {
		margin: 0;
		color: #fff;
	}

	.sub {
		margin: 0.4rem 0 0;
		font-family: 'Source Serif 4 Variable', 'Source Serif 4', ui-serif, Georgia, serif;
		font-style: italic;
		font-size: var(--step-1);
		color: #c9d4e3;
	}

	.kicker {
		margin: 0 0 0.4rem;
		font-size: var(--step--1);
		font-weight: 800;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.badge {
		display: inline-block;
		margin: 0 0 0.7rem;
		padding: 0.35rem 0.85rem;
		border-radius: 999px;
		background: var(--share);
		color: var(--navy);
		font-size: var(--step--1);
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.story {
		margin: 0;
		padding: 2.25rem 0;
		border-top: 1px solid var(--line);
		/* The email's links land on a story: keep it clear of the sticky bar. */
		scroll-margin-top: 5rem;
	}

	.story.first {
		border-top: 0;
		padding-top: 1.75rem;
	}

	.story h2 {
		margin: 0 0 0.6rem;
	}

	.story p {
		max-width: 62ch;
		line-height: 1.65;
	}

	.summary {
		font-size: var(--step-1);
		font-weight: 600;
		line-height: 1.45;
		color: var(--ink);
	}

	.shot {
		display: block;
		width: 100%;
		max-width: 37.5rem;
		height: auto;
		margin: 1.25rem 0;
		border: 1px solid var(--line);
		border-radius: var(--radius);
	}

	.note {
		padding: 0.8rem 1rem;
		border-inline-start: 3px solid var(--share-strong);
		background: var(--surface-alt);
		border-radius: var(--radius-sm);
		font-weight: 600;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.more {
		list-style: none;
		margin: 0;
		padding: 0;
		max-width: 62ch;
	}

	.more li + li {
		border-top: 1px solid var(--line);
	}

	.more a {
		display: block;
		padding: 0.8rem 0;
		font-weight: 600;
		color: var(--heading);
		text-decoration: none;
	}

	.more a:hover {
		color: var(--accent-ink);
	}

	.signup {
		margin: 0;
		padding: 2.25rem 0 0;
		border-top: 1px solid var(--line);
		scroll-margin-top: 5rem;
	}

	.signup h2 {
		margin: 0 0 0.4rem;
	}

	.lede {
		margin: 0 0 1.25rem;
		max-width: 56ch;
		color: var(--ink-muted);
	}

	.credits {
		margin: 2rem 0 0;
		font-size: var(--step--1);
		color: var(--ink-muted);
	}
</style>
