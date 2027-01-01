// The book chapters that send their reader to one speaking exercise, each with
// what it makes of it (chapter.speak.focus). A level's book has twelve chapters
// and a handful of speaking exercises, so chapters share them; the exercise's
// page lets the learner say which chapter they are on and builds the prompt for
// that chapter. Read at build time: the page carries only these few lines.
import { loadBook2 } from '$lib/domain/book2';
import type { SpeakingFocus } from '$lib/domain/speakingPrompt';

export interface SpeakChapter {
	id: string;
	n: number;
	title: string;
	focus: SpeakingFocus;
}

export function speakChaptersOf(courseId: string, quiz: { id: string; type: string; level?: string | null }): SpeakChapter[] {
	if (quiz.type !== 'speaking' || !quiz.level) return [];
	const out: SpeakChapter[] = [];
	for (const c of loadBook2(courseId, quiz.level)?.chapters ?? []) {
		if (c.speakQuiz === quiz.id && c.speak?.focus) out.push({ id: c.id, n: c.n, title: c.title, focus: c.speak.focus });
	}
	return out;
}
