// The numbers António's rules rest on, in one place. The check command
// (antonio-ui check) reads them to judge an app's code, and Canvas reads
// them to measure a page as it is drawn, so the two can never disagree.
// scripts/canvas.mjs holds them against the theme (src/app/globals.css)
// on every lint. No dependencies.

// Spacing: the steps padding, margins and gaps may take, as class steps
// and as the pixels they come to.
export const spacingSteps = ["0", "px", "0.5", "1", "1.5", "2", "2.5", "3", "4", "5", "6", "8", "10", "12", "16"]
export const spacingPx = [0, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64]

// Weights: two, and no others.
export const weights = [400, 500]

// Type: the ladder's steps in pixels, size on line height, in an app and
// on a site (inside a Site Column). A site's display line is 30 on a phone
// and 36 from 768px.
export const typeSteps = {
  app: { xs: [12, 16], sm: [13, 16], body: [13, 16], reading: [13, 20], lead: [15, 20], section: [15, 20], heading: [20, 28], figure: [28, 32], display: [32, 36] },
  site: { xs: [12, 16], sm: [13, 16], body: [15, 24], reading: [15, 24], lead: [20, 28], section: [24, 32], heading: [24, 32], figure: [32, 40], display: [36, 40], "display-phone": [30, 36] },
  // In a Reading Column, and in a Focused Column (an app's own sizes).
  reading: { xs: [12, 16], sm: [13, 16], body: [17, 28], reading: [17, 28], lead: [20, 32], section: [24, 32], heading: [24, 32], figure: [32, 40], display: [44, 52], "display-phone": [32, 40] },
  focused: { xs: [12, 16], sm: [13, 16], body: [13, 16], reading: [13, 20], lead: [15, 20], section: [15, 20], heading: [20, 28], figure: [28, 32], display: [32, 36] },
}
// Steps with one job each, the same in both: a tag's label, text under a
// finger, an app page's title, the large specimen and a landing headline.
export const typeSpecial = { tag: [10, 14], touch: [15, 24], "page-title": [20, 28], "display-lg": [40, 40], hero: [56, 60] }

// Rhythm: the named distances between things, nearest first.
export const rhythm = {
  app: { tight: 4, near: 8, block: 16, part: 24, section: 40 },
  site: { tight: 8, near: 16, block: 24, part: 40, section: 128 },
  reading: { tight: 8, near: 12, block: 20, part: 40, section: 64 },
  focused: { tight: 4, near: 12, block: 20, part: 32, section: 48 },
}

// The pieces made for a reading page: they take its type and gaps from the
// page, so in a frame that does not say it is one they come out at an app's
// sizes. By file, with the components that do when a file has others too.
export const readingPieces = {
  "answer-field": null,
  "chat-question": ["ChatQuestion", "ChatTicket"],
  "course-frame": ["CourseHeading", "CourseSection"],
  "course-outline": null,
  "exam-part": null,
  flashcard: null,
  "forms-table": null,
  "intro-card": ["IntroCard", "IntroCardScore", "IntroCardTerm"],
  note: null,
  question: ["Question", "QuestionChoice", "QuestionFeedback", "QuestionGap", "QuestionPrompt"],
  reader: ["ReaderNext", "ReaderOpener", "ReaderTable"],
  "section-reader": ["SectionHeading", "SectionReader", "SectionReaderHead"],
  "word-list": null,
  "word-tiles": null,
}

// A site's page: sections stand 128 apart, or 64 where one is joined to
// the one above. The column is 440, a part that breaks out is 680, with 24
// each side on a phone; from 1680px the whole column grows by an eighth.
export const sitePage = { section: 128, joined: 64, column: 440, breakout: 680, gutter: 24, grow: 1.125, growFrom: 1680 }
