// Today's Instagram post (@language.quiz), shown on the site itself: the home
// page, the footer, and a one-time tip after a finished exercise (not in the
// deck: a follow card among the exercises felt pushy). The post's own picture and video come from our media
// bucket (social/queue.json, written by tool/social-calendar.mjs --publish),
// so nothing is loaded from Instagram and no Meta cookie is set. The whole
// queue ships with the site and the browser picks the day, so the post
// changes every morning without a new build; once the queue runs out, the
// last post stays.

import queue from '../../../social/queue.json';

export { INSTAGRAM } from './bookNews';

/** The handle as the buttons print it. */
export const INSTAGRAM_HANDLE = '@language.quiz';

export interface InstaPost {
	date: string;
	slug: string;
	/** A word joke (Reel or still card) or a cheat-sheet table to save. */
	kind: 'word' | 'sheet';
	/** The Reel, when the post is one. */
	video?: string;
	/** The picture: the Reel's cover (9:16) or the post's first image (1:1). */
	image: string;
	/** 9:16 for a Reel, 1:1 for a picture. */
	tall: boolean;
	/** The German word with its article ("die Glühbirne"); null for a table. */
	word: string | null;
	/** What follows: the literal English and the meaning ("Glow pear. A light bulb. 💡"), or a table's first line. */
	text: string;
}

interface QueueEntry {
	date: string;
	slug: string;
	video?: string;
	cover?: string;
	images?: string[];
	caption: string;
}

/** The workflow posts at 08:00 UTC; a day's post counts from then. */
const POSTED_AT = 'T08:00:00Z';

export function toPost(e: QueueEntry): InstaPost | null {
	// The Saturday book card advertises our own book: not "something fun".
	if (e.slug.startsWith('book-')) return null;
	const image = e.video ? e.cover : e.images?.[0];
	if (!image) return null;
	const first = e.caption.split('\n')[0].trim();
	const sheet = e.slug.startsWith('cheat-');
	const cut = first.indexOf('. ');
	const word = !sheet && cut > 0 ? first.slice(0, cut) : null;
	return {
		date: e.date,
		slug: e.slug,
		kind: sheet ? 'sheet' : 'word',
		video: e.video,
		image,
		tall: !!e.video,
		word,
		text: word ? first.slice(cut + 2) : first
	};
}

const POSTS = (queue as QueueEntry[])
	.map(toPost)
	.filter((p): p is InstaPost => p !== null)
	.sort((a, b) => a.date.localeCompare(b.date));

/** The newest post already out at `now` (null before the first one). */
export function latestPost(now: Date = new Date(), posts: InstaPost[] = POSTS): InstaPost | null {
	let pick: InstaPost | null = null;
	for (const p of posts) if (Date.parse(p.date + POSTED_AT) <= now.getTime()) pick = p;
	return pick;
}
