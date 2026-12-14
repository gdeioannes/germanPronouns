// Which of the site's courses the learner is on, and which ones they follow.
//
//   active    — the course the home page, the bar's course button and the
//               footer lead to. Set by the picker, or by opening a course.
//   following — every course they have opened or added, for "Your courses" in
//               Settings.
//
// Both are ordinary saved keys, so signing in brings them to other devices.
// They are read after mount: the prerendered pages show the default course.
import { catalog, courseCard, courses } from '$lib/content';
import { storage } from '$lib/services/storage';
import { track } from '$lib/services/analytics';
import { courseIn } from '$lib/domain/learning';
import { lang } from '$lib/i18n/lang.svelte';
import { ENGLISH_COURSE, onlyLang, sharedPage } from '$lib/i18n/paths';
import { tripFrom } from '$lib/state/returnTo.svelte';

/** A course exists for the readers of the languages it is explained in (English: Spanish, Portuguese). */
const open = (id: string) => courseIn(id, lang.current);

const ACTIVE_KEY = 'active_course';
const FOLLOWING_KEY = 'followed_courses';

class MyCourses {
	#picked = $state(catalog.defaultCourseId);
	following = $state<string[]>([catalog.defaultCourseId]);
	loaded = $state(false);
	#loading: Promise<void> | null = null;

	/** The course the learner is on, among those their language has (Portuguese has only English). */
	get active() {
		return open(this.#picked) ? this.#picked : open(catalog.defaultCourseId) ? catalog.defaultCourseId : (this.list[0]?.id ?? catalog.defaultCourseId);
	}
	/** The courses this language has. */
	get list() {
		return courses.filter((c) => open(c.id));
	}
	/** "/course/en_cert_a1" */
	get href() {
		return `/course/${this.active}`;
	}

	get card() {
		return courseCard(this.active)!;
	}

	load(): Promise<void> {
		return (this.#loading ??= this.#read());
	}

	async #read() {
		const known = (id: unknown): id is string => typeof id === 'string' && !!courseCard(id);
		const active = await storage.get(ACTIVE_KEY);
		let list: unknown = null;
		try {
			list = JSON.parse((await storage.get(FOLLOWING_KEY)) ?? 'null');
		} catch {
			// A mangled value counts as none.
		}
		if (known(active)) this.#picked = active;
		const kept = Array.isArray(list) ? list.filter(known) : [];
		this.following = [...new Set(kept.length ? [...kept, this.active] : [this.active])];
		this.loaded = true;
	}

	/** Reads the saved choice again (after signing in brought one from elsewhere). */
	reload(): Promise<void> {
		this.#loading = this.#read();
		return this.#loading;
	}

	/** Makes a course the active one; it is followed from then on. */
	async pick(id: string, where: string) {
		await this.load();
		if (!courseCard(id)) return;
		const changed = id !== this.active;
		this.#picked = id;
		await this.follow(id);
		await storage.set(ACTIVE_KEY, id);
		if (changed) track('course_picked', { course: id, where });
	}

	async follow(id: string) {
		if (!this.following.includes(id)) this.following = [...this.following, id];
		await storage.set(FOLLOWING_KEY, JSON.stringify(this.following));
	}

	/** Takes a course off the list. Its progress stays saved; the last course can't go. */
	async unfollow(id: string) {
		const left = this.following.filter((c) => c !== id);
		if (!left.length) return;
		this.following = left;
		await storage.set(FOLLOWING_KEY, JSON.stringify(left));
		if (this.active === id) await this.pick(left[0], 'unfollow');
	}
}

export const myCourses = new MyCourses();
export { courses };

/**
 * The page belongs to the English course: one of its own pages, or a shared
 * page while English is the learner's course. The bar, the footer and the
 * notices then leave out what is the German course's (its books, its level
 * check, its newsletter, its release notes).
 */
/**
 * The visitor is a learner of the English course, wherever they are: on one
 * of its pages, or anywhere while it is their course. What is theirs alone
 * (signing in, in Spanish or Portuguese) follows them to pages that belong to no course.
 */
export function englishLearner(pathname: string): boolean {
	return !!onlyLang(pathname) || (myCourses.loaded && myCourses.active === ENGLISH_COURSE);
}

export function englishHere(pathname: string): boolean {
	if (onlyLang(pathname)) return true;
	// A shared page stays in the course the visitor came from (state/returnTo).
	if (sharedPage(pathname)) {
		const from = tripFrom();
		if (from === 'english') return true;
		if (from) return false;
	}
	return myCourses.loaded && myCourses.active === ENGLISH_COURSE && sharedPage(pathname);
}
