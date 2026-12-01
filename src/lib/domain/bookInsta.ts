// The Instagram post each book shows on its Instagram page (Book2.svelte):
// a different real post per level, as it went out on @language.quiz. The
// pictures are local copies (static/img/book/ig_<slug>_post.webp) so the PDFs
// print without the network. A Reel's cover is 9:16 and fills the phone; a
// picture post is square and sits in the phone like a post in the feed.
// `credit` names the photo inside the post when its licence asks for it
// (social/photos/_credits.json); the tables are this project's own.

export interface BookInstaPost {
	slug: string;
	square: boolean;
	credit?: string;
}

export const BOOK_INSTA: Record<string, BookInstaPost> = {
	'A1.1': { slug: 'gluehbirne', square: false },
	'A1.2': { slug: 'cheat-accusative', square: true },
	'A2.1': { slug: 'cheat-dative-prepositions', square: true },
	'A2.2': { slug: 'handschuh', square: false, credit: 'Kritzolina, CC BY-SA 4.0' },
	'B1.1': { slug: 'cheat-die-endings', square: true },
	'B1.2': { slug: 'faultier', square: false },
	'B2.1': { slug: 'schildkroete', square: false, credit: 'Charles J. Sharp, CC BY-SA 4.0' },
	'B2.2': { slug: 'stinktier', square: false, credit: 'birdphotos.com, CC BY 3.0' },
	'C1.1': { slug: 'wasserhahn', square: false },
	'C1.2': { slug: 'staubsauger', square: true, credit: 'Ischa1, CC BY-SA 4.0' },
	'C2.1': { slug: 'nacktschnecke', square: true, credit: 'Perennis, CC BY-SA 4.0' },
	'C2.2': { slug: 'durchfall', square: true, credit: 'Elya, CC BY-SA 3.0' }
};

export const bookInstaPost = (level: string): BookInstaPost => BOOK_INSTA[level] ?? BOOK_INSTA['A1.1'];
export const bookInstaImage = (p: BookInstaPost) => `/img/book/ig_${p.slug}_post.webp`;
