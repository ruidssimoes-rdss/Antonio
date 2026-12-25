// Pieces that are often wanted together and have no single name: a top bar is
// a Navigation Menu, a Toolbar and an Avatar. Each has a page with a working
// example (src/app/library/demos/combinations.tsx), and the resolver gives
// one as an answer like any piece, so a combination is found before someone
// bends a single piece into it.
//
// A combination is made of live pieces with no look of its own. One that
// needs a look of its own is a piece; one that fills a page is a block.
// scripts/catalogue.mjs checks them and writes them into catalogue.json.

type Combination = {
  slug: string
  name: string
  line: string
  // The pieces in it, as the installer names them.
  parts: string[]
  intents: string[]
}

const combinations: Combination[] = [
  {
    slug: "top-bar",
    name: "Top bar",
    line: "An app's links on the left, its tools and the account on the right.",
    parts: ["navigation-menu", "toolbar", "avatar", "menu"],
    intents: ["top bar with links and tools", "toolbar style nav bar", "nav bar at the top of an app without a sidebar", "menu bar along the top of an app"],
  },
  {
    slug: "list-controls",
    name: "List controls",
    line: "Search, a filter and the button that adds, in one row over a list.",
    parts: ["search-input", "segmented-control", "button"],
    intents: ["search and filter over a list with an add button", "row of controls over a list"],
  },
  {
    slug: "page-tabs",
    name: "Page tabs",
    line: "A page's title and actions, with its tabs under them.",
    parts: ["page-header", "tabs", "badge"],
    intents: ["page title with tabs under it", "tabs with a count"],
  },
  {
    slug: "account-menu",
    name: "Account menu",
    line: "A person's picture that opens their account and Sign out.",
    parts: ["avatar", "menu"],
    intents: ["account menu with sign out", "profile picture that opens a menu", "profile picture menu", "menu that drops down from my photo"],
  },
  {
    slug: "setting-row",
    name: "Setting row",
    line: "A setting's name and one line about it, with its switch at the end.",
    parts: ["item", "switch"],
    intents: ["row with a setting and its switch", "list of settings to turn on and off", "settings list with toggles"],
  },
  {
    slug: "form-window",
    name: "Form in a window",
    line: "A short form over the page, with Cancel and one filled button.",
    parts: ["dialog", "field", "input", "select", "button"],
    intents: ["add something new in a window over the page", "form in a modal with cancel and save"],
  },
  {
    slug: "row-actions",
    name: "Row actions",
    line: "A table whose rows end in a menu, and a question before a delete.",
    parts: ["table", "menu", "alert-dialog"],
    intents: ["menu at the end of each table row", "edit or delete a row in a table"],
  },
  {
    slug: "chart-card",
    name: "Chart card",
    line: "A title that says the point, and the chart that shows it, in one card.",
    parts: ["card", "chart", "segmented-control"],
    intents: ["card with a chart and a period switch", "chart in a box with a title", "card with a graph"],
  },
]

export { combinations }
export type { Combination }
