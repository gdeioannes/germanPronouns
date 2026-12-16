// How a practice round is named and explained, on the board and on its page.
// The reason always says what the round is made of, in the learner's terms.
import { frameText } from '$lib/i18n/content.svelte';
import { t, tn } from '$lib/i18n/t';
import { wordKey } from './flashcards';
import type { PracticeRound } from './practiceRounds';

export interface RoundText {
	title: string;
	/** The title is an exercise's name, in the language learnt (or the course's frame). */
	titleIsExercise: boolean;
	why: string;
	/** Words to show in the why's place, in the language learnt. */
	sample?: string[];
	/** What is counted: "sentences", "words", "nouns". */
	unit: string;
}

export function roundText(round: PracticeRound, courseId: string): RoundText {
	const n = round.items.length;
	const plain = { titleIsExercise: false };
	switch (round.id) {
		case 'mistakes':
			return {
				...plain,
				title: t('Your mistakes'),
				why: t('What you got wrong last time.'),
				unit: tn(n, 'sentence', 'sentences')
			};
		case 'words':
			return {
				...plain,
				title: round.missed ? t('Weak words') : t('New words'),
				why: round.missed ? t('Words you missed, and some you have not checked yet.') : t('Words from your exercises that you have not checked yet.'),
				sample: round.items.slice(0, 3).flatMap((i) => (i.kind === 'word' ? [wordKey(i.card)] : [])),
				unit: tn(n, 'word', 'words')
			};
		case 'point':
			return {
				title: frameText(round.about?.title ?? '', courseId),
				titleIsExercise: true,
				why: t('What you miss most, new sentences.'),
				unit: tn(n, 'sentence', 'sentences')
			};
		case 'articles':
			return {
				...plain,
				title: 'der, die, das?',
				why: t('Nouns you know, article missing.'),
				unit: tn(n, 'noun', 'nouns')
			};
		case 'mixed':
			return {
				...plain,
				title: t('Mixed check'),
				why: t('A bit of three exercises you finished.'),
				unit: tn(n, 'sentence', 'sentences')
			};
	}
}
