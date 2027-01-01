#!/usr/bin/env node
// What a writer of new exercises needs to read for one chapter: the chapter as the book teaches it,
// the words of the chapters before it, and the pictures a crossword may use.
//   node tool/book3/extract.mjs --level A1.2 --out <dir>      → <dir>/<chapter id>.md, one per chapter
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../..', import.meta.url)).replace(/\\/g, '/');
const args = process.argv.slice(2); const flag = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const LEVEL = flag('--level', 'A1.1'); const out = flag('--out', `${root}tool/book3/out/extract/${LEVEL}`);
mkdirSync(out, { recursive: true });
const book = JSON.parse(readFileSync(`${root}assets/content/book2/de_cert_a1/${LEVEL.toLowerCase().replace('.', '_')}.json`, 'utf8'));
const J = (o) => JSON.stringify(o);
const words = (c) => [...c.opener.labels, ...c.words.groups.flatMap((g) => g.items)];
const exLine = (e, i) => `[${i}] (${e.kind}) "${e.title}" — ${e.instruction}\n    ${J(e.items ?? e.words ?? e.left ?? e.sentences ?? '').slice(0, 700)}${e.right ? `\n    right: ${J(e.right)}` : ''}`;
const blocks = (bs, d = 0) => bs.map((b) => (b.kind === 'columns' ? blocks(b.blocks, d) : `${'  '.repeat(d)}- ${b.kind}${b.title ? ` "${b.title}"` : ''}${b.note ? ` (${b.note})` : ''}: ${J({ ...b, kind: undefined, title: undefined, note: undefined }).slice(0, 900)}`)).join('\n');
book.chapters.forEach((c, n) => {
	const pictured = words(c).filter((w) => w.image && existsSync(`${root}static/img/${w.image}.webp`));
	const earlier = book.chapters.slice(0, n).map((p) => `Kapitel ${p.n} "${p.title}": ${[...words(p).map((w) => w.de), ...(p.words.verbs ?? []).map((v) => v.de), ...p.more.words.flatMap((g) => g.items.map((w) => w.de))].join(' · ')}`).join('\n');
	const md = `# ${LEVEL} · Kapitel ${c.n} · ${c.title} (id: ${c.id})
${c.subtitle} · ${c.world}
German-first book (instructions in German): ${c.german ? 'YES' : 'no (instructions in English)'}

## After this chapter the learner can
${c.canDo.map((x) => `- ${x}`).join('\n')}

## Words with a picture (image id in brackets: the only words a picture crossword may use)
${pictured.map((w) => `${w.de}${w.pl && w.pl !== '–' ? `, ${w.pl}` : ''} = ${w.en} [${w.image}]`).join('\n')}

## Words without a picture
${words(c).filter((w) => !pictured.includes(w)).map((w) => `${w.de}${w.pl && w.pl !== '–' ? `, ${w.pl}` : ''} = ${w.en}`).join('\n')}

## Sentences to take away
${(c.words.verbs ?? []).map((v) => `${v.de} = ${v.en}`).join('\n')}

## More words (each with its example sentence)
${c.more.words.map((g) => `${g.title}\n${g.items.map((w) => `  ${w.de} = ${w.en}${w.eg ? ` — ${w.eg}` : ''}`).join('\n')}`).join('\n')}

## The photo of the chapter
${c.opener.caption} — ${c.opener.labels.length} words are pinned on it: ${c.opener.labels.map((l) => l.de).join(', ')}

## The story: "${c.reading.title}"
${c.reading.intro}
${c.reading.lines.map((l) => `${l.who ?? '–'}: ${l.de}`).join('\n')}
Story tasks already in the book:
${c.reading.tasks.map(exLine).join('\n')}

## Rule 1: ${c.grammar[0].heading} — ${c.grammar[0].subheading}
${blocks(c.grammar[0].blocks)}
Mini-Check 1: ${c.grammar[0].check ? J(c.grammar[0].check.items).slice(0, 600) : '–'}

## Rule 2: ${c.grammar[1]?.heading ?? '–'} — ${c.grammar[1]?.subheading ?? ''}
${c.grammar[1] ? blocks(c.grammar[1].blocks) : ''}
Mini-Check 2: ${c.grammar[1]?.check ? J(c.grammar[1].check.items).slice(0, 600) : '–'}

## The real-life document
${c.document.caption}
${c.document.intro}
${c.document.transcript ? `What it says: ${c.document.transcript}` : ''}
Document tasks already in the book:
${c.document.tasks.map(exLine).join('\n')}

## The practice exercises already in the book (their index numbers are used in "place")
${c.practise.map(exLine).join('\n')}

## End of the chapter, already in the book
Use the words: ${exLine(c.more.use, 0)}
Look back (recall of earlier chapters): ${exLine(c.more.recall, 0)}
Writing: "${c.more.write.title}" — ${c.more.write.intro}
  Model (${c.more.write.model.by}): ${c.more.write.model.de}
  Task: ${exLine(c.more.write.task, 0)}
Listening: ${c.listen?.intro ?? '–'}
Speaking: ${c.speak?.intro ?? '–'}

## Words of the earlier chapters of this book (all known; everything from lower levels is known too)
${earlier || '(this is the first chapter)'}
`;
	writeFileSync(`${out}/${c.id}.md`, md);
});
console.log(`${LEVEL}: ${book.chapters.length} chapters → ${out}`);
console.log(book.chapters.map((c) => c.id).join(' '));
