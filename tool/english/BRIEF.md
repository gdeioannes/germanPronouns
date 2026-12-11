# Writing a level of the English course (English for Spanish speakers)

You write ONE level file, `c:/Projects/lq-english/tool/english/<level>.mjs`. The compact forms are in `tool/english/lib.mjs` (read it whole). Check with `node tool/english/build.mjs --check` (run from `c:/Projects/lq-english`) until YOUR level reports no problems; lines about other levels are not yours. Do not edit any other file. Do not start sub-agents. Do not commit. Work in many Write/Edit steps (append exercise by exercise), never one huge write.

## The model for form and depth
`c:/Projects/german_pronouns_articles/tool/spanish/a1_1.mjs` is a finished level of a sister course (Spanish for English speakers) in the same compact forms. Read at least its first 700 lines and one of each kind (fill, leer, escuchar, cloze, dictado, repetir, conversar, escribir, buscar, deck, scenes). Match its depth, its tone and its amounts. What changes:

| there | here |
|---|---|
| teaches Spanish, explains in English | teaches **American English**, explains in **Spanish** |
| `leer, escuchar, dictado, repetir, conversar, escribir, buscar` | `read, listen, dictation, repeat, converse, write, hunt` (see lib.mjs) |
| passage fields `es:` / `en:` | `text:` (the English) / `tr:` (its Spanish translation) |
| ids `es_a1_1_…`, structures `es11.…` | ids `en_<level>_…` (e.g. `en_a1_2_time`), structures `en12.…` |
| word lines `la casa = house` | `a house = casa`, `an apple = manzana` (countable noun with a/an), `water = agua`, `to work = trabajar` |
| `buscar(id, title, germanId, words(…), h)` | `hunt(id, title, germanId, spots(…), h)`: every spot `a / an / some word = español`, plus ` @ key` when your word differs from the German quiz's `.spots[].en` (look the quiz up by id in `assets/content/courses/de_cert_a1.json`; EVERY spot must be named; American word: faucet, closet, trash can, couch or sofa) |
| `people(…)` persons yo, tú… | persons I, you, he / she / it, we, you (pl.), they; forms separated by spaces, a two-word form with `_` (`do_not`) |

Everything a learner reads that is not English is **Spanish**: titles of tips, tip texts, checks' questions and whys, hooks, intros, `remember`, `mistakes` whys, table captions and headings, `exam`, the `why` of every sentence, question explanations, the module's `subtitle`, `canDo`, `themes`. Exercise titles and structure labels are in English ("The verb to be", "Reading: Five roommates"); the module `title` is English, its `subtitle` Spanish.

## The learner
A Spanish-speaking adult, anywhere from Mexico to Spain to Argentina, starting English. Neutral Spanish, tú, no regional slang, no vosotros in explanations; where the word differs give both once (computadora / ordenador, carro / coche, celular / móvil). Plain short sentences. Explain English **from Spanish**: say where Spanish speakers go wrong and why (the subject can never be dropped; adjectives go before the noun and have no plural; age with to be, not to have; no article before school subjects or meals; false friends; -s in the third person; sounds Spanish lacks). That comparison is the value of this course: use it in tips, traps and `mistakes`.

American English: spelling (color, center, traveled), words (apartment, elevator, cookie, soccer, vacation, restroom, check, fall), dates month first, 12-hour clock with a.m. / p.m., dollars. Where British differs, note it once in the tip that teaches the word: «(en inglés británico: flat)». Never mix the two in exercises.

## Rules (all of the model's rules hold)
- Correct, natural English. Re-read every sentence. No typo may remain.
- TEACH BEFORE ASKING: only grammar taught in an earlier exercise of this level, an earlier level, or this exercise. Words may be new if translated (in `vocab` or the sentence's Spanish).
- Every gap has exactly ONE defensible answer among the four choices: the sentence carries the clue (a time word, a name, a cue in brackets). Other valid spellings go in as ` / ` answers (I am / I'm where both fit). Wrong options are really wrong in that sentence. Contractions: use the straight apostrophe `'` in answers and options. This is the most common fault: check each one.
- No answer visible in a label, a cue or a group heading.
- The Spanish translation of each sentence is natural Spanish, not word for word.
- `why`: the reason for THIS sentence, in Spanish, ≤ 170 characters (cloze whys ≤ 150).
- Sizes (build.mjs enforces them): fill ≥ 18 sentences (19–22 is right), 4 tips each with a check of 3 options, at least two tips with a `visual`; reading and listening ≥ 12 questions (13–15), 3 options each, right position varied, passage ≥ 120 words at A1.1, ≥ 170 at A1.2, ≥ 200 at A2, 3 tips (one with a visual), `vocab` ≥ 8, `exam` line; dictation ≥ 20 lines; repeat ≥ 12 phrases; speaking and writing 3 tips, vocab ≥ 8; intro 320–600 characters; `table`, `context`, ≥ 2 `mistakes`, `remember` 2–3 on every fill.
- Visual kinds: `people`, `pairs` (helpers), and by hand `caseGrid`, `blocks`, `timeline`, `clock`, `places`, `moves`, `scale`, `tree`, `bracket` (copy the shape from the model file or from `"visual"` in de_cert_a1.json). The one that teaches the point fastest; never forced.
- Questions on a text are in English, simple enough for the level, each with its Spanish translation after the second `||`; the explanation (between) is Spanish and points to the place in the text.
- Texts must be INTERESTING to an adult: real places and true curious facts from the United States and the English-speaking world (a diner, a road, a library, a small town with a strange law, why the dollar sign looks as it does), people with a small problem, a turn at the end. Never generic. Every fact true and safe; leave out what you are not sure of. No real living person as a character. Characters never quiz each other on grammar. Listening = a dialogue with a `speakers` map, as in the model.
- NO exam or certificate brand names anywhere (no TOEFL, IELTS, Cambridge, TOEIC …), no "Task 1", no level prefix in titles. `exam` lines in general words.
- `converse` and `write`: the config object's `topic`, `practisePoints`, `scoringCriteria`, `priorityErrors` in Spanish; `targetVocabulary` in English; same shapes as the model (the short check: `minExchanges: 5`, 3 practisePoints). The help phrases to offer: «Slower, please» and «Can you repeat that?».
- `structures`: `['<prefix>.<slug>', 'English label']`; every `covers` id exists; every structure is covered; keep `<prefix>.vocabulary` last.
- `export const deck = { id: 'en_<level>_vocabulary', extra: \`…\` }` with 30–40 more useful words of the level's themes, not repeated from the vocab lists.
- `export const scenes = { <id>: '…' }`: one sentence in English for EVERY reading and listening (not the cloze): concrete people and objects, no text or letters in the picture, no logos, no flags, no real person's face.
- `module`: `level`, `title` (English), `subtitle` (Spanish), `canDo` (6, Spanish), `themes` (5, Spanish), `exam` (1 line, Spanish), `structures`.

## Order
Follow the exercise list in your task, in that order: grammar first, then the text that uses it. You may rename an exercise or swap a text's topic for a better one, but keep the grammar scope and the counts.

## When done
`node tool/english/build.mjs --check`, then `node tool/english/extract.mjs <level>` and read your level once as a learner would: fix every typo, every gap that could be two things, every Spanish that is not plain. Report in ≤ 15 lines: the counts, and anything you are not sure is right.
