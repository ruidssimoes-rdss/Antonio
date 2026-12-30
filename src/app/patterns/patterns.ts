import { tasteMarkdown } from "./taste"

// Patterns: how António's pieces become a screen that holds up. A block is
// a screen you install; a pattern is how to arrange one so it holds up: a
// block, the rules behind it, and a prompt. Here: the rules (each with a
// check a review, or an agent, can answer pass or fail), the checklist, and
// the patterns themselves, grouped as Screens, States and Flows, with
// numbered notes pinned on the screen and tied to the rules.
// One source for the section (/patterns, /patterns/rules,
// /patterns/<slug>), its Markdown (/patterns.md, /patterns/rules.md,
// /patterns/<slug>.md) and /llms.txt. The rules are written out in full only
// at /patterns/rules and /patterns/rules.md; every other place links there.

type Rule = {
  number: number
  title: string
  // The rule, a few plain sentences.
  rule: string
  // What to check, with the number: it passes or it fails.
  check: string
}

const rules: Rule[] = [
  {
    number: 1,
    title: "One job per screen",
    rule: "Name the screen's job in one line before building it, such as \"chase what is unpaid today\" or \"approve this payout\". What serves that job comes first and stays in view; everything else is demoted, folded or moved.",
    check: "The job fits in one line, and the first thing on the screen (under the top row, when there is one) serves it.",
  },
  {
    number: 2,
    title: "One primary action, at most two others",
    rule: "The top row holds one primary action and at most two secondary ones; the rest go in More. Destructive actions always go in More. That primary action is the one filled button in the whole view: a button in a row, a card or a section is quieter.",
    check: "1 primary, 2 secondary at most, 0 destructive actions outside More; 1 filled button in view.",
  },
  {
    number: 3,
    title: "At most two bands before the content",
    rule: "Between the top row and the first row of content sit at most two bands. A band is a strip across the panel, such as a warning, a row of metrics or the controls row.",
    check: "2 bands at most; at 1440px by 900px, the first row of content starts in the top half of the panel.",
  },
  {
    number: 4,
    title: "Sections, not boxes",
    rule: "Inside the app panel, sections sit on thin rules, not inside bordered boxes. A plain Card there is already a section, so leave its look out. Keep one framed surface per column of the panel, usually the table, and never put a box inside a box.",
    check: "1 framed surface at most per column of the panel, and 0 boxes inside a box.",
  },
  {
    number: 5,
    title: "Metrics earn their place",
    rule: "Add a metric card only when its number changes a decision on this screen, and never repeat a figure the table's totals already show. On a record, the totals row is the metric. A row of metrics is a band (rule 3): when a warning needs the space, the warning wins. Metric rows follow the panel's width, not the window's.",
    check: "4 metric cards at most on a list, 0 that repeat a total, 0 on a record with a totals row.",
  },
  {
    number: 6,
    title: "One colour column per table",
    rule: "A table has one column of status colour at most: the one people act on. Other states read as plain text in the quiet grey, or in Badge's neutral tone. Amber and red are kept for what needs action now, and nothing else on the screen uses them. Outside a table it is the same: a Badge marks what someone has to notice, never the usual case.",
    check: "1 status colour column at most; amber and red only on what needs action now.",
  },
  {
    number: 7,
    title: "One problem, one place",
    rule: "Show a problem where it is fixed (the attention total, the row), plus one short pointer near the top at most. Never repeat the same message in three places. The action that fixes it sits with it: on the warning it answers, or in the bulk bar for the selected rows, not in the top row.",
    check: "Each problem appears in 1 place plus 1 pointer at most, and its action sits on that pointer or in the bulk bar, never in the top row.",
  },
  {
    number: 8,
    title: "Columns fit the panel",
    rule: "Order the columns by priority: who or what the row is, the figure the job is about, the one status, then the rest. Money and the job's figure are never hidden. Show seven columns at most and keep the rest under Columns (`defaultHidden`). When people bring them back, the first column stays pinned while the rest scroll (`pinFirst`), with an edge that shows there is more. When a document opens in the aside, the table narrows to who the row is and the job's figure (`focusColumns`). The aside is App Shell's panel docked to the right of the content, 360px wide by default. A row that opens something opens from anywhere on it (`onRowClick`), not from a View button at its end.",
    check: "At 1440px with the aside closed: 7 columns at most and no sideways scroll. With every column shown: the first column stays in view. When the screen opens a document in the aside: 2 columns remain.",
  },
  {
    number: 9,
    title: "Long lists fold",
    rule: "Over 50 rows, paginate the list, or group it with only the current group open. Totals stay at the foot of what is shown. When people expand everything anyway, the column titles and totals stay pinned while the rows scroll (`pinHead`).",
    check: "Over 50 rows: paginated, or 1 group open; titles and totals stay in view while rows scroll.",
  },
  {
    number: 10,
    title: "Edit in one place",
    rule: "Do not put an edit control in every row. Row edits happen in the aside or on the focused row. A column shows its values as plain text, and a cell with no value is left blank. A checklist is the exception: where ticking is the job, the tick is the value, and what is still open says why in a word or two beside it.",
    check: "0 edit controls repeated down a column, except ticks in a checklist, and 0 dashes or placeholders in cells with no value.",
  },
  {
    number: 11,
    title: "Records read top to bottom by use",
    rule: "A record leads with what is being decided (the lines, the figure to approve), followed by its facts, then history and notes. Facts use the panel's full width rather than sitting in a narrow column with empty space beside them.",
    check: "From the top: what is being decided, then the facts, then history and notes; the facts span the panel's width.",
  },
  {
    number: 12,
    title: "Build it twice",
    rule: "Check every screen with its demo data and its worst-case data: the longest names, the most rows, every status at once, empty, loading and error, the narrowest panel, and both Day and Night. A screen that only works with demo data is not done.",
    check: "Tested with text 2.5 times longer, the most rows, empty, loading and error states, at 1440px, 1024px and 390px, in Day and Night.",
  },
  {
    number: 13,
    title: "One page skeleton",
    rule: "Every screen in an app is laid out the same way, so nothing moves between pages. Every page has the Page Header top row, and content starts under it. The breadcrumb names the page, so the panel never repeats that name: a large line there says something the breadcrumb does not, such as \"11 students, 2 waiting for a day\" (rule 39). The top row holds only the page's buttons, at its end. One gutter on every page, 5% of the window (24px to 96px), never extra padding of a page's own. Sections sit 40px apart, each headed 13px medium with its quiet line 4px under. Reading text sits in one 600px column, centred in the page. A preview or stage takes the content's full width with 12px corners; a piece page has one stage that fills the panel's height, showing one demo at a time, picked in the top row. Index pages use one card everywhere: a hairline frame 4px round a dashed well that holds the item itself (never an icon in a grey box), its name and one muted line under it. The one exception is a welcome screen, such as an app's first run: it may fill the panel with a Split Layout and no top row.",
    check: "Opened one after another, any two pages keep the top row, the first line, the left edge and the gap between sections in the same place.",
  },
]

// A rule's anchor on the Rules page, from its title: #columns-fit-the-panel.
function ruleAnchor(rule: Pick<Rule, "title">) {
  return rule.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

// Links made before 7 Dec 2026 used #rule-<n> with the old 13 numbers: the
// old number of each rule, read by the Rules page to pick the right one.
const legacyNumbers: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 8, 10: 9, 11: 10, 12: 11, 13: 12 }

// The rule every pattern is tested against before it ships.
const buildTwice = 12

// The checklist at the top of the Rules page and of the agent skill.
const checklist: string[] = [
  "Name the screen's job in one line (rule 1), pick its mood, and say what leads (rule 39).",
  "Choose the frame by the number of places. One to five: the picture is the page, with Glass Nav over it (rules 42 and 49). More, or tables worked through all day: App Shell, from the closest pattern and the starter it names (`starter-list`, `starter-detail`, `starter-settings`, `starter-overview`).",
  "In App Shell or a column, say what kind of page it is once, with its container (App Shell, Reading Column, Site Column or Focused Column), then write plain pieces: no looks, sizes or gaps of your own. A Card in the panel is a section on a thin rule (rule 4).",
  "Lay every page out on one skeleton: the top row on every page, the page's name only in the breadcrumb, only buttons in the top row, one gutter, sections 40px apart (rule 13).",
  "Stick to the limits: 1 primary action and 2 others, 2 bands before the content, 4 metrics, 1 colour column, 7 columns, and 1 group open past 50 rows (rules 2 to 9).",
  "Build it twice: test with worst-case data, phone width, and Day and Night (rule 12), then check every rule on this page.",
  "Cut once more before showing it: take out every line, box and number nobody would miss (rules 5 and 29).",
  "Look at it: draw the screen at five sizes in Day and Night (`npx antonio-ui look <address>`), answer the eleven questions from the picture, fix what you see and draw it again (rule 40).",
]

type WorkedScreen = {
  slug: string
  name: string
  // The screen's job, in one line (rule 1).
  job: string
}

const workedScreens: WorkedScreen[] = [
  { slug: "heavy-list", name: "Heavy list", job: "Chase what is unpaid today." },
  { slug: "heavy-record", name: "Heavy record", job: "Approve this payout." },
]


// A pattern: one screen live in a frame. A worked screen (built twice,
// before the rules and after) or a block, held on one of its states.
type PatternGroup = "Screens" | "States" | "Flows"

const patternGroups: PatternGroup[] = ["Screens", "States", "Flows"]

// What each group holds, in one line under its name.
const patternGroupLines: Record<PatternGroup, string> = {
  Screens: "The screens most apps are made of.",
  States: "What a screen shows when nothing exists yet, nothing matches or loading fails. All three come from one block, Empty states.",
  Flows: "Moments where people check, change or approve work.",
}

// The schematic on the pattern's overview tile.
type Sketch = "list" | "record" | "overview" | "settings" | "sign-in" | "empty" | "filtered" | "error" | "document" | "unsaved" | "agent"

type Stage = { kind: "worked"; slug: string } | { kind: "block"; slug: string; state?: string }

// A note pinned on the screen. Its pin finds the element whose own text is
// `target`, so it follows the screen at any width; with no such element in
// view, the pin hides and the note stays. `rules` is empty when no rule
// covers the choice.
type Note = { rules: number[]; text: string; target: string }

// A build step in the prompt, with the rules it follows.
type Step = { rules: number[]; text: string }

// How the screen looks while it loads, with nothing in it, when it fails.
type PatternState = { name: string; text: string }

type Pattern = {
  slug: string
  name: string
  group: PatternGroup
  sketch: Sketch
  // The tile's caption and the page's line: two lines at most.
  caption: string
  // The screen's job, in one line (rule 1).
  job: string
  stage: Stage
  // The block to start from, added with the installer.
  start: string
  // The pieces it is made of, as Library slugs.
  pieces: string[]
  // What the screen shows, in plain words: one item, its fields and the
  // values that change how it looks. The block's source has the rest.
  data: string
  states: PatternState[]
  // How the screen reads below 768px, and with a keyboard or a screen
  // reader, when the block's source does not already say (worked screens).
  phone?: string
  access?: string
  notes: Note[]
  // The prompt's build steps, when the notes describe changes from Before
  // (List and Record): direct instructions for an agent starting fresh.
  // Without them, the prompt uses the notes.
  prompt?: Step[]
  // What to test it with before it ships (rule 12).
  test: string[]
}

const patterns: Pattern[] = [
  {
    slug: "list",
    name: "List",
    group: "Screens",
    sketch: "list",
    caption: "A long table people work through, with one warning above it and one colour column.",
    job: "Chase what is unpaid today.",
    stage: { kind: "worked", slug: "heavy-list" },
    start: "starter-list",
    pieces: ["data-table", "filter-bar", "page-header", "alert", "badge"],
    data: "One row per booking: student, date and time, status (Confirmed, Pending, Cancelled, No-show, Waitlist or Refunded), balance due, payment (Paid, Part-paid, Unpaid or Refunded), lesson, school, booking number, instructor, price and source. Rows group by day; money in euros.",
    states: [
      { name: "Loading", text: "The top row and the controls row stay; Skeleton rows stand in for the table, at its row height." },
      { name: "Empty", text: "No bookings yet: the First run pattern, in place of the table." },
      { name: "No results", text: "A filter finds nothing: the No results pattern, with the filters still in view." },
      { name: "Error", text: "The bookings fail to load: the Error pattern, in place of the table." },
    ],
    notes: [
      { rules: [2], text: "Five top-row actions became New booking, Export and More.", target: "New booking" },
      { rules: [3, 5], text: "The four metric cards are gone: they described the week, not today's work. The first row now starts in the top half.", target: "23 bookings unpaid for more than 7 days" },
      { rules: [7], text: "Send reminders sits on the warning it answers, and in the bulk bar for selected rows.", target: "Send reminders" },
      { rules: [6], text: "Payment is the one colour column, because unpaid is the job: Unpaid red, Part-paid amber. Status and Lesson read as plain text.", target: "Payment" },
      { rules: [8], text: "11 columns became 7. The rest wait under Columns, and the student stays pinned when they come back.", target: "Columns" },
      { rules: [9], text: "Days run oldest first and only the oldest is open. The column titles and the Outstanding total stay in view while rows scroll.", target: "Tue 1 Dec" },
    ],
    phone: "Below 768px each row becomes a list item (`phoneRow`): the student as its title, the date and the balance due under it, the payment badge at its end. The filters fold into one Filters button, and the bulk bar floats at the foot of the screen as on every width.",
    access: "Each row's checkbox is reached with Tab and toggled with Space, its label naming the student; the Action Bar announces how many rows are picked, and Escape in it clears them. After a bulk action, clear the selection and move focus to the table's select all checkbox, and announce what happened (\"Reminders sent to 12 students\").",
    prompt: [
      { rules: [2], text: "Top row: New booking (primary), Export, and More for the rest." },
      { rules: [3, 5], text: "No metric cards. Under the top row: one warning, \"23 bookings unpaid for more than 7 days\", with the line \"Reminders went out on Mon 30 Nov.\", then the controls row. The first row starts in the top half of the panel." },
      { rules: [7], text: "Send reminders sits on that warning, and in the bulk bar when rows are selected." },
      { rules: [3], text: "The controls row (`toolbar=\"columns\"`): Columns at its start; at its end the list's own search (an expandable Search Input) and a Filter Bar over Status, Payment, School and Instructor, opening on Payment: Unpaid and Payment: Part-paid." },
      { rules: [6], text: "Payment is the one colour column, because unpaid is the job: Unpaid red, Part-paid amber, Paid and Refunded in Badge's neutral tone. Status and Lesson are plain text." },
      { rules: [8], text: "Show 7 columns: student, date, balance, payment, status, lesson, school. Booking number, instructor, price and source wait under Columns (`defaultHidden`), with the student pinned (`pinFirst`). A blank balance stays blank. There is no aside on this screen: nothing opens beside the table." },
      { rules: [9], text: "Group rows by day, oldest first, with only the oldest day open: the oldest debts are chased first. One total at the foot, Outstanding: the balance due across every row shown. Column titles and that total stay pinned while rows scroll (`pinHead`)." },
    ],
    test: ["Names 2.5 times longer", "340 rows over 10 days", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "record",
    name: "Record",
    group: "Screens",
    sketch: "record",
    caption: "One item in full: what needs deciding first, then its details, then its history.",
    job: "Approve this payout.",
    stage: { kind: "worked", slug: "heavy-record" },
    start: "starter-detail",
    pieces: ["data-table", "page-header", "badge", "inspector", "document-viewer"],
    data: "One payout to a school: its lines (date, booking, student, lesson, gross, fee, refund, adjustment and net, in euros), the facts (school, period, bank account, the day it pays), the history of what happened to it, notes, and the statement it is checked against.",
    states: [
      { name: "Loading", text: "The top row stays; Skeleton lines stand in for the lines table and the facts." },
      { name: "Empty", text: "A payout with no lines: say so in the table's place, with Approve payout turned off." },
      { name: "Error", text: "The payout fails to load: the Error pattern, in place of the record." },
    ],
    notes: [
      { rules: [11], text: "The lines come first, then the facts, then history and notes.", target: "46 lessons" },
      { rules: [2], text: "Six actions became Approve payout, Download statement and More. Delete draft lives in More.", target: "Approve payout" },
      { rules: [7], text: "The €50.00 difference shows once, beside the lines, and nowhere else.", target: "€50.00 off the statement" },
      { rules: [10], text: "No edit control in every row. The two adjustments read as plain figures.", target: "Adjusted" },
      { rules: [5, 9], text: "The totals row is the metric, and it stays in view while the lines scroll.", target: "Lines" },
    ],
    phone: "Below 768px the lines become a list (`phoneRow`): the student as the title, the date under it, the net at the end; the totals stay at the foot. Below 1024px the statement opens as a Sheet instead of the aside.",
    access: "The statement's toggle is a button that says whether it is open; Escape inside the aside closes it and focus goes back to the toggle. Approve payout says what it approves (\"Approve payout of €4,212.50\") to screen readers.",
    prompt: [
      { rules: [11], text: "Lead with the lines, then the facts across the panel's width, then history and notes." },
      { rules: [2], text: "Top row: Approve payout (primary), Download statement, and More. Delete draft goes in More." },
      { rules: [7], text: "Show the difference against the statement once, beside the lines (\"€50.00 off the statement\"), and nowhere else." },
      { rules: [10], text: "No edit control in any row. Show adjustments as plain figures." },
      { rules: [5, 9], text: "No metric cards: the totals row is the metric, pinned while the lines scroll (`pinHead`)." },
      { rules: [8], text: "The statement opens in the aside on demand, at half width; the lines narrow to who and the net (`focusColumns`)." },
    ],
    test: ["46 lines and more", "Names 2.5 times longer", "The statement open beside the lines", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "overview",
    name: "Overview",
    group: "Screens",
    sketch: "overview",
    caption: "A few key numbers, a chart of the one picked, who is waiting, and today.",
    job: "See how the work moved this month.",
    stage: { kind: "block", slug: "starter-overview" },
    start: "starter-overview",
    pieces: ["stat-card", "chart", "table", "page-header", "badge"],
    data: "Four metrics, each a label, a figure for the period and its change up or down; a figure per day for the picked metric; the people waiting for an answer, each a name and what they ask; today's lessons, each an hour, a student, a beach and a status.",
    states: [
      { name: "Loading", text: "The metric tabs keep their size with Skeleton figures; the chart and the table show Skeleton in their place." },
      { name: "Empty", text: "A period with no data: the figures read 0, and the chart says there is nothing for this period." },
      { name: "Error", text: "The numbers fail to load: an Error State in the chart's place, with Try again." },
    ],
    notes: [
      { rules: [2], text: "One action in the top row.", target: "New booking" },
      { rules: [5], text: "Four metrics, each one a tab. The chosen one is a state, not a card.", target: "Lessons taught" },
      { rules: [4, 29], text: "The chart sits in a section on a thin rule, and its title is what it found.", target: "Lessons a day, last 30 days" },
      { rules: [4, 6], text: "The table keeps its frame, and Status is its one colour column.", target: "Status" },
    ],
    test: ["Metrics with 7 digits", "A period with no data", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "settings",
    name: "Settings",
    group: "Screens",
    sketch: "settings",
    caption: "One row per choice in a 400px column, each changed where it stands.",
    job: "Change how the workspace works.",
    stage: { kind: "block", slug: "starter-settings" },
    start: "starter-settings",
    pieces: ["field", "inline-edit", "select", "switch", "card", "alert-dialog"],
    data: "Sections (Basics, Bad weather, Money), each a title and its rows: the setting's name, its value (words, one of a list, or on and off) and one line only where the name is not enough. Last, the one thing that cannot be undone.",
    states: [
      { name: "Loading", text: "Titles and names show; a Skeleton stands in for each value until it arrives." },
      { name: "Saving", text: "The row that changed saves by itself and shows a Spinner in its value; the others stay usable." },
      { name: "Error", text: "The value stays open with what was typed and its message under it." },
    ],
    notes: [
      { rules: [2], text: "Each row saves by itself, so there is no form and no Save button.", target: "Contact email" },
      { rules: [4], text: "Sections are a title and more room, rows a thin rule.", target: "Bad weather" },
      { rules: [], text: "A line of explanation only where the name leaves a question.", target: "Students say yes before anything moves." },
      { rules: [], text: "What cannot be undone sits last and asks first.", target: "Close Maré" },
    ],
    test: ["12 sections", "Labels 2.5 times longer", "An error on a field", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "sign-in",
    name: "Sign in",
    group: "Screens",
    sketch: "sign-in",
    caption: "The entry screen before the app: one form and nothing around it.",
    job: "Get in.",
    stage: { kind: "block", slug: "sign-in", state: "sign-in" },
    start: "sign-in",
    pieces: ["field", "input-group", "password-input", "button", "link"],
    data: "The app's name and one line on what it is for; an email and a password; the screen's three states: sign in, sign up and reset password.",
    states: [
      { name: "Signing in", text: "Sign in shows a Spinner and the fields stay filled." },
      { name: "Error", text: "A wrong email or password: one message under the field it is about, never a banner as well." },
    ],
    notes: [
      { rules: [1], text: "One line says what the app is for. Nothing else competes with the form.", target: "Lessons, schools and bookings in one place." },
      { rules: [2], text: "Sign in is the one primary action. Emailing a sign in link is the other way in, and it is quieter.", target: "Sign in" },
    ],
    test: ["A wrong password", "A long email address", "A 1440px window and a 1024px window", "A 390px phone", "Day and Night"],
  },
  {
    slug: "first-run",
    name: "First run",
    group: "States",
    sketch: "empty",
    caption: "Before anything exists: say what belongs here and how to add the first item.",
    job: "Get the first booking in.",
    stage: { kind: "block", slug: "empty-states", state: "first-run" },
    start: "empty-states",
    pieces: ["empty", "button", "page-header"],
    data: "What is missing (bookings), one line on what fills it, and the one action that adds the first item.",
    states: [
      { name: "Loading", text: "Until the app knows the list is empty, show the list's Skeleton, never this state." },
    ],
    notes: [
      { rules: [], text: "The title names what is missing, the line says what fills it.", target: "No bookings yet" },
      { rules: [2], text: "One action that moves it on.", target: "Open a lesson slot" },
      { rules: [], text: "The page around it stays, top row included.", target: "New booking" },
    ],
    test: ["A message 2.5 times longer", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "no-results",
    name: "No results",
    group: "States",
    sketch: "filtered",
    caption: "After a filter finds nothing: keep the filters in view and offer to clear them.",
    job: "Get back to the bookings.",
    stage: { kind: "block", slug: "empty-states", state: "no-results" },
    start: "empty-states",
    pieces: ["empty", "filter-bar", "button"],
    data: "The filters and search in use, and the count of items they hide.",
    states: [
      { name: "Loading", text: "While a new filter runs, the rows keep their place under a quiet Spinner; this state shows only once the answer is none." },
    ],
    notes: [
      { rules: [7], text: "The filters stay in view, so the cause shows where it is fixed.", target: "Add filter" },
      { rules: [], text: "Say that nothing matches, not that nothing exists.", target: "No booking matches" },
      { rules: [2], text: "One way out: clear the filters.", target: "Clear filters" },
    ],
    test: ["6 filters at once", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "error",
    name: "Error",
    group: "States",
    sketch: "error",
    caption: "When loading fails: say what happened and offer one way out.",
    job: "Get the bookings back.",
    stage: { kind: "block", slug: "empty-states", state: "error" },
    start: "empty-states",
    pieces: ["error-state", "spinner", "button"],
    data: "What failed to load, what happened in plain words, and whether anything was lost.",
    states: [
      { name: "Trying again", text: "Try again shows a Spinner and the words \"Trying again\", then the content or the same error." },
    ],
    notes: [
      { rules: [7], text: "The problem shows once, where the content would be.", target: "Bookings could not load" },
      { rules: [], text: "Say what happened and that nothing was lost.", target: "The booking service did not answer. Nothing was lost." },
      { rules: [2], text: "One way out.", target: "Try again" },
    ],
    test: ["A message 2.5 times longer", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "document-check",
    name: "Document check",
    group: "Flows",
    sketch: "document",
    caption: "Lines checked one by one against a document open beside them.",
    job: "Approve this bill once every difference is explained.",
    stage: { kind: "block", slug: "reconciliation" },
    start: "reconciliation",
    pieces: ["table", "document-viewer", "diff", "badge", "button"],
    data: "One bill: its lines, each an item with what was received (quantity and price, or none) and what was invoiced; where each line sits on the document's pages; and each difference's outcome (open, accepted or queried).",
    states: [
      { name: "Loading", text: "The lines show Skeleton rows; the document shows a Skeleton page." },
      { name: "Nothing to explain", text: "Every line matches: no colour in Check, and Approve bill is ready." },
      { name: "Error", text: "The document fails to load: an Error State in the aside, and the lines stay usable." },
    ],
    notes: [
      { rules: [2], text: "Approve waits until nothing is left to explain.", target: "Approve bill" },
      { rules: [6], text: "Check is the one colour column: only lines that differ take colour.", target: "Check" },
      { rules: [7], text: "The amount still open shows once, in the totals.", target: "Left to explain" },
      { rules: [8], text: "The document opens beside the lines, in a half-width aside.", target: "Invoice AP-2026-118" },
      { rules: [10], text: "Each difference is settled in one place, one at a time.", target: "Accept invoice figure" },
    ],
    test: ["A 40-line bill", "A document of 12 pages", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "unsaved-changes",
    name: "Unsaved changes",
    group: "Flows",
    sketch: "unsaved",
    caption: "Edits held in one bar, old beside new, until they are saved or reset.",
    job: "Change a booking without losing track.",
    stage: { kind: "block", slug: "unsaved-changes", state: "edited" },
    start: "unsaved-changes",
    pieces: ["field", "select", "switch", "button", "diff", "action-bar"],
    data: "One booking as saved and as edited: student, email, lesson, date, time, instructor, price, board hire and notes. A change is any field that differs from the saved value.",
    states: [
      { name: "Saving", text: "Save shows a Spinner; the bar stays until the save lands." },
      { name: "Error", text: "A save that fails keeps every change in the bar and says why, with Save ready to try again." },
    ],
    notes: [
      { rules: [7], text: "One bar counts the changes and lists each one, old beside new.", target: "4 unsaved changes" },
      { rules: [2], text: "Save shows only once something changed.", target: "Save" },
      { rules: [4], text: "The form's sections sit on headings, not in boxes.", target: "Lesson" },
    ],
    test: ["20 changes at once", "A field changed back", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "review-agent-work",
    name: "Review agent work",
    group: "Flows",
    sketch: "agent",
    caption: "What the assistant did, how it knows, and the one thing left to decide.",
    job: "Settle what the assistant could not.",
    stage: { kind: "block", slug: "agent-approval", state: "waiting" },
    start: "agent-approval",
    pieces: ["trace", "item", "diff", "button", "hold-to-confirm", "prompt-box"],
    data: "What was asked; the steps taken, each with what it found; the answer in two or three sentences; every change as a row, old beside new; and what is still open, with its ways out and whether each can be undone.",
    states: [
      { name: "Working", text: "The steps land one at a time, each with its finding, and there is no answer yet." },
      { name: "Nothing left", text: "Every row is a change that is made; none carries buttons." },
      { name: "Error", text: "The step that failed says what failed and the rest stays as it was." },
    ],
    notes: [
      { rules: [], text: "Each step carries what it found, so nobody has to open it to believe it.", target: "8 said yes" },
      { rules: [1], text: "The answer is in words, over the list.", target: "Leonor can't do Friday. She has already paid." },
      { rules: [2], text: "Only the row still open has buttons, one of them primary.", target: "Offer Saturday" },
      { rules: [], text: "What cannot be undone asks for a hold.", target: "Hold to refund €90" },
    ],
    test: ["20 changes", "Two rows still open", "A 1440px panel and a 1024px panel", "A 390px phone", "Day and Night"],
  },
]

function getPattern(slug: string) {
  return patterns.find((pattern) => pattern.slug === slug)
}

const ruleOf = (number: number) => rules.find((rule) => rule.number === number)
const unique = (numbers: number[]) => [...new Set(numbers)].sort((a, b) => a - b)

// The rules a pattern follows, in order: its notes' and build steps', and
// Build it twice, which every pattern is tested against.
function patternRules(pattern: Pattern) {
  return unique([...[...pattern.notes, ...(pattern.prompt ?? [])].flatMap((item) => item.rules), buildTwice])
}

// The patterns that follow a rule.
function patternsFor(rule: number) {
  return patterns.filter((pattern) => patternRules(pattern).includes(rule))
}

// A test item inside a sentence: its first letter lowercased, except for
// names that keep their capitals (Day and Night).
function inSentence(line: string) {
  return /^(Day|Night)\b/.test(line) ? line : `${line.charAt(0).toLowerCase()}${line.slice(1)}`
}

const cites = (numbers: number[]) => (numbers.length === 0 ? "" : ` (rule${numbers.length > 1 ? "s" : ""} ${numbers.join(", ")})`)

// Copy prompt: a full spec for an agent starting fresh. The job, the block
// to start from (whose source the agent reads), the data, the build steps,
// every state, then the checks pasted in, so nothing waits on another page.
// startName is the block's name, from the Blocks list.
function patternPrompt(pattern: Pattern, siteUrl: string, startName: string) {
  const numbers = unique([1, ...patternRules(pattern)])
  return [
    `Build the ${pattern.name} pattern with António.`,
    "",
    `Job: ${pattern.job}`,
    `Start from the ${startName} block: npx antonio-ui add ${pattern.start}. Read its source before you change it: it already sets up the pieces and their props. Change the data and the copy, not the pieces.`,
    "",
    `Data: ${pattern.data}`,
    "",
    "Build:",
    ...(pattern.prompt ?? pattern.notes).map((step) => `- ${step.text}${cites(step.rules)}`),
    "",
    "States:",
    ...pattern.states.map(({ name, text }) => `- ${name}: ${text}`),
    "",
    ...(pattern.phone ? [`Phone: ${pattern.phone}`, ""] : []),
    ...(pattern.access ? [`Keyboard and screen readers: ${pattern.access}`, ""] : []),
    "Checks, each must pass before you finish:",
    ...numbers
      .map(ruleOf)
      .filter((rule): rule is Rule => Boolean(rule))
      .map(({ number, title, check }) =>
        number === buildTwice
          ? `- Rule ${number}, ${title}: ${check} For this screen: ${pattern.test.map(inSentence).join("; ")}.`
          : `- Rule ${number}, ${title}: ${check}`
      ),
    "",
    `The pattern in full: ${siteUrl}/patterns/${pattern.slug}.md. Every rule: ${siteUrl}/patterns/rules.md`,
  ].join("\n")
}

// What the prompt on a pattern's page asks for, after where to start: the
// three limits that screen breaks first.
const limits: Record<string, { ask: string; lines: string[] }> = {
  list: { ask: "a list screen", lines: ["One main action, two others at most.", "One warning, then the rows.", "One column of colour. Seven columns at most."] },
  record: { ask: "a record screen", lines: ["Open with what is being decided, then the facts, then the history.", "One main action, two others at most.", "Each problem shows once."] },
  overview: { ask: "an overview screen", lines: ["One headline number, four at most.", "One chart, about the same period.", "Colour only on what needs action now."] },
  settings: { ask: "a settings screen", lines: ["Sections sit on thin rules, not in boxes.", "Save stays in reach, in the top row.", "Each choice says what it does in one line."] },
  "sign-in": { ask: "a sign in screen", lines: ["One way in first, the others under it.", "An error says what to do, beside its field.", "Nothing else on the page."] },
  "first-run": { ask: "a first run screen", lines: ["Say what will be here.", "One action that makes the first one.", "Keep the page's frame, so nothing jumps later."] },
  "no-results": { ask: "a no results state", lines: ["Say what was looked for.", "One way out: clear the filters.", "Keep the filters on screen."] },
  error: { ask: "an error state", lines: ["Say what happened, and whether anything was lost.", "One way out: try again.", "Show it once, where the content would be."] },
  "document-check": { ask: "a document check screen", lines: ["The document opens beside its lines.", "Only the lines that differ take colour.", "Approve waits until every difference is settled."] },
  "unsaved-changes": { ask: "an unsaved changes flow", lines: ["One bar counts the changes, old beside new.", "Save shows only once something changed.", "A save that fails keeps every change."] },
  "review-agent-work": { ask: "a screen to review an agent's work", lines: ["Show what would change, old beside new.", "One status on each card, one main action.", "What cannot be undone asks for a hold."] },
}

// The short prompt: six lines a person can read before they paste it. The
// whole brief is the pattern's .md page, which the last line names.
function promptLines(pattern: Pattern, siteUrl: string) {
  const { ask, lines } = limits[pattern.slug] ?? { ask: `the ${pattern.name} screen`, lines: [] }
  return [
    `Build ${ask} with António.`,
    `Start from ${pattern.start}. Change the data and the words, not the pieces.`,
    ...lines,
    `When it is done, check it against ${siteUrl.replace("https://www.", "")}/patterns/${pattern.slug}.md`,
  ]
}

// /patterns/<slug>.md. nameOf gives a block's name from its slug.
function patternMarkdown(slug: string, siteUrl: string, nameOf: (block: string) => string) {
  if (slug === "rules") return rulesMarkdown(siteUrl)
  const pattern = getPattern(slug)
  if (!pattern) return undefined
  const startName = nameOf(pattern.start)
  return `# ${pattern.name}

${pattern.caption}

Group: ${pattern.group}.

Job: ${pattern.job}

## Start from

The [${startName}](${siteUrl}/blocks/${pattern.start}.md) block:

\`\`\`sh
npx antonio-ui add ${pattern.start}
\`\`\`

Pieces: ${pattern.pieces.map((piece) => `[${piece}](${siteUrl}/library/${piece}.md)`).join(", ")}.

## What it does, and why

${pattern.notes.map((note, index) => `${index + 1}. ${note.text}${cites(note.rules)}`).join("\n")}

## Test it with

${pattern.test.map((line) => `- ${line}`).join("\n")}

## Prompt for your agent

\`\`\`text
${patternPrompt(pattern, siteUrl, startName)}
\`\`\`

Rules: ${siteUrl}/patterns/rules.md. Page: ${siteUrl}/patterns/${pattern.slug}
`
}

// /patterns/rules.md: the one place the rules are written out in full, the
// screen rules and then the taste rules (taste.ts).
function rulesMarkdown(siteUrl: string) {
  return `# Rules

How much a screen can carry, where each piece goes, and how it is set. Every piece works on its own; a screen breaks when it carries too many of them at the same weight. Each rule has a check that passes or fails. Page: ${siteUrl}/patterns/rules

## Before you build a screen

${checklist.map((step, index) => `${index + 1}. ${step}`).join("\n")}

## The rules

${rules
  .map(({ number, title, rule, check }) => {
    const usedIn = patternsFor(number).map(({ slug, name }) => `[${name}](${siteUrl}/patterns/${slug}.md)`)
    return `### ${number}. ${title}\n\n${rule}\n\nCheck: ${check}${usedIn.length > 0 ? `\n\nIn: ${usedIn.join(", ")}.` : ""}`
  })
  .join("\n\n")}

${tasteMarkdown(2)}
`
}

function patternsMarkdown(siteUrl: string) {
  return `# Patterns

A block is a screen you install. A pattern is how to arrange one so it holds up: a block, the rules behind it, and a prompt for your agent. Page: ${siteUrl}/patterns

The ${rules.length} rules, each with a check that passes or fails, and the checklist to work through before you build a screen: ${siteUrl}/patterns/rules.md

## Patterns

${patternGroups
  .map(
    (group) =>
      `### ${group}\n\n${patternGroupLines[group]}\n\n${patterns
        .filter((pattern) => pattern.group === group)
        .map((pattern) => `- [${pattern.name}](${siteUrl}/patterns/${pattern.slug}.md): ${pattern.caption}`)
        .join("\n")}`
  )
  .join("\n\n")}
`
}

export {
  buildTwice,
  legacyNumbers,
  ruleAnchor,
  checklist,
  getPattern,
  patternGroupLines,
  patternGroups,
  patternMarkdown,
  patternPrompt,
  promptLines,
  patternRules,
  patterns,
  patternsFor,
  patternsMarkdown,
  rules,
  rulesMarkdown,
  workedScreens,
}
export type { Note, Pattern, PatternGroup, PatternState, Rule, Sketch, Stage, Step, WorkedScreen }
