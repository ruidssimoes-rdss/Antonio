import { version } from "../../package.json"

// New and Updated marks, from this one list and nothing else: the section
// sidebars, the Library and Blocks grids, the Library list and Cmd K all
// read it. Each entry is a page (its path without the leading slash:
// "library/button", "blocks/sign-in", "motion/genie", or a section's
// overview, "library"), new or updated, the day (yyyy-mm-dd, Lisbon) and the
// release it ships in. A mark shows only while its release is the current
// one (the version in package.json) and for 30 days after its day; New wins
// over Updated. Every batch that adds a piece or block adds `new`; every
// batch that changes one visibly adds `updated`, and clears the entries it
// replaces.

type MarkKind = "new" | "updated"

type Mark = { page: string; kind: MarkKind; date: string; release: string }

// The current release: the site's version.
const release = version

const span = 30 * 24 * 60 * 60 * 1000

// Batch 11, 29 Nov 2026.
const batch11 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-29", release: "0.1.0" }))

// Batch 13, 29 Nov 2026.
const batch13 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-29", release: "0.1.0" }))

const marks: Mark[] = [
  ...batch11("new", ["motion/overlay-entrances", "motion/animated-icons", "library/animated-icon"]),
  ...batch11("updated", [
    // Sections: the Library grid (4 per row) and the Blocks tiles.
    "library",
    "blocks",
    // Pieces changed in Part 1 and 2.
    "library/action-bar",
    "library/alert",
    "library/alert-dialog",
    "library/attachment",
    "library/badge",
    "library/bubble",
    "library/button",
    "library/calendar",
    "library/chart",
    "library/checkbox",
    "library/code-block",
    "library/combobox",
    "library/command",
    "library/data-table",
    "library/dialog",
    "library/drawer",
    "library/error-state",
    "library/field",
    "library/image-compare",
    "library/input-group",
    "library/menu",
    "library/message-scroller",
    "library/navigation-menu",
    "library/questionnaire",
    "library/radio-group",
    "library/sheet",
    "library/sidebar",
    "library/slider",
    "library/stat-card",
    "library/stepper",
    "library/switch",
    "library/table",
    "library/tabs",
    "library/text",
    "library/toggle",
    "library/trace",
    // Every block: the sidebar shade, the token changes.
    "blocks/settings",
    // Foundations and Motion pages that changed.
    "foundations/colour",
    "motion/curves-and-timings",
    "motion/day-and-night",
  ]),
  // Rui's Batch 12 review notes (113 to 133) and the Card lab. These replace
  // Batch 11's entries for the same pages.
  ...batch13("updated", [
    "library/app-shell",
    "library/card",
    "library/filter-bar",
    "library/hold-to-confirm",
    "library/page-header",
    "library/search-input",
    "library/slide-to-confirm",
    "library/toolbar",
    "blocks/sign-in",
    "blocks/table-with-filters",
    "blocks/dashboard-header",
    "blocks/empty-states",
    "motion/reduced-motion",
  ]),
]

// A page's mark at a moment, or none. Pages are built ahead of time, where
// the day is not known, so a built page carries every mark of the current
// release and the browser drops one once its 30 days are over.
function markOf(page: string, now: number): Mark | undefined {
  const live = marks.filter(
    (mark) => mark.page === page && mark.release === release && now < Date.parse(`${mark.date}T00:00:00Z`) + span
  )
  return live.find((mark) => mark.kind === "new") ?? live.find((mark) => mark.kind === "updated")
}

export { markOf }
export type { Mark, MarkKind }
