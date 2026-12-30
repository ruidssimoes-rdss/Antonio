import { version } from "../../package.json"

// New and Updated marks, from this one list and nothing else: the section
// sidebars, the Library and Blocks grids, the Library list and Cmd K all
// read it. Each entry is a page (its path without the leading slash:
// "library/button", "blocks/sign-in", "motion/genie", or a section's
// overview, "library"), new or updated, the day (yyyy-mm-dd, Lisbon) and the
// release it ships in. A mark shows only while its release is in the current
// major line (the version in package.json) and for 30 days after its day; New wins
// over Updated. Every change that adds a piece or block adds `new`; every
// change that alters one visibly adds `updated`, and clears the entries it
// replaces. Entries from earlier major lines are removed, as they no longer
// show.

type MarkKind = "new" | "updated"

type Mark = { page: string; kind: MarkKind; date: string; release: string }

// The current release: the site's version. A mark shows through the
// release line it shipped in (3.0.0 to 3.3.0 are one line), so a
// day's minor release does not clear the marks of the days before it.
const release = version
const major = (value: string) => value.split(".")[0]

const span = 30 * 24 * 60 * 60 * 1000

// The 3.0.0 cleanup, 5 Dec 2026.
const cleanup = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// New pieces from the 4 Dec review, 5 Dec 2026. They ship with 3.0.0.
const reviewPieces = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Five new blocks, 5 Dec 2026, in the 3.0.0 release.
const newBlocks = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Editorial page, 7 Dec 2026, in the current release.
const patternFixes = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-07", release }))
const editorial = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-07", release }))

// Adopter fixes, 7 Dec 2026, in the current release: piece pages with a
// head and props tables, Requirements, Foundations that agree with their
// cards.
const adopterFixes = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-07", release }))

// Portfolio blocks, 6 Dec 2026, in the current release.
const portfolio = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-06", release }))

// Pulse, 6 Dec 2026, in the current release.
// Audit, 6 Dec 2026.
const audit = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-06", release: "3.0.0" }))

// The 4.0.0 rules across the pieces, 19 Dec 2026, in 4.1.0.
const rollout = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-19", release: "4.1.0" }))

// Reading pages in an app's own frame and Search on a phone, 24 Dec 2026.
const frames = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-24", release: "6.1.0" }))

const pulse = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-06", release }))

// Truncate's three cuts, 6 Dec 2026, in the current release.
const cuts = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-06", release }))

// Ops blocks, 5 Dec 2026, shipping with 3.0.0.
const opsBlocks = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Signature inputs, 5 Dec 2026, shipping with 3.0.0.
const signatureInputs = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Top strip trail, 5 Dec 2026, shipping with 3.0.0: the trail moves from
// the panel's top row to App Shell's top strip.
const topStrip = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// After 3.0.0, 5 Dec 2026, shipping with 3.0.0: Badge's neutral tone, the
// Swatches on Colour, and the text pick rule on Text and Code Block. Data
// Table, Document Viewer and Right panels already carry a 3.0.0 mark.
// Patterns as a catalogue, 6 Dec 2026, shipping with 3.0.0: a page per
// pattern, the rules on a page of their own.
// The Glass Mark drawn in dots, 8 Dec 2026.
const dotMark = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-08", release }))

const catalogue = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-06", release: "3.0.0" }))

const post3 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Starter blocks, 5 Dec 2026, shipping with 3.0.0: four bare App screens,
// and Card's plain look losing its box.
const starters = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// App asks, 5 Dec 2026, shipping with 3.0.0: Theme Toggle as a piece, App
// Shell's foldBelow and gutter, the edge fade clear of pinned rows, Item
// Group's bordered list and Chart Matrix columns that fill the card.
const appAsks = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Tour, 8 Dec 2026, in the current release: a guided walk through a screen,
// and a help icon.
const tour = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-08", release }))

// Foundations on the specimen list, Type in five pages, the install guide
// and Curves and timings on the same list, 8 Dec 2026, in the current release.
const specimenLists = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-08", release }))

// The long read, 10 Dec 2026, shipping with 3.9.0.
const longRead = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-10", release: "3.9.0" }))

// 3.19.0: the Learning pack, 12 Dec 2026.
const learning = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-12", release: "3.19.0" }))

// The answer pieces, 12 Dec 2026.
const answers = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-12", release: "3.21.0" }))

// Elísio's asks for the Learning pack, 12 Dec 2026.
const asks = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-12", release: "3.22.0" }))

// Reading and Learning on one modern page, 13 Dec 2026.
const bookPage = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-13", release: "3.23.0" }))

// The Editorial page as a services site, 15 Dec 2026.
const servicesSite = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-15", release: "3.25.0" }))

// The Editorial page as a product site of more than one page, 14 Dec 2026.
const productSite = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-14", release: "3.24.0" }))

// The filing system, 11 Dec 2026: the Catalogue and the packs.
const filing = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-11", release: "3.11.0" }))

// 3.14.0: Data Table's even columns, 11 Dec 2026.
const evenColumns = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-11", release: "3.14.0" }))

// 3.14.2: the single-page fixes, 11 Dec 2026.
const pageFixes = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-11", release: "3.14.2" }))

// App Shell's sidebar look, 11 Dec 2026, in 3.15.0.
const sidebarLook = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-11", release: "3.15.0" }))

// The site shell, round 2, 11 Dec 2026, in 3.16.0.
const shellRound2 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-11", release: "3.16.0" }))

// The fixes from the full site pass, 12 Dec 2026, in 3.17.0.
const sitePass = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-12", release: "3.17.0" }))

// The v4 pass's finesse picks, 12 Dec 2026.
const finesse = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-12", release: "3.18.0" }))

// 3.20.0: solved tints, 12 Dec 2026.
const solvedTints = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-12", release: "3.20.0" }))

// The 3.10.0 review fixes, 10 Dec 2026.
const review310 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-10", release: "3.10.0" }))

// 4.2.0: the taste rules on the Rules page.
const taste = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-19", release: "4.2.0" }))

// 4.3.0: the Editorial page's fuller product home (wide screen, feature
// grid, ways in, plans side by side), 19 Dec 2026.
const fuller = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-19", release: "4.3.0" }))

// 4.5.0: the Editorial page's wide product site on Site Grid, 20 Dec 2026.
const widePage = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-20", release: "4.5.0" }))

// 4.4.0: looks on four parts of the Editorial page, 20 Dec 2026.
const looks = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-20", release: "4.4.0" }))

// 4.7.0: states that show the starters under strain, and their aside prop,
// 21 Dec 2026.
const strain = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-21", release: "4.7.0" }))

// Surfaces and kinds of page, 23 Dec 2026.
const surfaces = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-23", release: "5.0.0" }))

// 4.9.0: António's new mark, 23 Dec 2026.
const newMark = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-23", release: "4.9.0" }))

// 4.10.0: every state in the pieces, and controls for a finger, 23 Dec 2026.
const states = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-23", release: "4.10.0" }))

// 6.0.0: reading and learning pieces and the ready screens follow the page's
// register, 23 Dec 2026.
const moods = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-23", release: "6.0.0" }))

// Rules on words and behaviour, 24 Dec 2026, in the 6.3.0 release.
const words = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-24", release: "6.3.0" }))

// App Shell's list look, 24 Dec 2026.
const shellList = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-24", release: "6.4.0" }))

// 6.5.0, 25 Dec 2026: a page colour for a brand.
const schoolDay = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-25", release: "6.6.0" }))

// 6.7.0, 26 Dec 2026: a lesson read aloud.
const readAloud = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-26", release: "6.7.0" }))

// 6.17.0, 30 Dec 2026: the lesson's player in glass, and the Narrator in chalk.
const chalked = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-30", release: "6.17.0" }))

// 6.16.0, 29 Dec 2026: the glass pieces.
const glassed = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-29", release: "6.16.0" }))

// 6.9.0, 26 Dec 2026: a voice for long listening.
const narrated = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-26", release: "6.9.0" }))

// 6.8.0, 26 Dec 2026: short interface sounds.
const interfaceSounds = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-26", release: "6.8.0" }))

// 6.10.0, 26 Dec 2026: invoices, from the first line to the last payment.
const invoicing = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-26", release: "6.10.0" }))

// 6.15.0, 27 Dec 2026: an app on a phone and on a tablet.
const touchApps = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-27", release: "6.15.0" }))

// 6.11.0, 27 Dec 2026: a chapter opens on its cover, with nothing laid over it.
const covers = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-27", release: "6.11.0" }))

// 6.14.0, 27 Dec 2026: pieces at work, showpieces, and a relative on older pages.
const drawn = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-27", release: "6.14.0" }))

// 6.12.0, 27 Dec 2026: a test as a conversation.
const chatted = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-27", release: "6.12.0" }))

// 6.13.0, 27 Dec 2026: marking for higher levels and for practice.
const marking = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-27", release: "6.13.0" }))

// 6.17.2: nothing a person typed or needs to press gets lost.
const kept = (kind: MarkKind, pages: string[]): Mark[] => pages.map((page) => ({ page, kind, date: "2026-12-30", release: "6.17.2" }))

const pageColour = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-25", release: "6.5.0" }))

const marks: Mark[] = [
  // The 3.0.0 cleanup: Questionnaire becomes a block, Slide to Confirm a
  // Motion study, Popup is Inline Select; Slider takes the range gap,
  // Card four surfaces, Drawer the bottom sheet only;
  // the Ambient group; one row height for Item, Nav item and Attachment;
  // the pick rule on the three text fields with suggestions.
  ...cleanup("new", ["blocks/questionnaire", "motion/slide-to-confirm"]),
  ...cleanup("updated", [
    "library/slider",
    "library/card",
    "library/drawer",
    "library/marker",
    "library/app-shell",
    "library/glass-mark",
    "library/halftone-field",
    "library/orb",
    "library/combobox",
    "library/search-input",
    "library/item",
    "library/nav-item",
    "library/attachment",
  ]),
  // Prose, Inspector, Swatch Picker, Notification Inbox and Shortcut Sheet;
  // Chart gains area, stacked bars and the strip type.
  ...reviewPieces("new", ["library/prose", "library/inspector", "library/swatch-picker", "library/notification-inbox", "library/shortcut-sheet"]),
  ...reviewPieces("updated", ["library/chart"]),
  // Five new blocks, and the piece additions they needed: App Shell's
  // onSearch, Page Header's display title, Stepper's step actions, Command's
  // detail and foot.
  // Pulse: the assistant's live state.
  ...pulse("new", ["library/pulse"]),
  ...cuts("updated", ["library/truncate", "library/file-upload", "library/attachment", "library/document-viewer"]),
  // Editorial page: its four pieces, the block, and Text and Page Header additions.
  ...editorial("new", ["library/media-slot", "library/brand-sphere", "library/peek-card", "blocks/editorial-page"]),
  ...editorial("updated", ["library/text", "library/page-header"]),
  // Phone pass: Button Group's tray look (the Editorial page header).
  ...editorial("updated", ["library/button-group"]),
  // Portfolio: Screen Stage, Portfolio home and Project page.
  // Today: Split Layout, Activity Calendar, Page Grid covers, the Today block.
  ...portfolio("new", ["library/split-layout", "library/activity-calendar", "blocks/today"]),
  // Paged reading: Paged Reader, Page Grid, Page Strip and Corner Fold.
  ...portfolio("new", ["library/page-strip", "library/corner-fold"]),
  ...portfolio("new", ["library/screen-stage"]),
  ...newBlocks("new", ["blocks/billing-usage", "blocks/team-permissions", "blocks/onboarding-checklist", "blocks/command-palette"]),
  ...newBlocks("updated", ["library/app-shell", "library/page-header", "library/stepper", "library/command"]),
  // Ops blocks: Reconciliation, Unsaved changes and Agent approval, with
  // marks on Document Viewer, Action Bar's summary, App Shell's floating slot,
  // its controlled aside Sheet and Page Header's disabled action.
  ...opsBlocks("new", ["blocks/reconciliation", "blocks/unsaved-changes", "blocks/agent-approval"]),
  ...opsBlocks("updated", ["library/document-viewer", "library/action-bar", "library/app-shell", "library/page-header"]),
  // Filter Query (typed key:value filters with a live count), scrub on
  // Number Field, and the Density Strip, a new piece.
  ...signatureInputs("updated", ["library/filter-bar", "library/number-field"]),
  ...signatureInputs("new", ["library/density-strip"]),
  ...topStrip("updated", ["library/search-input", "library/breadcrumb", "blocks/right-panels"]),
  ...post3("updated", ["library/badge", "library/text", "library/code-block", "foundations/colour"]),
  ...starters("new", ["blocks/starter-list", "blocks/starter-detail", "blocks/starter-settings", "blocks/starter-overview"]),
  ...starters("updated", ["library/card", "library/app-shell", "blocks/pricing"]),
  ...appAsks("new", ["library/theme-toggle"]),
  ...appAsks("updated", ["library/item", "library/chart"]),
  ...starters("updated", ["library/alert"]),
  // Period Picker: the period label centred in its trigger.
  ...post3("updated", ["library/period-picker"]),
  // Empty: kinds, sizes and the tile; Error State's tile; the block on it.
  ...post3("updated", ["library/empty", "library/error-state", "blocks/empty-states"]),
  // Audit: checked and invalid marks keep the red edge; shadows to the tokens.
  ...audit("updated", ["library/checkbox", "library/radio-group", "library/toast", "library/tabs", "library/tooltip"]),
  // Motion fixes: popups reverse, quicker exits, Hover Card warm-up, group titles.
  ...audit("updated", ["library/popover", "library/hover-card", "library/navigation-menu", "library/app-shell", "motion/overlay-entrances"]),
  // Patterns: a catalogue of screens, states and flows, the rules on their own page.
  ...patternFixes("updated", ["patterns", "patterns/rules"]),
  ...adopterFixes("updated", [
    "library/button",
    "get-started",
    "foundations/corners",
    "foundations/surfaces",
    "foundations/day-and-night",
  ]),
  ...tour("new", ["library/tour"]),
  ...specimenLists("new", [
    "foundations/faces",
    "foundations/text",
    "foundations/headings",
    "foundations/figures",
    "foundations/code",
  ]),
  ...specimenLists("updated", [
    "foundations/colour",
    "foundations/day-and-night",
    "foundations/icons",
    "foundations/selection",
    "foundations/size",
    "foundations/spacing",
    "foundations/corners",
    "foundations/layout",
    "foundations/surfaces",
    "foundations/states",
    "foundations/focus",
    "motion/curves-and-timings",
  ]),
  ...catalogue("new", [
    "patterns/list",
    "patterns/record",
    "patterns/overview",
    "patterns/settings",
    "patterns/sign-in",
    "patterns/first-run",
    "patterns/no-results",
    "patterns/error",
    "patterns/document-check",
    "patterns/unsaved-changes",
    "patterns/review-agent-work",
  ]),
  ...dotMark("updated", ["library/glass-mark"]),
  // The long read: Reader and its block; Paged Reader's paper look and flow,
  // Page Grid's paper thumbnails, Sheet floating, Separator dotted.
  ...longRead("new", ["library/reader", "blocks/long-read"]),
  ...longRead("updated", ["library/sheet", "library/separator"]),
  // 3.10.0: Page Strip's pill, Paged Reader's turn buttons on the page,
  // Activity Calendar left to right.
  ...review310("updated", ["library/page-strip", "library/activity-calendar"]),
  // 3.11.0: one Catalogue for pieces and blocks, filtered by job, pack and
  // status; packs with one install each.
  ...filing("new", ["catalogue", "packs"]),
  // 3.14.0: Data Table's evenColumns.
  ...evenColumns("updated", ["library/data-table"]),
  // 3.14.2: Document Viewer on a narrow aside, Code Block's focus ring,
  // Project page's first view, Glass Mark at rest.
  ...pageFixes("updated", ["library/document-viewer", "library/code-block", "library/glass-mark"]),
  // 3.15.0: App Shell's sidebar look.
  ...sidebarLook("updated", ["library/app-shell"]),
  // 3.16.0: the large Command dialog; App Shell tooltips above the tab.
  ...shellRound2("updated", ["library/command"]),
  // 3.17.0: filled stars, UK calendar, Error State title, Chart focus, Paged
  // Reader's continuous view, Label in a disabled Field, menus on Escape,
  // App Shell's sidebar greys.
  ...finesse("updated", ["foundations/surfaces", "library/text", "library/button"]),
  // 3.20.0: solved tints.
  ...solvedTints("updated", ["foundations/colour", "library/badge"]),
  // 3.19.0: the Learning pack.
  ...learning("new", ["library/course-frame", "library/intro-card", "library/stat-row", "library/question", "library/exam-part", "library/section-reader", "library/word-card", "library/word-list", "library/forms-table", "library/course-outline", "library/flashcard", "blocks/chapter", "blocks/practice", "blocks/exam", "blocks/results", "blocks/verb-forms", "blocks/words", "blocks/word", "blocks/flashcards"]),
  // 3.21.0: Answer Field, Listen Player, Word Tiles; Practice's Language state.
  ...answers("new", ["library/answer-field", "library/listen-player", "library/word-tiles"]),
  ...answers("updated", ["blocks/practice"]),
  // 3.22.0: Timer; Section Reader, Intro Card, Forms Table, Word List,
  // Question and Exam Part from a real app's asks; Exam uses Timer.
  ...asks("new", ["library/timer"]),
  ...asks("updated", ["library/section-reader", "library/intro-card", "library/forms-table", "library/word-list", "library/question", "library/exam-part", "blocks/exam"]),
  // 3.23.0: Reading and Learning on one book page: Note, Scene, the book
  // type scale, every Learning piece and block, Long read on the lesson look.
  ...bookPage("new", ["library/note", "library/scene"]),
  ...bookPage("updated", ["library/intro-card", "library/section-reader", "library/reader", "library/prose", "library/question", "library/exam-part", "library/course-frame", "library/course-outline", "library/stat-row", "library/answer-field", "library/listen-player", "library/word-tiles", "library/word-list", "library/forms-table", "library/flashcard", "library/timer", "foundations/text", "blocks/chapter", "blocks/practice", "blocks/exam", "blocks/results", "blocks/verb-forms", "blocks/words", "blocks/word", "blocks/flashcards", "blocks/long-read"]),
  // 3.24.0: Editorial page grows a product home and How it works; Media
  // Slot and Screen Stage load lazily, Screen Stage has an empty window.
  ...productSite("updated", ["blocks/editorial-page", "library/media-slot", "library/screen-stage"]),
  ...sitePass("updated", ["library/rating", "library/calendar", "library/date-picker", "library/error-state", "library/chart", "library/label", "library/menu"]),
  // 3.25.0: Editorial page grows a services site (Services home, What we
  // can do, a stepped enquiry); Media Slot takes a caption.
  ...servicesSite("updated", ["blocks/editorial-page", "library/media-slot", "library/segmented-control"]),
  // 4.1.0: one signal per box (menus and popovers on their shadow, wells on
  // their fill, raised boxes on their edge), titles on the type ladder,
  // figures at the display weight.
  ...rollout("updated", ["library/sheet", "library/drawer", "library/popover", "library/menu", "library/hover-card", "library/toast", "library/peek-card", "library/text", "library/stat-row", "library/empty", "library/error-state", "library/inline-edit", "library/banner", "library/screen-stage", "library/attachment", "library/split-layout", "library/brand-sphere", "library/chart", "blocks/pricing"]),
  ...taste("updated", ["patterns/rules"]),
  ...fuller("updated", ["blocks/editorial-page", "library/screen-stage"]),
  ...looks("updated", ["blocks/editorial-page"]),
  ...widePage("updated", ["blocks/editorial-page", "library/screen-stage"]),
  // 4.9.0: the Glass Mark draws the new mark.
  ...newMark("updated", ["library/glass-mark"]),
  // 4.10.0: Button works, Data Table loads and fails, dialogs come from the
  // bottom on a phone, controls are 44 under a finger.
  ...states("updated", ["library/button", "library/data-table", "library/dialog", "library/alert-dialog", "library/select", "library/input"]),
  // 5.0.0: the surface and the kind of page decide how the pieces look.
  ...surfaces("new", ["library/page-column"]),
  ...surfaces("updated", ["library/card", "library/stat-card", "library/table", "library/data-table", "library/chart", "library/prose", "library/accordion", "library/page-header", "blocks/today", "blocks/agent-approval", "blocks/editorial-page"]),
  ...strain("updated", ["blocks/starter-list", "blocks/starter-overview", "blocks/starter-detail", "blocks/starter-settings"]),
  ...frames("updated", ["library/page-column", "library/command", "blocks/command-palette"]),
  ...moods("updated", ["library/course-frame", "library/intro-card", "library/reader", "library/section-reader", "library/question", "library/exam-part", "library/word-list", "library/course-outline", "library/forms-table", "library/flashcard", "library/answer-field", "library/word-tiles", "library/note", "library/prose", "library/stat-row"]),
  ...moods("updated", ["blocks/long-read", "blocks/chapter", "blocks/practice", "blocks/exam", "blocks/results", "blocks/word", "blocks/words", "blocks/verb-forms", "blocks/flashcards", "blocks/pricing", "blocks/site-nav", "blocks/sign-in", "blocks/questionnaire", "blocks/onboarding-checklist", "blocks/unsaved-changes"]),
  // 6.3.0: a lone point on an area shows, and Chapter says each thing once.
  ...words("updated", ["library/chart", "blocks/chapter"]),
  // 6.4.0: App Shell gains the list look.
  ...shellList("updated", ["library/app-shell"]),
  // 6.5.0: a page colour, and thumbs and hovers that hold under a brand.
  // 6.6.0: Inbox, Schedule and the screens on them; reviews, answers in the
  // row and charts that say their point.
  ...schoolDay("new", ["library/inbox", "library/schedule", "blocks/messages", "blocks/week"]),
  ...schoolDay("updated", ["library/diff", "library/notification-inbox", "library/chart", "library/inline-edit", "library/select", "library/app-shell", "library/data-table", "library/item", "library/card", "combinations/chart-card", "blocks/starter-overview", "blocks/starter-list", "blocks/starter-detail", "blocks/agent-approval", "blocks/starter-settings", "blocks/editorial-page"]),
  // 6.7.0: a lesson that is read aloud, and rows that can be marked.
  ...readAloud("new", ["library/read-along", "library/your-turn"]),
  ...readAloud("updated", ["library/word-list"]),
  // 6.8.0: short interface sounds.
  ...interfaceSounds("new", ["library/sounds"]),
  // 6.9.0: the Narrator, in the view for just listening.
  ...narrated("new", ["library/narrator"]),
  // 6.17.0: the player in separate pieces of glass, and the Narrator in chalk.
  ...chalked("updated", ["library/read-along-player", "library/narrator", "blocks/read-along-lesson"]),
  // 6.16.0: the floating nav and the clear top.
  ...glassed("new", ["library/glass-nav", "library/glass-top"]),
  // 6.10.0: the invoicing pieces and screens, and a phone's foot and Back.
  ...invoicing("new", ["library/invoice", "library/invoice-lines", "library/paper", "library/totals", "blocks/invoices", "blocks/invoice-page"]),
  // 6.15.0: a sheet over the sky, its bar of icons, and lines that fold.
  ...touchApps("new", ["library/day-line"]),
  ...touchApps("updated", ["library/app-shell", "library/data-table", "library/table", "library/toast", "library/stat-card", "library/item", "library/avatar", "library/checkbox", "library/description-list", "library/toggle-group", "library/button", "blocks/reconciliation", "blocks/starter-detail", "blocks/starter-overview", "blocks/starter-list", "blocks/messages", "blocks/week", "blocks/invoices"]),
  // 6.11.0: Intro Card, Scene and the screens they open.
  ...covers("updated", ["library/intro-card", "library/course-frame", "library/scene", "library/flashcard", "library/course-outline", "library/exam-part", "library/reader", "blocks/chapter", "blocks/long-read", "blocks/results", "blocks/flashcards", "blocks/today"]),
  // 6.12.0: Chat Test and the screen on it.
  ...chatted("new", ["library/chat-test", "library/chat-question", "blocks/chapter-test"]),
  // 6.13.0: half points, mark as you go, the app's own marking, a docked bar, an opening that fills the window.
  ...marking("updated", ["library/listen-player", "library/answer-field", "library/word-tiles", "library/intro-card", "library/toolbar", "library/course-frame"]),
  // 6.14.0: thirty-eight new pieces, and one more example on the pages of their relatives.
  ...drawn("new", ["library/job-tree", "library/activity-strip", "library/spending-limit", "library/call-card", "library/site-fill", "library/setup-view", "library/picture-questions", "library/opening-bar", "library/page-lines", "library/quick-question", "library/drop-note", "library/slide-to-confirm", "library/discount-code", "library/price-builder", "library/share-drip", "library/hand-fan", "library/picture-row", "library/lamp-table", "library/bay-window", "library/picture-ball", "library/curved-wall", "library/hanging-cloth", "library/paper-swallow", "library/radio-dial", "library/book-shelf", "library/folder-stack", "library/soaked-quotes", "library/sand-words", "library/work-pile", "library/coast-walk", "library/five-suns", "library/dropped-prints", "library/falling-pictures", "library/sky-hero", "library/sticker-foot", "library/letter-name", "library/feature-shows", "library/drawn-squares"]),
  ...drawn("updated", ["library/spinner", "library/prompt-box", "library/toast", "library/rating", "library/toggle", "library/copy-button", "library/kbd", "library/sounds", "library/listen-player", "library/calendar", "library/timeline", "library/command", "library/stepper", "library/context-menu", "library/sidebar", "library/avatar", "library/chart", "library/empty", "library/media-slot", "library/navigation-menu", "library/lightbox", "library/image-compare", "library/corner-fold", "library/stat-row", "library/prose", "library/halftone-field", "library/glass-mark", "library/carousel", "library/reader", "library/tabs", "library/theme-toggle", "blocks/agent-approval", "blocks/pricing", "blocks/site-nav"]),
  ...kept("updated", ["library/app-shell", "library/dialog", "library/alert-dialog", "library/sheet", "library/popover", "library/toast", "library/invoice-lines", "library/date-picker", "library/file-upload", "library/field", "library/form", "library/section-reader"]),
  ...pageColour("updated", ["get-started", "library/button", "library/bubble", "library/chart", "library/switch", "library/slider"]),
]


// A page's mark at a moment, or none. Pages are built ahead of time, where
// the day is not known, so a built page carries every mark of the current
// release and the browser drops one once its 30 days are over.
function markOf(page: string, now: number): Mark | undefined {
  const live = marks.filter(
    (mark) => mark.page === page && major(mark.release) === major(release) && now < Date.parse(`${mark.date}T00:00:00Z`) + span
  )
  return live.find((mark) => mark.kind === "new") ?? live.find((mark) => mark.kind === "updated")
}

export { markOf }
export type { Mark }
