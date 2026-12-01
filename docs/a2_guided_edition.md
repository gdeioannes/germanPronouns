# Deutsch A2.1 and A2.2, guided editions: what changed and why

Built 2026-11-30, in the shape of the A1 books (docs/a1_1_second_edition.md). Not committed, not pushed, the
published PDFs not reprinted. The scripts of the run lived in the session scratchpad and are gone: the book JSON
files are the source now.

## What the books gained

- **The extra spread (`Chapter.more`) in all 24 chapters**: 239 (A2.1) + 240 (A2.2) plain words with a sentence
  each, checked by script against every word page of A1.1–A2.2 (pictured and plain), so every one is new. The A
  books now carry about 1,660 different word-page words (were 1,182; the target was 1,300). A1 already holds the
  basic travel, home and office words, so the A2 spreads carry real A2 vocabulary (bügeln, übernachten, die
  Unterkunft, das Zeugnis, verwechseln, die Quittung).
- Eight printed phrases per chapter (`words.verbs`), English under every opener (`opener.en`), a look back at
  earlier chapters, a text after a model with a three-point checklist, the Kapitel-Check, model answers for every
  free task, `appQuizzes.mehr`, 24 page codes. 172 pages each, five days per chapter.
- **Nouns on the spread print their plural** (`PlainWord.pl`, in brackets). A1's spreads have none.
- **Plurals**: 70 nouns that printed "–" for "same as the singular" carry the whole plural; "–" means no plural.
- **21 redrawn pictures** (`assets/images/book_fix_a2_manifest.json`, ids `bk_*`): Erde, Mauer, Schinken, Wurst,
  Radweg, Fundbüro, Verkäufer, Kasse, Kollege, Platz, greeting card, Schnee, Wetter, Hafen, Wald, Sonnenbrille,
  Nummer, Dach, Kindheit, Rasen, Seilbahn. *Die Stufe* prints without a picture: every drawing came out as stairs.

## Layout (Book2.svelte, all guided books)

- The key's type steps down to 6.4 pt where 7 pt runs over: the last answers page cut off its last column
  (chapter 12's writing model). **A1.2's published PDF has this fault.**
- A reading or document page that is full kept no gap between its last exercise line and the "Wusstest du?" box
  (19 pages in A2.1, 20 in A1.2): the exercise block now keeps 2.5 mm.
- Listening transcripts: the speaker's name ran into the line ("TOURISTINEntschuldigung") in every book; the
  space is an expression now.
- Back-matter pages with a code: the code's label sat on the photo's corner when the page was zoomed; the photo
  starts 4 mm lower and is a little flatter (10:3).

## The word decks follow the book

`tool/build-vocabulary.mjs` also reads the book's word pages (A levels), after the quizzes' own cards, so the
card order the translation overlays are keyed by does not move. Cards from quizzes keep hand corrections stored
in the bundle; cards from the book follow the book (gloss, plural, drawing). The intro's "N cards, M of them
nouns" is rewritten on every build (authoring files hold the same numbers). A1.1 347→716, A1.2 291→711,
A2.1 307→749, A2.2 393→878.

## Reviews, and what they changed

- **Teacher** (proofreader agent on a numbered extract of the new material, 706 lines per book): A2.1 six small
  points; A2.2 nine, plus about 25 words above A2 replaced by common ones.
- **Student** (fresh agents on page screenshots, as a solo learner): A2.1 in three batches (128 points), A2.2 in
  three (100). Applied: exercises that pointed at pictures that do not exist, gaps with two right answers,
  forms asked before they were taught (glossed or given), rules that contradicted their key (schwimmen takes
  sein; nach against in die Schweiz), missing English in dialogue tables, the Hören/Sprechen blurbs rewritten to
  say what the linked exercise really is.
- **App exercises** (a learner's read of all 78 A2 exercises): about 60 fixes: a wrong accepted answer
  (vom Café), wrong facts (Richard Benz was 13; "more tenants than any other country"; "only the Bible"),
  intros quoting lines the audio does not say, distractors that were also right, grammar terms the A books never
  teach replaced by plain words, glosses where an exercise uses later grammar. Six book links that sent a
  learner to later grammar now point at fitting exercises.
- **Layout**: a scanner on the dev server (`tool/scan-book-layout.mjs`) (fit report, text past the page edge, blocks running into each other,
  overlapping text runs), then a read of one whole chapter per book plus front matter, key and back pages. Both
  books: no overflow, no overlap, lowest page 80%.

## Release (2026-12-01)

- **Translations**: the 3,335 new or changed strings per language (deck cards, the A2 book pages, changed
  exercise text) translated into tr, ar, uk, fr, es by one translator agent per language, in parallel, each in
  its own `tool/turkish/<lang>/` folder; all four levels 100% in every language, 0 build errors. Lesson: the
  agents shared one scratch folder and one agent's script wrote Turkish into the Ukrainian A1.1 deck (369
  glosses, retranslated). Give every agent its own scratch folder.
- **Audio**: 1,001 new recordings; every one of the 8,287 spoken texts of A1.1–A2.2 has a clip. The first run
  stopped at 1,000; run `npm run audio` again until it records nothing new.
- **Reprint**: all 24 PDFs (four books, six languages): A1.1 and A1.2 the 4th edition (layout only), A2.1 and
  A2.2 the 3rd (guided); earlier printings in books-archive/. `tool/book-pdf-meta.mjs` read an edition
  constant's name with `[A-Z_]+` and stopped at a digit (A1_LAYOUT), and needs `n:` and `date:` spelled out in
  the constant (no spread).
- APP_VERSION 2026.12.01, changelog entry of the same day.

## Not done

- Not done: word help for the back-matter reading texts (needs a field on `BookExtra`); a transcript for the
  in-chapter listening exercises; "Hören" boxes that link a reading exercise where a level has too few
  listening exercises (the blurb says so); Polizei / Polizist and a few other look-alike drawings; the
  Impressum address.
