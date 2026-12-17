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

	it('passes a line from 60 percent', () => {
		// Three words in five; then one in two.
		expect(gradeSpoken('ich wohne in', 'Ich wohne in Bad Tölz')).toMatchObject({ score: 60, ok: true, band: 'nearly' });
		expect(gradeSpoken('guten', 'Guten Tag')).toMatchObject({ score: 50, ok: false });
		expect(gradeSpoken('ich bin anna', 'Ich heiße Anna')).toMatchObject({ score: 67, ok: true });
	});

	it('reads prices and times the recognizer wrote in figures', () => {
		expect(gradeSpoken('das kostet 3,50 €', 'Das kostet drei Euro fünfzig.').band).toBe('all');
		expect(gradeSpoken('das Brot kostet 3 €', 'Das Brot kostet drei Euro.').band).toBe('all');
		expect(gradeSpoken('es ist 8:00 Uhr', 'Es ist acht Uhr.').band).toBe('all');
	});

	it.each([
		['es ist 9:30', 'Es ist halb zehn.'],
		['es ist 9:30 Uhr', 'Es ist halb zehn.'],
		['es ist 21:30 Uhr', 'Es ist halb zehn.'],
		['es ist halb 10', 'Es ist halb zehn.'],
		['es ist 9.30 Uhr', 'Es ist neun Uhr dreißig.'],
		['es ist 3:15', 'Es ist Viertel nach drei.'],
		['es ist 2:45', 'Es ist Viertel vor drei.'],
		['es ist 8:00', 'Es ist acht Uhr.'],
		['es ist 1 Uhr', 'Es ist ein Uhr.'],
		['es ist 9:25', 'Es ist fünf vor halb zehn.'],
		['ich frühstücke um 8', 'Ich frühstücke um acht Uhr.'],
		['ich frühstücke um acht', 'Ich frühstücke um acht Uhr.'],
		['ich gehe um 11 ins Bett', 'Ich gehe um elf Uhr ins Bett.'],
		['es ist 1', 'Es ist ein Uhr.'],
		['es ist viertel nach 3', 'Es ist Viertel nach drei.'],
		['um 12:30 esse ich zu Mittag', 'Um halb eins esse ich zu Mittag.']
	])('%s is %s', (heard, target) => {
		expect(gradeSpoken(heard, target).band).toBe('all');
	});

	it.each([
		['ein T Shirt', 'ein T-Shirt', 'de-DE'],
		['Check in Schalter', 'Check-in-Schalter', 'de-DE'],
		['die 4-Tage-Woche', 'die Vier-Tage-Woche', 'de-DE'],
		['die 2. Straße rechts', 'Die zweite Straße rechts.', 'de-DE'],
		['zum 1. Mal', 'zum ersten Mal', 'de-DE'],
		['von 40 auf 60 %', 'Von 40 auf 60 Prozent.', 'de-DE'],
		['das kostet 3 € 50', 'Das kostet drei Euro fünfzig.', 'de-DE'],
		['7 kg', 'sieben Kilo', 'de-DE'],
		['it is $30', "It's thirty dollars.", 'en-US'],
		["that's $4.50", "That's four dollars and fifty cents.", 'en-US'],
		['I will call you', "I'll call you.", 'en-US'],
		['she can not swim', "She can't swim.", 'en-US'],
		['on May 3rd', 'on May third', 'en-US'],
		['he is 85 years old', 'He is eighty-five years old.', 'en-US'],
		['the train leaves at 6:15 p.m.', 'The train leaves at 6:15 p.m.', 'en-US']
	])('%s is %s', (heard, target, locale) => {
		expect(gradeSpoken(heard, target, locale).band).toBe('all');
	});

	it('does not take another time for the one asked', () => {
		const g = gradeSpoken('es ist 10:30', 'Es ist halb zehn.');
		expect(g).toMatchObject({ score: 75, ok: true, band: 'nearly' });
		expect(g.marks[3]).toEqual({ word: 'zehn', heard: '11', state: 'wrong' });
	});

	it('reads clock times in English', () => {
		expect(gradeSpoken("it's 7:30", "It's half past seven.", 'en-US').band).toBe('all');
		expect(gradeSpoken('the bus arrives at 8', "The bus arrives at eight o'clock.", 'en-US').band).toBe('all');
		expect(gradeSpoken("it's 6:45", "It's a quarter to seven.", 'en-US').band).toBe('all');
	});

	it('reads digits in English for an English line', () => {
		expect(gradeSpoken("I'd like a table for 2", "I'd like a table for two.", 'en-US').band).toBe('all');
		expect(gradeSpoken('21', 'twenty one', 'en-US').band).toBe('all');
	});

	it('never grades against an empty target', () => {
		expect(gradeSpoken('anything', '').ok).toBe(false);
	});

	it('gives a longer line more time, within bounds', () => {
		expect(listenBudgetMs('Ja.')).toBe(6000);
		expect(listenBudgetMs('Ich heiße Anna und komme aus Berlin')).toBe(2500 + 7 * 800);
		expect(listenBudgetMs(new Array(40).fill('Wort').join(' '))).toBe(30000);
	});
});
