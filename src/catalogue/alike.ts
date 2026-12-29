// Things that look alike and are for different jobs. Each group has the
// words people use when they describe what they see and don't know its name
// ("a bar across the top"), and its members, each with when to use it. The
// first member is the answer when the ask says nothing more; a member's
// signals are the words that make it the answer instead.
//
// The resolver (packages/cli/bin/resolve.mjs) reads them: an ask that uses a
// group's words gets its members as the options, so nobody ends on the first
// thing with the right name. scripts/catalogue.mjs checks that every member
// is live and writes the groups into catalogue.json.

type Member = { use: string; when: string; signals?: string[] }
type Alike = { name: string; words: string[]; members: Member[] }

const alike: Alike[] = [
  {
    name: "Players",
    words: ["audio player", "recording", "audio"],
    members: [
      { use: "piece/listen-player", when: "One short clip in a row, to play and hear again.", signals: ["short", "clip", "one sentence", "dictation"] },
      { use: "piece/read-along-player", when: "A whole lesson read aloud, with parts, a teacher and a speed.", signals: ["lesson", "audiobook", "read aloud", "chapters", "speed", "long", "skip", "transcript"] },
    ],
  },
  {
    name: "Round moving things",
    words: ["orb", "sphere", "blob", "bubble that moves", "voice visualiser", "voice orb"],
    members: [
      { use: "piece/orb", when: "Decoration for a hero or an empty space. It says nothing.", signals: ["hero", "background", "decoration"] },
      { use: "piece/pulse", when: "What an assistant is doing right now.", signals: ["assistant", "agent", "thinking", "listening", "ai"] },
      { use: "piece/narrator", when: "A voice that reads a long text aloud.", signals: ["voice", "audiobook", "reading", "lesson", "read aloud", "narration"] },
    ],
  },
  {
    name: "Bars across the top",
    words: ["nav bar", "top bar", "top nav", "header bar", "app header", "header", "nav at the top", "bar at the top", "bar across the top", "links across the top", "links at the top", "nav"],
    members: [
      { use: "piece/app-shell", when: "Moving around an app that also has a side list.", signals: ["sidebar", "app frame", "dashboard"] },
      { use: "piece/glass-nav", when: "Three to five places on a bar that floats over the page or a picture.", signals: ["floating", "glass", "pill", "over a picture", "icons", "phone"] },
      { use: "piece/glass-top", when: "The top of a phone or tablet page: back, its name and one action, with no bar.", signals: ["back button", "phone", "mobile", "tablet", "clear glass", "title on scroll"] },
      { use: "combination/top-bar", when: "One bar with an app's links on the left and its tools on the right.", signals: ["toolbar", "tools", "buttons", "links and", "account", "no sidebar", "without a sidebar"] },
      { use: "block/site-nav", when: "The top of a website: its name, links and one action.", signals: ["website", "site", "landing", "marketing"] },
      { use: "piece/navigation-menu", when: "Only the row of links, some opening a panel of more.", signals: ["mega menu", "links that open", "row of links"] },
      { use: "piece/page-header", when: "The top of one page: its title and its actions.", signals: ["title", "page header", "heading"] },
      { use: "piece/toolbar", when: "Tools that act on what is open, not links to other pages.", signals: ["formatting", "editor", "tool buttons"] },
    ],
  },
  {
    name: "Rows of tools",
    words: ["toolbar", "tool bar", "row of tools", "dock", "floating bar", "bottom bar", "bar at the bottom"],
    members: [
      { use: "piece/toolbar", when: "Tools that act on what is open, or a floating dock." },
      { use: "combination/top-bar", when: "One bar with an app's links on the left and its tools on the right.", signals: ["nav", "top", "links", "header"] },
      { use: "piece/action-bar", when: "What can be done to the rows picked in a list.", signals: ["selected", "bulk", "rows"] },
      { use: "combination/list-controls", when: "Search, filter and add, over a list.", signals: ["list", "filter", "search"] },
      { use: "piece/glass-nav", when: "The app's main places on a floating bar.", signals: ["places", "glass", "phone"] },
      { use: "block/unsaved-changes", when: "Save and discard, shown only after a change.", signals: ["save", "unsaved", "discard"] },
    ],
  },
  {
    name: "Side lists",
    words: ["side nav", "side menu", "side bar", "sidebar", "menu on the left", "nav on the left", "left nav", "nav on the side", "list on the left"],
    members: [
      { use: "piece/app-shell", when: "A whole app: the side list, the panel and the top row together.", signals: ["app", "layout"] },
      { use: "piece/sidebar", when: "Only the side list, in a frame of your own." },
      { use: "piece/tree-view", when: "Folders inside folders.", signals: ["folders", "files", "nested"] },
      { use: "piece/nav-item", when: "One row of a side list.", signals: ["one row", "single", "row"] },
    ],
  },
  {
    name: "Switches between views",
    words: ["switch between", "tabs", "tab bar", "pill switch", "buttons joined together", "switcher"],
    members: [
      { use: "piece/tabs", when: "Several views of the same thing, each with its own content." },
      { use: "piece/segmented-control", when: "One small choice that is always on: list or grid, day or week.", signals: ["list or grid", "day or week", "mode", "small", "pill"] },
      { use: "piece/toggle-group", when: "Several buttons that can each be on.", signals: ["several on", "formatting"] },
      { use: "combination/page-tabs", when: "A page's title with its tabs right under it.", signals: ["title", "page", "header"] },
      { use: "piece/button-group", when: "Actions joined together. Nothing stays on.", signals: ["actions", "joined"] },
    ],
  },
  {
    name: "Windows over the page",
    words: ["modal", "window over the page", "opens on top", "overlay", "box that opens", "slides in", "slide in"],
    members: [
      { use: "piece/dialog", when: "A short task that needs all the attention." },
      { use: "combination/form-window", when: "A short form in that window, with its buttons.", signals: ["form", "add new", "create", "fields"] },
      { use: "piece/alert-dialog", when: "A yes or no before something that can't be undone.", signals: ["confirm", "delete", "sure", "warning"] },
      { use: "piece/sheet", when: "A longer task beside the page, which stays in view.", signals: ["side", "right", "slides", "edit a record"] },
      { use: "piece/drawer", when: "From the bottom edge, on a phone.", signals: ["phone", "bottom", "mobile"] },
    ],
  },
  {
    name: "Small things that open beside a control",
    words: ["small box next to", "opens next to", "on hover", "hint", "info icon"],
    members: [
      { use: "piece/tooltip", when: "A few words that name or explain a control." },
      { use: "piece/popover", when: "Something to use: a small form, a few settings.", signals: ["form", "click", "settings"] },
      { use: "piece/hover-card", when: "A preview of a person or a page before the click.", signals: ["preview", "profile", "person"] },
      { use: "piece/menu", when: "A list of actions.", signals: ["actions", "list of"] },
    ],
  },
  {
    name: "Lists that drop down",
    words: ["dropdown", "drop down", "drop down list", "list that opens"],
    members: [
      { use: "piece/select", when: "Pick one value from a short list." },
      { use: "piece/combobox", when: "Pick from a long list by typing.", signals: ["long", "search", "type", "many"] },
      { use: "piece/menu", when: "Run an action. Nothing is chosen or kept.", signals: ["actions", "action", "more", "three dots", "edit delete"] },
      { use: "combination/account-menu", when: "The person's picture, opening their account and Sign out.", signals: ["account", "profile", "sign out", "avatar"] },
    ],
  },
  {
    name: "On and off",
    words: ["on and off", "on off", "tick box", "turn on"],
    members: [
      { use: "piece/switch", when: "It takes effect straight away." },
      { use: "piece/checkbox", when: "It counts once the form is saved.", signals: ["form", "tick", "save", "agree"] },
      { use: "piece/toggle", when: "A button that stays pressed, like Bold.", signals: ["button", "bold", "pressed"] },
      { use: "combination/setting-row", when: "A setting's name and line, with its switch at the end.", signals: ["row", "setting name", "settings list", "description"] },
    ],
  },
  {
    name: "Messages",
    words: ["message to the user", "notification", "notice", "success message", "warning message", "message box", "message that says", "saved message", "warning"],
    members: [
      { use: "piece/toast", when: "Something just happened. It goes away by itself." },
      { use: "piece/alert", when: "Something about this part of the page. It stays.", signals: ["stays", "on the page", "problem", "warn", "box"] },
      { use: "piece/banner", when: "Something about the whole app or site.", signals: ["whole", "top", "top of the page", "everyone", "site wide"] },
      { use: "piece/notification-inbox", when: "A list of what happened, behind a bell.", signals: ["bell", "list", "unread"] },
      { use: "piece/inbox", when: "What people wrote, with the open message beside the list.", signals: ["people wrote", "email", "mail", "reply", "read messages"] },
      { use: "piece/note", when: "An aside inside a text.", signals: ["text", "reading", "lesson"] },
    ],
  },
  {
    name: "Waiting",
    words: ["loading", "loader", "waiting", "progress", "loading bar", "loading screen"],
    members: [
      { use: "piece/spinner", when: "A short wait with no known length." },
      { use: "piece/skeleton", when: "The shape of what is coming is known.", signals: ["list", "page", "card", "placeholder", "screen", "shape"] },
      { use: "piece/progress", when: "How far it has got is known.", signals: ["bar", "percent", "how far", "upload"] },
      { use: "piece/meter", when: "How much is used. Nothing is loading.", signals: ["used", "quota", "limit", "full"] },
    ],
  },
  {
    name: "Boxes",
    words: ["box with a title", "tile", "box", "panel with"],
    members: [
      { use: "piece/card", when: "One thing with its own title and content." },
      { use: "piece/stat-card", when: "One number and how it changed.", signals: ["number", "metric", "figure", "stat"] },
      { use: "combination/chart-card", when: "A title, a chart and the period it covers.", signals: ["chart", "graph"] },
      { use: "piece/item", when: "One row: a picture, two lines and an action.", signals: ["row", "list"] },
      { use: "piece/inspector", when: "The properties of what is picked, down the side.", signals: ["properties", "side"] },
    ],
  },
  {
    name: "Lists of records",
    words: ["list of records", "list of things", "list page", "grid of data", "spreadsheet", "rows and columns"],
    members: [
      { use: "piece/table", when: "Rows to read." },
      { use: "piece/data-table", when: "Rows to sort, filter, pick or page through.", signals: ["sort", "filter", "pick", "select", "spreadsheet", "grid"] },
      { use: "piece/item", when: "A few rows with a picture and two lines, no columns.", signals: ["picture", "avatar", "simple", "few"] },
      { use: "block/starter-list", when: "The whole page: the list, its search and its details.", signals: ["page", "whole", "screen"] },
      { use: "combination/row-actions", when: "A table whose rows have a menu at the end.", signals: ["actions", "menu", "three dots", "edit"] },
    ],
  },
  {
    name: "Nothing to show",
    words: ["nothing here", "empty state", "blank page", "no data", "empty list", "empty"],
    members: [
      { use: "piece/empty", when: "Nothing yet, or nothing matches." },
      { use: "piece/error-state", when: "It should be there and failed to load.", signals: ["failed", "error", "broken"] },
      { use: "block/empty-states", when: "A whole list page with nothing in it.", signals: ["page", "screen", "whole"] },
    ],
  },
  {
    name: "Small labels",
    words: ["pill", "chip", "small label", "status label", "coloured dot"],
    members: [
      { use: "piece/badge", when: "A status or a kind, in a word." },
      { use: "piece/status-dot", when: "The same with a dot, in a dense list.", signals: ["dot", "online"] },
      { use: "piece/filter-bar", when: "A filter that is on and can be taken off.", signals: ["filter", "remove", "x"] },
      { use: "piece/tags-input", when: "Tags people type themselves.", signals: ["tags", "type", "add"] },
    ],
  },
  {
    name: "Things that open and close",
    words: ["expand and collapse", "opens and closes", "arrow that opens", "read more"],
    members: [
      { use: "piece/accordion", when: "A stack of questions or sections." },
      { use: "piece/collapsible", when: "One part of a page, tucked away.", signals: ["one", "extra", "advanced"] },
      { use: "piece/truncate", when: "A long text, cut short.", signals: ["text", "read more", "long"] },
    ],
  },
  {
    name: "Dates",
    words: ["date", "calendar"],
    members: [
      { use: "piece/date-picker", when: "A day or a range, in a form." },
      { use: "piece/calendar", when: "The month, always in view.", signals: ["month grid", "always", "month view", "calendar"] },
      { use: "piece/schedule", when: "A week or a day, by the hour.", signals: ["week view", "day view", "hours", "bookings", "schedule", "timetable"] },
      { use: "piece/period-picker", when: "A month, quarter or year for a report.", signals: ["quarter", "report", "year"] },
      { use: "piece/time-picker", when: "A time of day.", signals: ["time", "hour"] },
    ],
  },
  {
    name: "Search",
    words: ["search", "search bar", "search box", "find something"],
    members: [
      { use: "piece/search-input", when: "Narrows the list it stands over." },
      { use: "combination/list-controls", when: "Search beside filters and the button that adds.", signals: ["filter", "add", "list with"] },
      { use: "block/command-palette", when: "Goes anywhere in the app, from Cmd K.", signals: ["cmd k", "whole app", "everything", "anywhere", "shortcut"] },
      { use: "piece/combobox", when: "Finds one value to put in a form.", signals: ["pick", "choose", "form"] },
    ],
  },
  {
    name: "Steps",
    words: ["steps", "wizard", "step by step", "onboarding"],
    members: [
      { use: "piece/stepper", when: "Where someone is in a flow." },
      { use: "block/questionnaire", when: "One question at a time.", signals: ["question", "questions", "one at a time"] },
      { use: "block/onboarding-checklist", when: "A list of things to set up, in any order.", signals: ["checklist", "set up", "first run", "onboarding"] },
      { use: "piece/tour", when: "Points at parts of the screen in turn.", signals: ["point", "tour", "walk"] },
    ],
  },
  {
    name: "Text fields",
    words: ["text box", "text field", "form field", "input"],
    members: [
      { use: "piece/input", when: "One line of text." },
      { use: "piece/textarea", when: "Several lines.", signals: ["several", "long", "comment", "lines"] },
      { use: "piece/input-group", when: "One line with an icon, a unit or a button inside it.", signals: ["icon", "inside", "unit", "prefix"] },
      { use: "piece/field", when: "The label, the help and the error around any of them.", signals: ["label", "error", "help"] },
    ],
  },
  {
    name: "Numbers",
    words: ["big number", "key numbers", "metrics", "kpi", "numbers at the top"],
    members: [
      { use: "piece/stat-card", when: "Each number in its own box, with its change." },
      { use: "piece/stat-row", when: "A few plain figures on one line.", signals: ["row", "line", "plain"] },
      { use: "combination/chart-card", when: "The number's history, as a chart.", signals: ["chart", "history", "over time", "graph"] },
      { use: "block/starter-overview", when: "The whole page of them.", signals: ["page", "dashboard", "whole"] },
    ],
  },
  {
    name: "Files",
    words: ["upload", "drop files", "attach", "file"],
    members: [
      { use: "piece/file-upload", when: "Take files in, and show how each is doing." },
      { use: "piece/attachment", when: "Show a file that is already there.", signals: ["show", "attached", "already", "download"] },
      { use: "piece/document-viewer", when: "Read the file's pages.", signals: ["read", "view", "pdf", "pages"] },
    ],
  },
]

export { alike }
export type { Alike, Member }
