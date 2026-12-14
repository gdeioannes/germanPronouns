// The English course's authoring helpers (English for Spanish speakers). Each
// level is written in a compact form in tool/english/<level>.mjs; these
// functions expand it into the same quiz JSON the German course uses
// (src/lib/content/types.ts).
//
// Note on field names: the app's content type calls the learned language's
// text `de` and the learner's language `en` everywhere. In this course `de`
// holds the ENGLISH and `en` holds the SPANISH.
//
// Compact forms:
//   sentence   "I ____ Ana. | am | is, are, be | Yo soy Ana. | por qué (en español)"
//              answers split on " / "; three wrong options split on ", "
//   word order "She asked me ____. | where I lived | - | Me preguntó dónde vivía. | por qué | tiles: where, I, lived, did, live"
//              the gap is built by tapping tiles into order; a tile no answer uses is a distractor
//   tip        rule('Título', 'texto', [['English','español','focus,focus'], …],
//                   ['pregunta ____', 'right', 'wrong / wrong', 'por qué'], { trap, visual })
//   word       "a house = casa", "an apple = manzana" (a countable noun with a / an),
//              "water = agua", "to be = ser, estar" (anything else)
//   question   "Question in English? | *right | wrong | wrong || por qué || la pregunta en español"
//              (the * marks the right one, in any place)

export const COURSE = 'en_cert_a1';
export const PERSONS = ['I', 'you', 'he / she / it', 'we', 'you (pl.)', 'they'];

const split = (s, sep) => s.split(sep).map((x) => x.trim());

/** "a house = casa" → a help-vocab entry. */
export function word(line) {
	const [english, es] = split(line, ' = ');
	if (!es) throw new Error(`word without a meaning: "${line}"`);
	const m = /^(a|an) (.+)$/.exec(english);
	return m ? { de: m[2], article: m[1], en: es } : { de: english, en: es };
}
export const words = (text) => text.trim().split('\n').map((l) => l.trim()).filter(Boolean).map(word);

export function rule(title, text, examples, check, extra = {}) {
	const { kind = 'rule', trap, visual } = extra;
	const tip = {
		kind,
		title,
		text,
		examples: examples.map(([de, en, focus]) => ({ de, en, ...(focus ? { focus: split(focus, ',') } : {}) }))
	};
	if (trap) tip.trap = trap;
	if (visual) tip.visual = visual;
	if (check) {
		const [q, answer, wrong, why] = check;
		tip.check = { q, options: [answer, ...split(wrong, ' / ')], answer, why };
	}
	return tip;
}

/** A conjugation diagram: people({ 'to be': 'am are is are are are' }, hotRows); a two-word form joins with _ (do_not). */
export function people(cols, hot) {
	return {
		kind: 'people',
		persons: PERSONS,
		columns: Object.entries(cols).map(([label, forms]) => ({ label, forms: forms.split(' ').map((f) => f.replace(/_/g, ' ')) })),
		...(hot ? { hot } : {})
	};
}
export const pairs = (left, right, rows, caption) => ({
	kind: 'pairs', left, right, rows: rows.map(([a, b, note]) => ({ a, b, ...(note ? { note } : {}) })), ...(caption ? { caption } : {})
});

function help(h) {
	const out = { hook: h.hook, intro: h.intro, tips: h.tips, remember: h.remember };
	if (h.vocab) out.vocab = typeof h.vocab === 'string' ? words(h.vocab) : h.vocab;
	if (h.table) out.table = { ...(h.table.caption ? { caption: h.table.caption } : {}), columns: h.table.columns, rows: h.table.rows.map((cells) => ({ cells })) };
	if (h.context) out.context = { de: h.context[0], en: h.context[1] };
	if (h.mistakes) out.mistakes = h.mistakes.map(([wrong, right, why]) => ({ wrong, right, why }));
	if (h.exam) out.exam = h.exam;
	if (h.recall) out.recall = { known: h.recall[0], today: h.recall[1] };
	return out;
}

const base = (type, id, title, h, labels = ['Frase', 'Frases', 'Inglés']) => ({
	type, id, title,
	storageKeyPrefix: `${id}_`,
	promptLabel: labels[0], subjectsLabel: labels[1], subjectColumnLabel: labels[2],
	help: help(h),
	covers: h.covers
});

/** A grammar drill. `h.s` holds the sentences, optionally grouped { label: text }. */
export function fill(id, title, h) {
	const groups = typeof h.s === 'string' ? { [h.label ?? title]: h.s } : h.s;
	const sentences = [];
	for (const [label, text] of Object.entries(groups)) {
		for (const line of text.trim().split('\n').map((l) => l.trim()).filter(Boolean)) {
			const [sentence, ans, wrong, english, why, tiles] = split(line, '|');
			if (!why) throw new Error(`${id}: incomplete line "${line}"`);
			// A word-order item: "… | why | tiles: where, I, lived, did" and "-" for the wrong options.
			if (tiles) {
				if (!tiles.startsWith('tiles:')) throw new Error(`${id}: sixth field must be "tiles: a, b, c" in "${line}"`);
				sentences.push({
					subjectKey: '', categoryLabel: label, sentence,
					acceptedAnswers: split(ans, ' / '), english,
					tiles: split(tiles.slice(6), ','), hard: true, why
				});
				continue;
			}
			sentences.push({
				subjectKey: '', categoryLabel: label, sentence,
				acceptedAnswers: split(ans, ' / '), english,
				options: split(wrong, ','), hard: true, why
			});
		}
	}
	const q = { ...base('fillBlank', id, title, h), subjects: [], categories: [], sentences };
	if (h.strict) q.strictDiacritics = true;
	if (h.match) {
		// The matching game, the drill's bronze step (src/lib/domain/pairWarmup).
		q.opensOn = 'practise';
		q.warmup = { pairs: matchPairs(id, h.match, q.help.vocab ?? []) };
	}
	return q;
}

/**
 * `match`: one line a pair, "English = español", or just a word of the
 * drill's vocab list (its meaning comes from there). `en` is the learner's
 * side (Spanish), `de` the side taught (English), as on a vocabulary card.
 */
function matchPairs(id, text, vocab) {
	const out = text.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
		const [english, es] = split(line, ' = ');
		if (es) return { en: es, de: english };
		const w = vocab.find((v) => v.de === english || `${v.article} ${v.de}` === english);
		if (!w) throw new Error(`${id}: match word "${english}" is not in the vocab list`);
		return { en: w.en, de: w.article ? `${w.article} ${w.de}` : w.de };
	});
	if (out.length < 4 || out.length > 9) throw new Error(`${id}: a matching board needs 4–9 pairs, has ${out.length}`);
	return out;
}

function questions(id, text) {
	return text.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
		const [main, explanation, translation] = split(line, '||');
		const [question, ...opts] = split(main, '|');
		const correctIndex = opts.findIndex((o) => o.startsWith('*'));
		if (correctIndex < 0 || !translation) throw new Error(`${id}: bad question "${line}"`);
		return {
			question, options: opts.map((o) => o.replace(/^\*/, '')), correctIndex,
			explanation, questionTranslation: translation
		};
	});
}

export function passage(type, id, title, h) {
	return {
		...base(type, id, title, h),
		...(h.speakers ? { speakers: h.speakers } : {}),
		passageTitle: h.passageTitle, passage: h.text.trim(), passageTranslation: h.tr.trim(), ask: 6,
		questions: questions(id, h.q)
	};
}
export const read = (id, title, h) => passage('reading', id, `Lectura: ${title}`, h);
export const listen = (id, title, h) => passage('listening', id, `Escucha: ${title}`, h);

/** The big-text cloze: "My name [is|be · it|are,am,be|por qué] Ana". */
export function cloze(id, title, h) {
	const blanks = [];
	const template = h.text.trim().replace(/\[([^\]]+)\]/g, (_, inner) => {
		const [answer, cue, wrong, why] = split(inner, '|');
		if (!why) throw new Error(`${id}: bad gap "${inner}"`);
		blanks.push({ kind: 'input', answer, hint: cue, cue, options: split(wrong, ','), why });
		return `{{${blanks.length - 1}}}`;
	});
	return {
		...base('reading', id, `Texto con huecos: ${title}`, h), passageTitle: title,
		passage: template.replace(/\{\{(\d+)\}\}/g, (_, n) => blanks[n].answer),
		passageTranslation: h.tr.trim(), inlineTemplate: template, inlineBlanks: blanks
	};
}

const lines = (text) => text.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l, i) => {
	const [t, translation] = split(l, '|');
	return { id: `s${i}`, text: t, translation };
});
export const dictation = (id, title, h) => ({ ...base('dictation', id, `Dictado: ${title}`, h), items: lines(h.s) });
export const repeat = (id, title, h) => ({ ...base('speakRepeat', id, `Pronunciación: ${title}`, h), phrases: lines(h.s) });
export const converse = (id, title, h, speaking) => ({ ...base('speaking', id, `Conversación: ${title}`, h), speaking });
export const write = (id, title, h, writing) => ({ ...base('writing', id, `Escritura: ${title}`, h), writing: { passScore: 50, ...writing } });

/**
 * A picture hunt in a room the site already has: the German room's spots,
 * named in English. `names` is spots(`…`): one line per spot,
 *   "a window = ventana"            the German quiz calls it "window" too
 *   "a faucet = grifo @ tap"        the German quiz's English name after @
 * with a / an for one thing, some for a plural or a mass word (some stairs, some soap).
 */
export const hunt = (id, title, germanId, names, h) => ({ ...base('suchbild', id, `Busca en la imagen: ${title}`, h), germanId, names });
export const spots = (text) => text.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
	const [main, key] = split(line, ' @ ');
	const [english, es] = split(main, ' = ');
	const m = /^(a|an|some) (.+)$/.exec(english);
	if (!m || !es) throw new Error(`spot needs "a / an / some word = español": "${line}"`);
	return { de: m[2], article: m[1], en: es, key: key ?? m[2] };
});
