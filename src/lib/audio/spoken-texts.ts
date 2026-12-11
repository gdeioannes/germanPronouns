// Every piece of German the app can read aloud, for tool/gen-audio.mjs to
// pre-record. It walks the same content the pages render and derives each
// string with the same function the page's speak button uses (domain/spoken,
// fullForm, exampleSentence …), so a recording matches the text exactly.
//
// When you add a speak button, add its text here too — otherwise it keeps
// working, just with the fallback voice.

import nounData from '$content/shared/nouns/de.json';
import verbData from '$content/shared/verbs/de.json';
import wordBank from '$content/wordcheck/de.json';
import { buildPools, mergeWordBank, type WortBankSource } from '$lib/domain/wortbloecke';
import { catalog, loadCourse } from '$lib/content';
import type { Quiz } from '$lib/content/types';
import { fullForm } from '$lib/domain/flashcards';
import {
	fillBlankPool,
	filledSentence,
	forSpeech,
	revealedParts,
	spokenPassage,
	spokenVerbForm
} from '$lib/domain/spoken';
import { exampleSentence, withArticle, type SharedNounEntry, type SharedVerbEntry } from '$lib/domain/words';
import { helpTableFor } from '$lib/domain/help-table';
import { buildLesson, hasLesson, lessonSpokenTexts, speakable } from '$lib/domain/lesson';
import { vocabFor, type SharedNoun } from '$lib/domain/vocab';
import { STORY_EPISODES } from '$lib/domain/stories';
import { ALL_QUESTIONS, JA_NEIN_CATEGORIES } from '$lib/domain/janeinRounds';
import { loadBook2 } from '$lib/domain/book2';
import { plain } from '$lib/domain/companion';
import { learning } from '$lib/domain/learning';
import { bookLineVoices, voicedKey } from '$lib/audio/bookVoices';
import { bookWording } from '$lib/domain/bookWording';

const nouns = (nounData as { nouns: unknown[] }).nouns as SharedNoun[];

export interface SpokenText {
	text: string;
	/** BCP-47, as passed to tts.speak. */
	locale: string;
	/** Where it is heard, for the tool's listing. */
	source: string;
	/** The sub-level of the exercise it belongs to; absent for app-wide text. */
	level?: string;
	/**
	 * A dialogue, line by line with the speaker's gender, for a passage whose
	 * quiz names its `speakers`: the recorder voices each line with a voice of
	 * that gender and joins them into the one clip filed under `text`.
	 */
	dialogue?: DialogueLine[];
	/**
	 * A line recorded in a particular voice (a book dialogue's speaker): `text`
	 * is then its voicedKey, and `say` the words the voice actually reads.
	 */
	voice?: string;
	say?: string;
}

export interface DialogueLine {
	speaker: string;
	gender: 'male' | 'female';
	text: string;
}

/**
 * The lines of a labelled passage ("Frau Wagner: …") with each speaker's
 * gender from the quiz; an unlabelled line goes to the previous speaker, or
 * to a female narrator. Empty when the quiz names no speakers.
 */
export function dialogueLines(passage: string, speakers?: Record<string, 'male' | 'female'>): DialogueLine[] {
	if (!speakers) return [];
	const out: DialogueLine[] = [];
	let current: { speaker: string; gender: 'male' | 'female' } = { speaker: '', gender: 'female' };
	for (const raw of passage.split('\n')) {
		const line = raw.trim();
		if (!line) continue;
		const m = /^([^:]{1,32}):\s*(.*)$/.exec(line);
		if (m && speakers[m[1]]) current = { speaker: m[1], gender: speakers[m[1]] };
		const text = (m && speakers[m[1]] ? m[2] : line).trim();
		if (text) out.push({ ...current, text });
	}
	return out;
}

type StoryEntry = { de: string };
type StoryJson = {
	id: string;
	pools: Record<string, string[]>;
	chapters: { beats: { entries?: StoryEntry[]; lines?: { entries?: StoryEntry[] }[] }[] }[];
};
const storyEpisodes = import.meta.glob<StoryJson>('/assets/content/stories/*.json', {
	eager: true,
	import: 'default'
});

/** Every notebook entry an episode can file, pool splices expanded per variant. */
export function storyNotebook(ep: StoryJson): string[] {
	const out: string[] = [];
	const add = (de: string) => {
		const m = de.match(/\{pool:([a-zA-Z]+)\}/);
		if (!m) out.push(de);
		else for (const v of ep.pools[m[1]] ?? []) add(de.replace(m[0], v));
	};
	for (const ch of ep.chapters)
		for (const b of ch.beats) {
			for (const e of b.entries ?? []) add(e.de);
			for (const l of b.lines ?? []) for (const e of l.entries ?? []) add(e.de);
		}
	return out;
}

/** Only the German course speaks today; its learn locale comes from the bundle. */
const WORDS_LOCALE = 'de-DE';

export async function spokenTexts(): Promise<SpokenText[]> {
	const out: SpokenText[] = [];
	const add = (
		text: string | null | undefined,
		locale: string,
		source: string,
		level?: string,
		dialogue?: DialogueLine[]
	) => {
		const t = text?.trim();
		// A line with no letter or digit (a muted speaker's „…“) has nothing to say.
		if (t && /[\p{L}\p{N}]/u.test(t)) out.push({ text: t, locale, source, level, ...(dialogue?.length ? { dialogue } : {}) });
	};

	// "Ja oder Nein?": every question's speak button, and the word each
	// persona hands you on the verdict. App-wide, no level.
	for (const q of ALL_QUESTIONS) add(q.de, WORDS_LOCALE, 'ja oder nein');
	for (const category of JA_NEIN_CATEGORIES)
		for (const persona of category.personas) add(persona.word.de, WORDS_LOCALE, 'ja oder nein');

	for (const card of catalog.courses) {
		const course = await loadCourse(card.id);
		const locale = course.learnLocale;
		for (const quiz of course.quizzes) {
			for (const [text, source, dialogue] of quizTexts(quiz, locale)) add(text, locale, source, quiz.level, dialogue);
			if (quiz.help?.context?.de) add(speakable(quiz.help.context.de), locale, 'help memory', quiz.level);
			if (hasLesson(quiz)) {
				// The word list the quiz page derives for a text quiz (+page.server.ts).
				const vocab =
					locale.startsWith('de') && !quiz.help?.vocab?.length && !helpTableFor(quiz) ? vocabFor(quiz, nouns) : undefined;
				for (const text of lessonSpokenTexts(buildLesson(quiz, vocab))) add(text, locale, 'lesson', quiz.level);
			}
		}
	}

	for (const entry of (nounData as { nouns: SharedNounEntry[] }).nouns) {
		add(withArticle(entry), WORDS_LOCALE, 'word library noun');
		add(exampleSentence(entry), WORDS_LOCALE, 'word library example');
	}
	for (const entry of (verbData as { verbs: SharedVerbEntry[] }).verbs) {
		add(entry.verb, WORDS_LOCALE, 'word library verb');
		for (const set of entry.sets)
			for (const form of set.forms) add(spokenVerbForm(form), WORDS_LOCALE, 'word library conjugation');
	}

	// Wortblöcke: every pool word speaks when its block lands or pairs — the
	// article with its noun, exactly as the game's sayDe builds the string.
	{
		const course = await loadCourse(catalog.defaultCourseId);
		const pools = mergeWordBank(buildPools(course.quizzes), wordBank as unknown as WortBankSource);
		for (const [level, words] of Object.entries(pools))
			for (const w of words) add(w.art ? `${w.art} ${w.de}` : w.de, WORDS_LOCALE, 'wortbloecke', level);
	}

	// Book v2 chapters in the app: each reading line (and Read all) and each
	// word card, as the chapter page and WordCards speak them. Every course that
	// prints books, in its own language (domain/bookWording locale).
	for (const card of catalog.courses) {
		const bookLocale = bookWording(card.id).locale;
		const course = await loadCourse(card.id);
		for (const level of new Set(course.quizzes.map((q) => q.level ?? ''))) {
			const book = level ? loadBook2(card.id, level) : null;
			for (const c of book?.chapters ?? []) {
				// A speaker's line in their own voice (audio/bookVoices), narration
				// in the usual one.
				const voices = bookLineVoices(card.id, c.reading.lines);
				for (const [j, line] of c.reading.lines.entries()) {
					const say = plain(line.de).trim();
					const voice = voices[j];
					if (!voice) add(say, bookLocale, 'book reading', level);
					else if (/[\p{L}\p{N}]/u.test(say))
						out.push({ text: voicedKey(say, voice), say, voice, locale: bookLocale, source: 'book dialogue', level });
				}
				// Word cards speak through forSpeech, so a note like "(+ gen.)"
				// or an arrowed pair is recorded as it is actually said.
				for (const g of c.words.groups) for (const w of g.items) add(forSpeech(w.de), bookLocale, 'book word', level);
				for (const v of c.words.verbs ?? []) add(forSpeech(v.de), bookLocale, 'book word', level);
				// The extra spread (second edition): its plain words as flashcards.
				for (const g of c.more?.words ?? [])
					for (const w of g.items) {
						add(forSpeech(w.de), bookLocale, 'book word', level);
						if (w.eg) add(plain(w.eg), bookLocale, 'book reading', level);
					}
			}
		}
	}

	// Story notebooks: every word Maya files has a play button (SpeakButton,
	// the app's voice). Pooled entries ("{pool:street}") in every variant.
	for (const ep of Object.values(storyEpisodes)) {
		const level = STORY_EPISODES.find((e) => e.id === ep.id)?.level;
		for (const de of storyNotebook(ep)) add(de, WORDS_LOCALE, 'story notebook', level);
	}

	// First occurrence wins, so a sentence keeps its lowest level.
	const seen = new Set<string>();
	return out.filter((s) => {
		const key = `${s.locale}|${s.text}`;
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
}

/** [text, source, dialogue?] for everything one exercise can speak. */
function quizTexts(quiz: Quiz, locale: string): [string, string, DialogueLine[]?][] {
	switch (quiz.type) {
		case 'fillBlank': {
			const strict = quiz.strictDiacritics === true;
			return fillBlankPool(quiz).map((item) => [
				filledSentence(item.sentence, revealedParts(item, strict)),
				'fill in the blank'
			]);
		}
		case 'listening':
		case 'reading':
			// InlineClozeQuiz speaks a big text verbatim; PassageQuiz drops speaker labels.
			if ('inlineBlanks' in quiz) return [[quiz.passage, 'big text']];
			return [
				[
					spokenPassage(quiz.passage),
					`${quiz.type} passage`,
					dialogueLines(quiz.passage, quiz.type === 'listening' ? quiz.speakers : undefined)
				],
				...(quiz.questions ?? []).map((q): [string, string] => [q.question, `${quiz.type} question`])
			];
		case 'dictation':
			return quiz.items.map((item) => [item.text, 'dictation']);
		case 'speakRepeat':
			return quiz.phrases.map((phrase) => [phrase.text, 'speak & repeat']);
		case 'vocabulary':
			return quiz.cards.map((c) => [forSpeech(fullForm(c)), 'flashcard']);
		case 'suchbild':
			// The question's speak button and the answer's, as SuchbildQuiz builds
			// them, and the listen step's bare noun (its article is the question).
			const l = learning(locale);
			return quiz.spots.flatMap((s): [string, string][] => [
				[`${l.where(s.article)[0]} ${s.article} ${s.de}${l.where(s.article)[1]}`, 'picture hunt'],
				[`${s.article} ${s.de}`, 'picture hunt'],
				[s.de, 'picture hunt']
			]);
		default:
			return [];
	}
}
