# Portuguese mode: translator brief

The site has two courses: German (explained in English and five other languages) and English
(explained in Spanish, course id `en_cert_a1`, American English). Portuguese mode explains the
**English course** in **Brazilian Portuguese**, for Brazilians learning English: adults, young
people, students, many on a phone. The German course is not offered in Portuguese (yet), but the
interface strings are shared by both courses, so translate them as they are, German mentions
included.

You translate into Portuguese. **The language being taught never changes**: every English word,
phrase and sentence stays letter for letter (and every German one, in interface strings that quote
German).

## Language and tone

- **Brazilian Portuguese**, plain and short, the way a good Brazilian app talks. A1 learners read
  this: short sentences, everyday words. Brazilian spelling and vocabulary: celular, tela, ônibus,
  arquivo, baixar, cadastro, apostila, time (team), café da manhã, banheiro, trem, metrô, geladeira.
  Never European forms (ecrã, telemóvel, autocarro, ficheiro, comboio, pequeno-almoço, "estar a
  fazer"): use the gerund (estou fazendo).
- **Address the learner as « você »**, warm and direct, with the imperative as Brazil writes it:
  « Escreva », « Escolha », « Ouça », « Toque », « Tente de novo ». Never « tu », never « o senhor ».
  Plural learners: « vocês ».
- **Buttons and menu items are infinitives or nouns**: « Começar », « Verificar », « Pular »,
  « Próximo », « Configurações », « Tentar de novo », « Voltar », « Salvar ».
- **Keep the learner's gender open.** Avoid « pronto/a », « bem-vindo », « cansado », « seguro »,
  « obrigado/a » aimed at the learner: rephrase with a verb or a noun (« Vamos lá! », « Boas-vindas! »,
  « Muito bem, está certo! », « Aprovado: 8 de 10 »). No « @ », « -x », « -e » endings. Characters
  (Maya, Tom, Sofia) keep their own gender.
- **Punctuation**: Portuguese has no ¿ ¡ : drop them. Quotations in “ ” (curly double quotes), or
  keep « » only where the source uses « » for a quoted English word. 
- **No long dashes (— or –) in prose**: use a colon, a comma, a full stop or brackets. (A range like
  `0–10` or `A1–C2` stays.)
- Numbers: decimal comma (2,50), prices as in the source.

## What to keep exactly

- Every English (and German) word, phrase and sentence, letter for letter, also inside mixed lines:
  `«a» va delante de consonante` → `«a» vem antes de consoante`.
- Placeholders and blanks: `{n}`, `{level}`, `{course}`, `{{0}}`, `____` (same count, same spelling).
  `*stars*` (emphasis) balanced, around the matching words. HTML tags and `**bold**` as they are.
- Names, numbers, times, prices, arrows `→`, the separator ` · `, emojis, line breaks, list structure.
- Brand-free: never add an exam, publisher or company name.

## Interface strings (phase 1)

- Source: `tool/turkish/ui/pt-src/part-NN.json`, a flat object `{ English: Spanish }`. The **key is
  the English** the code shows; the value is the approved Spanish translation.
- You write: `tool/turkish/ui/pt/part-NN.json`, `{ English: Portuguese }`: **the same keys, in the
  same order**, values in Brazilian Portuguese. Valid JSON, UTF-8, one output per input.
- Translate the meaning of the English; the Spanish shows the wording the site settled on (length,
  tone, what a button says). Where the Spanish adapts something for Spanish speakers (« español »,
  « en español », Spain/Latin America notes), adapt it for Brazilians (« português », « em
  português », Brazil).
- A value that is all German or all English (a German word list, "Write here, in English…") stays as
  the Spanish has it.
- Keep it as short as the Spanish: buttons sit in narrow bars on phones.

## Course content: A1–A2 exercises and books

- Source: `tool/portuguese/es/<level>/app/<exercise id>.json` (the app exercises, plus `_syllabus`,
  the level page's card) and `tool/portuguese/es/<level>/book/<chapter id>.json` (the printed book,
  plus `_front`, its title pages). Each file is a flat object `{ path: Spanish }`.
- You write: `tool/portuguese/pt/<level>/app/…` and `…/book/…`, **same file names, same keys, same
  order**, values in Brazilian Portuguese. Valid JSON, UTF-8. Never edit a source file.
- The lines are the Spanish explanation of an English course: rules, hints, "why" notes after a
  miss, translations of English sentences, word meanings, instructions, book prose. Translate the
  Spanish into Portuguese **and keep every English word exactly**: `Al llegar de noche se dice good
  evening` → `Ao chegar à noite, diz-se good evening` (better: `À noite, ao chegar, você diz good
  evening`).
- **A line that is all English stays as it is** (copy it unchanged): answer options such as `is` /
  `are`, English labels like `To be: I am, you are`. Some lines are mixed: translate only the Spanish
  part (`hair long brown` stays; `lejos` → `longe`).
- **Translations of English sentences** (`english`, `translation`, `passageTranslation`,
  `questionTranslation`, `en` on word cards): give the natural Brazilian Portuguese meaning of the
  English, using the Spanish as a guide. Word meanings stay short, like a dictionary gloss: `estos,
  estas` → `estes, estas`; `cocinero, chef` → `cozinheiro, chef`.
- **Grammar talk**: where the Spanish compares with Spanish (« en español decimos… », « a diferencia
  del español »), compare with Portuguese instead, and make it true for Portuguese. Example: Spanish
  « Tengo 20 años » becomes Portuguese « Tenho 20 anos » (same trap: in English it is *I'm 20*). If a
  Spanish-only point has no Portuguese equivalent, say the English rule plainly and log it.
  Grammar terms: presente simples, passado simples, presente contínuo, present perfect (keep the
  English name where the Spanish does), substantivo, verbo, adjetivo, pronome, artigo, preposição,
  contável / incontável, afirmativa / negativa / pergunta.
- **The same Spanish always gets the same Portuguese** within your level (a quiz's `categoryLabel`
  repeats on every sentence; a check's `answer` must stay one of its `options` letter for letter).
- Multiple-choice options in Spanish: translate them all consistently, keep their number and order.
  Keep a deliberately wrong option deliberately wrong.
- Book prose describes paper actions (write, tick, fold, read aloud), never app taps. Keep the page
  codes, chapter numbers, ` · ` separators and line breaks.
- Characters, places and stories stay as they are (Ana is from Mexico, the hostel is in Brooklyn):
  do not move them to Brazil. Only explanations that talk about the learner's own language change.

Check your level when done:

    node tool/portuguese/build.mjs <level> --check

It must report **0 errors** (placeholders, blanks, stars, a check's answer among its options), and
every "missing" or "looks Spanish" flag should be fixed. Do not run the build without `--check`.

## Doubts

Log anything unsure, and any error you notice in the source (English or Spanish), in
`docs/portuguese_review.md`: one line each, `file · key · problem`. Lines about a source error start
with `SOURCE:`.
