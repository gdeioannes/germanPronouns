# Brief: extra questions for reading and listening texts

Since 2026-11-30 a reading or listening text asks **8 questions per attempt**
and can hold more. The first attempt asks the authored ones. Each attempt after
that prefers questions it has not asked yet (`src/lib/domain/passagePick.ts`).
The goal is **16 questions per text**, so trying again means new questions about
the same text.

## What to write

For every text in the level you are given, add questions until the text has
16: 8 new for a text with 8, 10 new for a text with 6.

Write them to `assets/content/questions/de_cert_a1/<module>.json`, for example
`a1_1.json`. Each file is an array:

```json
[
  { "id": "quest_a1_1_lesen_fischmarkt",
    "questions": [
      { "question": "Wo ist der Fischmarkt?",
        "options": ["am Hafen", "am Bahnhof", "im Park", "in der Schule"],
        "correctIndex": 0,
        "explanation": "\"Aber am Hafen ist es laut. Hier ist der Fischmarkt.\"",
        "questionTranslation": "Where is the fish market?",
        "optionsTranslation": ["at the harbour", "at the station", "in the park", "at school"] }
    ] }
]
```

Check the file with `node tool/apply-questions.mjs de_cert_a1 --check <module>`.
It must print `ok`. Do not run it without `--check`: merging into the course is
done by the main session.

## Rules

1. **Answerable from the text alone.** Each answer sits in one or two
   sentences of the passage. The explanation quotes them, in German quotation
   marks as the existing ones do. Add a short English note after a dash only
   when the link is not obvious.
2. **New ground.** Do not repeat or rephrase an existing question of the same
   text (they are listed in the dump). Cover other sentences and details. Mix
   the kinds: who / what / where / when / how many / why, true detail vs.
   twisted detail, and one or two "what does X mean here" or "what is the text
   mainly about" questions per text.
3. **The learner's level.** Questions and options use only German the text
   itself uses, or simpler. A1: short W-questions (Wer? Was? Wo? Wann? Wie
   viele? Woher?), options of one to five words, no subordinate clauses.
   A2: may use weil/dass, Perfekt, simple comparisons. No grammar the level has
   not taught.
4. **Good distractors.** Three or four options, the same kind as the answer
   (all times, all places, all names). Wrong options are plausible: often other
   details from the same text. Never two right answers, never a joke option,
   never "all of the above". Vary `correctIndex`; the app shuffles the order,
   but the file should not always use 0 or 1.
5. **Translations.** `questionTranslation` and `optionsTranslation` are
   natural English, same count and order as the options.
6. **Listening texts** are heard, not read: ask about what is said, not about
   spelling, punctuation or layout.
7. **No exam framing:** no exam names (Goethe, telc, ÖSD, TestDaF, DSH), no
   "Teil 1", no "exam". Facts must come from the text, not from outside
   knowledge.
8. Keep German spelling exact (ß, umlauts, capitalised nouns). The quoted
   sentence in the explanation must match the passage word for word.

## Doubts

Log anything unclear (a passage that is too short for 16 good questions, a
fact that seems wrong in the text) at the end of
`assets/content/questions/de_cert_a1/<module>.doubts.md`. Stop short of 16
rather than write a weak question.

## B1.1 to C2.2

The same task, with these changes:

- **Explanations in German.** From B1 the app explains in German. The
  explanation quotes the passage in German quotation marks („…“), as the
  existing B1–C2 questions do. A note after the quote, when one is needed, is
  short and in German, never in English.
- **The level's German.** Questions and options may use what the level reads:
  subordinate clauses, Konjunktiv, Passiv, nominal style at C1–C2. Keep them
  shorter and plainer than the text itself. Ask about meaning, attitude,
  argument and purpose as well as details: "Was kritisiert …?", "Welche
  Haltung hat …?", "Was ist mit … gemeint?", "Welche Aussage stimmt?".
- **Distractors at this level** are often half-true: a detail from the text
  put in the wrong place, an exaggeration ("immer", "alle"), or the opposite
  of a hedged claim. They must still be clearly wrong by the text.
- **English translations** (`questionTranslation`, `optionsTranslation`) are
  still required: they are the English button.
- **Set `correctIndex` by the answer's text, not by its position.** Two
  earlier writers set it to the first option and 110 questions marked a wrong
  answer as right. After writing, check every question: the option at
  `correctIndex` is the one the quoted sentence supports.
- The dump prints the text and its existing questions:
  `node tool/dump-passages.mjs de_cert_a1 B1.1`.
