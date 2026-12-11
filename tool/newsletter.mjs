// The weekly newsletter: builds one issue from the changelog and creates it in
// Brevo as a DRAFT campaign. It never sends to the list: the owner reads the
// draft in Brevo and presses send there.
//
//   node tool/newsletter.mjs                 this week's entries → a draft in Brevo
//   node tool/newsletter.mjs --since 2026-11-20   entries from that day on
//   node tool/newsletter.mjs --dry           no Brevo call: writes newsletter-preview.html
//   node tool/newsletter.mjs --issue 2026-12   a hand-written issue instead of the changelog:
//                                            src/lib/content/newsletter/<slug>.json, the file the
//                                            site shows at /newsletter/<slug> with longer texts
//   node tool/newsletter.mjs --test me@example.com   also mails the draft to that address
//                                            (it must be a contact in Brevo)
//   node tool/newsletter.mjs --send --expect 12   really sends to the list, but only if
//                                            the list has exactly that many subscribers
//   node tool/newsletter.mjs --schedule 60 --expect 12   the same, but Brevo sends it in
//                                            60 minutes (cancel it in Brevo until then)
//
// The issue is src/lib/content/changelog.ts, which is already written for
// learners. The first FULL entries of the period (the highlighted ones, then
// the newest) are printed whole; the rest are listed by title with a link to
// What's new, so a busy week still makes a short email. Nothing new in the
// period means no issue.
//
// Needs BREVO_API_KEY (in .env, or a GitHub secret). The list and the sender
// are not secret and live here.

import { readFileSync, writeFileSync } from 'node:fs';

const LIST_ID = 5; // "Languagequiz Weekly Updates" in Brevo
const SENDER = { name: 'Language Quiz', email: 'newsletter@languagequiz.org' };
const SITE = 'https://languagequiz.org';
const API = 'https://api.brevo.com/v3';
/** How many entries an issue prints in full. */
const FULL = 5;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

const DAY = 86_400_000;
const iso = (d) => d.toISOString().slice(0, 10);
const since = value('--since') ?? iso(new Date(Date.now() - 7 * DAY));

// -- the changelog -----------------------------------------------------------
// A TypeScript file holding one plain array: take the literal and read it.
function readChangelog() {
	const src = readFileSync('src/lib/content/changelog.ts', 'utf8');
	const start = src.indexOf('[', src.indexOf('export const changelog'));
	const end = src.lastIndexOf('];');
	if (start < 0 || end < 0) throw new Error('changelog.ts: the array was not found');
	return new Function(`return ${src.slice(start, end + 1)}`)();
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pretty = (date) =>
	new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// -- the email ---------------------------------------------------------------
// Tables and inline styles only: that is what mail programs draw reliably.
// The colours are the site's (navy, terracotta, ink).
function render(entries, more) {
	const rest = more.length
		? `
      <div style="padding:28px 28px 0;">
        <h2 style="margin:0 0 10px;font-size:17px;line-height:1.3;color:#1f3a5f;">Also this week</h2>
        <ul style="margin:0;padding:0 0 0 20px;font-size:15px;line-height:1.55;color:#2a2a28;">
          ${more.map((e) => `<li style="margin:0 0 4px;">${esc(e.title)}</li>`).join('')}
        </ul>
        <p style="margin:12px 0 0;font-size:15px;"><a href="${SITE}/changelog" style="color:#a24c26;font-weight:bold;">Read these on What's new</a></p>
      </div>`
		: '';
	const sections = entries
		.map((e) => {
			const link = e.link
				? `<p style="margin:12px 0 0;font-size:15px;"><a href="${SITE}${esc(e.link.href)}" style="color:#a24c26;font-weight:bold;">${esc(e.link.label)}</a></p>`
				: '';
			return `
      <div style="padding:24px 28px 0;">
        <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#6e6458;">${pretty(e.date)}</p>
        <h2 style="margin:0 0 10px;font-size:20px;line-height:1.3;color:#1f3a5f;">${esc(e.title)}</h2>
        <ul style="margin:0;padding:0 0 0 20px;font-size:15px;line-height:1.55;color:#2a2a28;">
          ${e.items.map((i) => `<li style="margin:0 0 8px;">${esc(i)}</li>`).join('\n          ')}
        </ul>${link}
      </div>`;
		})
		.join('\n');

	return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;">
<div style="margin:0;padding:32px 16px;background:#fafafa;font-family:Helvetica,Arial,sans-serif;color:#2a2a28;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid #e5e5e5;">
      <tr>
        <td style="padding:20px 28px;">
          <a href="${SITE}" style="text-decoration:none;color:#1f3a5f;">
            <img src="${SITE}/icons/Icon-192.png" width="40" height="40" alt="" style="vertical-align:middle;border:0;border-radius:9px;">
            <span style="vertical-align:middle;margin-left:10px;font-size:19px;font-weight:bold;color:#1f3a5f;">Language Quiz</span>
          </a>
        </td>
      </tr>
    </table>
    <div style="padding:28px 28px 0;">
      <h1 style="margin:0 0 8px;font-size:24px;line-height:1.25;color:#1f3a5f;">What's new this week</h1>
      <p style="margin:0;font-size:15px;line-height:1.55;color:#6e6458;">
        Everything that changed in the course and the books since ${pretty(since)}.
      </p>
    </div>
${sections}${rest}
    <div style="padding:28px;">
      <a href="${SITE}" style="display:inline-block;padding:13px 22px;background:#1f3a5f;color:#ffffff;font-size:16px;font-weight:bold;text-decoration:none;border-radius:6px;">Open the course</a>
      <a href="${SITE}/changelog" style="display:inline-block;margin-left:14px;font-size:15px;color:#a24c26;">All changes</a>
    </div>
    <div style="height:5px;background:#c9683b;font-size:0;line-height:0;">&nbsp;</div>
  </div>
  <p style="max-width:560px;margin:16px auto 0;font-size:12px;line-height:1.6;color:#6e6458;text-align:center;">
    You get this because you signed up at languagequiz.org.
    <a href="{{ unsubscribe }}" style="color:#6e6458;">Unsubscribe</a> ·
    <a href="{{ mirror }}" style="color:#6e6458;">Read in the browser</a> ·
    <a href="${SITE}/legal" style="color:#6e6458;">Imprint and privacy</a>
  </p>
</div>
</body>
</html>`;
}

// -- a hand-written issue ----------------------------------------------------
// tool/newsletter-issues/<name>.json: one photo, a headline, a lead with one
// button, and a few stories, each with one link. It follows the app: a light
// grey page, white cards with a thin border and 8px corners, Source Serif 4
// bold headings, Inter text, the deep terracotta for links and the button.
// Mail programs that cannot load the web fonts fall back to Georgia and the
// system sans. Pictures are JPG/PNG under static/newsletter/, so they must be
// deployed before the issue is sent.
const C = {
	bg: '#fafafa', surface: '#ffffff', line: '#e5e5e5', navy: '#1f3a5f',
	ink: '#2a2a28', body: '#4d4a44', muted: '#6e6458', accentInk: '#a24c26', accentSoft: '#f7e6dd'
};
const SERIF = "'Source Serif 4',Georgia,'Times New Roman',serif";
const SANS = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Source+Serif+4:opsz,wght@8..60,700&display=swap';
function renderIssue(issue, imgBase) {
	// A link into the site says it came from this issue (analytics reads the
	// utm tags and takes them off the address); a link elsewhere stays as it is.
	const TAG = `utm_source=newsletter&utm_medium=email&utm_campaign=${issue.slug}`;
	const url = (h) => {
		if (h.startsWith('http')) return esc(h);
		const [path, hash] = h.split('#');
		return esc(`${SITE}${path}${path.includes('?') ? '&' : '?'}${TAG}${hash ? `#${hash}` : ''}`);
	};
	/** A story's longer text on the issue's page on the site. */
	const story = (id) => url(`/newsletter/${issue.slug}#${id}`);
	const READ = `font-family:${SANS};font-size:14px;font-weight:600;color:${C.accentInk};text-decoration:none;white-space:nowrap;`;
	const img = (h) => esc(`${imgBase}${h}`);
	const card = `background:${C.surface};border:1px solid ${C.line};border-radius:8px;`;
	const items = issue.items
		.map(
			(it) => `
    <tr><td style="padding:0 0 14px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${card}overflow:hidden;">
        <tr><td style="background:${C.navy};padding:20px 28px 22px;border-radius:7px 7px 0 0;">
          ${it.badge ? `<p style="margin:0 0 12px;"><span style="display:inline-block;padding:7px 14px;background:#f5c443;color:${C.navy};font-family:${SANS};font-size:13px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;border-radius:40px;">&#9733; ${esc(it.badge)}</span></p>` : ''}
          ${it.kicker ? `<p style="margin:0 0 6px;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:0.09em;text-transform:uppercase;color:${it.kickerColor ?? '#f0b89c'};">${esc(it.kicker)}</p>` : ''}
          <h2 style="margin:0;font-family:${SERIF};font-size:27px;line-height:1.15;font-weight:700;letter-spacing:-0.5px;color:#ffffff;"><a href="${story(it.id)}" style="color:#ffffff;text-decoration:none;">${esc(it.title)}</a></h2>
        </td></tr>
        <tr><td style="padding:22px 28px 24px;">
          ${it.summary ? `<p style="margin:0 0 12px;font-family:${SANS};font-size:17px;line-height:1.5;font-weight:600;color:${C.ink};">${esc(it.summary)}</p>` : ''}
          <p style="margin:0 0 18px;font-family:${SANS};font-size:15px;line-height:1.65;color:${C.body};">${esc(it.text)}</p>
          <a href="${url(it.link.href)}" style="display:inline-block;padding:10px 18px;background:${C.accentInk};color:#ffffff;font-family:${SANS};font-size:14px;font-weight:600;text-decoration:none;border-radius:6px;">${esc(it.link.label)} &rarr;</a>
          <a href="${story(it.id)}" style="${READ}margin-left:14px;">Read more</a>
        </td></tr>${it.img ? `
        <tr><td style="border-top:1px solid ${C.line};"><a href="${url(it.link.href)}"><img src="${img(it.img)}" width="598" alt="${esc(it.alt ?? '')}" style="display:block;width:100%;height:auto;border:0;border-radius:0 0 7px 7px;"></a></td></tr>` : ''}
      </table>
    </td></tr>`
		)
		.join('');
	// "Also new": a short list of linked headlines, one line each.
	const more = issue.more
		? `
    <tr><td style="padding:0 0 14px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${card}overflow:hidden;">
        <tr><td style="background:${C.navy};padding:20px 28px 22px;border-radius:7px 7px 0 0;">
          ${issue.more.kicker ? `<p style="margin:0 0 6px;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:0.09em;text-transform:uppercase;color:#f0b89c;">${esc(issue.more.kicker)}</p>` : ''}
          <h2 style="margin:0;font-family:${SERIF};font-size:27px;line-height:1.15;font-weight:700;letter-spacing:-0.5px;color:#ffffff;">${esc(issue.more.title)}</h2>
        </td></tr>
        <tr><td style="padding:6px 28px 10px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${issue.more.items
						.map(
							(m, i) => `
            <tr><td style="padding:14px 0;${i ? `border-top:1px solid ${C.line};` : ''}">
              <a href="${url(m.href)}" style="display:block;font-family:${SANS};font-size:16px;line-height:1.4;font-weight:600;color:${C.navy};text-decoration:none;">${esc(m.label)} <span style="color:${C.accentInk};">&rarr;</span></a>
            </td></tr>`
						)
						.join('')}
          </table>
        </td></tr>
      </table>
    </td></tr>`
		: '';
	return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light">
<link href="${FONTS}" rel="stylesheet"><title>${esc(issue.subject)}</title></head>
<body style="margin:0;padding:0;background:${C.bg};">
<div style="display:none;max-height:0;overflow:hidden;">${esc(issue.preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};">
<tr><td align="center" style="padding:28px 12px 40px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">

    <tr><td style="padding:0 0 14px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${card}overflow:hidden;">
        <tr><td style="background:${C.navy};padding:18px 24px;border-radius:7px 7px 0 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td><a href="${SITE}" style="text-decoration:none;"><img src="${img('/newsletter/wordmark-white.png')}" width="170" height="33" alt="Language Quiz" style="display:block;border:0;"></a></td>
            <td align="right"><span style="display:inline-block;padding:6px 12px;background:#f5c443;color:${C.navy};font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;border-radius:40px;white-space:nowrap;">${esc(issue.number)}</span></td>
          </tr></table>
        </td></tr>
        <tr><td><img src="${img(issue.hero.img)}" width="598" alt="${esc(issue.hero.alt)}" style="display:block;width:100%;height:auto;border:0;"></td></tr>
        <tr><td style="background:${C.navy};padding:28px 28px 28px;">
          ${issue.kicker ? `<p style="margin:0 0 10px;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:0.09em;text-transform:uppercase;color:#f0b89c;">${esc(issue.kicker)} · ${esc(issue.month)}</p>` : ''}
          <h1 style="margin:0;font-family:${SERIF};font-size:46px;line-height:1.04;font-weight:700;letter-spacing:-1.2px;color:#ffffff;">${esc(issue.headline)}</h1>
          <p style="margin:8px 0 0;font-family:${SERIF};font-style:italic;font-size:19px;color:#c9d4e3;">${esc(issue.headlineEn)}</p>
        </td></tr>
        <tr><td style="padding:26px 28px 30px;">
          ${issue.summary ? `<p style="margin:0 0 12px;font-family:${SANS};font-size:18px;line-height:1.5;font-weight:600;color:${C.ink};">${esc(issue.summary)}</p>` : ''}
          <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.65;color:${C.body};">${esc(issue.lead)}</p>${issue.cta ? `
          <p style="margin:22px 0 0;"><a href="${url(issue.cta.href)}" style="display:inline-block;padding:12px 22px;background:${C.accentInk};color:#ffffff;font-family:${SANS};font-size:15px;font-weight:600;text-decoration:none;border-radius:6px;">${esc(issue.cta.label)} &rarr;</a><a href="${story(issue.id)}" style="${READ}margin-left:16px;">Read more</a></p>` : ''}
        </td></tr>
      </table>
    </td></tr>
${items}${more}
    <tr><td style="padding:0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.navy};border-radius:8px;"><tr><td style="padding:30px 28px 32px;">
        <p style="margin:0;font-family:${SERIF};font-size:30px;line-height:1.1;font-weight:700;letter-spacing:-0.5px;color:#ffffff;">${esc(issue.outro.de)}</p>
        <p style="margin:6px 0 0;font-family:${SANS};font-size:15px;line-height:1.6;color:#c9d4e3;">${esc(issue.outro.en)}</p>${issue.outro.link ? `
        <p style="margin:20px 0 0;"><a href="${url(issue.outro.link.href)}" style="display:inline-block;padding:11px 20px;background:#ffffff;color:${C.navy};font-family:${SANS};font-size:15px;font-weight:600;text-decoration:none;border-radius:6px;">${esc(issue.outro.link.label)} &rarr;</a></p>` : ''}
      </td></tr></table>
    </td></tr>

    <tr><td style="padding:22px 4px 0;font-family:${SANS};font-size:12px;line-height:1.8;color:${C.muted};border-top:0;">
      <div>
      You get this because you signed up at languagequiz.org.<br>
      <a href="{{ unsubscribe }}" style="color:${C.muted};">Unsubscribe</a> &nbsp;·&nbsp;
      <a href="${url(`/newsletter/${issue.slug}`)}" style="color:${C.muted};">Read it on the site</a> &nbsp;·&nbsp;
      <a href="${SITE}/legal" style="color:${C.muted};">Imprint and privacy</a> &nbsp;·&nbsp;
      <a href="https://www.instagram.com/language.quiz/" style="color:${C.muted};">Instagram</a><br>
      Photo: ${issue.credits.map(esc).join(' · ')}
      </div>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

// -- Brevo -------------------------------------------------------------------
async function brevo(path, body) {
	const res = await fetch(`${API}${path}`, {
		method: body === undefined ? 'GET' : 'POST',
		headers: { 'api-key': process.env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
		body: body === undefined ? undefined : JSON.stringify(body)
	});
	const text = await res.text();
	if (!res.ok) throw new Error(`Brevo ${path}: ${res.status} ${text}`);
	return text ? JSON.parse(text) : {};
}

// -- run ---------------------------------------------------------------------
// --issue takes the slug (2026-12) or a path to the file.
const issueArg = value('--issue');
const issueFile = issueArg ? (issueArg.endsWith('.json') ? issueArg : `src/lib/content/newsletter/${issueArg}.json`) : undefined;
const issue = issueFile ? JSON.parse(readFileSync(issueFile, 'utf8')) : null;
const all = issue ? [] : readChangelog().filter((e) => e.date >= since);
// Highlights first, the file's own order (newest first) otherwise.
const ranked = [...all.filter((e) => e.highlight), ...all.filter((e) => !e.highlight)];
const entries = ranked.slice(0, FULL);
const more = ranked.slice(FULL);
if (!issue && !entries.length) {
	console.log(`Nothing in the changelog since ${since}: no issue this week.`);
	process.exit(0);
}

// The preview reads the pictures from static/, the email from the live site.
const html = issue ? renderIssue(issue, flag('--dry') ? 'static' : SITE) : render(entries, more);
const subject = issue ? issue.subject : `New in Language Quiz: ${entries[0].title}`;
if (issue) console.log(`Issue: ${issueFile}`);
else console.log(`${all.length} changelog ${all.length === 1 ? 'entry' : 'entries'} since ${since}: ${entries.length} in full, ${more.length} by title`);
console.log(`Subject: ${subject}`);

if (flag('--dry')) {
	writeFileSync('newsletter-preview.html', html.replace('{{ unsubscribe }}', '#').replace('{{ mirror }}', '#'));
	console.log('Written: newsletter-preview.html (nothing sent to Brevo)');
	process.exit(0);
}

try {
	process.loadEnvFile('.env');
} catch {
	// No .env (CI): the key comes from the environment.
}
if (!process.env.BREVO_API_KEY) {
	console.error('BREVO_API_KEY is missing (.env or the environment).');
	process.exit(1);
}

// A real send names how many people it expects to reach, and stops before
// anything is created if the list says otherwise.
if (flag('--send') || flag('--schedule')) {
	const list = await brevo(`/contacts/lists/${LIST_ID}`);
	const n = list.uniqueSubscribers ?? list.totalSubscribers;
	console.log(`List #${LIST_ID} "${list.name}": ${n} subscriber(s).`);
	if (String(n) !== value('--expect')) {
		console.error(`Not sent: --expect ${value('--expect') ?? '(missing)'} does not match ${n}.`);
		process.exit(1);
	}
}

const minutes = Number(value('--schedule'));
if (flag('--schedule') && !(minutes >= 5)) {
	console.error('--schedule needs the minutes from now, 5 or more.');
	process.exit(1);
}
const scheduledAt = flag('--schedule') ? new Date(Date.now() + minutes * 60_000).toISOString() : undefined;

const campaign = await brevo('/emailCampaigns', {
	name: issue ? issue.name : `Weekly update ${iso(new Date())}`,
	subject,
	previewText: issue ? issue.preview : entries[0].items[0].slice(0, 120),
	sender: SENDER,
	replyTo: SENDER.email,
	htmlContent: html,
	recipients: { listIds: [LIST_ID] },
	// With a time, Brevo holds the campaign and sends it then.
	...(scheduledAt ? { scheduledAt } : {})
});
console.log(
	scheduledAt
		? `Scheduled in Brevo: campaign #${campaign.id} goes to list #${LIST_ID} at ${scheduledAt}. Cancel it under Marketing → Campaigns.`
		: `Created in Brevo as a draft: campaign #${campaign.id}. Marketing → Campaigns.`
);

const testTo = value('--test');
if (testTo) {
	await brevo(`/emailCampaigns/${campaign.id}/sendTest`, { emailTo: [testTo] });
	console.log(`Test sent to ${testTo}.`);
}

if (flag('--send')) {
	await brevo(`/emailCampaigns/${campaign.id}/sendNow`, {});
	console.log(`Sent to list #${LIST_ID}.`);
}
