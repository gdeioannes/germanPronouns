#!/usr/bin/env node
// Writes the Spanish the Portuguese English course replaces, one file per
// exercise and book chapter (resumable: prints what has no Portuguese yet):
//   tool/portuguese/es/<level>/app/<quiz id>.json      { path: Spanish }
//   tool/portuguese/es/<level>/app/_syllabus.json      the level page's card
//   tool/portuguese/es/<level>/book/<chapter id>.json
//   tool/portuguese/es/<level>/book/_front.json
//   node tool/portuguese/extract.mjs [a1_1 ...]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { COURSE, DIR, LANG, LEVELS, SOURCE, bookFrontStrings, chapterStrings, levelName, plainArgs, quizStrings, quizzesOf, readJson, words } from './lib.mjs';

const levels = plainArgs().length ? plainArgs() : LEVELS;
const total = { app: 0, book: 0 };
for (const level of levels) {
	const pending = { app: [], book: [] };
	const size = { app: 0, book: 0 };
	const save = (kind, id, strings) => {
		if (!Object.keys(strings).length) return;
		mkdirSync(`${DIR}/${SOURCE}/${level}/${kind}`, { recursive: true });
		writeFileSync(`${DIR}/${SOURCE}/${level}/${kind}/${id}.json`, JSON.stringify(strings, null, 1));
		if (!existsSync(`${DIR}/${LANG}/${level}/${kind}/${id}.json`)) {
			pending[kind].push(id);
			size[kind] += Object.values(strings).reduce((n, s) => n + words(s), 0);
		}
	};
	for (const q of quizzesOf(level)) save('app', q.id, quizStrings(q));
	const syllabus = readJson(`assets/content/syllabus/${COURSE}.json`).modules.find((m) => m.level === levelName(level));
	if (syllabus) {
		const { level: _l, complete: _c, ...rest } = syllabus;
		save('app', '_syllabus', quizStrings({ id: '_syllabus', ...rest }));
	}
	const book = readJson(`assets/content/book2/${COURSE}/${level}.json`);
	save('book', '_front', bookFrontStrings(book));
	for (const c of book.chapters) save('book', c.id, chapterStrings(c));
	total.app += size.app;
	total.book += size.book;
	console.log(`${LANG} ${level}: app ${pending.app.length} files left, ${size.app} words | book ${pending.book.length} left, ${size.book} words`);
}
console.log(`total: app ${total.app} words, book ${total.book} words`);
