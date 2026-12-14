// From B1 the course leads in German and English waits to be asked for: a
// translation sitting beside every line gets read first, and then the German
// never has to be understood. Word meanings stay in English at every level
// (flashcards, tap-a-word): that is where a translation teaches best.
//
// This is the German course's plan only. The English course (for Spanish
// speakers) keeps its Spanish beside every line at every level: GDI chose
// Spanish explanations for its B1 (2026-12-13).

/** The English course (domain/learning ENGLISH_COURSE), named here to keep this file import-free. */
const ENGLISH = 'en_cert_a1';

/**
 * Does this level keep its translations behind a tap? Levels look like "B1.1".
 * `course`: the course the page belongs to, when known; the English course never does.
 */
export function hidesEnglish(level: string | undefined | null, course?: string | null): boolean {
	if (course === ENGLISH) return false;
	return !!level && /^[BC]\d/.test(level);
}

/** The course an exercise id belongs to, for hidesEnglish: "en_b1_1_…" is the English course's. */
export const courseOfQuiz = (id: string | undefined | null): string | undefined => (id?.startsWith('en_') ? ENGLISH : undefined);
