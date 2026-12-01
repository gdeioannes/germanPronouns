import { describe, expect, it } from 'vitest';
import { latestPost, toPost } from './instagram';

const reel = {
	date: '2026-11-28',
	slug: 'gluehbirne',
	video: 'https://media.example/g.mp4',
	cover: 'https://media.example/g-cover.jpg',
	caption: 'die Glühbirne. Glow pear. A light bulb. 💡\n\n#learngerman'
};
const sheet = {
	date: '2026-11-29',
	slug: 'cheat-accusative',
	images: ['https://media.example/c-01.jpg'],
	caption: 'The German accusative in one table: only der changes.\n\n#deutsch'
};
const book = { date: '2026-11-30', slug: 'book-saturday', images: ['https://media.example/b.jpg'], caption: 'Print the chapter.' };

describe('Instagram posts on the site', () => {
	it('splits a word post into the word and its joke', () => {
		expect(toPost(reel)).toMatchObject({ kind: 'word', word: 'die Glühbirne', text: 'Glow pear. A light bulb. 💡', tall: true, image: reel.cover });
	});

	it('keeps a table as one line and leaves the book card out', () => {
		expect(toPost(sheet)).toMatchObject({ kind: 'sheet', word: null, text: 'The German accusative in one table: only der changes.', tall: false });
		expect(toPost(book)).toBeNull();
	});

	it('shows a day from 08:00 UTC on, and the last post once the queue runs out', () => {
		const posts = [reel, sheet].map((e) => toPost(e)!);
		expect(latestPost(new Date('2026-11-28T07:59:00Z'), posts)).toBeNull();
		expect(latestPost(new Date('2026-11-28T08:00:00Z'), posts)?.slug).toBe('gluehbirne');
		expect(latestPost(new Date('2026-12-31T12:00:00Z'), posts)?.slug).toBe('cheat-accusative');
	});

	it('the real queue has a post today or earlier', () => {
		expect(latestPost(new Date('2026-12-01T12:00:00Z'))).not.toBeNull();
	});
});
