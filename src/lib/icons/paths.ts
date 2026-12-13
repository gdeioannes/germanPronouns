// The icon set, as raw path data on a 24×24 grid.
//
// Drawn to one spec so they read as a family: 1.75 stroke, round caps and
// joins, shapes kept inside a 20×20 optical area with 2px of air, and geometry
// snapped to whole or half units. They inherit `currentColor` and scale with
// the type, so an icon beside a label always matches its weight and colour.
//
// Replaces the emoji the first pass used — emoji render differently on every
// platform, can't take the brand colour, and never align to the text baseline.

export interface IconSpec {
	/** Stroked outlines — the default. */
	d: string;
	/** Extra paths that are filled rather than stroked (dots, solid arrows). */
	fill?: string;
	/** Some marks read better slightly off the shared stroke weight. */
	width?: number;
}

const RAW = {
	// -- audio ---------------------------------------------------------------
	/** Speaker with two waves: play this aloud. */
	volume: {
		d: 'M4 9.5h3l4-3.5v12l-4-3.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z M15 9.2a4 4 0 0 1 0 5.6 M18 6.6a8 8 0 0 1 0 10.8'
	},
	/** Speaker mid-playback, used as the "stop" state. */
	volumeOff: {
		d: 'M4 9.5h3l4-3.5v12l-4-3.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z M15.5 10.5l5 5 M20.5 10.5l-5 5'
	},
	play: { d: 'M7 5.5l11 6.5-11 6.5V5.5Z' },
	pause: { d: 'M8.5 5.5v13 M15.5 5.5v13' },
	stop: { d: 'M6.5 6.5h11v11h-11z' },
	/** A slower playback rate: the play mark with a trailing wave. */
	slow: {
		d: 'M5 5.5l9 6.5-9 6.5V5.5Z M18 8.5a5.5 5.5 0 0 1 0 7'
	},
	mic: {
		d: 'M12 3.5a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-5 0V6A2.5 2.5 0 0 1 12 3.5Z M5.5 11.5a6.5 6.5 0 0 0 13 0 M12 18v2.5 M8.5 20.5h7'
	},

	// -- verdicts ------------------------------------------------------------
	check: { d: 'M4.5 12.5l5 5 10-11' },
	close: { d: 'M6 6l12 12 M18 6L6 18' },
	menu: { d: 'M4 7h16 M4 12h16 M4 17h16' },

	// -- navigation ----------------------------------------------------------
	arrowLeft: { d: 'M19 12H5 M11 6l-6 6 6 6' },
	arrowRight: { d: 'M5 12h14 M13 6l6 6-6 6' },
	chevronRight: { d: 'M9 5l7 7-7 7' },
	chevronDown: { d: 'M5 9l7 7 7-7' },
	globe: { d: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18Z M3 12h18 M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21 M12 3C9.5 5.6 8.25 8.6 8.25 12S9.5 18.4 12 21' },
	lock: {
		d: 'M6.5 10.5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3'
	},

	// -- quiz kinds ----------------------------------------------------------
	/** Open book — reading. */
	book: {
		d: 'M12 7.5C10.5 6 8.5 5.5 4.5 5.5v12c4 0 6 .5 7.5 2 1.5-1.5 3.5-2 7.5-2v-12c-4 0-6 .5-7.5 2Z M12 7.5v14'
	},
	/** A closed book with its ribbon: the printed book (the open `book` is notes and lessons). */
	bookClosed: {
		d: 'M7 4.5h10.5v15H7a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z M5 17.5a2 2 0 0 1 2-2h10.5 M13.5 4.5v6l-1.75-1.4-1.75 1.4v-6'
	},
	/** A phone: the app, as against the printed book. */
	phone: {
		d: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3Z M10.5 18h3'
	},
	/** Headphones — listening. */
	headphones: {
		d: 'M4.5 14.5v-2a7.5 7.5 0 0 1 15 0v2 M4.5 13.5h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z M17.5 13.5h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z'
	},
	/** Pen on a ruled line — dictation. */
	/** A quill: literature, as against the course's own books. */
	feather: {
		d: 'M19.5 4.5c-6.5 0-11 3.500-12 10.500l-2 4.500 M7.500 15c4.500 0 8-2 9.500-6 M10 11.500h4.500'
	},
	pen: {
		d: 'M4 20h16 M16.5 4.5l3 3L9 18l-4 1 1-4 10.5-10.5Z'
	},
	/** Two speech bubbles — the AI speaking exercise. */
	chat: {
		d: 'M8.5 14.5H6l-2.5 2.5v-10a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1Z M17.5 9.5h1.5a1 1 0 0 1 1 1v9l-2.5-2.5h-6a1 1 0 0 1-1-1v-1.5'
	},
	/** Loop with a voice wave — listen and repeat. */
	repeat: {
		d: 'M4.5 11V9.5a3 3 0 0 1 3-3h10 M14.5 3.5l3 3-3 3 M19.5 13v1.5a3 3 0 0 1-3 3h-10 M9.5 20.5l-3-3 3-3'
	},
	/** A blank on a ruled line — fill in the gap. */
	blank: {
		d: 'M4 17h16 M7 11.5h3 M14 11.5h3 M4 6h16'
	},
	/**
	 * A sentence with a boxed gap and the caret inside it — type the missing
	 * word. The box is the field the learner actually sees on the page.
	 */
	gap: {
		d: 'M3 12h3 M18 12h3 M9.5 7.5h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z M12 10v4 M4 18.5h16'
	},
	/** A pencil writing what a voice says: sound arcs into a pen — dictation. */
	dictation: {
		d: 'M18 6l2 2-8.5 8.5-3 1 1-3L18 6Z M4 20h16 M3.5 8.5a2.5 2.5 0 0 1 0 3.5 M6 6a6 6 0 0 1 0 8.5'
	},
	/** Two stacked cards, the top one with a word on it — flashcards. */
	cards: {
		d: 'M7 8.5h11a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z M9.5 5.5h9.5a1 1 0 0 1 1 1V16 M10 13.5h5'
	},

	// -- progress ------------------------------------------------------------
	/** Bookmark ribbon with a swallowtail — the completion mark. */
	ribbon: {
		d: 'M6.5 3.5h11v17l-5.5-4.5-5.5 4.5v-17Z'
	},
	flame: {
		d: 'M12 21c3.6 0 6-2.3 6-5.4 0-3.7-3.4-5.3-3-9.6-2.3.8-3.6 2.7-3.6 4.6 0 1-.6 1.6-1.3 1.6-.8 0-1.3-.7-1.3-1.8C7.3 11.4 6 13.1 6 15.6 6 18.7 8.4 21 12 21Z'
	},
	trophy: {
		d: 'M8 4.5h8v4.5a4 4 0 0 1-8 0V4.5Z M8 6H5.5v1.5A3 3 0 0 0 8.5 10.5 M16 6h2.5v1.5a3 3 0 0 1-3 3 M12 13v3.5 M8.5 19.5h7'
	},
	star: {
		d: 'M12 4l2.4 5 5.6.7-4 3.9 1 5.4-5-2.7-5 2.7 1-5.4-4-3.9 5.6-.7L12 4Z'
	},
	/** A push pin — saved to come back to. */
	pin: {
		d: 'M8.5 3.5h7 M10 3.5v5.5l-3.5 4h11l-3.5-4V3.5 M12 13v7.5'
	},

	// -- chrome --------------------------------------------------------------
	search: { d: 'M11 4.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Z M15.8 15.8l3.7 3.7' },
	/** Head and shoulders: the learner's account. */
	user: {
		d: 'M12 4a4 4 0 1 1 0 8a4 4 0 1 1 0-8Z M4.5 20.5c.9-3.7 3.9-5.5 7.5-5.5s6.6 1.8 7.5 5.5'
	},
	settings: {
		d: 'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z M12 2.5l1.3 2.3 2.6-.5.5 2.6 2.3 1.3-1.2 2.3 1.2 2.3-2.3 1.3-.5 2.6-2.6-.5L12 21.5l-1.3-2.3-2.6.5-.5-2.6-2.3-1.3 1.2-2.3-1.2-2.3 2.3-1.3.5-2.6 2.6.5L12 2.5Z'
	},
	copy: {
		d: 'M9 9h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z M5.5 15.5A1.5 1.5 0 0 1 4 14V5.5A1.5 1.5 0 0 1 5.5 4H14a1.5 1.5 0 0 1 1.5 1.5'
	},
	external: { d: 'M13.5 4.5H19.5v6 M19.5 4.5L11 13 M17 14v5.5H4.5V7H10' },
	/** Three joined dots — send this on to someone. */
	share: {
		d: 'M17.5 3.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5Z M6.5 9.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5Z M17.5 15.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5Z M8.7 10.8l6.6-3.6 M8.7 13.2l6.6 3.6'
	},
	/** A paper plane — send it. */
	send: { d: 'M20.5 3.5 3.5 10.5l6.5 3 3 6.5 7.5-16.5Z M10 13.5l4-4' },
	/** An envelope. */
	mail: { d: 'M4.5 6h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z M4 7.5l8 6 8-6' },
	/** Three corner squares and a few dots — a QR code. */
	qr: {
		d: 'M4.5 4.5h5v5h-5Z M14.5 4.5h5v5h-5Z M4.5 14.5h5v5h-5Z M14.5 14.5h2v2h-2Z M19.5 14.5v0 M19.5 19.5v0 M14.5 19.5h2'
	},
	/** A wrapped box with a bow — a present. */
	gift: {
		d: 'M4.5 9h15v3.5h-15Z M5.5 12.5v7h13v-7 M12 9v10.5 M12 9C10.5 6 7.5 5.5 7.5 7.5S10.5 9 12 9Zm0 0c1.5-3 4.5-3.5 4.5-1.5S13.5 9 12 9Z'
	},
	image: {
		d: 'M5.5 5.5h13a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z M4.5 15.5l4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5',
		fill: 'M15.5 8.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z'
	},
	info: {
		d: 'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z M12 11v5.5',
		fill: 'M12 7a1.1 1.1 0 1 1 0 2.2A1.1 1.1 0 0 1 12 7Z'
	},
	help: {
		d: 'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.1-2.5 3.8',
		fill: 'M12 16a1.1 1.1 0 1 1 0 2.2A1.1 1.1 0 0 1 12 16Z'
	},
	trash: {
		d: 'M4.5 6.5h15 M9 6.5V4.5h6v2 M6.5 6.5l1 13h9l1-13 M10 10v6 M14 10v6'
	},
	/** Printer with a sheet coming out — the worksheet export. */
	printer: {
		d: 'M7 9V4.5h10V9 M7 17.5H5.5a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H17 M7 14.5h10v5H7v-5Z',
		fill: 'M16.5 11a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z'
	},
	/** An arrow into a tray — saving a file. */
	download: {
		d: 'M12 4.5v10.5 M7.5 10.5 12 15l4.5-4.5 M4.5 15.5v3a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-3'
	},
	/** A wall calendar — the practice reminder. */
	calendar: {
		d: 'M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z M4 10.5h16 M8.5 3.5v4 M15.5 3.5v4'
	},
	words: {
		d: 'M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z M8 9.5h8 M8 13h5'
	},

	// -- deck paces ----------------------------------------------------------
	/** A leaf: slow and steady. */
	leaf: {
		d: 'M19 4.5C10.5 4.5 5 8.5 5 15c0 1.6.5 3 1.5 4 1 1 2.4 1.5 4 1.5 6.5 0 8.5-6.5 8.5-16Z M4 20.5l9-9'
	},
	/** A lightning bolt: the fast learner. */
	bolt: { d: 'M13.5 3.5L5.5 13.5h6l-1 7 8-10h-6l1-7Z' },
	/** A compass: the adventurous spread. */
	cloud: {
		d: 'M7 18.5h9.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1.2A3.6 3.6 0 0 0 7 18.5Z'
	},
	/** A hand under a left-right arrow: the swipe deck. */
	swipe: {
		d: 'M4 5.5h16 M7 2.5l-3 3 3 3 M17 2.5l3 3-3 3 M10.5 11a1.5 1.5 0 0 1 3 0v4.5l2.3-.8a1.6 1.6 0 0 1 2 1.6L17 20.2A2 2 0 0 1 15 21.5h-3.6a2.4 2.4 0 0 1-1.9-.9l-2.9-3.7a1.4 1.4 0 0 1 2.1-1.8l1.8 1.9V11Z'
	},
	compass: {
		d: 'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z M15.5 8.5l-2 5-5 2 2-5 5-2Z'
	},

	// -- forum ---------------------------------------------------------------
	/** A pennant on a pole: report a problem. */
	flag: {
		d: 'M6 21V4 M6 4.5h12l-2.5 4 2.5 4H6'
	},
	/** A bell: replies waiting. */
	bell: {
		d: 'M12 3.5a5.5 5.5 0 0 1 5.5 5.5v3.5l1.5 3h-14l1.5-3V9A5.5 5.5 0 0 1 12 3.5Z M10 18.5a2 2 0 0 0 4 0'
	},
	/** A heart: like. */
	heart: {
		d: 'M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3Z'
	},
	/** Two overlapping speech bubbles: the forum. */
	forum: {
		d: 'M4.5 5.5h11a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H9l-3.5 3v-3h-1a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z M19.5 9.5v6a1 1 0 0 1-1 1h-1v2.5l-3-2.5'
	}
} as const;

/** The icon names, taken from the literal registry above. */
export type IconName = keyof typeof RAW;

/**
 * The registry, widened to [IconSpec]. `as const` is what gives us the
 * [IconName] union, but it also narrows each entry to its own literal shape —
 * which would hide the optional `fill` and `width` on the entries that omit
 * them. This view restores them without losing the key union.
 */
export const icons: Record<IconName, IconSpec> = RAW;

/**
 * The icon that stands for each quiz type, shared by every list and header.
 * One glyph per exercise kind, chosen so the kind is readable at a glance:
 * the field you type into, the book you read, the headphones you listen with,
 * the pen taking down a voice, the microphone you speak into, the chat you
 * hold with the AI, the cards you flip.
 */
export const QUIZ_TYPE_ICONS = {
	fillBlank: 'gap',
	reading: 'book',
	listening: 'headphones',
	dictation: 'dictation',
	speakRepeat: 'mic',
	speaking: 'chat',
	vocabulary: 'cards',
	writing: 'pen',
	suchbild: 'search'
} as const satisfies Record<string, IconName>;
