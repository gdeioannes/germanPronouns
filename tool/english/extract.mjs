// Prints a level's exercises in a compact form for proofreading: node tool/english/extract.mjs a1_2
import { pathToFileURL } from 'node:url';
const m = await import(new URL(`./${process.argv[2]}.mjs`, import.meta.url));
const all = m.quizzes ?? m.default?.quizzes ?? Object.values(m).find(Array.isArray);
for (const q of all) {
	console.log(`\n## ${q.id} ${q.title}`);
	const h = q.help;
	console.log(h.intro);
	for (const t of h.tips) console.log('-', t.title, '|', t.text, '|', t.examples.map((e) => `${e.de} (${e.en})`).join('; '), '|', t.check ? `${t.check.q} → ${t.check.options.join('/')}` : '');
	if (h.mistakes) console.log('M', h.mistakes.map((x) => `${x.wrong}→${x.right}`).join('; '));
	for (const s of q.sentences ?? []) console.log(`${s.sentence} [${s.acceptedAnswers.join(' / ')}|${s.tiles ? 'TILES ' + s.tiles.join(',') : s.options.join(',')}] ${s.english}`);
	if (q.passage && !q.inlineTemplate) console.log(q.passage);
	if (q.inlineTemplate) console.log(q.inlineTemplate.replace(/\{\{(\d+)\}\}/g, (_, n) => { const b = q.inlineBlanks[n]; return `[${b.answer}|${b.cue}|${b.options}]`; }));
	for (const x of q.questions ?? []) console.log('?', x.question, '|', x.options.map((o, i) => (i === x.correctIndex ? '*' : '') + o).join(' | '));
	for (const x of q.items ?? q.phrases ?? []) console.log(x.text, '|', x.translation);
	if (q.names) console.log(JSON.stringify(q.names));
}
