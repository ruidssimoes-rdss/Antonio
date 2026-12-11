// António's catalogue: one card for every piece, block, pattern, rule,
// foundation and Motion page. A card holds only what a person decides: the
// job it does, the pack it ships in, whether it is core, where it is in its
// life, its old addresses and how it relates to its neighbours. Names, lines,
// code and demos stay in each section's own list. Everything else (what it
// is made of, what uses it, the tokens it reads) is worked out by
// scripts/catalogue.mjs, which checks every card and writes
// src/catalogue/catalogue.json for the sidebar, Search, the Catalogue, the
// pack pages, /llms.txt, the registry, the skill and the installer.
//
// A new piece or block lands as experimental. It turns stable once a real
// screen uses it (a usage file in src/catalogue/usage, or a Pattern that
// starts from it); the build names the ones ready to promote. Archived
// items leave the site and the installer's list and send their old
// addresses to the piece that replaced them; internal ones stay only as a
// part other pieces are built from. Slugs never change: a rename keeps the
// old address in aliases.

// What someone is building when they reach for it. One primary job, and
// tags for the others it also serves.
const jobs = ["Frame", "Forms", "Data", "Content", "Overlays", "Feedback", "Conversation", "Site"] as const

// The installable sets. Base is the default install; each other pack has its
// own page and installs as one: npx antonio-ui add pack <name>.
const packs = ["base", "reading", "business", "assistant", "marketing", "ambient"] as const

// Each pack's page: its name and its line.
const packInfo: Record<(typeof packs)[number], { name: string; line: string }> = {
  base: { name: "Base", line: "The default install: the core and the general pieces and blocks." },
  reading: { name: "Reading", line: "Long reads, books and lessons: paged and scrolled, with their contents and progress." },
  business: { name: "Business", line: "Money and operations: periods, documents, checks, billing, teams and records." },
  assistant: { name: "Assistant", line: "Conversations with an assistant: messages, the composer, its state and the steps it took." },
  marketing: { name: "Marketing", line: "Sites and portfolios: heroes, sections, pricing, case studies and screens shown off." },
  ambient: { name: "Ambient", line: "Quiet moving textures and marks for a hero or an empty space." },
}

const kinds = ["piece", "block", "pattern", "rule", "foundation", "motion"] as const

const statuses = ["experimental", "stable", "archived", "internal"] as const

type Job = (typeof jobs)[number]
type Pack = (typeof packs)[number]
type Kind = (typeof kinds)[number]
type Status = (typeof statuses)[number]

type Card = {
  kind: Kind
  slug: string
  status: Status
  // Pieces and blocks only.
  job?: Job
  tags?: Job[]
  pack?: Pack
  // Core: the primitives everything else is made of. Chosen, not worked
  // out; the check holds a core piece to parts that are core too.
  layer?: "core" | "composed"
  // Old addresses ("library/range-slider"), sent here forever.
  aliases?: string[]
  // Archived: the item to use instead, of the same kind.
  supersededBy?: string
  // Internal: where its page sends people.
  redirectTo?: string
  // Edges a person decides. composedOf, usedIn and requiresTokens are worked out.
  alternativeTo?: string[]
  pairsWith?: string[]
  // Other words people search for it by ("modal" for Dialog).
  synonyms?: string[]
  // Only when the section's own line is worked out in code, so it can't be read here.
  line?: string
  // How it reads to a keyboard and a screen reader, in a line or two.
  a11y?: string
  // The release it arrived in. Required on every card added after 3.10.0.
  since?: string
}

const cards: Card[] = [
  // Pieces: the Library.
  { kind: "piece", slug: "accordion", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["disclosure", "collapse", "faq"] },
  { kind: "piece", slug: "action-bar", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "activity-calendar", job: "Data", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "alert", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["banner", "toast"], synonyms: ["callout", "notice", "inline message"] },
  { kind: "piece", slug: "alert-dialog", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "core", status: "stable", alternativeTo: ["confirm-popover", "dialog"], synonyms: ["confirm", "are you sure", "destructive confirm"] },
  { kind: "piece", slug: "animated-icon", job: "Site", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "app-shell", job: "Frame", pack: "base", layer: "composed", status: "stable", pairsWith: ["page-header", "command"], synonyms: ["layout", "sidebar layout", "frame", "dashboard layout"] },
  { kind: "piece", slug: "aspect-ratio", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "attachment", job: "Content", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "autocomplete", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "combobox" },
  { kind: "piece", slug: "avatar", job: "Data", pack: "base", layer: "core", status: "stable", synonyms: ["profile picture", "initials"] },
  { kind: "piece", slug: "badge", job: "Data", pack: "base", layer: "core", status: "stable", synonyms: ["chip", "tag", "pill", "label", "status"] },
  { kind: "piece", slug: "banner", job: "Feedback", pack: "base", layer: "composed", status: "experimental", alternativeTo: ["alert"], synonyms: ["announcement", "site notice"] },
  { kind: "piece", slug: "brand-mark", job: "Site", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "breadcrumb", job: "Frame", pack: "base", layer: "core", status: "stable", synonyms: ["trail", "breadcrumbs", "path"] },
  { kind: "piece", slug: "bubble", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "piece", slug: "button", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "button-group", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "calendar", job: "Forms", pack: "base", layer: "core", status: "stable", synonyms: ["month grid", "date grid"] },
  { kind: "piece", slug: "card", job: "Frame", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "carousel", job: "Content", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "chart", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["graph", "plot"] },
  { kind: "piece", slug: "checkbox", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["switch"], synonyms: ["tick", "check"] },
  { kind: "piece", slug: "code-block", job: "Content", pack: "base", layer: "composed", status: "stable", synonyms: ["snippet", "pre"] },
  { kind: "piece", slug: "collapsible", job: "Frame", pack: "base", layer: "composed", status: "stable", synonyms: ["disclosure", "expand"] },
  { kind: "piece", slug: "combobox", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["select", "search-input"], synonyms: ["autocomplete", "typeahead", "searchable select", "multi select"] },
  { kind: "piece", slug: "command", job: "Frame", tags: ["Overlays"], pack: "base", layer: "core", status: "stable", synonyms: ["command palette", "cmd k", "spotlight"] },
  { kind: "piece", slug: "confirm-popover", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "composed", status: "experimental", alternativeTo: ["alert-dialog"] },
  { kind: "piece", slug: "context-menu", job: "Overlays", pack: "base", layer: "composed", status: "stable", alternativeTo: ["menu"], synonyms: ["right click menu"] },
  { kind: "piece", slug: "context-meter", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "copy-button", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "corner-fold", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "data-table", job: "Data", pack: "base", layer: "composed", status: "stable", alternativeTo: ["table"], pairsWith: ["filter-bar", "search-input", "action-bar"], synonyms: ["grid", "datagrid", "spreadsheet", "sortable table"] },
  { kind: "piece", slug: "date-picker", job: "Forms", pack: "base", layer: "core", status: "stable", pairsWith: ["calendar"], synonyms: ["date range", "calendar field"] },
  { kind: "piece", slug: "density-strip", job: "Data", pack: "business", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "description-list", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["key value", "details", "properties"] },
  { kind: "piece", slug: "dialog", job: "Overlays", pack: "base", layer: "core", status: "stable", alternativeTo: ["sheet", "alert-dialog"], pairsWith: ["button", "field"], synonyms: ["modal", "window"] },
  { kind: "piece", slug: "diff", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "document-viewer", job: "Content", pack: "business", layer: "composed", status: "stable" },
  { kind: "piece", slug: "drawer", job: "Overlays", pack: "base", layer: "composed", status: "experimental", alternativeTo: ["sheet"], synonyms: ["bottom sheet"] },
  { kind: "piece", slug: "empty", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["error-state"], synonyms: ["empty state", "no data", "zero state"] },
  { kind: "piece", slug: "error-state", job: "Feedback", pack: "base", layer: "composed", status: "stable", alternativeTo: ["empty"], synonyms: ["404", "not found", "failed"] },
  { kind: "piece", slug: "field", job: "Forms", pack: "base", layer: "core", status: "stable", pairsWith: ["input", "select", "textarea"] },
  { kind: "piece", slug: "file-upload", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["dropzone", "upload"] },
  { kind: "piece", slug: "filter-bar", job: "Forms", pack: "base", layer: "composed", status: "stable", pairsWith: ["data-table"] },
  { kind: "piece", slug: "form", job: "Forms", pack: "base", layer: "core", status: "stable", pairsWith: ["field"] },
  { kind: "piece", slug: "glass-mark", job: "Site", pack: "ambient", layer: "composed", status: "stable" },
  { kind: "piece", slug: "halftone-field", job: "Site", pack: "ambient", layer: "composed", status: "stable" },
  { kind: "piece", slug: "theme-toggle", job: "Forms", pack: "base", layer: "composed", status: "stable", synonyms: ["dark mode", "light mode"] },
  { kind: "piece", slug: "hold-to-confirm", job: "Forms", pack: "base", layer: "composed", status: "internal", redirectTo: "library/confirm-popover" },
  { kind: "piece", slug: "hover-card", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "composed", status: "stable", alternativeTo: ["popover", "tooltip"], synonyms: ["preview card", "profile card"] },
  { kind: "piece", slug: "screen-stage", job: "Content", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "media-slot", job: "Content", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "brand-sphere", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "peek-card", job: "Frame", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "site-column", job: "Frame", pack: "base", layer: "composed", status: "internal", redirectTo: "blocks/editorial-page" },
  { kind: "piece", slug: "image-compare", job: "Content", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "inline-edit", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "inline-select", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "select" },
  { kind: "piece", slug: "input", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "input-group", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "input-otp", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["one time code", "2fa", "verification code"] },
  { kind: "piece", slug: "inspector", job: "Forms", pack: "business", layer: "composed", status: "stable" },
  { kind: "piece", slug: "item", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "kbd", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["key cap", "keyboard key"] },
  { kind: "piece", slug: "label", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "lightbox", job: "Content", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "link", job: "Frame", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "marker", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "menu", job: "Overlays", pack: "base", layer: "core", status: "stable", alternativeTo: ["context-menu", "command"], synonyms: ["dropdown", "actions menu", "kebab", "more menu"] },
  { kind: "piece", slug: "menubar", job: "Frame", pack: "base", layer: "composed", status: "archived", supersededBy: "menu" },
  { kind: "piece", slug: "message", job: "Conversation", pack: "assistant", layer: "composed", status: "stable", pairsWith: ["bubble"] },
  { kind: "piece", slug: "message-scroller", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "meter", job: "Data", pack: "base", layer: "composed", status: "experimental", alternativeTo: ["progress"] },
  { kind: "piece", slug: "native-select", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "select" },
  { kind: "piece", slug: "nav-item", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "navigation-menu", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "notification-inbox", job: "Feedback", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "number-field", job: "Forms", pack: "business", layer: "composed", status: "experimental", synonyms: ["stepper input", "quantity"] },
  { kind: "piece", slug: "orb", job: "Site", pack: "ambient", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "page-grid", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "page-header", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "page-strip", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "paged-reader", job: "Content", pack: "reading", layer: "composed", status: "stable", alternativeTo: ["reader"], pairsWith: ["page-strip", "page-grid", "corner-fold"] },
  { kind: "piece", slug: "reader", job: "Content", pack: "reading", layer: "composed", status: "stable", alternativeTo: ["paged-reader"] },
  { kind: "piece", slug: "pagination", job: "Frame", pack: "base", layer: "composed", status: "experimental", synonyms: ["pager", "pages"] },
  { kind: "piece", slug: "password-input", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "period-picker", job: "Forms", pack: "business", layer: "composed", status: "stable", pairsWith: ["chart", "stat-card"] },
  { kind: "piece", slug: "popover", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "core", status: "stable", alternativeTo: ["hover-card", "tooltip"], synonyms: ["flyout", "bubble"] },
  { kind: "piece", slug: "progress", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["meter", "spinner"], synonyms: ["progress bar", "loading bar"] },
  { kind: "piece", slug: "prompt-box", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental", pairsWith: ["message", "message-scroller"], synonyms: ["composer", "chat input"] },
  { kind: "piece", slug: "pulse", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "prose", job: "Content", pack: "reading", layer: "composed", status: "experimental", alternativeTo: ["text"], synonyms: ["markdown", "rich text", "article"] },
  { kind: "piece", slug: "radio-group", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["select", "segmented-control"] },
  { kind: "piece", slug: "rating", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["stars"] },
  { kind: "piece", slug: "resizable", job: "Frame", pack: "base", layer: "composed", status: "stable", alternativeTo: ["split-layout"], synonyms: ["split pane", "splitter"] },
  { kind: "piece", slug: "rolling-counter", job: "Data", pack: "ambient", layer: "composed", status: "stable" },
  { kind: "piece", slug: "scroll-area", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "scroll-progress", job: "Feedback", pack: "base", layer: "core", status: "internal", redirectTo: "library/scroll-area" },
  { kind: "piece", slug: "search-input", job: "Forms", pack: "base", layer: "composed", status: "stable", synonyms: ["search field", "search bar"] },
  { kind: "piece", slug: "segmented-control", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["tabs", "radio-group", "toggle-group"], synonyms: ["toggle buttons", "view switch"] },
  { kind: "piece", slug: "select", job: "Forms", pack: "base", layer: "core", status: "stable", aliases: ["library/popup"], alternativeTo: ["combobox", "segmented-control", "radio-group"], synonyms: ["dropdown", "picker", "choose one"] },
  { kind: "piece", slug: "separator", job: "Frame", pack: "base", layer: "core", status: "stable", aliases: ["library/separator-with-label"] },
  { kind: "piece", slug: "sheet", job: "Overlays", pack: "base", layer: "core", status: "stable", alternativeTo: ["dialog", "drawer"], synonyms: ["side panel", "slide over", "off canvas"] },
  { kind: "piece", slug: "shortcut-sheet", job: "Overlays", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "sidebar", job: "Frame", pack: "base", layer: "composed", status: "experimental", synonyms: ["side nav", "navigation"] },
  { kind: "piece", slug: "skeleton", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["spinner"], synonyms: ["placeholder", "shimmer", "loading"] },
  { kind: "piece", slug: "slider", job: "Forms", pack: "base", layer: "core", status: "stable", aliases: ["library/range-slider"], synonyms: ["range"] },
  { kind: "piece", slug: "spinner", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["skeleton", "progress"], synonyms: ["loader", "loading"] },
  { kind: "piece", slug: "split-layout", job: "Frame", pack: "base", layer: "composed", status: "stable", alternativeTo: ["resizable"] },
  { kind: "piece", slug: "split-view", job: "Frame", pack: "base", layer: "composed", status: "internal", redirectTo: "library/split-layout" },
  { kind: "piece", slug: "stat-card", job: "Data", pack: "base", layer: "composed", status: "stable", pairsWith: ["chart"], synonyms: ["kpi", "metric"] },
  { kind: "piece", slug: "status-dot", job: "Data", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "stepper", job: "Frame", pack: "base", layer: "composed", status: "experimental", synonyms: ["wizard", "steps"] },
  { kind: "piece", slug: "swatch-picker", job: "Forms", pack: "business", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "switch", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["checkbox"], synonyms: ["toggle", "on off"] },
  { kind: "piece", slug: "table", job: "Data", pack: "base", layer: "core", status: "stable", alternativeTo: ["data-table", "description-list"], synonyms: ["rows", "list"] },
  { kind: "piece", slug: "tabs", job: "Frame", pack: "base", layer: "core", status: "stable", alternativeTo: ["segmented-control"], synonyms: ["tab bar"] },
  { kind: "piece", slug: "tags-input", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["chips input", "multi value"] },
  { kind: "piece", slug: "text", job: "Content", pack: "base", layer: "core", status: "stable", alternativeTo: ["prose"], synonyms: ["paragraph", "help text"] },
  { kind: "piece", slug: "textarea", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "time-picker", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["clock", "hour"] },
  { kind: "piece", slug: "timeline", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "toast", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["alert", "banner"], synonyms: ["snackbar", "notification", "flash message"] },
  { kind: "piece", slug: "toggle", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "toggle-group", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["segmented-control"], synonyms: ["formatting buttons"] },
  { kind: "piece", slug: "toolbar", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "tooltip", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "core", status: "stable", alternativeTo: ["hover-card"], synonyms: ["hint", "title"] },
  { kind: "piece", slug: "tour", job: "Overlays", pack: "base", layer: "composed", status: "stable", synonyms: ["onboarding", "coachmarks", "walkthrough"] },
  { kind: "piece", slug: "trace", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "piece", slug: "tree-view", job: "Data", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "truncate", job: "Data", pack: "base", layer: "composed", status: "stable" },
  // Blocks: ready screens.
  { kind: "block", slug: "starter-list", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "starter-detail", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "starter-settings", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "starter-overview", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "sign-in", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "settings", job: "Forms", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "table-with-filters", job: "Data", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "dashboard-header", job: "Data", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "empty-states", job: "Feedback", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "site-nav", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "footer", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "section-header", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "faq", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "feature-grid", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "steps", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "pricing", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "right-panels", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "questionnaire", job: "Forms", pack: "base", layer: "composed", status: "experimental", aliases: ["library/questionnaire"] },
  { kind: "block", slug: "portfolio-home", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "project-page", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "editorial-page", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "site-hero", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "billing-usage", job: "Data", pack: "business", layer: "composed", status: "experimental" },
  { kind: "block", slug: "team-permissions", job: "Data", pack: "business", layer: "composed", status: "experimental" },
  { kind: "block", slug: "onboarding-checklist", job: "Feedback", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "command-palette", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "reconciliation", job: "Data", pack: "business", layer: "composed", status: "stable" },
  { kind: "block", slug: "unsaved-changes", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "agent-approval", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "block", slug: "today", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "block", slug: "long-read", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  // Patterns: how a screen is arranged.
  { kind: "pattern", slug: "list", status: "stable" },
  { kind: "pattern", slug: "record", status: "stable" },
  { kind: "pattern", slug: "overview", status: "stable" },
  { kind: "pattern", slug: "settings", status: "stable" },
  { kind: "pattern", slug: "sign-in", status: "stable" },
  { kind: "pattern", slug: "first-run", status: "stable" },
  { kind: "pattern", slug: "no-results", status: "stable" },
  { kind: "pattern", slug: "error", status: "stable" },
  { kind: "pattern", slug: "document-check", status: "stable" },
  { kind: "pattern", slug: "unsaved-changes", status: "stable" },
  { kind: "pattern", slug: "review-agent-work", status: "stable" },
  // Foundations.
  { kind: "foundation", slug: "colour", status: "stable" },
  { kind: "foundation", slug: "day-and-night", status: "stable" },
  { kind: "foundation", slug: "icons", status: "stable" },
  { kind: "foundation", slug: "selection", status: "stable", aliases: ["foundations/marks"] },
  { kind: "foundation", slug: "faces", status: "stable" },
  { kind: "foundation", slug: "text", status: "stable", aliases: ["foundations/type"] },
  { kind: "foundation", slug: "headings", status: "stable" },
  { kind: "foundation", slug: "figures", status: "stable" },
  { kind: "foundation", slug: "code", status: "stable" },
  { kind: "foundation", slug: "size", status: "stable" },
  { kind: "foundation", slug: "spacing", status: "stable" },
  { kind: "foundation", slug: "corners", status: "stable", line: "Three radii: 4px, 6px and 12px. Outer is inner plus padding." },
  { kind: "foundation", slug: "layout", status: "stable" },
  { kind: "foundation", slug: "surfaces", status: "stable", aliases: ["foundations/elevation"] },
  { kind: "foundation", slug: "states", status: "stable" },
  { kind: "foundation", slug: "focus", status: "stable" },
  // Motion.
  { kind: "motion", slug: "principles", status: "stable" },
  { kind: "motion", slug: "curves-and-timings", status: "stable", aliases: ["foundations/motion"] },
  { kind: "motion", slug: "springs", status: "stable" },
  { kind: "motion", slug: "reduced-motion", status: "stable" },
  { kind: "motion", slug: "page-transitions", status: "stable" },
  { kind: "motion", slug: "theme-switch", status: "stable", aliases: ["motion/day-and-night"] },
  { kind: "motion", slug: "sidebar-reflow", status: "stable", aliases: ["motion/sidebar-give-back"] },
  { kind: "motion", slug: "resizable-snap", status: "stable" },
  { kind: "motion", slug: "scroll-wave", status: "stable", aliases: ["motion/ticks-ripple"] },
  { kind: "motion", slug: "overlay-entrances", status: "stable" },
  { kind: "motion", slug: "genie", status: "stable" },
  { kind: "motion", slug: "tooltip", status: "stable", aliases: ["motion/tooltip-drop-in"] },
  { kind: "motion", slug: "moving-highlight", status: "stable" },
  { kind: "motion", slug: "drum", status: "stable" },
  { kind: "motion", slug: "spinners", status: "stable" },
  { kind: "motion", slug: "animated-icons", status: "stable" },
  { kind: "motion", slug: "slide-to-confirm", status: "experimental", aliases: ["library/slide-to-confirm"] },
  // Rules: the composition rules, by their anchor.
  { kind: "rule", slug: "one-job-per-screen", status: "stable" },
  { kind: "rule", slug: "one-primary-action-at-most-two-others", status: "stable" },
  { kind: "rule", slug: "at-most-two-bands-before-the-content", status: "stable" },
  { kind: "rule", slug: "sections-not-boxes", status: "stable" },
  { kind: "rule", slug: "metrics-earn-their-place", status: "stable" },
  { kind: "rule", slug: "one-colour-column-per-table", status: "stable" },
  { kind: "rule", slug: "one-problem-one-place", status: "stable" },
  { kind: "rule", slug: "columns-fit-the-panel", status: "stable" },
  { kind: "rule", slug: "long-lists-fold", status: "stable" },
  { kind: "rule", slug: "edit-in-one-place", status: "stable" },
  { kind: "rule", slug: "records-read-top-to-bottom-by-use", status: "stable" },
  { kind: "rule", slug: "build-it-twice", status: "stable" },
  { kind: "rule", slug: "one-page-skeleton", status: "stable" },
]

export { cards, jobs, packs, packInfo, kinds, statuses }
export type { Card, Job, Pack, Kind, Status }
