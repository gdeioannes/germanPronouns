// The "?" in the top bar: a short explanation of the page you are on, keyed
// by SvelteKit route id. Written for learners: what this screen is, and what
// each part of it does. A page without an entry simply shows no "?". The
// chat and Ja oder Nein? screens have no top bar; they show the same "?" in
// their own header (components/PageHelp).

/** A picture for an item (components/help/HelpVisual). */
export type Visual =
	| 'anatomy'
	| 'swipe'
	| 'mix'
	| 'review'
	| 'surprise'
	| 'contacts-anatomy'
	| 'lifecycle'
	| 'chat-anatomy'
	| 'interest';

export interface HelpTopic {
	/** The panel's title. */
	title: string;
	/** One or two sentences: what this screen is for. */
	intro: string;
	/** Its parts, one short explanation each, with an optional bullet list. */
	items: { title: string; text: string; list?: string[]; visual?: Visual }[];
}

export const PAGE_HELP: Record<string, HelpTopic> = {
	'/course/[courseId]': {
		title: 'How the deck works',
		intro:
			'Your deck is a hand of about twelve exercise cards, picked for you from what you have done, the level you are at and the pace you chose. The top card is the one we suggest next.',
		items: [
			{
				title: 'The deck at a glance',
				text: 'What each part of the screen does:',
				visual: 'anatomy'
			},
			{
				title: 'Swipe right to start, left to skip',
				text: 'Swipe a card right, tap it or press "Let\'s go" to open the exercise. Swipe left or press "Skip" for not now. A skipped card stays away until you have been through the rest of the deck, then it can come back.',
				visual: 'swipe'
			},
			{
				title: 'What the cards say',
				text: '"Continue" is an exercise you started and did not finish; it always comes first. "Learn next" is the next step in order, "Practise" and "Review" bring back what is due again or went less well, and "Something new" is a peek at something you have not tried.'
			},
			{
				title: 'Pace and level',
				text: 'The chip under the title sets how the deck deals. Slow & steady keeps to your level with regular review. Fast learner pushes a level ahead. Adventurous spreads two levels either way. Polish up puts weak spots and due reviews first. You can also pick the level yourself, or leave it on automatic and it follows your progress.'
			},
			{
				title: 'How the deck picks your cards',
				text: 'Every hand mixes three groups. Within each group the strongest candidates are the likeliest, but not certain, so no two hands are the same. The groups are spread through the hand, so a repair card turns up every few cards rather than all at once.',
				list: [
					'Repair: exercises that went less well (about one mistake in five or more), ones you started and left, and finished ones due for review.',
					'New: exercises you have not tried yet, mostly at your level.',
					'Next steps: the next exercise in order, ones that build on what you are good at, and a mix of the rest.'
				]
			},
			{
				title: 'How your pace changes the mix',
				text: 'The same three groups, in different amounts. Slow & steady keeps a balance, Fast learner and Adventurous deal more new cards and reach further up the levels, and Polish up is mostly repair.',
				visual: 'mix'
			},
			{
				title: 'When an exercise comes back',
				text: 'A finished exercise returns for a quick review once enough time has passed. The better it went, the longer it waits. "Shaky" means about one mistake in five or more on your last go.',
				visual: 'review'
			},
			{
				title: 'The progress ring',
				text: 'It shows how much of the current level you have done. Tap it for the full picture, level by level.'
			},
			{
				title: 'Runs and medals',
				text: 'Exercises come in runs of ten, and eight right or better passes the run. Most exercises have three ways to play, shown as a switch above the exercise: an easier one, the usual one and one with no help, where nouns lose their gender colors until you answer. Passing a run on one earns its medal: bronze, silver or gold. Exercises you read, hear, say or write earn their medal by score instead: bronze for a pass, gold for full marks. Once you hold a medal, the bar at the end offers the next one up — "Try for silver", then "Try for gold". A medal is never taken away, and there are no lives. When you check a text with gaps, every gap you missed is listed in its sentence, with the right answer and why, and "Read the corrected text" shows the whole text filled in.'
			},
			{
				title: 'How surprises turn up',
				text: 'Each time the deck deals, it decides once whether a surprise comes, then picks one kind at random from the kinds that have something for you right now. Settings has a switch to turn surprises off.',
				visual: 'surprise',
				list: [
					'Ja oder Nein?: the next themed round.'
				]
			},
			{
				title: 'Exercise library',
				text: '"See all exercises", under Skip and Let\'s go, lists every exercise in order, if you would rather choose yourself.'
			}
		]
	},

	'/course/[courseId]/level/[levelId]': {
		title: 'This level',
		intro: 'Everything this level teaches, topic by topic, and the exercise that practises each one.',
		items: [
			{
				title: 'Checking what you have covered',
				text: 'Each topic links to its exercise, and the marks show which ones you have done. Use it to see what is left before you move up.'
			},
			{
				title: 'Back to learning',
				text: 'Your deck keeps dealing from the level you are at. Open any exercise here directly, or go back to the deck and let it choose.'
			}
		]
	},

	'/play/schreib-mir': {
		title: 'Schreib mir!',
		intro:
			'A chat game. Pick a character and chat with them in German, building every answer from word tiles, to reach the goal on their profile. Find it any time in the Library menu.',
		items: [
			{
				title: 'The list at a glance',
				text: 'What each part of the page shows:',
				visual: 'contacts-anatomy'
			},
			{
				title: 'How a character moves through the list',
				text: 'Everyone starts under Neu. Starting a chat moves them up to Offen, and the chat decides where they end up.',
				visual: 'lifecycle'
			},
			{
				title: 'No like? They leave',
				text: 'What you say stays said: there is no second try inside a chat. A character who liked you stays as a contact. Anyone else goes back under Neu, and you can try again from the start. The level chips filter the whole list.'
			}
		]
	},

	'/play/schreib-mir/[id]': {
		title: 'How the chat works',
		intro:
			'Reach the goal at the top by chatting in German. Every answer is a sentence you build yourself from the word tiles.',
		items: [
			{
				title: 'The chat at a glance',
				text: 'What each part of the screen does:',
				visual: 'chat-anatomy'
			},
			{
				title: 'Building a sentence',
				text: 'Tap tiles to add them to your sentence, tap a word in your sentence to take it back, and send with the arrow. The "." tile ends a sentence so you can start another, and "?" makes it a question.'
			},
			{
				title: 'The score and the hearts',
				text: 'Two things count: how well your sentence is built, and what it says. The words you choose steer the chat, so the character reacts to what you meant, not only to whether it is correct.',
				visual: 'interest'
			},
			{
				title: 'Photos and voice notes',
				text: 'Some messages are a photo or a voice note, and the right answer may depend on what you see or hear in it. A voice note plays twice at most.'
			},
			{
				title: 'One chance',
				text: 'There is no undo after you send. If the chat ends without a like, the character leaves your contacts, and you can try again from the start.'
			}
		]
	},

	// Wortblöcke carries its own illustrated "So spielst du" guide in-game
	// (shown before the first play, reopened from the ? in its top bar), so
	// it has no PageHelp entry: one set of instructions, not two.

	'/play/ja-nein': {
		title: 'Ja oder Nein?',
		intro:
			'Which German city are you? Which animal, which drink? Twelve quick questions in easy German. Swipe towards your answer: nothing is marked, there is nothing to get wrong.',
		items: [
			{
				title: 'Swiping',
				text: 'Some questions are yes or no, some are this or that. Swipe towards the side you pick, or tap it.'
			},
			{
				title: 'Your result',
				text: 'At the end you get your type, in percent, with a profile, your mix of all five, what your Ja and Nein say about you, who you get on with and who you clash with, and a German word to keep. It goes on your persona shelf.'
			},
			{
				title: 'Sharing',
				text: 'Send your type and your mix to a friend: the link opens the same twelve questions for them, so they can answer back.'
			}
		]
	},

	'/play/ja-nein/personas': {
		title: 'Your persona shelf',
		intro: 'Every persona Ja oder Nein? can make you: ten shelves of five.',
		items: [
			{
				title: 'Collecting',
				text: 'The ones you have earned are in color, the rest are a question mark. Play a round again and you may land on a different persona.'
			},
			{
				title: 'Picking a round',
				text: 'Each shelf lists its rounds, so you can play any of them from here as well as from the deck.'
			}
		]
	},

	'/books': {
		title: 'The books',
		intro: 'One book per level, A1.1 to C2.2, twelve in all. Each is a free PDF to print or read on a tablet, and you can read every one online too.',
		items: [
			{
				title: 'What is in a book',
				text: 'Twelve chapters, each one a real place in Germany: the words first, a photo, a story, two grammar rules, a real document, and the practice. A code on every page opens that chapter in the app: the key, flashcards and the texts read aloud.'
			},
			{
				title: 'Read online or download',
				text: '"Read online" opens the same book in the browser, chapter by chapter. The PDF is the printable version, about 45 to 55 MB.'
			},
			{
				title: 'Book and app together',
				text: 'Every page you write on has a small code at the top. Scan it when the page is done and the app checks your answers. The words page turns into flashcards, the reading page is read aloud, and the course home remembers which chapter you are on.'
			},
			{
				title: 'Which one is yours',
				text: 'Not sure of your level? "Your level" in the menu runs a short check and tells you where to start.'
			}
		]
	},
	'/course/[courseId]/book2/[levelId]/[chapterId]': {
		title: 'Your book, in the app',
		intro: 'One chapter of your printed book. The code on each page brings you to its part here.',
		items: [
			{
				title: 'Word cards',
				text: 'The chapter’s words, picture and English first. Say the German, then show it. "I knew it" sends a card further away each time; "Not yet" brings it back today.'
			},
			{
				title: 'Lesen',
				text: 'The chapter’s text, every line with its own play button, or all of it in one go.'
			},
			{
				title: 'Say it',
				text: 'The microphone beside a line or a word card listens while you say it. Where your browser understands speech, the words come back marked: plain if they landed, underlined if they came out differently, and each one plays alone when you tap it. Your attempt is also recorded, so you can hear the model and then yourself. The recording stays on your device; to understand speech, your browser may use its own online service.'
			},
			{
				title: 'Checking a page',
				text: 'Put in what you wrote on paper and press Check. Typed answers are marked kindly: spaces, a closing full stop or the euro sign do not count. If your answer is right in a way the key does not know, "Mine was right too" counts it.'
			}
		]
	},
	'/charts': {
		title: 'Grammar charts',
		intro: 'Wall charts for the parts of German that are hard to remember. All of them come in one free PDF.',
		items: [
			{
				title: 'How to use them',
				text: 'Print the pages on one side, in colour, and hang up the one you need this week. On each chart, start at the box marked "Look here first".'
			},
			{
				title: 'The colours',
				text: 'They mean the same on every chart: yellow is the Akkusativ, violet the Dativ, teal the Genitiv, and a black outline the Nominativ. The verb that changes with the person is the solid orange-brown chip.'
			},
			{
				title: 'A test edition',
				text: 'The charts are still being tested and more are coming. If one is unclear or wrong, rate it at the bottom of this page and say what you found.'
			}
		]
	},
	'/charts/[slug]': {
		title: 'Practise a chart',
		intro: 'The QR code on a printed chart opens this page: the app quizzes that train what the chart shows, easiest first.',
		items: [
			{
				title: 'Which part of the chart',
				text: 'The label on each quiz names the part of the chart it practises. Keep the chart next to you while you play.'
			},
			{
				title: 'Your progress',
				text: 'A finished quiz turns green with a check, and the bar at the top counts them. Inside a quiz, previous and next stay on this list.'
			}
		]
	},
	'/literature': {
		title: 'Literature',
		intro: 'German classics in the original words, annotated for English speakers. Each one is a free PDF to print or read on a tablet.',
		items: [
			{
				title: 'How a book is laid out',
				text: 'The story comes in short reading stages. Each stage starts with the hard words and their English meaning, then the text. A dotted underline marks a phrase with a note on the German at the foot of the page.'
			},
			{
				title: 'Which level',
				text: 'The texts are unsimplified, so they suit B1 and up. The glossaries do most of the work; read the list once, then read without stopping at every word.'
			},
			{
				title: 'Asking for a book',
				text: 'The link under the shelf takes you to the forum, where you can ask for the next book or back someone else\'s pick. Only books in the public domain can go on the shelf: the author died more than 70 years ago, and it is the German original.'
			}
		]
	},

	'/level-check': {
		title: 'Your level',
		intro: 'Find out where you stand whenever you like. Nothing here counts as an exercise: no marks, no medals.',
		items: [
			{
				title: 'The word check',
				text: 'Tap the German words you know, screen by screen. It takes about two minutes and ends with your level, about how many words you know, and a suggestion for your deck.'
			},
			{
				title: 'Your checks',
				text: 'Every check is kept here, newest first, with how many words you gained since the one before. One a month shows your progress best.'
			},
			{
				title: 'The placement test',
				text: 'Words, grammar, reading and listening, each part adapting as you go. You get the sub-level to start at, and one tap sets your deck there.'
			}
		]
	},

	'/level-check/words': {
		title: 'The word check',
		intro: 'Tap the words you know. The check finds your level from what you tap: no marks, no medals, nothing marked done.',
		items: [
			{
				title: 'Which words to tap',
				text: 'A word you would understand if you read it. You do not need to be able to use it yourself.'
			},
			{
				title: 'Made-up words',
				text: 'A few words on every screen are made up. Tapping them lowers your result, so only tap the words you are sure about. They keep the result honest.'
			},
			{
				title: 'How it moves on',
				text: 'Each screen holds words of one level. Know nearly all of them and the check jumps a level; know about half and it steps one up; know few and it stops. Most checks take four to six screens.'
			},
			{
				title: 'Your result',
				text: 'The bars show how much of each level you know. A light bar is worked out from the levels around it rather than shown. Your level is the first one you do not know well yet: that is where to learn.'
			},
			{
				title: 'Setting up your deck',
				text: 'The result suggests a level and a pace for your deck. One tap puts them in place; "Choose differently" lets you pick your own. You can change both later from the chip above your deck.'
			}
		]
	},

	'/stories': {
		title: 'Stories',
		intro: 'Maya\'s Berlin mysteries: playable stories, one for each step of the course. You solve the case with the German you have.',
		items: [
			{
				title: 'Where to start',
				text: 'The prologue needs no German at all. Each later episode fits a level of the course and uses what you have learned up to there.'
			},
			{
				title: 'Where to find them',
				text: 'The stories live here, under Games in the Library menu. They do not turn up in your deck: pick any episode whenever you want one.'
			}
		]
	},

	'/course/[courseId]/practice': {
		title: 'Practice made for you',
		intro: 'Short rounds put together from your own answers, so you practise what you need and nothing else.',
		items: [
			{
				title: 'How a round works',
				text: 'Every question comes once. One you miss comes back at the end until you get it right. Pick the answer, or press "Type it instead" to write it yourself.'
			},
			{
				title: 'What is in each round',
				text: 'Every round is made from something you did:',
				list: [
					'Your mistakes: sentences you got wrong the last time you saw them. Get one right and it leaves the list.',
					'Words: the ones you missed in the flashcards, then words from your exercises that you have not checked yet.',
					'One exercise by name: the point you miss most, with other sentences.',
					'der, die, das?: nouns you have met, without their article (German only).',
					'Mixed check: two sentences each from three exercises you finished.'
				]
			},
			{
				title: 'What it changes',
				text: 'Your answers count for the sentence or the word itself. The streaks and medals of the exercises they come from stay as they are.'
			}
		]
	},

	'/pinned': {
		title: 'Pinned',
		intro: 'What you saved to practise again: single questions and whole exercises.',
		items: [
			{
				title: 'How to pin',
				text: 'In any exercise, tap Pin at the top. Choose the whole exercise, or just the question on screen, for example a sentence you got wrong. Tap Pin again to unpin.'
			},
			{
				title: 'Practise my pinned questions',
				text: 'Your pinned fill-in sentences, mixed into one drill with runs of ten, the same steps and the same why under a mistake. Scores here never change the exercises they come from. Other questions open their own exercise.'
			},
			{
				title: 'When to unpin',
				text: 'A question you got right the last three times in the drill says so. Unpin it with the ✕; "Undo" brings it back if that was a slip.'
			},
			{
				title: 'One list per course',
				text: 'Pins belong to the course they were made in. The list shows the course you are on; a line under the title says how many wait in your other course, and one tap switches to it.'
			},
			{
				title: 'On all your devices',
				text: 'Pins are kept in this browser. Signed in, they come with you to your other devices too.'
			}
		]
	},

	'/words': {
		title: 'Word library',
		intro: 'Every German word in the course in one place: search for a word and open its page.',
		items: [
			{
				title: 'Nouns',
				text: 'Each noun page has its article (der, die or das), its plural, the English meaning and an example with audio.'
			},
			{
				title: 'Verbs',
				text: 'Each verb page has full conjugation tables with audio.'
			},
			{
				title: 'Small words',
				text: 'The dictionary lists the small words that hold a sentence together, like doch, mal and sich. You can also tap any German word in an exercise to see what it means.'
			}
		]
	},

	'/words/dictionary': {
		title: 'Dictionary',
		intro: 'The small words that hold a German sentence together, A to Z: pronouns, articles, prepositions, conjunctions and particles.',
		items: [
			{
				title: 'Tap a word anywhere',
				text: 'The same meanings appear when you tap a German word inside any exercise.'
			}
		]
	},

	'/words/nouns': {
		title: 'Nouns',
		intro: 'Every noun in the course by theme. Open one for its article, plural, meaning and an example with audio.',
		items: [
			{
				title: 'der, die, das',
				text: 'The article is part of the word: learn it with the noun, and the plural with it.'
			}
		]
	},

	'/words/nouns/[slug]': {
		title: 'A noun',
		intro: 'This word with its article, plural, meaning and an example sentence. Tap the speaker to hear it.',
		items: []
	},

	'/words/verbs': {
		title: 'Verbs',
		intro: 'Every verb in the course. Open one for its conjugation tables.',
		items: []
	},

	'/words/verbs/[slug]': {
		title: 'A verb',
		intro: 'This verb in every form: present, past, perfect, future, imperative and Konjunktiv II, with audio.',
		items: []
	},

	'/forum': {
		title: 'Forum',
		intro: 'Report a problem with an exercise, ask a question about German, or suggest what the course should do next.',
		items: [
			{
				title: 'Reading and posting',
				text: 'Anyone can read. Sign in to start a topic or reply. The forum is under About in the menu. When someone answers one of your topics, a dot appears on About (on a phone, on the Menu button).'
			},
			{
				title: 'From an exercise',
				text: 'The flag inside an exercise opens a report with that exercise and question already filled in.'
			},
			{
				title: 'Answered and fixed',
				text: 'The main list shows only open topics. A topic marked answered moves to "Answered", and a problem that has been put right moves to "Fixed". Both are folded at the bottom. Search still finds every topic.'
			}
		]
	},

	'/forum/[id]': {
		title: 'A topic',
		intro: 'One question or report and its replies. Sign in to reply.',
		items: []
	},

	'/forum/new': {
		title: 'A new topic',
		intro: 'Pick a board, give your topic a clear title, and say what happened or what you would like to know.',
		items: []
	}
};
