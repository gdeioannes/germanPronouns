// The newsletter's issues. One JSON file per issue in content/newsletter/,
// read twice: tool/newsletter.mjs builds the email from it, and the site shows
// the same issue at /newsletter/<slug> with each story's longer text (`long`),
// so the two cannot drift apart. The newsletter is always in English.

export type IssueLink = { label: string; href: string };

export type IssueStory = {
	/** The story's anchor on the issue's page: /newsletter/<slug>#<id>. */
	id: string;
	kicker?: string;
	/** A loud label in place of the kicker ("Exclusive · only for subscribers"). */
	badge?: string;
	title: string;
	img?: string;
	alt?: string;
	summary: string;
	text: string;
	/** The longer version, shown on the site only: one string per paragraph. */
	long?: string[];
	link: IssueLink;
	/** The link is for subscribers: the email carries it, the site does not. */
	exclusive?: boolean;
	/** What the site says in place of an exclusive link. */
	siteNote?: string;
	/** Where the site sends the reader instead. */
	siteLink?: IssueLink;
};

export type Issue = {
	slug: string;
	name: string;
	subject: string;
	preview: string;
	description: string;
	number: string;
	month: string;
	hero: { img: string; alt: string };
	kicker?: string;
	headline: string;
	headlineEn: string;
	/** The opening story: its anchor, its plain title, its texts. */
	id: string;
	title: string;
	summary: string;
	lead: string;
	long?: string[];
	cta: IssueLink;
	items: IssueStory[];
	more?: { kicker?: string; title: string; items: IssueLink[] };
	outro: { de: string; en: string; link?: IssueLink };
	credits: string[];
};

const files = import.meta.glob<{ default: Issue }>('./newsletter/*.json', { eager: true });

/** Every issue, newest first (the slug is its year and month). */
export const ISSUES: Issue[] = Object.values(files)
	.map((m) => m.default)
	.sort((a, b) => b.slug.localeCompare(a.slug));

export const issueBySlug = (slug: string): Issue | undefined => ISSUES.find((i) => i.slug === slug);
