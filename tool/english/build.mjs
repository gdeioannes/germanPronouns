// Builds the English course (for Spanish speakers) from tool/english/<level>.mjs:
//   assets/content/courses/en_cert_a1.json, assets/content/syllabus/en_cert_a1.json
//   and the course's card in assets/content/catalog.json.
//
//   node tool/english/build.mjs          build and check
//   node tool/english/build.mjs --check  check only, write nothing
//
// The bundle is generated: edit the level files, never the bundle.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { COURSE, words } from './lib.mjs';
import { broken } from './parts.mjs';

const root = resolve(import.meta.dirname, '../..');
const C = join(root, 'assets/content');
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const german = read(join(C, 'courses/de_cert_a1.json'));
const VERSION = '2026.12.19';

const LEVELS = ['a1_1', 'a1_2', 'a2_1', 'a2_2', 'b1_1', 'b1_2', 'b2_1', 'b2_2'];
const problems = [];
const quizzes = [];
const modules = [];

// English meaning → the picture the German course's card already has for it.
const pictureOf = new Map();
for (const q of german.quizzes) {
	if (q.type !== 'vocabulary') continue;
	for (const c of q.cards) if (c.image && c.kind === 'noun' && !pictureOf.has(c.en)) pictureOf.set(c.en, c);
}
const hasImg = (id) => existsSync(join(root, 'static/img', `${id}.webp`));
const manifest = read(join(root, 'assets/images/manifest.json'));
const promptOf = new Map(manifest.images.map((i) => [i.id, i.prompt]));
const CARD = { fillBlank: 'grammar', speakRepeat: 'repeat', dictation: 'dictation', vocabulary: 'words', reading: 'grammar', listening: 'dictation', speaking: 'repeat', writing: 'grammar' };

function deckFor(level, stem, list, deck, mod) {
	const cards = new Map();
	const add = (w, source) => {
		const key = `${w.article ?? ''} ${w.de}`.trim();
		if (cards.has(key)) return;
		const pic = w.article ? pictureOf.get(w.de) : undefined;
		cards.set(key, {
			de: w.de, en: w.en, kind: w.article ? 'noun' : 'word',
			...(w.article ? { article: w.article } : {}),
			sourceQuizId: source,
			...(pic ? { image: pic.image, ...(pic.imageHint ? { imageHint: true } : {}) } : {})
		});
	};
	for (const q of list) for (const w of q.help.vocab ?? []) add(w, q.id);
	for (const w of words(deck.extra)) add(w, list[0].id);
	const all = [...cards.values()];
	const nouns = all.filter((c) => c.kind === 'noun').length;
	return {
		id: deck.id, type: 'vocabulary', title: 'Vocabulario', storageKeyPrefix: `${deck.id}_`, level,
		cards: all, covers: [`en${stem.replace('a', '').replace('_', '')}.vocabulary`],
		help: {
			hook: 'En inglés una cosa que se puede contar lleva a o an: aprende «an apple», no solo «apple».',
			intro: `Todas las palabras de estos ejercicios en un mazo de tarjetas: ${all.length} tarjetas, ${nouns} de ellas sustantivos contables. Un sustantivo contable se aprende con a o an, así que el modo de escribir solo da por buena «an apple», nunca «apple» a secas. Empareja ocho palabras de un mismo tema con su significado (bronce), elige la palabra en inglés entre cuatro (plata) o escríbela (oro); recordar la palabra y puntuarte tú mismo es práctica sin medalla. Una palabra que fallas vuelve más tarde en la misma ronda y se queda entre tus palabras débiles hasta que la aciertas.`,
			tips: [
				{ kind: 'rule', title: 'a o an: manda el sonido', text: 'An va delante de un sonido de vocal: an apple, an egg, an hour (la h no suena). A va delante de un sonido de consonante: a book, a house, a university (suena «yu»).', examples: [{ de: 'an apple, a book', en: 'una manzana, un libro', focus: ['an', 'a'] }], check: { q: '____ umbrella (paraguas)', options: ['an', 'a', 'the'], answer: 'an', why: 'Umbrella empieza con sonido de vocal: an umbrella.' } },
				{ kind: 'mnemonic', title: 'Sin género', text: 'El inglés no tiene el ni la: the sirve para todo, y a o an no cambian con el género. Lo único que hay que oír es el primer sonido de la palabra.', examples: [{ de: 'a table, a brother, an aunt', en: 'una mesa, un hermano, una tía', focus: ['a', 'an'] }], check: { q: '____ hour (hora)', options: ['an', 'a', 'one'], answer: 'an', why: 'La h de hour no suena: empieza con vocal, an hour.' } }
			],
			remember: ['a + sonido de consonante, an + sonido de vocal.', 'Una palabra fallada vuelve en la misma ronda.']
		}
	};
}

for (const stem of LEVELS) {
	const file = join(import.meta.dirname, `${stem}.mjs`);
	if (!existsSync(file)) continue;
	const m = await import(pathToFileURL(file));
	const level = m.module.level;
	modules.push({ ...m.module, complete: true, structures: m.module.structures.map(([id, label]) => ({ id, label })) });
	const list = m.quizzes.map((q) => {
		q.level = level;
		if (q.type !== 'suchbild') return q;
		// The German room, its spots renamed in order.
		const { germanId, names, ...rest } = q;
		const g = german.quizzes.find((x) => x.id === germanId);
		const byEn = new Map(names.map((n) => [n.key, n]));
		const spots = g.spots.flatMap((s) => {
			const n = byEn.get(s.en);
			if (!n) return [];
			byEn.delete(s.en);
			const { plural: _p, ...box } = s;
			return [{ ...box, de: n.de, article: n.article, en: n.en }];
		});
		for (const en of byEn.keys()) problems.push(`${q.id}: no "${en}" in ${germanId}`);
		if (spots.length !== g.spots.length) problems.push(`${q.id}: ${g.spots.length - spots.length} spots of ${germanId} have no name: ${g.spots.filter((s) => !names.some((n) => n.key === s.en)).map((s) => s.en).join(', ')}`);
		return { ...rest, help: { ...rest.help, vocab: spots.map((s) => ({ de: s.de, article: s.article, en: s.en })) }, scene: g.scene, sceneSize: g.sceneSize, sceneAlt: g.sceneAlt, spots, image: g.scene };
	});
	if (list.length) list.push(deckFor(level, stem, list, m.deck, m.module));
	const lv = stem;
	for (const q of list) {
		if (q.image) continue;
		const own = hasImg(q.id) ? q.id : null;
		q.image = own ?? `card_${CARD[q.type]}_${lv}`;
	}
	// A speaking exercise borrows its level's first drawn reading scene.
	for (const q of list) if (q.type === 'speaking') {
		const scene = list.find((x) => x.type === 'reading' && hasImg(x.id))?.id ?? q.image;
		q.image = scene;
		q.imageDescription = promptOf.get(scene)?.replace(/^scene:\s*/, '') ?? 'a scene from the course';
	}
	quizzes.push(...list);
}

// -- checks the app's own tests do not make ---------------------------------
for (const q of quizzes) {
	for (const s of q.sentences ?? []) {
		if (s.why.length > 180) problems.push(`${q.id}: why too long: ${s.sentence}`);
		if (s.tiles) {
			// A word-order item: every answer is laid from the tiles, and at most 8 tiles.
			const bag = s.tiles.join(' ').toLowerCase().split(/\s+/).sort().join(' ');
			if (s.tiles.length < 3 || s.tiles.length > 8) problems.push(`${q.id}: ${s.tiles.length} tiles (3–8): ${s.sentence}`);
			for (const a of s.acceptedAnswers) {
				const need = a.toLowerCase().split(/\s+/);
				const have = bag.split(' ');
				for (const w of need) { const i = have.indexOf(w); if (i < 0) { problems.push(`${q.id}: "${a}" cannot be laid from the tiles: ${s.sentence}`); break; } have.splice(i, 1); }
			}
			continue;
		}
		if (s.options.length !== 3) problems.push(`${q.id}: ${s.options.length} options: ${s.sentence}`);
		if (new Set([...s.options, s.acceptedAnswers[0]]).size !== 4) problems.push(`${q.id}: repeated option: ${s.sentence}`);
		for (const o of s.options) if (s.acceptedAnswers.includes(o)) problems.push(`${q.id}: option is right: ${s.sentence}`);
	}
	for (const b of q.inlineBlanks ?? []) if (b.options.length !== 3) problems.push(`${q.id}: gap "${b.answer}" needs 3 options`);
	for (const t of q.help.tips) if (t.check && !t.check.options.includes(t.check.answer)) problems.push(`${q.id}: check`);
	for (const t of q.help.tips) for (const e of t.examples) for (const f of e.focus ?? []) if (!e.de.includes(f)) problems.push(`${q.id}: focus "${f}" not in "${e.de}"`);
	if ((q.help.intro ?? '').length < 300) problems.push(`${q.id}: intro ${q.help.intro?.length}`);
	// Size, as in the German course (its model: quest_a1_1_* in de_cert_a1.json).
	const text = q.type === 'reading' || q.type === 'listening';
	if (q.sentences && q.sentences.length < 18) problems.push(`${q.id}: ${q.sentences.length} sentences, needs 18`);
	if (q.questions && q.questions.length < 12) problems.push(`${q.id}: ${q.questions.length} questions, needs 12`);
	if (q.type === 'dictation' && q.items.length < 20) problems.push(`${q.id}: ${q.items.length} dictation lines, needs 20`);
	if (q.type === 'speakRepeat' && q.phrases.length < 12) problems.push(`${q.id}: ${q.phrases.length} phrases, needs 12`);
	if (q.type !== 'vocabulary' && q.help.tips.length < (q.type === 'fillBlank' ? 4 : 3)) problems.push(`${q.id}: ${q.help.tips.length} tips`);
	if (q.type !== 'vocabulary' && q.type !== 'suchbild' && !q.help.tips.some((t) => t.visual)) problems.push(`${q.id}: no tip has a visual`);
	if ((text || q.type === 'speaking' || q.type === 'writing') && (q.help.vocab ?? []).length < 8) problems.push(`${q.id}: ${(q.help.vocab ?? []).length} vocab words, needs 8`);
	if (text && !q.inlineTemplate) { const n = q.passage.split(/\s+/).length; const min = q.level.startsWith('B') ? 220 : 120; if (n < min) problems.push(`${q.id}: passage ${n} words, needs ${min}`); }
	for (const c of q.help.tips.map((t) => t.check).filter(Boolean)) if (c.options.length !== 3) problems.push(`${q.id}: check "${c.q}" needs 3 options`);
	if (text && !q.inlineTemplate && !q.help.exam) problems.push(`${q.id}: text without exam line`);
}
problems.push(...broken);
for (const q of quizzes) if (!/^en_[ab]\d_\d_/.test(q.id)) problems.push(`${q.id}: ids start en_<level>_`);
if (problems.length) {
	console.error(problems.join('\n'));
	process.exit(1);
}

const count = {};
for (const q of quizzes) (count[q.level] ??= {})[q.type] = (count[q.level][q.type] ?? 0) + 1;
console.log(quizzes.length, 'exercises', JSON.stringify(count));
if (process.argv.includes('--check')) process.exit(0);

const groups = modules.map((m) => ({ id: `en_${m.level.toLowerCase().replace('.', '_')}`, title: `${m.level} · ${(m.subtitle ?? m.title).toUpperCase()}`, type: 'questChain', level: m.level }));
const card = {
	id: COURSE,
	name: 'Curso de inglés A1–B2',
	tagline: 'Aprende inglés paso a paso, desde tu primer Hello hasta dar y defender tu opinión',
	speakFlag: '🇪🇸', learnFlag: '🇺🇸', uiLang: 'es', learnLocale: 'en-US', goal: 'certification', level: 'A1–B2', version: VERSION
};
const write = (p, o) => writeFileSync(p, JSON.stringify(o, null, 2) + '\n');
write(join(C, `courses/${COURSE}.json`), { ...card, gating: { progressionUnlockLaps: 2, questUnlockLaps: 2 }, nav: { groups }, quizzes });
write(join(C, `syllabus/${COURSE}.json`), { courseId: COURSE, modules });
const catalogPath = join(C, 'catalog.json');
const catalog = read(catalogPath);
catalog.courses = [...catalog.courses.filter((c) => c.id !== COURSE), { ...card, levels: groups.map(({ level, title }) => ({ level, title })) }];
write(catalogPath, catalog);
