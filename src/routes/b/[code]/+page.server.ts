import registry from '$content/booklinks.json';
import { coursePath, findLink, fromBookHref, linkCourse, resolveLink, speakHref, type BookLinkRegistry } from '$lib/domain/booklinks';
import { loadBook2 } from '$lib/domain/book2';
import { appListHref } from '$lib/state/bookOpen';
import { redirect } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';

// One prerendered page per printed code, so the static site answers every QR
// in every book ever printed. A code is never removed from the registry.
const links = registry as unknown as BookLinkRegistry;

export const entries: EntryGenerator = () => links.links.map((l) => ({ code: l.code }));

export const load: PageServerLoad = ({ params }) => {
	const link = findLink(links, params.code);
	if (!link) return { code: params.code, target: null, app: null, german: false };
	// A page redirect, not a server one: the site is static, so the HTML itself
	// sends the reader on. The page also shows the link, for a slow phone.
	// External links (kind 'url') go out untagged: their sites are not ours.
	if (link.kind === 'url') redirect(302, resolveLink(link));
	// Tagged, so the visit counts as "from the book" in the usage statistics.
	let target = fromBookHref(resolveLink(link), params.code);
	// A chapter's speaking box: the exercise the chapter names today, opened for that chapter.
	if (link.kind === 'speak') {
		const [level, chapter] = link.target.split('/');
		const quiz = loadBook2(linkCourse(link), level)?.chapters.find((x) => x.id === chapter)?.speakQuiz;
		if (quiz) target = fromBookHref(speakHref(link, quiz), params.code);
	}
	// A book page whose chapter lists app quizzes for it: the code offers Book
	// or App (state/bookOpen), and remembers the answer.
	let app: string | null = null;
	let german = false;
	if (link.kind === 'chapter') {
		const [level, chapter, part] = link.target.split('/');
		const course = linkCourse(link);
		const c = loadBook2(course, level)?.chapters.find((x) => x.id === chapter);
		// The app list sits under the course's own path (/es/course/en_cert_a1/… for a course read in one language).
		if (part && c?.appQuizzes?.[part]?.length) app = fromBookHref(coursePath(course) + appListHref(course, level, chapter, part).replace(`/course/${course}`, ''), params.code);
		german = !!c?.german;
	}
	return { code: params.code, target, kind: link.kind, app, german };
};
