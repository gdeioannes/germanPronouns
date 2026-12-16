import { error, json } from '@sveltejs/kit';
import { learnerFiles } from '$lib/server/learnerRoute';
import type { EntryGenerator, RequestHandler } from './$types';

// The data behind the returning learner's board: see server/learnerRoute.
export const prerender = true;

export const entries: EntryGenerator = async () => [...(await learnerFiles()).keys()].map((file) => ({ file }));

export const GET: RequestHandler = async ({ params }) => {
	const make = (await learnerFiles()).get(params.file);
	if (!make) error(404, 'No such file');
	return json(await make());
};
