# Deutsch C2.1 and C2.2, guided editions: what changed and why

Built 2026-12-04/05 in the shape of the B2 and C1 books (docs/c1_guided_edition.md): German-first, five days per
chapter, the extra spread on day 5. GDI asked for the whole run without a preview stop ("run the full process, non stop
for C.2"). The run's scripts lived in the session scratchpad; the book JSON files are the source now.

Who did what (see memory "ai-disclosure-models"): Claude Opus ran the work and checked every finding before it was
applied; writing, proofreading, learner read-throughs, exercise checks, fixes and translations were Claude Sonnet agents
(at most four at a time); the new drawings are Gemini 2.5 Flash Image. No person has proofread these books.

## What the books gained

- **The extra spread in all 24 chapters** (four writers, six chapters each): 20 new words per chapter (480) with English,
  a C2 example and the whole plural, eight phrases (`words.verbs`), Wörter in Aktion, Weißt du noch? (C2.1 ch. 1 looks
  back at C1.2, C2.2 ch. 1 at C2.1), a 100–150-word model text, a task with sample answer, a three-point checklist. No new
  word repeats a word page of A1.1–C2.2 (4,385 words). 174 pages each (they had 150).
- **Plurals**: 91 nouns that printed "–" for "same as the singular" print the whole plural (die Fenster, die Hämmer).
- **Decks**: `tool/build-vocabulary.mjs` reads the C2 books. C2.1 354 → 850 cards, C2.2 368 → 840; the old cards kept
  their order (overlays are keyed by index; `rekey` check: 722 of 722 at their old index). Builder overrides added:
  Grüezi is a word, not a noun; "die Bank · die Bank" keeps Bänke for the bench; a step of the apposition diagram
  ("der mit Dr. Weber") is not a card.
- **Hören**: 19 of 24 chapters pointed at a speaking quiz, a picture hunt or a recording another chapter used too. Every
  chapter now has its own (codes c2-85 to c2-97), chosen for the chapter's grammar (C2.1 ch. 5 Rektion → the defence
  plea with "bezichtigt … der Untreue" and "es bedarf keines Schuldspruchs"; C2.2 ch. 7 apposition → the Kleist essay
  with "von Heinrich von Kleist, dem Dichter …"). Box texts quote only phrases checked against each recording.
- **Listen exercises with their own recording**: six practice exercises were built on another recording than their
  chapter's (the register dictation, the speech, the moderated round, the window story, the essay on forgetting, the
  suitcase story); they print that recording's code (`listenQuiz`).

## Reviews

- **App exercises** (all 80 C2 exercises, 8 batches): 99 findings, about 70 applied to bundle, authoring, questions
  and the German-first mirrors, every fix mirrored into its English twin. Main pattern again: intros promising phrases
  the passage does not have (Karlsruhe adjectives and proverbs, Amtsdeutsch phrases, Arendt vocabulary, the interpreter's
  modal verbs) and counts left from before the exercises grew ("Zwölf Sätze" dictations hold 30; "acht Fragen" for 16).
  Real-world facts: the dollar cost 4.20 Mark in 1914 (the text said four years before 1923); the world economic crisis
  came six years after 1923, not ten; Karlsruhe is about 500 km from Berlin, not 300; suspending the debt brake needs the
  majority of the Bundestag's members, not a simple majority; Fernsprecher has three syllables like Telefon (now "zwölf
  Buchstaben gegen sieben"); Mirabeau answered the king's master of ceremonies, not the king. 37 question explanations
  that were still English are German now. Rejected: the agents' word counts (measured: 727 for "etwa 730"), "in Bezug
  auf / im Hinblick auf" (the article does differ: in / im; the tip is reworded so it cannot be misread), the English
  check questions (GDI's decision, see C1).
- **Teacher** (one proofreader per book on the new spreads): 78 findings, 45 applied (gap sentences that copied their
  example, schönfärben is separable, a recall item with two answers, Küss die Hand is said to a woman, gelobt not
  geschworen at the naturalisation ceremony); 28 repeated "Weißt du noch?" items went to the fixers.
- **Learner read-through** (six agents on page screenshots): 183 findings; one fixer per book applied 111 and replaced
  35 "Weißt du noch?" items. Checked after them: a "Karl" the fixer introduced as the cup's seller (C2.1 ch. 12 says
  Karl gave it to her: corrected), the Zeugnis code (zu unserer Zufriedenheit = Vier, as C2.1 ch. 3 says; the fixer had
  followed a wrong low-confidence suggestion), five English column headers (blank again, as in every other book).
- **Pictures**: 42 words moved to the corrected bk_ drawings of the earlier runs (Mauer, Dach, Decke, Boden, Straße,
  Brief, Laube, Bühne …); five new drawings in assets/images/book_fix_c2_manifest.json (Anzeigetafel, Kuli, Roman,
  Buchumschlag, Fußballtor); duplicate icons removed (Busch, Gehweg, Trennwand, Heimat, Antrag as a motion).
- **Photos**: both chapter-10 openers had been swapped in the rights audit and kept the old pins (a Sessel on scaffolding,
  "die Uhr" on a wall lamp): re-pinned. Opener pins are percentages of the RIGHT page of a two-page panorama
  (420 × 297 mm, cover-fit), not of the photo: x = (fx − 0.5) / (210 / (297 · aspect)) · 100; the cover reuses them.
- **German-first mirrors**: 22 had drifted from the live text in earlier sessions; one still held the removed 1945
  leaflet text and would have written it back into C2.2 ch. 2. All synced (mirrors must always equal the live text).

## Full read of everything that changed

Every changed piece was extracted whole (24 chapters, 44 changed app exercises, 969 new or changed cards: 2.04 M
characters, 20 batches) and read by fresh Sonnet agents with no list of earlier findings. About 70 fixes: the Second
Senate was chaired by a woman in November 2023 (die Vorsitzende); Kant, not Arendt, coined "das radikal Böse"; a client
who changed gender between two lines; a bill dated before the hours it charges; a caption that contradicted its story
(the container); Herr Lorenz a Händler in the story but an Uhrmacher in the model text; Widerspruch where the chapter
teaches Einspruch against a Bußgeldbescheid; 39 app-link notes that still said "8 Fragen". A review of that round's 69
changes found three of my own fixes applied twice by a re-run (die Fachwerkee, two hints doubled): fixed, and the apply
script now refuses to apply a fix whose new text already contains the old one.

## Final review (2026-12-05, Claude Fable 5.2)

GDI: "make a review of the changes, read everything changed, correct what it needs correction". Everything was extracted
again from the tree (70 pieces, 2.04 M characters, 22 batches) and read by six readers on Claude Fable 5.2 (the earlier
readers were Sonnet), then the 1,006 strings of each language by one reader each. The code, changelog, banner and
deck-builder changes were read too: no change needed.

- **German: 73 findings, 68 accepted; 82 edits** (with English twins, passage translations and two hand edits); 17 texts re-recorded. Story contradictions in
  the new example sentences and model texts (Max "zehn Jahre in Hamburg"; the cup "ein Erbstück von Karls Großmutter";
  Maya's review as a Verriss; Lena blowing out Max's candles; a loner Jonas; Herr Kolb measuring his own hedge; Max's
  talk-show commentary quoting Dr. Blum's line as his own), an exercise without an error ("Er widersprach den Zeugen"
  is correct: now "den Richter"), "Es wäre doch gelacht, wenn …" used backwards, Konjunktiv after "laut" where the
  chapter teaches the indicative, "Max’" (not Maxs, not a straight apostrophe), Tucholsky's "Was darf die Satire?",
  the two re-pinned openers printing whole regular plurals (now -n / -e like the 22 others).
  App: the lesen_reform intro listed ten prepositions (six are in the text) and a noun the text lacks; the feature
  diagram glossed "Die Stadt atmet aus" as "wird still" (the still city holds its breath); "zweidrittelmehrheitlich"
  is not a word; the Zeugnis tip lacked "stets"; typed "geäußert" is accepted for "Bedenken angemeldet". Facts:
  Braun was out on bail on 25 June 2020; the Wirecard committee sat about nine months; about 1,600 constitutional
  complaints against the 1983 census (hundreds of thousands protested); the FAZ switched on 1 January 2007; Twain's
  image is from A Connecticut Yankee (1889).
- **Rejected or left**: "Eine Vielzahl … sind" (the book teaches the singular); "eine Vier mit zwölf Nullen" (loose,
  not wrong); the English "Bedeutung" column of the adjektivbildung table (no mirror key; changing it would stale
  five translations: for GDI); hoeren_fachvortrag question 5 has three options (as in HEAD); "seit etwa zwei
  Jahrzehnten" beside the year 2000 in the same recording.
- **Translations**: fr 14, es 16, tr 29, uk 17, ar 19 corrections (kekelemek = to stutter for herumdrucksen,
  "комора" for Scheune, "фейлетоніст" as a false friend, "pot" for Kanne from the English, a word "given
  citizenship", Russianisms). The seven English strings changed by the German fixes were patched in place in all five.
- Lesson again: an "already applied" guard that tests `includes(new)` skips a fix whose new text is part of the old
  ("mehrheitlich" in "zweidrittelmehrheitlich"); test for the old text first.

## Template (all guided books, seen at their next reprint)

- Gap sentences flow inline (`.gaps li.flow`): as flex items the text before and after the gap wrapped separately, so a
  long sentence printed in the wrong order.
- Each chapter check names its own answer page (key page + chapter ÷ 2), not the first key page for every chapter.
- `.extra.coded.tight` gives the flat picture band 6 mm top margin: the page code's "Hören" label touched it.

## Translations

The 38 English strings changed by the reviews were dropped from tr/ar/uk/fr/es first (190 stale translations), then
1,006 items per language (968 card meanings, 38 help texts, each with its German) were translated by one Sonnet
translator per language, reviewed by a second (ar 44, fr 16, tr 60, uk 87, es 18 corrections) and again by a fresh third
(ar 20, fr 19, tr 21, uk 12, es 13). Typical: women made men again (Moderatorin, Reporterin, Literaturkritikerin,
Philosophin), Untertreibung as "euphemism", Patina as rust, Reportage as "interview", Abend as afternoon, quoted German
titles translated, the Karlsruhe intro inverted (Germans trust the court "less"). All five at 100 %, 0 errors. The
fill-in hints stay English in every language, so "the hint gives its meaning in English" is right everywhere.

## Audio

1,110 new recordings with Chirp 3 HD (75,678 characters: the 480 example sentences and 24 model texts of the spreads,
the new flashcards and phrases, and the passages and dictation sentence edited by the reviews); 0 failed. All 4,039 C2
texts have audio.

## Release (2026-12-05)

5th edition (GUIDED_C2 in books.ts, 174 pp, 44 / 44 MB), edition 4 in books-archive/, both PDFs stamped edition 5;
APP_VERSION 2026.12.05; changelog entry with a release banner naming C2.1 and C2.2 (banner strings in tr/ar/uk/fr/es
copied from the reviewed C1 banner with C1 → C2). C2 has no second-language PDFs (German-first), so only en.pdf is
printed. Full test suite green (3,719), svelte-check 0 errors.

## Not done, for GDI

- Max's surname: "Max Bell" in A1.2–B1.2 and C2, "Max Berger" in B2.1 and C1 (the C1 fixer standardised C1 on Berger).
- The C1 (and probably B2) books' app-link notes still say "8 Fragen" where their exercises now have 16, as C2's did;
  fixing them needs a reprint of those books.
- English check questions in German-first exercises (known, GDI's decision); a few visuals had English labels in German
  fields (four fixed in umformung_2).
- The two C2.2 flashcards that gloss a sentence by its hidden meaning ("Morgen muss ich früh raus." = "Please leave.")
  are as the chapter teaches; the translators gave both meanings.
- Impressum address and the "10 Wochen" plan line (as for C1).
