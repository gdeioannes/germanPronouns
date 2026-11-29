# Deutsch A1.1, second edition: what changed and why

Built 2026-11-28. Not pushed, the PDF not reprinted. This note is the design record: read it before touching the extra spread, the day plan or the first quizzes.

## Why A1.1, and why these changes

The November analytics (629 external visitor-days): A1.1 is 272 of 857 book downloads, 190 of 321 reader opens and 131 of 186 quiz user-days. 228 of 307 downloaders took only A books. Most of them study alone and never open the app after the download, so the book has to carry the course by itself.

Three measured gaps:

1. **Vocabulary.** The first edition printed 254 words, all of them nouns with a picture. The 96 phrases and verbs authored for each chapter (`words.verbs`) were in the file, recorded as audio and shown on the web page, but never printed. A learner finishing the book had met "der Stuhl" but no page listed "nicht", "aber" or "brauchen".
2. **Nothing told a solo learner where to stop, or whether to go on.** Every exercise looked equally mandatory, the free writing had no model and no answer, and a chapter ended on three QR codes.
3. **The first two quizzes lost people before the first question.** Of 95 first-quiz openings since 22 Nov, 28 finished, 38 did nothing at all, 27 read lesson steps and left, 2 answered and quit. Nobody quits in the middle; they leave on the opening screen.

## Three voices

The work was done as three roles. Where they disagreed, the resolution is what was built.

**The teacher** (quality of learning): a word is learned in a sentence, met again a week later, and used in a text of one's own. Nothing may be asked that the book has not taught. A solo learner cannot assess a free text, so every free task needs a model and something concrete to check.

**The designer** (the page and the screen): the ten existing pages are full, most of them already shrunk by the fit pass, so nothing more goes into them. New content gets its own spread. On a phone, the first screen must be the thing itself, not a description of it.

**The student** (alone, beginner, twenty-five minutes at a time): "What do I do today? Am I allowed to go on? How do I say that I don't understand?"

Disagreements settled:

- *Core and optional exercises (designer) or everything mandatory (teacher)?* Neither. The chapter is cut into four days of about 25 minutes. Every page carries its day. That answers "where do I stop" without declaring any vocabulary optional.
- *Lesson first (teacher) or question first (student)?* The lesson stays first for a cold visitor, because A1.1 questions cannot be answered untaught, but its start button moved above the picture, onto the first phone screen. A visitor who comes from a book page has read the rule on paper and lands on the questions.
- *Listening game as the first screen (existing) or teach first (teacher)?* The numbers quiz now opens on the board with each word written on its button: tap, hear. The game starts from a button under it. First tap is German, and nobody is tested on a word they never met.

## The book

Schema in `src/lib/domain/book2.ts`, content in `assets/content/book2/de_cert_a1/a1_1.json`, pages in `src/lib/components/book2/Book2.svelte`.

- **`Chapter.more`: a new spread, pages 9 and 10 of a twelve-page chapter.** A book has it in every chapter or in none (`pagesPerChapter`); the other eleven books are unchanged ten-page chapters.
  - Left, "Wörter in Aktion": the words no photo shows, in three groups (verbs, describing words, small words), each with a sentence. Then the chapter's phrases, printed at last. Then one exercise that uses the page.
  - Right, "Weißt du noch?": eight questions on earlier chapters only (chapter 1 looks back at its own day 1). Then "Schreiben": a short model text by Maya or Lena, ruled lines with sentence openings, three points to check, and a second set of lines to write it again from memory. Then the "Kapitel-Check".
- **Kapitel-Check.** Four scores to fill in (both Mini-Checks, the Bilder-Check, the look back), a pass mark at three quarters, and one rule: below it, repeat only the lowest line tomorrow, then go on anyway. Never a whole chapter.
- **Four days.** `SITTINGS` in the domain file. A chip beside every page's eyebrow ("Tag 2 · day 2 of 4"), four tick boxes on the opener, four per chapter on the contents page (48 boxes, eight weeks at six a week), two paragraphs on "How this book works".
- **Model answers.** `model` on a `gaps` exercise prints in the key as "For example: …". Every free task of A1.1 has one; the two that depend on a photographed sign ("Du hast 10 Euro", "Deine Bestellung") use prices the key already reads off it.
- **Chapter 1** gained four survival phrases (Wie bitte? Ich verstehe nicht. Noch einmal, bitte. Langsam, bitte.) and asks "Welche Sprachen sprichst du?" instead of "Was sprichst du?".

Counts: 254 pictured words + 230 plain words = 484, plus 96 printed phrases. 172 pages (was 148).

The spread is a page part of its own, `mehr`: twelve new page codes (a11-93 to a11-104), a section on the web chapter page with the words, their sentences read aloud and the three exercises to check, and an app list (the level's word deck and one quiz from the chapter before). Existing parts, exercise numbers and codes did not move, so first-edition printouts still land on the right exercise.

## The quizzes

- `NumberBoardQuiz.svelte`: the intro card is gone. The opening is the board with digit and word on each button; `number_board_stage stage=meet` fires on the first tap.
- `Lesson.svelte`: on the hook step the two buttons sit right under the headline.
- Quiz page: with the `?book` flag a lesson quiz opens on Practise.
- `ReleaseBanner.svelte`: not on exercises, games or a code's landing page.

Left alone on purpose: the Book or App question on a code's landing page (a decision of 2026-11-18).

## Not done, and why

- **The PDF is not reprinted** and `BOOK_EDITION` / `BOOK_PAGES` (131, already stale) are not bumped: both belong to a release. `node tool/gen-book2.mjs A1.1 --web`, twice.
- **No recordings for the new words and sentences.** They are registered in `spoken-texts.ts`; until `npm run audio` runs, the web page speaks them with the device voice.
- **The five translated editions show the new pages' content in English.** The interface strings are translated (24 per language); the chapter content (glosses, intros, checklists) needs the usual overlay run in `tool/turkish`.
- **A1.2 to A2.2** keep the old shape. A1.2's word pages are half recycled nouns; it is the next candidate.

## How to judge it

The `quiz_left` events (live since 26 Nov) and the page codes are the instrument. Compare, two weeks after release: first-quiz openings that end with zero answers (was 65 of 95); `number_board_stage meet` against `quiz_started` for the numbers quiz; scans of `…/mehr` codes per chapter, and of any chapter 2 code against chapter 1 (was 3 against 55).

## The two reviews, and what they changed

**Teacher** (the proofreader agent, all 608 new lines): no grammar, case, plural or spelling errors, no gap with a second right answer. Nine smaller points, all applied: the screwdriver no longer "zieht die Schraube", "Das Bier ist klein" became "Das Kölsch ist klein", the opposites exercise says one opposite comes from chapter 2, three glosses were sharpened.

**Student** (a fresh agent that saw only the finished pages of chapter 1, as a reader with no German): applied are English under the opener's caption and questions in all twelve chapters (`opener.en`), English beside the four day labels, "pl." before a whole plural plus a line on plurals and on printing the answer pages, English hints on the doorbell questions, a solved example and taught verbs in "Verb first", English on the chapter 1 question table, "the part where you lost the most points" instead of "the line with your lowest score", and a day label on the dictionary page.

Open, from the student, not done:

- **Day 2 is the heaviest** (two grammar pages and the document). Five days of 20 minutes may be truer than four of 25; that changes every "four" in the book and its translations, so it waits for a decision.
- **Chapters 2 to 12 were not read as a beginner.** Chapter 1 had German-only questions and a task with untaught verb forms; the others probably have some too.
- The generic "Your turn" prompts ask for three sentences on one or two lines, and the document page's prompt ("every German word you can read on the photo") does not suit every photo.
- The Seiten-Challenge box does not say what its numbered boxes count.
- On the phone, the lesson's headline is long and the round arrow competes with "Start the lesson".

## Space, measured (same day, after the reviews)

Every page was measured in the browser: how far the fit pass had shrunk it, how much ruled filler it carried, how much was empty. Before: 38 pages had shrunk their type to 77–88% while keeping two ruled lines under a prompt that asked for three sentences; a portrait photo floated beside a table left a blank block and pushed one grammar page to 77%; picture dictionaries with 20 words left up to 87 mm empty; the short texts at the back stood in the top half of their page; the key was set at 7 pt on pages a third empty.

What a guided book now does (all behind `.guided`, so the other eleven books print as before):

- **Lines give way before type shrinks** (`fitPage`). The "Schreib mit!" block is dropped first and comes back whole only with room for three lines, as two bare lines with room for two, else not at all.
- **The grammar photo is a low band** across the page, and is lowered, then dropped, before any type shrinks.
- **The picture dictionary sizes its tiles** to the word count (`dictTiles`): three to five columns, pictures up to 42 mm.
- **Short pages grow** (`growPage`): the texts at the back and their questions step up to 12.6 pt with a taller photo; the key steps up to 8.4 pt where its columns allow.

Result: body pages average 97–100% type (two pages remain at 84%, none below); dictionary pages average 23 mm free instead of 37, with no page over 34.

## Beginner read-through of chapters 2 to 12 (same day)

The student reviewer read the rest of the book in three batches, as a reader who knew only the chapters before. Applied: "–" in the plural field meant two things, "no plural" (Kaffee) and "same as singular" (Zimmer), and printed as "no plural" for both; 44 nouns now carry their real plural. 101 words pinned on the openers had no picture and were missing from the dictionary pages; they now have one where a drawing exists. A box on die-words after auf/unter/an (an *der* Wand) was missing from chapter 4. Times (um sieben, um halb fünf, am Nachmittag) were used in chapter 6 before any page listed them. Facts that repeated a box on the same page were replaced in chapters 2, 4, 5 and 8, and the "Three kinds of where" box in chapter 7 doubled its table. The S-Bahn map, the passport and the café menu print as whole sheets now (`tall`); the passport is a green 1950s one and the book said red. Words asked before they were taught got a gloss on the page (möchte, zusammen, mal, Rest, gibt es, zwischen, aussteigen, man, Laden, Zaun, Kasten); the flight to München was not on the board photo and the question went; Lena's family tree had a sister the dialogue denies.

Not done: the four compass drawings look alike at tile size; the hardware-shop sign and the telegram header are too small to read, so their questions stay but a reader may skip them; chapter 12's "gern" lines and "in den Bergen" lean on A1.2; two chapters share a recording with another chapter because A1.1 has five listening exercises for twelve chapters.

## A1.2 in the same shape (2026-11-29)

Built overnight as a scheduled run. No answer had come on four or five days per chapter, so A1.2 has **four**, like A1.1.

- **`more` in all twelve chapters**: 235 plain words with a sentence each, checked by script against every word page of A1.1 and of the earlier A1.2 chapters (one overlap left on purpose: *einfach*, here the single ticket). A phrase list per chapter, written from the readings (96; A1.2 had none). A words exercise, a look back that reaches into A1.1, and a text after a model: shopping note, WG note, course registration, message from a station, invitation, a day in six sentences, the way to my home, table reservation, sick note, my weekend, a recipe, the answer to an invitation.
- **Model answers** for all 16 free tasks, **English under every opener's** caption and questions, twelve `mehr` page codes, the app list (word deck + the rule of the chapter before).
- With the spread in every chapter the book is guided: 172 pages, day plan, Kapitel-Check, the space rules. Body pages below 90% type: 4 of 120 (reading pages averaged 85% before).

**Teacher** (proofreader, 684 items): no grammar errors; 13 points applied, the two that mattered being a model that used "ich will" to an office against its own checklist.

**Student** (three batches, one agent at a time), applied:
- `model.en`: the model text's English, small under it, in both books (the readings had it, the models did not).
- 51 plurals that printed "no plural" for nouns that only keep their form (Zimmer, Lehrer …).
- "die Bank" the bank was drawn as a park bench in A1.1 and A1.2; it now has the bank drawing, and the bench its plural Bänke.
- Nine pinned words that sat under the "Wörter zuerst" label, in both books.
- Split verbs appear on the plain-word pages from chapter 1 and are only explained in chapter 6: the verb column says so, and the checklists no longer speak of "the front part" before then.
- Three documents print whole (`tall`): the timetable, the bus plan, the chalk board. Glosses where a question used an untaught word; a box on Können Sie / Könnten Sie; a box on why sein, which also names das Perfekt; Mini-Check items that read "kochst / du du" rewritten as whole choices; ambiguous gaps given a cue; writing frames that now have the lines their instructions promise; facts that repeated a box replaced.

Open, from the student, not done: pictures that mislead at tile size (Wand, Boden, Preis, Tafel, Herd/Ofen, Brief/Umschlag/Adresse; "das Rezept" lost its doctor picture and is unpictured); chapters that share a recording or tutor with another chapter; "Richtig oder falsch?" as the name of a two-way choice; the Seiten-Challenge boxes say nowhere what they count; day 2 and day 4 are the heavy days, which is the four-or-five question again; the ghost-train house rules and the 1949 handwriting are above the level.

## Five days, and the phone screens (2026-11-29, later)

GDI decided: **five days per chapter**, one new rule per sitting. Day 1 words and story, day 2 the first rule, day 3 the second rule and the real document, day 4 practice, day 5 the extra spread and the chapter's end. About 20 minutes each, 60 boxes, ten weeks. `SITTINGS` has five entries; the chip, the opener's plan, the contents table and "How this book works" follow it, in all six languages.

The quiz stage went ahead without new analytics (GDI: do not wait for them). A student pass over the first screens of fifteen exercises on a phone, one of each kind, changed the shared screens:

- **Lesson cover**: it always states the time ("Lesson · 4 rules · about 5 min"); the skip is a real button that says "Skip to the exercise" (the link read "I know this", which a beginner does not); the round next arrow is hidden on the cover, where the button already leads on; the headline is smaller on a phone.
- **Exercise header on a phone**: the title has its own row under the buttons. Beside them it had ninety pixels and read "Personalp…", "Lesen:…".
- **Fill-in card on a phone**: the Book chip and Word help take a row of their own; floated beside the label they broke it into "(DER/DIE/DA" and "S)".

Left open from that pass: category labels above a fill-in are German or grammar shorthand ("BESTIMMT", "NOM."); listening and dictation have no way forward with the sound off; the speaking check shows its whole prompt at once; the writing exercise opens on an empty box; header icons have no words; several lesson covers reuse a photo that does not fit the topic.

## The open list, closed (2026-11-29, night)

- **Labels above a fill-in**: the German label stays (it is the key a learner's statistics are stored under) and A1–A2 print its meaning under it: "bestimmt (der/die/das)" → "the", "Partizip II" → "the past form: ge…". The map is `src/lib/domain/labelGloss.ts`, about fifty labels, in all five second languages.
- **Sound off**: listening and dictation always offer the text. With the Settings switch off the button reads "No sound? Read the text"; the switch now only decides the wording.
- **Pictures that misled at tile size**: eighteen new pictures with ids of their own (`bk_*`), so decks and exercises that use the old drawings do not change. Fourteen are generated (`assets/images/book_fix_manifest.json`): one room drawn three times with the wall, the floor or the ceiling filled; a departure board for *die Tafel* at the station; a parasol for *der Schirm*; cooker, oven and cookbook for the kitchen chapter; a written sheet, a closed envelope and a ringed address; one euro coin, three cent coins. The four compass pictures are drawn by `tool/draw-compass.mjs`, because the image model would not keep the letter. *morgen* (tomorrow) lost its sunrise picture.
- **Release, five languages**: GDI first decided English and German only, then (same night) asked for the other languages after all. About 1,420 new or changed strings per language (all in the 24 book chapters; the app quizzes were already translated), one translator agent per language in turn following docs/<language>_guide.md: Turkish, Arabic, Ukrainian, French, Spanish. Every language 100% with 0 errors. All twelve A1.1/A1.2 PDFs reprinted as the 3rd edition (172 pages); the 2nd-edition files are in books-archive/.
- `tool/gen-audio.mjs` transforms the text collector before loading it: the cold transform took about fifty seconds and the module runner gives up at sixty.

## Versioned PDFs (2026-11-29, night)

Every book has an edition list in `src/lib/content/books.ts` (`SET_PRINTINGS` plus a book's own `edition`). The edition is on the imprint page, in every page footer ("A1.1 · Ed. 3"), in the PDF's document info and on a plain `%lq-meta edition=N` line (`tool/book-pdf-meta.mjs`). `tool/gen-book2.mjs --web` keeps the file it replaces as `books-archive/<name>_e<N>.pdf` (private, not deployed) when the edition changes; the download address never changes. Each book page lists its editions. All language editions of a book share its edition.

## Review of the twelve PDFs (2026-11-29, morning after)

Layout: every page of all twelve A1 books scanned on the dev server (fit report, text past the
page edge, clipped boxes, overlapping text runs, pin labels on each other). Three real faults,
all fixed: the French back cover ran 3 mm past the page (the back cover now joins the fit
pass), the roof pin on the A1.2 "Eine Nachricht" opener sat on the page heading in Arabic and
French (moved from y 3 to 7), the Ukrainian contents head broke "СТОРІНКА" in two (nowrap).
"Free." on the back cover was the one untranslated word; "home-made / expensive" on the A1.1
café page stayed English in all five languages because every word of it also occurs in some
German quiz string (ALWAYS_EN in tool/turkish/lib.mjs now names it). A function-word sweep of
every text run found no other English outside the credits page and the imprint's address
placeholders.

Translations: one reviewer agent per language read all ~1,420 new strings beside the English
and the German. Corrections: tr 45, ar 27, uk 94, fr 19, es 20. The same mistake in four
languages: Frau Huber's recipe (A1.2 rezept) is written with Sie in German and was translated
informally; also "Wo waren Sie gestern?" as tu/ти/tú. Other kinds: glosses that missed the
German (dürfen as "can", müssen nicht), terms not matching the earlier chapters (helper vs
допоміжне дієслово, auxiliaire vs verbe de modalité), regional words (Swiss "je me réjouis",
Spain-only "cotilla"), feminine-only glosses for Kollege · Kollegin, glosses too long for a
label. Fix files and reports stayed in the session scratchpad; the results are in
tool/turkish/<lang>/ and the rebuilt overlays. "Wir können Du sagen" → "du" in the English and
all translations.
