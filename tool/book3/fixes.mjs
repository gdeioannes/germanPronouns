// Corrections to the book's own text (assets/content/book2/de_cert_a1/a1_1.json), found by the review rounds.
// They are applied to the text in memory only: the content file is not changed. Each pair is [text as it stands, corrected text];
// when the design is ported to the real book, this list is the change list for the content file.
export const FIXES = [
	// chapter 1
	['"title": "Richtig oder falsch?"', '"title": "Was steht im Text?"'],
	['"title": "Wer ist das?",', '"title": "Welche Frage passt?",'],
	['The verb gives it away: sie *ist* (she is), sie *sind* (they are), Sie *sind* (you are).', 'The verb shows she from they: sie *ist* (she is), sie *sind* (they are). Only the capital S and the situation show the polite you: Sie *sind* (you are).'],
	['"note": "The verb is always in second place."', '"note": "After a question word, the verb is in second place."'],
	['"prompt": "Ich fahre nach Berlin.",\n\t\t\t\t\t\t\t"answer": "Wohin fährst du?"', '"prompt": "Ich spreche Englisch und Deutsch.",\n\t\t\t\t\t\t\t"answer": "Welche Sprachen sprichst du?"'],
	['Scan, listen twice, then do exercise 3 with your eyes closed.', 'Scan, listen twice, then do the listening exercise of this chapter with your eyes closed.'],
	// chapter 2
	['"say": "ines"', '"say": "ines (like “eye-ns”)"'],
	['Chips zwei Euro zehn, Eis zweimal ein Euro zwanzig. Zusammen sechs Euro.', 'Chips zwei Euro zehn, Eis zweimal ein Euro zwanzig. Das macht zusammen sechs Euro.'],
	['Six euros together.', 'That comes to six euros together.'],
	['"de": "Ihr Wechselgeld. Gute Nacht!"', '"de": "Danke! Gute Nacht!"'],
	['Seller: Your change. Good night!', 'Seller: Thanks! Good night!'],
	['"de": "Haben Sie Pfand?",\n\t\t\t\t\t\t"en": "Do you have deposit bottles?"', '"de": "Ist da Pfand drauf?",\n\t\t\t\t\t\t"en": "Is there a deposit on it?"'],
	['A Berlin Späti sells single cigarettes, cold beer and a chat at 3 a.m.', 'A Berlin Späti sells cold beer, snacks and a chat at 3 a.m.'],
	['"before": "Geld:"', '"before": "Geldautomat:"'],
	['"before": "Meine Glückszahl ist"', '"before": "Meine Glückszahl (lucky number) ist"'],
	['wait for “Wir können du sagen” (we can say du)', 'wait for “Wir können uns duzen” (we can say du to each other)'],
	['*Grüß Gott* in Austria.', '*Grüß Gott* in Bavaria and Austria.'],
	['Many flats have no number at all: the name is the address.', 'Many flats have no number at all: the name on the bell is how the post finds the flat.'],
	// chapter 3
	['She has twenty euros, a paper bag and a plan:', 'She has twenty euros and a plan:'],
	['ein Kilo kostet 7,45 Euro.', 'ein Kilo kostet 7,40 Euro.'],
	['Zehn Kirschen? Das ist ein Euro, so. Möchten Sie auch Brot?', 'Zehn Kirschen? Das macht einen Euro. Möchten Sie auch Brot?'],
	['"answer": "tausendzweihundert Euro"', '"answer": "tausendzweihundert Euro (or: zwölfhundert Euro)"'],
	['"answer": "Was kosten die Tomaten?"', '"answer": "Was kosten die Tomaten? (or: Was kostet die Tomate?)"'],
	['"en": "Do you have the exact money?"', '"en": "Do you have it in small change?"'],
	['*Haben Sie es klein?* means “do you have the exact money?”', '*Haben Sie es klein?* means “do you have smaller notes or coins?”'],
	['(the total). The answer always starts with the number.', '(the total). The answer usually ends with the price.'],
	[' No phone? Read the prices in the key once, cover them, and write from memory.', ''],
	['"instruction": "Put the conversation in order: write 1 to 6."', '"instruction": "Put the conversation in order: number the lines from 1 to 6."']
];
