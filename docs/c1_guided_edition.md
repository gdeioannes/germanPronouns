# Deutsch C1.1 and C1.2, guided editions: what changed and why

Built 2026-12-03 in the shape of the B2 books (docs/b2_guided_edition.md): German-first, five days per chapter, the
extra spread on day 5. Not committed, not pushed, published PDFs not reprinted: previews went to GDI first
(Downloads/Deutsch_C1.1_guided_preview.pdf, Deutsch_C1.2_guided_preview.pdf). The run's scripts lived in the
session scratchpad; the book JSON files are the source now.

Who did what (see memory "ai-disclosure-models"): Claude Opus ran the work and checked every finding before it was
applied; writing, proofreading, learner read-throughs, exercise checks and fixes were Claude Sonnet agents (at most
four at a time); the new drawings are Gemini 2.5 Flash Image. No person has proofread these books.

## What the books gained

- **The extra spread in all 24 chapters** (four writers, six chapters each): 20 new words per chapter (480) with
  English, a C1 example and the whole plural, eight phrases (`words.verbs`), Wörter in Aktion, Weißt du noch?
  (C1.1 ch. 1 looks back at B2.2, C1.2 ch. 1 at C1.1), an 80–130-word model text, a task with sample answer, a
  three-point checklist. No new word repeats a word page of A1.1–C1.2 (3,595 words). 174 pages each.
- **Plurals**: 72 nouns that printed "–" for "same as the singular" print the whole plural (die Fenster, die Beamer,
  die Hämmer); "–" stays for nouns without a plural.
- **Decks**: `tool/build-vocabulary.mjs` reads the C1 books. C1.1 406 → 889 cards, C1.2 416 → 888; the old cards
  kept their order (overlays are keyed by index); counts updated in bundle, authoring and tool/german-first.
- **Hören**: 13 of 24 chapters pointed at a speaking quiz, a picture hunt or a shared recording. Every chapter now
  has its own (codes c1-93 to c1-108), chosen for the chapter's grammar (C1.1 ch. 10 Gleichwohl → the Humboldt
  essay; C1.2 ch. 5 umfahren → the radio feature with "schrieb … nicht um" / "umschrieb"). Box texts quote only
  phrases checked against each recording.
- **Listen exercises carry their own recording** (`Exercise.listenQuiz`, new): 14 practice exercises were built on
  another recording than their chapter's ("Museen gratis?" is the experts text); 11 printed a chapter code that
  played the wrong text (the other three would have after the Hören change). All 14 now print their own recording's code.

## Reviews

- **App exercises** (all 82 C1 exercises, 8 batches): 78 findings, about 65 applied to bundle, authoring,
  questions and both german-first mirrors, every fix mirrored into its English twin. Main pattern: intros
  promising phrases the passage does not have (Humboldt "gleichwohl, indes, demnach"; Gutenberg; Tagebücher;
  Bauhaus; Benin), counts that do not match ("Zwölf Sätze" dictations hold 30; "acht Aussagen" for 16), a few
  wrong accepted answers ("das Warten müde", "Während" for because of). Rejected: a word count measured at 737
  (agent said 900), "Mit Fragen wenden Sie sich" (idiomatic), "Dem Bericht entsprechend", "das Internet" (it is
  in the cinema text).
- **Teacher** (one proofreader per book on the new spreads): 63 findings, about 55 applied. Main pattern: 22 gap
  sentences that copied their word's example. Also sich verjähren → verjähren, sich verwehren → sich verwahren,
  a recall item with two right answers, 40 → 60 % = 20 Prozentpunkte.
- **Learner read-through** (six agents on page screenshots): 353 findings; one fixer per book applied about 195
  (pin glosses that described the photo, Max Bell → Berger, Frau Dr. Weber, untaught forms, two-answer items) and
  replaced 23 "Weißt du noch?" items in C1.1 ch. 8–12 that repeated earlier chapters.
- **Pictures**: 52 words moved to the corrected bk_ drawings of the A–B2 runs; 22 new drawings in
  assets/images/book_fix_c1_manifest.json (Hörsaal, Burg, Bühne, Zeche, Förderturm, Leinwand as canvas, Bank as
  bank …); abstract words without a picture now (Recht, Erfindung, Name, Klausel, Zitat, Glasplatte, Stufe).
- **Photos**: C1.2 ch. 11's opener was swapped in the rights audit and kept the old interior pins (Tapete on a
  tree): re-pinned. The Stolperstein caption no longer claims a fact the stone does not show.

## Template (all guided books, seen at their next reprint)

- Listening pages at the back with 16 questions ran into the footer: they get a flatter picture band first
  (`.extra.tight`).
- Bilder-Check: picture beside its line, four to a row (`tags.beside`), so article and noun fit.
- German "Schreib mit!" prompts name no number of sentences (the lines left on a page vary).
- C1.1 ch. 6 -lich tiles in two rows (the six words overlapped).

## Translations (2026-12-03, GDI: "go with the other languages")

The 36 English strings changed by the reviews were dropped from tr/ar/uk/fr/es first (180 stale translations),
then 991 items per language (955 card meanings, 36 help texts, each with its German) translated by one Sonnet
translator per language and reviewed by a second (tr 57, ar 35, uk 59, fr 59, es 49 corrections: false friends such
as billigen ≠ sanctionner, redigieren ≠ rédiger; women in the texts made men; Stolperstein as a figurative obstacle;
Bibel ≠ İncil). The reviewers found two English intros still stale (lesen_sprache listed connectors the passage lacks,
konnektoren said "Four" for six): fixed in English and in every language. All five 100 %, 0 errors; full test suite
green (3,575).

## Full read of everything that changed (2026-12-03, GDI: "review all the changes, find mistakes and fix them")

Every changed piece was extracted WHOLE (24 chapters, 39 changed app exercises, the 955 new cards: 1.86 M characters,
17 batches) and read start to end by fresh Sonnet agents with no list of earlier findings; every finding was checked
against the source before it was applied. Plus mechanical sweeps: german-first mirrors against the live text, numbers
in German/English twins, German tokens and numbers in the five translations, the whys sources, old values after every
fact fix.

What it found: real-world facts (Stolpersteine "Zehntausende" → über hunderttausend; Dessau housed the Bauhaus seven
years, not fourteen; the 2022 Benin declaration was signed by the German foreign minister and her Nigerian
counterpart, not "die beiden Außenministerinnen"); story contradictions (Opa Heinz refused retraining "mit sechzig"
but was 49 when the pit closed; Maya passes "beim dritten Anlauf" in the chapter where her third test fails; Max
"hat als Erster gelacht" where the dialogue shows him taking irony seriously; a newspaper text "six lines" short of
sixty while twelve lines are missing; a complaint letter refuting two claims that contradict each other); English twins
left behind by German fixes (the Vorlesung verb list, "verlaufen = elapse" teaching the very mistake the German
corrects, a garbled genitive tip, "je" added to the position-1 list); counts ("fünfzehn Aussagen" for 16 — set by me
from an earlier agent's miscount; a tip example "36 der 100" for 36 of 97); two recall items with two right answers;
a hint letter (k…) for "leid"; Solarpanel plural -s; three card meanings (Sprachregelung, Glück auf, sich verlaufen).
Mechanical: a stale tip in lesen_sprachbausteine about "lasen … kannten" (not in the passage; the mirror had the right
one), four stale mirrors, two whys sources out of step (one would have broken apply-whys), the authoring copies of new
exercises (kept under `quiz`) not reached by the first apply script. The C1.2 deck lost one duplicate card
("sich verlaufen"), so the five overlays were shifted by one place from card 595 to keep translations aligned.

Not changed, for GDI: about 40 tip check questions in C1 (≈190 in B1–C2) still ask in English while their options are
German — the German-first extractor only translated a check when its options were English; a check has no English
twin, so making it German removes the English for English-button users. App-link notes describing the level's extra
reading texts instead of the page's own reading are by design.

## Second fix round (2026-12-03, GDI: "do another fix round")

- Review of the review: a fresh agent read the 61 places the full read changed, old beside new with context: 60 clean; one
  more summary line promised a verb the lecture does not use (vermuten → annehmen, in German, English and five languages).
- Second, independent translation review (one fresh reviewer per language, all 955 cards and every changed help text):
  tr 9, ar 16, uk 14, fr 6, es 25 corrections. Typical: Bibel as "Gospel" (ar), Replikation as "simulation" (ar), women
  made men again in help texts (uk), Hinweis as "allusion" (fr, es), Abend as afternoon (es), clauses added that the
  German does not have (tr, fr, es), "Modul" for Abschnitt (tr, es).
- Lint sweeps (typography, repeated words, unbalanced quotes, answer keys against options, spread instructions against
  their answers, word-page plurals, duplicate cards): one readability fix ("wird zu zu + Dativ"); the rest is as
  designed (relative "das das", big-text options listing only the wrong choices).
- All five languages 100 %, full suite green; no book text changed, so the previews stay current.

## Audio (2026-12-04, GDI: "do it")

1,090 new recordings with Chirp 3 HD (56,550 characters: 480 book example sentences and model texts, 408 flashcards,
185 phrases, 6 dialogue lines, 4 edited reading passages, 7 lesson/question items); 0 failed. All 3,979 C1 texts have audio.

## Release (2026-12-04, GDI: "ok finish")

5th edition (GUIDED_C1 in books.ts, 174 pp, 51 / 45 MB), edition 4 in books-archive/, both PDFs stamped edition 5;
APP_VERSION 2026.12.04; changelog entry with a release banner naming C1.1 and C1.2 (banner strings in tr/ar/uk/fr/es,
adapted from the reviewed B2 banner; the Ukrainian one phrased without a gendered verb). C1 has no second-language PDFs
(German-first), so only en.pdf is printed.

## Not done, for GDI

Tag 5 is four pages; unreadable document photos (Fraktur Hausordnung C1.2 ch. 8, Friedhofsordnung ch. 12, Kurrent
poem ch. 11, Fraktur letter C1.1 ch. 5): a typed transcript or larger crop would fix them; "10 Wochen" plan line.
