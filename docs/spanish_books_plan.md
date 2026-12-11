# The four Spanish books: Español A1.1, A1.2, A2.1, A2.2

Written 2026-12-12, when GDI asked why the Spanish book is so much shorter than
the German ones and said: "We should have an A1.1 book, and A1.2, A2.1 and
A2.2 books."

## 1. Why the books differ today

The German books are the product of two months of work: the Book v2 plan
(docs/book_v2_plan.md), then the guided editions (docs/a1_1_second_edition.md,
a2_guided_edition.md …). Each one is twelve situation chapters of twelve pages,
172 pages, with a Commons photo opener and pinned words, a reading with the
Maya cast, two grammar pages with Mini-Checks, a photographed real document,
six to eight practice exercises, the extra spread (plain words, look back,
model text, chapter score), a five-day plan, page codes into the app, and
"Mehr lesen und hören" at the back. The Spanish book was made in one session as
a first companion to a new course: ONE book for A1 and A2, "Español en doce
lugares", twelve chapters of five pages, three per sub-level, in its own small
format (tool/spanish/book, assets/content/spanish/book.json, /spanish/book).
It was never meant to match; it was the smallest useful thing.

## 2. The product

Four books in exactly the German Book v2 shape, rendered by the same engine
(Book2.svelte, `loadBook2(courseId, level)` already globs
`assets/content/book2/*/*.json`, so the route `/course/es_cert_a1/book2/A1.1`
works the moment the JSON exists). One file per sub-level in
`assets/content/book2/es_cert_a1/{a1_1,a1_2,a2_1,a2_2}.json`, photo credits in
`_photos.json` beside them (already there for the course's 33 photos).

- Twelve chapters of twelve pages (the `more` spread in every chapter), the
  five-day plan, Kapitel-Check, page codes with an `es` prefix (`s11-…`).
- Explanations in English (the course is for English speakers); the
  Spanish is the chapter's: a reader can follow every line by that page.
- A cast of its own: Maya does not go to Spain. Names chosen per level, as the
  German books have `names`.
- Word pictures: the German books' concept pictures (`static/img/*.webp`,
  1,900 files, `cpd_*`, `bk_*`) are language-neutral and are reused; a word
  with no picture yet gets one through `npm run images` in the same style.
- Photos: the course's 33 Commons photos first, then `tool/commons-pick.mjs`
  for the rest (opener + two reading photos + one grammar photo per chapter ≈
  45 per book), each through the zero-doubt rights check
  (docs/rights_audit.md): no identifiable people close up, no third-party
  artworks or posters, author and licence from Commons' own data.
- Documents: typeset with `tool/make-documents.mjs` with made-up people (a
  menu, a market price board, a metro map excerpt, a doorbell panel, a
  timetable, a flat advert, a prescription, a complaint email …), as the seven
  German ones are, so no rights question arises.
- `extras`: the level's longer readings and listenings from the course, eight
  per book, printed from the bundle as the German books do.
- The old "Español en doce lugares" is retired from the menus once the four
  are live (its page can redirect to the A1.1 book); its twelve chapters are
  reused as seeds: Madrid, Oaxaca, Guanajuato, Córdoba, San Sebastián,
  Medellín, Camino, La Habana, Titicaca, Patagonia, Buenos Aires, Galápagos.

## 3. The chapters

Each row: world, the two grammar pages (both from the course's exercises of
that level, in the course's order), the document. Worlds cross the whole
Spanish-speaking world; the grammar follows the course so the page lists
(`appQuizzes`) point to real exercises.

### Español A1.1 · Primeros pasos

| # | Chapter | World | Grammar 1 / 2 | Document |
|---|---|---|---|---|
| 1 | ¡Hola! Soy yo | La Latina, Madrid: a café terrace | saludos, soy, me llamo / ¿cómo?, ¿de dónde?, tú and usted | a café bill |
| 2 | Letras y números | A Spanish classroom and a street of shop signs | el alfabeto, deletrear / números 0–20 | a class list with names to spell |
| 3 | En el mercado | Tlacolula market, Oaxaca | el, la, un, una, plural / números 20–100, precios | a price board |
| 4 | Mi casa | A house in Guanajuato | hay / está, encima, debajo / adjetivos, colores | a flat advert |
| 5 | Mi familia | A Sunday comida, three generations | tener, la edad / mi, tu, su | a family tree card |
| 6 | Un día en la clase | A language school in Salamanca | presente -ar / -er, -ir | a timetable |
| 7 | ¿Dónde está? | Metro de Madrid | estar + lugar / ¿qué? ¿quién? ¿dónde? | a metro map excerpt |
| 8 | Países y lenguas | Veintiún países: a flag wall | países, nacionalidades / idiomas, hablar | a boarding pass |
| 9 | Compañeros de piso | A shared flat in Valencia | ser: profesión, carácter / pronombres yo, tú, él | a doorbell panel with two surnames |
| 10 | En el bar | A tapas bar in Seville | pedir: quiero, para mí / números grandes, precios | a bar menu |
| 11 | Dos apellidos | A notary's waiting room: forms | deletrear + formulario / posesivos nuestro, vuestro | a registration form |
| 12 | Yo soy así | A blue village: Júzcar | todo A1.1 en una página / la gramática de A1.1 | a postcard |

### Español A1.2 · Cada día

| # | Chapter | World | Grammar 1 / 2 | Document |
|---|---|---|---|---|
| 1 | ¿Qué hora es? | Puerta del Sol clock, Madrid | la hora / ¿cuándo?: por la mañana, a las | a shop opening-hours sign |
| 2 | La semana | A patio in Córdoba: a calendar | días, meses, fecha / el primero, en marzo | a wall calendar |
| 3 | Mi rutina | A morning in a Córdoba patio | reflexivos: me levanto / querer, poder, jugar, pedir | a gym timetable |
| 4 | ¿Vamos? | Medellín: the Metrocable | ir: lugares, transporte / voy a + infinitivo | a metro ticket |
| 5 | Perdone, ¿la estación? | Streets of Cartagena | el camino: gire, siga / hago, salgo, pongo | a street map |
| 6 | Me gusta | San Sebastián: pintxos | gustar / también, tampoco | a pintxo price list |
| 7 | En el bar de tapas | A bar in Granada | la comida, pedir / este, ese, esto | a menú del día |
| 8 | Un kilo de tomates | A hundred-year-old market, Valencia | comprar: cuánto cuesta / muy, mucho, poco | a market receipt |
| 9 | ¿Cómo estás? | Chiva: a day with a paella cook | tengo hambre, estoy cansado / lo, la, los, las | a recipe card |
| 10 | Tengo que… | A vecinos' WhatsApp group | tener que, hay que / estar + gerundio | a building notice |
| 11 | Más que, tan como | La Gomera: the silbo | comparar / anuncios y carteles | station announcements board |
| 12 | Quedamos | Cadaqués: a weekend | un mensaje para quedar / la gramática de A1.2 | a chat screenshot (typeset) |

### Español A2.1 · Historias

| # | Chapter | World | Grammar 1 / 2 | Document |
|---|---|---|---|---|
| 1 | Hoy he… | A first day in Madrid | pretérito perfecto / participios irregulares, ya, todavía no | a to-do list |
| 2 | El tiempo | A forecast map of Spain | hace, hay, llueve / el pronóstico | a weather page |
| 3 | Ayer fui | A weekend in Seville | indefinido regular / fui, hice, tuve | a museum ticket |
| 4 | La primera vuelta al mundo | Elcano: Getaria and the Victoria | indefinido con cambios / primero, segundo, fechas y siglos | a museum panel |
| 5 | Un regalo para la abuela | A gift shop in Granada: the Alhambra | le, les / me lo, se lo | a gift receipt |
| 6 | Hace, desde | The Camino de Santiago | hace, desde, desde hace / a, de, en, por, hacia, hasta | a pilgrim passport |
| 7 | Cómo era el pueblo | A grandmother's village | imperfecto / imperfecto o indefinido | an old school report |
| 8 | Una maleta en la estación | Atocha: lost property | ya, todavía, aún, -mente / adverbios | a lost-property form |
| 9 | El desierto florido | Atacama | comparativos: tan como, el más de / saber o conocer | a tour leaflet |
| 10 | La Habana | Old Havana: a casa particular | ser o estar / el mío, la tuya | a casa particular card |
| 11 | Las islas que flotan | Lago Titicaca: the Uros | horarios, billetes y ofertas / una postal | a bus timetable |
| 12 | Mis vacaciones | A noche en la Patagonia (bus) | lo que hice y lo que he hecho / la gramática de A2.1 | a bus ticket |

### Español A2.2 · Planes y consejos

| # | Chapter | World | Grammar 1 / 2 | Document |
|---|---|---|---|---|
| 1 | Viajaré | Perito Moreno, Patagonia | futuro / futuro irregular | a packing list |
| 2 | Las islas de las tortugas | Galápagos | si + presente / por y para | the park rules sheet |
| 3 | Me duele | A consulta and a farmacia de guardia | me duele, el cuerpo / imperativo usted: tome, beba | a prescription |
| 4 | ¡Baila! | Buenos Aires: a milonga | imperativo tú, vosotros / dímelo, siéntate | a dance-class flyer |
| 5 | No hables | A kitchen: house rules | imperativo negativo / se habla, se puede | a house-rules notice |
| 6 | Me gustaría | A hotel reception | condicional / fórmulas del correo | a booking email |
| 7 | ¿Me queda bien? | A clothes shop in the rebajas | ropa: talla, probarse, quedar / describir personas | a sales ticket |
| 8 | ¿Quién soy? | A family dinner game | que, donde, lo que / alguien, nadie, algún | a guest list |
| 9 | Aunque llueve | Las Fallas, Valencia | conectores / preguntas indirectas | a programme |
| 10 | Se alquila | Zaragoza: a flat viewing | se vende, se alquila / perífrasis: acabar de, seguir | a flat advert |
| 11 | Del cacao al chocolate | Oaxaca: a chocolate mill | conmigo, contigo / qué o que, sí o si | a chocolate recipe |
| 12 | Érase una vez | A mountain village: the fox and the hen | una carta de queja / la gramática de A2.2 | a complaint letter |

## 4. The pipeline, per book

1. `tool/spanish/book2/<level>/NN.mjs`: one module per chapter in the German
   JSON shape (words with pictures, opener with pins, reading, two grammar
   pages with Mini-Checks, document with tasks, practise, more, speak, listen,
   canDo, appQuizzes). `tool/spanish/book2/build.mjs` checks the shape the
   way `book2.test.ts` will, resolves word pictures, and writes the level's
   JSON. Chapter 1 is written by hand as the model; the rest by agents, at
   most two at once, each one chapter at a time, with the course extract of
   the level and the model chapter as their brief.
2. Photos: `commons-pick search` → `take <File> <id> es_cert_a1`, then
   `commons-verify`, then `build-deck-photos` (es ids are handled).
   Documents: `make-documents.mjs` entries.
3. Word pictures: a script lists the words whose `image` is missing; the
   German library covers most nouns; the rest through the image pipeline.
4. `mint-book2-codes.mjs` for the course (parameterise `BOOKS`), the page
   lists (`appQuizzes`), the `extras`.
5. Tests: book2, appQuizzes, bookStudy, rights. Print preview with
   `gen-book2.mjs A1.1 --course es_cert_a1 --web` (parameterise the output
   name), the layout scanner, a proofreader agent on the extract, a
   student-view agent on page screenshots.
6. Audio for the readings and word cards (spoken-texts.ts already lists book
   lines per course), the edition entry in books.ts, the books page, the
   course home's BookStrip, the Books menu. Second-language overlays: not for
   the Spanish course (English only).

## 5. Size and order

A German guided book is ~1,400 strings of content per level. Four Spanish
books ≈ 48 chapters, ~180 photos, ~50 typeset documents, 4 × 172 pages.
Order: A1.1 first and complete (it is where the readers are), reviewed on
paper by GDI, then A1.2, A2.1, A2.2 in the same shape, one at a time, each
pushed when finished ([[push-per-level-go]]).
