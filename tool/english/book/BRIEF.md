# Writing a chapter of an English book

The four English books (English A1.1, A1.2, A2.1, A2.2) are the paper half of
the course `en_cert_a1`: **American English for Spanish speakers**. They are
printed by the same engine as the twelve German books (Book v2,
`src/lib/components/book2/Book2.svelte`), so a chapter is the same data shape:
`Chapter` in `src/lib/domain/book2.ts`, exercises and grammar blocks in
`src/lib/domain/companion.ts` (`Exercise`, `LearnBlock`). Read both type files
first, then one German chapter as the model of length and density:
`assets/content/book2/de_cert_a1/a1_1.json`, chapter `markt` (n 3).

## Where things go

- One file per chapter: `tool/english/book/<stem>/NN-<id>.json` (e.g.
  `a1_1/03-from.json`), a single JSON object of type `Chapter`.
- `node tool/english/book/assemble.mjs <stem> --check` must pass for your
  chapters (it checks duplicates, pictures, photos, quiz ids, answers).
- Never edit the German books, the course files (`tool/english/a*_*.mjs`,
  `assets/content/courses/…`), or `src/`.

## The two languages (field names are historical)

- `de` = **English**, the language taught. `en` = **Spanish**, the reader's
  language. `title`, `world`, `opener.caption`, `opener.questions`, reading
  `lines`, document `caption`, exercise `title`: English. `subtitle`, every
  `intro`, `instruction`, `note`, `fact`, block `title`/`note`/`text`,
  `canDo`, `opener.en`, `reading.en`, appQuizzes `for`/`note`: Spanish.
- Spanish: neutral Latin American, **tú**, short sentences, no Spain-only
  words (no vosotros, ordenador, móvil, vale). English: American spelling and
  words (color, apartment, check, fall, restroom, cell phone).
- Bilingual group titles follow the pattern `"At the table · en la mesa"`.
- In explanations, mark English words with `*asterisks*` (italic) and the
  important part with `**double**`, as the German chapters do.

## Words

- Word items are **bare nouns, no article**: `{ "de": "mailbox", "en": "buzón", "image": "…" }`.
  `pl` only for an irregular plural, written whole (`"pl": "children"`).
- 28–34 words in `words.groups` (3 groups), of which at least 6, better 10–16,
  are pinned on the opener photo (`opener.labels`, with x/y). A pinned word
  also appears in a group only if you want it in the picture dictionary with
  another picture; normally it is in `labels` only. No word twice.
- `image`: an existing picture `static/img/<id>.webp`. About 1,900 exist,
  drawn for the German course and language-neutral (`apfel`, `cpd_…`, `cp_…`,
  `bk_…`, `card_…`, `en_…`). Find one with `ls static/img | grep -i <german or english word>`
  and LOOK at it (Read the file) before using it: the exact thing only, never
  "near enough". No picture → leave `image` out (the word prints in the list).
  Do not generate new pictures; list the concrete nouns left without one in
  your report.
- `words.verbs`: 10–14 "sentences to take away": `{ "de": "to cost · It costs …", "en": "costar · Cuesta …" }`.
- `more.words`: the 18–24 words no photo shows (verbs, adjectives, small
  words), each with `eg`, an English sentence the reader can already read.

## Teach before asking

A page may only use English the reader has met: this chapter's words and
rules, and earlier chapters'. The order of rules is the course's (see the plan
below). A reading may carry a few new words if `words` teaches them. An
exercise never asks for a word or form that no page before it has taught.
Chapter 1 assumes nothing at all.

## The parts of a chapter (twelve pages)

1. **Opener** (`opener`): a real American place in one landscape photo that
   runs over two pages. `caption` one English sentence a beginner can read
   with the word page; `questions` three easy English questions about the
   photo; `en` the caption and questions in Spanish; `fact` (Spanish) one true
   thing about the place worth knowing. Pins: `labels` with `x`/`y` in per cent
   **of the right-hand page**, which shows the right half of the photo. Make a
   grid picture of that right half (crop with sharp, draw a 10 % grid, Read
   it) and place each pin on the thing itself; `side: "left"` puts the tag to
   the left of the dot (use it for x > 70). Keep pins out of the top-left
   corner (the page label) and below y 92.
2. **Reading** (`reading`): 12–16 lines of dialogue or short prose with the
   cast (below), in the place. One small story with a turn in it, something
   that happens; never people quizzing each other on grammar. `intro`
   (Spanish) sets the scene in two sentences. `en`: the whole text in Spanish,
   lines separated by ` · `. Two `photos` with English captions. Two `tasks`
   (a `circle` and a `write`/`match`). `fact` in Spanish.
3. **Grammar, two pages** (`grammar[0..1]`): `heading` English, `subheading`
   Spanish, 3–5 `blocks` chosen because their shape fits the rule (a `table`
   for a paradigm, `slots` for word order, `pairs` for equivalents, `box`
   tone `watch` for the mistake Spanish speakers make: *I have 20 years*,
   *is raining*, *the my book*, adjectives with -s, missing *it*). Each page
   ends in a `check` titled `"Mini-Check"` with exactly 6 items, and has a
   `fact`. The first page may have a `photo`.
   Compare with Spanish where it helps (`ser/estar → to be`), and name the
   trap. Pronunciation hints as «uocht», the way the course writes them.
4. **Document** (`document`): something America prints: a menu, a bus
   schedule, a yard-sale flyer, a form, a listing. It is typeset by us (see
   below), `photo` id ends `_doc`. `caption` English (it is the page's
   heading), `intro` Spanish, two `tasks` whose every answer can be read on
   the document, `fact` Spanish. `tall: true` for a portrait sheet.
5. **Practice** (`practise`): 7 exercises, mixed kinds (`gaps`, `circle`,
   `write`, `match`, `sort`, `tags` with pictures, `clocks` where it fits),
   6–10 items each, growing harder; one with `"listen": true` built on the
   chapter's recording (`listenQuiz`): its questions must be answerable from
   that listening exercise in the course (read its text in
   `tool/english/<stem>.mjs`). The engine adds a picture check at the end.
6. **The extra spread** (`more`): `words` (above), `use` (an exercise on those
   words), `recall` titled `"Do you remember?"` using ONLY earlier chapters
   (chapter 1: its own first pages), 8 items; `write`: `title`, `intro`
   (Spanish), `model` `{ by, de, en }` (five English lines by a cast member,
   and its Spanish), `task` (a `gaps` exercise of 5 sentence openings with no
   `answer`, plus `model` for the key), `checklist` (3 Spanish lines).
7. `canDo`: exactly four Spanish lines, "Puedo …".
8. `appQuizzes`: for each part id (`woerter`, `lesen`, `grammatik-1`,
   `grammatik-2`, `alltag`, `uebungen-1`, `uebungen-2`, `mehr`: the ids stay
   German, they are keys) one or two course exercises that practise that page:
   `{ "quiz": "en_a1_1_hello", "for": "Greetings", "note": "Spanish: what the reader does there." }`.
   Only quiz ids that exist (see the plan; full list:
   `node -e "…"` over `assets/content/courses/en_cert_a1.json`, field `quizzes[].id`).
   `quiz`, `listenQuiz`, `speakQuiz`: the chapter's three big codes.

Exercise wording rules (they come from mistakes already made once):

- An instruction or label never contains the answer.
- Instructions describe what a hand does on paper (write, circle, draw a
  line, tick), never an app action (tap, click, type).
- Every item has exactly one right answer; a `circle` item's wrong options
  are wrong for a reason the page has taught.
- `write` prompts in Spanish or fragments need `"notGerman": true` (the flag
  means "the prompt is not in the language taught").
- Facts must be true. If you are not sure of a number or a date, leave it out
  or choose another fact. No exam or test brand names anywhere (TOEFL, IELTS,
  Cambridge, TOEIC …), no level codes in titles.

## The cast

Ana Morales (27, from Colombia, new in the United States, the reader's eyes),
Tom (her roommate, a cook, talks too much), Ben (Tom's friend, a bus driver,
calm), Ms. Grant (the English teacher), Omar (a classmate from Egypt).
Others as a place needs them (a server, a neighbor, Grandma Rose). Kind
humor, real situations; the story is interesting first, funny if it comes.

## Photos (Wikimedia Commons, free licenses only)

- `node tool/commons-pick.mjs search "<two or three words>" --sheet <scratch>.png`
  then Read the sheet; `node tool/commons-pick.mjs take "File:….jpg" <id> en_cert_a1`
  writes `static/img/photo/<id>.jpg`, `web/<id>.jpg` and the credit in
  `assets/content/book2/en_cert_a1/_photos.json`. Short queries work, long
  ones return nothing. **One search at a time, `sleep 3` between calls**
  (Commons answers 429 otherwise). Set no custom User-Agent.
- Ids: `b2en11_<chapter>_opener`, `…_read1`, `…_read2`, `…_gram` (A1.1;
  `b2en12_`, `b2en21_`, `b2en22_` for the other books).
- The opener must be landscape, at least 3000 px wide, with things to name in
  its right half. Look at every photo at full size before you write a caption
  about it: the caption must be true of what is in the picture.
- Zero-doubt rule (docs/rights_audit.md): no identifiable person as the
  subject (crowds and backs are fine); no photo whose main subject is a
  mural, a sculpture, a poster, an advertisement or a brand logo (the United
  States has freedom of panorama for buildings only); no swastika or other
  banned symbol anywhere in the frame; nothing with a Commons
  personality-rights or trademark warning as its subject. In doubt: another
  photo.
- Already taken and free to use: `en_a1_1_foto_diner`, `en_a1_1_foto_bus`,
  `en_a1_1_foto_goldengate`, `en_a1_1_foto_brownstones`,
  `en_a1_1_foto_mailboxes` and the other `en_*_foto_*` in `_photos.json`
  (look at them in `static/img/photo/web/`). They are 1400 px web copies:
  fine as reading or grammar photos, too small for an opener.

## Documents

One module per document, `tool/english/book/docs/<photo id>.mjs`, drawn as
SVG with the helpers of `tool/english/book/documents.mjs` (read its header;
`tool/make-documents.mjs` has seven German examples to copy the craft from:
handwriting font, paper colour, rules, stamps). Run
`node tool/english/book/documents.mjs <id>` and Read
`static/img/photo/web/<id>.jpg` to check it: everything the tasks ask must be
legible at 1400 px, nothing may run off the sheet. People, firms, streets and
phone numbers are made up (phone numbers 555-01xx).

## English A1.1 · First Steps — the twelve chapters

Photo prefix `b2en11_`. Rules in course order; quiz ids are the course's.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | hello | Hello! | A hostel in Brooklyn, New York | greetings and names (`en_a1_1_hello`) / I, you, he, she + am, is, are (`en_a1_1_pronouns`, `en_a1_1_be_affirmative`) | a hostel check-in card | `en_a1_1_hello` · `en_a1_1_listen_hostel` · `en_a1_1_speak_check` |
| 2 | letters | Letters and numbers | A public library in Boston | the alphabet, spelling a name (`en_a1_1_alphabet`) / numbers 0–20, phone numbers (`en_a1_1_numbers`) | a library card application | `en_a1_1_alphabet` · `en_a1_1_listen_hostel` · `en_a1_1_speak_sounds` |
| 3 | from | Where are you from? | The 7 train, Queens, New York | countries, nationalities, languages (`en_a1_1_countries`) / to be: not, and questions (`en_a1_1_be_negative_questions`) | a class list with names and countries | `en_a1_1_countries` · `en_a1_1_listen_hostel` · `en_a1_1_speak_check` |
| 4 | yardsale | At the yard sale | A front yard in Columbus, Ohio | a, an, the and plurals (`en_a1_1_articles`, `en_a1_1_plurals`) / this, that, these, those (`en_a1_1_this_that`) | a yard-sale flyer | `en_a1_1_this_that` · `en_a1_1_listen_yardsale` · `en_a1_1_speak_check` |
| 5 | family | My family | Thanksgiving dinner in Vermont | have and has (`en_a1_1_have`) / my, your, his, her and 's (`en_a1_1_possessives`, `en_a1_1_family`) | a Thanksgiving invitation | `en_a1_1_family` · `en_a1_1_listen_yardsale` · `en_a1_1_speak_conversation` |
| 6 | home | Home sweet home | A brownstone in Brooklyn | there is, there are (`en_a1_1_there_is`) / in, on, under, next to (`en_a1_1_prepositions`) | an apartment listing | `en_a1_1_prepositions` · `en_a1_1_listen_roommates` · `en_a1_1_speak_conversation` |
| 7 | classroom | In the classroom | An English class in Los Angeles | colors and adjectives with to be (`en_a1_1_adjectives`) / the adjective before the noun, never with -s (`en_a1_1_adjectives`) | a school supply list | `en_a1_1_adjectives` · `en_a1_1_listen_roommates` · `en_a1_1_speak_sounds` |
| 8 | everyday | Every day | A bus stop in San Francisco | present simple: I work, she works (`en_a1_1_present_affirmative`) / don't and doesn't (`en_a1_1_present_negative`) | a bus schedule | `en_a1_1_present_affirmative` · `en_a1_1_listen_routines` · `en_a1_1_speak_conversation` |
| 9 | roommate | The new roommate | A shared house in Seattle | questions with do and does (`en_a1_1_present_questions`) / what, where, who, when, how, why (`en_a1_1_question_words`) | a "roommate wanted" notice | `en_a1_1_present_questions` · `en_a1_1_listen_roommates` · `en_a1_1_speak_conversation` |
| 10 | diner | At the diner | A diner on Route 66, Arizona | numbers 20–100 and prices (`en_a1_1_numbers_100`) / ordering: I'd like …, Can I have …? | a diner menu | `en_a1_1_numbers_100` · `en_a1_1_listen_diner` · `en_a1_1_speak_conversation` |
| 11 | canyon | Big numbers | The Grand Canyon, Arizona | hundreds, thousands, millions (`en_a1_1_big_numbers`) / years: 1919, 2005, 2024 (`en_a1_1_big_numbers`) | a national park entrance sign with fees | `en_a1_1_big_numbers` · `en_a1_1_listen_diner` · `en_a1_1_speak_conversation` |
| 12 | me | This is me | Pike Place Market, Seattle | am, have or do? the three helpers of A1.1 on one page / the sentence map of A1.1 (statement, not, question) | a postcard | `en_a1_1_text_sofia` · `en_a1_1_listen_routines` · `en_a1_1_speak_conversation` |

Other course exercises to link from `appQuizzes` where they fit:
`en_a1_1_read_boring`, `en_a1_1_read_thanksgiving`, `en_a1_1_read_winchester`,
`en_a1_1_read_money`, `en_a1_1_read_canyon`, `en_a1_1_read_pike`,
`en_a1_1_hunt_living_room`, `en_a1_1_hunt_classroom`, `en_a1_1_dictation`,
`en_a1_1_write_profile`, `en_a1_1_vocabulary` (the word deck, for `mehr`).
Accents in turn: terracotta, mustard, sage, blue.

## English A1.2 · Every Day

Photo prefix `b2en12_`. Quiz ids: prefix `en_a1_2_` + the name given.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | time | What time is it? | Grand Central Terminal, New York | telling the time (`time`) / at, on, in (`prepositions`) | a train departure board | `time` · `listen_appointment` · `speaking_repeat` |
| 2 | week | My week | A Saturday farmers' market in Portland, Oregon | days, months, dates (`dates`) / always, usually, never: routine (`routine`) | a wall calendar page with appointments | `dates` · `listen_appointment` · `speaking_check` |
| 3 | freetime | Free time | The boardwalk at Venice Beach, Los Angeles | can and can't (`can`) / like, love, hate + -ing (`like_ing`) | a community center class flyer | `can` · `listen_free_time` · `speaking_check` |
| 4 | mail | The mail goes by mule | The post office of Supai, Arizona | me, him, her, us, them (`object_pronouns`) / want and would like (`want`) | a package delivery notice | `object_pronouns` · `listen_free_time` · `speaking_check` |
| 5 | breakfast | Breakfast at midnight | A 24-hour diner in New Jersey | food and ordering (`food`) / some and any (`countable`) | a breakfast menu | `food` · `listen_diner` · `speaking_diner` |
| 6 | market | At the market | Reading Terminal Market, Philadelphia | how much, how many (`quantity`) / a lot of, a little, a few (`quantity`) | a receipt and a shopping list | `quantity` · `listen_diner` · `speaking_diner` |
| 7 | now | Right now | Central Park on a Sunday, New York | present continuous (`present_continuous`) / simple or continuous? (`simple_or_continuous`) | a thread of text messages | `present_continuous` · `listen_phone` · `speaking_check` |
| 8 | plans | The long road | Route 66 in New Mexico | going to (`going_to`) / have to, don't have to (`have_to`) | a road-trip plan with a packing list | `going_to` · `listen_phone` · `speaking_check` |
| 9 | town | Around town | Lombard Street, San Francisco | the imperative and directions (`imperative`) / places and transportation (`places`) | a street map with a route | `imperative` · `listen_way` · `speaking_check` |
| 10 | signs | And, but, so | A subway station in New York | and, but, or, so, because (`connectors`) / signs and announcements: Don't …, No …-ing, Please … | a sheet of station signs | `connectors` · `listen_signs` · `speaking_check` |
| 11 | compare | Bigger, colder, farther | Anchorage, Alaska | -er than (`comparatives`) / more … than, better, worse (`comparatives`) | a fact card: two states side by side | `comparatives` · `listen_signs` · `speaking_check` |
| 12 | myday | My day | The skyway in Minneapolis, Minnesota | the present, two ways: I work / I am working / the plan map: going to, can, have to, would like | a message to arrange a meeting | `cloze_baker` · `listen_review` · `speaking_diner` |

Also for `appQuizzes`: `read_mule_mail`, `read_market`, `read_road_trip`,
`read_town`, `read_compare`, `read_review`, `hunt_kitchen`,
`hunt_supermarket`, `dictation`, `write_message`, `vocabulary`.
An A1.2 reader has all of A1.1 (see that table) behind them.

## English A2.1 · Stories

Photo prefix `b2en21_`. Quiz ids: prefix `en_a2_1_`.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | yesterday | Where were you? | Ellis Island, New York | was and were (`was_were`) / the past with -ed and its three sounds (`past_regular`, `speak_ed`) | a ship's passenger list | `was_were` · `listen_weekend` · `speak_ed` |
| 2 | irregular | What happened? | A science lab in St. Paul, Minnesota | went, had, did, saw (`irregular_1`) / bought, thought, found (`irregular_2`) | a page of a lab notebook | `irregular_1` · `listen_weekend` · `speak_check` |
| 3 | fourth | Did you see it? | The Fourth of July parade in Bristol, Rhode Island | didn't and did you …? (`past_negative_questions`) / ago, last, yesterday; first, second, third and dates (`time_past`, `ordinals_dates`) | a parade program | `past_negative_questions` · `listen_weekend` · `speak_check` |
| 4 | while | When and while | Boston Common, Boston | was working, were playing (`past_continuous`) / when and while (`past_simple_continuous`) | a lost-and-found notice | `past_continuous` · `listen_wallet` · `speak_conversation` |
| 5 | weather | Is the picnic on? | A lake in Minnesota | the weather and the seasons (`weather`) / it: it rains, it is snowing, it was cold (`weather`) | a five-day weather forecast | `weather` · `listen_picnic` · `speak_check` |
| 6 | ever | Have you ever …? | Yellowstone National Park, Wyoming | have done, ever, never (`perfect_ever_never`) / already, yet, just (`perfect_already_yet_just`) | a page of park stamps in a travel passport | `perfect_ever_never` · `listen_picnic` · `speak_check` |
| 7 | since | How long? | A job interview in Chicago | present perfect or past simple? (`perfect_or_past`) / for and since (`for_since`) | a résumé | `for_since` · `listen_interview` · `speak_conversation` |
| 8 | station | Give it to me | Union Station, Chicago | two objects: give it to me (`two_objects`) / into, out of, across, along (`movement`) | a train ticket | `two_objects` · `listen_interview` · `speak_check` |
| 9 | records | The biggest, the fastest | Death Valley, California | quickly, carefully, well (`adverbs`) / the biggest, the most expensive (`superlatives`) | the results sheet of a county fair | `superlatives` · `listen_grandpa` · `speak_check` |
| 10 | grandpa | When Grandpa was young | Main Street of a small town on Route 66 | used to (`used_to`) / mine, yours, his, hers: whose? (`possessive_pronouns`) | an old postcard | `used_to` · `listen_grandpa` · `speak_conversation` |
| 11 | camp | Make or do, say or tell | A summer camp in Maine | make or do (`make_do`) / say, tell, speak, talk (`say_tell`) | a camp chore chart | `make_do` · `listen_review` · `speak_check` |
| 12 | story | Back from the trip | The Statue of Liberty, New York | the three pasts on one page: did, was doing, have done / telling a story: first, then, suddenly, in the end | a page of a travel journal | `text_chicago` · `listen_review` · `speak_conversation` |

Also for `appQuizzes`: `read_postit`, `read_fourth`, `read_parks`,
`read_route66`, `read_records`, `read_liberty`, `hunt_bathroom`,
`hunt_train_station`, `dictation`, `write_trip`, `vocabulary`.

## English A2.2 · Plans and People

Photo prefix `b2en22_`. Quiz ids: prefix `en_a2_2_`.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | moving | Moving day | A moving truck in Denver, Colorado | will and won't (`will`) / will or going to (`will_going_to`) | a moving checklist | `will` · `listen_move` · `speak_contractions` |
| 2 | geyser | If it rains | Old Faithful, Yellowstone | if it rains, we will stay home (`first_conditional`) / should and shouldn't (`should`) | a park safety sign | `first_conditional` · `listen_move` · `speak_check` |
| 3 | doctor | At the doctor's | A family clinic | must, have to, mustn't, don't have to (`must`) / the body and health: I have a headache, my leg hurts (`body`) | an appointment card and a medicine label | `body` · `listen_doctor` · `speak_check` |
| 4 | hotel | Could you …? | A hotel in New Orleans | polite requests (`requests`) / would: I'd like, I'd love to, I'd rather (`would`) | a room service menu | `requests` · `listen_hotel` · `speak_contractions` |
| 5 | clothes | What should I wear? | A thrift store in Austin, Texas | clothes and shopping (`clothes`) / too and enough (`too_enough`) | a store receipt with the return policy | `clothes` · `listen_clothes` · `speak_conversation` |
| 6 | people | The man who … | Punxsutawney, Pennsylvania | describing people (`describing`) / who, which, that, where (`relative`) | a lost-dog notice | `relative` · `listen_clothes` · `speak_check` |
| 7 | cafe | Although, however | A café in Seattle | although, however, because of, so that (`connectors`) / somebody, anything, nowhere (`indefinite`) | a café's notice board | `connectors` · `listen_review` · `speak_check` |
| 8 | jeans | Made in America | San Francisco, where blue jeans began | the passive: is made (`passive`) / the passive in the past: was built (`passive`) | a clothing label | `passive` · `listen_clothes` · `speak_check` |
| 9 | island | Do you know where …? | Alcatraz Island, San Francisco Bay | indirect questions (`indirect`) / -ing or to (`verb_patterns`) | a ferry schedule | `indirect` · `listen_tourist` · `speak_check` |
| 10 | email | Dear Ms. Lee | An office in Chicago | email formulas (`email`) / phrasal verbs (`phrasal`) | an email of complaint | `email` · `listen_hotel` · `speak_conversation` |
| 11 | friends | False friends | A college campus in Boston | false friends (`false_friends`) / more false friends, and words that look right and are (`false_friends`) | a campus event poster | `false_friends` · `listen_tourist` · `speak_check` |
| 12 | lease | A place of my own | An apartment building in Denver | the future and advice on one page: will, going to, should, must / polite English on one page: requests, indirect questions, email | the summary page of a lease | `text_denver` · `listen_landlord` · `speak_conversation` |

Also for `appQuizzes`: `read_geyser`, `read_bones`, `read_groundhog`,
`read_jeans`, `read_emails`, `read_false_friends`, `read_alcatraz`,
`hunt_kids_room`, `hunt_cafe`, `dictation`, `write_email`, `vocabulary`.

## Engine notes (from the course-neutral engine)

- Never set `german: true`. Do not use a `table` block with `genders`, nor a
  `flow` block (its yes/no labels are German); `tree` uses fixed German role
  keys (`opa`, `oma`, `vater` …) as keys only, the printed `word` is yours.
- The cover's route line is built from the cities named in the chapters'
  `world`; write the city's usual name there ("…, New York", "…, Seattle").
- The engine adds a "Picture check" from the chapter's pictured words: give
  at least 12 words an `image`.
- `canDo` is plain text: no asterisks. The story, the document and the
  exercises of a chapter must agree with each other (the room number on the
  check-in card is the room number in the story).

## Lessons from the A1.1 book (read before writing the next one)

The second reading of A1.1 fixed about a hundred things. Most were of these kinds; do not make them again.

- **Untaught English in the frame.** Readings, captions, opener questions, exercise frames and documents may only use words taught so far. The usual offenders: `X says:` / `X asks:` (write `X: “…”`), prepositions before their chapter, "too", "about", "still", "a lot of", polite fillers ("Come in"), and words printed on the document image itself. Words of the chapter's own `more.words` count as taught.
- **his / her.** The possessor decides, not the thing owned: "This is Tom. ___ sister is Eva." Never "Tom has a sister. ___ name is Eva" (the name is the sister's).
- **One answer only.** Solve every item without the key. "… is a student" is no good when two people are students.
- **Titles say what the exercise is.** "True or false?" only for true/false; circle choices are "What does the text say?".
- **Listening tasks** use the app's recording, whose people and prices are often not the chapter's. Say so in the instruction ("Es otra casa, con otra renta"), and check every item against the recording text in `tool/english/<level>.mjs`.
- **The story stays the same** from page to page and book to book: Ana Morales is from Bogotá, Colombia; numbers on a document (rent, room, price) are the numbers in the reading, or the task says it is another one.
- **Counts in prose** ("Treinta palabras…") match the real count; better, do not count.
- **`canDo`**: four plain lines "Puedo…", no `*`.
- **`write` exercises** with Spanish or fragment prompts carry `"notGerman": true`.
- **`pl`** only for irregular, -es, -ies, -ves plurals. Never for a regular -s.
- **Neutral Spanish**: carro, papa, baño, computadora, celular, departamento/apartamento; never coche, patata, ordenador, móvil, vosotros.
- **Facts** (years, sizes, prices of real places) are checked against a source, or worded so they stay true ("about", "in 2025").
- **Words are not repeated** between a chapter's `words.groups` and its `more.words`, and a word that an earlier chapter already taught is not taught again as new: pick the next useful word instead.
- **Pictures.** A concrete noun without an `image` may name the picture it wants: put the English word in the chapter's report as "needs picture" with a one-line description. Pictures are drawn afterwards (`assets/images/english_book_manifest.json`, ids `enb_*`) and given by `node tool/english/book/pictures.mjs <stem>`; existing drawings are listed in that tool's table. Aim for at least two thirds of the grouped nouns pictured.
- **Size**: 26–32 kB per chapter file. Longer chapters overflow the page.
- **Long chapters (B1 and up): `"long": true`, fourteen pages.** A B1 story
  does not fit one page with its translation, and it is never cut to fit. A
  long chapter gives the reading a spread (the English text alone on the left,
  in larger type; the Spanish translation, the tasks, a retelling task and the
  fact on the right) and the practice three pages (exercises 1–3, 4–6, 7–8 with
  the picture check). Reading: 16–20 lines, up to about 1,700 characters of
  English. Exercises: up to 8 items each. The page codes still name two
  practice parts: `uebungen-1` is exercises 1–3, `uebungen-2` exercises 4–8.
  Every chapter of a book is long, or none (the page numbers follow from it).
  A long chapter file is 34–42 kB.

## English B1.1 · Life Stories

Photo prefix `b2en31_`. Quiz ids: prefix `en_b1_1_`. Page codes e31-NN.
A B1 reader has all of A1.1–A2.2 behind them (the four tables above).

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | lighthouse | How long have you been here? | A lighthouse on Lake Superior, Michigan | present perfect continuous (`pp_continuous`) / simple or continuous: I've read, I've been reading (`pp_simple_continuous`) | a volunteer logbook page | `pp_continuous` · `listen_lighthouse` · `speak_weak_forms` |
| 2 | box | The man in the box | Old City, Philadelphia | had done: the past perfect (`past_perfect`) / the tenses of a story (`narrative`) | a museum exhibit label | `past_perfect` · `listen_lighthouse` · `speak_check` |
| 3 | winter | Getting used to the cold | The skyway, Minneapolis | would and used to; be / get used to (`would_used_to`) / take a break, catch a cold, keep in touch (`collocations`) | a city snow-emergency notice | `would_used_to` · `listen_winter` · `speak_check` |
| 4 | whittier | If I lived there | Whittier, Alaska | if I had …, I would … (`second_conditional`) / I wish, if only (`wish`) | a tunnel opening schedule | `second_conditional` · `listen_winter` · `speak_conversation` |
| 5 | lostfound | It must be hers | The lost-and-found office of an airport in Chicago | if you heat ice, it melts; unless, in case (`zero_unless`) / must be, might be, can't be (`deduction`) | a lost-item claim form | `deduction` · `listen_lost_found` · `speak_check` |
| 6 | radio | What did they say? | A radio station in New Jersey | reported speech: she said that … (`reported`) / question tags: isn't it? (`question_tags`) | a page of a 1938 radio program guide | `reported` · `listen_neighbor` · `speak_weak_forms` |
| 7 | yardsale | Plenty of bargains | The 127 Yard Sale, Tennessee | few, a few, little, plenty of, hardly any (`quantifiers`) / so and such (`so_such`) | a yard-sale price list | `quantifiers` · `listen_delay` · `speak_check` |
| 8 | portland | Twice as big | Portland, Maine | as … as, much bigger, the more … the more (`comparison`) / bored or boring (`ed_ing`) | a two-city fact card | `comparison` · `listen_delay` · `speak_conversation` |
| 9 | library | Try asking at the library | A public library in Sacramento, California | remember, stop, try: -ing or to (`verb_patterns`) / phrasal verbs: pick it up, look after (`phrasal`) | a library-of-things borrowing slip | `verb_patterns` · `listen_first_day` · `speak_check` |
| 10 | job | The first day | An office in Chicago | work: apply, hire, shift, salary (`work`) / the job email: Dear …, I am writing to apply … (`write_job`) | a job posting | `work` · `listen_first_day` · `speak_conversation` |
| 11 | niagara | The summer the falls went quiet | Niagara Falls, New York | telling a true story: by the time, until, eventually, in the end / how long: for, since, ago, by then (review of chapters 1–2) | a visitor's guide page | `narrative` · `listen_golf_balls` · `speak_check` |
| 12 | grandma | A life in a letter | A front porch in Savannah, Georgia | the pasts on one page: did, was doing, had done, used to, have been doing / the "if" map: zero, first, second, wish | a family tree with dates | `text_grandma` · `listen_golf_balls` · `speak_conversation` |

Also for `appQuizzes`: `read_box`, `read_whittier`, `read_radio`, `read_yard_sale`,
`read_portlands`, `read_library`, `read_niagara`, `hunt_office`, `hunt_doctor`,
`dictation`, `dictation_work`, `write_story`, `write_job`, `vocabulary`.

## English B1.2 · Opinions and the News

Photo prefix `b2en32_`. Quiz ids: prefix `en_b1_2_`. Page codes e32-NN.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | interview | What did they ask you? | A coworking space in Austin, Texas | she asked if / where … (`reported_questions`) / told me to, suggested, refused (`reporting_verbs`) | an interview question sheet | `reported_questions` · `listen_interview` · `speak_check` |
| 2 | molasses | It has been rebuilt | The North End, Boston | the passive in every tense (`passive_tenses`) / have something done (`have_done`) | a 1919-style newspaper page (made-up paper name) | `passive_tenses` · `listen_salon` · `speak_have` |
| 3 | flight | If I had known | An airport in Denver | if I had known, I would have … (`third_conditional`) / I wish I had, should have (`regrets`) | a rebooking notice | `third_conditional` · `listen_missed_flight` · `speak_have` |
| 4 | roanoke | What happened to them? | Roanoke Island, North Carolina | must have, might have, can't have (`past_deduction`) / relative clauses with commas: , who … , which … (`non_defining`) | a museum timeline panel | `past_deduction` · `listen_missed_flight` · `speak_check` |
| 5 | valmeyer | A town on the hill | Valmeyer, Illinois | will be doing, will have done (`future_forms`) / the environment: flood, waste, renewable (`environment`) | a town flood map with a plan | `future_forms` · `listen_town_meeting` · `speak_check` |
| 6 | letters | So do I | A small-town newspaper office in Vermont | although, despite, whereas (`contrast`) / so do I, neither have I (`so_neither`) | a letters-to-the-editor page | `contrast` · `listen_town_meeting` · `speak_conversation` |
| 7 | bottles | In order to save | A bottle return center in Portland, Oregon | in order to, so as not to, therefore (`purpose_result`) / in my opinion, I see your point, but … (`opinion`) | a bottle-deposit receipt | `purpose_result` · `listen_bulletin` · `speak_conversation` |
| 8 | screens | They let him stay up | A family home in Columbus, Ohio | make, let, be allowed to (`make_let`) / technology: charger, password, back up (`technology`) | a family screen-time agreement | `make_let` · `listen_screen_time` · `speak_check` |
| 9 | clocks | Instead of changing the clocks | Phoenix, Arizona | preposition + -ing: instead of driving (`preposition_ing`) / word families: -tion, -ness, un-, dis- (`word_formation`) | a time-zone card | `preposition_ing` · `listen_screen_time` · `speak_check` |
| 10 | news | Breaking news | A local radio newsroom in Montana | the news: headline, source, report (`news`) / phrasal verbs: find out, point out, come up with (`phrasal`) | a radio news script | `news` · `listen_bulletin` · `speak_conversation` |
| 11 | tahoe | The lake and the mountains | Lake Tahoe, California and Nevada | the or nothing: the Rockies, Lake Tahoe, go to bed (`articles`) / the news, retold: passive + reported speech together | a trail map with place names | `articles` · `listen_bulletin` · `speak_check` |
| 12 | bear | A bear in the pool | A backyard in Monrovia, California | the four tools of a news story on one page: passive, reported speech, must have, would have / the opinion text: for, against, in the end | a news story as printed | `text_bear` · `listen_town_meeting` · `speak_conversation` |

Also for `appQuizzes`: `read_molasses`, `read_roanoke`, `read_valmeyer`,
`read_letters`, `read_bottle_bill`, `read_daylight`, `hunt_garage`, `hunt_park`,
`dictation`, `dictation_opinion`, `write_opinion`, `write_letter`, `vocabulary`.

## What changes at B1 (both B1 books)

- **Still Spanish beside the English.** The English course does not switch to
  English-only explanations at B1 (GDI, 2026-12-13): `reading.en`, every
  `intro`, `instruction`, `note` and the `more.write.model.en` stay Spanish.
  Grammar terms appear in English as the reader meets them elsewhere:
  «el *present perfect continuous*», «el *reported speech*».
- **Longer and richer.** Reading 16–20 lines; sentences with two clauses,
  a time phrase or a reason. Words: B1 vocabulary (abstract nouns are fine,
  so fewer pictures: at least 12 pictured words still, for the picture check).
- **True stories.** Where the place has one, the reading uses its real story
  (the facts the course's reading about it already checked: read it in
  `tool/english/b1_1.p1.mjs` … `b1_2.p2.mjs`), retold with the cast; never
  contradict the course's text. No real living person as a character.
- **Teach before asking** now covers all of A1.1–A2.2 plus this book's
  earlier chapters; the grammar of a chapter is the course exercise named in
  its row (read that exercise's tips in the course file before writing).
- The course level files are `tool/english/b1_1.p1.mjs`, `b1_1.p2.mjs`,
  `b1_2.p1.mjs`, `b1_2.p2.mjs` (not `<stem>.mjs`): look recordings and
  exercises up there.

## English B2.1 · Turning Points

Photo prefix `b2en41_`. Quiz ids: prefix `en_b2_1_`. Page codes e41-NN.
Course files: `tool/english/b2_1.p1.mjs`, `b2_1.p2.mjs`. All chapters `"long": true`.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | workshop | I had been thinking about it for years | A furniture workshop in Asheville, North Carolina | had been doing (`past_perfect_continuous`) / make a decision, take a risk (`collocations`) | a resignation letter | `past_perfect_continuous` · `listen_career_change` · `speak_stress` |
| 2 | pony | It was about to end | St. Joseph, Missouri | was going to, was about to, would (`future_in_past`) / put up with, set up, fall through (`phrasal`) | an 1860 rider-wanted notice (made-up wording) | `future_in_past` · `listen_career_change` · `speak_check` |
| 3 | whatif | If I had said yes | A rooftop in Denver, Colorado | if I had taken it, I would be … (`mixed_conditionals`) / supposing, otherwise, even if (`if_alternatives`) | a job offer letter | `mixed_conditionals` · `listen_what_if` · `speak_check` |
| 4 | river | It's time someone did something | The Chicago River, Illinois | it's time, would rather, as if (`unreal_present`) / under the weather, cost an arm and a leg (`idioms`) | a 1900 city notice about the canal (made-up wording) | `unreal_present` · `listen_what_if` · `speak_conversation` |
| 5 | move | We're bound to miss it | A street of row houses in Pittsburgh, Pennsylvania | be bound to, be likely to (`modals_likelihood`) / needn't have, didn't need to, was supposed to (`modals_past`) | a rental listing | `modals_likelihood` · `listen_move` · `speak_check` |
| 6 | underground | It is said to have started with glue | Pioneer Square, Seattle, Washington | it is said that, he is thought to (`passive_reporting`) / downtown, commute, zoning (`cities`) | an underground tour ticket and map | `passive_reporting` · `listen_move` · `speak_conversation` |
| 7 | fortune | The richest woman on Wall Street | Wall Street, New York | money: loan, mortgage, owe, budget (`money`) / the formal complaint (`write_complaint`) | a monthly budget sheet | `money` · `listen_budget` · `speak_check` |
| 8 | frost | Having lost two harvests | A hill farm in Vermont | having lost, built in 1900, not knowing (`participle_clauses`) / the year told again: past perfect, passive reporting, participles (review) | an 1816 farm diary page (made-up) | `participle_clauses` · `listen_radio_call` · `speak_stress` |
| 9 | clinic | I shouldn't have waited | A clinic in Rochester, Minnesota | health: symptom, prescription, insurance, sprain (`health`) / at the doctor's: should have, needn't have, be likely to (review) | a patient intake form | `health` · `listen_doctor` · `speak_check` |
| 10 | wiper | She seems to have been right | A streetcar line in Birmingham, Alabama | seem to have, regret having, having been (`perfect_forms`) / pitching an idea: take advantage, pay attention (review of collocations) | a patent page (made-up layout, true dates) | `perfect_forms` · `listen_pitch` · `speak_conversation` |
| 11 | dust | The day the sky went black | The Oklahoma Panhandle | the level's pasts in one story: had been doing, was about to, having left, is said to (review) / the opinion essay: for, against, in the end (`write_essay`) | a 1935 newspaper front page (made-up paper name) | `text_turning_point` · `listen_radio_call` · `speak_conversation` |
| 12 | crossroads | The day I changed my mind | A train station in Albuquerque, New Mexico | the "if" map at B2: real, unreal, mixed, if-alternatives / the review: a place, a product, a show (`write_review`) | a magazine column page | `text_turning_point` · `listen_pitch` · `speak_conversation` |

Also for `appQuizzes`: `read_pony_express`, `read_chicago_river`, `read_seattle_underground`,
`read_hetty_green`, `read_year_without_summer`, `read_wiper`, `read_dust_bowl`,
`hunt_hotel`, `hunt_site`, `dictation`, `dictation_money`, `write_essay`,
`write_complaint`, `write_review`, `vocabulary`.

## English B2.2 · Ideas and Arguments

Photo prefix `b2en42_`. Quiz ids: prefix `en_b2_2_`. Page codes e42-NN.
Course files: `tool/english/b2_2.p1.mjs`, `b2_2.p2.mjs`. All chapters `"long": true`.

| n | id | title | world | grammar 1 / grammar 2 | document | quiz · listenQuiz · speakQuiz |
|---|---|---|---|---|---|---|
| 1 | lab | What we lost was the samples | A university lab in Boston, Massachusetts | What I need is …, It was … who (`cleft`) / research, evidence, prove (`science`) | a lab incident report | `cleft` · `listen_lab` · `speak_inversion` |
| 2 | bridge | Never had they seen a bridge move | The Tacoma Narrows, Washington | Never have I …, Not only … but also (`inversion`) / I DID check, the very, at all (`emphasis`) | an engineer's 1940 inspection note (made-up) | `inversion` · `listen_lab` · `speak_inversion` |
| 3 | moon | They accused the paper of lying | Lower Manhattan, New York | accused of, denied, admitted, insisted on (`reporting_advanced`) / headline, bias, misleading (`media`) | an 1835-style newspaper page (made-up paper name) | `reporting_advanced` · `listen_fact_check` · `speak_check` |
| 4 | check | It seems to be true | A newsroom in Kansas City, Missouri | tend to, it seems that, arguably (`hedging`) / whom, whose, in which, whatever (`relative_advanced`) | a fact-check card | `hedging` · `listen_fact_check` · `speak_check` |
| 5 | webster | Color, not colour | West Hartford, Connecticut | American and British (`us_uk`) / over-, mis-, -ize, -ship (`word_formation`) | a dictionary page (made-up entries in the old style) | `us_uk` · `listen_interview` · `speak_inversion` |
| 6 | gideon | A letter in pencil | Panama City, Florida | the law: trial, jury, verdict, the right to (`law`) / moreover, nevertheless, admittedly (`discourse`) | a handwritten petition page (made-up wording) | `law` · `listen_jury` · `speak_conversation` |
| 7 | jury | Each of us had a say | A courthouse in Philadelphia, Pennsylvania | the whole, each, every, none, neither (`quantifiers`) / a three-hour drive, driving at night (`noun_phrases`) | a jury summons | `quantifiers` · `listen_jury` · `speak_check` |
| 8 | wolves | Some studies suggest | The Lamar Valley, Yellowstone, Wyoming | the argument with two sides: hedging + discourse markers together (review) / the argumentative essay (`write_essay`) | a park ranger's wildlife count sheet | `discourse` · `listen_debate` · `speak_conversation` |
| 9 | debate | I'd like to inquire | A public library in Austin, Texas | formal or informal: purchase, inquire, assist (`register`) / agreeing, conceding, answering objections (review of B1 opinion language) | a town meeting agenda | `register` · `listen_debate` · `speak_conversation` |
| 10 | lake | The lake that was saved | Mono Lake, California | the formal letter to an authority (`write_letter`) / relative clauses and the passive in a formal text (review) | a 1994 water-level chart with notes | `register` · `listen_interview` · `speak_check` |
| 11 | seawall | Only then did they raise the city | Galveston, Texas | the short report: headings, findings, a recommendation (`write_report`) / cleft and inversion for emphasis (review) | a city engineering report page | `inversion` · `listen_interview` · `speak_inversion` |
| 12 | editorial | What this town needs | A small-town newspaper office in Bisbee, Arizona | the level's tools in one editorial: cleft, inversion, hedging, discourse, word formation (review) / the editorial: claim, evidence, objection, conclusion | an editorial page as printed | `text_editorial` · `listen_debate` · `speak_conversation` |

Also for `appQuizzes`: `read_tacoma_bridge`, `read_moon_hoax`, `read_webster`,
`read_gideon`, `read_wolves`, `read_mono_lake`, `read_galveston`,
`hunt_lab`, `hunt_living_room`, `dictation`, `dictation_debate`, `write_report`,
`write_essay`, `write_letter`, `vocabulary`.

## What changes at B2 (both B2 books)

Everything in "What changes at B1" holds (Spanish beside the English, true
stories, long chapters), plus:
- **Richer, more adult.** Reading 18–22 lines; the cast meets work, money,
  law and the news. Words: B2 vocabulary; at least 12 pictured words still.
- **Writing genres.** The `more.write` spread follows the level's genres
  (opinion essay, complaint, review, report, formal letter, editorial): the
  model shows the structure (paragraph roles) beside the language.
- **Grammar pages** show meaning contrasts, not only form: two sentences that
  differ in one form and the difference in Spanish (I stopped smoking / to smoke
  at B1; at B2: needn't have gone / didn't need to go, If I had … I would be / I
  would have been).
- **Facts** come from the course's own readings (`b2_1.p1/p2`, `b2_2.p1/p2`,
  already web-checked). Never add a fact the course does not have unless you
  check it yourself; never contradict the course.
- Circle options: put the right answer in varying places (not always first).
