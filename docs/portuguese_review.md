# Portuguese review log

One line each: `file · key · problem`.

## Interface strings (phase 1)

- part-06.json · "Language Quiz: Free German Course, Books (PDF) & App, A1–C2" (and the next five SEO strings: "Free German resources…", "Language Quiz — Swipe your way to German, free", "A German course for English speakers…", "The story behind Language Quiz…", "Twelve free German textbooks…") · SOURCE: the Spanish value does not translate the English key; it describes the two-course site (English A1–B1 and German A1–C2 for Spanish speakers). I followed the Spanish (adapted to Portuguese speakers). Check that this is what you want for pt, since German is not offered in Portuguese.
- part-07.json · "For adults learning German at level {level}… the book exists in English, Arabic, French, Spanish, Turkish and Ukrainian." · Portuguese is not in the list of book languages; I kept the list as in the source. Add Portuguese if a pt edition is planned.
- part-07.json · "six language editions" · same point (six, not seven).
- part-03.json · "The speaker reads a message aloud, EN shows it in English…" · I kept the "EN" button label as in the Spanish; if the label is localised in code, it may need "PT/EN".
- part-04.json · "Creator of Language Quiz. A German learner living in Germany since 2019…tested on themself first." · SOURCE: the Spanish has the creator as a woman ("en sí misma"); the English is gender-open. I kept it open in Portuguese ("em quem o criou"). Same for part-05 "Hi — I'm GDI…": first person, no gender marked.
- part-08.json · "You may show this sentence, with my first name, on the website." · SOURCE: the Spanish uses « Podéis » (vosotros, Spain). Translated as « Vocês podem ».
- part-08.json · "(optional — empty shows \"a reader\")" · Spanish has the masculine « un lector »; I wrote « uma pessoa leitora » to keep gender open. Check it matches what the site actually shows when the name is empty.
- part-02.json · "Germans say “Daumen drücken”, press your thumbs, where English crosses fingers." · The Spanish says « donde en español cruzamos los dedos » (Spanish people also cross fingers). I wrote « onde nós cruzamos os dedos » (Brazilians cross fingers too).
- part-02.json · "In German the moon is masculine and the sun is feminine…" · Spanish adds « Justo al revés que en español »; I wrote « Justo o contrário do português », which is true (a lua, o sol).
- part-02.json · "Germans write 3,5 kg…: a comma, not a point." · Portuguese also uses the decimal comma, so I added « como no português » to keep the point of the sentence.
- part-02.json · many "“…”: …" German idiom glosses ("Grief bacon", "Staircase joke", …) · English literal translations stay as the key has them (they are quoted English); only the explanation is Portuguese. Please spot-check.
- part-03.json · "Cheat sheet" · translated « Resumo » (not « cola »), to avoid the school-cheating sense.
- part-03.json / part-04.json / part-06.json · "Cards" and flashcards · Spanish says « tarjetas » for several different things. I used « flashcards » for the deck/button and « cartas » for the swipe-deck cards and the match cards. Check that the two words do not clash in one screen.
- part-04.json · "Hear it" / "Listen" step names · « Ouça » (imperative, part-03) vs « Ouvir » (infinitive, part-05 settings text about the picture-hunt "Listen" step). Unify if the code shows the same label in both places.
- part-04.json · "Show English" / "Hide English" / "Hide the English" · English is the learner's target language here, but the Spanish uses « traducción »; I wrote « tradução ». The German course would translate into Portuguese, not show English; same wording as the Spanish.
- part-05.json · "Wait for me" · « Espere por mim » (setting name, used identically in lines 35, 180, 185). Spanish had « Espérame ».
- part-05.json · "Nothing is timed. In settings you choose…" and other « Dizer perguntas e respostas em voz alta » names · setting names appear twice (explainer text and settings); I kept them identical. Check against the real labels in the settings strings.
- part-06.json · "Try for {medal}" / "Try for silver" · « Buscar {medal} » / « Buscar prata ». Medal names (bronze, prata, ouro) come from code; check that « {tier} » works in « Medalha de {tier} » and « Em seguida, {tier}: ».
- part-06.json · "{tier} is next:" · rephrased « Em seguida, {tier}: » because the Spanish « Lo siguiente es {tier}: » would need a gendered article.
- part-06.json · "…scale of the CEFR" · written « QECR » (Brazilian usage), the Spanish says MCER.
- part-07.json · "Which pronoun? As the object: me, you, him" · the Spanish translated the glosses; I wrote « me, te, o ». The Portuguese object pronoun for « him » is « o » or « ele » depending on use; check the intended meaning.
- part-07.json · "Tag {n} · day {n} of 5" · same placeholder name twice, kept as is.
- part-01.json · "Hovering around" · « Em torno de » (the Spanish « Rondando »); unclear what the key is for in the UI, check.
- part-01.json · "I’m new to German" / "I know some German: find my level" · gender-open phrasing: « Estou começando do zero no alemão ».
- part-01.json · "Skip it" / "Start it" · « Pular » / « Começar » drop the pronoun (« it » = the card); the Spanish kept « Saltarla / Empezarla ». Fine if the card is clear from context.
- part-01.json · "Kept. Swipe it away when you are ready." / "Released." · « Guardada… » / « Solta. »: the noun is « carta », feminine, not the learner.
- all parts · « baralho » for « deck » (Spanish « mazo ») and « carta » for « card »: Brazilian card-game terms; no other term seemed better.
- part-05.json · "Wait for Next…" · « Próximo » in quotes as the button name; matches part-01 « Próximo ».
