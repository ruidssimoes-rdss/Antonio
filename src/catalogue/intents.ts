// What people and agents ask for, and which piece answers. Each entry names
// a piece or block ("piece/select") with the intents it answers, verb first
// as someone would ask ("pick one option from a list"), and the pick rules
// that send a nearby ask elsewhere: when the ask has one of the signals, the
// piece in use answers instead, for the reason in when.
//
// scripts/catalogue.mjs checks every entry (a live item, intents that no
// other item claims word for word, rules that point at live items) and
// writes them into catalogue.json. Search, /llms.txt, /resolve and the
// installer's resolve and MCP tools all read them through one resolver
// (packages/cli/bin/resolve.mjs), so the same ask gets the same piece
// everywhere.

type PickRule = { when: string; signals: string[]; use: string }
type Intents = { intents: string[]; notFor?: PickRule[] }

const intents: Record<string, Intents> = {
  // Forms
  "piece/button": { intents: ["start an action", "submit a form", "add a primary action to a page", "icon only button"] },
  "piece/button-group": { intents: ["join related buttons into one control", "split button with a menu"] },
  "piece/input": {
    intents: ["type a single line of text", "text field", "enter an email or name"],
    notFor: [
      { when: "the text runs to several lines", signals: ["multiline", "paragraph", "several lines", "comment", "long text"], use: "textarea" },
      { when: "it is a password", signals: ["password"], use: "password-input" },
      { when: "it is a number with steps, limits or a currency", signals: ["number", "amount", "currency", "quantity", "price"], use: "number-field" },
      { when: "it searches a list or the app", signals: ["search"], use: "search-input" },
    ],
  },
  "piece/input-group": { intents: ["put an icon or button inside a text field", "field with a prefix or suffix", "label inside the field"] },
  "piece/textarea": { intents: ["type several lines of text", "write a comment or note", "multiline text field"] },
  "piece/password-input": { intents: ["enter a password", "show or hide a password", "password strength hint"] },
  "piece/number-field": { intents: ["enter a number with steppers", "enter an amount of money", "enter a percentage"] },
  "piece/search-input": { intents: ["search a list", "search field with clear button"] },
  "piece/label": { intents: ["name a form control"] },
  "piece/field": { intents: ["label input and error text together", "show a validation error under a field", "help text under a field"] },
  "piece/form": { intents: ["build a form with sections", "group fields into fieldsets", "show errors on submit"] },
  "piece/checkbox": {
    intents: ["turn one option on or off in a form", "pick several options from a list", "agree to terms"],
    notFor: [{ when: "a setting takes effect straight away", signals: ["setting", "instantly", "immediately", "straight away", "preference"], use: "switch" }],
  },
  "piece/switch": {
    intents: ["turn a setting on or off straight away", "enable or disable a feature"],
    notFor: [{ when: "the choice only counts once the form is saved", signals: ["form", "submit", "terms", "agree", "several"], use: "checkbox" }],
  },
  "piece/radio-group": { intents: ["pick one option with all options visible", "choose one of a few labelled options"] },
  "piece/select": {
    intents: ["pick one option from a list", "dropdown to choose a value", "choose one from a short list"],
    notFor: [
      { when: "the list is long (more than about 10 options) or loads as people type", signals: ["many", "long list", "searchable", "search", "type to filter", "async", "load", "filter", "hundreds", "countries"], use: "combobox" },
      { when: "two to four options should all stay in view", signals: ["visible", "in view", "handful", "two", "three", "four"], use: "radio-group" },
    ],
  },
  "piece/combobox": {
    intents: ["pick from a long list by typing", "searchable select", "autocomplete a value", "pick several options with search", "pick a country from a long list"],
    notFor: [{ when: "the list is short and fixed (under about 10 options)", signals: ["short", "few"], use: "select" }],
  },
  "piece/segmented-control": { intents: ["switch between a few views or modes", "pick exactly one of two to five options on one track", "pick a size small medium or large"] },
  "piece/toggle": { intents: ["a button that stays pressed", "bold or italic button"] },
  "piece/toggle-group": {
    intents: ["several on and off buttons in a row", "formatting buttons"],
    notFor: [{ when: "exactly one option is on at a time", signals: ["exactly one", "only one", "single"], use: "segmented-control" }],
  },
  "piece/slider": { intents: ["pick a value on a track", "pick a range between two values", "volume or price range"] },
  "piece/calendar": {
    intents: ["show a month grid to pick dates", "pick a range of dates on a calendar"],
    notFor: [{ when: "it sits in a form as a field", signals: ["field", "form", "input"], use: "date-picker" }],
  },
  "piece/date-picker": {
    intents: ["pick a date", "pick a date range", "date field with presets"],
    notFor: [
      { when: "the ask is a report period: a month, quarter or year", signals: ["month", "quarter", "year", "period", "report"], use: "period-picker" },
      { when: "it is a time of day", signals: ["time", "hour", "minute"], use: "time-picker" },
    ],
  },
  "piece/period-picker": { intents: ["pick a report period", "step through months or quarters"] },
  "piece/time-picker": { intents: ["pick a time of day", "enter hours and minutes"] },
  "piece/input-otp": { intents: ["enter a one time code", "verification code"] },
  "piece/file-upload": { intents: ["upload files", "drop files to upload", "attach a file"] },
  "piece/tags-input": { intents: ["type tags into a field", "add several keywords"] },
  "piece/inline-edit": { intents: ["edit text where it sits", "rename in place"] },
  "piece/inspector": { intents: ["edit a record's properties in a panel"] },
  "piece/filter-bar": { intents: ["filter a list with chips", "show active filters"] },
  "piece/action-bar": { intents: ["act on selected rows", "bulk actions on a list"] },
  "piece/copy-button": { intents: ["copy a value to the clipboard", "copy a command"] },
  "piece/swatch-picker": { intents: ["pick a colour for a tag"] },
  "piece/rating": { intents: ["give a score out of five", "star rating"] },

  // Overlays
  "piece/dialog": {
    intents: ["open a window over the page for a short task", "modal with a form", "show a popup window"],
    notFor: [
      { when: "it asks before something that can't be undone", signals: ["delete", "destroy", "destructive", "remove", "irreversible", "cannot be undone", "confirm", "are you sure"], use: "alert-dialog" },
      { when: "the task is long or sits beside the page", signals: ["side panel", "from the side", "long form", "beside"], use: "sheet" },
    ],
  },
  "piece/alert-dialog": {
    intents: ["confirm a destructive action", "ask yes or no before deleting", "are you sure prompt", "delete confirmation"],
    notFor: [{ when: "a small ask right next to the button is enough", signals: ["inline", "next to", "small", "beside the button"], use: "confirm-popover" }],
  },
  "piece/confirm-popover": { intents: ["confirm a delete next to its button"] },
  "piece/sheet": {
    intents: ["slide in a panel from the side", "show details in a side panel"],
    notFor: [{ when: "a phone bottom sheet that swipes down to close", signals: ["phone", "mobile", "swipe", "bottom sheet"], use: "drawer" }],
  },
  "piece/drawer": { intents: ["bottom sheet on a phone", "panel that swipes down to close"] },
  "piece/popover": {
    intents: ["open a small panel next to a button", "show a small form next to a button"],
    notFor: [{ when: "it only explains a control in a few words", signals: ["label", "hint", "explain"], use: "tooltip" }],
  },
  "piece/tooltip": {
    intents: ["explain a control on hover", "label an icon button"],
    notFor: [{ when: "it holds more detail or something to click", signals: ["interactive", "click inside", "details", "preview"], use: "hover-card" }],
  },
  "piece/hover-card": { intents: ["preview details on hover", "show a profile on hover"] },
  "piece/menu": {
    intents: ["open a list of actions from a button", "more actions menu", "dropdown menu of actions"],
    notFor: [
      { when: "it opens on right click over an area", signals: ["right click", "long press", "context"], use: "context-menu" },
      { when: "it picks a value rather than running an action", signals: ["value", "choose a value", "pick a value"], use: "select" },
    ],
  },
  "piece/context-menu": { intents: ["open a menu on right click"] },
  "piece/command": { intents: ["search commands and destinations", "command palette list"] },
  "piece/lightbox": { intents: ["show an image full size", "view photos one by one"] },
  "piece/shortcut-sheet": { intents: ["list keyboard shortcuts"] },

  // Feedback
  "piece/toast": {
    intents: ["show a short message after an action", "show a success message after saving", "notification that goes away"],
    notFor: [{ when: "the message must stay on the page until read", signals: ["persistent", "stay", "permanent", "until dismissed"], use: "alert" }],
  },
  "piece/alert": {
    intents: ["show a message box on the page", "warn about a problem on the page"],
    notFor: [{ when: "it spans the whole page or app as a notice", signals: ["banner", "full width", "site wide", "announcement"], use: "banner" }],
  },
  "piece/banner": { intents: ["show a notice across the whole page", "announcement bar"] },
  "piece/badge": {
    intents: ["show a status label", "tag next to a name", "count next to an item"],
    notFor: [{ when: "a dot is enough", signals: ["dot", "online"], use: "status-dot" }],
  },
  "piece/status-dot": { intents: ["show a status as a dot", "online or offline indicator"] },
  "piece/spinner": {
    intents: ["show that something is loading", "loading indicator"],
    notFor: [{ when: "the shape of the content is known while it loads", signals: ["shape", "placeholder", "list loading", "page loading", "content loading"], use: "skeleton" }],
  },
  "piece/skeleton": { intents: ["show a placeholder while content loads", "loading placeholder"] },
  "piece/progress": {
    intents: ["show how far a task has got", "progress bar"],
    notFor: [{ when: "it shows how much of a quota or storage is used", signals: ["quota", "storage", "usage", "used", "limit"], use: "meter" }],
  },
  "piece/meter": { intents: ["show how much of a quota is used", "storage used"] },
  "piece/empty": {
    intents: ["show that there is nothing here yet", "no results message", "first run message"],
    notFor: [{ when: "the content failed to load or doesn't exist", signals: ["error", "failed", "broken", "not found", "404"], use: "error-state" }],
  },
  "piece/error-state": { intents: ["show that content failed to load", "page not found"] },
  "piece/stepper": { intents: ["show the steps of a flow", "wizard steps"] },
  "piece/tour": { intents: ["walk someone through a screen", "product tour"] },

  // Data
  "piece/table": {
    intents: ["show rows of records", "list records in columns"],
    notFor: [{ when: "rows sort, filter, select or page", signals: ["sort", "filter", "select rows", "paging", "pagination", "hide columns", "resize columns"], use: "data-table" }],
  },
  "piece/data-table": { intents: ["sortable table", "sort and filter a table", "select rows in a table", "table with pagination"] },
  "piece/description-list": { intents: ["show a record's fields as label and value"] },
  "piece/chart": { intents: ["show a chart", "bar or line chart of numbers"] },
  "piece/stat-card": { intents: ["show one key number with its change", "metric tile"] },
  "piece/timeline": { intents: ["show an activity feed", "history of changes"] },
  "piece/accordion": { intents: ["show questions that open to answers", "stack of collapsible sections"] },
  "piece/collapsible": { intents: ["show or hide extra content"] },
  "piece/avatar": { intents: ["show a person's picture or initials"] },
  "piece/item": { intents: ["show a row with icon title and actions"] },
  "piece/tree-view": { intents: ["show nested folders and files"] },
  "piece/diff": { intents: ["show what changed between two texts"] },
  "piece/activity-calendar": { intents: ["show daily activity as a heat map", "streak calendar"] },
  "piece/density-strip": { intents: ["show where rows fall in time and narrow them"] },

  // Content
  "piece/text": { intents: ["show muted helper text"] },
  "piece/link": { intents: ["link to another page", "external link"] },
  "piece/prose": { intents: ["render markdown", "show formatted long text"] },
  "piece/code-block": { intents: ["show code with a copy button"] },
  "piece/kbd": { intents: ["show a keyboard shortcut"] },
  "piece/separator": { intents: ["divide content with a line"] },
  "piece/truncate": { intents: ["cut long text with show more"] },
  "piece/paged-reader": { intents: ["show a long read as pages", "book reader"] },
  "piece/document-viewer": { intents: ["show a scanned document", "view a PDF page"] },
  "piece/image-compare": { intents: ["compare before and after images"] },
  "piece/carousel": { intents: ["show slides people swipe through"] },

  // Frame
  "piece/app-shell": { intents: ["lay out an app with a sidebar and panel", "app frame with navigation"] },
  "piece/page-column": { intents: ["lay out a reading page", "centre a form or settings in one column", "stack a page's sections"] },
  "piece/page-header": { intents: ["top of a page with title and actions"] },
  "piece/breadcrumb": { intents: ["show where a page sits", "trail of parent pages"] },
  "piece/card": { intents: ["group one thing on a surface with a title"] },
  "piece/tabs": {
    intents: ["switch between views of the same thing", "tabbed sections"],
    notFor: [{ when: "it switches a mode or view in a small control", signals: ["mode", "small switch", "view switch"], use: "segmented-control" }],
  },
  "piece/pagination": { intents: ["move between pages of a long list"] },
  "piece/resizable": { intents: ["panels with a draggable divider"] },
  "piece/split-layout": { intents: ["two cards side by side filling the panel"] },
  "piece/toolbar": { intents: ["row of tool buttons", "floating dock of actions"] },
  "piece/scroll-area": { intents: ["scroll a box with its own scrollbar"] },
  "piece/theme-toggle": { intents: ["switch between light and dark mode"] },

  // Learning
  "piece/course-frame": { intents: ["frame for course screens with or without a sidebar"] },
  "piece/intro-card": { intents: ["open a lesson or chapter with a wide cover card", "lesson intro card with key points"] },
  "piece/stat-row": { intents: ["a few figures with labels in a row"] },
  "piece/question": { intents: ["quiz questions on one scrolling page", "fill the gap question with word choices", "multiple choice question with lettered rows"] },
  "piece/exam-part": { intents: ["exam split into parts with a reading passage"] },
  "piece/section-reader": { intents: ["read a lesson as scroll pages or grid"] },
  "piece/word-card": { intents: ["vocabulary word with meaning and listen button"] },
  "piece/word-list": { intents: ["vocabulary list with learning status", "example sentences with translations"] },
  "piece/forms-table": { intents: ["verb conjugation table by tense"] },
  "piece/course-outline": { intents: ["course outline of lessons with progress"] },
  "piece/flashcard": { intents: ["flashcard to recall a word"] },
  "piece/answer-field": { intents: ["type an answer and check it", "translate a sentence and mark it"] },
  "piece/listen-player": { intents: ["play a short audio clip to listen and write"] },
  "piece/word-tiles": { intents: ["build a sentence from word tiles"] },
  "piece/timer": { intents: ["show the time left on a timed test"] },
  "piece/note": {
    intents: ["good to know note in a lesson", "watch out note beside the text", "tinted callout in a read"],
    notFor: [{ when: "it reports a problem with the page or a form", signals: ["error", "failed", "problem", "form"], use: "alert" }],
  },
  "piece/scene": { intents: ["a drawn cover picture in the brand colour", "placeholder picture for a lesson or chapter"] },

  // Conversation
  "piece/message": { intents: ["show a chat message", "one turn in a conversation"] },
  "piece/prompt-box": { intents: ["chat composer for an assistant", "type a prompt"] },
  "piece/trace": { intents: ["show the steps an agent took"] },
  "piece/pulse": { intents: ["show what an assistant is doing right now"] },
  "piece/notification-inbox": { intents: ["show notifications in a bell menu"] },

  // Blocks
  "block/starter-list": { intents: ["list page with filters and a right panel", "start a list page", "new app list screen"] },
  "block/starter-detail": { intents: ["start a record detail page"] },
  "block/starter-settings": { intents: ["account settings with a danger zone", "start a settings page"] },
  "block/starter-overview": { intents: ["metrics and a heatmap of a year", "start an overview or home page for an app"] },
  "block/sign-in": { intents: ["sign in screen", "login page", "sign up and reset password"] },
  "block/empty-states": { intents: ["list page with nothing to show"] },
  "block/unsaved-changes": { intents: ["show save only after a change", "warn about unsaved changes"] },
  "block/agent-approval": { intents: ["review and approve what an assistant proposes"] },
  "block/pricing": { intents: ["pricing plans with monthly and yearly"] },
  "block/editorial-page": { intents: ["hero at the top of a landing page", "frequently asked questions section", "footer of a website", "portfolio home page"] },
  "block/site-nav": { intents: ["top navigation of a website"] },
  "block/billing-usage": { intents: ["show usage against a plan and the bill"] },
  "block/team-permissions": { intents: ["manage team members and roles"] },
  "block/onboarding-checklist": { intents: ["first run setup checklist"] },
  "block/command-palette": { intents: ["wire Cmd K to a command palette"] },
  "block/reconciliation": { intents: ["check a bill against its invoice line by line"] },
  "block/long-read": { intents: ["lesson page to read in sections", "a long read cut into pages"] },
  "block/chapter": { intents: ["course home page for a learner", "chapter page with its lessons"] },
  "block/practice": { intents: ["practice questions after a lesson"] },
  "block/exam": { intents: ["timed exam with parts and hand in"] },
  "block/results": { intents: ["results after a quiz or exam with the score"] },
  "block/verb-forms": { intents: ["grammar page for a verb in every tense"] },
  "block/words": { intents: ["vocabulary page to search and filter words"] },
  "block/word": { intents: ["dictionary entry page for one word"] },
  "block/today": { intents: ["first page for a learner with today's lesson"] },
  "block/questionnaire": { intents: ["ask questions one at a time"] },
  "block/right-panels": { intents: ["panels docked on the right of an app"] },
  "block/flashcards": { intents: ["review words with flashcards"] },
}

export { intents }
export type { Intents, PickRule }
