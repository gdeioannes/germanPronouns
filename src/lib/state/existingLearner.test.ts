// A learner who was on the German course before the site had a second one
// opens the app and carries on: their saved data holds no course choice, and
// nothing in it may read as the other course's.

import { beforeEach, describe, expect, it } from 'vitest';
import { progress } from './progress.svelte';
import { myCourses } from './courses.svelte';
import { courseKey, deckLevelKey, progressCourse } from '$lib/domain/learning';
import { clearOpened, lastOpened, markOpened } from './resume';
import { isSyncable } from '$lib/domain/sync-merge';
import { quizStatsKeys, SettingsKeys } from '$lib/domain/keys';
import { DEFAULT_COURSE, ENGLISH_COURSE } from '$lib/i18n/paths';
import { setLang } from '$lib/i18n/lang.svelte';

/** A localStorage whose saved keys are its own properties, as storage.keys() reads them. */
function installStorage(seed: Record<string, string> = {}) {
	const store: Record<string, string> = Object.create({
		getItem(k: string) {
			return Object.hasOwn(store, k) ? store[k] : null;
		},
		setItem(k: string, v: string) {
			store[k] = String(v);
		},
		removeItem(k: string) {
			delete store[k];
		}
	});
	Object.assign(store, seed);
	Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: store });
	return store;
}

/** What a German learner's browser held before the English course existed. */
const GERMAN_LEARNER = {
	ui_lang: 'tr',
	deck_level: 'A2.1',
	start_chosen: 'pick',
	[SettingsKeys.completedQuestQuizzes]: JSON.stringify(['quest_a1_1_zahlen', 'quest_a1_1_artikel']),
	[SettingsKeys.completedReadingQuizzes]: JSON.stringify(['quest_a1_2_lesen_markt']),
	[quizStatsKeys('quest_a1_1_zahlen_').answerHistory]: JSON.stringify([{ ok: true, at: 1 }]),
	[quizStatsKeys('quest_a1_1_zahlen_').bestStreakAbsolute]: '14'
};

describe('a German learner from before the second course', () => {
	beforeEach(() => {
		installStorage(GERMAN_LEARNER);
	});

	it('is still on the German course, in any language', async () => {
		for (const l of ['en', 'tr', 'ar', 'uk', 'fr', 'es'] as const) {
			setLang(l);
			await myCourses.reload();
			expect(myCourses.active, l).toBe(DEFAULT_COURSE);
			expect(myCourses.following, l).toEqual([DEFAULT_COURSE]);
		}
	});

	it('has German progress and no English progress', async () => {
		expect(await progress.hasProgressIn(DEFAULT_COURSE)).toBe(true);
		expect(await progress.hasProgressIn(ENGLISH_COURSE)).toBe(false);
	});

	it('keeps the deck level key the German course always had', () => {
		expect(deckLevelKey(DEFAULT_COURSE)).toBe('deck_level');
		expect(deckLevelKey(ENGLISH_COURSE)).not.toBe('deck_level');
	});

	it('reads the old scores back unchanged', async () => {
		const stats = await progress.statsFor('quest_a1_1_zahlen_');
		expect(stats.bestStreakAbsolute).toBe(14);
	});
});

describe('English progress stays the English course’s', () => {
	it('tells the two courses’ keys apart', () => {
		expect(progressCourse('en_a1_1_hello_quiz_answer_history')).toBe(ENGLISH_COURSE);
		expect(progressCourse('en_a2_2_plans')).toBe(ENGLISH_COURSE);
		expect(progressCourse('quest_a1_1_zahlen_quiz_answer_history')).toBe(DEFAULT_COURSE);
		// Keys from the first builds, before exercise ids began "quest_".
		expect(progressCourse('akkusativ_quiz_answer_history')).toBe(DEFAULT_COURSE);
	});

	it('does not count as a German start', async () => {
		installStorage({
			[SettingsKeys.completedQuestQuizzes]: JSON.stringify(['en_a1_1_hello']),
			[quizStatsKeys('en_a1_1_hello_').answerHistory]: JSON.stringify([{ ok: true, at: 1 }])
		});
		expect(await progress.hasProgressIn(ENGLISH_COURSE)).toBe(true);
		expect(await progress.hasProgressIn(DEFAULT_COURSE)).toBe(false);
	});

	it('a saved English choice is not followed into a language it is not explained in', async () => {
		installStorage({ ...GERMAN_LEARNER, active_course: ENGLISH_COURSE });
		setLang('tr');
		await myCourses.reload();
		expect(myCourses.active).toBe(DEFAULT_COURSE);
		setLang('es');
		expect(myCourses.active).toBe(ENGLISH_COURSE);
	});
});

describe('the two courses do not get in each other’s way', () => {
	const BOTH = {
		...GERMAN_LEARNER,
		quiz_recommend_skipped: JSON.stringify(['quest_a1_1_artikel']),
		[courseKey('quiz_recommend_skipped', ENGLISH_COURSE)]: JSON.stringify(['en_a1_1_colors']),
		[courseKey('deck_level', ENGLISH_COURSE)]: 'A1.2',
		[SettingsKeys.completedQuestQuizzes]: JSON.stringify(['quest_a1_1_zahlen', 'en_a1_1_hello']),
		[quizStatsKeys('en_a1_1_hello_').answerHistory]: JSON.stringify([{ ok: true, at: 2 }]),
		[quizStatsKeys('en_a1_1_hello_').bestStreakAbsolute]: '9'
	};
	const tick = () => new Promise((r) => setTimeout(r, 0));

	it('starting English over leaves the German course whole', async () => {
		const store = installStorage(BOTH);
		await progress.reset(ENGLISH_COURSE);
		expect(await progress.hasProgressIn(ENGLISH_COURSE)).toBe(false);
		expect(await progress.hasProgressIn(DEFAULT_COURSE)).toBe(true);
		expect(JSON.parse(store[SettingsKeys.completedQuestQuizzes])).toEqual(['quest_a1_1_zahlen']);
		expect(store[quizStatsKeys('quest_a1_1_zahlen_').bestStreakAbsolute]).toBe('14');
		expect(store.quiz_recommend_skipped).toBe(JSON.stringify(['quest_a1_1_artikel']));
		expect(store[courseKey('quiz_recommend_skipped', ENGLISH_COURSE)]).toBeUndefined();
		// The levels are preferences: both stay.
		expect(store.deck_level).toBe('A2.1');
		expect(store[courseKey('deck_level', ENGLISH_COURSE)]).toBe('A1.2');
	});

	it('starting German over leaves the English course whole', async () => {
		const store = installStorage(BOTH);
		await progress.reset(DEFAULT_COURSE);
		expect(await progress.hasProgressIn(DEFAULT_COURSE)).toBe(false);
		expect(await progress.hasProgressIn(ENGLISH_COURSE)).toBe(true);
		expect(JSON.parse(store[SettingsKeys.completedQuestQuizzes])).toEqual(['en_a1_1_hello']);
		expect(store[quizStatsKeys('en_a1_1_hello_').bestStreakAbsolute]).toBe('9');
		expect(store[courseKey('quiz_recommend_skipped', ENGLISH_COURSE)]).toBe(JSON.stringify(['en_a1_1_colors']));
		expect(store.quiz_recommend_skipped).toBeUndefined();
	});

	it('each course remembers its own last exercise', async () => {
		installStorage();
		markOpened('quest_a1_1_zahlen');
		markOpened('en_a1_1_hello');
		await tick();
		expect(await lastOpened(DEFAULT_COURSE)).toBe('quest_a1_1_zahlen');
		expect(await lastOpened(ENGLISH_COURSE)).toBe('en_a1_1_hello');
		clearOpened('en_a1_1_hello');
		await tick();
		expect(await lastOpened(ENGLISH_COURSE)).toBeNull();
		expect(await lastOpened(DEFAULT_COURSE)).toBe('quest_a1_1_zahlen');
	});

	it('the language stays on its device', () => {
		expect(isSyncable('ui_lang')).toBe(false);
		expect(isSyncable('active_course')).toBe(true);
	});
});
