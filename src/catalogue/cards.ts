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
const packs = ["base", "reading", "learning", "business", "assistant", "marketing", "ambient", "showpieces"] as const

// Each pack's page: its name and its line.
const packInfo: Record<(typeof packs)[number], { name: string; line: string }> = {
  base: { name: "Base", line: "The default install: the core and the general pieces and blocks." },
  reading: { name: "Reading", line: "Long reads, books and lessons, with their contents and progress." },
  learning: { name: "Learning", line: "Courses and lessons: openings, lessons in three views, practice, exams, results and words to learn." },
  business: { name: "Business", line: "Money and operations: periods, documents, checks, billing, teams and records." },
  assistant: { name: "Assistant", line: "Conversations with an assistant: messages, the composer, its state and the steps it took." },
  marketing: { name: "Marketing", line: "Sites: a whole page in sections, pricing, the top bar and screens shown off." },
  ambient: { name: "Ambient", line: "Quiet moving textures and marks for a hero or an empty space." },
  showpieces: { name: "Showpieces", line: "Pictures and pages that move: one on a site, where people should stop and look." },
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
  // Pieces and blocks: what it is in a few words, for the Catalogue list
  // (at most 28 characters, so it fits an even column; no full stop). The line stays the longer say.
  short?: string
  // How it reads to a keyboard and a screen reader, in a line or two.
  a11y?: string
  // The release it arrived in. Required on every card added after 3.10.0.
  since?: string
}

const cards: Card[] = [
  // Pieces: the Library.
  { kind: "piece", slug: "accordion", short: "Headings that open", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["disclosure", "collapse", "faq"] },
  { kind: "piece", slug: "action-bar", short: "Actions for the rows picked", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "activity-calendar", short: "Activity as a heat map", job: "Data", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "alert", short: "A boxed message on the page", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["banner", "toast"], synonyms: ["callout", "notice", "inline message"] },
  { kind: "piece", slug: "alert-dialog", short: "Asks yes or no before acting", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "core", status: "stable", alternativeTo: ["confirm-popover", "dialog"], synonyms: ["confirm", "are you sure", "destructive confirm"] },
  { kind: "piece", slug: "animated-icon", short: "An icon that moves on hover", job: "Site", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "app-shell", short: "An app's frame", job: "Frame", pack: "base", layer: "composed", status: "stable", pairsWith: ["page-header", "command"], synonyms: ["layout", "sidebar layout", "frame", "dashboard layout"] },
  { kind: "piece", slug: "aspect-ratio", short: "Keeps a box's shape", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "attachment", short: "A file with its upload state", job: "Content", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "autocomplete", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "combobox" },
  { kind: "piece", slug: "avatar", short: "A picture or initials", job: "Data", pack: "base", layer: "core", status: "stable", synonyms: ["profile picture", "initials"] },
  { kind: "piece", slug: "badge", short: "A short status or label", job: "Data", pack: "base", layer: "core", status: "stable", synonyms: ["chip", "tag", "pill", "label", "status"] },
  { kind: "piece", slug: "banner", short: "A notice across the page", job: "Feedback", pack: "base", layer: "composed", status: "experimental", alternativeTo: ["alert"], synonyms: ["announcement", "site notice"] },
  { kind: "piece", slug: "brand-mark", short: "An app's logo on a square", job: "Site", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "breadcrumb", short: "Where a page sits, as links", job: "Frame", pack: "base", layer: "core", status: "stable", synonyms: ["trail", "breadcrumbs", "path"] },
  { kind: "piece", slug: "bubble", short: "A chat message bubble", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "piece", slug: "button", short: "Starts an action", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "button-group", short: "Buttons joined as one", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "calendar", short: "A month grid to pick dates", job: "Forms", pack: "base", layer: "core", status: "stable", synonyms: ["month grid", "date grid"] },
  { kind: "piece", slug: "card", short: "A surface for one thing", job: "Frame", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "carousel", short: "Slides to move through", job: "Content", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "chart", short: "Bar, line and area charts", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["graph", "plot"] },
  { kind: "piece", slug: "checkbox", short: "Turns one option on or off", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["switch"], synonyms: ["tick", "check"] },
  { kind: "piece", slug: "code-block", short: "Code with copy", job: "Content", pack: "base", layer: "composed", status: "stable", synonyms: ["snippet", "pre"] },
  { kind: "piece", slug: "collapsible", short: "Shows or hides extra content", job: "Frame", pack: "base", layer: "composed", status: "stable", synonyms: ["disclosure", "expand"] },
  { kind: "piece", slug: "combobox", short: "A field that filters a list", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["select", "search-input"], synonyms: ["autocomplete", "typeahead", "searchable select", "multi select"] },
  { kind: "piece", slug: "command", short: "A searchable command list", job: "Frame", tags: ["Overlays"], pack: "base", layer: "core", status: "stable", synonyms: ["command palette", "cmd k", "spotlight"] },
  { kind: "piece", slug: "confirm-popover", short: "A small ask before a delete", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "composed", status: "experimental", alternativeTo: ["alert-dialog"] },
  { kind: "piece", slug: "context-menu", short: "A menu on right click", job: "Overlays", pack: "base", layer: "composed", status: "stable", alternativeTo: ["menu"], synonyms: ["right click menu"] },
  { kind: "piece", slug: "context-meter", short: "How full the context is", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "copy-button", short: "Copies a value", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "corner-fold", short: "A dog-ear that marks a page", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "data-table", short: "A table that sorts and pages", job: "Data", pack: "base", layer: "composed", status: "stable", alternativeTo: ["table"], pairsWith: ["filter-bar", "search-input", "action-bar"], synonyms: ["grid", "datagrid", "spreadsheet", "sortable table"] },
  { kind: "piece", slug: "date-picker", short: "A field that picks a date", job: "Forms", pack: "base", layer: "core", status: "stable", pairsWith: ["calendar"], synonyms: ["date range", "calendar field"] },
  { kind: "piece", slug: "day-line", short: "A day as one line", job: "Data", pack: "business", layer: "composed", status: "experimental", pairsWith: ["app-shell", "avatar"], synonyms: ["tide", "timeline", "curve"] },
  { kind: "piece", slug: "density-strip", short: "Where rows fall in time", job: "Data", pack: "business", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "description-list", short: "Labels and values", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["key value", "details", "properties"] },
  { kind: "piece", slug: "dialog", short: "A window for a short task", job: "Overlays", pack: "base", layer: "core", status: "stable", alternativeTo: ["sheet", "alert-dialog"], pairsWith: ["button", "field"], synonyms: ["modal", "window"] },
  { kind: "piece", slug: "diff", short: "What changed between texts", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "document-viewer", short: "A scanned document's pages", job: "Content", pack: "business", layer: "composed", status: "stable" },
  { kind: "piece", slug: "drawer", short: "A sheet that rises on touch", job: "Overlays", pack: "base", layer: "composed", status: "experimental", alternativeTo: ["sheet"], synonyms: ["bottom sheet"] },
  { kind: "piece", slug: "empty", short: "When there is nothing yet", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["error-state"], synonyms: ["empty state", "no data", "zero state"] },
  { kind: "piece", slug: "error-state", short: "When content fails to load", job: "Feedback", pack: "base", layer: "composed", status: "stable", alternativeTo: ["empty"], synonyms: ["404", "not found", "failed"] },
  { kind: "piece", slug: "field", short: "A label, an input and help", job: "Forms", pack: "base", layer: "core", status: "stable", pairsWith: ["input", "select", "textarea"] },
  { kind: "piece", slug: "file-upload", short: "Drop files to upload them", job: "Forms", pack: "base", layer: "composed", status: "stable", synonyms: ["dropzone", "upload"] },
  { kind: "piece", slug: "filter-bar", short: "A list's filters as chips", job: "Forms", pack: "base", layer: "composed", status: "stable", pairsWith: ["data-table"] },
  { kind: "piece", slug: "form", short: "A form in fieldsets", job: "Forms", pack: "base", layer: "core", status: "stable", pairsWith: ["field"] },
  { kind: "piece", slug: "glass-mark", short: "António's mark in dots", job: "Site", pack: "ambient", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "halftone-field", short: "A quiet drifting texture", job: "Site", pack: "ambient", layer: "composed", status: "stable" },
  { kind: "piece", slug: "theme-toggle", short: "Switches Day and Night", job: "Forms", pack: "base", layer: "composed", status: "stable", synonyms: ["dark mode", "light mode"] },
  { kind: "piece", slug: "hold-to-confirm", job: "Forms", pack: "base", layer: "composed", status: "internal", redirectTo: "library/confirm-popover" },
  { kind: "piece", slug: "hover-card", short: "Detail on hover", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "composed", status: "stable", alternativeTo: ["popover", "tooltip"], synonyms: ["preview card", "profile card"] },
  { kind: "piece", slug: "schedule", short: "A week or a day by the hour", job: "Data", pack: "business", layer: "composed", status: "experimental", since: "6.6.0", alternativeTo: ["calendar"], pairsWith: ["app-shell"], synonyms: ["week view", "day view", "timetable", "agenda", "shifts"], a11y: "Each day is a named section. An event says its hours and whether it is new, waiting or moved; the days are toggle buttons on a phone." },
  { kind: "piece", slug: "screen-stage", short: "A real screen, shown scaled", job: "Content", pack: "marketing", layer: "composed", status: "stable" },
  { kind: "piece", slug: "media-slot", short: "A place for a picture", job: "Content", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "brand-sphere", short: "A lit mark in brand colour", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "peek-card", short: "A card with a peeking panel", job: "Frame", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "site-column", job: "Frame", pack: "base", layer: "composed", status: "internal", redirectTo: "blocks/editorial-page" },
  { kind: "piece", slug: "site-panels", job: "Frame", pack: "base", layer: "composed", status: "internal", redirectTo: "blocks/editorial-page" },
  { kind: "piece", slug: "site-grid", job: "Frame", pack: "base", layer: "composed", status: "internal", redirectTo: "blocks/editorial-page" },
  { kind: "piece", slug: "image-compare", short: "Before and after", job: "Content", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "inbox", short: "Messages beside the open one", job: "Conversation", pack: "base", layer: "composed", status: "experimental", since: "6.6.0", pairsWith: ["app-shell", "diff", "prompt-box"], synonyms: ["mail", "messages", "email list", "conversations"], a11y: "The list is a navigation landmark, each group a named section. The open row carries aria-current, and an unread one says so. On a phone Back returns to the list. What was put away is announced, and focus goes to its Undo when the button pressed has left the screen." },
  { kind: "piece", slug: "inline-edit", short: "Text that edits in place", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "inline-select", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "select" },
  { kind: "piece", slug: "input", short: "A single line text field", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "input-group", short: "An input with add-ons", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "input-otp", short: "Slots for a one time code", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["one time code", "2fa", "verification code"] },
  { kind: "piece", slug: "inspector", short: "A record's editable fields", job: "Forms", pack: "business", layer: "composed", status: "stable" },
  { kind: "piece", slug: "item", short: "A row with title and actions", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "kbd", short: "A keyboard key cap", job: "Data", pack: "base", layer: "composed", status: "stable", synonyms: ["key cap", "keyboard key"] },
  { kind: "piece", slug: "label", short: "The name for a form control", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "lightbox", short: "An image at full size", job: "Content", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "link", short: "A styled link", job: "Frame", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "marker", short: "A quiet note in a feed", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "menu", short: "Actions from a button", job: "Overlays", pack: "base", layer: "core", status: "stable", alternativeTo: ["context-menu", "command"], synonyms: ["dropdown", "actions menu", "kebab", "more menu"] },
  { kind: "piece", slug: "menubar", job: "Frame", pack: "base", layer: "composed", status: "archived", supersededBy: "menu" },
  { kind: "piece", slug: "message", short: "One turn in a conversation", job: "Conversation", pack: "assistant", layer: "composed", status: "stable", pairsWith: ["bubble"] },
  { kind: "piece", slug: "message-scroller", short: "A chat that follows the end", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "meter", short: "How much is used", job: "Data", pack: "base", layer: "composed", status: "experimental", alternativeTo: ["progress"] },
  { kind: "piece", slug: "native-select", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "select" },
  { kind: "piece", slug: "nav-item", short: "A link in a side list", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "navigation-menu", short: "Top links that open panels", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "notification-inbox", short: "Notifications behind a bell", job: "Feedback", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "invoice", short: "An invoice, paper or phone", job: "Data", pack: "business", layer: "composed", status: "experimental", since: "6.10.0", pairsWith: ["invoice-lines", "paper", "totals"], synonyms: ["bill", "receipt", "quote", "credit note", "invoice pdf"], a11y: "The lines are a table with column headers on paper and a list on a phone; the sums and how to pay are description lists. A status is always a word." },
  { kind: "piece", slug: "invoice-lines", short: "Lines to write and add up", job: "Forms", pack: "business", layer: "composed", status: "experimental", since: "6.10.0", pairsWith: ["totals", "invoice"], synonyms: ["line items", "invoice editor", "order lines", "invoice rows"], a11y: "Each line is a named group and each box has its own label. Enter moves on, Backspace in an empty line removes it, suggestions are a listbox, and an error is tied to its box." },
  { kind: "piece", slug: "paper", short: "A4 pages that print", job: "Content", pack: "business", layer: "composed", status: "experimental", since: "6.10.0", pairsWith: ["totals", "invoice"], synonyms: ["a4", "print", "pdf page", "document page", "printable"], a11y: "Real text in a named section, each page's table with its own column headers. The copy for the printer is hidden from screen readers." },
  { kind: "piece", slug: "totals", short: "Sums at the end of a list", job: "Data", pack: "business", layer: "composed", status: "experimental", since: "6.10.0", pairsWith: ["invoice-lines", "paper"], synonyms: ["subtotal", "vat", "sum", "order summary"], a11y: "A description list, so each amount is read with its label." },
  { kind: "piece", slug: "number-field", short: "A field for numbers", job: "Forms", pack: "business", layer: "composed", status: "experimental", synonyms: ["stepper input", "quantity"] },
  { kind: "piece", slug: "orb", short: "A slowly turning orb", job: "Site", pack: "ambient", layer: "composed", status: "stable" },
  { kind: "piece", slug: "page-grid", job: "Content", pack: "reading", layer: "composed", status: "archived", supersededBy: "section-reader" },
  { kind: "piece", slug: "page-column", short: "What kind of page this is", job: "Frame", pack: "base", layer: "composed", status: "experimental", since: "5.0.0", pairsWith: ["page-header", "app-shell"], synonyms: ["reading column", "form layout", "page layout", "container"], a11y: "Plain containers: a section is a section element, and headings keep the level the page gives them." },
  { kind: "piece", slug: "page-header", short: "A page's title and actions", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "page-strip", short: "Where a paged read is", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "piece", slug: "paged-reader", job: "Content", pack: "reading", layer: "composed", status: "archived", supersededBy: "section-reader" },
  { kind: "piece", slug: "reader", short: "The parts of a long read", job: "Content", pack: "reading", layer: "composed", status: "stable", pairsWith: ["section-reader"] },
  { kind: "piece", slug: "pagination", short: "Pages of a long list", job: "Frame", pack: "base", layer: "composed", status: "experimental", synonyms: ["pager", "pages"] },
  { kind: "piece", slug: "password-input", short: "A password field with Show", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "period-picker", short: "A report's period", job: "Forms", pack: "business", layer: "composed", status: "stable", pairsWith: ["chart", "stat-card"] },
  { kind: "piece", slug: "popover", short: "A panel next to a button", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "core", status: "stable", alternativeTo: ["hover-card", "tooltip"], synonyms: ["flyout", "bubble"] },
  { kind: "piece", slug: "progress", short: "How far a task has got", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["meter", "spinner"], synonyms: ["progress bar", "loading bar"] },
  { kind: "piece", slug: "prompt-box", short: "The composer for an AI chat", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental", pairsWith: ["message", "message-scroller"], synonyms: ["composer", "chat input"] },
  { kind: "piece", slug: "pulse", short: "What an assistant is doing", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "piece", slug: "prose", short: "Formatted text from Markdown", job: "Content", pack: "reading", layer: "composed", status: "experimental", alternativeTo: ["text"], synonyms: ["markdown", "rich text", "article"] },
  { kind: "piece", slug: "radio-group", short: "Pick one of a few options", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["select", "segmented-control"] },
  { kind: "piece", slug: "rating", short: "A score out of five", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["stars"] },
  { kind: "piece", slug: "resizable", short: "Panels with a drag divider", job: "Frame", pack: "base", layer: "composed", status: "stable", alternativeTo: ["split-layout"], synonyms: ["split pane", "splitter"] },
  { kind: "piece", slug: "rolling-counter", short: "A number that rolls", job: "Data", pack: "ambient", layer: "composed", status: "stable" },
  { kind: "piece", slug: "scroll-area", short: "A box with its own scrollbar", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "scroll-progress", job: "Feedback", pack: "base", layer: "core", status: "internal", redirectTo: "library/scroll-area" },
  { kind: "piece", slug: "search-input", short: "A search field", job: "Forms", pack: "base", layer: "composed", status: "stable", synonyms: ["search field", "search bar"] },
  { kind: "piece", slug: "segmented-control", short: "One option on a track", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["tabs", "radio-group", "toggle-group"], synonyms: ["toggle buttons", "view switch"] },
  { kind: "piece", slug: "select", short: "Picks one value from a list", job: "Forms", pack: "base", layer: "core", status: "stable", aliases: ["library/popup"], alternativeTo: ["combobox", "segmented-control", "radio-group"], synonyms: ["dropdown", "picker", "choose one"] },
  { kind: "piece", slug: "separator", short: "A thin dividing line", job: "Frame", pack: "base", layer: "core", status: "stable", aliases: ["library/separator-with-label"] },
  { kind: "piece", slug: "sheet", short: "A panel that slides in", job: "Overlays", pack: "base", layer: "core", status: "stable", alternativeTo: ["dialog", "drawer"], synonyms: ["side panel", "slide over", "off canvas"] },
  { kind: "piece", slug: "shortcut-sheet", short: "Every keyboard shortcut", job: "Overlays", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "sidebar", short: "An app's side navigation", job: "Frame", pack: "base", layer: "composed", status: "experimental", synonyms: ["side nav", "navigation"] },
  { kind: "piece", slug: "skeleton", short: "A placeholder while loading", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["spinner"], synonyms: ["placeholder", "shimmer", "loading"] },
  { kind: "piece", slug: "slider", short: "Picks a value on a track", job: "Forms", pack: "base", layer: "core", status: "stable", aliases: ["library/range-slider"], synonyms: ["range"] },
  { kind: "piece", slug: "sounds", short: "Short sounds and a switch", job: "Feedback", pack: "base", layer: "composed", status: "experimental", since: "6.8.0", synonyms: ["sound effects", "audio feedback", "sfx", "chime", "mute"], a11y: "Sounds only repeat what the screen already says. The switch is a labelled button with aria-pressed; off is a struck-out note, never colour alone, and the choice is kept on the device." },
  { kind: "piece", slug: "spinner", short: "Something is in progress", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["skeleton", "progress"], synonyms: ["loader", "loading"] },
  { kind: "piece", slug: "split-layout", short: "Two cards filling the panel", job: "Frame", pack: "base", layer: "composed", status: "stable", alternativeTo: ["resizable"] },
  { kind: "piece", slug: "split-view", job: "Frame", pack: "base", layer: "composed", status: "internal", redirectTo: "library/split-layout" },
  { kind: "piece", slug: "stat-card", short: "One number and its change", job: "Data", pack: "base", layer: "composed", status: "stable", pairsWith: ["chart"], synonyms: ["kpi", "metric"] },
  { kind: "piece", slug: "status-dot", short: "A dot in a status tone", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "stepper", short: "The steps of a flow", job: "Frame", pack: "base", layer: "composed", status: "stable", synonyms: ["wizard", "steps"] },
  { kind: "piece", slug: "swatch-picker", short: "A colour from the theme", job: "Forms", pack: "business", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "switch", short: "Turns a setting on or off", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["checkbox"], synonyms: ["toggle", "on off"] },
  { kind: "piece", slug: "table", short: "Rows of records", job: "Data", pack: "base", layer: "core", status: "stable", alternativeTo: ["data-table", "description-list"], synonyms: ["rows", "list"] },
  { kind: "piece", slug: "tabs", short: "Switches views in place", job: "Frame", pack: "base", layer: "core", status: "stable", alternativeTo: ["segmented-control"], synonyms: ["tab bar"] },
  { kind: "piece", slug: "tags-input", short: "Typed words as chips", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["chips input", "multi value"] },
  { kind: "piece", slug: "text", short: "Muted notes around a form", job: "Content", pack: "base", layer: "core", status: "stable", alternativeTo: ["prose"], synonyms: ["paragraph", "help text"] },
  { kind: "piece", slug: "textarea", short: "A field for several lines", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "time-picker", short: "A field for a time", job: "Forms", pack: "base", layer: "composed", status: "experimental", synonyms: ["clock", "hour"] },
  { kind: "piece", slug: "timeline", short: "Activity grouped by day", job: "Data", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "toast", short: "A message after an action", job: "Feedback", pack: "base", layer: "core", status: "stable", alternativeTo: ["alert", "banner"], synonyms: ["snackbar", "notification", "flash message"] },
  { kind: "piece", slug: "toggle", short: "A button that stays pressed", job: "Forms", pack: "base", layer: "core", status: "stable" },
  { kind: "piece", slug: "toggle-group", short: "On and off buttons in a row", job: "Forms", pack: "base", layer: "core", status: "stable", alternativeTo: ["segmented-control"], synonyms: ["formatting buttons"] },
  { kind: "piece", slug: "toolbar", short: "A row of buttons and menus", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "piece", slug: "tooltip", short: "A label on hover or focus", job: "Overlays", tags: ["Feedback"], pack: "base", layer: "core", status: "stable", alternativeTo: ["hover-card"], synonyms: ["hint", "title"] },
  { kind: "piece", slug: "tour", short: "A guided walk of a screen", job: "Overlays", pack: "base", layer: "composed", status: "stable", synonyms: ["onboarding", "coachmarks", "walkthrough"] },
  { kind: "piece", slug: "trace", short: "The steps an agent took", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "piece", slug: "tree-view", short: "Folders and files that open", job: "Data", pack: "base", layer: "composed", status: "experimental" },
  { kind: "piece", slug: "truncate", short: "Long text cut short", job: "Data", pack: "base", layer: "composed", status: "stable" },
  // Blocks: ready screens.
  { kind: "piece", slug: "course-frame", short: "A course screen's frame", job: "Frame", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "A quiet top row with a back button and the tools; with a sidebar, App Shell's sidebar look. The dock at the foot is inert until the opener has scrolled away. The foot Toolbar is labelled and every control in it is a real button." },
  { kind: "piece", slug: "intro-card", short: "A picture to open a page", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "The title is the page's heading (h1 unless titleAs says otherwise). The picture is decoration, its foot dark enough for white words on any photo; the back button is named; a score's figures are a description list." },
  { kind: "piece", slug: "stat-row", short: "A few figures in a row", job: "Data", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "A description list: each figure is read with its label." },
  { kind: "piece", slug: "question", short: "One question in a list", job: "Forms", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Questions are an ordered list; the open one carries aria-current. An answered one is a button that opens its review (aria-expanded) and names right or wrong; waiting ones are inert." },
  { kind: "piece", slug: "exam-part", short: "One part of an exam", job: "Forms", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Each part is a section with its name as a heading. A done part opens from a button with aria-expanded; the current one carries aria-current." },
  { kind: "piece", slug: "section-reader", short: "A read in three views", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "The view switch is a Segmented Control. In Pages the arrow keys turn and focus moves to the new heading; the foot nav names the previous and next sections. Grid cards are buttons with aria-current on the current page." },
  { kind: "piece", slug: "word-card", short: "A word with its meaning", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "The word carries its language (lang) and the listen button is named after it." },
  { kind: "piece", slug: "word-list", short: "Words as rows with status", job: "Data", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "A list; each word carries its language (lang), its status is a Badge and each listen button is named after its word." },
  { kind: "piece", slug: "forms-table", short: "A word's forms by tense", job: "Data", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "A real table with a caption and row and column headers where there is room; on a narrow width a Segmented Control picks the set and each form has a named listen button." },
  { kind: "piece", slug: "course-outline", short: "Lessons or chapters in order", job: "Data", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "An ordered list; the current row carries aria-current, a done row says so in words. A folded route opens from a button with aria-expanded." },
  { kind: "piece", slug: "flashcard", short: "A card to recall a word", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "The answer is announced when it shows (aria-live); the pile behind is hidden from screen readers." },
  { kind: "piece", slug: "answer-field", short: "A typed answer, marked", job: "Forms", pack: "learning", layer: "composed", status: "experimental", since: "3.21.0", a11y: "A form, so Enter checks. The field is labelled and points at the result with aria-describedby; a wrong answer sets aria-invalid. Answer Scene's line is a quote with its language set." },
  { kind: "piece", slug: "listen-player", short: "A short recording to play", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.21.0", a11y: "Play names itself Play or Pause, the slower take is a toggle with aria-pressed and the Progress line is labelled. The waveform is a range that the arrow keys move and that says its time. A file that did not load is announced, and the button becomes Try again." },
  { kind: "piece", slug: "read-along-player", short: "Controls for a read lesson", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "6.7.0", alternativeTo: ["listen-player"], pairsWith: ["read-along", "your-turn", "narrator"], synonyms: ["audio player", "audiobook", "playback bar", "narration", "podcast player"], a11y: "A named group; every control is labelled and at least 44 under a finger. Space plays and pauses and left and right skip, unless a field or a control has the focus. Playing, paused and a new part are announced. Listen is a dialog: focus starts on play and Escape goes back." },
  { kind: "piece", slug: "glass-nav", short: "Main places on glass", job: "Frame", pack: "base", layer: "composed", status: "experimental", since: "6.16.0", alternativeTo: ["app-shell", "toolbar"], pairsWith: ["command", "media-slot"], synonyms: ["floating nav", "pill nav", "bottom nav", "tab bar", "glass bar", "icon nav", "dock nav"], a11y: "A named nav of links; the open place has aria-current. Every link is named, also while only its icon shows, and is at least 44 tall. Tooltips open on focus too. Reduced motion places the pill without a glide." },
  { kind: "piece", slug: "glass-top", short: "A phone's top with no bar", job: "Frame", pack: "base", layer: "composed", status: "experimental", since: "6.16.0", alternativeTo: ["page-header", "app-shell"], pairsWith: ["glass-nav", "media-slot"], synonyms: ["mobile header", "phone header", "back button", "clear glass buttons", "title on scroll", "floating header"], a11y: "A header of named buttons, each at least 44 tall. The capsule can be focused only while it shows the page's name, and says that it goes back to the top. Reduced motion changes the name without a slide and jumps to the top." },
  { kind: "piece", slug: "narrator", short: "A voice that reads aloud", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "6.9.0", alternativeTo: ["pulse", "orb"], pairsWith: ["read-along-player", "your-turn"], synonyms: ["voice bubble", "voice orb", "audiobook", "visualiser", "sound wave"], a11y: "Hidden from a screen reader: the player beside it says what plays, waits or stops. Reduced motion draws one still frame for each state." },
  // 6.14.0: pieces that move by hand, for apps and for sites.
  { kind: "piece", slug: "job-tree", short: "One job, several helpers", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["trace"], pairsWith: ["activity-strip"], synonyms: ["subagents", "parallel tasks", "agent tree", "task tree"], a11y: "Each job says its name, state and note as text; the buttons of a question are in the reading order, under it." },
  { kind: "piece", slug: "activity-strip", short: "What is running, up top", job: "Conversation", pack: "assistant", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["trace"], pairsWith: ["job-tree"], synonyms: ["dynamic island", "live activity", "status strip"], a11y: "A button that says the step at work and whether it is open; each new step is read out politely." },
  { kind: "piece", slug: "spending-limit", short: "Spent, and where it stops", job: "Data", pack: "business", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["meter"], pairsWith: ["stat-card"], synonyms: ["budget", "usage limit", "spend cap", "credits"], a11y: "The limit is a slider with arrow keys and says its sum; spenders are buttons with their amounts." },
  { kind: "piece", slug: "call-card", short: "A call that is on", job: "Conversation", pack: "base", layer: "composed", status: "experimental", since: "6.14.0", pairsWith: ["avatar"], synonyms: ["voice call", "huddle", "meeting", "video call", "join a call"], a11y: "Who talks is said in words; mute and camera are toggles that say their state." },
  { kind: "piece", slug: "site-fill", short: "A form from a website", job: "Forms", pack: "base", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["form"], pairsWith: ["setup-view"], synonyms: ["autofill", "import from website", "brand import", "onboarding from url"], a11y: "The fields are a list of names and values, and the end of the reading is announced." },
  { kind: "piece", slug: "setup-view", short: "Set up while looking at it", job: "Frame", pack: "base", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["stepper"], pairsWith: ["site-fill"], synonyms: ["onboarding", "setup wizard", "live preview", "first run"], a11y: "The picture is hidden from a screen reader; the question is a heading with its own fields and buttons." },
  { kind: "piece", slug: "picture-questions", short: "Questions, each pictured", job: "Site", pack: "marketing", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["accordion"], synonyms: ["faq", "frequently asked questions"], a11y: "Each question is a button that opens its answer, one at a time." },
  { kind: "piece", slug: "opening-bar", short: "A site menu that opens down", job: "Site", pack: "marketing", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["navigation-menu"], pairsWith: ["sky-hero"], synonyms: ["hamburger menu", "overlay menu", "fullscreen menu", "site menu"], a11y: "A nav with a button that says Menu or Close; Escape and choosing a page close it." },
  { kind: "piece", slug: "page-lines", short: "A line for each part", job: "Content", pack: "reading", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["course-outline"], pairsWith: ["reader"], synonyms: ["table of contents", "minimap", "scroll spy", "on this page"], a11y: "A nav of buttons, each with the name of its part; the current one is marked." },
  { kind: "piece", slug: "quick-question", short: "One question, then gone", job: "Feedback", pack: "base", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["rating"], pairsWith: ["drop-note"], synonyms: ["micro survey", "feedback prompt", "nps", "poll"], a11y: "A named group of buttons; the thanks are read out politely and Escape sends it away." },
  { kind: "piece", slug: "drop-note", short: "A note to the people behind", job: "Feedback", pack: "base", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["quick-question"], synonyms: ["feedback widget", "contact button", "send feedback"], a11y: "A button that opens a small form; Escape closes it and keeps the words." },
  { kind: "piece", slug: "slide-to-confirm", short: "Slide it to say yes", job: "Forms", pack: "base", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["confirm-popover", "alert-dialog"], synonyms: ["swipe to confirm", "slide to pay", "slide to unlock", "swipe button"], a11y: "With a keyboard, hold Enter or Space for a second. What came of it is read out." },
  { kind: "piece", slug: "discount-code", short: "A code that becomes a ticket", job: "Forms", pack: "business", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["input-group"], pairsWith: ["totals"], synonyms: ["coupon", "promo code", "voucher", "gift code"], a11y: "A labelled field with its error under it; the ticket and the new price are read out." },
  { kind: "piece", slug: "price-builder", short: "A price people build", job: "Site", pack: "business", layer: "composed", status: "experimental", since: "6.14.0", pairsWith: ["totals"], synonyms: ["price calculator", "quote builder", "estimate", "configurator"], a11y: "Every choice is a labelled control, and the price is read out when it settles." },
  { kind: "piece", slug: "share-drip", short: "Share from the picture", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["share menu", "social share", "gooey menu"], a11y: "A button that opens a row of named buttons; Escape closes it." },
  { kind: "piece", slug: "hand-fan", short: "Pictures held like cards", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["card fan", "fanned cards", "hand of cards"], a11y: "Every card is a button with the picture's name." },
  { kind: "piece", slug: "picture-row", short: "A row where one opens", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["expanding gallery", "accordion gallery", "image accordion"], a11y: "Every picture is a button with its name; the arrow keys go along the row." },
  { kind: "piece", slug: "lamp-table", short: "Pictures under one lamp", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["infinite canvas", "spotlight gallery", "endless grid"], a11y: "The arrow keys slide the table, Enter lifts the picture under the lamp and Escape puts it back." },
  { kind: "piece", slug: "bay-window", short: "A card with distance in it", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["parallax card", "depth card", "portal"], a11y: "A button that says where it leads; Escape steps back." },
  { kind: "piece", slug: "picture-ball", short: "A ball of pictures to flick", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["image sphere", "globe gallery", "3d gallery"], a11y: "The arrow keys turn it, and the picture in front says its name." },
  { kind: "piece", slug: "curved-wall", short: "A wall that bends round you", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["curved gallery", "panorama", "marquee of images"], a11y: "One named picture to a screen reader; the arrow keys walk along it." },
  { kind: "piece", slug: "hanging-cloth", short: "A picture on moving cloth", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["cloth simulation", "flag", "fabric"], a11y: "A button; Enter hangs the next picture and its name is read out." },
  { kind: "piece", slug: "paper-swallow", short: "A folded bird that flies", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["empty"], synonyms: ["origami", "bird", "404 illustration"], a11y: "A named picture; Enter startles it and the arrow keys turn it." },
  { kind: "piece", slug: "radio-dial", short: "Tune between a few places", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["radio", "tuner", "knob menu"], a11y: "The dial is a slider with arrow keys that says the place; the names on the screen are buttons." },
  { kind: "piece", slug: "book-shelf", short: "Books that slide out", job: "Content", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", pairsWith: ["reader"], synonyms: ["bookshelf", "library", "book covers", "reading list"], a11y: "Each spine is a button that says its title; Escape puts the book back." },
  { kind: "piece", slug: "folder-stack", short: "Folders that slide up", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["tabs"], synonyms: ["stacked cards", "sticky cards", "card stack"], a11y: "A region that scrolls, with a button for each folder." },
  { kind: "piece", slug: "soaked-quotes", short: "Words, and colour soaking in", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["testimonials", "reviews", "quotes"], a11y: "Each quote is a button and reads as text whether it is coloured or not." },
  { kind: "piece", slug: "sand-words", short: "Lines the wind takes away", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["particle text", "text dissolve", "dust text"], a11y: "A button; each line is read out as it comes." },
  { kind: "piece", slug: "work-pile", short: "Work to throw through", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["flashcard"], synonyms: ["card stack", "swipe cards", "tinder cards", "portfolio"], a11y: "A button that says what is on top; the arrow keys throw it." },
  { kind: "piece", slug: "coast-walk", short: "A road down the coast", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["map story", "scroll map", "route", "journey", "stamps"], a11y: "A dot with the stop's name for each stop; pressing one goes there. The map is hidden from a screen reader." },
  { kind: "piece", slug: "five-suns", short: "A welcome, once", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["welcome screen", "intro animation", "splash"], a11y: "What stands under it cannot be reached until it is there; with reduced motion that is at once." },
  { kind: "piece", slug: "dropped-prints", short: "Photo prints on a desk", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["polaroid", "photo stack", "photo prints"], a11y: "A button that says the picture on top; Enter goes on." },
  { kind: "piece", slug: "falling-pictures", short: "A title pictures fall from", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["image trail", "mouse trail", "cursor trail"], a11y: "Only the title is read; the pictures are decoration and take no presses." },
  { kind: "piece", slug: "sky-hero", short: "A picture, then the page", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["page-header"], pairsWith: ["opening-bar", "sticker-foot"], synonyms: ["hero", "landing hero", "parallax hero", "scroll reveal text"], a11y: "The title is the page's heading and is read whole." },
  { kind: "piece", slug: "sticker-foot", short: "A foot with stickers on it", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", pairsWith: ["sky-hero"], synonyms: ["footer", "big footer", "stickers"], a11y: "Each sticker is a button that the arrow keys move; the name is text." },
  { kind: "piece", slug: "letter-name", short: "A name made of letters", job: "Site", pack: "showpieces", layer: "composed", status: "experimental", since: "6.14.0", synonyms: ["ascii art", "text made of letters", "type art"], a11y: "One picture with the name as its text." },
  { kind: "piece", slug: "feature-shows", short: "Features shown doing it", job: "Site", pack: "marketing", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["drawn-squares"], synonyms: ["features section", "feature grid", "bento"], a11y: "A list of names; the scenes are hidden from a screen reader and rest off screen." },
  { kind: "piece", slug: "drawn-squares", short: "Four promises, drawn", job: "Site", pack: "marketing", layer: "composed", status: "experimental", since: "6.14.0", alternativeTo: ["feature-shows"], synonyms: ["how it works", "steps section", "line drawings"], a11y: "Four names as text; the drawings are hidden from a screen reader." },
  { kind: "piece", slug: "read-along", short: "Marks the words being said", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "6.7.0", pairsWith: ["read-along-player", "prose", "word-list"], synonyms: ["karaoke", "transcript", "follow the voice", "highlight while reading"], a11y: "The mark is not announced; it is a shape behind the words, outlined in forced colours. A clip takes focus and Enter plays from it. Reduced motion jumps instead of scrolling." },
  { kind: "piece", slug: "your-turn", short: "A pause to answer out loud", job: "Feedback", pack: "learning", layer: "composed", status: "experimental", since: "6.7.0", alternativeTo: ["timer"], pairsWith: ["read-along-player"], synonyms: ["countdown", "speaking exercise", "say it out loud", "pause"], a11y: "Your turn is announced when the count starts; the seconds are not. The answer carries its language." },
  { kind: "piece", slug: "word-tiles", short: "Build a sentence from words", job: "Forms", pack: "learning", layer: "composed", status: "experimental", since: "3.21.0", a11y: "The sentence and the tray are labelled groups of buttons with their language set; a used word leaves the tray's tab order." },
  { kind: "piece", slug: "chat-test", short: "A test as a conversation", job: "Forms", pack: "learning", layer: "composed", status: "experimental", since: "6.12.0", alternativeTo: ["question"], pairsWith: ["chat-question", "intro-card", "timer"], synonyms: ["quiz", "chat quiz", "conversational form", "conversation test", "chatbot quiz"], a11y: "One main heading. Each question is a named group that takes the focus when it arrives, so it is read out; with a mouse the field takes it. Marks say right, almost or wrong in words; one that comes while you answer is announced, and the focus moves to Next. Enter sends. Reduced motion fades new messages in place and scrolls at once." },
  { kind: "piece", slug: "chat-question", short: "A question as a message", job: "Forms", pack: "learning", layer: "composed", status: "experimental", since: "6.12.0", alternativeTo: ["question"], pairsWith: ["chat-test"], synonyms: ["quick replies", "message with choices", "picture choice", "true or false", "match the words", "find the mistake"], a11y: "Choices are buttons with aria-pressed and their language set; pictures are named by their label. The sentence being written is announced as it changes. An answer is a button that says it can be changed. A mark is announced when it appears." },
  { kind: "piece", slug: "timer", short: "The time left on a test", job: "Feedback", pack: "learning", layer: "composed", status: "experimental", since: "3.22.0", a11y: "The clock is role timer and stays quiet; a polite line says when the last minutes start and when time is up." },
  { kind: "piece", slug: "note", short: "A tinted aside in the text", job: "Feedback", pack: "learning", layer: "composed", status: "experimental", since: "3.23.0", alternativeTo: ["alert"], synonyms: ["callout", "good to know", "watch out", "tip"], a11y: "A plain aside: the title and text are read in order. The icon is decoration; the title carries the meaning." },
  { kind: "piece", slug: "scene", short: "A drawn picture in the brand", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.23.0", alternativeTo: ["halftone-field"], synonyms: ["cover", "illustration", "placeholder picture"], a11y: "Decoration only: hidden from screen readers." },
  { kind: "block", slug: "starter-list", short: "A list of people", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "starter-detail", short: "One booking in full", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "starter-settings", short: "Settings as quiet rows", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "starter-overview", short: "Figures, who waits, today", job: "Frame", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "sign-in", short: "Sign in, sign up and reset", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "settings", short: "Account settings in sections", job: "Forms", pack: "base", layer: "composed", status: "archived", supersededBy: "starter-settings" },
  { kind: "block", slug: "table-with-filters", short: "A list page with filters", job: "Data", pack: "base", layer: "composed", status: "archived", supersededBy: "starter-list" },
  { kind: "block", slug: "dashboard-header", short: "Metrics and a heatmap", job: "Data", pack: "base", layer: "composed", status: "archived", supersededBy: "starter-overview" },
  { kind: "block", slug: "empty-states", short: "First run, no results, error", job: "Feedback", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "site-nav", short: "The top of a site", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "footer", short: "The end of a site", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "section-header", short: "The head of a page section", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "faq", short: "Questions in an Accordion", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "feature-grid", short: "Six features, three across", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "steps", short: "How it works, in four steps", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "pricing", short: "Plans, monthly or yearly", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "right-panels", short: "App Shell's docked panels", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "questionnaire", short: "One question at a time", job: "Forms", pack: "base", layer: "composed", status: "experimental", aliases: ["library/questionnaire"] },
  { kind: "block", slug: "portfolio-home", short: "One person's front page", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "project-page", short: "A short case study", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "editorial-page", short: "A one-page business site", job: "Site", pack: "marketing", layer: "composed", status: "experimental" },
  { kind: "block", slug: "site-hero", short: "The top of a front page", job: "Site", pack: "marketing", layer: "composed", status: "archived", supersededBy: "editorial-page" },
  { kind: "block", slug: "invoices", short: "Write, send, get paid", job: "Data", pack: "business", layer: "composed", status: "experimental", since: "6.10.0", pairsWith: ["invoice-lines", "invoice", "totals"], synonyms: ["invoicing", "accounts receivable", "bookkeeping"], a11y: "App Shell's landmarks. What stops a send is said under its box and focus goes there; every step that can be undone says so in a toast." },
  { kind: "block", slug: "invoice-page", short: "What a customer opens", job: "Content", pack: "business", layer: "composed", status: "experimental", since: "6.10.0", pairsWith: ["invoice"], synonyms: ["hosted invoice", "pay page", "invoice link"], a11y: "One main landmark. Copying says so to a screen reader." },
  { kind: "block", slug: "billing-usage", short: "Usage against the plan", job: "Data", pack: "business", layer: "composed", status: "experimental" },
  { kind: "block", slug: "team-permissions", short: "Members, roles and invites", job: "Data", pack: "business", layer: "composed", status: "experimental" },
  { kind: "block", slug: "onboarding-checklist", short: "First-run setup checklist", job: "Feedback", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "command-palette", short: "A full Cmd+K palette", job: "Frame", pack: "base", layer: "composed", status: "experimental" },
  { kind: "block", slug: "reconciliation", short: "A bill checked line by line", job: "Data", pack: "business", layer: "composed", status: "stable" },
  { kind: "block", slug: "unsaved-changes", short: "Save once something changes", job: "Forms", pack: "base", layer: "composed", status: "stable" },
  { kind: "block", slug: "messages", short: "An inbox with replies ready", job: "Conversation", pack: "base", layer: "composed", status: "experimental", since: "6.6.0", a11y: "App Shell's landmarks, one main heading per message. Each change is a button; what changes is read out as the review moves on." },
  { kind: "block", slug: "week", short: "A week, what changed lit", job: "Data", pack: "business", layer: "composed", status: "experimental", since: "6.6.0", a11y: "App Shell's landmarks. Each day is a named section and each lesson a button that says its hours and whether it moved." },
  { kind: "block", slug: "agent-approval", short: "The one thing left to decide", job: "Conversation", pack: "assistant", layer: "composed", status: "stable" },
  { kind: "block", slug: "today", short: "A learner's first page", job: "Content", pack: "reading", layer: "composed", status: "experimental" },
  { kind: "block", slug: "long-read", short: "A lesson or a long read", job: "Content", pack: "reading", layer: "composed", status: "stable" },
  { kind: "block", slug: "course-home", short: "Where a learner lands", job: "Content", pack: "learning", layer: "composed", status: "archived", supersededBy: "chapter", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "chapter", short: "A chapter or a course home", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "read-along-lesson", short: "A lesson to read and hear", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "6.7.0", pairsWith: ["read-along-player", "read-along"], a11y: "One main heading. The lesson reads the same with the voice off; the bar joins the page only once the voice is started." },
  { kind: "block", slug: "lesson", short: "A lesson in three views", job: "Content", pack: "learning", layer: "composed", status: "archived", supersededBy: "long-read", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "practice", short: "Practice on one page", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "chapter-test", short: "A test you chat through", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "6.12.0", pairsWith: ["chat-test", "chapter"], a11y: "Every state has one main heading. Focus follows the conversation from question to question, to Hand in and to the score." },
  { kind: "block", slug: "exam", short: "An exam in parts", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "results", short: "A score and the answers", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "verb-forms", short: "A verb in every tense", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "words", short: "A word list to filter", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "word", short: "One word's page", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
  { kind: "block", slug: "flashcards", short: "A review, card by card", job: "Content", pack: "learning", layer: "composed", status: "experimental", since: "3.19.0", a11y: "Every state has one main heading; the sidebar state uses App Shell's own landmarks and Search." },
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
  { kind: "foundation", slug: "colour", status: "stable", synonyms: ["color", "colors", "colours", "palette", "greys"] },
  { kind: "foundation", slug: "day-and-night", status: "stable", synonyms: ["dark mode", "light mode", "theme", "themes", "day", "night"] },
  { kind: "foundation", slug: "icons", status: "stable", synonyms: ["icon", "iconography"] },
  { kind: "foundation", slug: "selection", status: "stable", aliases: ["foundations/marks"] },
  { kind: "foundation", slug: "faces", status: "stable", synonyms: ["font", "fonts", "typeface", "weight", "bold", "heavy"] },
  { kind: "foundation", slug: "text", status: "stable", aliases: [], synonyms: ["type", "typography", "font size"] },
  { kind: "foundation", slug: "headings", status: "stable" },
  { kind: "foundation", slug: "figures", status: "stable" },
  { kind: "foundation", slug: "code", status: "stable" },
  { kind: "foundation", slug: "size", status: "stable" },
  { kind: "foundation", slug: "spacing", status: "stable", synonyms: ["space", "padding", "margin", "gap"] },
  { kind: "foundation", slug: "corners", status: "stable", synonyms: ["radius", "radii", "rounded", "border radius"], line: "Three radii: 4px, 6px and 12px. Outer is inner plus padding." },
  { kind: "foundation", slug: "layout", status: "stable" },
  { kind: "foundation", slug: "surfaces", status: "stable", aliases: ["foundations/elevation"], synonyms: ["shadow", "shadows", "elevation", "depth"] },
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
  { kind: "motion", slug: "slide-to-confirm", status: "experimental" },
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
