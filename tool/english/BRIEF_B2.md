# Writing half of a B2 level of the English course (approved by GDI 2026-12-19)

Read `tool/english/BRIEF.md` and `tool/english/BRIEF_B1.md` first: every rule there holds, with the changes below. All paths are in `c:/Projects/german_pronouns_articles`. Run commands from that folder.

## What you write
Same as B1: ONE part file `tool/english/<level>.p1.mjs` or `<level>.p2.mjs`, exporting `quizzes`, `scenes`, and (p2 only) `deck` (`en_b2_1_vocabulary` / `en_b2_2_vocabulary`, 40–50 words of the level's themes not in any vocab list). The module (title, structures) is in `tool/english/<level>.mjs`. Do not edit the other part, `lib.mjs` or `build.mjs`.

## The model
`tool/english/b1_2.p1.mjs` and `b1_2.p2.mjs` (the level just before). Match their depth and amounts, one level up.

## What changes at B2
- **Language of explanations**: still Spanish with the English grammar term (as B1). Tips may now quote short English examples of register (formal / informal) and of American vs British use where a Spanish speaker meets both.
- **Sentences**: adult, varied, a little formal where the topic is (work, law, science, the news). Still ONE defensible answer among the four; the clue is in the sentence. At least a third of the items test meaning, not form (which of two correct forms fits the context).
- **Grammar already taught**: all of A1.1–B1.2 (see BRIEF_B1.md, plus everything in its exercise lists). Recall it in `recall` lines; never re-teach it as new.
- **Texts**: passage 280–340 words (6-minute rule still holds: a B2 reader reads faster); listening about 260–320 words, at most 2 min spoken. 14–15 questions, at least four that need inference (attitude, purpose, what is implied). Every fact true and checked; leave out what is not certain; no real living person as a character.
- **Gap text (cloze)**: at most 16 gaps; at least four are word-formation or collocation gaps, not only verb forms.
- **Speaking** (`converse`): `minExchanges: 8`; the learner defends a view, compares, speculates. **Writing** (`write`): 180–220 words; the four B2 genres across the two levels: opinion essay, review, report, formal email / complaint.
- Word-tile items (`| tiles: …`) where word order is the point (inversion, cleft sentences, questions).

## The two levels

### B2.1 · Turning Points (`b2_1.mjs`)
Subtitle «Cambios, trabajo, dinero y ciudades». Themes: life changes and decisions; work, money and the economy; health and the body; cities and how they change; inventions.

Structures (`enb21.`): `past-perfect-continuous`, `future-in-past` (was going to, was about to, would), `mixed-conditionals`, `if-alternatives` (suppose / supposing, otherwise, even if, but for, as long as recalled), `unreal-present` (it's time, would rather, as if / as though), `modals-past` (needn't have / didn't need to, was supposed to, could have recalled), `modals-likelihood` (be bound to, be likely to, be sure to, there's no way), `passive-reporting` (it is said that, he is believed to have …), `participle-clauses` (having finished, walking home, built in 1900), `perfect-forms` (seem to have, regret having, having been), `money`, `health`, `cities`, `phrasal-4`, `idioms-1`, `collocations-2` (make / do / take / pay advanced), `vocabulary`.

#### b2_1.p1.mjs
1. fill `en_b2_1_past_perfect_continuous` had been doing (how long before something else happened); simple vs continuous. covers enb21.past-perfect-continuous
2. fill `en_b2_1_future_in_past` I was going to call you, the train was about to leave, she knew he would … covers enb21.future-in-past
3. listen `en_b2_1_listen_career_change` Someone explains why they left a well-paid job (had been working, was going to, would).
4. read `en_b2_1_read_pony_express` The Pony Express (1860–1861): what it was meant to be and why it lasted only about 18 months (the telegraph). Check every figure.
5. fill `en_b2_1_mixed_conditionals` If I had taken that job, I would be living in Denver now; If I were braver, I would have said something. covers enb21.mixed-conditionals
6. fill `en_b2_1_if_alternatives` supposing, otherwise, even if vs even though, but for, as long as recalled. covers enb21.if-alternatives
7. listen `en_b2_1_listen_what_if` Two friends imagine how their lives would be with one different decision (mixed conditionals).
8. fill `en_b2_1_unreal_present` it's (high) time we left, I'd rather you didn't, he talks as if he knew everything. covers enb21.unreal-present
9. read `en_b2_1_read_chicago_river` Chicago reversed its river (1900): why, how, and what people said about it. Unreal forms and passive reporting.
10. fill `en_b2_1_modals_past` needn't have / didn't need to (did you do it?), was supposed to, should have recalled. covers enb21.modals-past
11. fill `en_b2_1_modals_likelihood` be bound to, be likely / unlikely to, be sure to, there's no way. covers enb21.modals-likelihood
12. listen `en_b2_1_listen_move` A couple decide whether to move to a cheaper city (likelihood, needn't have).
13. fill `en_b2_1_passive_reporting` It is said / thought / believed that …; He is said to be …, is thought to have … covers enb21.passive-reporting
14. read `en_b2_1_read_seattle_underground` Seattle raised its streets after the 1889 fire (the Underground). Passive reporting, past perfect continuous.
15. fill `en_b2_1_participle_clauses` Having finished, Walking home, Built in 1900, Not knowing what to do. covers enb21.participle-clauses
16. fill `en_b2_1_perfect_forms` seem / appear to have done, regret / deny having done, having been told. covers enb21.perfect-forms
17. dictation `en_b2_1_dictation` Decisiones y cambios (≥ 20 lines).
18. repeat `en_b2_1_speak_stress` Sentence stress and contrast (I said TUESDAY, not Thursday), weak forms of had been / would have (≥ 12 phrases).
19. converse `en_b2_1_speak_check` Short check: a decision that changed your life, and what if.
20. write `en_b2_1_write_essay` Un ensayo de opinión (for and against, a clear conclusion).

#### b2_1.p2.mjs (p1's grammar is taught)
1. fill `en_b2_1_money` Money: afford, loan, mortgage, debt, interest, budget, owe, save up, a raise, taxes, rent vs mortgage. covers enb21.money
2. read `en_b2_1_read_hetty_green` Hetty Green (1834–1916), the richest woman in America who lived like she was poor (only certain facts; no legends presented as fact).
3. listen `en_b2_1_listen_budget` Two roommates make a budget (money words, unreal present).
4. fill `en_b2_1_health` Health: symptoms, a prescription, side effects, recover, check-up, insurance, sprain, allergic to, ER (US). covers enb21.health
5. listen `en_b2_1_listen_doctor` A phone call to a doctor's office: describing symptoms, insurance questions.
6. read `en_b2_1_read_year_without_summer` 1816, the year without a summer in New England (the Tambora eruption): what people saw, what they believed, what we know now.
7. fill `en_b2_1_cities` Cities: neighborhood, downtown, suburbs, commute, rent, gentrification, public transit, zoning, crowded. covers enb21.cities
8. hunt `en_b2_1_hunt_hotel` The hotel lobby: German quiz `quest_b2_1_suchbild_hotel` (name EVERY spot, American words).
9. hunt `en_b2_1_hunt_site` The construction site: German quiz `quest_b2_1_suchbild_baustelle`.
10. fill `en_b2_1_phrasal` Phrasal verbs IV: put up with, come down with, get over, fall through, take on, set up, cut back on, carry out. covers enb21.phrasal-4
11. fill `en_b2_1_idioms` Everyday idioms: a piece of cake, under the weather, cost an arm and a leg, on the fence, in hot water, break the ice (meaning from the sentence). covers enb21.idioms-1
12. fill `en_b2_1_collocations` make a decision / progress / an effort, do research / damage / your best, take advantage / responsibility, pay a visit / a compliment. covers enb21.collocations-2
13. read `en_b2_1_read_wiper` An invention that changed driving (Mary Anderson's windshield wiper, patented 1903; check the facts).
14. listen `en_b2_1_listen_pitch` Two people pitch a small business idea at a local contest (likelihood, money, collocations).
15. read `en_b2_1_read_dust_bowl` The Dust Bowl (the 1930s): why the farmland blew away and where the families went. Participle clauses, perfect forms.
16. cloze `en_b2_1_text_turning_point` A magazine column: "The day I changed my mind" (the level's grammar; ≤ 16 gaps).
17. listen `en_b2_1_listen_radio_call` A radio call-in show about the cost of living (opinions, idioms).
18. dictation `en_b2_1_dictation_money` Dinero y salud.
19. converse `en_b2_1_speak_conversation` Una discusión: ¿ciudad o pueblo? (compare, defend, concede).
20. write `en_b2_1_write_complaint` Un correo formal de queja (a bill, a landlord, a service).
21. write `en_b2_1_write_review` Una reseña (a place, a product, a show).
22. the deck (`en_b2_1_vocabulary`).

### B2.2 · Ideas and Arguments (`b2_2.mjs`)
Subtitle «Ciencia, medios, ley y debate». Themes: science and discovery; the media and what to believe; the law and rights; the environment, round two; language and how Americans speak.

Structures (`enb22.`): `cleft` (What I need is …, It was Ana who …, All I did was …), `inversion` (Never have I …, Not only … but also, Hardly … when, No sooner … than, Only then, Under no circumstances), `emphasis` (do / did, the very, such recalled, at all), `relative-advanced` (whom, whose, preposition + which, whatever / whoever / wherever), `reporting-advanced` (accuse of, deny, admit, warn against, insist on, blame for, congratulate on), `discourse` (moreover, nevertheless, admittedly, on the whole, as for, given that), `hedging` (tend to, it seems / appears that, apparently, arguably, to some extent), `quantifiers-2` (whole / all, each / every, none / neither, a great deal of, the majority of), `noun-phrases` (compound nouns, noun + of, the -ing as subject), `word-formation-2` (over-, under-, mis-, re-, -ize, -ify, -hood, -ship), `register` (formal vs informal: purchase / buy, inquire / ask), `us-uk` (American vs British words and spellings a learner meets), `science`, `law`, `media`, `vocabulary`.

#### b2_2.p1.mjs
1. fill `en_b2_2_cleft` What I need is a break; It was Ana who called; All I did was ask; The reason why … covers enb22.cleft
2. fill `en_b2_2_inversion` Never have I seen …, Not only did she …, No sooner had we … than, Only then did I … (tiles for word order). covers enb22.inversion
3. listen `en_b2_2_listen_lab` A scientist on a podcast describes the moment an experiment went wrong (cleft sentences, inversion for drama).
4. read `en_b2_2_read_tacoma_bridge` The Tacoma Narrows Bridge (1940, "Galloping Gertie"): why it fell and what engineers learned. Check every detail.
5. fill `en_b2_2_emphasis` I DID lock the door, the very last, not at all, whatever for. covers enb22.emphasis
6. fill `en_b2_2_relative_advanced` whom, whose, in which / to whom, whatever / whoever / wherever. covers enb22.relative-advanced
7. hunt `en_b2_2_hunt_lab` The laboratory: German quiz `quest_b2_2_suchbild_labor`.
8. fill `en_b2_2_science` Science: research, evidence, a study, data, a theory, prove, test, a breakthrough, peer review. covers enb22.science
9. read `en_b2_2_read_moon_hoax` The Great Moon Hoax (1835, the New York Sun): how a newspaper made people believe there was life on the Moon. Hedging, reporting verbs.
10. fill `en_b2_2_reporting_advanced` accused him of lying, denied taking, admitted that, warned us against, insisted on paying, blamed her for. covers enb22.reporting-advanced
11. fill `en_b2_2_hedging` tend to, it seems that, apparently, arguably, to some extent, according to. covers enb22.hedging
12. listen `en_b2_2_listen_fact_check` Two journalists check a viral claim before publishing (hedging, reporting verbs).
13. fill `en_b2_2_media` The media: a headline, clickbait, a source, bias, an editorial, a correction, go viral, misleading. covers enb22.media
14. read `en_b2_2_read_webster` Noah Webster and American spelling (color, center, his 1828 dictionary): why American English is spelled differently. US vs UK.
15. fill `en_b2_2_us_uk` American and British: apartment / flat, check / bill, color / colour, gotten, the faucet / tap; what a US reader expects. covers enb22.us-uk
16. dictation `en_b2_2_dictation` Ciencia y noticias (≥ 20 lines).
17. repeat `en_b2_2_speak_inversion` Rhythm of emphatic sentences: Never have I…, What I mean is…, I DID tell you (≥ 12 phrases).
18. converse `en_b2_2_speak_check` Short check: how do you know a piece of news is true?
19. write `en_b2_2_write_report` Un informe breve (headings, findings, a recommendation).

#### b2_2.p2.mjs (p1's grammar is taught)
1. fill `en_b2_2_discourse` moreover, nevertheless, admittedly, on the whole, as for, given that. covers enb22.discourse
2. fill `en_b2_2_quantifiers` the whole / all the, each / every, none / neither, a great deal of, the majority of. covers enb22.quantifiers-2
3. read `en_b2_2_read_gideon` Gideon v. Wainwright (1963): a man who wrote to the Supreme Court in pencil and won the right to a lawyer for everyone. Law vocabulary; only certain facts.
4. fill `en_b2_2_law` The law: a lawyer / attorney, a trial, a jury, guilty, a witness, a fine, sue, the verdict, the right to. covers enb22.law
5. listen `en_b2_2_listen_jury` Two people talk after being called for jury duty (law words, discourse markers).
6. hunt `en_b2_2_hunt_room` The German B2.2 picture hunt `quest_b2_2_suchbild` (look up its room).
7. fill `en_b2_2_noun_phrases` compound nouns (a three-hour drive, a bus stop), noun + of, -ing as subject (Driving at night is …). covers enb22.noun-phrases
8. fill `en_b2_2_word_formation` over-, under-, mis-, re-, -ize, -ify, -hood, -ship (with B1's suffixes recalled). covers enb22.word-formation-2
9. read `en_b2_2_read_wolves` Wolves back in Yellowstone (1995): what changed in the park, and what is still argued about (arguments on both sides, hedging).
10. listen `en_b2_2_listen_debate` A public debate at a library: should a town ban gas-powered leaf blowers? (discourse markers, hedging).
11. fill `en_b2_2_register` Formal and informal: purchase / buy, inquire / ask, assist / help, however / but; choose for an email to a company or a text to a friend. covers enb22.register
12. read `en_b2_2_read_mono_lake` Mono Lake, California: how a lake was saved after its water was taken for Los Angeles (from the 1940s to the 1994 decision; check the facts).
13. listen `en_b2_2_listen_interview` A job interview for a research assistant (formal register, cleft sentences).
14. read `en_b2_2_read_galveston` Galveston, Texas after the 1900 hurricane: the seawall and why the whole city was raised.
15. cloze `en_b2_2_text_editorial` A newspaper editorial (the level's grammar and word formation; ≤ 16 gaps).
16. dictation `en_b2_2_dictation_debate` Debates y argumentos.
17. converse `en_b2_2_speak_conversation` Un debate largo: defend a view, answer objections, conclude.
18. write `en_b2_2_write_essay` Un ensayo argumentativo (discourse markers, hedging).
19. write `en_b2_2_write_letter` Una carta formal a una autoridad (a proposal or a complaint).
20. the deck (`en_b2_2_vocabulary`).

## Books (after the app, same pipeline as B1)
Photo prefixes `b2en41_` / `b2en42_`, page codes e41 / e42, long chapters (`"long": true`, 14 pages), 198 pages each. The twelve chapters per book follow the readings and places above (Pony Express → St. Joseph, Missouri; Chicago River; Seattle Underground; …); the chapter tables go into `tool/english/book/BRIEF.md` once the app levels are written, like B1.

## When done
`node tool/english/build.mjs --check` until no line names your ids, then `node tool/english/extract.mjs <level>` and read your exercises once as a learner would. Report in ≤ 15 lines: counts, and anything you are not sure is right (especially facts).
