# Deutsch B2.1 and B2.2, guided editions: what changed and why

Built 2026-12-02 in the shape of the B1 books (docs/b1_guided_edition.md): German-first, five days per chapter,
the extra spread on day 5. Not committed, not pushed, published PDFs not reprinted: previews went to GDI first
(Downloads/Deutsch_B2.1_guided_preview.pdf, Deutsch_B2.2_guided_preview.pdf). The run's scripts lived in the
session scratchpad; the book JSON files are the source now.

Who did what (for the changelog, see docs and memory "ai-disclosure-models"): Claude Opus ran the work and checked
every finding before it was applied; the writing, proofreading, learner read-throughs, exercise checks and fixes
were Claude Sonnet agents (at most four at a time); the new drawings are Gemini 2.5 Flash Image. No person has
proofread these books.

## What the books gained

- **The extra spread (`Chapter.more`) in all 24 chapters**, written by four Sonnet agents (six chapters each):
  20 new words per chapter (480) with English, a B2 example sentence and the whole plural; eight phrases per
  chapter (`words.verbs`); Wörter in Aktion (6 gaps), Weißt du noch? (8 items from earlier chapters, B2.1 ch. 1
  looks back at B1.2), a 60–100-word model text, a task with a sample answer and a three-point checklist.
  A check script rejected every word already on a word page from A1.1 to B2.2 (2,814 words) and duplicates
  between writers; 13 duplicates and a few rare substitutes were replaced. 174 pages each.
- **Plurals**: "–" meant both "same as the singular" and "no plural" (as in B1): 93 nouns on word pages and photo
  pins now print the whole plural (die Fehler, die Fenster); der Hammer was simply wrong (die Hämmer). "–" stays
  only for nouns without a plural.
- **Decks**: `tool/build-vocabulary.mjs` reads the B2 books too. B2.1 510 → 980 cards, B2.2 438 → 912. The B2.1
  rebuild reordered the stored cards from card 15 on: the old 510 were put back first in their order (overlays are
  keyed by index), then a book card that duplicated a quiz card ("die Kritik an" vs "Kritik an" + article) and four
  similar were dropped. Card counts updated in the bundle, authoring and tool/german-first intros.
- **Hören**: only 5 of 12 B2.1 chapters had their own listening; others pointed at a speaking quiz or a picture
  hunt, and three recordings served several chapters. Every B2 chapter now has its own Hören exercise (the 8 new
  texts per level, read aloud, count as listening), with a box text written from the recording; new audio codes
  b2-96 to b2-109. B2.2 ch. 10 does not use lesen_textergaenzung: it is a gap text, nonsense read aloud.

## Reviews

- **Teacher** (proofreader agent per book, 732-line numbered extract): 9 + 14 findings, 22 applied (glosses,
  uncountable nouns given a plural, a signature, a recall item with two defensible options).
- **App exercises** (all 89 B2 exercises in 8 batches, Sonnet proofreader agents): 59 findings, 56 applied by
  scratch apply_app.mjs to the bundle AND every source carrying the quiz (authoring, questions, german-first app).
  Notable: "Hätte der Sommer anders gewettert", "Hast du Zucker? – Ja, ich habe welche", two garbled lesson
  sentences ("Bei mit Adjektiv"), the Bürgerrat handed over its report in February 2024 (not January), intros
  promising "sieben Fragen" (16) or "Zwölf Sätze" (30), correct answers rejected (sich bewerben auf, Anstelle,
  Mit guter Planung). Not applied: removing "Doch" + verb (literary but correct); "Wein in Plastik" since 2022
  (not verified either way).
- **Learner read-through** (six Sonnet agents on page screenshots, four chapters each): 342 findings. Text applied
  by one fixer agent per book (about 165 + 100 edits, mirrored into tool/german-first/de/<level>/book/), idempotent
  scripts, doubled-text scan clean. "Richtig oder falsch?" titles that only asked to circle became "Was steht im
  Text?"; Herr Bell became Herr Berger (Max signs Max Berger).
- **Photos**: three openers swapped in the rights audit (8a8a40af) kept the pins of the old photo (a laptop and an
  office chair pinned on a plywood café booth): B2.1 ch. 10 and 12 and B2.2 ch. 10 re-pinned on what the new
  photos show; B2.2 ch. 6 "Standuhr" sat on a coin machine (pin replaced by das Schild). A chapter needs six pins
  (test).
- **Pictures**: 35 words pointed at another word's drawing (Klassenzimmer → schule, Antrag → formular, Fleisch →
  wurst, Hütte → haus …). Six reuse the corrected A/B1 drawings (bk_wand, bk_boden, bk_dach, bk_platz, bk_spiegel,
  bk_rasen); 29 new ones in assets/images/book_fix_b2_manifest.json (prompts ask for NO readable words; contact
  sheet checked).
- **Template**: long speaker names (Bürgermeister, Journalistin) broke in the 22 mm name column; a dialogue with
  a name longer than ten letters now gets a 31 mm column (`.dialogue.long-names`, all books at their next reprint).
- **Layout scanner**: 174 pages each, nothing past the edge, no overlaps (the cover badge is the known false alarm).

## Final review round (same day, GDI: "finish all reviews")

- **App batches 1 and 5 read again** in full (the first read used one-line-per-exercise extracts that agents
  read only partly): 6 more fixes (a garbled "Präfix um das ge-", "Vier Satzanfänge" for three, a word count).
- **New deck cards** (944, both decks, Sonnet proofreader agents): 24 findings. The decks had been built before
  the proofreading and fixer rounds, so they were rebuilt from the corrected books (old 510/438 cards first in their
  stored order, duplicates dropped): B2.1 979 cards, B2.2 908. Glosses fixed at their source in the book (Termin
  = date, appointment; Fieber = fever; Schuh = shoe; Solaranlage; Ersatzteil; der Tofu …); grammar-label cards
  (wer, was, von, sich lassen) added to DROP_PAIRS in tool/build-vocabulary.mjs.
- **Book → app links**: 244 links checked against the chapter where each quiz's grammar is taught. Same pattern
  as B1 (a chapter's own quiz on its word page; speaking quizzes recurring); no link to a later chapter's grammar.
- **In the browser** (dev server, puppeteer): all 91 B2 quizzes and the 38 new codes (Hören + spread pages) load
  without errors (only the dev-only CORS call for sentences not yet recorded). 13 fill-in quizzes played through
  in Type mode with the stored answers, two-gap items included: every one "10 of 10".

## Release (2026-12-03)

5th edition (GUIDED_B2 in books.ts, 174 pp, 45 / 46 MB), edition 4 in books-archive/, 1,069 new recordings (all
4,353 B2 texts have audio), the 944 new or changed English strings translated into tr/ar/uk/fr/es by one Sonnet
translator per language and reviewed by a second (12/22/45/38/34 corrections; "Termin" checked in every language:
appointment, never deadline), APP_VERSION 2026.12.03, changelog entry. Translations run after the corrections, from
a fresh extract: 0 missing keys, 100 % in every language. B2 has no second-language PDFs (German-first), so only
en.pdf is printed.

## Review of the review (2026-12-03, GDI: "check that the review doesn't have mistakes")

Four fresh Sonnet agents read only what the correction round had changed: the 358 corrected German/English strings
old-beside-new (two agents), and the 939 new flashcard meanings in Ukrainian and Turkish (one each, the two languages
with the most review corrections). Result: no wrong German in any NEW text, and no fix that made an item worse. Two
real finds, both the same failure mode — a fix changed a fact in one place and left a neighbouring mention untouched:
the baker's start time ("halb vier" in the intro, "um vier" still in two lesson examples; the recording says she is
AT work at four), and "Sechs Sätze haben gar kein wenn" in a dictation intro written for twelve lines (the pool is 30,
half without wenn). Both fixed in every source. Five items the agents could not judge from fragments were checked by
me in full context (an error-finding prompt, two one-answer checks, a seven-row table, a gap whose answer is not the
added clause): all fine. Ukrainian: 3 wording improvements; Turkish: 9 (one suggestion, "gecelik" for nächtlich,
rejected — it is the nightgown word the previous review had removed). Overlays rebuilt, 1 clip re-recorded.

## Full read of everything that changed (2026-12-03, GDI: "you need to read everything that changed")

The review-of-the-review had read only fragments; GDI asked for the whole text. Every chapter and quiz whose text
differed from HEAD was extracted WHOLE (24 chapters, 41 quizzes, the 939 new cards: 1.7 M characters, 18 batches)
and read start to end by fresh Sonnet agents with no list of earlier findings; I verified each finding against the
source before applying it. Result: 44 findings, 31 applied, 13 rejected as wrong or defensible.

What it found that no earlier round could: (1) a whole-chapter contradiction — B2.2 ch. 3 has a real hut sign
"erbaut 1892" on the document page while the dialogue said a 1938 map proves "diese Hütte wird es damals noch nicht
gegeben haben" (now: the hut stood, the paths did not); (2) the dominant failure mode of the correction round, in
nine more places: a German fix whose ENGLISH TWIN still said the old thing — the farmer renamed Rainer→Rauner,
Zucker→Milch, um vier→halb vier, "verb + auch"→"auch + verb", 320→280 words, Twelve→Thirty sentences, "Vier"→"Drei"
Satzanfänge; (3) three grammar slips of our own: "dieses Tofu" after the card became der Tofu, "hat … und beginnen",
and "als ob + Indikativ" in the dialogues of the very chapter that teaches als ob + Konjunktiv II; (4) a tip that
said the opposite of what it meant ("ohne dass es unterstützt worden wäre" for "without support"); (5) a
find-the-error item with no error, a "solange" used for "inzwischen", a singular/plural seam (Zieht → Zieh), a
mangled map/hut fix candidate I did NOT take. A final mechanical sweep of every German/English intro pair for number
drift caught one more (Homeoffice 280/320).

Rejected on purpose: "für einen Handyvertrag unterschreiben" (correct), "Kohle –" (die Kohlen exists), "Komm halt
rein" and "es gibt noch eine" (defensible), Erstere/Letztere capitals (correct), "wann er kommt" (the chapter wants
Konjunktiv I), "Kenntnis never listed" (it is, in the same exercise), "Bedarf für" (moved to an + Dat instead).

Lesson, now a rule for every content run: after ANY fix to a German string, grep the quiz/chapter for the OLD
value in every language twin (introEn, hookEn, whyEn, en.text, the EN translation of a reading) and in the mirrors;
and after a count or time fix, grep for the old number. Fragment review cannot see these; only whole-piece reading can.

## Not done, for GDI

Tag 5 is four pages in every guided book; Seiten-Challenge boxes per page; unreadable document photos (Fraktur
page, 1932 contract, letter photo: a typed transcript would fix them); dictionary pages that leave out pin words;
narrow Bilder-Check answer lines; the dictation intros of B1.1 and C1.1–C2.2 still say "Zwölf"/"Fünfzehn Sätze"
(the pools hold 30). Then: translations of the changed strings (the B2 overlay tests fail until then), audio,
edition bump, reprint, changelog.
