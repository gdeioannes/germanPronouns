# New exercises for the printed German books (tool/book3)

You write the NEW exercises of some chapters of a printed German course book. Each chapter already has a story,
two grammar rules, a real-life document and some practice exercises. The new layout gives every chapter twelve
pages, and your exercises fill the room: about thirteen per chapter, each training something the chapter's own
exercises do not.

The reader is an adult learning alone, with the printed book and a pen. There is no teacher and no screen.

## What you get, what you write

- For each chapter a file `<extract folder>/<chapter id>.md`: everything the chapter teaches, the exercises it
  already has, and the words of the earlier chapters. READ IT COMPLETELY before writing.
- The model to imitate: `C:/Projects/german_pronouns_articles/tool/book3/extra.mjs` holds the new exercises of
  A1.1 chapters 1–4 (hallo, zahlen, markt, wohnung). Read at least two of those chapters to see tone, length
  and difficulty. Your output has the same shapes, as JSON.
- You write one file per chapter: `C:/Projects/german_pronouns_articles/tool/book3/extra/<level folder>/<chapter id>.json`

```json
{
  "place": { "rule1": [0, 3], "rule2": [1, 4] },
  "extra": [ { "at": "story", "kind": "order", "title": "…", "instruction": "…", "lines": ["…"] }, … ]
}
```

`place`: index numbers of the chapter's EXISTING practice exercises (the list "The practice exercises already in
the book", numbered from 0) that practise rule 1 or rule 2 and should print right under that rule. Two or three
per rule, only ones that clearly belong to that rule. The others stay on the practice pages.

## The three laws

1. **Teach before asking.** Every German word, form and structure in your exercises is taught in this chapter or
   an earlier one (the extract lists both). If you need a new word, you cannot use it. Names of people and cities
   are free. When in doubt, take the word from the chapter's own word lists.
2. **No answer in the instruction.** The title, instruction and cues never contain the answer or a word that gives
   it away. A cue in brackets may give the base form (infinitive, nominative), never the solved form.
3. **One right answer**, unless the kind is free writing. No item may have two defensible answers. Check every
   item against the chapter's rule as the book states it.

Also: correct, natural, modern German (ß and umlauts, German quotation marks „…“ if needed); no exam brand
names; nothing about a screen or an app ("tap", "click", "type" are forbidden; the reader writes, circles,
crosses out, draws a line); no dashes of the long kind in the instructions; keep instructions to one or two short
sentences. Do not repeat sentences that already appear in the chapter's own exercises: write new ones with the
same words. Maya, Lena, Max, Frau Huber and the chapter's own people may appear.

## Language of instructions

- Books A1.1–A2.2: `instruction`, and the English side of prompts and cues, are in plain English. Titles are in
  German (short, like the model: "Sätze bauen", "Was passt nicht?", "Finde den Fehler"). They will be translated
  into five languages later, so avoid English wordplay.
- Books B1.1–C2.2 (the extract says "German-first book: YES"): everything is in German, du-form, plain and short
  ("Schreib …", "Ordne …", "Kreise ein …"). No English anywhere.

## The kinds you may use (exact JSON shapes)

Every exercise has `at`, `kind`, `title`, `instruction`. `at` is the page: `story`, `rule1`, `rule2`, `a`
(practice 1), `b` (practice 2 and 3), `doc` (the real-life page), `words` (the words page), `end` (the last page).

| kind | what the reader does | fields |
|---|---|---|
| `order` | numbers the shuffled lines of a short talk or text (the layout shuffles them) | `lines`: 5–7 strings in the RIGHT order |
| `grid` | fills the empty cells of a table | `head`: [..], `rows`: each row an array of cells; a cell is a string (printed) or `{ "a": "answer" }` (empty). At most 5 columns |
| `series` | continues a pattern | `items`: [{ `seq`: [3–4 strings], `answer` }] |
| `build` | puts word tiles in order | `items`: 5 × { `tiles`: [shuffled words and the end mark as its own tile], `answer`: the sentence } |
| `bank` | writes words from a box into a text | `bank`: [6 words], `text`: one text with `{1}` … `{6}`, `answers`: [in order]. At most 9 gaps |
| `odd` | crosses out the word that does not fit | `items`: 5 × { `words`: [4], `answer`: the odd one }. The reason must be clear (another group, another article, another kind of word) |
| `chat` | reads a phone chat, ticks right/wrong | `me`: name of the right-hand speaker, `lines`: 5–6 × { `who`, `de` }, `items`: 4 × { `de`: statement, `answer`: true/false } |
| `label` | writes the words for numbers on the chapter photo | `count`: 7. Only if the photo has at least 8 pinned words |
| `cross` | crossword | `words`: 8–10 × { `de`: one word without article, `image`: id } (picture clue, only ids from the extract) or { `de`, `cue`: short clue }. One word each, 3–11 letters, no spaces or hyphens |
| `form` | reads a short text and fills in a card | `text`, `fields`: 4–6 × { `label`, `answer` }, optional `own`: heading of a second empty card for the reader's own data |
| `write` | writes an answer on a line | `items`: 5 × { `prompt`, `answer` }; `notGerman`: true when the prompts are not German (translation into German); `cols`: 1 for long lines |
| `match` | draws lines between two columns | `left`: [5], `right`: [5, shuffled], `answers`: for each left item the index of its partner in `right` |
| `say` | says it aloud three times | `items`: 5 × { `cue`: what to say (A books: in English; B/C: in German, as a task), `answer`: a model in German } |
| `gaps` | free writing with sentence starters | `items`: 3–5 × { `before`: sentence start or "" } with NO `answer`, and `model`: a full model text in German |
| `gaps` | closed gaps | `items`: 5–6 × { `before`, `answer`, `after` } (answer is what goes on the line) |
| `circle` | circles the right option | `items`: 5–6 × { `before`, `options`: [2–3], `after`, `answer` } |
| `sort` | sorts words into columns | `words`: [9–12], `columns`: [2–3 headings], `answers`: for each word the column index |

On practice pages the FIRST item of `write`, `build`, `series` and closed `gaps` is printed already solved, as a
model. So the first item must be a typical one, and there must be enough items left (five in all).

## The set for each chapter

Write these thirteen, in this order in the `extra` array. Replace one only when the chapter really gives no
material for it, and then take another kind from the table that trains the same thing.

### Books A1.1 to A2.2

| # | at | kind | what |
|---|---|---|---|
| 1 | story | `order` | a NEW short dialogue or text (6–7 lines) in the chapter's situation, other people than the story |
| 2 | rule1 or rule2 | `grid` (or `series`) | the rule's forms as a table to complete: the pattern as a whole |
| 3 | a | `build` | five sentences in the chapter's word order |
| 4 | a | `bank` | a short text by one of the people, six gaps, with a word box |
| 5 | a | `odd` | five rows from the chapter's words |
| 6 | b | `chat` | a phone chat about the chapter's situation, then four right/wrong statements |
| 7 | b | `label` | the photo (only if it has 8 or more words; otherwise a `sort` of the chapter's nouns by der/die/das) |
| 8 | b | `cross` | picture crossword with 8–10 pictured words |
| 9 | doc | `form` or `write` | an everyday task with the chapter's language: fill in a card, answer a notice |
| 10 | words | `write` + `notGerman` | "Auf Deutsch, bitte": five English sentences to say in German, all buildable from the chapter |
| 11 | words | `write` | "Finde den Fehler": five German lines, each with exactly ONE typical learner mistake of this chapter's rules; `answer` is the corrected line. The instruction says what kind of mistake to look for, not where |
| 12 | end | `say` | five things to say aloud (cue in English, model answer in German) |
| 13 | end | `gaps` (free) | a short message from Maya or Lena asks something; three sentence starters; `model` gives one good answer |

### Books B1.1 to B2.2 (all in German)

No letter games and no picture games at this level.

| # | at | kind | what |
|---|---|---|---|
| 1 | story | `order` | a new short text or dialogue (6–7 lines) to put in order, in the chapter's situation |
| 2 | rule1 or rule2 | `grid` | the rule as a table to complete (forms, or sentence halves) |
| 3 | a | `build` | five longer sentences in the chapter's structures (main and subordinate clause) |
| 4 | a | `bank` | a text of 70–100 words with eight gaps and a word box: connectors, prepositions, or the chapter's verbs |
| 5 | a | `write`, cols 1 | "Sag es anders": rewrite five sentences with the chapter's structure; the prompt gives the sentence and the first word or two of the new one |
| 6 | b | `chat` | a chat of six lines, then four right/wrong statements that need reading between the lines |
| 7 | b | `match` | five word partners of the chapter (noun + verb, adjective + preposition, beginning + end of a sentence) |
| 8 | b | `cross` | crossword with ten of the chapter's words; every clue a short German paraphrase (`cue`), never a translation |
| 9 | doc | `write`, cols 1 | "Formell oder locker?": five sentences to move into the other register (du ↔ Sie, spoken ↔ written) in the document's situation |
| 10 | words | `circle` | five sentences where two of the chapter's easily confused words or forms compete |
| 11 | words | `write`, cols 1 | "Finde den Fehler": five sentences, exactly one typical mistake each |
| 12 | end | `say` | five speaking tasks in German ("Erzähl …", "Erkläre …"), each with a model answer of one or two sentences |
| 13 | end | `gaps` (free) | "Deine Meinung": a question the chapter raises; four sentence starters (Ich finde, dass … / Einerseits … / Ein Beispiel: … / Deshalb …); `model` of four sentences |

### Books C1.1 to C2.2 (all in German)

As B, at the level's register, with these changes:

- 3 `build` becomes a second `write`, cols 1: "Verdichten": turn a subordinate clause into a noun phrase or the
  other way round (or the chapter's own transformation).
- 4 `bank`: eight gaps for connectors, fixed verb-noun phrases or modal particles, whatever the chapter trains.
- 7 `match`: idioms or fixed phrases with their plain meaning, or register pairs (colloquial ↔ written).
- 9: rewrite for another reader (office letter ↔ note to a neighbour, headline ↔ full sentence).
- 11: mistakes of style and register count as mistakes here (a too casual word in a formal sentence).
- 13: a short position paper: four starters that force a structure (thesis, argument, objection, conclusion);
  `model` of four to five sentences.

## Quality bar

- Difficulty: a learner who has worked through the chapter gets eight of ten right. No trick items.
- Every exercise stands on the chapter's situation and people: a chat about THIS market, THIS flat, THIS office.
  No generic textbook sentences.
- Variety inside an exercise: no five items on the same pattern with one word swapped.
- Do your own check before you finish: read each item as the learner, answer it without looking at `answer`,
  and compare. Then run the checker the brief names, and fix everything it reports as an ERROR; read its
  WARNINGS (words it has not seen in the chapters so far) and replace each word that really is not taught.

## Notes from the pilot (read these)

- `extra.mjs` shows the tone and the difficulty to aim for. Its JSON shapes are older in places (`pos`, `scramble`, `search`): for shapes follow the table in this brief, not that file.
- `build`: the tiles must be printed out of order (the checker rejects tiles already in the right order). Give the first word its capital letter, and make sure only ONE order is correct: a time phrase that could stand in two places makes two right answers, so start such a sentence with it.
- `bank`: try every word of the box in every gap. If two words fit one gap by grammar and by sense, change the sentence.
- `order`: the first and the last line must be recognisable as first and last (a greeting, a goodbye, clock times that rise). A talk whose halves could be swapped has two right answers.
- `form` may carry `"frame": "ad"` (a notice or advert) or no frame (a card or letter).
- Names of people are fine and need no teaching. Every other warning of the checker is either a form of a taught word (keep, and say so in the report) or a word to replace.
- Do not reuse the pilot's characters' lines; each chapter gets its own small scenes, set in the chapter's own place.
- `odd` rows are printed WITHOUT der, die, das: the odd word must be odd by meaning or by form, never by its article. Check that no second word is odd for another reason.
- `chat`: every right/wrong statement is decided by a line of the chat, and no two lines of the chat contradict each other.
- "Finde den Fehler": the printed wrong line must really be wrong German (not merely unusual), with one mistake and one correction. A mistake of fact ("Mein Familienname ist Maya") is not a mistake a reader can find.
- "Auf Deutsch, bitte": if English "you" could be du or Sie, say which in brackets. The English must lead to the model answer word for word ("is delayed" for "hat Verspätung", not "is late").
- `build`: a comma is its own tile; keep sentences to about 9 tiles.

## Notes from the B pilot (books B1.1 to C2.2)

- Model files for shapes and level: `extra/b1_1/bewerbung.json` and `extra/b1_1/garten.json`.
- `build`: up to 10 tiles including comma and end mark; use the chapter's structures (subordinate clauses, adjectives, infinitive groups), not bare A2 sentences.
- `bank`: eight gaps, a box of eight different words, in a connected text of 80–120 words that is worth reading.
- `cross`: ten words, each with a `cue` (a German definition in words the reader knows; no pictures). The cue never contains the word itself or a word of its family.
- `grid`: forms where the chapter has forms; in a vocabulary chapter word pairs or word families. The first row shows the pattern.
- "Sag es anders": `prompt` = the sentence, then " → " and the first words of the new sentence; the rewrite must have one natural solution.
- "Formell oder locker?": sentences from the world of the chapter's document.
- `say` cues ask for one sentence each and name the situation; the `answer` is a model, so it should show the chapter's structure.
- Free writing ("Deine Meinung"): four sentence starts that build an argument; the `model` uses the chapter's vocabulary.
- From B2 on, and always in C: the texts are about the chapter's topic as an adult would discuss it (work, society, media, law), never about Lena's salad. Register matters: items may ask for the more formal or the more precise of two options.
- The reader must never need a word that is not in the extract to solve an item. In reading material (bank text, chat, cues) a few transparent words beyond the lists are fine from B1 on.

## Notes from the B1.1 review

- `cross`: a cue never contains a word of the answer's own family (no "gewählt" for Wahlurne, no "Blättern" for Kleeblatt). At most 8 words, none longer than 10 letters: the chapters are full.
- `build`: two names in one sentence make two correct orders (Lena fragt, ob Max … / Max fragt, ob Lena …). Use one name and a pronoun. A free time or place phrase also gives two orders: put it first, capitalised.
- `circle`: try both options aloud. "ob / wann" both fit "Könnten Sie mir sagen, … das Amt geöffnet ist?".
- `match`: every left item has exactly one partner (einen Vertrag fits kündigen and unterschreiben).
- Finde den Fehler: exactly one mistake per sentence.
- Formell oder locker: say which way it goes; from Sie to du the answer is du, never ihr, unless the sentence names several people.
- `grid`: at most 4 columns, short headings.
- Translation prompts with "you" carry "(du)" or "(Sie)" whenever the German answer is not the informal singular.
- `build` with two-part connectors (zwar … aber, nicht nur … sondern auch, weder … noch, je … desto, als …): the halves can be exchanged. Glue the words that decide the order into one tile ("weder Fleisch", "noch Fisch", "Je länger", "desto mehr", "Als ich", "wohnte ich").
- `bank` with particles or connectors: the set must have one solution; build gaps so grammar excludes the others (a question for denn, an imperative for doch/mal, a guess for wohl).
- `chat` statements only about things the chat says. `grid` cells hold words or short phrases, never whole sentences.

## Notes from the C pilot (books C1.1 to C2.2)

Model files: `extra/c1_1/studie.json` and `extra/c1_1/mahnmal.json`. Read one before you write.

- Titles: "Verdichten" (3), "Sag es anders" (5), "Was heißt das genau?" (7, fixed phrases with a plain paraphrase), "Für einen anderen Leser" (9, each prompt names the reader in brackets and gives the first words), "Finde den Fehler" (11), "Deine Position" (13, four starters: thesis, evidence, objection, conclusion).
- "Verdichten": take a source sentence without an agent, or with "man", so the result has one form. Where two words are right (weil → wegen / aufgrund, bei → wenn / als), give the first words so that only one is left, or leave the pair out.
- `bank`: mix word classes (prepositions with a case, conjunctions with the verb at the end, verbs of fixed phrases). Case endings and verb position decide, not sense alone.
- `cross`: the no-family rule covers parts of compounds too (no "Zeit" in the cue for Zeitzeuge).
- "Finde den Fehler": a register mistake only where one standard correction exists (du in a formal letter; a casual verb where the chapter teaches the set phrase).
- Facts: nothing about real institutions, history, law or numbers beyond what the extract says.
- Some "words" and Mini-Check lines in the extracts are cut off: ignore them.
- `place`: one to three indexes per rule page; leave out exercises that need a listening text.
