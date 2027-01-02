// A level's book has twelve chapters and a handful of speaking exercises, so
// chapters share them. Each chapter that sends its reader to a conversation
// with their own AI says what that conversation is about here (speak.focus);
// without it, chapters 5, 6 and 7 of a book hand out the same prompt.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import manifest from '$content/speaking/manifest.json';
import template from '$content/speaking/template.en.json';
import type { Quiz, SpeakingExercise } from '$lib/content/types';
import { loadBook2 } from './book2';
import { resolveLink, speakHref, type BookLinkRegistry } from './booklinks';
import { renderSpeakingPrompt, withChapterFocus, type SpeakingManifest, type SpeakingTemplate } from './speakingPrompt';

const COURSES = ['de_cert_a1', 'en_cert_a1'];
const levelsOf = (course: string) =>
	readdirSync(`assets/content/book2/${course}`)
		.filter((f) => /^[abc]\d_\d\.json$/.test(f))
		.map((f) => f.slice(0, -5).toUpperCase().replace('_', '.'));
const quizzesOf = (course: string) =>
	new Map((JSON.parse(readFileSync(`assets/content/courses/${course}.json`, 'utf8')).quizzes as Quiz[]).map((q) => [q.id, q]));
const links = (JSON.parse(readFileSync('assets/content/booklinks.json', 'utf8')) as BookLinkRegistry).links;

const base: SpeakingExercise = {
	topic: 'My weekend.',
	material: 'Ask about the weekend.',
	practisePoints: ['Perfekt', 'Dative', 'Time words'],
	scoringCriteria: ['the participle'],
	targetVocabulary: ['gestern'],
	mode: 'storytelling',
	describePicture: true
};

describe('a chapter’s own conversation', () => {
	it('leaves the exercise alone when the chapter has none', () => {
		expect(withChapterFocus(base, null)).toBe(base);
	});

	it('takes the chapter’s subject, questions and words, and keeps the exercise’s length and scoring', () => {
		const e = withChapterFocus(base, { topic: 'A bike trip.', material: 'Ask with whom.', points: ['mit + dative'], words: ['das Rad'] });
		expect(e.topic).toBe('A bike trip.');
		expect(e.material).toBe('Ask with whom.');
		expect(e.practisePoints).toEqual(['mit + dative', 'Perfekt', 'Dative']);
		expect(e.targetVocabulary).toEqual(['das Rad']);
		expect(e.scoringCriteria).toEqual(['the participle']);
		expect(e.mode).toBe('storytelling');
		// The exercise's picture shows its own scene.
		expect(e.describePicture).toBe(false);
	});

	it('lets a chapter change the shape and what is scored', () => {
		const e = withChapterFocus(base, { topic: 't', material: 'Scene: a café.', mode: 'roleplay', criteria: ['the article'] });
		expect(e.mode).toBe('roleplay');
		expect(e.scoringCriteria).toEqual(['the article']);
		expect(e.practisePoints).toEqual(base.practisePoints);
	});

	it('reaches the prompt', () => {
		const prompt = renderSpeakingPrompt({
			exercise: withChapterFocus(base, { topic: 'A bike trip.', material: 'Ask with whom I went.' }),
			template: template as SpeakingTemplate,
			manifest: manifest as SpeakingManifest,
			learnLang: 'de-DE',
			uiLang: 'en',
			cefr: 'A2.1'
		});
		expect(prompt).toContain('A bike trip.');
		expect(prompt).toContain('Ask with whom I went.');
		expect(prompt).not.toContain('My weekend.');
	});
});

for (const course of COURSES) {
	const quizzes = quizzesOf(course);
	describe(`${course}: every chapter has its own conversation`, () => {
		for (const level of levelsOf(course)) {
			const book = loadBook2(course, level)!;
			const talking = book.chapters.filter((c) => c.speakQuiz && quizzes.get(c.speakQuiz)?.type === 'speaking');

			it(`${level}: a chapter that sends the reader to an AI conversation says what it is about`, () => {
				expect(talking.filter((c) => !c.speak?.focus?.topic || !c.speak.focus.material).map((c) => c.id)).toEqual([]);
			});

			it(`${level}: no two chapters hand out the same conversation`, () => {
				const topics = talking.map((c) => c.speak!.focus!.topic);
				const material = talking.map((c) => c.speak!.focus!.material);
				expect(new Set(topics).size).toBe(topics.length);
				expect(new Set(material).size).toBe(material.length);
			});

			it(`${level}: only a conversation exercise gets one, in a shape the prompt knows`, () => {
				const modes = Object.keys((template as SpeakingTemplate).modes);
				for (const c of book.chapters) {
					const f = c.speak?.focus;
					if (!f) continue;
					expect(quizzes.get(c.speakQuiz ?? '')?.type, c.id).toBe('speaking');
					if (f.mode) expect(modes, c.id).toContain(f.mode);
					// A roleplay and a story need their scene and their beats.
					const mode = f.mode ?? (quizzes.get(c.speakQuiz!) as { speaking: SpeakingExercise }).speaking.mode;
					if (mode === 'roleplay') expect(f.material, c.id).toMatch(/Scene|Escena|Round 1|The matter/);
					if (mode === 'storytelling') expect(f.material, c.id).toMatch(/Story beats|Pasos de la historia/);
				}
			});

			it(`${level}: each of those chapters has a printed code of its own`, () => {
				const missing = talking.filter((c) => !links.some((l) => l.kind === 'speak' && l.target === `${level}/${c.id}` && (l.course ?? 'de_cert_a1') === course));
				expect(missing.map((c) => c.id)).toEqual([]);
			});

			// "Sag dem Tutor …" promises a conversation: a repeat-after-the-voice exercise has no tutor.
			it(`${level}: a speaking box that names a tutor opens a conversation`, () => {
				const wrong = book.chapters.filter((c) => /\b[Tt]utor\b/.test(c.speak?.intro ?? '') && quizzes.get(c.speakQuiz ?? '')?.type !== 'speaking');
				expect(wrong.map((c) => c.id)).toEqual([]);
			});

			// A listening task may listen to another text than the chapter's: then it names it, and the book prints that recording's code.
			it(`${level}: a listening task's own recording exists and has an audio code`, () => {
				for (const c of book.chapters) {
					for (const e of c.practise) {
						if (!e.listenQuiz) continue;
						expect(quizzes.has(e.listenQuiz), `${c.id}: ${e.listenQuiz}`).toBe(true);
						if (course === 'de_cert_a1') expect(links.some((l) => l.kind === 'audio' && l.target === e.listenQuiz), `${c.id}: ${e.listenQuiz}`).toBe(true);
					}
				}
			});
		}
	});
}

describe('a chapter’s speaking code', () => {
	it('opens the exercise for that chapter', () => {
		expect(speakHref({ target: 'A2.1/bodensee' }, 'quest_a2_1_sprechen_dialog')).toBe('/course/de_cert_a1/quiz/quest_a2_1_sprechen_dialog?chapter=bodensee');
		expect(speakHref({ target: 'A1.1/diner', course: 'en_cert_a1' }, 'en_a1_1_speak_conversation')).toBe('/es/course/en_cert_a1/quiz/en_a1_1_speak_conversation?chapter=diner');
	});

	it('falls back to the chapter’s page when the book names no exercise', () => {
		expect(resolveLink({ code: 'a21-120', kind: 'speak', target: 'A2.1/bodensee', since: '' })).toBe('/course/de_cert_a1/book2/A2.1/bodensee');
	});

	it('every speaking code points at a chapter that exists', () => {
		for (const l of links.filter((x) => x.kind === 'speak')) {
			const [level, chapter] = l.target.split('/');
			expect(loadBook2(l.course ?? 'de_cert_a1', level)?.chapters.some((c) => c.id === chapter), l.code).toBe(true);
		}
	});
});
