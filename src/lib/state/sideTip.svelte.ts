// One-time side tips: a card in the corner that explains something the app
// just did, once, and stays until the learner closes it. Closing (or taking
// its action) saves `tip_seen_<id>`, which syncs like a setting, so a tip
// never comes back on another exercise or device.
//
// One tip at a time: a second offer while one is up is simply dropped.

import { SettingsKeys } from '$lib/domain/keys';
import { storage } from '$lib/services/storage';
import { track } from '$lib/services/analytics';

const SHOWN_KEY = 'lq_tip_shown';

/**
 * A tip came up in this visit (this tab's session). The star card then stays
 * away until another visit: one ask per visit in that corner.
 */
export function tipShownThisVisit(): boolean {
	try {
		return sessionStorage.getItem(SHOWN_KEY) === '1';
	} catch {
		return false;
	}
}

export type SideTipId = 'save-place' | 'save-offline';

export const sideTip = $state<{ id: SideTipId | null }>({ id: null });

/** Shows the tip unless it has been closed before or another is up; true when it is now showing. */
export async function offerTip(id: SideTipId): Promise<boolean> {
	if (sideTip.id) return false;
	if (await storage.get(SettingsKeys.tipSeenPrefix + id)) return false;
	if (sideTip.id) return false;
	sideTip.id = id;
	try {
		sessionStorage.setItem(SHOWN_KEY, '1');
	} catch {
		// Blocked storage: the star card may still ask.
	}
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

/** From this many finished exercises on: "save your place" (sign in). */
export const SAVE_PLACE_FROM = 2;
/** From this many: "take this level with you" (save offline). */
export const SAVE_OFFLINE_FROM = 3;

/**
 * An exercise was just finished. By how many the learner has finished so far
 * (all visits), at most ONE ask comes up, each only once ever: sign in from
 * the 2nd (where signing in exists), save the level offline from the 3rd
 * (unless it is saved). Two more were dropped in Dec 2026, an Instagram post
 * from the 4th and the weekly email from the 5th: 4 of 40 and 2 of 29 took
 * them, and both are offered elsewhere on the site. A chapter-based
 * trigger was tried first: in the November export only 2 of 675 visitor-days
 * finished a whole chapter, while 37 finished two exercises. `busy` is
 * anything else already asking in that corner (the star card); then the asks
 * wait for the next finish.
 */
export async function noteFinishedRun(
	finishedSoFar: number,
	busy: boolean,
	o: { canSignIn: boolean; offlineReady: () => Promise<boolean> }
): Promise<void> {
	if (busy) return;
	if (finishedSoFar >= SAVE_PLACE_FROM && o.canSignIn && (await offerTip('save-place'))) return;
	if (finishedSoFar >= SAVE_OFFLINE_FROM && (await o.offlineReady())) await offerTip('save-offline');
}
