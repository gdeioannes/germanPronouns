import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { ENGLISH_COURSE, englishPages, languagePages, localPages, PREFIX_LANGS, withLang, type EnglishBook } from './src/lib/i18n/paths';

// The content bundles: typed JSON, one per course, plus the shared noun and
// verb collections. Aliased rather than imported by relative path so a route
// five folders deep still says `$content/...`.
const content = fileURLToPath(new URL('./assets/content', import.meta.url));
// The Instagram queue: the site shows today's post (src/lib/domain/instagram.ts).
const instaQueue = fileURLToPath(new URL('./social/queue.json', import.meta.url));

// The Turkish and Arabic pages (/tr/…, /ar/…): the same routes, prerendered
// once more in each language. Listed here because nothing in the English
// site links to them by a path the prerender crawler follows.
const catalog = JSON.parse(readFileSync(`${content}/catalog.json`, 'utf8')) as { defaultCourseId: string };
const bundle = JSON.parse(readFileSync(`${content}/courses/${catalog.defaultCourseId}.json`, 'utf8')) as {
	quizzes: { id: string; level?: string | null }[];
};
// The English course is published in each of its languages (Spanish, Portuguese);
// a language that explains only English (Portuguese) has no German pages.
const english = JSON.parse(readFileSync(`${content}/courses/${ENGLISH_COURSE}.json`, 'utf8')) as typeof bundle;
const germanPages = localPages(catalog.defaultCourseId, bundle.quizzes);
// Its books, for the App side of each printed page (book2/<course>/a1_1.json for A1.1).
const englishBooks = [...new Set(english.quizzes.map((q) => q.level).filter((l): l is string => !!l))].flatMap((level) => {
	const file = `${content}/book2/${ENGLISH_COURSE}/${level.toLowerCase().replace('.', '_')}.json`;
	return existsSync(file) ? [{ level, ...(JSON.parse(readFileSync(file, 'utf8')) as { chapters: EnglishBook['chapters'] }) }] : [];
});
const englishPaths = englishPages(english.quizzes, englishBooks);
const localEntries = PREFIX_LANGS.flatMap((l): `/${string}`[] =>
	languagePages(l, germanPages, englishPaths).map((path) => withLang(l, path) as `/${string}`)
);

export default defineConfig({
	resolve: { alias: { $content: content } },
	// Transforming the content bundles took ~90 s of every test run; the
	// on-disk module cache keeps them between runs.
	test: { fsModuleCache: true },
	// `PUBLIC_` joins Vite's default `VITE_`, so the Firebase web config reaches
	// the client as `import.meta.env.PUBLIC_FIREBASE_*`. Read through
	// `import.meta.env` rather than `$env/static/public` on purpose: a missing
	// var is then simply `undefined`, and a build with no Firebase project
	// configured still succeeds with the optional login switched off.
	envPrefix: ['VITE_', 'PUBLIC_'],
	// `assets/` sits outside the folders SvelteKit's dev server serves from
	// (src, static, node_modules), so dev 404s the course bundles without this.
	// The production build doesn't care: bundles are imported at prerender time.
	server: {
		fs: { allow: [content, instaQueue] },
		// The audio and image generators write thousands of files into static/
		// while they run; without this, every new file invalidates the dev
		// server's module graph and the site becomes unusably slow mid-generation.
		watch: { ignored: ['**/static/audio/**', '**/static/img/**', '**/assets/images/raw/**'] }
	},
	plugins: [
		sveltekit({
			// Declared here (not as a hand-written tsconfig `paths` entry) so
			// SvelteKit generates the TypeScript mapping alongside $lib.
			alias: { $content: content },
			compilerOptions: {
				// Force runes mode for the project, except for libraries.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Fully static output: every route is prerendered to real HTML at build
			// time and served from GitHub Pages, so crawlers see the content itself.
			adapter: adapter({ fallback: '404.html' }),
			prerender: { entries: ['*', ...localEntries] }
		})
	]
});
