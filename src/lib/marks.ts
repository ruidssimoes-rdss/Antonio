import { version } from "../../package.json"

// New and Updated marks, from this one list and nothing else: the section
// sidebars, the Library and Blocks grids, the Library list and Cmd K all
// read it. Each entry is a page (its path without the leading slash:
// "library/button", "blocks/sign-in", "motion/genie", or a section's
// overview, "library"), new or updated, the day (yyyy-mm-dd, Lisbon) and the
// release it ships in. A mark shows only while its release is in the current
// major line (the version in package.json) and for 30 days after its day; New wins
// over Updated. Every batch that adds a piece or block adds `new`; every
// batch that changes one visibly adds `updated`, and clears the entries it
// replaces.

type MarkKind = "new" | "updated"

type Mark = { page: string; kind: MarkKind; date: string; release: string }

// The current release: the site's version. A mark shows through the
// release line it shipped in (3.0.0, 3.1.0 and 3.2.0 are one line), so a
// day's minor release does not clear the marks of the days before it.
const release = version
const major = (value: string) => value.split(".")[0]

const span = 30 * 24 * 60 * 60 * 1000

// Batch 11, 29 Nov 2026.
const batch11 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-29", release: "0.1.0" }))

// Batch 13, 29 Nov 2026.
const batch13 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-29", release: "0.1.0" }))

// Batch 14, 29 Nov 2026.
const batch14 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-29", release: "0.1.0" }))

// Batch 17, 29 Nov 2026.
const batch17 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-29", release: "0.1.0" }))

// Batch 21, 30 Nov 2026.
const batch21 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-30", release: "0.1.0" }))

// Batch 22, 30 Nov 2026.
const batch22 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-30", release: "0.1.0" }))

// Batch 25, 30 Nov 2026.
const batch25 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-30", release: "0.1.0" }))

// Batch 27, 30 Nov 2026.
const batch27 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-30", release: "0.1.0" }))

// Batch 29, 30 Nov 2026.
const batch29 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-30", release: "0.1.0" }))

// The 3.0.0 cleanup, 5 Dec 2026.
const cleanup = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-05", release: "3.0.0" }))

// Batch 32, 1 Dec 2026.
const batch32 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-01", release: "0.1.0" }))

// Batch 34, 2 Dec 2026.
const batch34 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-02", release: "0.1.0" }))

// Batch 35, 2 Dec 2026.
const batch35 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-02", release: "0.1.0" }))

// Batch 36, 2 Dec 2026.
const batch36 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-02", release: "0.1.0" }))

// Batch 37, 2 Dec 2026.
const batch37 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-02", release: "0.1.0" }))

// Batch 38, 2 Dec 2026.
const batch38 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-02", release: "0.1.0" }))


// The António Orb, 2 Dec 2026.
const orb = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-02", release: "0.1.0" }))

// Folding row groups: Data Table groups and labels, Table Group Row, 3 Dec 2026.
const tableGroups = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-03", release: "1.0.0" }))

// The pieces F3 needed, 3 Dec 2026.
const f3Pieces = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-03", release: "1.0.0" }))

// The library sweep, 3 Dec 2026 evening.
const sweep = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-03", release: "1.0.0" }))

// F3's second gap list, 4 Dec 2026.
const f3Gaps = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-04", release: "1.0.0" }))

// Batch 26, 30 Nov 2026.
const batch26 = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-11-30", release: "0.1.0" }))

// Block audit, 4 Dec 2026.
const blockAudit = (kind: MarkKind, pages: string[]): Mark[] =>
  pages.map((page) => ({ page, kind, date: "2026-12-04", release: "2.0.0" }))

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

const marks: Mark[] = [
  ...batch11("updated", [
    // Sections: the Library grid (4 per row) and the Blocks tiles.
    "library",
    // Pieces changed in Part 1 and 2.
    "library/action-bar",
    "library/attachment",
    "library/bubble",
    "library/calendar",
    "library/drawer",
    "library/image-compare",
    "library/menu",
    "library/questionnaire",
    "library/slider",
    "library/switch",
    "library/table",
    // Every block: the sidebar shade, the token changes.
    // Foundations and Motion pages that changed.
    "motion/theme-switch",
  ]),
  // Rui's Batch 12 review notes (113 to 133) and the Card lab. These replace
  // Batch 11's entries for the same pages.
  ...batch13("updated", [
    "library/hold-to-confirm",
    "library/slide-to-confirm",
  ]),
  // Rui's motion picks (Batch 14). These replace Batch 11's and 13's
  // entries for the same pages.
  ...batch14("updated", [
    // Part 1: every popup grows from its trigger; Dialog opens in 150.
    "library/autocomplete",
    "library/context-menu",
    "library/tags-input",
    "motion/genie",
    "motion/tooltip",
    "motion/curves-and-timings",
    "motion/reduced-motion",
    // Part 3: the new Motion icon and its gesture.
    "library/animated-icon",
    "motion/animated-icons",
    // Part 4: copy to capture.
    "library/copy-button",
  ]),
  // Batch 17: the site blocks, and the piece props they needed. These replace
  // earlier entries for the same pages.
  ...batch17("new", [
    "blocks/site-nav",
    "blocks/footer",
    "blocks/section-header",
    "blocks/faq",
    "blocks/feature-grid",
    "blocks/steps",
    "blocks/pricing",
  ]),
  ...batch17("updated", [
    "library/link",
  ]),
  // Batch 21, Rui's Round 1 fixes. These replace earlier entries for the same
  // pages (Pricing, Footer and Steps keep their New, which wins).
  ...batch21("updated", [
    // Part 2: folded rail tooltips sit on the icon.
    "library/sidebar",
    // Part 3: the switcher is the phone's default; tabs are gone.
    // Parts 7 and 8: prices at 32, the footer's top line, the plain steps'
    // ticks, the Scroll Progress demo's width.
    "blocks/footer",
  ]),
  // Batch 22: the landing is the mountain field ("" is the landing, "/").
  ...batch22("new", [""]),
  // Batch 25: Rui's answers on Batches 20 to 23 and three block bugs. These
  // replace earlier Updated entries for the same pages.
  ...batch25("updated", [
    "library/popup",
    "library/tooltip",
    "library/message-scroller",
    "library/toolbar",
    "library/command",
    "library/tabs",
    "library/popover",
    "library/hover-card",
    "library/navigation-menu",
    "library/sheet",
    "library/dialog",
    "library/alert-dialog",
    "library/lightbox",
    "library/code-block",
    "library/toggle",
    "library/toggle-group",
    "library/date-picker",
    "library/time-picker",
    "library/input-group",
    "library/accordion",
    "library/filter-bar",
    "library/confirm-popover",
    "motion/overlay-entrances",
    "blocks",
  ]),
  // Batch 26: Stepper from Rui's Figma, the Steps block that uses it, and
  // Rolling Counter's miniature at 32. These replace the Batch 21 entries
  // for Stepper and Steps and the Batch 25 entry for Rolling Counter (Steps
  // keeps its New, which wins).
  ...batch26("updated", [
    "library/stepper",
    "library/rolling-counter",
  ]),
  // Batch 27: the app blocks in Strip, from Rui's Figma, and the pieces
  // that gained a look for them. These replace the earlier Updated entries
  // for each.
  ...batch27("updated", [
    "library/nav-item",
    "library/data-table",
  ]),
  // Batch 29: Strip's page logic (the pinned top row, the view switcher in
  // the breadcrumb), the box look of Empty and Error State, the wide stage.
  // These replace the Batch 27 entries for the same pages.
  ...batch29("updated", [
    "library/page-header",
    "library/empty",
    "library/error-state",
    "blocks/settings",
    "blocks/table-with-filters",
    "blocks/empty-states",
  ]),
  // Batch 32: Foundations checked against the code. Layout is new.
  ...batch32("new", ["foundations/layout"]),
  // Batch 34: every Foundations page rebuilt from Rui's frames. These
  // replace the Batch 32 updated entries. Layout keeps its Batch 32 New.
  ...batch34("updated", [
    "foundations/icons",
    "foundations/surfaces",
  ]),
  // Batch 35: the Right panels block.
  ...batch35("new", ["blocks/right-panels"]),
  // Batch 36: the page title and figure steps, FieldLegend's gap, the
  // disabled marks, read-only fields, and the Foundations fixes. These
  // replace the earlier Updated entries for the same pages.
  ...batch36("updated", [
    "library/breadcrumb",
    "library/stat-card",
    "library/field",
    "library/input",
    "library/select",
    "blocks/dashboard-header",
    "foundations/type",
    "foundations/spacing",
    "foundations/states",
    "foundations/selection",
    "foundations/day-and-night",
    "foundations/size",
    "foundations/focus",
  ]),
  // Batch 37: the Batch 35 gaps as piece looks, and App Shell's docked
  // aside (close, widths, stepper). These replace the earlier Updated
  // entries for the same pages. Right panels keeps its Batch 35 New.
  ...batch37("updated", [
    "library/text",
    "library/alert",
    "library/skeleton",
    "library/item",
    "library/description-list",
    "library/radio-group",
  ]),
  // Batch 38: the marketing section titles at the heading step, and
  // Menubar at 6, 2 and 4. These replace the Batch 36 entries for the
  // same pages.
  ...batch38("updated", [
    "blocks/faq",
    "blocks/feature-grid",
    "blocks/pricing",
    "blocks/section-header",
    "blocks/sign-in",
    "blocks/steps",
    "library/menubar",
    "foundations/corners",
  ]),
  // The António Orb, a new piece.
  ...orb("new", ["library/orb"]),
  // App Shell's aside at half (replaces the sidebar fixes' entry, same release).
  ...f3Pieces("updated", ["library/app-shell"]),
  // Folding row groups.
  ...tableGroups("updated", ["library/data-table", "library/table"]),
  // Chart steps 6 and 7. Replaces the Batch 34 entry for Colour.
  ...f3Pieces("updated", ["foundations/colour"]),
  // The Period Picker, a new piece.
  ...f3Pieces("new", ["library/period-picker"]),
  // The Document Viewer, a new piece.
  ...f3Pieces("new", ["library/document-viewer"]),
  // The Halftone Field, a new piece.
  ...f3Pieces("new", ["library/halftone-field"]),
  // Chart's matrix type. Replaces the Batch 37 entry for Chart.
  ...f3Pieces("updated", ["library/chart"]),
  // The library sweep: Meter's blocks look, Message actions, Scroll Area
  // and Scroll Progress gutter, Trace's note size, Badge on
  // a selected row. These replace the earlier entries for the same pages.
  ...sweep("updated", [
    "library/meter",
    "library/message",
    "library/scroll-area",
    "library/scroll-progress",
    "library/trace",
  ]),
  // F3's second gap list: match count, Checkbox Mark, selectable Card, a
  // searchable menu from a button, Badge info, Status Dot rings, the chip,
  // the drop zone's own input, toasts off in print. These replace the
  // earlier entries for the same pages.
  ...f3Gaps("updated", [
    "library/search-input",
    "library/checkbox",
    "library/card",
    "library/combobox",
    "library/badge",
    "library/status-dot",
    "library/button",
    "library/file-upload",
    "library/toast",
  ]),
  // Long text no longer breaks: Badge ends in an ellipsis, the heatmap's
  // labels stop at the next one, metric tabs show more past the edge on a
  // phone, a section name keeps its "/" when cut, nav links and rows stay
  // on one line.
  ...blockAudit("updated", [
    "library/badge",
    "library/chart",
    "library/stat-card",
    "library/breadcrumb",
    "library/navigation-menu",
    "library/nav-item",
    "blocks/table-with-filters",
    "blocks/dashboard-header",
    "blocks/right-panels",
    "blocks/site-nav",
    "blocks/sign-in",
  ]),
  // Scroll Progress's edge ticks, on App Shell's panel edge (Rui's frame).
  ...blockAudit("updated", ["library/scroll-progress", "library/app-shell", "library/select", "library/combobox", "library/command", "library/scroll-area", "library/textarea", "library/message-scroller"]),
  // Data Table's pinned first column and head, focus columns and selection;
  // Page Header Actions' More list (from the composition stress test).
  ...blockAudit("updated", ["library/data-table", "library/page-header", "library/app-shell"]),
  // Orb review fixes: pointer guards, context loss, the still gradient
  // without WebGL, clicks pass through.
  ...blockAudit("updated", ["library/orb"]),
  // App Shell's brand.menu: a menu on the mark (right click or long press).
  ...blockAudit("updated", ["library/app-shell"]),
  // The Glass Mark, a new piece.
  ...blockAudit("new", ["library/glass-mark"]),
  // Submenus sit beside their menu, 4 clear, not over its edge.
  ...blockAudit("updated", ["library/context-menu", "library/menu", "library/menubar"]),
  // Meter and Progress review: blocks round honestly, Progress spans its
  // row and spaces like Meter, both follow reduced motion.
  ...blockAudit("updated", ["library/meter", "library/progress"]),
  // App Shell's tree opens a section on its own only when one of its pages
  // is current, not on the section's own index.
  ...blockAudit("updated", ["library/app-shell"]),
  // The 3.0.0 cleanup: Questionnaire becomes a block, Slide to Confirm a
  // Motion study, Popup is Inline Select; Slider takes the range gap,
  // Separator the label, Card four surfaces, Drawer the bottom sheet only;
  // the Ambient group; one row height for Item, Nav item and Attachment;
  // the pick rule on the three text fields with suggestions.
  ...cleanup("new", ["blocks/questionnaire", "motion/slide-to-confirm", "library/inline-select"]),
  ...cleanup("updated", [
    "library/slider",
    "library/separator",
    "library/card",
    "library/drawer",
    "library/sheet",
    "library/marker",
    "library/app-shell",
    "library/glass-mark",
    "library/halftone-field",
    "library/orb",
    "library/autocomplete",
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
  ...editorial("new", ["library/media-slot", "library/brand-sphere", "library/peek-card", "library/site-column", "blocks/editorial-page"]),
  ...editorial("updated", ["library/text", "library/page-header"]),
  // Phone pass: Button Group's tray look (the Editorial page header).
  ...editorial("updated", ["library/button-group"]),
  // Portfolio: Screen Stage, Portfolio home and Project page.
  // Today: Split Layout, Activity Calendar, Page Grid covers, the Today block.
  ...portfolio("new", ["library/split-layout", "library/activity-calendar", "blocks/today"]),
  // Paged reading: Paged Reader, Page Grid, Page Strip and Corner Fold.
  ...portfolio("new", ["library/paged-reader", "library/page-grid", "library/page-strip", "library/corner-fold"]),
  ...portfolio("new", ["library/screen-stage", "blocks/portfolio-home", "blocks/project-page"]),
  ...newBlocks("new", ["blocks/site-hero", "blocks/billing-usage", "blocks/team-permissions", "blocks/onboarding-checklist", "blocks/command-palette"]),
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
  ...topStrip("updated", ["library/data-table", "library/search-input", "library/breadcrumb", "blocks/settings", "blocks/table-with-filters", "blocks/dashboard-header", "blocks/right-panels"]),
  ...post3("updated", ["library/badge", "library/text", "library/code-block", "foundations/colour"]),
  ...starters("new", ["blocks/starter-list", "blocks/starter-detail", "blocks/starter-settings", "blocks/starter-overview"]),
  ...starters("updated", ["library/card", "library/app-shell", "blocks/pricing", "blocks/feature-grid"]),
  ...appAsks("new", ["library/theme-toggle"]),
  ...appAsks("updated", ["library/scroll-progress", "library/item", "library/chart"]),
  ...starters("updated", ["library/alert"]),
  // Period Picker: the period label centred in its trigger.
  ...post3("updated", ["library/period-picker"]),
  // Empty: kinds, sizes and the tile; Error State's tile; the block on it.
  ...post3("updated", ["library/empty", "library/error-state", "blocks/empty-states"]),
  // Audit: checked and invalid marks keep the red edge; shadows to the tokens.
  ...audit("updated", ["library/checkbox", "library/radio-group", "library/sheet", "library/toast", "library/tabs", "library/tooltip"]),
  // Motion fixes: popups reverse, quicker exits, Hover Card warm-up, group titles.
  ...audit("updated", ["library/popover", "library/hover-card", "library/navigation-menu", "library/app-shell", "motion/overlay-entrances"]),
  // Patterns: a catalogue of screens, states and flows, the rules on their own page.
  ...patternFixes("updated", ["patterns", "patterns/rules", "blocks"]),
  ...adopterFixes("updated", [
    "library",
    "library/button",
    "get-started",
    "get-started/install",
    "foundations/corners",
    "foundations/surfaces",
    "foundations/day-and-night",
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
