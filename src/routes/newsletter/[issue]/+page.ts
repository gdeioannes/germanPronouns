import { error } from '@sveltejs/kit';
import { ISSUES, issueBySlug } from '$lib/content/newsletter';
import type { EntryGenerator, PageLoad } from './$types';

// One page per newsletter issue, prerendered: the email's stories with their
// longer texts. The email's "read more" links land on a story's anchor here.
export const entries: EntryGenerator = () => ISSUES.map((i) => ({ issue: i.slug }));

export const load: PageLoad = ({ params }) => {
	const issue = issueBySlug(params.issue);
	if (!issue) error(404, 'No such issue');
	return { issue };
};
