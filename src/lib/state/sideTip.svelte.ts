// One-time side tips: a card in the corner that explains something the app
// just did, once, and stays until the learner closes it. Closing (or taking
// its action) saves `tip_seen_<id>`, which syncs like a setting, so a tip
// never comes back on another exercise or device.
//
// One tip at a time: a second offer while one is up is simply dropped.

import { SettingsKeys } from '$lib/domain/keys';
import { storage } from '$lib/services/storage';
import { progress } from '$lib/state/progress.svelte';
import { track } from '$lib/services/analytics';

export type SideTipId = 'wait-after-miss' | 'newsletter' | 'save-place' | 'save-offline' | 'instagram';

export const sideTip = $state<{ id: SideTipId | null }>({ id: null });

/** Shows the tip unless it has been closed before or another is up; true when it is now showing. */
export async function offerTip(id: SideTipId): Promise<boolean> {
	if (sideTip.id) return false;
	if (await storage.get(SettingsKeys.tipSeenPrefix + id)) return false;
	if (sideTip.id) return false;
	sideTip.id = id;
	track('tip_shown', { tip: id });
	return true;
}

/** Closes the tip on show for good; `acted` = its action was taken (counted, so the asks can be judged). */
export async function dismissTip(acted = false): Promise<void> {
	const id = sideTip.id;
	sideTip.id = null;
	if (!id) return;
	track(acted ? 'tip_action' : 'tip_closed', { tip: id });
	await storage.set(SettingsKeys.tipSeenPrefix + id, '1');
}

/** Held misses in this tab before the "wait after a miss" tip may show. */
export const WAIT_TIP_AFTER_MISSES = 3;
/** Exercises finished (all visits) before that tip may show. */
export const WAIT_TIP_FROM_FINISHED = 1;
let heldMisses = 0;

/**
 * A wrong answer is waiting for Next because of the default (not because the
 * learner chose "Wait for me"): say it can be changed, but late. Shown on the
 * first miss of a first exercise it was closed 40 times in 54 (Dec 1–8 export),
 * so now it waits for the 3rd held miss of a learner who has finished an
 * exercise before: someone who has felt the pause a few times.
 */
export function noteHeldMiss(): void {
	if (progress.answerRevealMode === 'manual' || !progress.waitAfterMiss) return;
	heldMisses++;
	if (heldMisses < WAIT_TIP_AFTER_MISSES || progress.questCount < WAIT_TIP_FROM_FINISHED) return;
	void offerTip('wait-after-miss');
}

/** From this many finished exercises on, the newsletter is worth a mention. */
export const NEWSLETTER_FROM = 5;

/** From this many finished exercises on: "save your place" (sign in). */
export const SAVE_PLACE_FROM = 2;
/** From this many: "take this level with you" (save offline). */
export const SAVE_OFFLINE_FROM = 3;
/** From this many: today's Instagram post, "one funny bit of German a day". */
export const INSTAGRAM_FROM = 4;

/**
 * An exercise was just finished. By how many the learner has finished so far
 * (all visits), at most ONE ask comes up, each only once ever: sign in from
 * the 2nd (where signing in exists), save the level offline from the 3rd
 * (unless it is saved), today's Instagram post from the 4th (when there is
 * one), the weekly email from the 5th. A chapter-based
 * trigger was tried first: in the November export only 2 of 675 visitor-days
 * finished a whole chapter, while 37 finished two exercises. `busy` is
 * anything else already asking in that corner (the star card); then the asks
 * wait for the next finish.
 */
export async function noteFinishedRun(
	finishedSoFar: number,
	busy: boolean,
	o: { canSignIn: boolean; offlineReady: () => Promise<boolean>; instaReady?: boolean }
): Promise<void> {
	if (busy) return;
	if (finishedSoFar >= SAVE_PLACE_FROM && o.canSignIn && (await offerTip('save-place'))) return;
	if (finishedSoFar >= SAVE_OFFLINE_FROM && (await o.offlineReady()) && (await offerTip('save-offline'))) return;
	if (finishedSoFar >= INSTAGRAM_FROM && o.instaReady && (await offerTip('instagram'))) return;
	if (finishedSoFar >= NEWSLETTER_FROM) await offerTip('newsletter');
}
