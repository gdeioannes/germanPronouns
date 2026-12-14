// A B1+ level is written in two part files (two writers at once): <level>.p1.mjs
// and <level>.p2.mjs, each exporting `quizzes` and `scenes`; p2 also `deck`.
// A part that does not load yet (being written) is reported and left out, so
// the other part can still be checked; the build refuses to write a bundle then.
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const broken = [];

export async function part(dir, name) {
	const file = `${dir}/${name}`;
	if (!existsSync(file)) {
		broken.push(`${name}: not written yet`);
		return { quizzes: [], scenes: {} };
	}
	try {
		return await import(pathToFileURL(file));
	} catch (e) {
		broken.push(`${name}: does not load (${String(e.message).split('\n')[0].slice(0, 160)})`);
		return { quizzes: [], scenes: {} };
	}
}
