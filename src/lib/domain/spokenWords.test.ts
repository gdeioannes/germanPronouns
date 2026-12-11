import { describe, expect, it } from 'vitest';
import { germanNumber, gradeSpoken, listenBudgetMs, spokenKey, spokenWords } from './spokenWords';

const states = (heard: string, target: string) => gradeSpoken(heard, target).marks.map((m) => m.state);

describe('spoken words', () => {
	it('drops punctuation and keeps apostrophes inside words', () => {
		expect(spokenWords('Wie geht\'s dir, Anna?')).toEqual(['Wie', 'geht\'s', 'dir', 'Anna']);
		expect(spokenWords('… – !')).toEqual([]);
	});

	it('reads digits as German', () => {
		expect(germanNumber(0)).toBe('null');
		expect(germanNumber(1)).toBe('eins');
		expect(germanNumber(17)).toBe('siebzehn');
		expect(germanNumber(21)).toBe('einundzwanzig');
		expect(germanNumber(35)).toBe('fünfunddreißig');
		expect(germanNumber(100)).toBe('einhundert');
		expect(germanNumber(248)).toBe('zweihundertachtundvierzig');
		expect(germanNumber(1000)).toBe('eintausend');
		expect(germanNumber(2026)).toBe('zweitausendsechsundzwanzig');
		expect(spokenKey('3')).toBe(spokenKey('drei'));
		expect(spokenKey('Grüße')).toBe('gruesse');
	});
});

describe('gradeSpoken', () => {
	it('marks every word a hit when the phrase came back as written', () => {
		const g = gradeSpoken('ich heiße anna', 'Ich heiße Anna.');
		expect(g.band).toBe('all');
		expect(g.score).toBe(100);
		expect(g.ok).toBe(true);
		expect(g.marks.map((m) => m.word)).toEqual(['Ich', 'heiße', 'Anna']);
	});

	it('forgives umlaut spellings and leading fillers', () => {
		expect(gradeSpoken('ähm ich heisse Anna', 'Ich heiße Anna').band).toBe('all');
	});

	it('names the word that came out differently', () => {
		const g = gradeSpoken('ich komme aus Spanien', 'Ich komme aus Italien.');
		expect(states('ich komme aus Spanien', 'Ich komme aus Italien.')).toEqual(['hit', 'hit', 'hit', 'wrong']);
		expect(g.marks[3].heard).toBe('Spanien');
		expect(g.band).toBe('nearly');
		expect(g.ok).toBe(true);
	});

	it('marks a word that was not heard as a miss without shifting the rest', () => {
		expect(states('ich aus Berlin', 'Ich komme aus Berlin')).toEqual(['hit', 'miss', 'hit', 'hit']);
	});

	it('pairs words the recognizer ran together or split', () => {
		expect(states('gutenmorgen', 'Guten Morgen')).toEqual(['hit', 'hit']);
		expect(states('Haus tür', 'Haustür')).toEqual(['hit']);
	});

	it('hears digits as the number words', () => {
		expect(states('ich bin 25 jahre alt', 'Ich bin fünfundzwanzig Jahre alt.')).toEqual(['hit', 'hit', 'hit', 'hit', 'hit']);
	});

	it('calls a near word near, but not a short one', () => {
		expect(states('ich mochte einen kaffee', 'Ich möchte einen Kaffee')).toEqual(['hit', 'near', 'hit', 'hit']);
		expect(states('ich wohne in bremen', 'Ich wohne in Bremen')).toEqual(['hit', 'hit', 'hit', 'hit']);
		expect(states('er kommt', 'Es kommt')).toEqual(['wrong', 'hit']);
		expect(states('ich arbeiten hier', 'Ich arbeite hier')).toEqual(['hit', 'near', 'hit']);
	});

	it('bands a different sentence as off', () => {
		const g = gradeSpoken('guten morgen', 'Ich heiße Anna und wohne in Berlin');
		expect(g.band).toBe('off');
		expect(g.ok).toBe(false);
	});

	it('never grades against an empty target', () => {
		expect(gradeSpoken('anything', '').ok).toBe(false);
	});

	it('gives a longer line more time, within bounds', () => {
		expect(listenBudgetMs('Ja.')).toBe(3500);
		expect(listenBudgetMs('Ich heiße Anna und komme aus Berlin')).toBe(2500 + 7 * 600);
		expect(listenBudgetMs(new Array(40).fill('Wort').join(' '))).toBe(12000);
	});
});
