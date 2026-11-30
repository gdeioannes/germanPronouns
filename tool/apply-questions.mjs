#!/usr/bin/env node
// Adds extra questions to reading and listening texts in a course bundle.
//
// A text asks PASSAGE_ASK (8) questions per attempt (src/lib/domain/passagePick.ts);
// with more in its pool, trying again asks new ones. The extra questions are
// authored per sub-level in assets/content/questions/<course>/<module>.json
// and appended here, after the authored ones (whose positions the
// translation overlays key on, so they never move):
//
//   node tool/apply-questions.mjs de_cert_a1 --check a1_1   # validate only
//   node tool/apply-questions.mjs de_cert_a1 a1_1 a1_2      # validate, then merge
//   node tool/apply-questions.mjs de_cert_a1                # every module
//
// A module file is an array of entries:
//
//   { "id": "quest_a1_1_lesen_fischmarkt",
//     "questions": [ { "question": "…", "options": ["…", "…", "…", "…"],
//                      "correctIndex": 2, "explanation": "…",
//                      "questionTranslation": "…", "optionsTranslation": ["…", …] } ] }
//
// The check: the quiz exists and is reading or listening; every question has
// four distinct options, a valid correctIndex, an explanation, translations
// of the same length; no question repeats an existing one (by its text).
//
// Idempotent: a question already in the quiz (same text) is not added again.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const args = process.argv.slice(2);
const courseId = args.shift();
const checkOnly = args.includes('--check');
const modules = args.filter((a) => !a.startsWith('--'));
if (!courseId) {
	console.error('usage: node tool/apply-questions.mjs <courseId> [--check] [module ...]');
	process.exit(1);
}

const root = resolve(import.meta.dirname, '..');
const bundlePath = join(root, 'assets/content/courses', `${courseId}.json`);
const dir = join(root, 'assets/content/questions', courseId);
if (!existsSync(dir)) {
	console.error(`no questions directory: ${dir}`);
	process.exit(1);
}
const bundle = JSON.parse(readFileSync(bundlePath, 'utf8'));

// Every quiz in the bundle by id, wherever it sits.
const quizzes = new Map();
(function walk(o) {
	if (Array.isArray(o)) return o.forEach(walk);
	if (!o || typeof o !== 'object') return;
	if (typeof o.id === 'string' && typeof o.type === 'string' && o.storageKeyPrefix) quizzes.set(o.id, o);
	else Object.values(o).forEach(walk);
})(bundle);

const files = (modules.length ? modules.map((m) => `${m}.json`) : readdirSync(dir)).filter((f) => f.endsWith('.json'));
const errors = [];
let added = 0;
const norm = (s) => String(s ?? '').trim().toLowerCase();

for (const file of files) {
	const entries = JSON.parse(readFileSync(join(dir, file), 'utf8'));
	for (const entry of entries) {
		const where = `${file} ${entry.id}`;
		const quiz = quizzes.get(entry.id);
		if (!quiz) { errors.push(`${where}: no such quiz`); continue; }
		if (quiz.type !== 'reading' && quiz.type !== 'listening') { errors.push(`${where}: is ${quiz.type}, not reading/listening`); continue; }
		if (!Array.isArray(quiz.questions) || !quiz.questions.length) { errors.push(`${where}: has no questions (a big-text cloze?)`); continue; }
		const seen = new Set(quiz.questions.map((q) => norm(q.question)));
		entry.questions.forEach((q, i) => {
			const at = `${where} #${i + 1}`;
			if (!q.question?.trim()) errors.push(`${at}: no question`);
			const n = Array.isArray(q.options) ? q.options.length : 0;
			if (n < 3 || n > 4) errors.push(`${at}: needs 3 or 4 options`);
			else if (new Set(q.options.map(norm)).size !== n) errors.push(`${at}: options repeat`);
			if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= n) errors.push(`${at}: bad correctIndex`);
			if (!q.explanation?.trim()) errors.push(`${at}: no explanation`);
			if (!q.questionTranslation?.trim()) errors.push(`${at}: no questionTranslation`);
			if (!Array.isArray(q.optionsTranslation) || q.optionsTranslation.length !== n) errors.push(`${at}: optionsTranslation must match the options`);
		});
		const fresh = entry.questions.filter((q) => !seen.has(norm(q.question)));
		const dupes = new Set();
		for (const q of fresh) { if (dupes.has(norm(q.question))) errors.push(`${where}: "${q.question}" listed twice`); dupes.add(norm(q.question)); }
		if (!checkOnly) {
			for (const q of fresh) {
				quiz.questions.push({
					question: q.question,
					options: q.options,
					correctIndex: q.correctIndex,
					explanation: q.explanation,
					questionTranslation: q.questionTranslation,
					optionsTranslation: q.optionsTranslation
				});
				added++;
			}
		}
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
	console.log(`added ${added} question(s)`);
}
