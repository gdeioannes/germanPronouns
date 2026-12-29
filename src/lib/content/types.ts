// The content contract: the shape of the JSON in `assets/content/**`, which
// is where every exercise lives. Authored content that does not match these
// types fails the build, because every route is prerendered.
//
// `type` is the discriminator on a quiz. The names are the ones the Flutter
// build wrote, and the bundles still carry them, so they are not free to
// rename.

export type QuizType =
	| 'fillBlank'
	| 'reading'
	| 'listening'
	| 'dictation'
	| 'speakRepeat'
	| 'speaking'
	| 'writing'
	| 'vocabulary'
	| 'suchbild';

export type NavGroupType = 'quizzes' | 'questChain' | 'nounChain' | 'links';

/** A course as listed on the catalog page — card data only, no quizzes. */
export interface CourseCard {
	id: string;
	name: string;
	tagline: string;
	/** Emoji flag of the language the learner already speaks. */
	speakFlag: string;
	/** Emoji flag of the language being learned. */
	learnFlag: string;
	uiLang: string;
	/** BCP-47 tag of the learned language, e.g. `de-DE` — also the TTS voice. */
	learnLocale: string;
	goal: string;
	level: string;
	version: string;
	/**
	 * The sub-levels the menu and footer link to, mirrored from the bundle's
	 * questChain nav groups (a content test keeps them equal). Kept here so the
	 * root layout can read them in the browser without loading the bundle.
	 */
	levels: { level: string; title: string }[];
}

export interface Catalog {
	version: string;
	defaultCourseId: string;
	courses: CourseCard[];
}

export interface NavItem {
	ref: string;
	titleOverride?: string;
	hidden?: boolean;
}

export interface NavGroup {
	id: string;
	title: string;
	type: NavGroupType;
	/** CEFR sub-level for a quest chain group, e.g. `A1.1`. */
	level?: string;
	gated?: boolean;
	items?: NavItem[];
}

export interface NavLayout {
	groups: NavGroup[];
}

/** A German sentence with its English underneath. */
export interface Example {
	de: string;
	en: string;
	/** The words in `de` the example exists to show — highlighted in the lesson. */
	focus?: string[];
}

/** A one-question check the lesson asks straight after a rule card. */
export interface HelpCheck {
	/** The question, in English; a `____` marks a gap in a German sentence. */
	q: string;
	/** Two to four answers, the right one among them; shown in a fixed shuffle. */
	options: string[];
	/** The right answer, exactly as it appears in `options`. */
	answer: string;
	/** Why — shown once the learner has answered, right or wrong. */
	why?: string;
	/** `why` in English, when the notes are in German (`QuizHelp.german`). */
	whyEn?: string;
	/** `q` in English, behind the English button, when the notes are in German. */
	qEn?: string;
	/** `options` in English, in the same order, when they were English before the German. */
	optionsEn?: string[];
}

/** One rule card in a quiz's Help Memory panel. */
export interface HelpTip {
	title?: string;
	text: string;
	/** 'rule' | 'mnemonic' | 'warning' | 'exam' — colours the card. */
	kind?: string;
	/** Two or three examples; the rule is not learnt from the statement alone. */
	examples?: Example[];
	/** The trap for English speakers — an E# id from the contrastive spine, or plain text. */
	trap?: string;
	/** The lesson's check on this rule. */
	check?: HelpCheck;
	/** A diagram drawn under the rule (components/lesson/LessonVisual). */
	visual?: LessonVisual;
	/** The rule in English, one tap away, when the notes are in German. */
	en?: { title?: string; text: string; trap?: string };
}

/**
 * A diagram on a lesson's rule card. Every kind is a code-drawn component fed
 * by this data, so one component serves every lesson that teaches the shape.
 * The content gate test rejects a `kind` the renderer does not know.
 */
export type LessonVisual =
	| BracketVisual
	| CaseGridVisual
	| PeopleVisual
	| TimelineVisual
	| ScaleVisual
	| TreeVisual
	| PairsVisual
	| BlocksVisual
	| ClockVisual
	| PlacesVisual
	| MovesVisual
	| TextMapVisual
	| PicturesVisual;

interface VisualBase {
	/** One line under the diagram, in English. */
	caption?: string;
}

/**
 * V1 — the sentence bracket: German sentences laid into fixed slots, so the
 * verb positions line up from row to row. `hot` names the columns drawn as
 * the verb slots (default: the second and the last).
 */
export interface BracketVisual extends VisualBase {
	kind: 'bracket';
	columns?: string[];
	hot?: number[];
	rows: { cells: string[]; en?: string }[];
}

/** V2 — the case grid: cases down, m/f/n/pl across, the new cells glowing. */
export interface CaseGridVisual extends VisualBase {
	kind: 'caseGrid';
	/** Column heads; default m / f / n / pl, tinted by gender. */
	columns?: string[];
	rows: { label: string; cells: string[] }[];
	/** [row, column] cells to light up — what this lesson adds. */
	hot?: [number, number][];
}

/** V13 — the people grid: ich … Sie with one or more columns of forms. */
export interface PeopleVisual extends VisualBase {
	kind: 'people';
	/** Default: ich, du, er/sie/es, wir, ihr, sie/Sie. */
	persons?: string[];
	columns: { label: string; forms: string[] }[];
	/** Row indexes (persons) to light up. */
	hot?: number[];
}

/** V3 — a timeline, past on the left, now in the middle, future on the right. */
export interface TimelineVisual extends VisualBase {
	kind: 'timeline';
	/** Axis words; default past / now / future. `now: null` hides the middle tick. */
	axis?: { start: string; end: string; now?: string | null };
	/** Points and spans; `at` and `to` run from -3 (long ago) to 3 (far ahead), 0 = now. */
	marks: { at: number; to?: number; label: string; de?: string }[];
}

/** V17 / V10 — a graded scale: certainty, register, politeness, strength. */
export interface ScaleVisual extends VisualBase {
	kind: 'scale';
	low: string;
	high: string;
	/** `at` from 0 (low end) to 100 (high end). */
	points: { at: number; de: string; en?: string }[];
}

/** V5 — a decision tree of yes/no questions ending in the form. */
export interface TreeVisual extends VisualBase {
	kind: 'tree';
	root: TreeNode;
}
export interface TreeNode {
	/** A question node has `q` and both branches; a leaf has `answer`. */
	q?: string;
	yes?: TreeNode;
	no?: TreeNode;
	answer?: string;
	/** An example under the leaf. */
	de?: string;
}

/** V16 — transformation pairs: left form ↔ right form, row by row. */
export interface PairsVisual extends VisualBase {
	kind: 'pairs';
	left: string;
	right: string;
	rows: { a: string; b: string; note?: string }[];
}

/** V12 — word blocks: a word built from coloured pieces. */
export interface BlocksVisual extends VisualBase {
	kind: 'blocks';
	rows: {
		parts: { text: string; role?: 'stem' | 'prefix' | 'suffix' | 'ending' | 'joint' | 'gone' }[];
		result: string;
		/** m / f / n tints the result like a noun. */
		gender?: string;
		en?: string;
	}[];
}

/** V8 — clock faces: the hand position and the German way of saying it. */
export interface ClockVisual extends VisualBase {
	kind: 'clock';
	/** `time` as "H:MM" on a 12-hour face. */
	faces: { time: string; de: string; digital?: string }[];
}

/** V4 — where something is (a dot) or where it goes (an arrow), by preposition. */
export interface PlacesVisual extends VisualBase {
	kind: 'places';
	/** 'wo' draws a dot, 'wohin' an arrow in, 'woher' an arrow out. */
	items: { prep: string; mode: 'wo' | 'wohin' | 'woher'; de: string; en?: string; spot: PlaceSpot }[];
}
export type PlaceSpot = 'on' | 'under' | 'in' | 'over' | 'beside' | 'front' | 'behind' | 'between' | 'at';

/** V20 / V14 — the moves of a text or talk, in order, each with its phrases. */
export interface MovesVisual extends VisualBase {
	kind: 'moves';
	moves: { label: string; de: string[] }[];
}

/**
 * V15 — pictures, each with its German: a picture-book illustration (an id in
 * static/img/, made by tool/gen-images.mjs) or, for a colour, a plain swatch.
 */
export interface PicturesVisual extends VisualBase {
	kind: 'pictures';
	items: { image?: string; color?: string; de: string; en?: string }[];
	/** Wide scenes (4:3) take the full row; default tiles are square. */
	wide?: boolean;
}

/** V11 — a text map: a passage cut into labelled blocks, the answer spots marked. */
export interface TextMapVisual extends VisualBase {
	kind: 'textMap';
	blocks: { label: string; de: string; focus?: string[] }[];
}

/** An authored reference table, for quizzes with no grid to derive one from. */
export interface HelpTable {
	caption?: string;
	columns: string[];
	rows: { cells: string[]; gender?: string }[];
}

export interface HelpVocab {
	de: string;
	article?: string;
	plural?: string;
	en: string;
	/** A short German sentence using the word, shown on the back of its flashcard. */
	example?: string;
}

export interface HelpMistake {
	wrong: string;
	right: string;
	why: string;
	/** `why` in English, when the notes are in German. */
	whyEn?: string;
}

/**
 * The Help Memory — the "How it works" panel — in the seven layers the content
 * plan (docs/content_master_plan.md §4) defines. Every field is optional in the
 * type so older content still validates; the content gate test decides how
 * much a given module's quizzes must carry.
 */
export interface QuizHelp {
	/** The explanations are written in German: render them tappable and marked as German. */
	german?: boolean;
	/** The English of a German `hook`, `intro`, `remember` and `recall`, behind a tap. */
	hookEn?: string;
	examEn?: string;
	introEn?: string;
	rememberEn?: string[];
	recallEn?: { known: string; today: string };
	/** The idea in one sentence — the lesson's opening line; `intro` sits behind it. */
	hook?: string;
	/** Layer 1: the idea, in plain English. */
	intro?: string;
	/**
	 * For a topic met before: what the learner already knows (naming the earlier
	 * exercise) and the one thing this lesson adds. Shown on the opening screen.
	 */
	recall?: { known: string; today: string };
	/** Layer 2: rule cards. */
	tips?: HelpTip[];
	/** Layer 3: an authored table; grid quizzes derive theirs instead. */
	table?: HelpTable;
	/** Layer 4: the words this exercise needs. */
	vocab?: HelpVocab[];
	/** Layer 5: how to remember it. */
	remember?: string[];
	/** Layer 6: a short text using the structure, read aloud. */
	context?: Example;
	/** Layer 7: a one-line exam note — skill exercises only, no task numbers. */
	exam?: string;
	/** The errors English speakers make on this item. */
	mistakes?: HelpMistake[];
	/** Tint the reference table's rows by noun gender. */
	colorByGender?: boolean;
}

/**
 * A placeholder quiz has its Help Memory authored in full and a minimal
 * exercise behind it — the content is real, the drill is still to be built.
 */
export type QuizStatus = 'live' | 'placeholder';

/** Fields every quiz carries, whatever its `type`. */
export interface QuizBase {
	id: string;
	type: QuizType;
	title: string;
	/**
	 * Prefix for this quiz's saved progress keys. Immutable once shipped —
	 * changing it orphans a learner's scores and streaks.
	 */
	storageKeyPrefix: string;
	level?: string;
	category?: string;
	promptLabel?: string;
	subjectsLabel?: string;
	subjectColumnLabel?: string;
	help?: QuizHelp;
	/** Absent means live. */
	status?: QuizStatus;
	/** Syllabus structure ids this quiz teaches — what the coverage gate counts. */
	covers?: string[];
	/**
	 * Never fold umlauts/ß when checking, even in relaxed mode. Set on quizzes
	 * whose target IS the umlaut (Konjunktiv II, comparatives, umlaut plurals,
	 * vowel-change verbs), where "hatte" for "hätte" is the error being drilled.
	 */
	strictDiacritics?: boolean;
	/**
	 * A scene for the quiz: an id in static/img/, stamped by
	 * tool/gen-images.mjs. A passage quiz gets its own scene; a speaking
	 * exercise borrows one from its level, to be described to the tutor.
	 */
	image?: string;
	/** What the scene shows, in words, for a tutor who cannot see it. */
	imageDescription?: string;
	/**
	 * A one-off game played instead of the type's usual exercise. The quiz
	 * keeps its type, so its saved progress, worksheets and workbook carry on
	 * unchanged. Only `numberTasks` exists: the first quiz's task menu
	 * (quiz/NumberTasks — the call task and the number board).
	 */
	game?: 'numberTasks';
	/**
	 * Open a first visit on the exercise, not on the lesson: the first screen
	 * is a question to tap, and the lesson is offered beside it. For early
	 * exercises whose lesson lost newcomers before the first question (the
	 * pronoun quiz: most who left did so on the lesson's opening screens).
	 */
	opensOn?: 'practise';
	/**
	 * The matching game, the bronze step of a fillBlank drill (domain/pairWarmup,
	 * quiz/PairWarmup). Each pair is a subject key of the drill (its English
	 * beside its German), or a pair written out: `en` in the learner's language,
	 * `de` in the language taught (English in the English course, as a
	 * vocabulary card's). Implies opening on the exercise.
	 *
	 * `names` is for a drill whose table rows are things with a name of their
	 * own (countries): a subject key then pairs the subject's `english`, which
	 * every language layer translates, with its `display` ("Switzerland" beside
	 * "die Schweiz"), not with its first table value ("aus der Schweiz", which
	 * contains the prompt and makes no game).
	 */
	warmup?: { pairs: (string | { en: string; de: string })[]; names?: boolean };
}

// -- fillBlank --------------------------------------------------------------

export interface QuizSubject {
	key: string;
	display: string;
	/** The English meaning, shown in the Help Memory's reference table. */
	english?: string;
	/** 'm' | 'f' | 'n' for nouns; absent for everything else. */
	gender?: string;
}

export interface QuizCategory {
	label: string;
	group: string;
	/** One per subject, in subject order; null leaves that subject out of this column. */
	values: (string | null)[];
}

export interface QuizSentence {
	subjectKey: string;
	categoryLabel: string;
	/** The prompt, with `____` marking the blank(s). */
	sentence: string;
	acceptedAnswers: string[];
	hint?: string;
	english?: string;
	/**
	 * Why the answer is what it is — the rule as applied to this gap, shown
	 * under a miss. Authored in assets/content/whys, folded in by
	 * tool/apply-whys.mjs. German from B1 (the quiz help's `german` flag),
	 * with `whyEn` behind the English toggle.
	 */
	why?: string;
	whyEn?: string;
	/**
	 * Word tiles: the learner builds the gap from these instead of typing it,
	 * for items whose point is WHERE the words go (verb second, verb last,
	 * TeKaMoLo). Every accepted answer must be buildable from them; any tile
	 * no answer uses is a distractor. The sentence has exactly one gap.
	 */
	tiles?: string[];
	/**
	 * Three wrong answers for the medal ladder's "choose" step, which offers
	 * them beside the right one. Authored in assets/content/ladder.
	 */
	options?: string[];
	/** One of the drill's hard sentences: the "no help" step draws on these. */
	hard?: boolean;
	/**
	 * The trailing "(…)" carries something the English line doesn't (a
	 * register, a tense, a case), so the "no help" step keeps it.
	 */
	keepCue?: boolean;
}

export interface FillBlankQuiz extends QuizBase {
	type: 'fillBlank';
	subjects: QuizSubject[];
	categories: QuizCategory[];
	/** Authored sentence bank. Empty when the quiz is template-driven. */
	sentences?: QuizSentence[];
	/** Generator templates, keyed by category label, using `{subject}`. */
	sentenceTemplates?: Record<string, string[]>;
	/**
	 * The English line for each generator template, in the same order, using
	 * `{subject}` for the subject's `english` (its display when it has none).
	 * The no-help step shows it instead of the cue, as for authored sentences.
	 */
	englishTemplates?: Record<string, string[]>;
}

// -- reading / listening (same question shape) ------------------------------

export interface PassageQuestion {
	question: string;
	options: string[];
	correctIndex: number;
	explanation?: string;
	questionTranslation?: string;
	optionsTranslation?: string[];
}

export interface ReadingQuiz extends QuizBase {
	type: 'reading';
	passageTitle: string;
	passage: string;
	passageTranslation?: string;
	questions: PassageQuestion[];
	/** Questions one attempt asks, where the course wants fewer than PASSAGE_ASK. */
	ask?: number;
}

/** One typed gap inside a big-text passage. */
export interface InlineBlank {
	kind: 'input' | 'select';
	answer: string;
	/** Extra spellings that also count (e.g. "heisse" for "heiße"). */
	accepted?: string[];
	/** Help on the "type" step: the lemma and a grammar note. Hidden with no help. */
	hint?: string;
	/**
	 * What the "no help" step still shows: the lemma or a two-word gloss, so
	 * the gap asks for a form, never for a guess. Authored in assets/content/ladder.
	 */
	cue?: string;
	/**
	 * Why the answer is what it is, in one line: what the correction shows
	 * under a miss. English to A2, German from B1 (`help.german`). Authored in
	 * assets/content/ladder; optional.
	 */
	why?: string;
	/** `why` in English when it is German: behind the English button. */
	whyEn?: string;
	/**
	 * Choices, when `kind` is 'select'. A typed gap may carry three wrong
	 * ones too, for the medal ladder's "choose" step.
	 */
	options?: string[];
}

/**
 * The "big text" cloze. It reuses `type: 'reading'` in the bundle rather than
 * having a type of its own, and is told apart by carrying `inlineBlanks` and
 * an `inlineTemplate` (with `{{n}}` markers) instead of `questions`.
 */
export interface InlineClozeQuiz extends QuizBase {
	type: 'reading';
	passageTitle: string;
	passage: string;
	passageTranslation?: string;
	inlineTemplate: string;
	inlineBlanks: InlineBlank[];
}

/** Narrows a reading-typed quiz to the inline-cloze variant. */
export function isInlineCloze(
	quiz: ReadingQuiz | InlineClozeQuiz
): quiz is InlineClozeQuiz {
	return Array.isArray((quiz as InlineClozeQuiz).inlineBlanks);
}

export interface ListeningQuiz extends QuizBase {
	type: 'listening';
	passageTitle: string;
	passage: string;
	passageTranslation?: string;
	questions: PassageQuestion[];
	/** Questions one attempt asks, where the course wants fewer than PASSAGE_ASK. */
	ask?: number;
	voiceGender?: string;
	/**
	 * A dialogue's speakers by the label that opens their lines ("Frau Wagner: …"),
	 * so the recorder gives each one a voice of that gender. Unlabelled passages
	 * are read by one voice.
	 */
	speakers?: Record<string, 'male' | 'female'>;
}

// -- dictation / speakRepeat ------------------------------------------------

export interface SpokenLine {
	id: string;
	text: string;
	translation?: string;
}

export interface DictationQuiz extends QuizBase {
	type: 'dictation';
	items: SpokenLine[];
}

export interface SpeakRepeatQuiz extends QuizBase {
	type: 'speakRepeat';
	phrases: SpokenLine[];
}

// -- speaking ---------------------------------------------------------------

export interface SpeakingExercise {
	topic: string;
	practisePoints: string[];
	scoringCriteria: string[];
	targetVocabulary?: string[];
	priorKnowledge?: string[];
	/** The error types the report should weigh first. */
	priorityErrors?: string[];
	mode?: string;
	durationMinutes?: number;
	minExchanges?: number;
	/** The report's word cap and FIX-line cap; manifest defaults when unset. */
	reportMaxWords?: number;
	maxCorrections?: number;
	/** A scoring rule specific to this exercise, added to the level's note. */
	scoringNote?: string;
	passScore?: number;
	/**
	 * Mode-specific material: the role and scenario for a roleplay, the story
	 * skeleton for storytelling, the passage or items for the drill and
	 * presentation modes. A mode that names MATERIAL must have one.
	 */
	material?: unknown;
	/** An unscored teach-first pass before the scored part (beginners). */
	scaffolded?: boolean;
	/**
	 * Whether the session opens with the quiz's picture. Off by default: the
	 * picture is usually the module's reading scene, and a debate that opens
	 * with a sofa is a strange debate. On only where the scene fits the topic.
	 */
	describePicture?: boolean;
}

export interface SpeakingQuiz extends QuizBase {
	type: 'speaking';
	speaking: SpeakingExercise;
}

// -- writing (write here, corrected in the learner's own AI) -----------------

/**
 * A writing task. The learner writes the text in the app, inside a character
 * bound, and the app renders a prompt that CARRIES that text and asks their own
 * AI to correct it. The correction comes back as the same delimited report
 * speaking uses, so its FIX lines feed the one personal-focus loop.
 */
export interface WritingExercise {
	/** The task, in the learner's own language. */
	topic: string;
	/** What the text has to do to count as finished. */
	practisePoints: string[];
	/** What the correction should weigh, beyond plain accuracy. */
	scoringCriteria: string[];
	/** Words and phrases the task is built to use. */
	targetVocabulary?: string[];
	/** The error types the correction should weigh first. */
	priorityErrors?: string[];
	/**
	 * The character bound. Both ends are optional: without them the level's
	 * default band applies, so an A1 task asks for a few sentences and a C2 one
	 * for a real text. See `charBoundsFor`.
	 */
	charMin?: number;
	charMax?: number;
	/** Pass mark out of 100; the manifest default applies when unset. */
	passScore?: number;
	/** The report's word cap and FIX-line cap; manifest defaults when unset. */
	reportMaxWords?: number;
	maxCorrections?: number;
	/** An optional stimulus the learner writes about (an email to answer). */
	material?: string;
}

export interface WritingQuiz extends QuizBase {
	type: 'writing';
	writing: WritingExercise;
}

// -- vocabulary (flip cards) -------------------------------------------------

/**
 * One flip card. A `noun` is always learnt with its article, so the write
 * mode demands it; a `name` (country, city, letter) is capitalised but takes
 * none; a `word` is anything else — verbs, adjectives, numbers, phrases.
 */
export interface VocabCard {
	de: string;
	en: string;
	kind: 'noun' | 'name' | 'word';
	article?: string;
	plural?: string;
	/** A note shown on the back, never demanded: "fährt", "+ Akk", "gehen". */
	note?: string;
	/** Synonyms the write mode also accepts, in their full form ("ungehalten", "die Position"). */
	also?: string[];
	/** A short German sentence using the word, from the text it was met in. */
	example?: string;
	/** The quiz whose Help Memory this word came from. */
	sourceQuizId: string;
	/**
	 * A picture of the word: an id in static/img/, stamped by
	 * tool/gen-images.mjs from assets/images/manifest.json.
	 */
	image?: string;
	/**
	 * The picture needs the English beside it: a man with a boy is "father"
	 * or "son" depending on which one is asked about, and an hourglass is
	 * "time" only with a nudge. An obvious picture (apple, dog) stands alone.
	 */
	imageHint?: boolean;
}

/**
 * A sub-level's vocabulary deck, built by tool/build-vocabulary.mjs from the
 * words its quizzes carry. Progress is the streak, as for fill-blanks; the
 * per-word record lives in the vocab store, not here.
 */
export interface VocabularyQuiz extends QuizBase {
	type: 'vocabulary';
	cards: VocabCard[];
}

// -- suchbild (find it in the picture) ---------------------------------------

/**
 * One thing to find in a Suchbild room: a noun and where it is drawn, as a
 * box in percent of the picture. Boxes may overlap (a jar on a window sill):
 * the later spot is on top, so small things go after the big ones they sit on.
 */
export interface SuchbildSpot {
	de: string;
	/** der, die, das; el, la, los, las in the Spanish course. */
	article: string;
	en: string;
	plural?: string;
	x: number;
	y: number;
	w: number;
	h: number;
	/** More places the same thing is drawn (blinds on two floors): any one counts. */
	also?: { x: number; y: number; w: number; h: number }[];
}

/**
 * A picture hunt, the flashcard deck's twin: one room picture, and a run of
 * "Wo ist der Heizkörper?" — tap it. Once a run is passed the prompts turn
 * English-only and a find is followed by der / die / das. Progress is the
 * streak, as for the deck.
 */
export interface SuchbildQuiz extends QuizBase {
	type: 'suchbild';
	/** The room: an id in static/img/, shipped at 1024px for tapping. */
	scene: string;
	/** The picture's width and height, so the frame keeps its shape before it loads. */
	sceneSize: [number, number];
	/** What the room shows, for screen readers. */
	sceneAlt: string;
	spots: SuchbildSpot[];
}

export type Quiz =
	| FillBlankQuiz
	| VocabularyQuiz
	| SuchbildQuiz
	| ReadingQuiz
	| InlineClozeQuiz
	| ListeningQuiz
	| DictationQuiz
	| SpeakRepeatQuiz
	| SpeakingQuiz
	| WritingQuiz;

export interface Gating {
	progressionUnlockLaps: number;
	questUnlockLaps: number;
}

/** One course with its nav and every quiz — the per-course bundle. */
export interface PopulatedCourse extends CourseCard {
	gating?: Gating;
	nav: NavLayout;
	quizzes: Quiz[];
}

/**
 * What a listing needs to know about a quiz — its identity, kind and place in
 * the ladder — without the exercise itself. Every full `Quiz` is one of these
 * too, so anything written against the summary takes a bundle unchanged.
 */
export type QuizSummary = Pick<
	QuizBase,
	'id' | 'type' | 'title' | 'storageKeyPrefix' | 'level' | 'status' | 'covers' | 'image'
>;

/** A course's card plus how it gates progress: what a single quiz page needs. */
export interface CourseInfo extends CourseCard {
	gating?: Gating;
}

/**
 * The course with its nav and every quiz's summary — a few kilobytes rather
 * than the whole bundle — for the pages that list exercises. Serialised into
 * the prerendered HTML by the server loads, so the browser never fetches the
 * bundle to draw a list.
 */
export interface CourseSummary extends CourseInfo {
	nav: NavLayout;
	quizzes: QuizSummary[];
}

// -- syllabus ---------------------------------------------------------------

/** One structure a module must teach, as the official sources list it. */
export interface SyllabusStructure {
	id: string;
	label: string;
	/** Where the official sources put it, e.g. "A1 (official structure inventory)". */
	official?: string;
	/** Free text: what a learner can do with it. */
	note?: string;
}

/** One sub-level's syllabus — the learner-facing master table for a module. */
export interface SyllabusModule {
	level: string;
	title: string;
	subtitle?: string;
	canDo: string[];
	themes: string[];
	structures: SyllabusStructure[];
	/** The exam facts a learner should know for this module. */
	exam?: string[];
	/**
	 * When true, the coverage gate test fails the build unless every structure
	 * is covered by at least one quiz at this level and every quiz meets the
	 * full Help Memory standard. Flipped module by module as authoring lands.
	 */
	complete: boolean;
}

export interface CourseSyllabus {
	courseId: string;
	modules: SyllabusModule[];
}
