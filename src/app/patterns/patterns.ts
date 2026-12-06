// Patterns: how António's pieces become a screen that holds up. The rules
// (each with a check a review, or an agent, can answer), the checklist, and
// the patterns themselves: one real screen each, grouped as Screens, States
// and Flows, with numbered notes pinned on the screen and tied to the rules.
// One source for the section (/patterns, /patterns/rules,
// /patterns/<slug>), its Markdown (/patterns.md, /patterns/<slug>.md),
// /llms.txt and the agent skill's checklist, so the wording never drifts.

type Rule = {
  number: number
  title: string
  // The rule, one or two plain sentences.
  rule: string
  // What to check, with the number.
  check: string
}

const rules: Rule[] = [
  {
    number: 1,
    title: "One job per screen",
    rule: "Name the screen's job in one line before building it, such as \"chase what is unpaid today\" or \"approve this payout\". What serves that job comes first and stays in view; everything else is demoted, folded or moved.",
    check: "The job fits in one line, and the first thing under the top row serves it.",
  },
  {
    number: 2,
    title: "One primary action, at most two others",
    rule: "The top row holds one primary action and at most two secondary ones; the rest go in More. Destructive actions always go in More. An action that applies to some rows belongs next to those rows: on the warning it answers, or in the bulk bar.",
    check: "1 primary, 2 secondary at most, 0 destructive actions outside More.",
  },
  {
    number: 3,
    title: "At most two bands before the content",
    rule: "Between the top row and the first row of data sit at most two bands, such as a warning and the controls row. Metrics and a warning compete for the same space: keep the one that changes what people do right now.",
    check: "2 bands at most; at 1440px by 900px, the first row of data starts in the top half of the panel.",
  },
  {
    number: 4,
    title: "Sections, not boxes",
    rule: "Inside the app panel, sections sit on thin rules (Card's `section` look), not inside bordered boxes. A table keeps its frame. Never put a box inside a box, and never stack three framed surfaces in one column.",
    check: "1 framed surface at most per column of the panel, usually the table.",
  },
  {
    number: 5,
    title: "Metrics earn their place",
    rule: "Add a metric card only when its number changes a decision on this screen, and never repeat a figure the table's totals already show. On a record, the totals row is the metric. Metric rows follow the panel's width, not the window's.",
    check: "4 metric cards at most on a list, 0 that repeat a total, 0 on a record with a totals row.",
  },
  {
    number: 6,
    title: "One colour column per table",
    rule: "A table has one column of status colour at most: the one people act on. Other states read as plain text in the quiet grey, or in Badge's neutral tone. Amber and red are kept for what needs action now, and nothing else on the screen uses them.",
    check: "1 status colour column at most; amber and red only on what needs action now.",
  },
  {
    number: 7,
    title: "One problem, one place",
    rule: "Show a problem where it is fixed (the attention total, the row), plus one short pointer near the top at most. Never repeat the same message in three places.",
    check: "Each problem appears in 1 place, plus 1 pointer at most.",
  },
  {
    number: 8,
    title: "Columns fit the panel",
    rule: "Order the columns by priority: who or what the row is, the figure the job is about, the one status, then the rest. Money and the job's key figure are never the columns that get cut. Past seven columns, hide the rest under Columns (`defaultHidden`). When a document and a table cannot both fit at half width, open the document on demand.",
    check: "At 1440px, with the aside in its default state, every shown column fits: 7 at most, no sideways scroll.",
  },
  {
    number: 9,
    title: "What is hidden comes back whole",
    rule: "When hidden columns come back from Columns, the row's identity stays in view: the first column stays pinned while the rest scroll (`pinFirst`), with an edge that shows there is more. When a document opens beside a table, the table narrows to who the row is and the job's figure (`focusColumns`). A name never shrinks below its first words.",
    check: "With every column shown, the first column stays in view; with a document open, 2 columns remain.",
  },
  {
    number: 10,
    title: "Long lists fold",
    rule: "Over 50 rows, paginate the list, or group it with only the current group open. Totals stay at the foot of what is shown. When people expand everything anyway, the column titles and totals stay pinned while the rows scroll (`pinHead`).",
    check: "Over 50 rows: paginated, or 1 group open; titles and totals stay in view while rows scroll.",
  },
  {
    number: 11,
    title: "Edit in one place",
    rule: "Do not put an edit control in every row. Row edits happen in the aside or on the focused row; a column shows its values as plain text, and stays empty when there is no value.",
    check: "0 edit controls repeated down a column.",
  },
  {
    number: 12,
    title: "Records read top to bottom by use",
    rule: "A record leads with the job (the lines, the figure), followed by its facts, then history and notes. Facts use the panel's full width rather than sitting in a narrow column with empty space beside them.",
    check: "Order: the job first, the facts second, history and notes last.",
  },
  {
    number: 13,
    title: "Build it twice",
    rule: "Check every screen with its demo data and its worst-case data: the longest names, the most rows, every status at once, empty, error, the narrowest panel, and both Day and Night. A screen that only works with demo data is not done.",
    check: "Tested with text 2.5 times longer, the most rows, empty and error states, at 1440px, 1024px and 390px, in Day and Night.",
  },
]

// The checklist at the top of the page and of the agent skill.
const checklist: string[] = [
  "Name the screen's job in one line (rule 1).",
  "Start from the closest pattern and the block it names: a starter (`starter-list`, `starter-detail`, `starter-settings`, `starter-overview`) or a filled screen. If none fits, start from App Shell with a Page Header top row.",
  "Inside the panel, separate sections with thin rules (Card's `section` look), never a box inside a box (rule 4).",
  "Stick to the limits: 1 primary action and 2 others, 2 bands before the content, 4 metrics, 1 colour column, 7 columns, and 1 group open past 50 rows (rules 2 to 10).",
  "Build it twice: test with worst-case data, phone width, and Day and Night (rule 13), then check every rule on this page.",
]

type Change = { rules: number[]; text: string }

type WorkedScreen = {
  slug: string
  name: string
  // The screen's job, in one line (rule 1).
  job: string
  before: string
  changes: Change[]
}

const workedScreens: WorkedScreen[] = [
  {
    slug: "heavy-list",
    name: "Heavy list",
    job: "Chase what is unpaid today.",
    before: "340 bookings over ten days, 11 columns, saved views, 4 filters, selection, groups, totals, 4 metric cards, a warning and 5 actions in the top row.",
    changes: [
      { rules: [2], text: "Five top-row actions became New booking, Export and More." },
      { rules: [3, 5], text: "The four metric cards are gone: they described the week, not today's work. Rows now start in the top third." },
      { rules: [2, 7], text: "Send reminders moved onto the warning it answers, and into the bulk bar for selected rows." },
      { rules: [6], text: "Status is the one colour column. Lesson and Payment read as plain text; Cancelled, Waitlist and Refunded use the neutral tone." },
      { rules: [8, 9], text: "11 columns became 7. Booking, Instructor, Price and Source wait under Columns, and the student stays pinned when they come back." },
      { rules: [10], text: "Only the first day is open. Titles and totals stay in view while rows scroll." },
    ],
  },
  {
    slug: "heavy-record",
    name: "Heavy record",
    job: "Approve this payout.",
    before: "One school's payout with 46 lines and an edit control in every row, totals that do not match the school's statement, 4 metric cards, a warning, facts, history, notes, the statement open beside it and 6 actions.",
    changes: [
      { rules: [1, 12], text: "The lines come first, then the facts, then history and notes." },
      { rules: [2], text: "Six actions became Approve payout, Download statement and More. Delete draft lives in More." },
      { rules: [5], text: "The metric cards are gone: they repeated the totals row." },
      { rules: [7], text: "The top warning is gone. The €50.00 difference shows once, beside the lines, and in the attention row." },
      { rules: [11], text: "All 46 Add buttons are gone. The two adjustments read as plain figures." },
      { rules: [8, 9, 10], text: "The statement opens on demand. While it is open, the table keeps Student and Net. The titles and totals stay in view while the lines scroll." },
    ],
  },
]


// A pattern: one real screen, live in a frame. A worked screen (built twice,
// before the rules and after) or a block, held on one of its states.
type PatternGroup = "Screens" | "States" | "Flows"

const patternGroups: PatternGroup[] = ["Screens", "States", "Flows"]

// What each group holds, in one line under its name.
const patternGroupLines: Record<PatternGroup, string> = {
  Screens: "The screens most apps are made of.",
  States: "What a list shows when there is nothing to show.",
  Flows: "Moments where people check, change or approve work.",
}

// The schematic on the pattern's overview tile.
type Sketch = "list" | "record" | "overview" | "settings" | "sign-in" | "empty" | "filtered" | "error" | "document" | "unsaved" | "agent"

type Stage = { kind: "worked"; slug: string } | { kind: "block"; slug: string; state?: string }

// A note pinned on the screen. Its pin finds the element whose own text is
// `target`, so it follows the screen at any width; with no such element in
// view, the pin hides and the note stays.
type Note = { rules: number[]; text: string; target: string }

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
  notes: Note[]
  // What to test it with before it ships (rule 13).
  test: string[]
}

const patterns: Pattern[] = [
  {
    slug: "list",
    name: "List",
    group: "Screens",
    sketch: "list",
    caption: "Many rows and one job. The rows start high and one column carries colour.",
    job: "Chase what is unpaid today.",
    stage: { kind: "worked", slug: "heavy-list" },
    start: "starter-list",
    pieces: ["data-table", "filter-bar", "page-header", "alert", "badge"],
    notes: [
      { rules: [2], text: "Five top-row actions became New booking, Export and More.", target: "New booking" },
      { rules: [3, 5], text: "The four metric cards are gone: they described the week, not today's work. Rows start in the top third.", target: "23 bookings unpaid for more than 7 days" },
      { rules: [2, 7], text: "Send reminders sits on the warning it answers, and in the bulk bar for selected rows.", target: "Send reminders" },
      { rules: [6], text: "Status is the one colour column. Lesson and Payment read as plain text.", target: "Status" },
      { rules: [8, 9], text: "11 columns became 7. The rest wait under Columns, and the student stays pinned when they come back.", target: "Columns" },
      { rules: [10], text: "Only the first day is open. Titles and totals stay in view while rows scroll.", target: "Tue 1 Dec" },
    ],
    test: ["Names 2.5 times longer", "340 rows over ten days", "A 1024px panel with the aside open", "A 390px phone", "Day and Night"],
  },
  {
    slug: "record",
    name: "Record",
    group: "Screens",
    sketch: "record",
    caption: "One thing in full: its lines first, then its facts, then history.",
    job: "Approve this payout.",
    stage: { kind: "worked", slug: "heavy-record" },
    start: "starter-detail",
    pieces: ["data-table", "page-header", "badge", "inspector", "document-viewer"],
    notes: [
      { rules: [1, 12], text: "The lines come first, then the facts, then history and notes.", target: "46 lessons" },
      { rules: [2], text: "Six actions became Approve payout, Download statement and More. Delete draft lives in More.", target: "Approve payout" },
      { rules: [7], text: "The €50.00 difference shows once, beside the lines, and nowhere else.", target: "€50.00 off the statement" },
      { rules: [11], text: "No edit control in every row. The two adjustments read as plain figures.", target: "Adjusted" },
      { rules: [5, 10], text: "The totals row is the metric, and it stays in view while the lines scroll.", target: "Lines" },
    ],
    test: ["46 lines and more", "Names 2.5 times longer", "The statement open beside the lines", "A 390px phone", "Day and Night"],
  },
  {
    slug: "overview",
    name: "Overview",
    group: "Screens",
    sketch: "overview",
    caption: "A few numbers, how one of them moved, and what changed last.",
    job: "See how the work moved this month.",
    stage: { kind: "block", slug: "starter-overview" },
    start: "starter-overview",
    pieces: ["stat-card", "chart", "table", "page-header", "badge"],
    notes: [
      { rules: [2], text: "One action in the top row.", target: "New project" },
      { rules: [5], text: "Four metrics, each one a tab. The chosen one is a state, not a card.", target: "Items done" },
      { rules: [4], text: "The chart sits in a section on a thin rule, not in a box.", target: "Per day, last 30 days" },
      { rules: [4, 6], text: "The table keeps its frame, and Status is its one colour column.", target: "Status" },
    ],
    test: ["Metrics with 7 digits", "A period with no data", "A 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "settings",
    name: "Settings",
    group: "Screens",
    sketch: "settings",
    caption: "Grouped choices in one 400px column, saved from the top row.",
    job: "Change how the workspace works.",
    stage: { kind: "block", slug: "starter-settings" },
    start: "starter-settings",
    pieces: ["field", "input-group", "select", "switch", "page-header", "alert-dialog"],
    notes: [
      { rules: [2], text: "Save sits in the top row, so it stays in reach however far the page scrolls.", target: "Save changes" },
      { rules: [4], text: "Sections sit on thin rules, each a title and one line on what it holds.", target: "Profile" },
      { rules: [12], text: "Each choice says what it does in one line, under its name.", target: "An email when someone mentions you." },
    ],
    test: ["Twelve sections", "Labels 2.5 times longer", "An error on a field", "A 390px phone", "Day and Night"],
  },
  {
    slug: "sign-in",
    name: "Sign in",
    group: "Screens",
    sketch: "sign-in",
    caption: "The one screen before an app, with nothing around it.",
    job: "Get in.",
    stage: { kind: "block", slug: "sign-in", state: "sign-in" },
    start: "sign-in",
    pieces: ["field", "input-group", "password-input", "button"],
    notes: [
      { rules: [1], text: "One line says what the app is for. Nothing else competes with the form.", target: "Lessons, schools and bookings in one place." },
      { rules: [2], text: "One primary action. The other ways in are quieter.", target: "Sign in" },
      { rules: [2], text: "A second way in, as a secondary action.", target: "Email me a sign in link" },
    ],
    test: ["A wrong password", "A long email address", "A 390px phone", "Day and Night"],
  },
  {
    slug: "first-run",
    name: "First run",
    group: "States",
    sketch: "empty",
    caption: "Before anything exists: say what goes here and how to add the first one.",
    job: "Get the first booking in.",
    stage: { kind: "block", slug: "empty-states", state: "first-run" },
    start: "empty-states",
    pieces: ["empty", "button", "page-header"],
    notes: [
      { rules: [1], text: "The title names what is missing, the line says what fills it.", target: "No bookings yet" },
      { rules: [2], text: "One action that moves it on.", target: "Open a lesson slot" },
      { rules: [7], text: "The page around it stays, top row included.", target: "New booking" },
    ],
    test: ["A message 2.5 times longer", "A 390px phone", "Day and Night"],
  },
  {
    slug: "no-results",
    name: "No results",
    group: "States",
    sketch: "filtered",
    caption: "After a filter: keep the filters in view and offer to clear them.",
    job: "Get back to the bookings.",
    stage: { kind: "block", slug: "empty-states", state: "no-results" },
    start: "empty-states",
    pieces: ["empty", "filter-bar", "button"],
    notes: [
      { rules: [7], text: "The filters stay in view, so the cause shows where it is fixed.", target: "Add filter" },
      { rules: [1], text: "Say that nothing matches, not that nothing exists.", target: "No booking matches" },
      { rules: [2], text: "One way out: clear the filters.", target: "Clear filters" },
    ],
    test: ["Six filters at once", "A 390px phone", "Day and Night"],
  },
  {
    slug: "error",
    name: "Error",
    group: "States",
    sketch: "error",
    caption: "When loading fails: say what failed and offer the one way out.",
    job: "Get the bookings back.",
    stage: { kind: "block", slug: "empty-states", state: "error" },
    start: "empty-states",
    pieces: ["empty", "button"],
    notes: [
      { rules: [7], text: "The problem shows once, where the content would be.", target: "Bookings could not load" },
      { rules: [1], text: "Say what happened and that nothing was lost.", target: "The booking service did not answer. Nothing was lost." },
      { rules: [2], text: "One way out.", target: "Try again" },
    ],
    test: ["A message 2.5 times longer", "A 390px phone", "Day and Night"],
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
    pieces: ["table", "document-viewer", "badge", "button"],
    notes: [
      { rules: [2], text: "Approve waits until nothing is left to explain.", target: "Approve bill" },
      { rules: [6], text: "Check is the one colour column: only lines that differ take colour.", target: "Check" },
      { rules: [7], text: "The amount still open shows once, in the totals.", target: "Left to explain" },
      { rules: [8], text: "The document opens beside the lines, in a half-width aside.", target: "Invoice AP-2026-118" },
      { rules: [11], text: "Each difference is settled in one place, one at a time.", target: "Accept invoice figure" },
    ],
    test: ["A 40-line bill", "A document of 12 pages", "A 1024px panel", "A 390px phone", "Day and Night"],
  },
  {
    slug: "unsaved-changes",
    name: "Unsaved changes",
    group: "Flows",
    sketch: "unsaved",
    caption: "Hold edits in one bar, old beside new, until they are saved or reset.",
    job: "Change a booking without losing track.",
    stage: { kind: "block", slug: "unsaved-changes", state: "edited" },
    start: "unsaved-changes",
    pieces: ["field", "select", "switch", "button", "diff"],
    notes: [
      { rules: [7], text: "One bar counts the changes and lists each one, old beside new.", target: "4 unsaved changes" },
      { rules: [2], text: "Save shows only once something changed.", target: "Save" },
      { rules: [4], text: "The form's sections sit on headings, not in boxes.", target: "Lesson" },
    ],
    test: ["Twenty changes at once", "A field changed back", "A 390px phone", "Day and Night"],
  },
  {
    slug: "review-agent-work",
    name: "Review agent work",
    group: "Flows",
    sketch: "agent",
    caption: "What the assistant will do, how it got there, and a clear yes or no.",
    job: "Decide what the assistant may do.",
    stage: { kind: "block", slug: "agent-approval", state: "waiting" },
    start: "agent-approval",
    pieces: ["trace", "diff", "badge", "button", "hold-to-confirm"],
    notes: [
      { rules: [1], text: "One line says what is waiting and that nothing happens until you decide.", target: "Two changes to approve. Nothing happens until you decide." },
      { rules: [6], text: "One status per card, in the attention colour while it waits.", target: "Waiting for you" },
      { rules: [9], text: "How it got there stays folded until asked for.", target: "Checked 3 sources" },
      { rules: [2], text: "One primary action per card. What cannot be undone asks for a hold instead.", target: "Approve" },
    ],
    test: ["Ten proposals at once", "A proposal that cannot be undone", "A 390px phone", "Day and Night"],
  },
]

function getPattern(slug: string) {
  return patterns.find((pattern) => pattern.slug === slug)
}

// The rules a pattern follows, in order, from its notes.
function patternRules(pattern: Pattern) {
  return [...new Set(pattern.notes.flatMap((note) => note.rules))].sort((a, b) => a - b)
}

// The patterns that follow a rule.
function patternsFor(rule: number) {
  return patterns.filter((pattern) => patternRules(pattern).includes(rule))
}

// Copy prompt: what an agent needs to build this pattern, in plain words.
function patternPrompt(pattern: Pattern, siteUrl: string) {
  const numbers = patternRules(pattern)
  return [
    `Build a ${pattern.name.toLowerCase()} screen with António.`,
    `The job: ${pattern.job.charAt(0).toLowerCase()}${pattern.job.slice(1)}`,
    `Start from the ${pattern.start} block: npx antonio-ui add ${pattern.start}`,
    ...pattern.notes.map((note) => `- ${note.text} (rule${note.rules.length > 1 ? "s" : ""} ${note.rules.join(", ")})`),
    `Check rules ${numbers.join(", ")} at ${siteUrl}/patterns/rules, then test it with: ${pattern.test.join("; ")}.`,
    `The pattern in full: ${siteUrl}/patterns/${pattern.slug}.md`,
  ].join("\n")
}

function patternMarkdown(slug: string, siteUrl: string) {
  const pattern = getPattern(slug)
  if (!pattern) return undefined
  return `# ${pattern.name}

${pattern.caption}

Group: ${pattern.group}. Job: ${pattern.job}

## Start from

\`\`\`sh
npx antonio-ui add ${pattern.start}
\`\`\`

Pieces: ${pattern.pieces.map((piece) => `[${piece}](${siteUrl}/library/${piece}.md)`).join(", ")}.

## What it does, and why

${pattern.notes.map((note, index) => `${index + 1}. ${note.text} (rule${note.rules.length > 1 ? "s" : ""} ${note.rules.join(", ")})`).join("\n")}

## Test it with

${pattern.test.map((line) => `- ${line}`).join("\n")}

## The rules it follows

${patternRules(pattern)
  .map((number) => rules.find((rule) => rule.number === number))
  .filter((rule): rule is Rule => Boolean(rule))
  .map(({ number, title, check }) => `${number}. ${title}. Check: ${check}`)
  .join("\n")}

Page: ${siteUrl}/patterns/${pattern.slug}
`
}

function patternsMarkdown(siteUrl: string) {
  return `# Patterns

How António's pieces become a screen that holds up: the rules for how much a screen can carry, each with a check, and a pattern for each screen most apps need. Page: ${siteUrl}/patterns

## Before you build a screen

${checklist.map((step, index) => `${index + 1}. ${step}`).join("\n")}

## Patterns

${patternGroups
  .map(
    (group) =>
      `### ${group}\n\n${patterns
        .filter((pattern) => pattern.group === group)
        .map((pattern) => `- [${pattern.name}](${siteUrl}/patterns/${pattern.slug}.md): ${pattern.caption}`)
        .join("\n")}`
  )
  .join("\n\n")}

## Rules

${rules.map(({ number, title, rule, check }) => `### ${number}. ${title}\n\n${rule}\n\nCheck: ${check}`).join("\n\n")}
`
}

export {
  checklist,
  getPattern,
  patternGroupLines,
  patternGroups,
  patternMarkdown,
  patternPrompt,
  patternRules,
  patterns,
  patternsFor,
  patternsMarkdown,
  rules,
  workedScreens,
}
export type { Change, Note, Pattern, PatternGroup, Rule, Sketch, Stage, WorkedScreen }
