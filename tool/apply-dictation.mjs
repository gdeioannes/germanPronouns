#!/usr/bin/env node
// Adds lines to the dictations in a course bundle.
//
// A dictation run is 10 lines drawn from the quiz's pool; with only 12–15
// lines a run repeated nearly all of them every time. Extra lines are authored
// in assets/content/dictation/<course>.json and appended here, with ids that
// continue the quiz's own (s14, s15, …), so existing lines, their audio and
// their translations never move:
//
//   node tool/apply-dictation.mjs de_cert_a1 --check   # validate only
//   node tool/apply-dictation.mjs de_cert_a1           # validate, then merge
//
// The file: { "<quiz id>": [ { "text": "…", "translation": "…" }, … ], … }
// The check: the quiz exists and is a dictation; every line has text (one
// sentence, 3–22 words, ending in . ! or ?) and an English translation; no
// line repeats one the quiz has. Idempotent: a line already there (same
// text) is not added again.

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

const [courseId, ...rest] = process.argv.slice(2);
const checkOnly = rest.includes('--check');
if (!courseId) {
	console.error('usage: node tool/apply-dictation.mjs <courseId> [--check]');
	process.exit(1);
}
const root = resolve(import.meta.dirname, '..');
const bundlePath = join(root, 'assets/content/courses', `${courseId}.json`);
const bundle = JSON.parse(readFileSync(bundlePath, 'utf8'));
const extra = JSON.parse(readFileSync(join(root, 'assets/content/dictation', `${courseId}.json`), 'utf8'));

const norm = (s) => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
const errors = [];
let added = 0;
for (const [id, lines] of Object.entries(extra)) {
	const quiz = bundle.quizzes.find((q) => q.id === id);
	if (!quiz) { errors.push(`${id}: no such quiz`); continue; }
	if (quiz.type !== 'dictation') { errors.push(`${id}: is ${quiz.type}, not dictation`); continue; }
	const seen = new Set(quiz.items.map((x) => norm(x.text)));
	const fresh = [];
	lines.forEach((line, i) => {
		const at = `${id} #${i + 1}`;
		const words = String(line.text ?? '').trim().split(/\s+/).filter(Boolean).length;
		if (words < 3 || words > 22) errors.push(`${at}: ${words} words (3–22)`);
		if (!/[.!?]$/.test(String(line.text ?? '').trim())) errors.push(`${at}: must end in . ! or ?`);
		if (!line.translation?.trim()) errors.push(`${at}: no translation`);
		if (seen.has(norm(line.text))) return;
		if (fresh.some((f) => norm(f.text) === norm(line.text))) errors.push(`${at}: listed twice`);
		fresh.push(line);
	});
	if (checkOnly) continue;
	let n = Math.max(-1, ...quiz.items.map((x) => Number(String(x.id).replace(/^s/, '')) || 0)) + 1;
	for (const line of fresh) {
		quiz.items.push({ id: `s${n++}`, text: line.text.trim(), translation: line.translation.trim() });
		added++;
	}
}
if (errors.length) {
	console.error(errors.join('\n'));
	console.error(`${errors.length} problem(s); nothing written.`);
	process.exit(1);
}
if (checkOnly) console.log('ok');
else {
	writeFileSync(bundlePath, JSON.stringify(bundle, null, 2) + '\n');
	console.log(`added ${added} line(s)`);
}
