# Deutsch B1.1 and B1.2, guided editions: what changed and why

Built 2026-12-01, in the shape of the A2 books (docs/a2_guided_edition.md), with one difference: B1 is
German-first (docs/german_first_guide.md), so the new parts and the guided chrome are in German. Not committed,
not pushed, published PDFs not reprinted. The scripts of the run lived in the session scratchpad: the book JSON
files are the source now.

## What the books gained

- **The extra spread (`Chapter.more`) in all 24 chapters**: 20 new plain words per chapter (480), with English
  meanings, a B1 example sentence each and the whole plural for nouns. Checked by script against every word page
  of A1.1–B1.2 and against each other, so every one is new. The A1–B1 books now carry about 2,540 different
  word-page words.
- Eight printed phrases per chapter (`words.verbs`, B1 never had them), "Wörter in Aktion", "Weißt du noch?"
  (eight items from earlier chapters; chapter 1 of B1.1 looks back at A2.2, chapter 1 of B1.2 at B1.1), a text
  after a model (35–75 words, German only: no `model.en`), a sample answer, a three-point checklist in German,
  the Kapitel-Check, `appQuizzes.mehr` (the level's deck and the rule of the chapter before), 24 page codes
  (b11/b12 mehr). 174 pages each (were 150), five days per chapter.
- **Plurals**: 68 nouns on the B1 word pages that printed "–" for "same as the singular" carry the whole plural
  (die Drucker, die Fenster, die Feuerwehren); "–" now means no plural.
- **Decks**: `tool/build-vocabulary.mjs` reads the book's word pages for B1 too. B1.1 332 → 816 cards, B1.2
  377 → 856. B1.2's deck had been built with older builder rules and a rebuild reordered its quiz cards from
  card 58 on; the old 377 cards were put back first in their stored order (the overlays are keyed by index).

## Layout (Book2.svelte)

- The guided chrome reads German in German-first books: day chip "Tag n von 5", the how-to page (spread item,
  five days, score, plural note), the contents' day table and plan line, the opener's day path, both spread
  pages (eyebrows, intro, fillers, checklist lead, Kapitel-Check rule and total).
- The plural on the spread's word list was glued to the word ("Qualifikation(pl. …"): Svelte dropped the
  space at the start of the span. Fixed for every guided book; the A books show it until their next reprint.

## Reviews

- **Teacher** (proofreader agent per book on a 708-line numbered extract): 35 + 33 findings. Main pattern: gap
  sentences that copied their word's example sentence (50 rewritten). Also: a plural subject with a singular
  noun, "hätten" for a real past problem, Gebäck given a plural, Lose = raffle tickets, a lowercase sentence
  start, a circle item with two right answers; gedeihen, wuchern, wissbegierig, gebührenpflichtig replaced by
  wachsen, verwelken, motiviert, kostenpflichtig. (The chapter 1 letter stays addressed to Frau Brandt: she is
  the interviewer in the reading; the Herr Brandt of the listening is another person.)
- **Layout scanner** (`tool/scan-book-layout.mjs`): no text past the edge, no overlaps (the cover badge is the
  known false alarm); spread pages fit at 88–96 %.

## Second round (same day): book, app exercises, five languages

GDI: "I need all, correction of books to the new edition, quizzes according to the new edition, and other languages".

- **Student read-through** (6 agents on page screenshots, 4 chapters each): 210 findings. Text applied by one fixer
  agent per book (64 + 79 fixes), mirrored into `tool/german-first/de/<level>/book/`. The B1.2 fixer's script
  appended its glosses again on each run ("(blood test)" six times, a grammar note six times): collapsed; scan for
  repeated text after any agent's script. Gap sentences over ~70 characters break the line around the gap: 19 shortened.
- **Pictures**: 29 words moved to the A1/A2 redrawn `bk_*` pictures (Wand, Mauer, Dach, Decke …), 38 new drawings in
  `assets/images/book_fix_b1_manifest.json` (prompts ask for NO readable words: the first CV, minutes, newspaper and
  report card came out in English), 6 abstract words without a picture now (Deutsche, Problem, Regierung, Schicht,
  Trauzeuge, die Bahn).
- **App exercises** (8 agents, all 84 B1 exercises): 229 findings, 204 applied by script to the bundle AND every
  source (authoring, questions, tool/german-first/de/<level>/app); 25 book links re-pointed so a page links only
  exercises whose grammar was taught. Notable: hoeren_zug's arithmetic, Koch's 28th birthday, VerpackG quotas from
  2022, "Sie/sie" items accepting one form only, intros quoting sentences the texts do not have.
- **Translations**: 38 changed English strings dropped from tr/ar/uk/fr/es first (a path keeps its old translation
  otherwise), then one translator per language: ~1,000 strings each, all five 100 %. Run `extract.mjs` WITHOUT
  `--lang` to refresh tool/turkish/en; compare against HEAD for changed paths. A deck rebuild after an exercise fix
  moved one card ("im Voraus vielen Dank" → "vielen Dank im Voraus"): put back at its index by hand.
- B1 books have no second-language PDFs (German-first); only en.pdf is printed.

## Release (2026-12-01)

4th edition (GUIDED_B1 in books.ts, 174 pp, 46 / 47 MB), edition 3 in books-archive/, 1,051 new recordings (all 4,004
B1 texts have audio), APP_VERSION 2026.12.01b, changelog entry. Reading intros now render *italics* (Book2.svelte).

**2026-12-02 follow-up (GDI):** the CV (b2b12_abschied_cv, ours, tool/make-documents.mjs) re-set large and dark on a
shorter sheet; the Fraktur page (b2b11_verein_recht) cropped to the "Vereinsrecht" section and the Fahrgastrechte form
(b2b12_umsteigen_form) above its half-cut line, from the print originals (uncropped copies kept as
static/img/photo/<id>_uncropped.jpg, gitignored); the folio on the photo page sits on a navy label (all books, seen at
their next reprint); B1.1 ch. 12 Hören now opens quest_b1_1_hoeren_urlaub (new code b1-88; it practises indirect
questions), so it no longer shares the Sprechen quiz. Then (GDI: "fix this"): every B1 chapter has its own Hören exercise now. B1.1 3 lesen_viertage, 4 lesen_ausbildung,
9 hoeren_elternzeit, 10 hoeren_fachkraft; B1.2 3 lesen_koch, 4 hoeren_durchsage (its practice exercise "Am Bahnhof" is
built on that announcement and had played another text before), 5 hoeren_mp3, 6 lesen_hochwasser, 8 lesen_hindenburg,
10 lesen_meistertrunk, 12 hoeren_zug; new codes b1-89 to b1-98; the box texts quote only phrases checked against each
text. All 34 PDFs reprinted for the footer label (same editions: only the label changed).
