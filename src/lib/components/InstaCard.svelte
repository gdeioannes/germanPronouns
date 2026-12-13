<script lang="ts">
	// Today's Instagram post, on the site itself (domain/instagram): the
	// picture, the joke in words, and the follow button. The full card sits on
	// the home page; `slim` is one row for the footer. Picked in the browser on
	// mount (the pages are prerendered, and the post changes daily), so the
	// card appears once the page is live.
	import { onMount } from 'svelte';
	import { t } from '$lib/i18n/t';
	import { track } from '$lib/services/analytics';
	import { INSTAGRAM, INSTAGRAM_HANDLE, latestPost, type InstaPost } from '$lib/domain/instagram';

	let { where, slim = false }: { where: string; slim?: boolean } = $props();

	let post = $state<InstaPost | null>(null);
	let playing = $state(false);
	onMount(() => {
		post = latestPost();
	});

	const open = () => track('instagram_open', { where, slug: post?.slug ?? '' });
	function play() {
		playing = true;
		track('instagram_play', { where, slug: post?.slug ?? '' });
	}
</script>

{#snippet glyph()}
	<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" class="dot" /></svg>
{/snippet}

{#if post && slim}
	<a class="slim" href={INSTAGRAM} target="_blank" rel="noopener" onclick={open}>
		<img class="thumb" class:tall={post.tall} src={post.image} alt="" loading="lazy" width="1080" height={post.tall ? 1920 : 1080} />
		<span class="slim-text">
			<span class="kick">{@render glyph()} {t('Today on Instagram')}</span>
			<span class="line">{#if post.word}<b lang="de">{post.word}</b>{" "}{/if}{post.text}</span>
		</span>
		<span class="follow">{t('Follow {handle}', { handle: INSTAGRAM_HANDLE })}</span>
	</a>
{:else if post}
	<section class="insta" aria-labelledby="insta-{where}-title">
		<div class="pic" class:tall={post.tall}>
			{#if playing && post.video}
				<!-- svelte-ignore a11y_media_has_caption -->
				<video src={post.video} poster={post.image} controls autoplay playsinline></video>
			{:else if post.video}
				<button type="button" class="play" onclick={play} aria-label={t('Play the video')}>
					<img src={post.image} alt="" loading="lazy" width="1080" height="1920" />
					<span class="disc" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
				</button>
			{:else}
				<img src={post.image} alt="" loading="lazy" width="1080" height="1080" />
			{/if}
		</div>
		<div class="copy">
			<p class="kick">{@render glyph()} {t('Today on Instagram')}</p>
			<h2 id="insta-{where}-title">
				{#if post.word}<span lang="de">{post.word}</span>{:else}{post.text}{/if}
			</h2>
			{#if post.word}<p class="gloss">{post.text}</p>{/if}
			<p class="why">{t('One funny bit of German a day, and the news when something new lands here.')}</p>
			<a class="follow" href={INSTAGRAM} target="_blank" rel="noopener" onclick={open}>
				{@render glyph()} {t('Follow {handle}', { handle: INSTAGRAM_HANDLE })}
			</a>
		</div>
	</section>
{/if}

<style>
	/* The Reels' own look: night blue, warm gold, white. */
	.insta,
	.slim {
		--night: #18223a;
		--gold: #f0bf4c;
		color: #fff;
		background: var(--night);
		border-radius: var(--radius);
	}

	.glyph {
		width: 1.05em;
		height: 1.05em;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		vertical-align: -0.15em;
	}
	.glyph .dot {
		fill: currentColor;
		stroke: none;
	}

	.kick {
		margin: 0;
		color: var(--gold);
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	/* ---- the full card (home page) ---- */
	.insta {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		align-items: center;
		gap: 2.5rem;
		padding: 2rem 2.5rem;
		overflow: hidden;
	}

	.pic {
		position: relative;
		aspect-ratio: 1;
		border-radius: calc(var(--radius) * 0.75);
		overflow: hidden;
		box-shadow: 0 0 0 0.25rem rgb(255 255 255 / 0.9), 0 1rem 2rem rgb(0 0 0 / 0.35);
		transform: rotate(-2deg);
	}
	.pic.tall {
		aspect-ratio: 9 / 16;
		max-height: 26rem;
		justify-self: center;
		width: 100%;
		max-width: 14.6rem;
	}
	.pic img,
	.pic video {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		background: #000;
	}

	.play {
		display: block;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
	}
	/* Low on the cover, in the Reel's empty foot, so it never hides the joke. */
	.play .disc {
		position: absolute;
		inset: 86% auto auto 50%;
		display: grid;
		place-items: center;
		width: 4rem;
		height: 4rem;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.92);
		color: var(--night);
		box-shadow: 0 0.4rem 1.2rem rgb(0 0 0 / 0.4);
		transform: translate(-50%, -50%);
		transition: transform 0.15s;
	}
	.play:hover .disc {
		transform: translate(-50%, -50%) scale(1.08);
	}
	.play .disc svg {
		width: 1.8rem;
		height: 1.8rem;
		margin-inline-start: 0.2rem;
		fill: currentColor;
	}
	.play:focus-visible {
		outline: 3px solid var(--gold);
		outline-offset: 3px;
	}

	.copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
	}
	.copy h2 {
		margin: 0;
		color: var(--gold);
		font-family: var(--serif, Georgia, serif);
		font-size: clamp(2rem, 5vw, 3.2rem);
		line-height: 1.05;
	}
	.gloss {
		margin: 0;
		font-size: var(--step-1, 1.35rem);
		font-weight: 700;
	}
	.why {
		margin: 0;
		max-width: 30rem;
		color: rgb(255 255 255 / 0.8);
		line-height: 1.5;
	}

	.follow {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.65rem 1.2rem;
		border-radius: 99rem;
		background: var(--gold);
		color: var(--night);
		font-weight: 800;
		text-decoration: none;
		white-space: nowrap;
	}
	.copy .follow {
		margin-top: 0.4rem;
	}
	.follow:hover {
		filter: brightness(1.08);
	}
	.follow:focus-visible,
	.slim:focus-visible {
		outline: 3px solid var(--gold);
		outline-offset: 3px;
	}

	@media (max-width: 40rem) {
		.insta {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.75rem;
			padding: 1.75rem 1.25rem;
			text-align: center;
		}
		.pic {
			justify-self: center;
			width: min(70%, 14rem);
		}
		.copy {
			align-items: center;
		}
	}

	/* ---- one row (footer) ---- */
	.slim {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.75rem 1.25rem 0.75rem 0.75rem;
		text-decoration: none;
	}
	.thumb {
		flex: none;
		width: 3.4rem;
		height: 3.4rem;
		object-fit: cover;
		border-radius: calc(var(--radius) * 0.5);
	}
	.thumb.tall {
		object-position: 50% 45%;
	}
	.slim-text {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}
	.line {
		color: rgb(255 255 255 / 0.9);
		line-height: 1.35;
	}
	.line b {
		color: var(--gold);
	}
	.slim .follow {
		padding: 0.45rem 0.95rem;
		font-size: 0.9rem;
	}
	@media (max-width: 34rem) {
		.slim {
			flex-wrap: wrap;
		}
		/* The words take the rest of the first row, so the button goes to a row
		   of its own; without a base width they shrank to one letter a line. */
		.slim-text {
			flex: 1 1 calc(100% - 4.4rem);
		}
		.slim .follow {
			margin-inline-start: 4.4rem;
		}
	}
</style>
