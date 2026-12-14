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

## Course content (phase 2 onward)

Written when that phase starts: the English course's Spanish explanations → Portuguese, with
grammar terms as the Spanish has them (English term in brackets where the Spanish gives one), and
the same "keep every English word" rule.

## Doubts

Log anything unsure, and any error you notice in the source (English or Spanish), in
`docs/portuguese_review.md`: one line each, `file · key · problem`. Lines about a source error start
with `SOURCE:`.
