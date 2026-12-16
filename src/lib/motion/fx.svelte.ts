// The app's "juice": the screen-level reactions to an answer or a finished
// quiz — confetti, a floating word of praise, an edge glow, a shake.
//
// The pieces live in one rune store that FxLayer (mounted once, in the root
// layout) draws, so any component can fire an effect without owning an
// overlay of its own.
//
// All of it is decoration and all of it switches off together: under the
// OS's reduced-motion setting, or the learner's own "Calm effects" setting
// (html[data-effects="calm"], set before first paint in app.html).
//
// Sounds ride along with the same calls but have their own switch (see
// services/sounds.ts): calm visuals don't mean silence, nor the reverse.

import { prefersReducedMotion } from './index';
import { playSound } from '$lib/services/sounds';
import { ENGLISH_COURSE } from '$lib/i18n/paths';
import { TIER_COLORS, TIER_LABELS, type RibbonTier } from '$lib/domain/progress';

/** True when effects should stay quiet: calm setting or OS reduced motion. */
export function effectsCalm(): boolean {
	if (typeof document === 'undefined') return true;
	return document.documentElement.dataset.effects === 'calm' || prefersReducedMotion();
}

/** Applies the calm setting to the page. Called from the progress store. */
export function applyCalmEffects(calm: boolean): void {
	if (typeof document === 'undefined') return;
	if (calm) document.documentElement.dataset.effects = 'calm';
	else delete document.documentElement.dataset.effects;
}

export interface Confetto {
	id: number;
	x: number;
	drift: number;
	size: number;
	delay: number;
	duration: number;
	spin: number;
	color: string;
	round: boolean;
}

export interface Praise {
	id: number;
	text: string;
	/** Streak shown as a small "×N" badge beside the word, when on a run. */
	streak: number;
	x: number;
	y: number;
	big: boolean;
}

const CONFETTI_COLORS = ['#c9683b', '#1f3a5f', '#a9802a', '#3f5d45', '#e0a458', '#7a9cc6'];

/** The German for each medal, as the stamp says it. */
const MEDAL_STAMPS: Record<RibbonTier, string> = {
	bronze: 'Bronze!',
	silver: 'Silber!',
	gold: 'Gold!'
};

const PRAISE = ['Richtig!', 'Super!', 'Genau!', 'Toll!', 'Prima!', 'Klasse!', 'Sehr gut!', 'Stark!'];

/** The English course praises in English: its exercises all live under its id. */
const PRAISE_EN = ['Right!', 'Great!', 'Exactly!', 'Nice!', 'Well done!', 'Super!', 'Very good!', 'Strong!'];
const MILESTONES_EN: Record<number, string> = {
	5: 'Five in a row!',
	10: 'Ten in a row!',
	15: 'Unstoppable!',
	20: 'Amazing!',
	30: 'Legendary!'
};
const inEnglishCourse = () => location.pathname.includes(`/course/${ENGLISH_COURSE}/`);

/** Milestone words for a streak that hits a round number. */
const MILESTONES: Record<number, string> = {
	5: 'Fünf in Folge!',
	10: 'Zehn am Stück!',
	15: 'Unaufhaltsam!',
	20: 'Wahnsinn!',
	30: 'Legendär!'
};

let nextId = 1;

class Fx {
	confetti = $state<Confetto[]>([]);
	praises = $state<Praise[]>([]);
	/** 'right' / 'wrong' while an edge glow is showing. */
	glow = $state<'right' | 'wrong' | null>(null);
	glowKey = $state(0);
	/**
	 * The big centred stamp: "Geschafft!" on a finished run, or the medal
	 * just earned, in its own colour and bigger still.
	 */
	stamp = $state<{ id: number; text: string; medal?: RibbonTier; sub?: string } | null>(null);
	/**
	 * A medal flying from the stamp to its slot on the mode switch. While it
	 * is in the air, `landing` keeps the slot empty, so the medal arrives
	 * rather than having been there all along; `landed` is bumped as it
	 * drops in, for the slot to pop.
	 */
	flight = $state<{ id: number; tier: RibbonTier; to: { x: number; y: number } } | null>(null);
	landing = $state<RibbonTier | null>(null);
	landed = $state<{ id: number; tier: RibbonTier } | null>(null);
}

export const fx = new Fx();

function rain(count: number, colors: string[], spread = 450): Confetto[] {
	const pieces = Array.from({ length: count }, () => ({
		id: nextId++,
		x: Math.random() * 100,
		drift: (Math.random() - 0.5) * 160,
		size: 6 + Math.random() * 7,
		delay: Math.random() * spread,
		duration: 1800 + Math.random() * 1200,
		spin: (Math.random() - 0.5) * 1440,
		color: colors[Math.floor(Math.random() * colors.length)],
		round: Math.random() < 0.3
	}));
	fx.confetti = pieces;
	setTimeout(() => {
		if (fx.confetti[0]?.id === pieces[0].id) fx.confetti = [];
	}, 3600 + spread);
	return pieces;
}

function showStamp(stamp: NonNullable<Fx['stamp']>, hold: number): void {
	fx.stamp = stamp;
	setTimeout(() => {
		if (fx.stamp?.id === stamp.id) fx.stamp = null;
	}, hold);
}

/**
 * A confetti rain plus a "Geschafft!" stamp: a finished run (or any other
 * finished exercise). The warm, everyday one — a medal gets more.
 */
export function celebrate(text = 'Geschafft!'): void {
	playSound('complete');
	if (effectsCalm()) return;
	rain(90, CONFETTI_COLORS);
	showStamp({ id: nextId++, text }, 1600);
}

/**
 * The big one: a medal just earned by the streak. Twice the confetti, in the
 * medal's own metal, a longer fanfare, and a stamp that names the medal and
 * holds. Fires on the crossing answer wherever the run is at — that is the
 * point: the medal is the streak's, not the run's.
 */
export function celebrateMedal(
	tier: RibbonTier,
	streak: number,
	slot?: Element | null,
	/** The stamp's small print, when the medal wasn't earned by a streak. */
	sub?: string
): void {
	playSound('medal');
	if (effectsCalm()) return;
	if (slot) flyMedal(tier, slot);
	const metal = TIER_COLORS[tier];
	rain(180, [metal, metal, metal, '#fff6dd', ...CONFETTI_COLORS], 900);
	showStamp(
		{
			id: nextId++,
			text: MEDAL_STAMPS[tier],
			medal: tier,
			sub: sub ?? `${streak} in a row · ${TIER_LABELS[tier]} medal`
		},
		2600
	);
}

/**
 * Reacts to one answer: a floating word of praise from `anchor` and a green
 * edge glow when right, a red glow when wrong. `streak` is the run after
 * this answer, so round numbers get their own word.
 */
export function react(correct: boolean, anchor: Element | null | undefined, streak = 0): void {
	playSound(correct ? 'right' : 'wrong', streak);
	if (effectsCalm()) return;
	fx.glow = correct ? 'right' : 'wrong';
	fx.glowKey += 1;
	if (!correct) return;

	const rect = anchor?.getBoundingClientRect();
	const english = inEnglishCourse();
	const words = english ? PRAISE_EN : PRAISE;
	const milestone = (english ? MILESTONES_EN : MILESTONES)[streak];
	const praise: Praise = {
		id: nextId++,
		text: milestone ?? words[Math.floor(Math.random() * words.length)],
		streak: streak >= 3 ? streak : 0,
		x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
		y: rect ? rect.top + Math.min(rect.height / 2, 90) : window.innerHeight / 3,
		big: Boolean(milestone)
	};
	fx.praises = [...fx.praises.slice(-2), praise];
	setTimeout(() => {
		fx.praises = fx.praises.filter((p) => p.id !== praise.id);
	}, 1300);
}

/** Action: shakes the node side to side whenever `key` changes (a miss). */
export function shakeOn(node: HTMLElement, key: unknown) {
	let last = key;
	return {
		update(next: unknown) {
			if (next === last) return;
			last = next;
			if (effectsCalm() || typeof node.animate !== 'function') return;
			node.animate(
				[
					{ transform: 'translateX(0)' },
					{ transform: 'translateX(-9px)' },
					{ transform: 'translateX(8px)' },
					{ transform: 'translateX(-5px)' },
					{ transform: 'translateX(3px)' },
					{ transform: 'translateX(0)' }
				],
				{ duration: 380, easing: 'ease-out' }
			);
		}
	};
}

/** Action: a springy bump whenever `key` changes (a streak counter going up). */
export function bumpOn(node: HTMLElement, key: unknown) {
	let last = key;
	return {
		update(next: unknown) {
			if (next === last) return;
			const up = typeof next === 'number' && typeof last === 'number' && next > last;
			last = next;
			if (!up || effectsCalm() || typeof node.animate !== 'function') return;
			node.animate(
				[
					{ transform: 'scale(1)' },
					{ transform: 'scale(1.45)', color: 'var(--accent)' },
					{ transform: 'scale(1)' }
				],
				{ duration: 420, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
			);
		}
	};
}

/** How hot the streak flame burns: 0 cold, 1 lit, 2 hot, 3 blazing. */
export function heat(streak: number): 0 | 1 | 2 | 3 {
	if (streak >= 15) return 3;
	if (streak >= 7) return 2;
	if (streak > 0) return 1;
	return 0;
}

/** How long the stamp holds before its medal sets off for the slot. */
const FLIGHT_DELAY = 1700;

/**
 * Sends the stamp's medal to `slot` once the stamp has had its moment. The
 * slot is measured at take-off, not now: the page may still be settling.
 */
function flyMedal(tier: RibbonTier, slot: Element): void {
	fx.landing = tier;
	setTimeout(() => {
		if (fx.landing !== tier) return;
		const box = slot.getBoundingClientRect();
		if (!slot.isConnected || !box.width) {
			land(tier);
			return;
		}
		fx.flight = { id: nextId++, tier, to: { x: box.left + box.width / 2, y: box.top + box.height / 2 } };
	}, FLIGHT_DELAY);
}

/** The flown medal is in its slot: clear the flight and let the slot pop. */
export function land(tier: RibbonTier): void {
	fx.flight = null;
	fx.landing = null;
	fx.landed = { id: nextId++, tier };
	playSound('land');
}
