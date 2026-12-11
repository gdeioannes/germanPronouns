// Squeezes an Aptabase CSV export into a short summary that is quick to read.
//   node tool/analytics-aggregate.mjs <export.csv> [more.csv ...] [--since=YYYY-MM-DD] [--json]
// Writes <first csv name>.summary.md (or .summary.json) next to the CSV and prints it.
// "Person" = one Aptabase user id (it rotates daily, so really a visitor-day).
// Own visits are left out with the same rules as analytics-report.mjs.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const files = args.filter((a) => !a.startsWith('--'));
const since = (args.find((a) => a.startsWith('--since=')) || '').slice(8);
const asJson = args.includes('--json');
if (!files.length) { console.error('usage: node tool/analytics-aggregate.mjs <export.csv> [...] [--since=YYYY-MM-DD] [--json]'); process.exit(1); }

function parse(t) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

// Read all files, drop exact duplicate lines (overlapping exports).
const seen = new Set(); const ev = [];
for (const file of files) {
  const rows = parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
  const head = rows.shift();
  for (const r of rows) {
    if (r.length < head.length) continue;
    const key = r.join('\u0001'); if (seen.has(key)) continue; seen.add(key);
    const o = Object.fromEntries(head.map((h, i) => [h, r[i]]));
    if (since && o.timestamp < since) continue;
    try { o.p = JSON.parse(o.string_props || '{}'); } catch { o.p = {}; }
    try { o.n = JSON.parse(o.numeric_props || '{}'); } catch { o.n = {}; }
    o.name = o.event_name; o.day = o.timestamp.slice(0, 10);
    ev.push(o);
  }
}
ev.sort((a, b) => (a.timestamp < b.timestamp ? -1 : a.timestamp > b.timestamp ? 1 : 0));
if (!ev.length) { console.error('no events'); process.exit(1); }

const byUser = new Map();
for (const e of ev) { if (!byUser.has(e.user_id)) byUser.set(e.user_id, []); byUser.get(e.user_id).push(e); }
const internal = new Set();
for (const [u, es] of byUser) {
  if (es.some((e) => e.p.route === '/backoffice' || e.p.route?.startsWith('/backoffice/')) ||
      es.some((e) => ['30+', '8-30'].includes(e.p.days_since_first) && e.country_code === 'DE')) internal.add(u);
}
const people = [...byUser].filter(([u]) => !internal.has(u)).map(([, es]) => es);
const extEv = people.flat();

// ---------- helpers ----------
const count = (arr, fn) => { const m = new Map(); for (const x of arr) { const k = fn(x); if (k == null) continue; m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]); };
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
const has = (es, n) => es.some((e) => e.name === n);
const norm = (r) => (r ? r.replace(/^\/(ar|tr|uk|fr|es)(?=\/|$)/, '') || '/' : r);
const pageGroup = (r) => { r = norm(r); if (!r) return null;
  // The English course's pages get their own groups ("en /quiz/*"); the German ones keep the old names.
  const m = r.match(/^\/course\/([^/]+)(\/.*)?$/);
  if (m) { const c = m[1] === 'de_cert_a1' ? '' : m[1].slice(0, 2) + ' ', rest = m[2] ?? '';
    if (rest.startsWith('/quiz/')) return c + '/quiz/*';
    if (/^\/book2\/[A-C]\d\.\d$/.test(rest)) return c + '/book2/<level> (reader)';
    if (rest.startsWith('/book2/')) return c + '/book2/<level>/<chapter>';
    return c ? c + '/course' + rest.replace(/\/level\/.+/, '/level/<level>') : r; }
  if (r.startsWith('/ingles/libros/')) return '/ingles/libros/<book>';
  if (r.startsWith('/books/')) return '/books/<book>';
  if (r.startsWith('/b/')) return '/b/<code>';
  if (r.startsWith('/forum/')) return '/forum/*';
  if (r.startsWith('/words/')) return '/words/*';
  return r; };
const scoreOf = (e) => (e.n.total ? e.n.right / e.n.total : null);
// Score as "x/10" so 6-question and 10-question exercises share one scale.
const tenths = (s) => `${Math.round(s * 10)}/10`;
const band = (s) => (s >= 0.8 ? '8+/10' : s >= 0.6 ? '6-7/10' : '<6/10');

// ---------- overview ----------
const out = {};
out.range = { from: ev[0].timestamp, to: ev.at(-1).timestamp, files: files.map((f) => path.basename(f)), since: since || null };
out.totals = { events: ev.length, eventsExternal: extEv.length, people: byUser.size, internal: internal.size, external: people.length };
out.peoplePerDay = count(people, (es) => es[0].day).sort((a, b) => (a[0] < b[0] ? -1 : 1));
out.source = count(people, (es) => es[0].p.source || '(none)').slice(0, 12);
out.country = count(people, (es) => es[0].country_name || es[0].country_code || '?').slice(0, 12);
out.uiLang = count(people, (es) => es.at(-1).p.ui_lang || '(none)');
out.landing = count(people, (es) => pageGroup(es.find((e) => e.name === 'screen_view')?.p.route) || '(no page)').slice(0, 12);
out.eventsByPeople = count(people.flatMap((es) => [...new Set(es.map((e) => e.name))]), (x) => x);
const dl = people.filter((es) => has(es, 'book_download'));
const qs = people.filter((es) => has(es, 'quiz_started'));
const qc = people.filter((es) => has(es, 'quiz_completed'));
out.funnel = {
  downloaded: dl.length, startedExercise: qs.length, finishedExercise: qc.length,
  downloadersWhoStarted: dl.filter((es) => has(es, 'quiz_started')).length,
  returning: people.filter((es) => es.some((e) => e.p.returning === 'true')).length,
};

// ---------- exercises ----------
// One "visit" = a quiz_started until the next quiz_started / end of that person's day.
const quizzes = new Map();
const q = (id) => { if (!quizzes.has(id)) quizzes.set(id, { started: new Set(), answered: new Set(), finished: new Set(), passed: new Set(), firstScores: [] }); return quizzes.get(id); };
const firstRuns = []; // first finished run per person per exercise, with what happened next
for (const es of people) {
  const doneOnce = new Set();
  es.forEach((e, i) => {
    const id = e.p.quiz; if (!id) return;
    if (e.name === 'quiz_started') q(id).started.add(e.user_id);
    if ((e.name === 'quiz_left' || e.name === 'quiz_progress') && (e.n.answered ?? 0) >= 1) q(id).answered.add(e.user_id);
    if (e.name !== 'quiz_completed') return;
    q(id).answered.add(e.user_id); q(id).finished.add(e.user_id);
    if (e.p.passed === 'true') q(id).passed.add(e.user_id);
    const s = scoreOf(e); if (s == null || doneOnce.has(id)) return;
    doneOnce.add(id); q(id).firstScores.push(s);
    const rest = es.slice(i + 1);
    const nextStart = rest.find((x) => x.name === 'quiz_started');
    const minutesLeft = rest.length ? (Date.parse(rest.at(-1).timestamp) - Date.parse(e.timestamp)) / 60000 : 0;
    firstRuns.push({
      quiz: id, type: e.p.type, score: s, passed: e.p.passed === 'true', total: e.n.total,
      next: !nextStart ? (rest.some((x) => x.name === 'screen_view') ? 'browsed, no exercise' : 'left') :
        nextStart.p.quiz === id ? 'same exercise again' : 'another exercise',
      finishedAnother: rest.some((x) => x.name === 'quiz_completed' && x.p.quiz !== id),
      minutesLeft,
      firstEver: !es.slice(0, i).some((x) => x.name === 'quiz_completed'),
      doneN: e.p.done_n,
    });
  });
}
out.exercises = [...quizzes].map(([id, t]) => ({
  quiz: id.replace(/^quest_/, ''), started: t.started.size, answered: t.answered.size, finished: t.finished.size, passed: t.passed.size,
  firstScoreMedian: t.firstScores.length ? tenths([...t.firstScores].sort((a, b) => a - b)[Math.floor(t.firstScores.length / 2)]) : '',
})).sort((a, b) => b.started - a.started).slice(0, 30);

// Score distribution of first finished runs (scored kinds only).
const scoreTable = (runs) => count(runs, (r) => tenths(r.score)).sort((a, b) => parseInt(b[0]) - parseInt(a[0]));
out.firstRunScores = { all: scoreTable(firstRuns), firstEverExercise: scoreTable(firstRuns.filter((r) => r.firstEver)) };
out.firstRunPassedFlag = count(firstRuns, (r) => (r.passed ? 'passed' : 'not passed'));
// What happens after a first run, by score band.
const bands = ['8+/10', '6-7/10', '<6/10'];
out.afterFirstRun = bands.map((b) => {
  const rs = firstRuns.filter((r) => band(r.score) === b);
  const nx = Object.fromEntries(count(rs, (r) => r.next));
  return { band: b, runs: rs.length, sameAgain: nx['same exercise again'] || 0, another: nx['another exercise'] || 0,
    browsed: nx['browsed, no exercise'] || 0, left: nx.left || 0, finishedAnother: rs.filter((r) => r.finishedAnother).length };
});
out.afterFirstEverRun = bands.map((b) => {
  const rs = firstRuns.filter((r) => r.firstEver && band(r.score) === b);
  return { band: b, runs: rs.length, startedAnother: rs.filter((r) => r.next !== 'left' && r.next !== 'browsed, no exercise').length,
    left: rs.filter((r) => r.next === 'left').length, finishedAnother: rs.filter((r) => r.finishedAnother).length };
});

// Unfinished visits.
const left = extEv.filter((e) => e.name === 'quiz_left');
out.quizLeft = {
  events: left.length,
  answered: count(left, (e) => { const a = e.n.answered ?? 0; return a === 0 ? '0' : a <= 2 ? '1-2' : a <= 5 ? '3-5' : '6+'; }),
  seconds: count(left, (e) => { const s = e.n.seconds ?? 0; return s < 15 ? '<15s' : s < 60 ? '15-59s' : s < 300 ? '1-5min' : '5min+'; }),
  topQuizzes: count(left, (e) => e.p.quiz?.replace(/^quest_/, '')).slice(0, 10),
};

// Tips, sign-in, offline (from the 2026-11-29 deploy).
out.tips = ['tip_shown', 'tip_action', 'tip_closed'].map((n) => [n, count(extEv.filter((e) => e.name === n), (e) => e.p.tip)]);
out.signIn = Object.fromEntries(['sign_in_link_sent', 'sign_in', 'offline_saved', 'newsletter_subscribe'].map((n) => [n, extEv.filter((e) => e.name === n).length]));

// ---------- write ----------
const base = files[0].replace(/\.csv$/i, '');
if (asJson) {
  fs.writeFileSync(`${base}.summary.json`, JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
} else {
  const L = [];
  const list = (title, rows, n = 99) => { L.push(`\n## ${title}`); for (const [k, v] of rows.slice(0, n)) L.push(`${String(v).padStart(5)}  ${k}`); };
  const table = (title, rows) => { if (!rows.length) return; L.push(`\n## ${title}`); const ks = Object.keys(rows[0]); L.push(ks.join(' | ')); for (const r of rows) L.push(ks.map((k) => r[k]).join(' | ')); };
  const t = out.totals, f = out.funnel;
  L.push(`# Analytics summary ${out.range.from} .. ${out.range.to}`);
  L.push(`events ${t.events} (external ${t.eventsExternal}); people ${t.people}, own ${t.internal}, external ${t.external}`);
  L.push(`\n## Funnel (external people)`);
  L.push(`downloaded ${f.downloaded} (${pct(f.downloaded, t.external)}%) | started exercise ${f.startedExercise} (${pct(f.startedExercise, t.external)}%) | finished ${f.finishedExercise} (${pct(f.finishedExercise, t.external)}%)`);
  L.push(`downloaders who started an exercise ${f.downloadersWhoStarted}/${f.downloaded} (${pct(f.downloadersWhoStarted, f.downloaded)}%) | returning ${f.returning}`);
  list('People per day', out.peoplePerDay);
  list('Came from', out.source); list('Country', out.country); list('UI language', out.uiLang); list('First page', out.landing);
  list('Events (people who sent it)', out.eventsByPeople, 40);
  table('Exercises (people)', out.exercises);
  list('First finished run per person+exercise: score', out.firstRunScores.all);
  list('Very first finished exercise of the day: score', out.firstRunScores.firstEverExercise);
  list('First runs, passed flag', out.firstRunPassedFlag);
  table('After a first run, by score', out.afterFirstRun);
  table('After the very first finished exercise, by score', out.afterFirstEverRun);
  L.push(`\n## Unfinished visits (quiz_left): ${out.quizLeft.events}`);
  list('answered', out.quizLeft.answered); list('time on screen', out.quizLeft.seconds); list('which', out.quizLeft.topQuizzes);
  L.push(`\n## Tips`); for (const [n, rows] of out.tips) L.push(`${n}: ${rows.map(([k, v]) => `${k} ${v}`).join(', ') || '-'}`);
  L.push(Object.entries(out.signIn).map(([k, v]) => `${k} ${v}`).join(' | '));
  const md = L.join('\n') + '\n';
  fs.writeFileSync(`${base}.summary.md`, md);
  console.log(md);
}
