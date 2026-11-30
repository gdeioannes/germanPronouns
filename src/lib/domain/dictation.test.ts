import { describe, expect, it } from 'vitest';
import { CLOSE_MARK, dictationGaps, dictationWords, gradeDictation, gradeGaps, lineTokens, PARTIAL_MARK } from './dictation';

const grade = (typed: string, target: string, relaxed = true, strict = false) =>
	gradeDictation(typed, target, relaxed, strict);

describe('dictationWords', () => {
	it('splits on whitespace and drops punctuation', () => {
		expect(dictationWords('Ich heiße Maya, und du?')).toEqual(['Ich', 'heiße', 'Maya', 'und', 'du']);
	});

	it('keeps the hyphen and apostrophe inside a word', () => {
		expect(dictationWords("E-Mail geht's")).toEqual(['E-Mail', "geht's"]);
	});
});

describe('gradeDictation', () => {
	const line = 'Ich wohne seit zwei Jahren in Berlin.';

	it('marks an exact line perfect', () => {
		const g = grade(line, line);
		expect(g.band).toBe('perfect');
		expect(g.score).toBe(100);
		expect(g.right).toBe(true);
		expect(g.marks.every((m) => m.state === 'hit')).toBe(true);
	});

	it('is still perfect with the full stop left off, in relaxed mode', () => {
		expect(grade('Ich wohne seit zwei Jahren in Berlin', line).band).toBe('perfect');
	});

	it('calls a one-word typo close, and counts it right', () => {
		const g = grade('Ich wohne seit zwei Jahren in Berln.', line);
		expect(g.band).toBe('close');
		expect(g.score).toBeGreaterThanOrEqual(CLOSE_MARK);
		expect(g.right).toBe(true);
		expect(g.marks.find((m) => m.target === 'Berlin')?.state).toBe('slip');
	});

	it('calls half the words partial, and counts it wrong', () => {
		const g = grade('Ich wohne seit Berlin', line);
		expect(g.band).toBe('partial');
		expect(g.score).toBeGreaterThanOrEqual(PARTIAL_MARK);
		expect(g.score).toBeLessThan(CLOSE_MARK);
		expect(g.right).toBe(false);
	});

	it('calls a wholly different line off', () => {
		const g = grade('Guten Morgen', line);
		expect(g.band).toBe('off');
		expect(g.score).toBeLessThan(PARTIAL_MARK);
	});

	it('scores an empty answer at zero', () => {
		const g = grade('', line);
		expect(g.score).toBe(0);
		expect(g.band).toBe('off');
		expect(g.marks.every((m) => m.state === 'miss')).toBe(true);
	});

	it('aligns around a missing word instead of shifting everything after it', () => {
		// "seit" dropped: every other word still has to land on its own word.
		const g = grade('Ich wohne zwei Jahren in Berlin.', line);
		expect(g.marks.find((m) => m.target === 'seit')?.state).toBe('miss');
		expect(g.marks.filter((m) => m.state === 'hit').length).toBe(6);
		expect(g.band).toBe('close');
	});

	it('names the words that were invented', () => {
		const g = grade('Ich wohne seit zwei Jahren in Berlin heute morgen.', line);
		const extras = g.marks.filter((m) => m.state === 'extra').map((m) => m.typed);
		expect(extras).toEqual(['heute', 'morgen']);
		expect(g.score).toBeLessThan(100);
	});

	it('forgives a dropped umlaut in relaxed mode', () => {
		expect(grade('Ich hore Musik', 'Ich höre Musik.').band).toBe('perfect');
	});

	it('counts a dropped umlaut as a slip where the quiz insists on it', () => {
		const g = grade('Ich hore Musik.', 'Ich höre Musik.', true, true);
		expect(g.band).toBe('close');
		expect(g.right).toBe(true);
		expect(g.marks.find((m) => m.target === 'höre')?.state).toBe('slip');
	});

	it('never reads 100 without an exact match', () => {
		// Every word in place, only the full stop missing, with the forgiving
		// setting off — so the line is not the line, however close it reads.
		const g = grade('Ich wohne seit zwei Jahren in Berlin', line, false);
		expect(g.score).toBe(99);
		expect(g.band).toBe('close');
	});

	it('drops a short line below close for a single wrong word', () => {
		const g = grade('Ich bin hier', 'Ich bin da');
		expect(g.band).toBe('partial');
		expect(g.marks.find((m) => m.target === 'da')?.state).toBe('wrong');
	});
});

describe('gap dictation', () => {
	it('splits punctuation off the words', () => {
		expect(lineTokens('„Hallo“, sagt er.')).toEqual([
			{ pre: '„', word: 'Hallo', post: '“,' },
			{ pre: '', word: 'sagt', post: '' },
			{ pre: '', word: 'er', post: '.' }
		]);
	});
	it('gaps one word in a short line, two apart in a longer one, the same every time', () => {
		expect(dictationGaps('Ich heiße Anna.')).toHaveLength(1);
		const long = 'Um halb acht frühstücke ich mit meiner Familie.';
		const gaps = dictationGaps(long);
		expect(gaps).toHaveLength(2);
		expect(Math.abs(gaps[0] - gaps[1])).toBeGreaterThan(1);
		expect(dictationGaps(long)).toEqual(gaps);
		expect(gaps).toContain(lineTokens(long).findIndex((t) => t.word === 'frühstücke'));
	});
	it('grades only the gaps', () => {
		const line = 'Um halb acht frühstücke ich mit meiner Familie.';
		const gaps = dictationGaps(line);
		const words = gaps.map((g) => lineTokens(line)[g].word);
		expect(gradeGaps(line, gaps, words, true).right).toBe(true);
		const wrong = gradeGaps(line, gaps, ['xxx', 'yyy'], true);
		expect(wrong.right).toBe(false);
		expect(wrong.marks).toHaveLength(lineTokens(line).length);
		expect(wrong.marks.filter((m) => m.state === 'hit')).toHaveLength(lineTokens(line).length - 2);
	});

	it('grades each gap on its own: a typo is a slip, not a miss', () => {
		const line = 'Am Samstag frühstücke ich mit meiner Familie.';
		const gaps = dictationGaps(line);
		const words = gaps.map((g) => lineTokens(line)[g].word);
		const slipped = words.map((w, i) => (i === 0 ? w.slice(0, -2) + 'ek' : w));
		const g = gradeGaps(line, gaps, slipped, true);
		expect(g.right).toBe(true);
		expect(g.band).toBe('close');
		expect(g.marks[gaps[0]].state).toBe('slip');
	});

	it('a second word typed into a gap makes that gap wrong, and the marks say so', () => {
		const line = 'Am Samstag frühstücke ich mit meiner Familie.';
		const gaps = dictationGaps(line);
		const words = gaps.map((g) => lineTokens(line)[g].word);
		const g = gradeGaps(line, gaps, [words[0] + ' ich', ...words.slice(1)], true);
		expect(g.right).toBe(false);
		expect(g.marks[gaps[0]].state).toBe('wrong');
	});

	it('an empty gap is a miss even when the other gap is right', () => {
		const line = 'Am Samstag frühstücke ich mit meiner Familie.';
		const gaps = dictationGaps(line);
		const words = gaps.map((g) => lineTokens(line)[g].word);
		const g = gradeGaps(line, gaps, ['', words[1]], true);
		expect(g.right).toBe(false);
		expect(g.marks[gaps[0]].state).toBe('miss');
		expect(g.marks[gaps[1]].state).toBe('hit');
	});
});
