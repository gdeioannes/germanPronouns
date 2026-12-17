<script lang="ts">
	// The chapter's words page: its photo with the words pinned onto it, as
	// printed (Book2.svelte, "Words first"), alive: a tap on a word says it and
	// shows its plural and its English. A phone shows the printed page's crop
	// (the right half of the panorama), a wider screen the whole spread.
	//
	// The labels keep a readable size however small the photo gets, so on a
	// phone they can run into each other or off the edge. Each is measured: it
	// takes its printed side, else the other, else it folds to its dot until
	// it is tapped.
	import { tick } from 'svelte';
	import { tts } from '$lib/services/speech';
	import { forSpeech } from '$lib/domain/spoken';
	import type { WordItem } from '$lib/domain/book2';
	import { bookContext } from './bookContext';

	type Label = WordItem & { x: number; y: number; side?: 'left' | 'right' };
	type Rect = { left: number; right: number; top: number; bottom: number };
	let { photo, alt, labels, n, plural }: { photo: string; alt: string; labels: Label[]; n: number; plural: (pl?: string) => string } = $props();

	const bk = bookContext();
	const article = (de: string) => (bk.w.articles ? (/^(der|die|das) /.exec(de)?.[1] ?? '') : '');
	const bare = (de: string) => (bk.w.articles ? de.replace(/^(der|die|das) /, '') : de);

	let box = $state<HTMLElement>();
	let width = $state(0);
	let open = $state<number | null>(null);
	let place = $state<{ side: 'left' | 'right'; folded: boolean }[]>([]);

	$effect(() => {
		const el = box;
		const list = labels;
		if (!width || !el) return;
		let gone = false;
		void document.fonts.ready.then(tick).then(() => {
			if (gone) return;
			const frame = el.getBoundingClientRect();
			const pins = [...el.querySelectorAll<HTMLElement>('.pin')];
			const dots: Rect[] = pins.map((p) => p.querySelector('.dot')!.getBoundingClientRect());
			const hit = (a: Rect, b: Rect) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
			const taken: Rect[] = [];
			place = list.map((l, i) => {
				// The word alone, with the label's padding: what shows before a tap.
				const w = pins[i].querySelector<HTMLElement>('.de')!.offsetWidth + 15;
				const d = dots[i];
				const mid = (d.top + d.bottom) / 2;
				const at = (side: 'left' | 'right'): Rect => {
					const left = side === 'right' ? d.right + 2 : d.left - 2 - w;
					return { left, right: left + w, top: mid - 13, bottom: mid + 13 };
				};
				const free = (r: Rect) => r.left >= frame.left + 4 && r.right <= frame.right - 4 && !taken.some((o) => hit(o, r)) && !dots.some((o, j) => j !== i && hit(o, r));
				const first = l.side ?? 'right';
				const side = [first, first === 'right' ? ('left' as const) : ('right' as const)].find((s) => free(at(s)));
				if (side) taken.push(at(side));
				// A folded word opens towards the middle, where there is room.
				return { side: side ?? (d.left - frame.left > frame.width / 2 ? 'left' : 'right'), folded: !side };
			});
		});
		return () => {
			gone = true;
		};
	});

	/** How far an opened label moves to stay inside the photo (px). */
	let shift = $state(0);
	function tap(i: number) {
		open = i;
		shift = 0;
		void tick().then(() => {
			const tag = box?.querySelectorAll('.pin')[i]?.querySelector('.tag')?.getBoundingClientRect();
			const frame = box?.getBoundingClientRect();
			if (tag && frame) shift = Math.min(0, frame.right - 8 - tag.right) || Math.max(0, frame.left + 8 - tag.left);
		});
		void tts.speak(forSpeech(labels[i].de), { locale: bk.w.locale });
	}
</script>

<!-- Physical left and right: the photo is the same in every language. -->
<div class="pano" bind:this={box} bind:clientWidth={width} dir="ltr">
	<img src="/img/photo/web/{photo}.jpg" {alt} />
	<span class="num" aria-hidden="true">{n}</span>
	{#each labels as l, i (l.de)}
		{@const a = article(l.de)}
		<button
			type="button"
			class="pin {place[i]?.side ?? l.side ?? 'right'}"
			class:folded={place[i]?.folded && open !== i}
			class:open={open === i}
			style:--x={l.x}
			style:--y={l.y}
			style:--shift={open === i ? `${shift}px` : '0px'}
			onclick={() => tap(i)}
			aria-label="{l.de}, {l.en}"
		>
			<span class="dot"></span>
			<span class="tag">
				<span class="de" lang={bk.w.lang}>{#if a}<b class="art {a}">{a}</b>&nbsp;{/if}{bare(l.de)}</span>
				{#if open === i}<span class="meta">{#if plural(l.pl)}{plural(l.pl)}{' · '}{/if}{l.en}</span>{/if}
			</span>
		</button>
	{/each}
</div>

<style>
	.pano {
		position: relative;
		aspect-ratio: 210 / 297;
		/* clip, not hidden: a focused pin must not scroll the photo inside its frame. */
		overflow: clip;
		background: var(--navy);
	}
	/* The right-hand page of the spread, as the pins' x/y were set on it. */
	img {
		position: absolute;
		top: 0;
		left: -100%;
		width: 200%;
		max-width: none;
		height: 100%;
		object-fit: cover;
	}
	.num {
		position: absolute;
		left: 1.1rem;
		bottom: 0.2rem;
		font-family: var(--serif);
		font-size: 4.6rem;
		font-weight: 700;
		line-height: 1;
		color: #fff;
		text-shadow: 0 1px 8px rgb(0 0 0 / 0.55);
	}
	.pin {
		position: absolute;
		left: calc(var(--x) * 1%);
		top: calc(var(--y) * 1%);
		width: 0;
		height: 0;
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		cursor: pointer;
	}
	.dot {
		position: absolute;
		left: -0.45rem;
		top: -0.45rem;
		box-sizing: border-box;
		width: 0.9rem;
		height: 0.9rem;
		border: 2px solid #fff;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 1px var(--navy);
	}
	/* A fingertip's worth of target around the dot. */
	.dot::after {
		content: '';
		position: absolute;
		inset: -0.8rem;
	}
	.tag {
		position: absolute;
		top: 0;
		left: 0.6rem;
		transform: translate(var(--shift, 0px), -50%);
		display: flex;
		flex-direction: column;
		padding: 0.2rem 0.45rem 0.25rem;
		border-radius: 5px;
		background: rgb(255 255 255 / 0.94);
		box-shadow: 0 2px 6px rgb(0 0 0 / 0.3);
		text-align: start;
		line-height: 1.2;
		white-space: nowrap;
	}
	.left .tag {
		left: auto;
		right: 0.6rem;
	}
	.de {
		width: max-content;
		font-size: 0.8rem;
		font-weight: 800;
		color: var(--navy);
	}
	.meta {
		font-size: 0.72rem;
		color: var(--muted);
	}
	.folded .tag {
		visibility: hidden;
	}
	.open {
		z-index: 2;
	}
	.open .dot {
		background: var(--navy);
	}
	.open .tag {
		box-shadow: 0 0 0 2px var(--accent), 0 3px 10px rgb(0 0 0 / 0.35);
	}
	.pin:focus-visible {
		outline: none;
	}
	.pin:focus-visible .dot {
		outline: 3px solid #fff;
		outline-offset: 2px;
	}
	.art.der {
		color: var(--der);
	}
	.art.die {
		color: var(--die);
	}
	.art.das {
		color: var(--das);
	}

	/* Room for the whole spread: both halves of the panorama, the pins on the right one. */
	@media (min-width: 44rem) {
		.pano {
			aspect-ratio: 420 / 297;
		}
		img {
			left: 0;
			width: 100%;
		}
		.pin {
			left: calc(50% + var(--x) * 0.5%);
		}
		.de {
			font-size: 0.85rem;
		}
	}
</style>
