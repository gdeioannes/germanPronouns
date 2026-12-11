// Privacy-first, cookieless usage analytics (Aptabase).
//
// Ported from lib/services/analytics.dart, but without the SDK: Aptabase's
// ingestion is one POST of a JSON envelope, and the Flutter plugin's extra —
// an on-device outbox — costs more than the events are worth here. An event
// that fails to send is simply dropped.
//
// Why this needs no cookie or consent banner: no cookie is set, no persistent
// identifier is stored (the session id lives in memory and expires after
// inactivity), and no personal data is collected. The server derives a coarse
// country from the request IP and then discards it.
//
// The ingestion key is a public client-side write key — it ships inside any
// web bundle regardless — so it is not a secret. Override or disable it per
// build with PUBLIC_APTABASE_APP_KEY (empty = analytics off entirely).

import { browser, dev } from '$app/environment';
import { env } from '$env/dynamic/public';
import { lang } from '$lib/i18n/lang.svelte';
import { pageCourse } from '$lib/i18n/paths';

// The free plan has a monthly event quota, so the rule for adding an event is:
// one per decision a person makes (start, finish, download, post, share, sign
// in) — never one per round, swipe, scroll or toggle.

/** Humans only: bots are dropped before sending, so this dashboard counts people. */
const DEFAULT_APP_KEY = 'A-EU-8128921580';

/** Ingestion host per key region, as the Aptabase SDKs resolve them. */
const HOSTS: Record<string, string> = {
	EU: 'https://eu.aptabase.com',
	US: 'https://us.aptabase.com',
	DEV: 'https://localhost:3000'
};

type Sink = { appKey: string; host: string };

/** A sink for a key, or null when the key is malformed or has no known host. */
function makeSink(appKey: string): Sink | null {
	const parts = appKey.split('-');
	const region = parts[1] ?? '';
	/** A self-hosted key (region `SH`) needs its host given explicitly. */
	const host = env.PUBLIC_APTABASE_HOST || HOSTS[region] || '';
	/** Only a well-formed `A-REG-0000000000` key with a known host can send. */
	return parts.length === 3 && host !== '' ? { appKey, host } : null;
}

const sink = makeSink(env.PUBLIC_APTABASE_APP_KEY ?? DEFAULT_APP_KEY);

/**
 * The dev server sends nothing: a localhost visit, a hot reload or a test
 * run must never look like a learner. Set PUBLIC_ANALYTICS_IN_DEV=1 to try
 * the events out locally (they are still marked isDebug).
 */
const enabled = sink !== null && (!dev || env.PUBLIC_ANALYTICS_IN_DEV === '1');

/** A session is a run of activity; after this much idle time, a new one starts. */
const SESSION_TIMEOUT_MS = 60 * 60 * 1000;

// Bot handling, in two layers. First, browsers that give themselves away are
// never sent anything: the regex matches the crawlers/tools that execute JS,
// webdriver catches automation (Puppeteer/Playwright) even behind a spoofed
// UA, and the rest are tells of a headless browser. Second, the human gate
// below: nothing is sent until a real tap, click or key press.
const BOT_UA =
	/bot|spider|crawl|preview|headless|slurp|facebookexternalhit|whatsapp|telegram|lighthouse|gtmetrix|pingdom|uptime|monitor|scrape|wget|curl|python|node-fetch|axios/i;

// "This is me": opening any page with ?internal=1 marks this browser as the
// team's own (?internal=0 unmarks it). Like a bot's, its events are never
// sent, so testing the site never shows up as visitors.
const INTERNAL_KEY = 'lq_internal';

function isInternal(): boolean {
	try {
		const flag = new URLSearchParams(location.search).get('internal');
		if (flag === '1') localStorage.setItem(INTERNAL_KEY, '1');
		else if (flag === '0') localStorage.removeItem(INTERNAL_KEY);
		return localStorage.getItem(INTERNAL_KEY) === '1';
	} catch {
		return false;
	}
}

/** Whether this browser is marked as the team's own (its events are not sent). */
export function isInternalDevice(): boolean {
	return browser && isInternal();
}

/** Marks this browser as the team's own, or a visitor again. The back office's switch. */
export function setInternalDevice(on: boolean): void {
	try {
		if (on) localStorage.setItem(INTERNAL_KEY, '1');
		else localStorage.removeItem(INTERNAL_KEY);
	} catch {
		// Blocked storage: nothing to keep; ?internal=1 still works per load.
	}
}

function isBot(): boolean {
	try {
		if (navigator.webdriver || BOT_UA.test(navigator.userAgent)) return true;
		// Real browsers always report at least one language and a screen.
		if (!navigator.languages?.length) return true;
		if (!screen.width || !screen.height) return true;
		// Chromium's client hints name the headless build even when the UA lies.
		const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } })
			.userAgentData?.brands;
		return !!brands?.some((b) => /headless/i.test(b.brand));
	} catch {
		return true;
	}
}

/** Decided once per page load: the answer cannot change mid-visit. */
let botVerdict: boolean | null = null;

// ---------------------------------------------------------------------------
// Traffic attribution: where did this visit come from?
//
// Resolved once per page load, from the strongest signal available, and then
// attached to EVERY event (not just the landing screen_view) so any metric in
// the dashboard can be segmented by source:
//
//   1. utm_source / ref query params — explicit tags on links we post; the
//      only signal that survives in-app browsers (Instagram, TikTok strip the
//      referrer, especially on iOS). A tag an AI assistant added to its own
//      link (utm_source=chatgpt.com) gets the channel "ai", not "campaign".
//   2. Ad click ids (gclid/fbclid/ttclid/msclkid/twclid) — present even when
//      no UTM was set on the ad.
//   3. document.referrer — mapped to a friendly name and a channel; unknown
//      hosts keep their hostname so new sources surface instead of vanishing
//      into an "other" bucket.
//   4. Nothing → "direct".
//
// Still cookieless: nothing outlives the tab, so a learner returning tomorrow
// via a bookmark counts as "direct" even if they first found us on Google.
// That is the honest trade-off of consent-free analytics.
//
// Within the tab the source IS kept (sessionStorage, the source's name only):
// the campaign tags are stripped from the address after the first page, so a
// reload, or coming back from a PDF, used to read as "direct". In November
// 2026 that mislabelled 13% of the events of visitors who had arrived from
// somewhere known.
// ---------------------------------------------------------------------------

const SOURCE_KEY = 'lq_source';

/** This tab's source, as an earlier page load in it resolved it. */
function tabSource(): Attribution | null {
	try {
		const stored = JSON.parse(sessionStorage.getItem(SOURCE_KEY) ?? 'null');
		return stored && typeof stored.source === 'string' && typeof stored.channel === 'string' ? stored : null;
	} catch {
		return null;
	}
}

/**
 * The source of this visit: what this page load says, unless it says nothing
 * ("direct") and the tab already knows better. A new known source in the same
 * tab (a book code scanned mid-visit) replaces the old one.
 */
function visitAttribution(): Attribution {
	const fresh = resolveAttribution();
	if (fresh.source === 'direct') return tabSource() ?? fresh;
	try {
		sessionStorage.setItem(SOURCE_KEY, JSON.stringify(fresh));
	} catch {
		// Blocked storage: the source holds for this page load only, as before.
	}
	return fresh;
}

type Attribution = { source: string; channel: string; campaign?: string; medium?: string };

/** referrer hostname fragment → [friendly name, channel]; first match wins. */
const REFERRERS: [string, string, string][] = [
	// Search engines
	['google.', 'google', 'search'],
	['bing.com', 'bing', 'search'],
	['duckduckgo.com', 'duckduckgo', 'search'],
	['search.yahoo.', 'yahoo', 'search'],
	['yandex.', 'yandex', 'search'],
	['ecosia.org', 'ecosia', 'search'],
	['search.brave.com', 'brave', 'search'],
	['startpage.com', 'startpage', 'search'],
	['qwant.com', 'qwant', 'search'],
	['baidu.com', 'baidu', 'search'],
	// Social
	['instagram.com', 'instagram', 'social'],
	['facebook.com', 'facebook', 'social'],
	['fb.com', 'facebook', 'social'],
	['tiktok.com', 'tiktok', 'social'],
	['youtube.com', 'youtube', 'social'],
	['youtu.be', 'youtube', 'social'],
	['twitter.com', 'x', 'social'],
	['x.com', 'x', 'social'],
	['t.co', 'x', 'social'],
	['reddit.com', 'reddit', 'social'],
	['linkedin.com', 'linkedin', 'social'],
	['lnkd.in', 'linkedin', 'social'],
	['pinterest.', 'pinterest', 'social'],
	['threads.net', 'threads', 'social'],
	['bsky.app', 'bluesky', 'social'],
	['mastodon', 'mastodon', 'social'],
	['t.me', 'telegram', 'social'],
	['telegram.org', 'telegram', 'social'],
	['whatsapp.com', 'whatsapp', 'social'],
	['discord.com', 'discord', 'social'],
	['snapchat.com', 'snapchat', 'social'],
	// AI assistants — a growing discovery channel worth its own bucket
	['chatgpt.com', 'chatgpt', 'ai'],
	['chat.openai.com', 'chatgpt', 'ai'],
	['perplexity.ai', 'perplexity', 'ai'],
	['claude.ai', 'claude', 'ai'],
	['gemini.google.com', 'gemini', 'ai'],
	['copilot.microsoft.com', 'copilot', 'ai'],
	['deepseek.com', 'deepseek', 'ai'],
	['grok.com', 'grok', 'ai'],
	['meta.ai', 'meta-ai', 'ai'],
	['mistral.ai', 'mistral', 'ai'],
	['you.com', 'you', 'ai'],
	['phind.com', 'phind', 'ai'],
	['kagi.com', 'kagi', 'search']
];

/**
 * An AI assistant tags the links it gives (ChatGPT: utm_source=chatgpt.com),
 * so its visits arrive as an explicit tag, not a referrer. They are a
 * discovery channel, not a campaign of ours: the channel says so. The source
 * stays the tag as sent, so earlier exports (source "chatgpt.com") still compare.
 */
const AI_TAGS = /chatgpt|openai|perplexity|claude|gemini|copilot|deepseek|grok|meta\.ai|mistral|phind/;

/** Ad click-id param → source it implies when no utm_source was set. */
const CLICK_IDS: [string, string, string][] = [
	['gclid', 'google', 'paid'],
	['wbraid', 'google', 'paid'],
	['gbraid', 'google', 'paid'],
	['fbclid', 'facebook', 'social'],
	['igshid', 'instagram', 'social'],
	['ttclid', 'tiktok', 'paid'],
	['msclkid', 'bing', 'paid'],
	['twclid', 'x', 'paid']
];

/** Lowercased, trimmed to something safe to show on a dashboard. */
function cleanParam(value: string | null): string {
	return (value ?? '').trim().toLowerCase().slice(0, 60);
}

function resolveAttribution(): Attribution {
	try {
		const params = new URLSearchParams(location.search);

		// 0. A printed book's code page (/b/<code>, where the Book or App choice
		//    is asked): its own events belong to the book too.
		const bookCode = /^\/b\/([^/]+)/.exec(location.pathname)?.[1];
		if (bookCode) return { source: 'book', channel: 'campaign', medium: 'code', campaign: cleanParam(bookCode) };

		// 1. Explicit tagging beats everything.
		const utm = cleanParam(params.get('utm_source')) || cleanParam(params.get('ref'));
		if (utm) {
			const attribution: Attribution = { source: utm, channel: AI_TAGS.test(utm) ? 'ai' : 'campaign' };
			const medium = cleanParam(params.get('utm_medium'));
			const campaign = cleanParam(params.get('utm_campaign'));
			if (medium) attribution.medium = medium;
			if (campaign) attribution.campaign = campaign;
			return attribution;
		}

		// 2. An ad click id identifies the platform even untagged.
		for (const [param, source, channel] of CLICK_IDS) {
			if (params.has(param)) return { source, channel };
		}

		// 3. Referrer, ignoring our own origin (hard reloads mid-site).
		if (document.referrer) {
			const host = new URL(document.referrer).hostname.toLowerCase();
			if (host && host !== location.hostname) {
				for (const [fragment, source, channel] of REFERRERS) {
					if (host.includes(fragment)) return { source, channel };
				}
				// Android apps often arrive as android-app://com.vendor.app
				if (document.referrer.startsWith('android-app://')) {
					return { source: host, channel: 'app' };
				}
				return { source: host.replace(/^www\./, ''), channel: 'referral' };
			}
		}
	} catch {
		// Attribution is best-effort; a malformed referrer is just "direct".
	}
	return { source: 'direct', channel: 'direct' };
}

/** Resolved lazily on the first event, when location/referrer are final. */
let attribution: Attribution | null = null;

// Visits from the printed books arrive tagged utm_source=book, campaign = the
// page code (domain/booklinks fromBookHref, added at /b/<code>), so they are
// attributed like any campaign link above.

/**
 * Reads this visit's source now, then returns the address without the utm_*
 * tags (or null when there were none), so a link copied from the address bar
 * and sent to a friend does not count as a second book visit.
 */
export function takeCampaignTags(): string | null {
	if (!browser) return null;
	attribution ??= visitAttribution();
	const url = new URL(location.href);
	const tags = [...url.searchParams.keys()].filter((k) => k.startsWith('utm_'));
	if (!tags.length) return null;
	for (const k of tags) url.searchParams.delete(k);
	return url.pathname + url.search + url.hash;
}

/** Book page actions already reported in this page load. */
const bookUses = new Set<string>();

/**
 * Someone used a book page on the web: checked an exercise, played the
 * reading, or practised its word cards. One event per action per chapter per
 * page load, so a learner checking ten exercises costs one event, not ten.
 */
const DOWNLOADED_KEY = 'lq_downloaded';

/**
 * A book's PDF was downloaded — counted once per book per visit (this tab's
 * session): readers on a phone often tap a download two to five times when
 * nothing seems to happen, and each tap used to count as a reader.
 */
export function trackBookDownload(book: string, from: string): void {
	if (!browser) return;
	let seen: string[] = [];
	try {
		seen = JSON.parse(sessionStorage.getItem(DOWNLOADED_KEY) ?? '[]');
		if (!Array.isArray(seen)) seen = [];
	} catch {
		seen = [];
	}
	if (seen.includes(book)) return;
	try {
		sessionStorage.setItem(DOWNLOADED_KEY, JSON.stringify([...seen, book]));
	} catch {
		// Blocked storage: this tap counts, the next may too.
	}
	track('book_download', { book, from });
}

export function trackBookUse(level: string, chapter: string, action: 'check' | 'listen' | 'cards'): void {
	const key = `${level}/${chapter}/${action}`;
	if (bookUses.has(key)) return;
	bookUses.add(key);
	track('book_page_used', { level, chapter, action });
}

// ---------------------------------------------------------------------------
// New vs returning, within the EU audience-measurement exemption (CNIL/TTDSG):
// one localStorage key holding a first-visit DATE (day precision, nothing
// unique — thousands of visitors share any given value), used only for
// aggregate statistics, never sent raw (only a boolean and a coarse bucket),
// shared with no third party for its own purposes, and expired at the CNIL
// 13-month horizon, after which the visitor counts as new again. Disclosed in
// Settings → Privacy. Storage can be blocked or cleared at any time; the
// visitor then simply counts as new, which is the correct failure mode.
//
// "Returning" means the key was already there when this visit began — any
// earlier visit counts, even one five minutes ago. A visit is a browser tab:
// its verdict is kept in sessionStorage (gone when the tab closes), so
// reloading the tab of a first visit does not turn it into a return.
// ---------------------------------------------------------------------------

const FIRST_SEEN_KEY = 'lq_first_seen';
const FIRST_SEEN_MAX_AGE_MS = 13 * 30 * 24 * 60 * 60 * 1000;
const VISIT_KEY = 'lq_visit';

type Tenure = { returning: boolean; days_since_first: '0' | '1-7' | '8-30' | '30+' };

/** This tab's verdict, if an earlier page load in it already decided one. */
function tabVisit(): string | null {
	try {
		return sessionStorage.getItem(VISIT_KEY);
	} catch {
		return null;
	}
}

function rememberTabVisit(visit: 'new' | 'returning'): void {
	try {
		sessionStorage.setItem(VISIT_KEY, visit);
	} catch {
		// Without it a reload counts as a return; acceptable.
	}
}

function resolveTenure(): Tenure {
	const today = new Date().toISOString().slice(0, 10);
	try {
		const stored = localStorage.getItem(FIRST_SEEN_KEY) ?? '';
		const firstSeen = Date.parse(stored);
		const age = Date.now() - firstSeen;
		if (!stored || Number.isNaN(firstSeen) || age > FIRST_SEEN_MAX_AGE_MS) {
			localStorage.setItem(FIRST_SEEN_KEY, today);
			rememberTabVisit('new');
			return { returning: false, days_since_first: '0' };
		}
		const returning = tabVisit() !== 'new';
		rememberTabVisit(returning ? 'returning' : 'new');
		const days = Math.floor(age / (24 * 60 * 60 * 1000));
		return {
			returning,
			days_since_first: days < 1 ? '0' : days <= 7 ? '1-7' : days <= 30 ? '8-30' : '30+'
		};
	} catch {
		// Storage blocked (private mode, hardened browser): count as new.
		return { returning: false, days_since_first: '0' };
	}
}

let tenure: Tenure | null = null;

/** "Start over" in Settings erases the statistics marker along with progress. */
export function forgetFirstSeen(): void {
	try {
		localStorage.removeItem(FIRST_SEEN_KEY);
	} catch {
		// Storage blocked — nothing was kept anyway.
	}
	tenure = null;
}

// ---------------------------------------------------------------------------
// How much of the course this browser has done: the number of exercises
// finished so far, as a coarse bucket on every event. It splits every number
// into "passing by" and "a learner", which the daily-rotating visitor id
// cannot do. Nothing new is stored for it: it is read from the progress the
// learner's own browser already keeps (the finished-exercise list), and only
// the bucket leaves the device.
// ---------------------------------------------------------------------------

/** The finished-exercise list's storage key (domain/keys completedQuestQuizzes). */
const DONE_KEY = 'quest_completed_quizzes';

function doneBucket(): '0' | '1-4' | '5-19' | '20-49' | '50+' {
	let n = 0;
	try {
		const list = JSON.parse(localStorage.getItem(DONE_KEY) ?? '[]');
		if (Array.isArray(list)) n = list.length;
	} catch {
		// Blocked or garbled storage reads as "nothing done yet".
	}
	return n === 0 ? '0' : n < 5 ? '1-4' : n < 20 ? '5-19' : n < 50 ? '20-49' : '50+';
}

// ---------------------------------------------------------------------------
// Which course an event belongs to. The site has more than one, and without
// this only the exercise events could be told apart. A course's own pages say
// it in the address; on the pages the courses share it is the course the
// learner is on, read from the choice their browser already keeps (state/
// courses ACTIVE_KEY). Nothing new is stored. An event that names its own
// course (the exercise events) keeps that one.
// ---------------------------------------------------------------------------

/** The saved course choice's storage key (state/courses ACTIVE_KEY). */
const ACTIVE_COURSE_KEY = 'active_course';

function eventCourse(): string {
	let active = '';
	try {
		active = localStorage.getItem(ACTIVE_COURSE_KEY) ?? '';
	} catch {
		// Blocked storage: shared pages count for the default course.
	}
	return pageCourse(location.pathname, active);
}

let sessionId = '';
let lastTouched = 0;

/** In-memory only — nothing about the session is ever written to disk. */
function currentSession(): string {
	const now = Date.now();
	if (!sessionId || now - lastTouched > SESSION_TIMEOUT_MS) {
		sessionId = `${now}${Math.floor(Math.random() * 1e8)}`;
	}
	lastTouched = now;
	return sessionId;
}

/**
 * Fire-and-forget custom event. Safe to call from anywhere, including during
 * prerendering, where it is a no-op — analytics must never be able to break a
 * page, so every failure is swallowed.
 */
export function track(name: string, props: Record<string, string | number | boolean> = {}): void {
	if (!browser || !enabled || !sink) return;
	if ((botVerdict ??= isBot()) || isInternal()) return;
	const body = JSON.stringify({
		timestamp: new Date().toISOString(),
		sessionId: currentSession(),
		eventName: name,
		systemProps: {
			isDebug: dev,
			locale: navigator.language,
			appVersion: '',
			sdkVersion: 'aptabase-web-fetch@1.0.0'
		},
		props: {
			...(attribution ??= visitAttribution()),
			...(tenure ??= resolveTenure()),
			done_n: doneBucket(),
			course: eventCourse(),
			// The language the site is used in (not the browser's), so every
			// event can be split English / Turkish.
			ui_lang: lang.current,
			...props
		}
	});
	if (human) send(sink, body);
	// Held until the visitor proves human; the cap keeps a bot that idles on
	// the site from piling up memory.
	else if (pending.length < PENDING_LIMIT) pending.push(body);
}

function send(to: Sink, body: string): void {
	void fetch(`${to.host}/api/v0/event`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', 'App-Key': to.appKey },
		// The request must not hold a navigation open.
		keepalive: true,
		body
	}).catch(() => {
		// Dropped. An event is never worth a console error in a learner's browser.
	});
}

// The human gate: events wait in memory until the first trusted tap, click or
// key press — `isTrusted` is set by the browser and cannot be faked by a
// script. Scrolling and time on the page do not count: a bot rendering the
// page can do both. A visitor who never touches the page is never counted,
// which is the point: they were indistinguishable from a bot. Queued events
// keep their own timestamps, so the dashboard still shows when they happened.
const PENDING_LIMIT = 30;
let human = false;
const pending: string[] = [];

function provenHuman(event: Event): void {
	if (human || !event.isTrusted) return;
	human = true;
	for (const type of HUMAN_EVENTS) window.removeEventListener(type, provenHuman, { capture: true });
	if (sink) for (const body of pending.splice(0)) send(sink, body);
}

const HUMAN_EVENTS = ['pointerdown', 'keydown', 'touchstart'] as const;

if (browser) {
	for (const type of HUMAN_EVENTS) {
		window.addEventListener(type, provenHuman, { passive: true, capture: true });
	}
}

// ---------------------------------------------------------------------------
// Once per visit. A visit is a browser tab (sessionStorage, gone when the tab
// closes). Without this a reload, or a phone reader tapping a link three
// times, counted again: in November 2026 a quarter of all screen_views and of
// quiz_starteds were the same visitor on the same page.
// ---------------------------------------------------------------------------

const ONCE_KEY = 'lq_once';
let once: Set<string> | null = null;

function onceSet(): Set<string> {
	if (once) return once;
	try {
		const stored = JSON.parse(sessionStorage.getItem(ONCE_KEY) ?? '[]');
		once = new Set(Array.isArray(stored) ? stored : []);
	} catch {
		once = new Set();
	}
	return once;
}

/**
 * `track`, but only the first time in this visit for the given key (the
 * event's name when no key is given). For events that describe a state
 * ("saw this page", "opened this exercise") rather than a fresh decision.
 */
export function trackOnce(
	name: string,
	props: Record<string, string | number | boolean> = {},
	key = ''
): void {
	if (!browser) return;
	const id = `${name}|${key}`;
	const seen = onceSet();
	if (seen.has(id)) return;
	seen.add(id);
	try {
		// Capped: a long visit must not grow the store without end.
		sessionStorage.setItem(ONCE_KEY, JSON.stringify([...seen].slice(-400)));
	} catch {
		// Blocked storage: once per page load is still kept, in memory.
	}
	track(name, props);
}

/** Records one `screen_view` per route per visit: back and forth, or a reload, is one view. */
export function trackScreenView(path: string): void {
	if (!path) return;
	trackOnce('screen_view', { route: path }, path);
}

// ---------------------------------------------------------------------------
// Sharing. A shared link carries ?ref=share-<where> (services/share.ts), which
// resolveAttribution() above already reads: every event of the visit it brings
// has source "share-<where>", channel "campaign". So an arrival needs no event
// of its own, and "did a share bring anyone, and did they start a quiz?" is the
// ordinary funnel filtered by source. The tap itself is `share_tap`.
// ---------------------------------------------------------------------------
