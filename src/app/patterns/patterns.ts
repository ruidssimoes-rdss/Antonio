// Patterns: the rules for composing a screen from António's pieces, and the
// worked screens that show them. One source for the page (/patterns), its
// Markdown (/patterns.md), /llms.txt and the agent skill's checklist, so
// the wording never drifts. Each rule has a check: a number or a yes or no
// that a review, or an agent, can answer.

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
    rule: "Name the screen's job in one line before building it, such as \"chase what is unpaid today\" or \"approve this payout\". What serves the job comes first and stays in view; everything else is demoted, folded or moved.",
    check: "The job fits in one line, and the first thing under the top row serves it.",
  },
  {
    number: 2,
    title: "One primary action, at most two others",
    rule: "The top row holds one primary action and at most two secondary ones; the rest go in More. Destructive actions always go in More. An action about some rows belongs where those rows are: on the warning it answers, or in the bulk bar.",
    check: "1 primary, 2 secondary at most, 0 destructive actions outside More.",
  },
  {
    number: 3,
    title: "At most two bands before the content",
    rule: "Between the top row and the first row of data sit at most two bands, such as a warning and the controls row. Metrics and a warning compete for the same place: keep the one that changes what people do now.",
    check: "2 bands at most; at 1440px by 900px the first row of data starts in the top half of the panel.",
  },
  {
    number: 4,
    title: "Sections, not boxes",
    rule: "Inside the app panel, parts sit on thin rules (Card's section look), not in boxes. A table keeps its frame. Never a box inside a box, and never three framed things stacked in one column.",
    check: "1 framed surface at most per column of the panel, usually the table.",
  },
  {
    number: 5,
    title: "Metrics earn their place",
    rule: "A metric card only when its number changes a decision on this screen, and never repeating a figure the table's totals already show. On a record, the totals row is the metric. Metric rows follow the panel's width, not the window's.",
    check: "4 metric cards at most on a list, 0 that repeat a total, 0 on a record with a totals row.",
  },
  {
    number: 6,
    title: "One colour column per table",
    rule: "A table has one column of status colour at most: the one people act on. Other states read as plain text in the quiet grey, or in Badge's neutral tone. Amber and red are for what needs action now, and nothing else on the screen uses them.",
    check: "1 status colour column at most; amber and red only on what needs action now.",
  },
  {
    number: 7,
    title: "One problem, one place",
    rule: "A problem shows where it is fixed (the attention total, the row), plus one short pointer near the top at most. Never the same message in three looks.",
    check: "Each problem appears in 1 place, plus 1 pointer at most.",
  },
  {
    number: 8,
    title: "Columns fit the panel",
    rule: "Order the columns: who or what the row is, the figure the job is about, the one status, then the rest. Money and the job's figure are never the columns that get cut. Past seven columns, hide the rest under Columns (`defaultHidden`). When a document and a table cannot both fit at half width, the document opens on demand.",
    check: "At 1440px, with the aside as the screen opens it, every shown column fits: 7 at most, no sideways scroll.",
  },
  {
    number: 9,
    title: "What is hidden comes back whole",
    rule: "A column shown from Columns keeps the row's identity in view: the first column stays put while the rest scroll (`pinFirst`), and an edge shows there is more. When a document opens beside a table, the table drops to who the row is and the job's figure (`focusColumns`). A name never shrinks below its first words.",
    check: "With every column shown, the first column stays in view; with a document open, 2 columns are left.",
  },
  {
    number: 10,
    title: "Long lists fold",
    rule: "Over 50 rows, page the list, or group it with only the current group open. Totals stay at the foot of what is shown. When people open everything anyway, the column titles and the total stay pinned while the rows scroll (`pinHead`).",
    check: "Over 50 rows: paged, or 1 group open; titles and totals in view while rows scroll.",
  },
  {
    number: 11,
    title: "Edit in one place",
    rule: "No edit control in every row. A row's edits happen in the aside or on the focused row; a column shows its values as text, empty when empty.",
    check: "0 edit controls repeated down a column.",
  },
  {
    number: 12,
    title: "Records read top to bottom by use",
    rule: "A record leads with the job (the lines, the figure), then its facts, then history and notes. Facts use the panel's width, not a narrow column with the rest left empty.",
    check: "Order: the job, the facts, then history and notes last.",
  },
  {
    number: 13,
    title: "Build it twice",
    rule: "Check every screen with its demo data and with its worst data: the longest names, the most rows, every status at once, empty, an error, the narrowest panel, Day and Night. A screen that only works with the demo is not done.",
    check: "Looked at with words 2.5 times longer, the most rows, empty and error, at 1440px, 1024px and 390px, in Day and Night.",
  },
]

// The checklist at the top of the page and of the agent skill.
const checklist: string[] = [
  "Name the screen's job in one line (rule 1).",
  "Start from the closest App block: a starter (`starter-list`, `starter-detail`, `starter-settings`, `starter-overview`) or a filled one. With none close, App Shell with a Page Header top row.",
  "Inside the panel, sections on thin rules (Card's `section` look), never a box inside a box (rule 4).",
  "Hold the quantities: 1 primary action and 2 others, 2 bands before the content, 4 metrics, 1 colour column, 7 columns, 1 group open past 50 rows (rules 2 to 10).",
  "Build it twice: worst data, phone, Day and Night (rule 13), then check every rule on this page.",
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
    before: "340 bookings over ten days, 12 columns, saved views, 4 filters, selection, groups, totals, 4 metric cards, a warning and 5 actions in the top row.",
    changes: [
      { rules: [2], text: "Five actions in the top row became New booking, Export and More." },
      { rules: [3, 5], text: "The four metric cards went: they described the week, not today's work. The rows start in the top third." },
      { rules: [2, 7], text: "Send reminders moved onto the warning it answers, and into the bulk bar for picked rows." },
      { rules: [6], text: "Status is the one colour column. Lesson and Payment read as plain text; Cancelled, Waitlist and Refunded use the neutral tone." },
      { rules: [8, 9], text: "12 columns became 7. Booking, Instructor, Price and Source wait under Columns, and the student stays pinned when they come back." },
      { rules: [10], text: "Only the first day is open. Titles and the total stay in view while rows scroll." },
    ],
  },
  {
    slug: "heavy-record",
    name: "Heavy record",
    job: "Approve this payout.",
    before: "One school's payout: 46 lines with an edit in every row, totals that do not match the school's statement, 4 metric cards, a warning, facts, history, notes, the statement beside it and 6 actions.",
    changes: [
      { rules: [1, 12], text: "The lines come first, then the facts, then history and notes." },
      { rules: [2], text: "Six actions became Approve payout, Download statement and More. Delete draft lives in More." },
      { rules: [5], text: "The metric cards went: they repeated the totals row." },
      { rules: [7], text: "The warning went. The €50.00 difference shows once, by the lines, and in the attention row." },
      { rules: [11], text: "46 Add buttons went. The two adjustments read as figures." },
      { rules: [8, 9, 10], text: "The statement opens on demand. While it is open, the table keeps Student and Net. The titles and totals stay in view while the lines scroll." },
    ],
  },
]

function patternsMarkdown(siteUrl: string) {
  return `# Patterns

How many things a screen can carry, and where each one goes: the rules for composing a screen from António's pieces. Each rule has a check a review can answer. Page: ${siteUrl}/patterns

## Before you build a screen

${checklist.map((step, index) => `${index + 1}. ${step}`).join("\n")}

## Rules

${rules.map(({ number, title, rule, check }) => `### ${number}. ${title}\n\n${rule}\n\nCheck: ${check}`).join("\n\n")}

## Worked screens

Each is built twice from the same data and pieces, before the rules and after them.

${workedScreens
  .map(
    ({ name, job, before, changes }) =>
      `### ${name}\n\nJob: ${job}\n\nBefore: ${before}\n\nAfter:\n\n${changes.map(({ rules: numbers, text }) => `- ${text} (rule${numbers.length > 1 ? "s" : ""} ${numbers.join(", ")})`).join("\n")}`
  )
  .join("\n\n")}
`
}

export { checklist, patternsMarkdown, rules, workedScreens }
export type { Change, Rule, WorkedScreen }
