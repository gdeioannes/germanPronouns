# Writing half of a B1 level of the English course

Read `tool/english/BRIEF.md` first: every rule there holds, with the changes below. All paths are in `c:/Projects/german_pronouns_articles` (NOT lq-english). Run commands from that folder.

## What you write
ONE part file: `tool/english/<level>.p1.mjs` or `<level>.p2.mjs` (your task names it). It exports:

```js
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';
export const quizzes = [ … ];          // your exercises, in the order of your list
export const scenes = { <id>: '…' };    // one sentence per reading and listening you wrote (not the cloze)
// p2 only:
export const deck = { id: 'en_b1_1_vocabulary', extra: `…` };   // 30–40 words of the level's themes not in any vocab list
```

The module (title, structures) is already in `tool/english/<level>.mjs`: read it. Use exactly those structure ids in `covers`; every structure of your half must be covered by at least one of your exercises. Do not edit `<level>.mjs`, `lib.mjs`, `build.mjs` or the other part. Another writer is writing the other half at the same time: `node tool/english/build.mjs --check` will report their part as "not written yet" or "does not load"; only lines naming YOUR ids are yours.

## The model
`tool/english/a2_2.mjs` (the level just before, same course, same forms): read its first 700 lines, and one exercise of each kind you write (listen, read, cloze, hunt, dictation, repeat, converse, write, the deck and scenes at the end). Match its depth and amounts, one level up.

## What changes at B1
- **Language of explanations**: still Spanish, plain and short, but the grammar term is given in English as the learner will meet it in English materials: «el present perfect continuous (have been + -ing)», «el reported speech», «los question tags». Tip titles may carry the English term. Instructions inside sentences (cues in brackets) may be English.
- **Sentences**: richer than A2 (two clauses, a time phrase, a reason), still everyday adult life in the US. Each still has ONE defensible answer among the four; the clue is in the sentence.
- **Grammar already taught** (A1.1–A2.2 of this course): all of A1–A2 including present perfect (ever, already, yet, just, for/since), past continuous, used to, will / going to, first conditional, should / must / have to, polite requests, would like / rather, relative who/which/that/where, connectors although/however/because of/so that/while/as soon as, somebody/anything, passive present and past, indirect questions, verb + -ing / to (basic), phrasal verbs I, too / enough, false friends, make / do, say / tell. Build on these; recall them in a `recall` line where it helps ([known, today]).
- **Texts**: passage 220–280 words (6-minute rule: never longer); listening dialogue about 200–260 words, at most 1 min 45 s spoken. 13–15 questions, at least two that need inference (why, what does she mean), not only spotting. Every fact true; leave out what you are not sure of; no real living person as a character.
- **Gap text (cloze)**: at most 16 gaps.
- **Speaking** (`converse`): `minExchanges: 6`; the topic asks for opinions and stories, not only facts. **Writing** (`write`): 120–160 words asked for, with a clear task.
- Exercise titles: Spanish or the English grammar term, as in A2.2 ("Present perfect continuous", "Lectura: …" comes from read()).

## Exercise lists

### b1_1.p1.mjs (B1.1, first half)
1. fill `en_b1_1_pp_continuous` Present perfect continuous: I've been waiting, how long have you been …, for / since. covers enb11.pp-continuous
2. fill `en_b1_1_pp_simple_continuous` Simple or continuous: I've read three books / I've been reading all day; state verbs (know, own, like) never continuous. covers enb11.pp-simple-continuous
3. listen `en_b1_1_listen_lighthouse` An interview with someone who has been doing an unusual job for years (e.g. a lighthouse volunteer, a night-shift baker): how long, what has changed. Uses 1–2.
4. fill `en_b1_1_past_perfect` Past perfect: had + participle, by the time, before / after, already. covers enb11.past-perfect
5. fill `en_b1_1_narrative` The tenses of a story: past simple, past continuous, past perfect together. covers enb11.narrative
6. read `en_b1_1_read_box` A true story told with the narrative tenses (suggestion: Henry "Box" Brown, who escaped slavery in 1849 by having himself mailed in a wooden box from Richmond to Philadelphia; check every detail you use and keep only what is certain).
7. fill `en_b1_1_would_used_to` Would for past habits (not for states), used to recalled; be used to / get used to + -ing (Spanish speakers confuse them with used to). covers enb11.would-used-to
8. listen `en_b1_1_listen_winter` A newcomer talks about getting used to a Minnesota or Chicago winter (what was hard, what they are used to now).
9. fill `en_b1_1_second_conditional` If I had …, I would …; If I were you; would / could / might in the result. covers enb11.second-conditional
10. fill `en_b1_1_wish` I wish / if only + past for the present (I wish I had more time, I wish it weren't raining); wish + could. covers enb11.wish
11. read `en_b1_1_read_whittier` The town where almost everyone lives in one building (Whittier, Alaska: the Begich Towers, the tunnel that closes at night). Readers imagine: "If you lived there, you would …".
12. fill `en_b1_1_zero_unless` Zero conditional (if you heat ice, it melts), unless, in case, as long as, provided that. covers enb11.zero-unless
13. fill `en_b1_1_deduction` must be / might be / could be / can't be (present deduction; can't, not mustn't, for "impossible"). covers enb11.deduction
14. listen `en_b1_1_listen_lost_found` At a lost-and-found counter (an airport or a stadium): two people work out whose bag it must be from what is inside.
15. fill `en_b1_1_reported` Reported speech: she said (that), he told me (that), backshift (is → was, will → would, have done → had done), time words (tomorrow → the next day). covers enb11.reported
16. read `en_b1_1_read_radio` A text built on what people said (suggestion: the 1938 "War of the Worlds" radio play: newspapers reported mass panic the next day; later researchers found the panic was much smaller than reported. Keep only well-established facts.)
17. listen `en_b1_1_listen_neighbor` Someone tells a friend what the new neighbor / the landlord said (reported speech in a natural dialogue).
18. dictation `en_b1_1_dictation` Experiencias e historias (≥ 20 lines using p1's grammar).
19. repeat `en_b1_1_speak_weak_forms` Weak forms and linking: have been /əv bɪn/, I'd, had, would, wish, if I were (≥ 12 phrases).
20. converse `en_b1_1_speak_check` Short check: experiences and how long you have been doing things.

### b1_1.p2.mjs (B1.1, second half: p1's grammar counts as taught)
1. fill `en_b1_1_question_tags` isn't it?, don't you?, didn't she?, won't they?, I'm … aren't I?; falling vs rising tone in a tip. covers enb11.question-tags
2. fill `en_b1_1_quantifiers` few / a few, little / a little, plenty of, hardly any, none of, both / either / neither. covers enb11.quantifiers
3. read `en_b1_1_read_yard_sale` The world's longest yard sale (the US-127 sale every August, about 690 miles across several states; check the facts).
4. fill `en_b1_1_comparison` as … as, not as … as, much / far / a bit + comparative, the more … the more, twice as … as. covers enb11.comparison
5. read `en_b1_1_read_portlands` Two Portlands (Portland, Oregon got its name from Portland, Maine by a coin toss in 1845; compare the two cities with care).
6. fill `en_b1_1_verb_patterns` remember / forget / stop / try / regret + -ing or to, and the change of meaning. covers enb11.verb-patterns-2
7. fill `en_b1_1_phrasal` Phrasal verbs II: separable (pick it up, turn it down) and not (look after, get on with, run out of, come across). covers enb11.phrasal-2
8. fill `en_b1_1_ed_ing` bored / boring, interested / interesting, tired / tiring (Spanish: aburrido for both). covers enb11.ed-ing
9. fill `en_b1_1_work` Work: apply for, hire, fire, quit, résumé (US: resume), salary / wage, shift, boss, coworker, full-time. covers enb11.work
10. listen `en_b1_1_listen_first_day` First day at a new job: a coworker shows someone around.
11. hunt `en_b1_1_hunt_office` The office: German quiz `quest_b1_1_suchbild_buero` (name EVERY spot, American words).
12. hunt `en_b1_1_hunt_doctor` The doctor's office: German quiz `quest_b1_1_suchbild_arztpraxis`.
13. fill `en_b1_1_collocations` take a break / a photo, have fun / a look, catch a bus / a cold, keep in touch / a secret, pay attention, make a mistake recalled. covers enb11.collocations
14. fill `en_b1_1_so_such` so + adjective, such (a) + noun, so … that, such a … that, so many / so much. covers enb11.so-such
15. read `en_b1_1_read_library` The library that lends things (US public "libraries of things": tools, cake pans, sewing machines, telescopes; general, no unverifiable numbers).
16. listen `en_b1_1_listen_golf_balls` A podcast about an unusual job (the divers who collect lost golf balls from golf-course ponds).
17. read `en_b1_1_read_niagara` The summer Niagara Falls went quiet (1969: engineers stopped the water of the American Falls for some months to study the rock; check the details).
18. cloze `en_b1_1_text_grandma` A grandparent's life story in a letter: the tenses and patterns of the level (≤ 16 gaps).
19. listen `en_b1_1_listen_delay` A delayed flight: two strangers at the gate (question tags, so / such, how long have you been waiting).
20. dictation `en_b1_1_dictation_work` Mensajes del trabajo.
21. converse `en_b1_1_speak_conversation` ¿Qué harías? (hypothetical situations, opinions, wishes).
22. write `en_b1_1_write_story` Una historia que te pasó (narrative tenses).
23. write `en_b1_1_write_job` Un correo para pedir un trabajo.
24. the deck (`en_b1_1_vocabulary`).

### b1_2.p1.mjs (B1.2, first half; all of B1.1 is taught)
1. fill `en_b1_2_reported_questions` She asked if / whether …, he asked me where I lived (no inversion, no do). covers enb12.reported-questions
2. fill `en_b1_2_reporting_verbs` told me to / not to, asked me to; suggest + -ing, offer / refuse / promise / agree + to. covers enb12.reporting-verbs
3. listen `en_b1_2_listen_interview` A friend reports the questions of a strange job interview.
4. fill `en_b1_2_passive_tenses` Passive in all tenses: has been built, is being repaired, will be opened, can be done, had been sold. covers enb12.passive-tenses
5. fill `en_b1_2_have_done` have / get something done (I had my car fixed, get your hair cut). covers enb12.have-done
6. read `en_b1_2_read_molasses` A news-style true story in the passive (the Boston Molasses Flood of 1919; only certain facts).
7. listen `en_b1_2_listen_salon` At a hair salon or a car repair shop (have something done, passive).
8. fill `en_b1_2_third_conditional` If I had known, I would have …; would / could / might have. covers enb12.third-conditional
9. fill `en_b1_2_regrets` I wish I had …, if only, should have / shouldn't have. covers enb12.regrets
10. listen `en_b1_2_listen_missed_flight` A missed flight and "what if": third conditional and regrets.
11. fill `en_b1_2_past_deduction` must have / might have / could have / can't have + participle. covers enb12.past-deduction
12. read `en_b1_2_read_roanoke` The lost colony of Roanoke (1587–1590: what we know, the word CROATOAN, what might have happened). Deduction about the past.
13. fill `en_b1_2_non_defining` Non-defining relative clauses: commas, who / which / whose / where, never that; which for a whole clause. covers enb12.non-defining
14. fill `en_b1_2_future_forms` Future continuous (this time tomorrow I'll be flying) and future perfect (by June I'll have finished). covers enb12.future-forms
15. fill `en_b1_2_so_neither` So do I, neither have I, I don't either, me too / me neither. covers enb12.so-neither
16. read `en_b1_2_read_valmeyer` The town that moved up the hill (Valmeyer, Illinois, after the 1993 flood).
17. dictation `en_b1_2_dictation` Noticias y lo que pudo pasar.
18. repeat `en_b1_2_speak_have` would've, should've, might've, must've, had been (weak have and stress) (≥ 12 phrases).
19. converse `en_b1_2_speak_check` Short check: what would you have done?

### b1_2.p2.mjs (B1.2, second half; p1's grammar counts as taught)
1. fill `en_b1_2_contrast` despite / in spite of + noun or -ing, although / even though + clause, whereas, while, on the other hand. covers enb12.contrast
2. fill `en_b1_2_purpose_result` to / in order to / so as not to, so that recalled, therefore, as a result, that's why. covers enb12.purpose-result
3. fill `en_b1_2_preposition_ing` preposition + -ing (interested in learning, instead of driving, before leaving, look forward to seeing): Spanish speakers put the infinitive. covers enb12.preposition-ing
4. fill `en_b1_2_make_let` make someone do, let someone do, be allowed to, allow someone to. covers enb12.make-let
5. read `en_b1_2_read_letters` Letters to the editor of a small-town paper: for and against a four-day school week (fictional town, opinions).
6. fill `en_b1_2_opinion` In my opinion, I'd say, as far as I'm concerned, I see your point, but …, agree with / about / on, I'm not sure about that. covers enb12.opinion
7. listen `en_b1_2_listen_town_meeting` A town meeting: should the old movie theater become a parking lot?
8. fill `en_b1_2_word_formation` -tion, -ment, -ness, -ity, -ful, -less, -able; un-, dis-, im-, in-. covers enb12.word-formation
9. fill `en_b1_2_articles` the with rivers, mountain ranges, the US / the Philippines, no article with most countries, lakes, single mountains; go to bed / school / work; generalizations without the (Spanish uses el). covers enb12.articles
10. fill `en_b1_2_phrasal` Phrasal verbs III: find out, point out, bring up, come up with, put off, turn out, give up recalled. covers enb12.phrasal-3
11. fill `en_b1_2_news` The news: headline, article, reporter, source, breaking news, podcast, to report, to quote, fake (US spelling). covers enb12.news
12. listen `en_b1_2_listen_bulletin` A local radio news bulletin (three short stories, passive and reported speech).
13. hunt `en_b1_2_hunt_garage` The garage: German quiz `quest_b1_2_suchbild_garage`.
14. hunt `en_b1_2_hunt_park` The park: German quiz `quest_b1_2_suchbild_park`.
15. fill `en_b1_2_environment` recycle, waste, plastic, reusable, renewable energy, carbon footprint, endangered, pollution. covers enb12.environment
16. read `en_b1_2_read_bottle_bill` A text about reducing waste in the US (suggestion: the bottle deposit laws, Oregon first in 1971; check facts).
17. fill `en_b1_2_technology` charger, password, update, download, screen time, app, log in / out, back up, the cloud. covers enb12.technology
18. listen `en_b1_2_listen_screen_time` Two parents or roommates argue about screen time (opinion, contrast).
19. read `en_b1_2_read_daylight` Daylight saving time: why the clocks change and why some places do not (Arizona, Hawaii); arguments for and against, facts checked.
20. cloze `en_b1_2_text_bear` A news story: a black bear in a backyard swimming pool (passive, reported speech, past deduction; ≤ 16 gaps).
21. dictation `en_b1_2_dictation_opinion` Opiniones y debates.
22. converse `en_b1_2_speak_conversation` Un debate: give and defend an opinion.
23. write `en_b1_2_write_opinion` Un texto de opinión (for and against, connectors).
24. write `en_b1_2_write_letter` Una carta formal (to the editor or a complaint).
25. the deck (`en_b1_2_vocabulary`).

## When done
`node tool/english/build.mjs --check` until no line names your ids, then `node tool/english/extract.mjs <level>` and read your exercises once as a learner would (gaps that could be two things, untaught grammar, Spanish that is not plain). Report in ≤ 15 lines: counts, and anything you are not sure is right (especially facts).
