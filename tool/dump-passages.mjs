#!/usr/bin/env node
// Prints the reading and listening texts of one level with their questions,
// for writing extra questions (docs/question_pool_brief.md).
//   node tool/dump-passages.mjs de_cert_a1 A1.1
import { readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
const [courseId, level] = process.argv.slice(2);
const bundle = JSON.parse(readFileSync(join(resolve(import.meta.dirname, '..'), 'assets/content/courses', `${courseId}.json`), 'utf8'));
const out = [];
(function walk(o) {
	if (Array.isArray(o)) return o.forEach(walk);
	if (!o || typeof o !== 'object') return;
	if ((o.type === 'reading' || o.type === 'listening') && o.storageKeyPrefix) { if (o.level === level && o.questions?.length) out.push(o); return; }
	Object.values(o).forEach(walk);
})(bundle);
for (const q of out) {
	console.log(`\n=== ${q.id} (${q.type}, ${q.questions.length} questions) — ${q.passageTitle ?? q.title}\n`);
	console.log(q.passage);
	console.log('\nExisting questions:');
	q.questions.forEach((x, i) => console.log(`${i + 1}. ${x.question} → ${x.options[x.correctIndex]}`));
}
