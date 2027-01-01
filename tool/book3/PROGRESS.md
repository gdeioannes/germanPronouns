# Full run: new exercises + new design for all twelve German books

Asked by GDI on 2027-01-01: every book as good as A1.1 chapters 1–4 in content and design; judged when all are finished. Nothing is released or committed before that.

## Method per book

1. `node tool/book3/extract.mjs --level <L> --out <dir>`: one extract per chapter.
2. Sonnet writers (at most 4 agents at once, 3 chapters each) follow `WRITING.md`, write `extra/<level>/<chapter>.json`, run `check-extra.mjs` to 0 errors.
3. One Sonnet reviewer per book reads every item (German, one right answer, answer data) and writes findings; I apply them.
4. Build (`build.mjs --theme mix --level <L> --chapters 1-12`): no `dropped`, no `OVER`, no `AUDIT`; pages viewed by eye.
5. A books: instructions/prompts/cues translated to tr/ar/uk/fr/es, five language builds each.

## Status

| Book | Written | Reviewed | Build clean | Viewed |
|---|---|---|---|---|
| A1.1 | 12/12 | yes (15 fixes) | yes | ch. 5, 7, 8; tr and ar editions |
| A1.2 | 12/12 | yes (15 fixes) | yes | ch. 6, 10 |
| A2.1 | 12/12 | yes (31 fixes) | yes | ch. 1, 2, 9, 12 |
| A2.2 | 12/12 | yes (21 fixes) | yes | – |
| B1.1 | 8/12 (9–12 running) | – | pilot ch. 1–2 | ch. 2 |
| B1.2 | 0/12 (1–6 running) | – | layout only | – |
| B2.1 – C2.2 | 0 | – | layout only | long texts C2.2 |

Translations of the A books (new exercises + new pages, about 750 strings per language, merged into `strings.<lang>.json`): tr done, ar done, uk running, fr and es to do. Language builds so far: A1.1 tr, A1.1 ar (both clean and viewed). To do: 4 levels × 5 languages.

## Layout fixes made during the run

- Long texts (B/C): fit ladder (drop "in your own words", code into the head, drop picture, two smaller sizes).
- Table exercises: columns sized to their longest word; crowded tables print smaller.
- Word strip removed from pages with a picture puzzle (it printed the answers).
- Practice pages 1–3 share exercises evenly; tiles wrap; end mark stays with its tile; long odd-one-out rows print 2 × 2.
- Last resort for a page a few lines over: everything 3–9 % smaller.

## State on 2027-01-01 (evening)

- A1.1, A1.2, A2.1, A2.2: written, reviewed, fixes applied; all build clean in en, tr, ar, uk, fr, es (24 builds). New wording translated: 963 entries per language.
- B1.1: written, reviewed (22 findings applied), builds clean, nothing left out.
- B1.2: written, builds clean; review running (`review/b1_2.json`).
- B2.1: written; review running (`review/b2_1.json`); not built yet.
- B2.2: chapters 1–6 with the writers; 7–12 to do. C1.1–C2.2: to do (pilot first).
- Full chapters: an exercise no page can take goes, in this order, to the writing page (right column; the second writing task moves left), the closing page (in place of "Rückblick" if needed), then a practice page printed 5–9 % smaller. Nothing is left out in B1.1/B1.2.
- Tables: sentence columns are wider; a heading or cell that still sticks out gets smaller letters.

## State on 2027-01-01 (end of the run)

All twelve books written (13 new exercises per chapter, 144 chapters), each reviewed by one Sonnet reviewer, fixes applied by hand, `check-extra` at 0 errors for every level.

| Book | Review fixes | Build |
|---|---|---|
| A1.1–A2.2 | 15 / 15 / 31 / 21 | clean in en, tr, ar, uk, fr, es |
| B1.1 / B1.2 / B2.1 / B2.2 | 22 / 47 / 27 / 37 | clean |
| C1.1 / C1.2 / C2.1 / C2.2 | 29 / 32 / 58 / 30 | clean (see the last build logs) |

Generator changes made for the B and C books:

- A chat and its reply are placed first (they cannot be split); a leftover exercise tries, in order: the words page (fewer rows of the own word list, then the full width at its foot, then in place of the list), the writing page, the closing page, a practice page without its word strip, a practice page printed up to 18 % smaller. Nothing is left out in any book.
- Crossword clues wrap under the grid when there is no room beside it.
- Bold labels at the start of a story line ("**Die Reportage:**") print as bold text in both columns (they were drawn as a speaker badge).
- English hints inside German lines ("sie (she)", "Euro never takes an -s") are put into the reader's language for tr/ar/uk/fr/es (`HINT` in `build.mjs`); the site overlays have no entry for them.
- `protocolTimeout` raised: the fit of a C book takes minutes.

Open points for GDI (not acted on): see the closing message of the run; nothing is committed, released or copied into the live books.

## Second pass, 2027-01-01 (after GDI's "looking good": check everything again, then release)

- Content: a second Sonnet reviewer per book, 140 fixes applied (`extra/`), `check-extra.mjs` 0 errors on all twelve.
- Translations: one Sonnet reviewer per language over every interface line (ar 14, uk 4, tr 13, fr 2, es 14 fixes); 26 new lines translated. Hints like "(du)" stay in the translations: Arabic has no T/V distinction to carry them.
- Generator: pinned labels move off the instruction line, the listening card and each other (`pinned label covers something` in the audit when one cannot); a "Jetzt du!" label without exercises is removed; the three practice pages share their exercises (whole units, a chat never alone), print up to 20 % larger when there is room, and a page still a quarter empty gets a "Meine Fehler" block (both columns, or the rest of one column); a page whose exercises all fit in one column is split into two first (Arabic A1.1 p. 84); exercise tables are as wide as their column (they stuck out 8 mm), their columns count headings and handwriting; a gap keeps its full stop on its line; the number of a listening exercise no longer pushes its tag under it; long words in the opener word list and table heads shrink before they break; an unnumbered closing page "Bleib dran!" (Instagram + newsletter codes); `--edition` prints the edition line.
- New log line `ROOM page N name: left X% right Y% empty` (information only): a practice, story or writing page with a column a third empty.
- Final builds: `rb2.sh` in the scratchpad (edition numbers A1.1/A1.2/B2.2/C1.1/C1.2 → 8, A2.1/A2.2/B1.1/B1.2/C2.1/C2.2 → 7, B2.1 → 9).
- Found by the page proofs of the final builds and fixed in the generator: the photo above a chapter title is an attention crop of the whole photo (it was the top edge of the spread photo: often sky, a ceiling, a black night); the banner over a longer text is an attention crop too, and an upright photo is shown whole; the speech bubble on the first practice page no longer covers the intro line; Arabic: a German run inside a right-to-left line is isolated (`<bdi>`), so its punctuation stays at its own end, and answer-key entries all run left to right; table cells that still overflow lose padding and a size.
- Proofs (Sonnet, every page on contact sheets, zoom on suspects): tr, fr, es, ar done on the builds before these fixes; findings in the scratchpad `vis/final_*.json`.

### Long-text photos: whole, never cropped (2027-01-01, last change of the second pass)

The attention-cropped banner strips over the "Mehr lesen und hören" texts still cut some photos into nonsense.
Every such photo is now printed whole (contain) on the cream band. `NOBANNER` in build.mjs drops two photos
that add nothing (`quest_a1_2_hoeren_arzt`, `quest_a2_1_hoeren_geschenk`), also from the credits.
`needBanner` / `banner` / `tall` are left in the file, unused.

### Last proof round of the second pass (2027-01-01): C books + spot checks, seven small fixes

Sonnet proofs of C1.1, C1.2, C2.1, C2.2 and of French A2.1 on the final builds (every page on contact
sheets, 20 to 35 zooms each): no overflow, no overlap. What they and my own viewing turned up, all fixed
in the generator:

- `NOBANNER` photos were still printed through the fallback picture, without a credit: `pic` is now empty for them.
- `gaps`: punctuation that follows a write-in line stays on the line (`punct` glued to the line).
- `circle`: punctuation after the pill stays with the pill (`.nb`, nowrap even on `.its.long`);
  a pair of choices wider than its column breaks after the slash (start of `window.fit`).
- Word tiles (`.wt p > span`): a long word gets smaller type (8.3 to 6.5 pt) before it is broken in the middle.
- Table cells: after the last-resort padding the type goes down to 5.1 pt before `overflow-wrap: anywhere`.
- An exercise heading too long for its column keeps only the star (★) of "★ extra": the overflowing
  label made the one-column split of a practice page fail (Ukrainian A2.1 p. 83).
- Answer lines under a labelled photo (`.lb .its`) no longer wrap below their number.

Left as they are (minor): a cue such as "(+)" can fall on its own line after a long write-in line; some
pinned labels sit on the object they name; a few story and chapter-end pages have uneven white space.
