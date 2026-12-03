# Forum and the exercise posts

A small forum on Firestore, read by anyone. Every exercise has a chat button in
its header that opens its posts in a side panel (`ExercisePosts.svelte`):
questions, tips and problem reports from learners, plus the course's notes (the
exercise's written common mistakes, signed "From the course", never a made-up
learner). A post from the panel is filed with the exercise and the question
already filled in, and also appears on /forum. After a wrong fill-in answer the
button says "Ask" until the next question. In all six interface languages.

## Videos ("Watch")

181 of the 227 grammar exercises have one hand-checked YouTube explainer in
`assets/content/videos/de_cert_a1.json`, shown first in the exercise panel,
signed "From the course". Links only, never an embedded player (no cookies).
English channels for A1–A2, German ones preferred from B1 (German first).

How they were found: `tool/youtube-catalog.mjs` lists every upload of eleven
German-teaching channels (cheap on quota); `tool/youtube-match.mjs` matches them
to the topics in `tool/videos/topics.mjs`; the picks in `tool/videos/picks.mjs`
were chosen by hand (the ranking alone picked off-level videos too often) and
`tool/youtube-apply.mjs` writes them. A1.1 came from `tool/youtube-pick.mjs`
(real searches). Needs `YOUTUBE_API_KEY` in .env. No exam-brand titles or
channels (`videos.test.ts`).

## One forum, your language first

There is one forum for every language; each post records the interface language
it was written in (`lang`; none = English). The exercise panel and /forum show
the reader's language plus English first (`splitByLang`); other languages fold
under "In other languages (n)" in the panel, and behind "All languages" on
/forum. A search looks everywhere. The moderator gets a Google Translate link
(`translateHref`) on posts not in English, in the queue and on the topic page.
Nothing is machine-translated for learners: posts are full of German on purpose.

## Posting without an account (2026-12-02)

When the moderator's switch is on (`forum_config/settings.anonOpen`, set at
/backoffice/forum), a learner without an account can post from an exercise. On
the first post the browser signs in to Firebase anonymously (silent; the account
store ignores anonymous users, so no progress sync and no "signed in"). The
rules force such a post to be: `visible: false` until a moderator approves it,
600 characters at most, free of web addresses (`noLinks` ⇔ `hasLink`), one per
two minutes per anonymous id (`forum_rate/{uid}`, stamped with the server clock
in the same batch), and only question / tip / report. Replies still need an
account. The privacy notice (/legal#forum) describes the anonymous id.

The quiz page's count is one REST aggregation call (`countForQuiz`), so a visitor
who never opens the panel downloads none of the Firebase SDK.

### Going live (owner's steps)

1. `npx firebase-tools deploy --only firestore` (new rules + three indexes).
2. Firebase console → Authentication → Sign-in method → enable **Anonymous**.
3. /backoffice/forum → **Mark old topics as approved** (topics from before have
   no `visible` flag and are hidden until then).
4. /backoffice/forum → switch posting without an account **on**.

## What is where

| Piece | File |
| --- | --- |
| Vocabulary: boards, report subjects, titles, unread rule | `src/lib/domain/forum.ts` (+ `forum.test.ts`) |
| Firestore calls | `src/lib/services/forum.ts` |
| Inbox store: my topics, my name, unread replies, am I a moderator | `src/lib/state/forum.svelte.ts` |
| In-quiz panel | `src/lib/components/forum/ExercisePosts.svelte` |
| Moderator's desk (approval queue, switch, backfill) | `src/routes/backoffice/forum/+page.svelte` |
| Forum pages | `src/routes/forum/` (`+page`, `new/`, `[id]/`) |
| Rules and indexes | `firestore.rules`, `firestore.indexes.json` |

The quiz components each take an optional `onQuestion` callback and report the
question on screen (`QuestionRef`: number, total, text). For a shuffled drill the
number is the item's place in the authored list, so it points at one line of
content.

## Firestore

```
forum_threads/{id}             a topic — report, question, idea or general
forum_threads/{id}/posts/{id}  its replies
forum_profiles/{uid}           posting name + seen: { threadId: replyCount }
forum_admins/{uid}             exists ⇒ moderator
forum_rate/{uid}               last post time without an account (server clock)
forum_config/settings          { anonOpen } — the switch
```

A report carries `courseId, quizId, quizTitle, level, questionNumber,
questionText, reportKind`. Status is `open → answered → fixed`, set by the author
or a moderator. `notify: false` is the learner's "don't notify me".

**Notifications are pull, not push.** There is no server to send mail. On each
visit a signed-in learner's own topics are fetched once; a topic whose
`replyCount` is above the `seen` count (and has `notify` on) shows as "New reply"
on the forum page, as a bell in the compact nav, and in the quiz's report panel.
Opening the topic marks it seen.

## One-time console setup

1. **Rules and indexes.** `npx firebase-tools login`, then
   `npx firebase-tools deploy --only firestore`. This publishes
   `firestore.rules` and creates the three composite indexes
   (category/updatedAt, quizId/updatedAt, authorUid/updatedAt). Without the
   indexes the filtered lists fail with `failed-precondition`; the browser
   console error carries a link that creates the missing one.
2. **Make yourself a moderator.** Firestore → `forum_admins` → add a document
   whose id is your uid (Authentication → Users), any content, e.g.
   `{ "role": "owner" }`. Moderators see Mark as / Delete on every topic.
3. Email-link sign-in and authorised domains are already set up for the
   progress sync; nothing new there.

## Sign-in return path

`account.sendLink(email, returnTo)` adds `?next=` to the emailed link, and the
`/signin` page sends the learner there instead of to settings. The report panel
and the forum pages pass their own path, so after signing in the learner is back
where they asked.

## Not done yet

- Email when an answer lands (an anonymous poster only sees it on the same
  browser, in the exercise's panel).
- Posts about one question are folded behind "Show" rather than hidden until
  the learner has answered that question.
- The forum pages themselves (/forum, topics) are still English-only.

- Email to the author or to you when a reply or report lands (needs Cloud
  Functions or a scheduled job; the data model already has what it would read).
- Editing a post after it is sent (rules allow it; no UI).
- Pagination past the first 30 topics; search.
- Deleting a topic leaves its posts as orphans (clients cannot delete a
  subcollection); a cleanup job can sweep them.
