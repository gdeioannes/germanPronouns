import { describe, expect, it } from 'vitest';
import {
	ago,
	compact,
	courseNotes,
	hasLink,
	postLang,
	postTitle,
	splitByLang,
	translateHref,
	defaultName,
	matchesSearch,
	reportBody,
	reportTitle,
	unreadThreads,
	validName,
	type ForumThread
} from './forum';

const target = {
	courseId: 'de_cert_a1',
	quizId: 'a1_dativ',
	quizTitle: 'Dativ oder Akkusativ?',
	level: 'A1.2',
	question: { number: 7, total: 15, text: 'Ich gebe ____ Mann das Buch.' }
};

describe('report titles and bodies', () => {
	it('names the subject, the exercise and the question', () => {
		expect(reportTitle('bad_key', target)).toBe('Expected answer is wrong — Dativ oder Akkusativ? (Q 7)');
	});

	it('leaves the question out when none is on screen', () => {
		expect(reportTitle('audio', { ...target, question: null })).toBe('Audio problem — Dativ oder Akkusativ?');
	});

	it('puts the learner’s note first and the place after a rule', () => {
		const body = reportBody('  I typed "dem" and it said wrong.  ', target);
		expect(body.startsWith('I typed "dem" and it said wrong.\n\n—\n')).toBe(true);
		expect(body).toContain('Exercise: Dativ oder Akkusativ? (A1.2)');
		expect(body).toContain('Link: /course/de_cert_a1/quiz/a1_dativ');
		expect(body).toContain('Question 7 of 15');
		expect(body).toContain('“Ich gebe ____ Mann das Buch.”');
	});

	it('works with an empty note', () => {
		expect(reportBody('', target).startsWith('—\n')).toBe(true);
	});
});

describe('names', () => {
	it('defaults to the part before the @, never the address', () => {
		expect(defaultName('maya.k@example.com')).toBe('maya.k');
		expect(defaultName(null)).toBe('Learner');
	});

	it('refuses addresses and one-letter names', () => {
		expect(validName('a@b.c')).toBe(false);
		expect(validName('x')).toBe(false);
		expect(validName('Maya')).toBe(true);
	});
});

describe('unread replies', () => {
	const t = (id: string, replyCount: number, notify = true): ForumThread => ({
		id,
		category: 'report',
		title: id,
		body: '',
		authorUid: 'me',
		authorName: 'me',
		createdAt: 0,
		updatedAt: 0,
		replyCount,
		lastReplyAt: null,
		lastReplyName: null,
		status: 'open',
		notify,
		likeCount: 0,
		visible: true,
		anon: false
	});

	it('counts topics with more replies than were seen, unless notify is off', () => {
		const mine = [t('a', 2), t('b', 1), t('c', 3, false), t('d', 0)];
		expect(unreadThreads(mine, { a: 2 }).map((x) => x.id)).toEqual(['b']);
	});
});

describe('search', () => {
	it('matches every word, anywhere in title, body or exercise', () => {
		const t = {
			title: 'Expected answer is wrong — Dativ',
			body: 'I typed dem',
			quizTitle: 'W-Fragen',
			authorName: 'maya'
		} as ForumThread;
		expect(matchesSearch(t, 'dativ dem')).toBe(true);
		expect(matchesSearch(t, 'w-fragen')).toBe(true);
		expect(matchesSearch(t, 'akkusativ')).toBe(false);
		expect(matchesSearch(t, '  ')).toBe(true);
	});
});

describe('helpers', () => {
	it('drops undefined values for Firestore', () => {
		expect(compact({ a: 1, b: undefined, c: null })).toEqual({ a: 1, c: null });
	});

	it('describes time plainly', () => {
		const now = 1_000_000_000_000;
		expect(ago(now - 10_000, now)).toBe('just now');
		expect(ago(now - 5 * 60_000, now)).toBe('5 min ago');
		expect(ago(now - 3 * 3_600_000, now)).toBe('3 hours ago');
		expect(ago(now - 2 * 86_400_000, now)).toBe('2 days ago');
	});
});

describe('posting without an account', () => {
	it('spots a web address in any of its usual shapes', () => {
		for (const text of ['see https://x.example', 'www.spam.net', 'buy at cheap.com now', 'visit site.ru', 'SHOP.COM']) {
			expect(hasLink(text), text).toBe(true);
		}
	});

	it('leaves ordinary German and English alone', () => {
		for (const text of [
			'Warum ist es „dem“ hier? z.B. mit dem Bus.',
			'Ich komme aus Köln. Wie geht es dir?',
			'My trick: der → er, die → sie, das → es.',
			'Is the comma right in question 3?'
		]) {
			expect(hasLink(text), text).toBe(false);
		}
	});
});

describe('post titles', () => {
	it('takes the first line', () => {
		expect(postTitle('Why not er?\nI thought er is for people.')).toBe('Why not er?');
	});

	it('shortens a long first line with an ellipsis', () => {
		const title = postTitle('a'.repeat(300));
		expect(title.length).toBeLessThanOrEqual(140);
		expect(title.endsWith('…')).toBe(true);
	});
});

describe('course notes', () => {
	it('turns the written common mistakes into notes, skipping half-written ones', () => {
		const notes = courseNotes({
			mistakes: [
				{ wrong: 'Sie ist müde?', right: 'Bist du müde?', why: 'A friend gets du.' },
				{ wrong: 'only wrong' },
				{ wrong: 'Er ist süß.', right: 'Es ist süß.' }
			]
		});
		expect(notes).toEqual([
			{ wrong: 'Sie ist müde?', right: 'Bist du müde?', why: 'A friend gets du.' },
			{ wrong: 'Er ist süß.', right: 'Es ist süß.', why: '' }
		]);
	});

	it('is empty without notes', () => {
		expect(courseNotes(undefined)).toEqual([]);
	});
});

describe('one forum, your language first', () => {
	const posts = [
		{ id: 'a', lang: 'fr' },
		{ id: 'b', lang: 'en' },
		{ id: 'c', lang: 'ar' },
		{ id: 'd' },
		{ id: 'e', lang: 'fr' }
	];

	it('puts your language and English near, the rest far, in order', () => {
		const { near, far } = splitByLang(posts, 'fr');
		expect(near.map((p) => p.id)).toEqual(['a', 'b', 'd', 'e']);
		expect(far.map((p) => p.id)).toEqual(['c']);
	});

	it('reads a post without a language as English', () => {
		expect(postLang({})).toBe('en');
		const { near, far } = splitByLang(posts, 'en');
		expect(near.map((p) => p.id)).toEqual(['b', 'd']);
		expect(far.map((p) => p.id)).toEqual(['a', 'c', 'e']);
	});

	it('links a post to Google Translate into English', () => {
		const href = translateHref('Merhaba, neden dem?');
		expect(href.startsWith('https://translate.google.com/?')).toBe(true);
		expect(new URL(href).searchParams.get('tl')).toBe('en');
		expect(new URL(href).searchParams.get('text')).toBe('Merhaba, neden dem?');
	});
});
