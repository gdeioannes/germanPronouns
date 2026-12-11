import { describe, expect, it } from 'vitest';
import { buildReport, coursesIn, mergeExports, parseCsv, readExport } from './analyticsReport';

const HEAD =
	'"timestamp","user_id","session_id","event_name","string_props","numeric_props","os_name","country_code","country_name","region_name"';

/** One CSV row; props are written the way Aptabase exports them (JSON with doubled quotes). */
function row(
	time: string,
	user: string,
	name: string,
	props: Record<string, string> = {},
	nums: Record<string, number> = {},
	country = 'FR'
): string {
	const q = (o: object) => `"${JSON.stringify(o).replaceAll('"', '""')}"`;
	return [`"${time}"`, `"${user}"`, '"s"', `"${name}"`, q(props), q(nums), '"iOS"', `"${country}"`, '"France"', '"Paris"'].join(',');
}

const csv = (rows: string[]) => [HEAD, ...rows].join('\n');

describe('parseCsv', () => {
	it('keeps commas, quotes and newlines inside quoted fields', () => {
		expect(parseCsv('"a,b","say ""hi""","two\nlines"\nx,y,z')).toEqual([
			['a,b', 'say "hi"', 'two\nlines'],
			['x', 'y', 'z']
		]);
	});
});

describe('readExport', () => {
	it('refuses a file that is not an export', () => {
		expect(() => readExport('name,score\nA,1')).toThrow(/not an Aptabase export/);
	});
});

describe('buildReport', () => {
	const events = readExport(
		csv([
			// Day 1 — A: from ChatGPT, downloads, then a reload makes the source "direct".
			row('2026-11-20 10:00:00', 'A', 'screen_view', { source: 'chatgpt.com', route: '/books', days_since_first: '0' }),
			row('2026-11-20 10:01:00', 'A', 'book_download', { source: 'direct', book: 'A1.1', days_since_first: '0' }),
			// Day 1 — B: a book code, starts and finishes an exercise, comes back 40 minutes later.
			row('2026-11-20 11:00:00', 'B', 'quiz_started', { source: 'book', quiz: 'q1', days_since_first: '1-7' }),
			row('2026-11-20 11:05:00', 'B', 'quiz_completed', { source: 'book', quiz: 'q1', done_n: '1-4' }, { seconds: 120, right: 8, total: 10 }),
			row('2026-11-20 11:45:00', 'B', 'screen_view', { source: 'book', route: '/', done_n: '1-4' }),
			// Day 2 — C: opens an exercise, answers two questions, leaves.
			row('2026-11-21 09:00:00', 'C', 'quiz_started', { source: 'direct', quiz: 'q1', days_since_first: '0' }),
			row('2026-11-21 09:02:00', 'C', 'quiz_left', { source: 'direct', quiz: 'q1' }, { answered: 2, seconds: 60 }),
			// Day 2 — C tries the microphone twice on a book line: once understood, once blocked.
			row('2026-11-21 09:03:00', 'C', 'speech_tried', { source: 'direct', where: 'book', how: 'heard', band: 'nearly' }, { score: 75 }),
			row('2026-11-21 09:04:00', 'C', 'speech_tried', { source: 'direct', where: 'book', how: 'denied' }),
			// Day 2 — the owner: opened the back office.
			row('2026-11-21 12:00:00', 'ME', 'screen_view', { source: 'direct', route: '/backoffice' }, {}, 'DE')
		])
	);

	it('counts people, not events, and leaves the owner out', () => {
		const r = buildReport(events);
		expect(r.total).toBe(3);
		expect(r.ownLeftOut).toBe(1);
		expect(r.events).toBe(9);
		const count = (label: string) => r.funnel.find((f) => f.label.startsWith(label))?.count;
		expect(count('Downloaded')).toBe(1);
		expect(count('Opened an exercise')).toBe(2);
		expect(count('Answered')).toBe(2);
		expect(count('Finished an exercise')).toBe(1);
		expect(count('Came back the same day')).toBe(1);
		expect(count('Had been here')).toBe(1);
	});

	it('credits a person to their first known source, and counts the drift', () => {
		const r = buildReport(events);
		expect(r.sources.find((s) => s.source === 'chatgpt.com')).toMatchObject({ people: 1, downloaded: 1 });
		expect(r.sourceDrift).toEqual({ drifted: 1, of: 5 });
	});

	it('reads time and score off finished runs', () => {
		const q = buildReport(events).quizzes[0];
		expect(q).toMatchObject({ quiz: 'q1', started: 2, answered: 2, completed: 1, seconds: 120 });
		expect(q.score).toBeCloseTo(0.8);
	});

	it('sums the microphone per placement', () => {
		expect(buildReport(events).speech).toEqual([
			{ where: 'book', people: 1, heard: 1, recorded: 0, nothing: 0, refused: 1, ok: 1 }
		]);
	});

	it('narrows to a date range, and lists every day in it', () => {
		const r = buildReport(events, { from: '2026-11-21', to: '2026-11-21' });
		expect(r.total).toBe(1);
		expect(r.days.map((d) => d.day)).toEqual(['2026-11-21']);
		expect(buildReport(events).days).toHaveLength(2);
	});

	it('narrows to one source', () => {
		const r = buildReport(events, { source: 'book' });
		expect(r.total).toBe(1);
		expect(r.people[0].stage).toBe('1-4');
	});

	it('reads each visit as a path: landed, first thing, how it ended', () => {
		const path = (id: string) => buildReport(events).people.find((p) => p.id === id)?.path;
		expect(path('A')).toEqual(['Books page', 'Downloaded a book', 'Left with the download']);
		expect(path('B')).toEqual(['A book code', 'Opened an exercise', 'Finished an exercise']);
		expect(path('C')).toEqual(['Another page', 'Opened an exercise', 'Opened an exercise, did not finish']);
	});

	it('can count the owner too', () => {
		expect(buildReport(events, { includeOwn: true }).total).toBe(4);
	});

	it('knows when the tracking update starts', () => {
		expect(buildReport(events).updateDay).toBe('2026-11-20');
	});
});

describe('mergeExports', () => {
	it('counts an event that is in two files once', () => {
		const a = readExport(csv([row('2026-11-20 10:00:00', 'A', 'screen_view', { route: '/' })]));
		const b = readExport(
			csv([row('2026-11-20 10:00:00', 'A', 'screen_view', { route: '/' }), row('2026-12-01 10:00:00', 'A', 'screen_view', { route: '/' })])
		);
		expect(mergeExports([a, b])).toHaveLength(2);
	});
});

describe('courses', () => {
	const en = { course: 'en_cert_a1', source: 'google' };
	const events = readExport(
		csv([
			// A: the German course, from before events named their course.
			row('2026-12-20 10:00:00', 'A', 'screen_view', { source: 'chatgpt.com', route: '/books' }),
			row('2026-12-20 10:01:00', 'A', 'book_download', { source: 'chatgpt.com', book: 'A1.1' }),
			// B: the English course only, landing on its home page.
			row('2026-12-20 11:00:00', 'B', 'screen_view', { ...en, route: '/es/ingles' }),
			row('2026-12-20 11:02:00', 'B', 'quiz_started', { ...en, quiz: 'en_a1_1_hello' }),
			row('2026-12-20 11:06:00', 'B', 'quiz_completed', { ...en, quiz: 'en_a1_1_hello' }),
			// C: both courses on one day, landing on an English book page.
			row('2026-12-20 12:00:00', 'C', 'screen_view', { ...en, route: '/es/ingles/libros/a1-1' }),
			row('2026-12-20 12:01:00', 'C', 'book_download', { ...en, book: 'English A1.1' }),
			row('2026-12-20 12:10:00', 'C', 'quiz_started', { course: 'de_cert_a1', source: 'google', quiz: 'q1' }),
			// The owner, in the back office and then in the English course.
			row('2026-12-20 13:00:00', 'ME', 'screen_view', { source: 'direct', route: '/backoffice' }, {}, 'DE'),
			row('2026-12-20 13:01:00', 'ME', 'quiz_started', { ...en, quiz: 'en_a1_1_hello' }, {}, 'DE')
		])
	);
	const count = (r: ReturnType<typeof buildReport>, label: string) => r.funnel.find((f) => f.label.startsWith(label))?.count;

	it('lists the courses, events without one being the first course', () => {
		expect(coursesIn(events)).toEqual([
			{ course: 'en_cert_a1', events: 6 },
			{ course: 'de_cert_a1', events: 4 }
		]);
	});

	it('counts everyone once with no course picked', () => {
		const r = buildReport(events);
		expect(r.total).toBe(3);
		expect(count(r, 'Downloaded')).toBe(2);
		expect(count(r, 'Opened an exercise')).toBe(2);
	});

	it('counts one course by what was done in it', () => {
		const english = buildReport(events, { course: 'en_cert_a1' });
		expect(english.total).toBe(2);
		expect(english.events).toBe(5);
		expect(count(english, 'Downloaded')).toBe(1);
		expect(count(english, 'Opened an exercise')).toBe(1);
		expect(english.quizzes.map((q) => q.quiz)).toEqual(['en_a1_1_hello']);
		// The owner stays out, though the back office visit is not an English event.
		expect(english.ownLeftOut).toBe(1);

		const german = buildReport(events, { course: 'de_cert_a1' });
		expect(german.total).toBe(2);
		expect(count(german, 'Downloaded')).toBe(1);
	});

	it('files the English home and book pages with the German ones', () => {
		const paths = Object.fromEntries(buildReport(events).people.map((p) => [p.id, p.path[0]]));
		expect(paths).toEqual({ A: 'Books page', B: 'Home page', C: 'Books page' });
	});
});
