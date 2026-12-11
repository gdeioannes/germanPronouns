// The forum inbox: the signed-in learner's own topics, their posting name,
// and which of their topics have replies they have not read yet. That last
// list is the "someone answered you" signal — a dot on the forum link in the
// nav, a banner on the forum page, a tag on the report in the quiz.
//
// It is pull, not push: there is no server to send mail. The next time the
// learner opens the app signed in, the store compares each topic's reply
// count with the count it had when they last opened the topic. Cheap (one
// query), and enough for "did anyone answer my report?".

import { defaultName, unreadThreads, type ForumThread } from '$lib/domain/forum';
import { getProfile, isAdmin, listThreads, markSeen, saveProfile } from '$lib/services/forum';
import { firebase } from '$lib/services/firebase';
import { storage } from '$lib/services/storage';
import { account } from '$lib/state/account.svelte';
import { myCourses } from '$lib/state/courses.svelte';
import { inRoom } from '$lib/domain/forumWording';
import { ENGLISH_COURSE } from '$lib/i18n/paths';

/** Set once this browser has posted without an account (its anonymous id is then worth restoring). */
const ANON_KEY = 'forum_anon';
/** The name a learner without an account last posted under. */
const ANON_NAME_KEY = 'forum_anon_name';

export interface ForumIdentity {
	uid: string;
	anon: boolean;
}

class ForumStore {
	/** The learner's topics, newest activity first. */
	mine = $state<ForumThread[]>([]);
	/** The name they post under. */
	name = $state('');
	/** Topics of theirs with replies they have not seen (and notify on), in every course. */
	private unreadAll = $state<ForumThread[]>([]);
	/**
	 * The same, for the course the learner is on: the dot in the bar and the
	 * "replies to your topics" box only speak of the room they are in.
	 */
	get unread(): ForumThread[] {
		const english = myCourses.loaded && myCourses.active === ENGLISH_COURSE;
		return this.unreadAll.filter((t) => inRoom(t, english));
	}
	admin = $state(false);
	loaded = $state(false);
	busy = $state(false);

	/** The anonymous poster's id on this browser, once known. */
	anonUid = $state<string | null>(null);
	/** The name a learner without an account posts under, remembered here. */
	anonName = $state('');

	private seen: Record<string, number> = {};
	private loadedFor: string | null = null;

	/** Loads once per signed-in account; a no-op signed out. Safe to call often. */
	async refresh(force = false): Promise<void> {
		const uid = account.userId;
		if (!uid) {
			this.reset();
			return;
		}
		if (!force && this.loadedFor === uid) return;
		this.busy = true;
		try {
			const [profile, mine, admin] = await Promise.all([
				getProfile(uid),
				listThreads({ authorUid: uid, limit: 50 }),
				isAdmin(uid)
			]);
			this.seen = profile?.seen ?? {};
			this.name = profile?.name || defaultName(account.email);
			this.mine = mine;
			this.admin = admin;
			this.unreadAll = unreadThreads(mine, this.seen);
			this.loadedFor = uid;
			this.loaded = true;
		} catch (cause) {
			console.error('[forum] inbox', cause);
		} finally {
			this.busy = false;
		}
	}

	/**
	 * Who is posting. Signed in: the account. Otherwise a silent anonymous
	 * Firebase id, created on the first post (`create`) and restored after
	 * that, so the learner sees and can delete their own posts on this
	 * browser. Null when there is none and `create` is false.
	 */
	async identity(create: boolean): Promise<ForumIdentity | null> {
		if (account.userId) return { uid: account.userId, anon: false };
		const known = (await storage.get(ANON_KEY)) === '1';
		if (!known && !create) return null;
		const { auth, authApi } = await firebase();
		await auth.authStateReady();
		let user = auth.currentUser;
		if (user && !user.isAnonymous) return { uid: user.uid, anon: false };
		if (!user) {
			if (!create) return null;
			user = (await authApi.signInAnonymously(auth)).user;
		}
		await storage.set(ANON_KEY, '1');
		this.anonUid = user.uid;
		this.anonName ||= (await storage.get(ANON_NAME_KEY)) ?? '';
		return { uid: user.uid, anon: true };
	}

	/** Restores the remembered name without touching Firebase. */
	async loadAnonName(): Promise<void> {
		this.anonName ||= (await storage.get(ANON_NAME_KEY)) ?? '';
	}

	async rememberAnonName(name: string): Promise<void> {
		this.anonName = name.trim();
		await storage.set(ANON_NAME_KEY, this.anonName);
	}

	/** The learner opened a topic: its replies so far count as read. */
	async read(thread: ForumThread): Promise<void> {
		const uid = account.userId;
		if (!uid || thread.authorUid !== uid) return;
		if ((this.seen[thread.id] ?? 0) >= thread.replyCount) return;
		this.seen = { ...this.seen, [thread.id]: thread.replyCount };
		this.unreadAll = this.unreadAll.filter((t) => t.id !== thread.id);
		try {
			await markSeen(uid, thread.id, thread.replyCount);
		} catch {
			// Offline: the dot comes back next time, which is the safe failure.
		}
	}

	async rename(name: string): Promise<void> {
		const uid = account.userId;
		if (!uid) return;
		this.name = name.trim();
		await saveProfile(uid, { name: this.name });
	}

	/** A topic the learner just filed goes straight into their list. */
	filed(thread: ForumThread): void {
		this.mine = [thread, ...this.mine.filter((t) => t.id !== thread.id)];
	}

	private reset(): void {
		this.mine = [];
		this.unreadAll = [];
		this.name = '';
		this.admin = false;
		this.seen = {};
		this.loadedFor = null;
		this.loaded = false;
	}
}

export const forum = new ForumStore();
