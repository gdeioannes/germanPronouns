# English course in Arabic: translator brief

The site has two courses. The **English course** (course id `en_cert_a1`, American English, A1.1 to
B2.2) is written for Spanish speakers: every explanation is in Spanish. Arabic mode explains the same
English course **in Arabic**, for Arabic speakers learning English: adults and young people in Egypt,
Morocco, Algeria, Syria, Iraq, the Gulf, and Arabs living in Europe. Most read on a phone.

You replace the Spanish with Arabic. **The English being taught never changes**: every English word,
phrase and sentence stays letter for letter.

The German course already runs in Arabic (`docs/arabic_guide.md`): its tone and punctuation rules
apply here too. What follows is complete for this job; read that file only if you want examples.

## Files

- Source: `tool/portuguese/es/<level>/app/<exercise id>.json` (app exercises, plus `_syllabus`, the
  level page's card) and `tool/portuguese/es/<level>/book/<chapter id>.json` (the printed book, plus
  `_front`, its title pages). Each file is a flat object `{ path: Spanish }`.
- You write: `tool/portuguese/ar/<level>/app/…` and `…/book/…`, **same file names, same keys, same
  order**, values in Arabic. Valid JSON, UTF-8, one output per input. Never edit a source file.
- The finished Portuguese version of every file is in `tool/portuguese/pt/<level>/…`. Use it only to
  see how a tricky line was adapted for a non-Spanish reader; translate from the Spanish.
- Check your work: `node tool/portuguese/build.mjs <level> --lang=ar --check`. It must report
  **0 errors**, and every `missing`, `no Arabic` or `looks Spanish` flag must be fixed or be a
  line that is truly all English or a name. Never run it without `--check`.

## Language and tone

- **Modern Standard Arabic, plain and short** (فصحى مبسطة), readable by an Egyptian, a Moroccan, a
  Syrian and an Iraqi alike. No dialect, no rare words. A1 learners read this: short sentences.
- **Address the learner in the masculine singular** (اكتبْ، اختَرْ، أنتَ), as Arabic textbooks and
  apps do; prefer a neutral noun where it is just as easy («الكتابة»، «اختيار الكلمة»).
  Buttons: short imperatives or nouns: «ابدأ»، «تحقّق»، «التالي».
- **No diacritics** except where a word would be ambiguous.
- **Arabic punctuation in Arabic text**: «،» «؟» «؛». English keeps its own punctuation. Drop the
  Spanish ¿ ¡.
- **Digits: Western 0–9**, never ٠١٢٣.
- **No long dashes (— or –) in prose**: use «،» or «:» or a full stop. A range like `A1–B2` stays.
- Quotes: «…» for Arabic quotations; an English word quoted inside Arabic keeps the source's quotes.
- English inside an Arabic sentence is fine: the page lays it out left to right by itself.

## What to keep exactly

- Every English word, phrase and sentence, letter for letter, also inside mixed lines:
  `«a» va delante de consonante` → `«a» تأتي قبل الحرف الساكن`.
- **A line that is all English stays as it is** (copy it): answer options like `is` / `are`,
  English labels like `To be: I am, you are`, English example sentences.
- Placeholders and blanks: `{n}`, `{level}`, `{{0}}`, `____` (same count, same spelling).
  `*stars*` (emphasis) balanced, around the matching words. HTML tags and `**bold**` as they are.
- Names, numbers, times, prices (`$2.50`), arrows `→`, the separator ` · `, emojis, line breaks,
  list structure.
- Characters, places and stories stay as they are (Ana is from Mexico, the hostel is in Brooklyn).
  Do not move them to an Arab country.
- Never add an exam, publisher, company or brand name.

## What the lines are, and how to handle each

- **Explanations, hints, "why" notes after a miss, instructions, book prose**: translate the Spanish
  into Arabic and keep every English word.
- **Translations of English sentences** (`english`, `translation`, `passageTranslation`,
  `questionTranslation`, `optionsTranslation`, `en` on word cards, `meaning`, `gloss`): give the
  natural Arabic meaning **of the English**, with the Spanish as a guide. Word meanings stay short,
  like a dictionary gloss: `cocinero, chef` → `طاهٍ، شيف`.
- **The same Spanish always gets the same Arabic** within your files (a quiz's `categoryLabel`
  repeats on every sentence). A check's `answer` must stay exactly one of its `options`.
- Multiple-choice options in Spanish: translate them all, same number, same order. A deliberately
  wrong option stays deliberately wrong.
- Book prose describes paper actions (write, tick, fold, read aloud), never app taps. Keep page
  codes, chapter numbers, ` · ` separators and line breaks.

## Grammar terms

Keep the **English name** where the Spanish keeps it (present simple, past simple, present perfect,
phrasal verb…), and add the Arabic the first time in a file: `present perfect (المضارع التام)`.
Later in the same file the English name alone is fine.

| English | Arabic |
|---|---|
| noun / verb / adjective / adverb | الاسم / الفعل / الصفة / الظرف |
| pronoun / article / preposition | الضمير / أداة التعريف أو التنكير / حرف الجر |
| subject / object | الفاعل / المفعول به |
| singular / plural | المفرد / الجمع |
| countable / uncountable | المعدود / غير المعدود |
| affirmative / negative / question | الإثبات / النفي / السؤال |
| present simple | المضارع البسيط |
| present continuous | المضارع المستمر |
| past simple / past continuous | الماضي البسيط / الماضي المستمر |
| present perfect / past perfect | المضارع التام / الماضي التام |
| future (will / going to) | المستقبل |
| comparative / superlative | صيغة المقارنة / صيغة التفضيل |
| passive / active | المبني للمجهول / المبني للمعلوم |
| conditional | الجملة الشرطية |
| relative clause | جملة الصلة (الاسم الموصول) |
| modal verb | الفعل المساعد (can, must, should…) |
| infinitive / -ing form | المصدر (to + الفعل) / صيغة ‎-ing |
| reported speech | الكلام المنقول |

## Rewrite the comparisons with Spanish for Arabic speakers

The Spanish text often compares English with Spanish («en español decimos…», «a diferencia del
español», «los hispanohablantes»). An Arabic speaker needs the comparison with **Arabic**. Do not
translate a Spanish comparison word for word. For each one:

1. If the same trap exists for Arabic speakers, **rewrite it with Arabic**, and make it true for
   Arabic.
2. If Arabic has a different, real trap at the same point, use that one.
3. If nothing in Arabic matches, **say the English rule plainly** and drop the comparison.

Never leave «في الإسبانية» unless the line really is about Spanish (a character who speaks Spanish).
A visual label like `español: sustantivo + adjetivo` becomes `العربية: الاسم + الصفة`.

The real traps for Arabic speakers, to use where they fit:

- **"to be" in the present.** Arabic says «أنا طالب»، «هو طويل» with no verb. English needs it:
  *I am a student*, *he is tall*. Dropping am/is/are is the commonest error.
- **Articles.** «ال» ≈ *the*, but Arabic has no word for *a/an*: the indefinite noun stands alone
  (كتاب = *a book*). Learners drop *a/an* («I am teacher»). Arabic also uses «ال» for things in
  general («القهوة لذيذة», «الكلاب حيوانات»), English does not: *Coffee is good*, *Dogs are animals*.
- **Adjective order.** Arabic puts the adjective after the noun and makes it agree («بيت كبير»،
  «بيوت كبيرة»). English puts it before and never changes it: *a big house*, *big houses*.
  (This is the same contrast the Spanish makes: keep it, with Arabic examples.)
- **he / she / it.** Every Arabic noun is masculine or feminine, so learners say *he* or *she* for
  a table or the sun. English uses *it* for things.
- **Present simple vs. present continuous.** Arabic «المضارع» covers both (أعمل = *I work* and
  *I am working*). English separates habit from right now.
- **do / does / did in questions and negatives.** Arabic asks with «هل» or intonation and negates
  with «لا / ما / لم / لن». English needs the helper: *Do you work? I don't work. Did she go?*
- **Present perfect** has no Arabic equivalent (قد + الماضي is the nearest, not the same): explain
  it by meaning (a past action that matters now, or a time up to now).
- **Relative clauses.** Arabic repeats the pronoun («الكتاب الذي قرأتُه»); English does not:
  *the book that I read*, never *the book that I read it*.
- **Possessive 's.** Arabic uses الإضافة («سيارة أختي»); English puts the owner first: *my sister's car*.
- **Plurals.** Arabic has broken plurals and the dual; English mostly adds -s, with no dual
  (*two books*). After numbers Arabic changes the noun (ثلاثة كتب، أحد عشر كتابًا); English always
  uses the plural from two on.
- **Capital letters** do not exist in Arabic. English capitalises *I*, names, countries,
  nationalities, languages, days and months.
- **Numbers**: English writes 1,000 (comma for thousands) and 3.5 (point for decimals). Arab
  readers meet several systems (٫ in the Mashreq, a comma for decimals in the Maghreb): just say
  what English does.
- **Sounds** (write English sounds with Arabic letters where the Spanish uses Spanish letters):
  *p* is not «ب»: write «پ» and say so (*pen* ≠ *Ben*); *v* is not «ف»: write «ڤ» (*very* ≠
  *ferry*); *th* in *think* = «ث», in *this* = «ذ»; *sh* = «ش»; *ch* = «تش»; *j* = «ج»
  (as in the Levant, not the Egyptian «g»); *g* in *go* = «گ» or say "like Egyptian ج"; *w* = «و»;
  *h* = «ه». English has many short vowels Arabic writes alike: *ship / sheep*, *full / fool*.
  Arabic speakers often add a vowel before or inside consonant clusters (*istreet*, *pilastic*):
  mention it where the Spanish talks about *e-* before *s* + consonant (*espain*): the same trap.
- **Spelling**: English spelling does not follow the sound; Arabic mostly does. Say so where the
  Spanish says it.
- **False friends** (Spanish *embarazada* / *embarrassed*): drop the Spanish words. Keep the
  English meaning point («embarrassed means محرج») and log the line.

## Never

- Do not translate English. Do not add or drop information beyond what the Arabic reader needs.
- Do not edit anything outside `tool/portuguese/ar/` and `docs/arabic_english_review.md`.
- Do not start other agents.

## Doubts

Log anything unsure, and any error you notice in the source (English or Spanish), in
`docs/arabic_english_review.md`: one line each, `level · file · key · problem`. Lines about a
source error start with `SOURCE:`. Lines where a Spanish-only point was dropped start with `DROPPED:`.
