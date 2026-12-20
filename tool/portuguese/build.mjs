#!/usr/bin/env node
// Folds tool/portuguese/pt/<level>/ into the overlay the app reads:
//   assets/content/pt/en_cert_a1/<level>.json
//   { quizzes: { <id>: { <path>: [Spanish, Português] } }, chapters: {…}, front: {…}, text: { Spanish: Português } }
// Same format and checks as tool/turkish/build.mjs; a path applies only while its Spanish is unchanged.
//   node tool/portuguese/build.mjs [a1_1 ...]          build
//   node tool/portuguese/build.mjs a1_1 --check        validate and report only
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { COURSE, DIR, LANG, LEVELS, SOURCE, plainArgs, readJson, spanish } from './lib.mjs';
// Spanish left in a Portuguese line (a sign of an untranslated string): words Portuguese never has.
const SPANISH_ONLY = /(?<!\p{L})(el|los|las|del|y|una|unos|pero|muy|también|hay|qué|cómo|dónde|cuál|usted|ustedes|vosotros|tú|puedes|tienes|eres|hasta|ahora|cuando|siempre|aquí|allí|bien)(?!\p{L})|[ñ¿¡]/giu;
const spanishWords = (s) => (s.match(SPANISH_ONLY) ?? []).length;

const args = process.argv.slice(2);
const check = args.includes('--check');
const levels = plainArgs();
const dir = DIR;
const tokens = (s) => [...s.matchAll(/\{\{?\w+\}?\}|_{3,}/g)].map((m) => m[0]).sort().join(' ');

let failed = false;
for (const level of levels.length ? levels : LEVELS) {
	const errors = [];
	const flags = [];
	const overlay = {};
	const exact = { quizzes: {}, chapters: {}, front: {} };
	let variants = 0;
	const coverage = { have: 0, total: 0 };
	for (const kind of ['app', 'book']) {
		const enDir = `${dir}/${SOURCE}/${level}/${kind}`;
		if (!existsSync(enDir)) continue;
		for (const f of readdirSync(enDir).filter((f) => f.endsWith('.json'))) {
			const id = `${kind}/${f.slice(0, -5)}`;
			const en = readJson(`${enDir}/${f}`);
			coverage.total += Object.keys(en).length;
			const trPath = `${dir}/${LANG}/${level}/${kind}/${f}`;
			if (!existsSync(trPath)) continue;
			let tr;
			try {
				tr = readJson(trPath);
			} catch (e) {
				errors.push(`${id}: not valid JSON (${e.message})`);
				continue;
			}
			for (const [path, source] of Object.entries(en)) {
				const text = tr[path];
				if (text === undefined) {
					flags.push(`${id} ${path}: missing`);
					continue;
				}
				if (typeof text !== 'string' || !text.trim()) {
					errors.push(`${id} ${path}: empty`);
					continue;
				}
				coverage.have++;
				if (tokens(text) !== tokens(source)) errors.push(`${id} ${path}: placeholders/blanks differ: "${source}" → "${text}"`);
				// Stars mark emphasis in pairs; a lone footnote star ("A2*") is fine when the English has one too.
				if ((text.match(/\*/g) ?? []).length % 2 !== (source.match(/\*/g) ?? []).length % 2) errors.push(`${id} ${path}: unbalanced *`);
				if (text !== source && spanishWords(text) >= 2) flags.push(`${id} ${path}: looks Spanish: ${text.slice(0, 70)}`);
				// Arabic: a line whose Spanish had words to translate must have Arabic letters.
				if (LANG === 'ar' && spanish(source) && !/\p{Script=Arabic}/u.test(text)) flags.push(`${id} ${path}: no Arabic: ${text.slice(0, 70)}`);
				if (text === source) continue; // German, or a name: nothing to overlay
				const name = f.slice(0, -5);
				const bucket =
					kind === 'app' ? (exact.quizzes[name] ??= {}) : name === '_front' ? exact.front : (exact.chapters[name] ??= {});
				bucket[path] = [source, text];
				// The text fallback keeps the first Turkish; a second one is fine
				// (Turkish can need two where English has one), the paths keep both.
				if (overlay[source] === undefined) overlay[source] = text;
				else if (overlay[source] !== text) variants++;
			}
			for (const path of Object.keys(tr)) if (!(path in en)) flags.push(`${id} ${path}: not in the Spanish file (stale?)`);
			// A check's answer must still be one of its options.
			const groups = {};
			for (const path of Object.keys(en)) {
				const m = path.match(/^(.*check)\.(answer|options\[\d+\])$/);
				if (m) (groups[m[1]] ??= []).push(path);
			}
			for (const [base] of Object.entries(groups)) {
				const answerEn = en[`${base}.answer`];
				if (answerEn === undefined) continue;
				const answer = tr[`${base}.answer`] ?? answerEn;
				const options = Object.keys(en)
					.filter((p) => p.startsWith(`${base}.options[`))
					.map((p) => tr[p] ?? en[p]);
				if (options.length && !options.includes(answer)) errors.push(`${id} ${base}: answer "${answer}" is not one of its options`);
			}
		}
	}
	const pct = coverage.total ? Math.round((coverage.have / coverage.total) * 100) : 0;
	console.log(`${LANG} ${level}: ${coverage.have}/${coverage.total} strings (${pct}%), ${Object.keys(overlay).length} text entries (${variants} with variants), ${errors.length} errors, ${flags.length} flags`);
	for (const e of errors) console.log('  ERROR', e);
	// --kind=app|book shows only that part's flags; --flags=N how many (default 40).
	const kind = args.find((a) => a.startsWith('--kind='))?.slice(7);
	const limit = Number(args.find((a) => a.startsWith('--flags='))?.slice(8) ?? 40);
	const shown = kind ? flags.filter((f) => f.startsWith(`${kind}/`)) : flags;
	for (const f of shown.slice(0, limit)) console.log('  flag ', f);
	if (shown.length > limit) console.log(`  … ${shown.length - limit} more flags`);
	if (errors.length) {
		failed = true;
		continue;
	}
	if (!check && Object.keys(overlay).length) {
		mkdirSync(`assets/content/${LANG}/${COURSE}`, { recursive: true });
		writeFileSync(`assets/content/${LANG}/${COURSE}/${level}.json`, JSON.stringify({ ...exact, text: overlay }) + '\n');
	}
}
process.exit(failed ? 1 : 0);
