#!/usr/bin/env node
// Builds an English book from its chapter files:
//
//   node tool/english/book/assemble.mjs a1_1            writes assets/content/book2/en_cert_a1/a1_1.json
//   node tool/english/book/assemble.mjs a1_1 --check    only checks, writes nothing
//
// tool/english/book/<stem>/book.json   title, subtitle, names, cover, extras
// tool/english/book/<stem>/NN-<id>.json   one chapter each, in page order
//
// The checks are the ones that broke a German book once: a word twice in one
// chapter (the page crashes), a picture or photo that is not on disk, a quiz
// id the course does not have, a pin off the page, an exercise without answers.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const COURSE = 'en_cert_a1';
const stem = process.argv[2];
const check = process.argv.includes('--check');
if (!/^[ab][12]_[12]$/.test(stem ?? '')) throw new Error('usage: assemble.mjs a1_1 [--check]');
const dir = `${root}tool/english/book/${stem}/`;
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));

const head = read(`${dir}book.json`);
const files = readdirSync(dir).filter((f) => /^\d\d-.+\.json$/.test(f)).sort();
const chapters = files.map((f) => read(dir + f));
const quizzes = new Set(read(`${root}assets/content/courses/${COURSE}.json`).quizzes.map((q) => q.id));
const credits = read(`${root}assets/content/book2/${COURSE}/_photos.json`);
const own = /_doc$/;

const problems = [];
const bad = (c, msg) => problems.push(`${c.n} ${c.id}: ${msg}`);
const answersIn = (ex) => {
	if (!ex) return 0;
	if (ex.kind === 'match' || ex.kind === 'sort') return ex.answers?.length ?? 0;
	if (ex.kind === 'colour') return ex.sentences?.length ?? 0;
	return (ex.items ?? []).filter((i) => i.answer !== undefined || i.de !== undefined).length;
};

chapters.forEach((c, i) => {
	if (c.n !== i + 1) bad(c, `n is ${c.n}, file order says ${i + 1}`);
	for (const k of ['id', 'title', 'subtitle', 'world', 'accent', 'words', 'opener', 'reading', 'grammar', 'document', 'practise', 'more', 'canDo']) if (c[k] === undefined) bad(c, `missing ${k}`);
	if (!['terracotta', 'mustard', 'sage', 'blue'].includes(c.accent)) bad(c, `accent ${c.accent}`);
	if (c.grammar?.length !== 2) bad(c, 'needs exactly two grammar pages');
	// A word twice among the chapter's word groups crashes the page (duplicate each key).
	const seen = new Set();
	for (const w of (c.words?.groups ?? []).flatMap((g) => g.items)) {
		if (seen.has(w.de)) bad(c, `word twice: ${w.de}`);
		seen.add(w.de);
	}
	const labels = c.opener?.labels ?? [];
	if (labels.length < 6) bad(c, `only ${labels.length} pinned words (6 at least)`);
	const pins = new Set();
	for (const l of labels) {
		if (pins.has(l.de)) bad(c, `pinned twice: ${l.de}`);
		pins.add(l.de);
		if (!(l.x >= 2 && l.x <= 98 && l.y >= 4 && l.y <= 94)) bad(c, `pin off the page: ${l.de} ${l.x}/${l.y}`);
	}
	const plain = new Set();
	for (const w of (c.more?.words ?? []).flatMap((g) => g.items)) {
		if (plain.has(w.de)) bad(c, `plain word twice: ${w.de}`);
		plain.add(w.de);
	}
	// Pictures and photos on disk.
	for (const w of [...labels, ...(c.words?.groups ?? []).flatMap((g) => g.items)]) if (w.image && !existsSync(`${root}static/img/${w.image}.webp`)) bad(c, `no picture ${w.image}.webp for ${w.de}`);
	const photos = [c.opener?.photo, ...(c.reading?.photos ?? []).map((p) => p.photo), ...(c.grammar ?? []).flatMap((g) => (g.photo ? [g.photo.photo] : [])), c.document?.photo].filter(Boolean);
	for (const p of photos) {
		if (!existsSync(`${root}static/img/photo/web/${p}.jpg`)) bad(c, `no photo web/${p}.jpg`);
		if (!own.test(p) && !credits[p]) bad(c, `photo ${p} has no credit in _photos.json`);
	}
	// App links.
	for (const k of ['quiz', 'listenQuiz', 'speakQuiz']) if (c[k] && !quizzes.has(c[k])) bad(c, `${k} ${c[k]} is not in the course`);
	for (const [part, picks] of Object.entries(c.appQuizzes ?? {})) for (const p of picks) if (!quizzes.has(p.quiz)) bad(c, `appQuizzes.${part}: ${p.quiz} is not in the course`);
	// Exercises have answers (the write task of the extra spread is free).
	const exs = [...(c.reading?.tasks ?? []), ...(c.grammar ?? []).map((g) => g.check), ...(c.document?.tasks ?? []), ...(c.practise ?? []), c.more?.use, c.more?.recall];
	exs.forEach((ex, k) => {
		if (!ex) return bad(c, `exercise ${k} missing (every grammar page needs a check)`);
		if (!answersIn(ex)) bad(c, `exercise "${ex.title}" has no answers`);
	});
	if ((c.practise?.length ?? 0) < 6) bad(c, `only ${c.practise?.length} practice exercises (6 to 8)`);
	if ((c.canDo?.length ?? 0) !== 4) bad(c, 'canDo needs four lines');
});
const ids = new Set();
for (const c of chapters) {
	if (ids.has(c.id)) problems.push(`chapter id twice: ${c.id}`);
	ids.add(c.id);
}
for (const x of head.extras ?? []) if (!quizzes.has(x)) problems.push(`extras: ${x} is not in the course`);

if (problems.length) {
	console.error(problems.join('\n'));
	console.error(`\n${problems.length} problem(s) in ${chapters.length} chapter(s).`);
	process.exit(1);
}
console.log(`${stem}: ${chapters.length} chapter(s), no problems.`);
if (!check) {
	const out = `${root}assets/content/book2/${COURSE}/${stem}.json`;
	// canDo prints as plain text (and on the back cover): no *markup* in it.
	for (const c of chapters) c.canDo = c.canDo.map((l) => l.replaceAll('*', ''));
	writeFileSync(out, JSON.stringify({ ...head, chapters }, null, '\t') + '\n');
	console.log(out);
}
