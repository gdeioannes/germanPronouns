// New exercises for the redesigned A1.1 chapters 1–4 (tool/book3/build.mjs).
// Every German word here is taught in its chapter (or an earlier one) before it is asked.
// `at`: the page it prints on (story | doc | a | b | words | end); `pos`: its place among that page's exercises.
// Kinds beyond the book's own (write, match, tags, circle, sort, gaps):
//   order     number the lines of a talk            { lines: [in the right order] }
//   build     word tiles to put in order            { items: [{ tiles: [...], answer }] }
//   grid      a table with empty cells              { head, rows: [[cell | {a: answer}]] }
//   odd       cross out the word that does not fit  { items: [{ words, answer }] }
//   scramble  letters to sort into a word           { items: [{ letters, answer }] }
//   cross     crossword, a picture or a cue per word{ words: [{ de, image } | { de, cue }] }
//   search    word search                           { words: [...] , size }
//   label     the opener photo, numbers for words   { count }
//   bank      a text with gaps and a word box       { bank: [...], text: 'Ich {1} Max.' , answers }
//   form      read, then fill in the card           { text, fields: [{ label, answer }], own }
//   receipt   prices in words → the till receipt    { rows: [{ item, words, answer }], total }
//   series    what comes next                       { items: [{ seq: [...], answer }] }
//   draw      draw what the sentences say           { sentences: [...] }

export const EXTRA = {
	hallo: [
		{ at: 'story', kind: 'order', title: 'Ein neues Gespräch', instruction: 'Paul and Ana meet. Number the lines from 1 to 6. (Ich auch! = Me too!)',
			lines: ['Hallo! Ich heiße Paul. Und du?', 'Ich bin Ana. Woher kommst du?', 'Ich komme aus England. Und du?', 'Aus Spanien. Wo wohnst du?', 'In Berlin. Ich bin Student.', 'Ich auch! Was studierst du?'] },
		{ at: 'rule1', kind: 'grid', title: 'Drei Verben', instruction: 'Fill in the table. The endings are the same for all three.',
			head: ['', 'heißen', 'kommen', 'wohnen'],
			rows: [['ich', 'heiße', { a: 'komme' }, { a: 'wohne' }], ['du', { a: 'heißt' }, 'kommst', { a: 'wohnst' }], ['er · sie', { a: 'heißt' }, { a: 'kommt' }, 'wohnt'], ['Sie', 'heißen', { a: 'kommen' }, { a: 'wohnen' }]] },
		{ at: 'a', pos: 3, kind: 'build', title: 'Sätze bauen', instruction: 'Put the words in order. Start with the capital letter.',
			items: [
				{ tiles: ['kommst', 'Woher', 'du', '?'], answer: 'Woher kommst du?' },
				{ tiles: ['in', 'wohne', 'Ich', 'Berlin', '.'], answer: 'Ich wohne in Berlin.' },
				{ tiles: ['Sie', 'heißen', 'Wie', '?'], answer: 'Wie heißen Sie?' },
				{ tiles: ['Studentin', 'du', 'Bist', '?'], answer: 'Bist du Studentin?' },
				{ tiles: ['aus', 'Lena', 'Wien', 'kommt', '.'], answer: 'Lena kommt aus Wien.' }
			] },
		{ at: 'a', pos: 6, kind: 'bank', title: 'Max schreibt', instruction: 'Write each word from the box in its gap.',
			bank: ['heiße', 'komme', 'wohne', 'spreche', 'bin', 'bist'],
			text: 'Hallo! Ich {1} Max. Ich {2} aus England und {3} in München. Ich {4} Englisch und Deutsch. Ich {5} Student. {6} du auch Student?',
			answers: ['heiße', 'komme', 'wohne', 'spreche', 'bin', 'Bist'] },
		{ at: 'doc', kind: 'form', title: 'Steckbrief', instruction: 'Read about Tom and fill in his card. Then fill in your own.',
			text: 'Das ist Tom. Er kommt aus Kanada. Er wohnt in Wien. Er spricht Englisch und Deutsch.',
			fields: [{ label: 'Name', answer: 'Tom' }, { label: 'Land', answer: 'Kanada' }, { label: 'Stadt', answer: 'Wien' }, { label: 'Sprachen', answer: 'Englisch, Deutsch' }], own: 'Ich' },
		{ at: 'b', pos: 3, kind: 'odd', title: 'Was passt nicht?', instruction: 'One word in each row does not belong. Cross it out.',
			items: [
				{ words: ['der Kaffee', 'der Tee', 'das Bier', 'der Stuhl'], answer: 'der Stuhl' },
				{ words: ['der Mann', 'die Frau', 'der Baum', 'der Freund'], answer: 'der Baum' },
				{ words: ['wer', 'wo', 'was', 'und'], answer: 'und' },
				{ words: ['das Café', 'die Kneipe', 'der Späti', 'der Hund'], answer: 'der Hund' },
				{ words: ['ich', 'du', 'wir', 'aus'], answer: 'aus' }
			] },
		{ at: 'b', pos: 9, kind: 'label', title: 'Im Kiez', instruction: 'The photo from the first page of the chapter. Write the word for each number, with der, die or das.', count: 8 },
		{ at: 'words', kind: 'cross', title: 'Kreuzworträtsel', instruction: 'Each picture is a word of this chapter. Write it in the grid, without der, die, das.',
			words: [{ de: 'Stuhl', image: 'stuhl' }, { de: 'Tisch', image: 'tisch' }, { de: 'Baum', image: 'cpd_baum' }, { de: 'Haus', image: 'haus' }, { de: 'Hund', image: 'hund' }, { de: 'Kaffee', image: 'cpd_kaffee' }, { de: 'Frau', image: 'frau' }, { de: 'Mann', image: 'mann' }, { de: 'Fenster', image: 'cpd_fenster' }, { de: 'Zeitung', image: 'cpd_zeitung' }, { de: 'Handy', image: 'handy' }, { de: 'Wasser', image: 'cpd_wasser' }, { de: 'Bier', image: 'bier' }, { de: 'Tee', image: 'tee' }] }
	],
	zahlen: [
		{ at: 'story', kind: 'order', title: 'Im Späti', instruction: 'A customer buys a cola. Number the lines from 1 to 6.',
			lines: ['Guten Abend! Eine Cola, bitte.', 'Eine Cola. Sonst noch etwas?', 'Ja, Chips, bitte. Was kostet das zusammen?', 'Drei Euro neunzig.', 'Hier, vier Euro.', 'Danke. Ihr Wechselgeld: zehn Cent. Gute Nacht!'] },
		{ at: 'rule1', kind: 'series', title: 'Wie geht es weiter?', instruction: 'Find the pattern and write the next number, in words.',
			items: [
				{ seq: ['zwei', 'vier', 'sechs'], answer: 'acht' },
				{ seq: ['fünf', 'zehn', 'fünfzehn'], answer: 'zwanzig' },
				{ seq: ['zehn', 'zwanzig', 'dreißig'], answer: 'vierzig' },
				{ seq: ['eins', 'drei', 'fünf'], answer: 'sieben' },
				{ seq: ['hundert', 'neunzig', 'achtzig'], answer: 'siebzig' },
				{ seq: ['elf', 'zweiundzwanzig', 'dreiunddreißig'], answer: 'vierundvierzig' }
			] },
		{ at: 'rule2', kind: 'receipt', title: 'Der Kassenbon', instruction: 'The seller says the prices. Write them on the receipt in numbers, then add them up.',
			rows: [
				{ item: 'Wasser', words: 'ein Euro fünfzig', answer: '1,50' },
				{ item: 'Chips', words: 'zwei Euro zehn', answer: '2,10' },
				{ item: 'Eis', words: 'ein Euro zwanzig', answer: '1,20' },
				{ item: 'Schokolade', words: 'neunundneunzig Cent', answer: '0,99' },
				{ item: 'Zeitung', words: 'zwei Euro achtzig', answer: '2,80' }
			], total: '8,59' },
		{ at: 'b', pos: 1, kind: 'build', title: 'Sätze bauen', instruction: 'Put the words in order. Start with the capital letter.',
			items: [
				{ tiles: ['kostet', 'Was', 'das', '?'], answer: 'Was kostet das?' },
				{ tiles: ['Euro', 'Das', 'sechs', 'macht', '.'], answer: 'Das macht sechs Euro.' },
				{ tiles: ['deine', 'ist', 'Wie', 'Telefonnummer', '?'], answer: 'Wie ist deine Telefonnummer?' },
				{ tiles: ['du', 'alt', 'Wie', 'bist', '?'], answer: 'Wie alt bist du?' },
				{ tiles: ['das', 'kostet', 'Was', 'Eis', '?'], answer: 'Was kostet das Eis?' }
			] },
		{ at: 'b', pos: 3, kind: 'odd', title: 'Was passt nicht?', instruction: 'One word in each row does not belong. Cross it out.',
			items: [
				{ words: ['der Euro', 'der Cent', 'die Münze', 'die Flasche'], answer: 'die Flasche' },
				{ words: ['die Cola', 'der Saft', 'das Wasser', 'der Schein'], answer: 'der Schein' },
				{ words: ['dreißig', 'vierzig', 'fünfzehn', 'sechzig'], answer: 'fünfzehn' },
				{ words: ['zwei', 'vier', 'sieben', 'acht'], answer: 'sieben' }
			] },
		{ at: 'b', pos: 9, kind: 'label', title: 'Vor dem Späti', instruction: 'The photo from the first page of the chapter. Write the word for each number, with der, die or das.', count: 8 },
		{ at: 'words', kind: 'cross', title: 'Zahlen-Rätsel', instruction: 'Write each number as a word in the grid.',
			words: [{ de: 'drei', cue: '3' }, { de: 'acht', cue: '8' }, { de: 'elf', cue: '11' }, { de: 'zwölf', cue: '12' }, { de: 'sieben', cue: '7' }, { de: 'zwanzig', cue: '20' }, { de: 'hundert', cue: '100' }, { de: 'neun', cue: '9' }, { de: 'vier', cue: '4' }, { de: 'sechs', cue: '6' }, { de: 'zehn', cue: '10' }, { de: 'eins', cue: '1' }, { de: 'null', cue: '0' }, { de: 'vierzig', cue: '40' }] },
		{ at: 'b', pos: 5, kind: 'search', title: 'Wortsuche', instruction: 'Ten things from the Späti are hidden here, across and down. Circle them and write each one with der, die or das.', size: 11,
			words: ['Flasche', 'Pfand', 'Cola', 'Saft', 'Bier', 'Wein', 'Chips', 'Geld', 'Kasse', 'Karte'],
			answers: ['die Flasche', 'das Pfand', 'die Cola', 'der Saft', 'das Bier', 'der Wein', 'die Chips', 'das Geld', 'die Kasse', 'die Karte'] }
	],
	markt: [
		{ at: 'story', kind: 'order', title: 'Am Gemüsestand', instruction: 'A customer buys tomatoes. Number the lines from 1 to 7.',
			lines: ['Guten Morgen! Was möchten Sie?', 'Ich möchte Tomaten, bitte. Was kostet ein Kilo?', 'Ein Kilo kostet drei Euro.', 'Gut, ein Kilo, bitte.', 'Sonst noch etwas?', 'Nein, das ist alles, danke.', 'Das macht drei Euro.'] },
		{ at: 'rule2', kind: 'grid', title: 'möchte: die Tabelle', instruction: 'Fill in the table.',
			head: ['ich', 'du', 'er · sie', 'wir', 'ihr', 'sie · Sie'],
			rows: [['möchte', { a: 'möchtest' }, { a: 'möchte' }, { a: 'möchten' }, { a: 'möchtet' }, { a: 'möchten' }]] },
		{ at: 'a', pos: 3, kind: 'grid', title: 'Eins, viele', instruction: 'Write the plural. Every plural takes die.',
			head: ['one', 'many', 'one', 'many'],
			rows: [['der Apfel', { a: 'die Äpfel' }, 'das Ei', { a: 'die Eier' }], ['die Tomate', { a: 'die Tomaten' }, 'das Brot', { a: 'die Brote' }], ['die Kartoffel', { a: 'die Kartoffeln' }, 'die Wurst', { a: 'die Würste' }]] },
		{ at: 'a', pos: 6, kind: 'scramble', title: 'Buchstabensalat', instruction: 'Sort the letters into a word from the market. Write it with der, die or das.',
			items: [{ letters: 'LAPFE', answer: 'der Apfel' }, { letters: 'NBANAE', answer: 'die Banane' }, { letters: 'TORB', answer: 'das Brot' }, { letters: 'SKÄE', answer: 'der Käse' }, { letters: 'MLCIH', answer: 'die Milch' }, { letters: 'GRKUE', answer: 'die Gurke' }] },
		{ at: 'b', pos: 1, kind: 'bank', title: 'Maya auf dem Markt', instruction: 'Write each word from the box in its gap.',
			bank: ['Cent', 'kostet', 'möchte', 'nur', 'teuer'],
			text: 'Maya ist auf dem Markt. Sie {1} Äpfel und Kirschen. Ein Kilo Äpfel {2} zwei Euro neunzig. Die Kirschen sind {3} heute. Maya kauft {4} zehn Kirschen. Die Tüte kostet zehn {5}.',
			answers: ['möchte', 'kostet', 'teuer', 'nur', 'Cent'] },
		{ at: 'b', pos: 3, kind: 'odd', title: 'Was passt nicht?', instruction: 'One word in each row does not belong. Cross it out.',
			items: [
				{ words: ['der Apfel', 'die Banane', 'die Birne', 'die Zwiebel'], answer: 'die Zwiebel' },
				{ words: ['die Tomate', 'die Gurke', 'die Karotte', 'die Kirsche'], answer: 'die Kirsche' },
				{ words: ['das Kilo', 'das Pfund', 'das Gramm', 'der Korb'], answer: 'der Korb' },
				{ words: ['die Milch', 'der Käse', 'das Ei', 'die Tüte'], answer: 'die Tüte' }
			] },
		{ at: 'b', pos: 5, kind: 'build', title: 'Sätze bauen', instruction: 'Put the words in order. Start with the capital letter.',
			items: [
				{ tiles: ['möchte', 'Kilo', 'Ich', 'ein', 'Äpfel', '.'], answer: 'Ich möchte ein Kilo Äpfel.' },
				{ tiles: ['kostet', 'Kilo', 'Was', 'ein', '?'], answer: 'Was kostet ein Kilo?' },
				{ tiles: ['Brot', 'Sie', 'Möchten', 'auch', '?'], answer: 'Möchten Sie auch Brot?' },
				{ tiles: ['teuer', 'Die', 'sind', 'Kirschen', '.'], answer: 'Die Kirschen sind teuer.' }
			] },
		{ at: 'b', pos: 12, kind: 'label', title: 'Am Viktualienmarkt', instruction: 'The photo from the first page of the chapter. Write the word for each number, with der, die or das.', count: 8 },
		{ at: 'words', kind: 'cross', title: 'Kreuzworträtsel', instruction: 'Each picture is a word of this chapter. Write it in the grid, without der, die, das.',
			words: [{ de: 'Apfel', image: 'apfel' }, { de: 'Banane', image: 'banane' }, { de: 'Birne', image: 'birne' }, { de: 'Tomate', image: 'tomate' }, { de: 'Gurke', image: 'gurke' }, { de: 'Brot', image: 'cp_markt_brot' }, { de: 'Brezel', image: 'brezel' }, { de: 'Wurst', image: 'wurst' }, { de: 'Milch', image: 'cpd_milch' }, { de: 'Korb', image: 'cpd_korb' }, { de: 'Zitrone', image: 'zitrone' }, { de: 'Karotte', image: 'karotte' }, { de: 'Zwiebel', image: 'zwiebel' }, { de: 'Kirsche', image: 'kirsche' }] }
	],
	wohnung: [
		{ at: 'story', kind: 'form', title: 'Die Wohnungsanzeige', instruction: 'Read the advert and fill in the card.',
			text: 'Wohnung in Berlin: zwei Zimmer, Küche, Bad, Balkon. Vierter Stock, kein Aufzug. Die Wohnung ist hell und ruhig. Miete: 600 Euro.', frame: 'ad',
			fields: [{ label: 'Stadt', answer: 'Berlin' }, { label: 'Zimmer', answer: '2 (zwei)' }, { label: 'Balkon: ja / nein', answer: 'ja' }, { label: 'Aufzug: ja / nein', answer: 'nein' }, { label: 'Miete', answer: '600 Euro' }] },
		{ at: 'a', pos: 2, kind: 'grid', title: 'der, ein, kein', instruction: 'Fill in the table.',
			head: ['the', 'a', 'not a'],
			rows: [['der Tisch', 'ein Tisch', { a: 'kein Tisch' }], ['die Lampe', { a: 'eine Lampe' }, { a: 'keine Lampe' }], ['das Buch', { a: 'ein Buch' }, 'kein Buch'], ['der Stuhl', { a: 'ein Stuhl' }, { a: 'kein Stuhl' }], ['die Tür', { a: 'eine Tür' }, { a: 'keine Tür' }], ['das Fenster', { a: 'ein Fenster' }, { a: 'kein Fenster' }]] },
		{ at: 'a', pos: 5, kind: 'draw', title: 'Zeichne das Zimmer', instruction: 'Read the sentences and draw the things into the room.',
			sentences: ['Die Lampe ist auf dem Tisch.', 'Die Katze ist unter dem Tisch.', 'Der Stuhl ist neben dem Tisch.', 'Das Bild ist an der Wand.', 'Das Buch ist auf dem Stuhl.'] },
		{ at: 'b', pos: 1, kind: 'build', title: 'Sätze bauen', instruction: 'Put the words in order. Start with the capital letter.',
			items: [
				{ tiles: ['ist', 'die', 'Wo', 'Katze', '?'], answer: 'Wo ist die Katze?' },
				{ tiles: ['unter', 'Sie', 'dem', 'ist', 'Sofa', '.'], answer: 'Sie ist unter dem Sofa.' },
				{ tiles: ['drei', 'Die', 'hat', 'Wohnung', 'Zimmer', '.'], answer: 'Die Wohnung hat drei Zimmer.' },
				{ tiles: ['kein', 'Das', 'Ofen', 'ist', '.'], answer: 'Das ist kein Ofen.' }
			] },
		{ at: 'b', pos: 3, kind: 'odd', title: 'Was passt nicht?', instruction: 'One word in each row does not belong. Cross it out.',
			items: [
				{ words: ['die Küche', 'das Bad', 'der Flur', 'das Sofa'], answer: 'das Sofa' },
				{ words: ['der Tisch', 'der Stuhl', 'das Bett', 'der Balkon'], answer: 'der Balkon' },
				{ words: ['auf', 'unter', 'neben', 'aber'], answer: 'aber' },
				{ words: ['groß', 'klein', 'alt', 'der Keller'], answer: 'der Keller' }
			] },
		{ at: 'b', pos: 9, kind: 'label', title: 'Vor dem Haus', instruction: 'The photo from the first page of the chapter. Write the word for each number, with der, die or das.', count: 8 },
		{ at: 'words', kind: 'cross', title: 'Kreuzworträtsel', instruction: 'Each picture is a word of this chapter. Write it in the grid, without der, die, das.',
			words: [{ de: 'Tisch', image: 'tisch' }, { de: 'Stuhl', image: 'stuhl' }, { de: 'Sofa', image: 'sofa' }, { de: 'Bett', image: 'bett' }, { de: 'Schrank', image: 'schrank' }, { de: 'Regal', image: 'regal' }, { de: 'Lampe', image: 'lampe' }, { de: 'Teppich', image: 'teppich' }, { de: 'Bild', image: 'bild' }, { de: 'Balkon', image: 'balkon' }, { de: 'Keller', image: 'keller' }, { de: 'Treppe', image: 'treppe' }, { de: 'Ofen', image: 'ofen' }, { de: 'Pflanze', image: 'pflanze' }] }
	]
};

/** The book's own practice exercises (by index) that move next to the rule they practise; the rest stay on the practice pages. */
export const PLACE = {
	hallo: { rule1: [0, 3], rule2: [4, 5, 6] },
	zahlen: { rule1: [0, 1, 4], rule2: [2, 3, 6] },
	markt: { rule1: [0, 7], rule2: [1, 2] },
	wohnung: { rule1: [0, 1, 2], rule2: [3, 4, 5] }
};

// Second batch: a short text in a chat frame with right/wrong statements (more reading per chapter),
// English → German, find the mistake, and speaking prompts that end at the app's tutor.
//   chat  { me, lines: [{ who, de }], items: [{ de, answer: true|false }] }
//   say   { items: [{ cue, answer }] }   the answer is one way to say it, for the key
const R = true, Fa = false;
EXTRA.hallo.push(
	{ at: 'b', pos: 2, kind: 'chat', title: 'Eine Nachricht von Lena', instruction: 'Read the chat. Then tick: richtig (R) or falsch (F)?', me: 'Maya',
		lines: [{ who: 'Lena', de: 'Hallo Maya! Wie geht’s?' }, { who: 'Maya', de: 'Gut, danke! Und dir?' }, { who: 'Lena', de: 'Auch gut. Ich bin in Kreuzberg. Paul ist auch hier. Er kommt aus England.' }, { who: 'Maya', de: 'Spricht er Deutsch?' }, { who: 'Lena', de: 'Ja, er spricht gut Deutsch. Kommst du auch?' }, { who: 'Maya', de: 'Ja! Tschüss!' }],
		items: [{ de: 'Lena ist in Kreuzberg.', answer: R }, { de: 'Paul kommt aus Kanada.', answer: Fa }, { de: 'Paul spricht Deutsch.', answer: R }, { de: 'Maya sagt Nein.', answer: Fa }] },
	{ at: 'a', pos: 4, kind: 'write', notGerman: true, cols: 1, title: 'Auf Deutsch, bitte', instruction: 'Say it in German. Write the whole sentence.',
		items: [{ prompt: 'My name is Anna.', answer: 'Ich heiße Anna.' }, { prompt: 'Where do you live? (a friend)', answer: 'Wo wohnst du?' }, { prompt: 'I come from Canada.', answer: 'Ich komme aus Kanada.' }, { prompt: 'What is your name? (polite)', answer: 'Wie heißen Sie?' }, { prompt: 'I speak English.', answer: 'Ich spreche Englisch.' }] },
	{ at: 'b', pos: 5, kind: 'write', cols: 1, title: 'Finde den Fehler', instruction: 'Each sentence has one mistake, in the verb or in the word order. Keep du and Sie as they are, and write it correctly.',
		items: [{ prompt: 'Ich heißt Paul.', answer: 'Ich heiße Paul.' }, { prompt: 'Woher kommst Sie?', answer: 'Woher kommen Sie?' }, { prompt: 'Wo du wohnst?', answer: 'Wo wohnst du?' }, { prompt: 'Er kommen aus England.', answer: 'Er kommt aus England.' }] },
	{ at: 'end', kind: 'say', title: 'Sag es laut', instruction: 'Say each one aloud, three times. Tick a circle each time.',
		items: [{ cue: 'Say hello and your name.', answer: 'Hallo! Ich heiße …' }, { cue: 'Say where you come from.', answer: 'Ich komme aus …' }, { cue: 'Say where you live.', answer: 'Ich wohne in …' }, { cue: 'Ask a friend their name.', answer: 'Wie heißt du?' }, { cue: 'Ask a stranger where they are from.', answer: 'Woher kommen Sie?' }] }
);
EXTRA.zahlen.push(
	{ at: 'b', pos: 2, kind: 'chat', title: 'Eis im Späti', instruction: 'Read the chat (bezahlen = to pay, heute = today, morgen = tomorrow). Then tick: richtig (R) or falsch (F)?', me: 'Maya',
		lines: [{ who: 'Lena', de: 'Maya, der Späti hat Eis! Ein Eis kostet nur ein Euro zwanzig.' }, { who: 'Maya', de: 'Super! Und was kostet eine Cola?' }, { who: 'Lena', de: 'Zwei Euro. Plus Pfand: fünfundzwanzig Cent.' }, { who: 'Maya', de: 'Zwei Eis und eine Cola, bitte!' }, { who: 'Lena', de: 'Gut. Das macht zusammen vier Euro fünfundsechzig. Ich bezahle heute.' }, { who: 'Maya', de: 'Danke! Ich bezahle morgen.' }],
		items: [{ de: 'Ein Eis kostet 1,20 €.', answer: R }, { de: 'Eine Cola kostet drei Euro.', answer: Fa }, { de: 'Das Pfand ist 25 Cent.', answer: R }, { de: 'Maya bezahlt heute.', answer: Fa }] },
	{ at: 'a', pos: 2, kind: 'write', notGerman: true, cols: 1, title: 'Auf Deutsch, bitte', instruction: 'Say it in German. Write the whole sentence.',
		items: [{ prompt: 'How much is that?', answer: 'Was kostet das?' }, { prompt: 'That comes to six euros.', answer: 'Das macht sechs Euro.' }, { prompt: 'How old are you? (a friend)', answer: 'Wie alt bist du?' }, { prompt: 'I am twenty years old.', answer: 'Ich bin zwanzig Jahre alt.' }, { prompt: 'What is your phone number? (a friend)', answer: 'Wie ist deine Telefonnummer?' }] },
	{ at: 'b', pos: 4, kind: 'write', cols: 1, title: 'Finde den Fehler', instruction: 'Five famous traps. Write each number or price correctly.',
		items: [{ prompt: '21 = zwanzigundeins', answer: 'einundzwanzig' }, { prompt: '16 = sechszehn', answer: 'sechzehn' }, { prompt: '30 = dreizig', answer: 'dreißig' }, { prompt: '17 = siebenzehn', answer: 'siebzehn' }, { prompt: '1,50 € = eins Euro fünfzig', answer: 'ein Euro fünfzig' }] },
	{ at: 'end', kind: 'say', title: 'Sag es laut', instruction: 'Say each one aloud, three times. Tick a circle each time.',
		items: [{ cue: 'Count from 0 to 20.', answer: 'null, eins, zwei, … zwanzig' }, { cue: 'Say your phone number, digit by digit.', answer: 'null – eins – sieben – …' }, { cue: 'Say how old you are.', answer: 'Ich bin … Jahre alt.' }, { cue: 'Say these prices: 2,50 € · 0,80 € · 12,99 €', answer: 'zwei Euro fünfzig · achtzig Cent · zwölf Euro neunundneunzig' }, { cue: 'Ask what something costs.', answer: 'Was kostet das?' }] }
);
EXTRA.markt.push(
	{ at: 'b', pos: 2, kind: 'chat', title: 'Lena schreibt', instruction: 'Read the chat (brauchen = to need). Then tick: richtig (R) or falsch (F)?', me: 'Maya',
		lines: [{ who: 'Lena', de: 'Maya, bist du auf dem Markt? Ich brauche Tomaten!' }, { who: 'Maya', de: 'Ja! Wie viele Tomaten?' }, { who: 'Lena', de: 'Ein Kilo, bitte. Und sechs Eier.' }, { who: 'Maya', de: 'Die Eier sind teuer: zehn Stück kosten vier Euro.' }, { who: 'Lena', de: 'Hm. Dann nur Tomaten. Und Brot?' }, { who: 'Maya', de: 'Das Brot ist frisch. Ich kaufe ein Brot und ein Kilo Tomaten.' }],
		items: [{ de: 'Lena braucht Tomaten.', answer: R }, { de: 'Lena möchte zehn Eier.', answer: Fa }, { de: 'Die Eier sind billig.', answer: Fa }, { de: 'Maya kauft Brot und Tomaten.', answer: R }] },
	{ at: 'end', kind: 'say', title: 'Sag es laut', instruction: 'Say each one aloud, three times. Tick a circle each time.',
		items: [{ cue: 'Ask the price of a kilo of apples.', answer: 'Was kostet ein Kilo Äpfel?' }, { cue: 'Order a kilo of tomatoes and six eggs.', answer: 'Ich möchte ein Kilo Tomaten und sechs Eier.' }, { cue: 'Say the total: 4,20 €.', answer: 'Das macht vier Euro zwanzig.' }, { cue: 'Say that you would like to pay.', answer: 'Ich möchte bezahlen.' }, { cue: 'Say: that is all, thank you.', answer: 'Das ist alles, danke.' }] }
);
EXTRA.wohnung.push(
	{ at: 'b', pos: 2, kind: 'chat', title: 'Maya sucht eine Wohnung', instruction: 'Read the chat. Then tick: richtig (R) or falsch (F)?', me: 'Maya',
		lines: [{ who: 'Maya', de: 'Lena, ich suche eine Wohnung. Hier ist eine: zwei Zimmer, Küche, Bad.' }, { who: 'Lena', de: 'Ist die Wohnung groß?' }, { who: 'Maya', de: 'Nein, klein. Aber sie ist hell und ruhig.' }, { who: 'Lena', de: 'Und der Balkon?' }, { who: 'Maya', de: 'Kein Balkon. Aber der Hof ist schön.' }, { who: 'Lena', de: 'Was kostet die Wohnung?' }, { who: 'Maya', de: 'Siebenhundert Euro.' }, { who: 'Lena', de: 'Das ist teuer!' }],
		items: [{ de: 'Die Wohnung hat zwei Zimmer.', answer: R }, { de: 'Die Wohnung ist groß.', answer: Fa }, { de: 'Der Hof ist schön.', answer: R }, { de: 'Die Wohnung kostet 600 Euro.', answer: Fa }] },
	{ at: 'a', pos: 3, kind: 'write', notGerman: true, cols: 1, title: 'Auf Deutsch, bitte', instruction: 'Say it in German. Write the whole sentence.',
		items: [{ prompt: 'Where is the key?', answer: 'Wo ist der Schlüssel?' }, { prompt: 'The lamp is on the table.', answer: 'Die Lampe ist auf dem Tisch.' }, { prompt: 'That is not a sofa.', answer: 'Das ist kein Sofa.' }, { prompt: 'The flat has two rooms.', answer: 'Die Wohnung hat zwei Zimmer.' }, { prompt: 'The cat is under the bed.', answer: 'Die Katze ist unter dem Bett.' }] },
	{ at: 'b', pos: 4, kind: 'write', cols: 1, title: 'Finde den Fehler', instruction: 'Each line has one mistake. Write it correctly.',
		items: [{ prompt: 'der Lampe', answer: 'die Lampe' }, { prompt: 'ein Tür', answer: 'eine Tür' }, { prompt: 'zwei Tisch', answer: 'zwei Tische' }, { prompt: 'Die Katze ist unter der Sofa.', answer: 'Die Katze ist unter dem Sofa.' }, { prompt: 'Das ist kein Küche.', answer: 'Das ist keine Küche.' }] },
	{ at: 'end', kind: 'say', title: 'Sag es laut', instruction: 'Say each one aloud, three times. Tick a circle each time.',
		items: [{ cue: 'Name five things in your room, with der, die or das.', answer: 'der Tisch, die Lampe, das Bett …' }, { cue: 'Say how many rooms your flat has.', answer: 'Die Wohnung hat … Zimmer.' }, { cue: 'Say where your phone is right now.', answer: 'Das Handy ist auf dem Tisch.' }, { cue: 'Say what your flat is like.', answer: 'Die Wohnung ist klein und hell.' }, { cue: 'Ask where the bathroom is.', answer: 'Wo ist das Bad?' }] }
);

// Third batch: a short message to write back after each chat (guided writing with a model in the key).
EXTRA.hallo.push({ at: 'b', pos: 3, kind: 'gaps', noEg: true, title: 'Antworte Lena', instruction: 'Lena asks: Wo bist du? Kommst du auch? Write three short sentences back.', model: 'Hallo Lena! Ich bin in Mitte. Ich komme auch. Tschüss!', items: [{ before: 'Hallo Lena! Ich bin in' }, { before: 'Ich' }, { before: '' }] });
EXTRA.zahlen.push({ at: 'b', pos: 3, kind: 'gaps', noEg: true, title: 'Du bist im Späti', instruction: 'Now you are at the counter. Order two things and ask what they cost together.', model: 'Guten Abend! Eine Cola und Chips, bitte. Was kostet das zusammen?', items: [{ before: 'Guten Abend!' }, { before: '' }, { before: 'Was kostet' }] });
EXTRA.markt.push({ at: 'b', pos: 3, kind: 'gaps', noEg: true, title: 'Dein Einkaufszettel', instruction: 'Maya is at the market. Tell her three things you need, each with an amount.', model: 'Ich brauche ein Kilo Äpfel, sechs Eier und ein Brot. Danke!', items: [{ before: 'Ich brauche', after: ',' }, { before: '', after: '' }, { before: 'und', after: '.' }] });
EXTRA.wohnung.push({ at: 'b', pos: 3, kind: 'gaps', noEg: true, title: 'Und deine Wohnung?', instruction: 'Maya asks: Wie ist deine Wohnung? Answer in three sentences.', model: 'Meine Wohnung hat zwei Zimmer. Sie ist klein, aber hell. Das Bad ist neben der Küche.', items: [{ before: 'Meine Wohnung hat' }, { before: 'Sie ist' }, { before: '' }] });
