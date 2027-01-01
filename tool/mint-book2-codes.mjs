// Mints the page codes of the Book v2 chapters into assets/content/booklinks.json.
//
// Every chapter page with something to do in the app gets one permanent code
// (kind 'chapter', target "<level>/<chapter>/<part>"): the words page, the
// reading, both grammar pages, the real-world reading and both practice pages.
// The code opens that part of the chapter's page in the app (src/lib/domain/
// bookStudy.ts). Codes are "<level stem>-<n>", e.g. a11-07, and like every
// printed code they are never deleted or reused: re-running this tool only
// adds the codes that are missing.
//
// A second course's codes carry `"course": "<id>"` in the registry (absent = the
// German course, whose codes were minted before there was another, and are never
// renumbered) and a prefix of their own: "e11-03" for en_cert_a1's A1.1. For such
// a course the chapters' own codes are minted too: its Listen / Speak / App codes
// (kind 'audio' / 'quiz', the chapter's listenQuiz, speakQuiz and quiz), which for
// the German books come from tool/companion/mint-codes.mjs. In both courses a chapter whose
// speaking exercise runs a conversation of its own (speak.focus) gets a code of kind 'speak',
// target "<level>/<chapter>".
//
//   node tool/mint-book2-codes.mjs                         mint for every German book
//   node tool/mint-book2-codes.mjs A1.1                    one book
//   node tool/mint-book2-codes.mjs --check                 exit 1 if a code is missing
//   node tool/mint-book2-codes.mjs --course en_cert_a1     every English book
//   node tool/mint-book2-codes.mjs --course en_cert_a1 A1.1 --check

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const REGISTRY = 'assets/content/booklinks.json';
const PARTS = ['woerter', 'lesen', 'grammatik-1', 'grammatik-2', 'alltag', 'uebungen-1', 'uebungen-2', 'mehr'];

const args = process.argv.slice(2);
const check = args.includes('--check');
const course = args.includes('--course') ? args[args.indexOf('--course') + 1] : 'de_cert_a1';
const only = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--course');
const BOOKS = `assets/content/book2/${course}/`;
const german = course === 'de_cert_a1';
/** Another course's codes: "e11" for A1.1 of en_cert_a1 (e + the level's digits); the German ones are "a11". */
const COURSE_PREFIX = { en_cert_a1: 'e' };
if (!german && !COURSE_PREFIX[course]) throw new Error(`No code prefix for course ${course}: add one to COURSE_PREFIX.`);

const registry = JSON.parse(readFileSync(REGISTRY, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
let added = 0;
const missing = [];

for (const file of readdirSync(BOOKS).filter((f) => /^[abc]\d_\d\.json$/.test(f)).sort()) {
	const stem = file.replace('.json', '');
	const level = stem.toUpperCase().replace('_', '.');
	if (only && only !== level) continue;
	const book = JSON.parse(readFileSync(BOOKS + file, 'utf8'));
	// Another course numbers its bands A1 → 1, A2 → 2, B1 → 3, … so its codes never collide: e11 (A1.1), e31 (B1.1).
	const band = (stem.charCodeAt(0) - 97) * 2 + Number(stem[1]);
	const prefix = german ? stem.replace('_', '') : `${COURSE_PREFIX[course]}${band}${stem[3]}`;
	/** This course's link for a kind and target (a target such as "A1.1/markt/woerter" repeats across courses). */
	const has = (kind, target) => registry.links.some((l) => l.kind === kind && l.target === target && (l.course ?? 'de_cert_a1') === course);
	const mint = (kind, target, note) => {
		if (has(kind, target)) return;
		if (check) {
			missing.push(target);
			return;
		}
		const used = registry.links.filter((l) => l.code.startsWith(prefix + '-')).length;
		const code = `${prefix}-${String(used + 1).padStart(2, '0')}`;
		registry.links.push({ code, kind, target, note, since: today, ...(german ? {} : { course }) });
		added++;
	};
	for (const c of book.chapters) {
		// The chapter's own codes (Listen, Speak, App) of a course whose books no other tool mints for.
		if (!german) {
			if (c.listenQuiz) mint('audio', c.listenQuiz, `${level} ${c.title} · Listen`);
			if (c.speakQuiz) mint('quiz', c.speakQuiz, `${level} ${c.title} · Speak`);
			if (c.quiz) mint('quiz', c.quiz, `${level} ${c.title} · App`);
		}
		// A chapter that gives its speaking exercise a conversation of its own (speak.focus) gets a
		// speaking code of its own: chapters share exercises, and the exercise's code cannot say which
		// chapter the reader is on.
		if (c.speakQuiz && c.speak?.focus) mint('speak', `${level}/${c.id}`, `${level} ${c.title} · Speak (chapter)`);
		for (const part of PARTS) {
			if (part.startsWith('grammatik') && !c.grammar[Number(part.slice(-1)) - 1]) continue;
			// The extra spread (second edition): only chapters that have one.
			if (part === 'mehr' && !c.more) continue;
			mint('chapter', `${level}/${c.id}/${part}`, `${level} ${c.title} · ${part}`);
		}
	}
}

if (check) {
	if (missing.length) {
		console.error(`${missing.length} page codes not minted, e.g. ${missing.slice(0, 3).join(', ')}. Run node tool/mint-book2-codes.mjs`);
		process.exit(1);
	}
	console.log('Every page code is minted.');
} else {
	writeFileSync(REGISTRY, JSON.stringify(registry, null, '\t') + '\n');
	console.log(`Minted ${added} page codes.`);
}
