// Who reads which line of a book chapter's reading. Each speaker gets a voice
// of their gender (assets/content/book2/<course>/_voices.json), distinct
// within the chapter; the recurring cast keeps one voice through every book.
// Narration (a line with no `who`) stays in the app's usual voice, which no
// speaker gets, so the narrator never sounds like a character.
//
// A voiced line is recorded and looked up under voicedKey(text, voice); the
// chapter page and tool/gen-audio.mjs (via spoken-texts) both cast through
// here, so the clip a line asks for is the one that was recorded.

import voicesDe from '$content/book2/de_cert_a1/_voices.json';
import voicesEn from '$content/book2/en_cert_a1/_voices.json';

type Gender = 'male' | 'female';

const GENDERS: Record<string, Record<string, Gender>> = {
	de_cert_a1: voicesDe as Record<string, Gender>,
	en_cert_a1: voicesEn as Record<string, Gender>
};

/** The recurring cast of each course: the same voice in every chapter they speak in. */
const FIXED_BY_COURSE: Record<string, Record<string, string>> = {
	de_cert_a1: {
		Maya: 'Leda',
		Lena: 'Zephyr',
		'Frau Huber': 'Gacrux',
		Vroni: 'Aoede',
		Paula: 'Despina',
		Max: 'Puck',
		Jonas: 'Orus',
		'Dr. Brummer': 'Charon',
		Timo: 'Fenrir'
	},
	en_cert_a1: {
		Ana: 'Leda',
		Tom: 'Puck',
		Ben: 'Orus',
		'Ms. Grant': 'Gacrux',
		Omar: 'Charon'
	}
};

/** Everyone else takes the first voice of their gender not yet heard in the chapter. */
const POOLS: Record<Gender, string[]> = {
	female: ['Callirrhoe', 'Achernar', 'Autonoe', 'Erinome', 'Laomedeia', 'Pulcherrima', 'Vindemiatrix', 'Sulafat'],
	male: ['Iapetus', 'Algenib', 'Schedar', 'Achird', 'Alnilam', 'Rasalgethi', 'Sadaltager', 'Umbriel']
};

/** "Max (Protokoll)" is Max. */
const person = (who: string) => who.replace(/\s*\(.*\)\s*$/, '');

/** speaker → voice for one chapter's reading lines, in order of first line. */
export function castBookVoices(courseId: string, lines: { who?: string | null }[]): Map<string, string> {
	const genders = GENDERS[courseId] ?? {};
	const cast = new Map<string, string>();
	const used = new Set<string>();
	const speakers = [...new Set(lines.map((l) => l.who).filter((w): w is string => !!w))];
	// The recurring cast first, so a stranger never takes their voice.
	for (const who of speakers) {
		const fixed = (FIXED_BY_COURSE[courseId] ?? {})[person(who)];
		if (fixed) {
			cast.set(who, fixed);
			used.add(fixed);
		}
	}
	for (const who of speakers) {
		if (cast.has(who)) continue;
		const pool = POOLS[genders[who] ?? genders[person(who)] ?? 'female'];
		const voice = pool.find((v) => !used.has(v)) ?? pool[0];
		cast.set(who, voice);
		used.add(voice);
	}
	return cast;
}

/** The voice for each line (undefined = narration, the usual voice). */
export function bookLineVoices(courseId: string, lines: { who?: string | null }[]): (string | undefined)[] {
	const cast = castBookVoices(courseId, lines);
	return lines.map((l) => (l.who ? cast.get(l.who) : undefined));
}

export { voicedKey } from './shard';
