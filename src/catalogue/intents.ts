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
  "piece/button": { intents: ["start an action", "submit a form", "add a primary action to a page", "icon only button", "thing to press"] },
  "piece/button-group": { intents: ["join related buttons into one control", "split button with a menu"] },
  "piece/input": {
    intents: ["type a single line of text", "text field", "enter an email or name", "line to type a name in"],
    notFor: [
      { when: "the text runs to several lines", signals: ["multiline", "paragraph", "several lines", "comment", "long text"], use: "textarea" },
      { when: "it is a password", signals: ["password"], use: "password-input" },
      { when: "it is a number with steps, limits or a currency", signals: ["number", "amount", "currency", "quantity", "price"], use: "number-field" },
      { when: "it searches a list or the app", signals: ["search"], use: "search-input" },
    ],
  },
  "piece/input-group": { intents: ["put an icon or button inside a text field", "field with a prefix or suffix", "label inside the field"] },
  "piece/textarea": { intents: ["type several lines of text", "write a comment or note", "multiline text field", "big box to write in"] },
  "piece/password-input": { intents: ["enter a password", "show or hide a password", "password strength hint", "eye button that shows a password"] },
  "piece/invoice": { intents: ["show an invoice as a document", "invoice as a PDF", "show an invoice on a phone", "draft, sent, paid and overdue labels"] },
  "piece/invoice-lines": { intents: ["write the lines of an invoice", "add and remove line items", "rows with quantity and price that add up"] },
  "piece/paper": { intents: ["print a document on A4", "a page that looks like paper", "table that runs over several printed pages"] },
  "piece/totals": { intents: ["subtotal, VAT and total", "sums under a list of items", "order summary with a discount"] },
  "piece/number-field": { intents: ["enter a number with steppers", "enter an amount of money", "enter a percentage", "number with plus and minus", "choose how many people"] },
  "piece/search-input": { intents: ["search a list", "search field with clear button", "field with a magnifying glass"] },
  "piece/label": { intents: ["name a form control"] },
  "piece/field": { intents: ["label input and error text together", "show a validation error under a field", "help text under a field"] },
  "piece/form": { intents: ["build a form with sections", "group fields into fieldsets", "show errors on submit"] },
  "piece/checkbox": {
    intents: ["turn one option on or off in a form", "pick several options from a list", "agree to terms", "square to tick"],
    notFor: [{ when: "a setting takes effect straight away", signals: ["setting", "instantly", "immediately", "straight away", "preference"], use: "switch" }],
  },
  "piece/switch": {
    intents: ["turn a setting on or off straight away", "enable or disable a feature", "little on off slider"],
    notFor: [{ when: "the choice only counts once the form is saved", signals: ["form", "submit", "terms", "agree", "several"], use: "checkbox" }],
  },
  "piece/radio-group": { intents: ["pick one option with all options visible", "choose one of a few labelled options", "round buttons where only one is picked"] },
  "piece/select": {
    intents: ["pick one option from a list", "dropdown to choose a value", "choose one from a short list", "closed box that opens a list"],
    notFor: [
      { when: "the list is long (more than about 10 options) or loads as people type", signals: ["many", "long list", "searchable", "search", "type to filter", "async", "load", "filter", "hundreds", "countries"], use: "combobox" },
      { when: "two to four options should all stay in view", signals: ["visible", "in view", "handful", "two", "three", "four"], use: "radio-group" },
    ],
  },
  "piece/combobox": {
    intents: ["pick from a long list by typing", "searchable select", "autocomplete a value", "pick several options with search", "pick a country from a long list", "text field that suggests as you type"],
    notFor: [{ when: "the list is short and fixed (under about 10 options)", signals: ["short", "few"], use: "select" }],
  },
  "piece/segmented-control": { intents: ["switch between a few views or modes", "pick exactly one of two to five options on one track", "pick a size small medium or large", "choose monthly or yearly", "two joined buttons where one is lit"] },
  "piece/toggle": { intents: ["a button that stays pressed", "bold or italic button"] },
  "piece/toggle-group": {
    intents: ["several on and off buttons in a row", "formatting buttons"],
    notFor: [{ when: "exactly one option is on at a time", signals: ["exactly one", "only one", "single"], use: "segmented-control" }],
  },
  "piece/slider": { intents: ["pick a value on a track", "pick a range between two values", "volume or price range", "drag a handle to set a value", "volume control"] },
  "piece/calendar": {
    intents: ["show a month grid to pick dates", "pick a range of dates on a calendar", "month with days to click"],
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
  "piece/time-picker": { intents: ["pick a time of day", "enter hours and minutes", "set the time of a lesson", "pick an hour"] },
  "piece/input-otp": { intents: ["enter a one time code", "verification code", "six boxes for a code"] },
  "piece/file-upload": { intents: ["upload files", "drop files to upload", "attach a file", "dashed box to drop files on"] },
  "piece/tags-input": { intents: ["type tags into a field", "add several keywords", "pills inside a text field"] },
  "piece/inline-edit": { intents: ["edit text where it sits", "rename in place", "click a title to change it"] },
  "piece/inspector": { intents: ["edit a record's properties in a panel", "panel of settings for what is picked"] },
  "piece/filter-bar": { intents: ["filter a list with chips", "show active filters", "filters as small pills"] },
  "piece/action-bar": { intents: ["act on selected rows", "bulk actions on a list", "bar that appears when rows are selected"] },
  "piece/attachment": { intents: ["show a file that is attached"] },
  "piece/copy-button": { intents: ["copy a value to the clipboard", "copy a command", "button that copies a link"] },
  "piece/swatch-picker": { intents: ["pick a colour for a tag", "colour picker", "round colours to pick from"] },
  "piece/rating": { intents: ["give a score out of five", "star rating", "row of stars to click"] },

  // Overlays
  "piece/dialog": {
    intents: ["open a window over the page for a short task", "modal with a form", "show a popup window", "window in the middle with the page dimmed"],
    notFor: [
      { when: "it asks before something that can't be undone", signals: ["delete", "destroy", "destructive", "remove", "irreversible", "cannot be undone", "confirm", "are you sure"], use: "alert-dialog" },
      { when: "the task is long or sits beside the page", signals: ["side panel", "from the side", "long form", "beside"], use: "sheet" },
    ],
  },
  "piece/alert-dialog": {
    intents: ["confirm a destructive action", "ask yes or no before deleting", "are you sure prompt", "delete confirmation", "warning before something is deleted", "delete warning"],
    notFor: [{ when: "a small ask right next to the button is enough", signals: ["inline", "next to", "small", "beside the button"], use: "confirm-popover" }],
  },
  "piece/confirm-popover": { intents: ["confirm a delete next to its button"] },
  "piece/sheet": {
    intents: ["slide in a panel from the side", "show details in a side panel", "panel that slides over from the right", "details of a record on the right"],
    notFor: [{ when: "a phone bottom sheet that swipes down to close", signals: ["phone", "mobile", "swipe", "bottom sheet"], use: "drawer" }],
  },
  "piece/drawer": { intents: ["bottom sheet on a phone", "panel that swipes down to close", "panel that comes up from the bottom of a phone"] },
  "piece/popover": {
    intents: ["open a small panel next to a button", "show a small form next to a button", "little panel that opens from a button"],
    notFor: [{ when: "it only explains a control in a few words", signals: ["label", "hint", "explain"], use: "tooltip" }],
  },
  "piece/tooltip": {
    intents: ["explain a control on hover", "label an icon button", "small dark label on hover", "a few words that explain an icon"],
    notFor: [{ when: "it holds more detail or something to click", signals: ["interactive", "click inside", "details", "preview"], use: "hover-card" }],
  },
  "piece/hover-card": { intents: ["preview details on hover", "show a profile on hover", "profile card on hover"] },
  "piece/menu": {
    intents: ["open a list of actions from a button", "more actions menu", "dropdown menu of actions", "button with a list of things to do"],
    notFor: [
      { when: "it opens on right click over an area", signals: ["right click", "long press", "context"], use: "context-menu" },
      { when: "it picks a value rather than running an action", signals: ["value", "choose a value", "pick a value"], use: "select" },
    ],
  },
  "piece/context-menu": { intents: ["open a menu on right click", "list that opens on right click"] },
  "piece/command": { intents: ["search commands and destinations", "command palette list", "search box with a list of commands under it"] },
  "piece/lightbox": { intents: ["show an image full size", "view photos one by one", "photo gallery", "picture that fills the screen", "photo that opens bigger"] },
  "piece/shortcut-sheet": { intents: ["list keyboard shortcuts"] },

  // Feedback
  "piece/toast": {
    intents: ["show a short message after an action", "show a success message after saving", "notification that goes away", "small message in the corner"],
    notFor: [{ when: "the message must stay on the page until read", signals: ["persistent", "stay", "permanent", "until dismissed"], use: "alert" }],
  },
  "piece/alert": {
    intents: ["show a message box on the page", "warn about a problem on the page", "coloured box with a warning"],
    notFor: [{ when: "it spans the whole page or app as a notice", signals: ["banner", "full width", "site wide", "announcement"], use: "banner" }],
  },
  "piece/banner": { intents: ["show a notice across the whole page", "announcement bar", "strip across the top of the page"] },
  "piece/badge": {
    intents: ["show a status label", "tag next to a name", "count next to an item", "red number on an icon", "small count in a corner"],
    notFor: [{ when: "a dot is enough", signals: ["dot", "online"], use: "status-dot" }],
  },
  "piece/status-dot": { intents: ["show a status as a dot", "online or offline indicator"] },
  "piece/spinner": {
    intents: ["show that something is loading", "loading indicator", "spinning circle", "circle that turns while waiting"],
    notFor: [{ when: "the shape of the content is known while it loads", signals: ["shape", "placeholder", "list loading", "page loading", "content loading"], use: "skeleton" }],
  },
  "piece/skeleton": { intents: ["show a placeholder while content loads", "loading placeholder", "grey boxes while a page loads"] },
  "piece/progress": {
    intents: ["show how far a task has got", "progress bar", "bar that fills up"],
    notFor: [{ when: "it shows how much of a quota or storage is used", signals: ["quota", "storage", "usage", "used", "limit"], use: "meter" }],
  },
  "piece/meter": { intents: ["show how much of a quota is used", "storage used", "bar showing how full something is"] },
  "piece/empty": {
    intents: ["show that there is nothing here yet", "no results message", "first run message", "picture and a line when a list is empty"],
    notFor: [{ when: "the content failed to load or doesn't exist", signals: ["error", "failed", "broken", "not found", "404"], use: "error-state" }],
  },
  "piece/error-state": { intents: ["show that content failed to load", "page not found", "something went wrong page"] },
  "piece/stepper": { intents: ["show the steps of a flow", "wizard steps", "numbered circles joined by a line"] },
  "piece/tour": { intents: ["walk someone through a screen", "product tour", "bubbles that point at parts of a screen"] },

  // Data
  "piece/table": {
    intents: ["show rows of records", "list records in columns"],
    notFor: [{ when: "rows sort, filter, select or page", signals: ["sort", "filter", "select rows", "paging", "pagination", "hide columns", "resize columns"], use: "data-table" }],
  },
  "piece/data-table": { intents: ["sortable table", "sort and filter a table", "select rows in a table", "table with pagination", "rows to tick", "table with checkboxes"] },
  "piece/description-list": { intents: ["show a record's fields as label and value", "two columns of name and value"] },
  "piece/chart": { intents: ["show a chart", "bar or line chart of numbers", "graph over time", "line going up"] },
  "piece/stat-card": { intents: ["show one key number with its change", "metric tile", "big number in a box", "number with an up arrow"] },
  "piece/timeline": { intents: ["show an activity feed", "history of changes", "dots down a line with dates"] },
  "piece/accordion": { intents: ["show questions that open to answers", "stack of collapsible sections", "questions with arrows that open", "text that opens when a question is tapped"] },
  "piece/collapsible": { intents: ["show or hide extra content", "fold a section away"] },
  "piece/avatar": { intents: ["show a person's picture or initials", "circle with initials", "round picture of a person", "faces stacked over each other"] },
  "piece/item": { intents: ["show a row with icon title and actions", "row with a picture and two lines", "picture next to text in a list"] },
  "piece/tree-view": { intents: ["show nested folders and files", "folders with arrows that open", "list of folders on the side"] },
  "piece/diff": { intents: ["show what changed between two texts", "red and green lines of what changed"] },
  "piece/activity-calendar": { intents: ["show daily activity as a heat map", "streak calendar", "squares showing which days were active", "contribution graph", "which days someone was active"] },
  "piece/day-line": { intents: ["show a day as a curve with people on it", "draw the tide with the hour it is"] },
  "piece/density-strip": { intents: ["show where rows fall in time and narrow them"] },

  // Content
  "piece/text": { intents: ["show muted helper text"] },
  "piece/link": { intents: ["link to another page", "external link"] },
  "piece/prose": { intents: ["render markdown", "show formatted long text"] },
  "piece/code-block": { intents: ["show code with a copy button", "black box with code"] },
  "piece/kbd": { intents: ["show a keyboard shortcut", "keyboard key drawn"] },
  "piece/separator": { intents: ["divide content with a line", "thin line between things"] },
  "piece/truncate": { intents: ["cut long text with show more", "text cut off with three dots"] },
  "piece/document-viewer": { intents: ["show a scanned document", "view a PDF page"] },
  "piece/image-compare": { intents: ["compare before and after images", "before and after with a handle"] },
  "piece/carousel": { intents: ["show slides people swipe through", "pictures with arrows left and right"] },

  // Frame
  "piece/app-shell": { intents: ["lay out an app with a sidebar and panel", "app frame with navigation", "side menu on the left"] },
  "piece/page-column": { intents: ["lay out a reading page", "centre a form or settings in one column", "stack a page's sections"] },
  "piece/page-header": { intents: ["top of a page with title and actions", "big title with a button on the right"] },
  "piece/navigation-menu": { intents: ["row of top level links", "links that open a panel of more links"] },
  "piece/sidebar": { intents: ["side list of links in a frame of your own", "side nav that collapses"] },
  "piece/nav-item": { intents: ["one link in a side list"] },
  "piece/breadcrumb": { intents: ["show where a page sits", "trail of parent pages", "home then section then page links"] },
  "piece/card": { intents: ["group one thing on a surface with a title", "white box with a title"] },
  "piece/tabs": {
    intents: ["switch between views of the same thing", "tabbed sections", "tabs along the top of a section", "underlined words that change what is below"],
    notFor: [{ when: "it switches a mode or view in a small control", signals: ["mode", "small switch", "view switch"], use: "segmented-control" }],
  },
  "piece/pagination": { intents: ["move between pages of a long list", "page numbers under a list"] },
  "piece/resizable": { intents: ["panels with a draggable divider", "split screen with a divider to resize", "two panes side by side to resize"] },
  "piece/split-layout": { intents: ["two cards side by side filling the panel"] },
  "piece/toolbar": { intents: ["row of tool buttons", "floating dock of actions", "icons in a row", "row of icon buttons"] },
  "piece/scroll-area": { intents: ["scroll a box with its own scrollbar"] },
  "piece/sounds": { intents: ["play a sound when an answer is right", "a button that turns the sounds off", "sound effects without audio files", "a soft click when a button is pressed", "a sound when a message arrives"] },
  "piece/theme-toggle": { intents: ["switch between light and dark mode", "sun and moon button", "turn dark mode on"] },

  // Learning
  "piece/course-frame": { intents: ["frame for course screens with or without a sidebar"] },
  "piece/intro-card": { intents: ["open a lesson or chapter on its picture", "lesson intro card with key points"] },
  "piece/stat-row": { intents: ["a few figures with labels in a row", "three numbers side by side", "row of boxes with totals"] },
  "piece/question": { intents: ["quiz questions on one scrolling page", "fill the gap question with word choices", "multiple choice question with lettered rows"] },
  "piece/exam-part": { intents: ["exam split into parts with a reading passage"] },
  "piece/section-reader": { intents: ["read a lesson as scroll pages or grid"] },
  "piece/word-card": { intents: ["vocabulary word with meaning and listen button"] },
  "piece/word-list": { intents: ["vocabulary list with learning status", "example sentences with translations"] },
  "piece/forms-table": { intents: ["verb conjugation table by tense"] },
  "piece/course-outline": { intents: ["course outline of lessons with progress", "parts of a chapter as stops on a line"] },
  "piece/flashcard": { intents: ["flashcard to recall a word"] },
  "piece/answer-field": { intents: ["type an answer and check it", "translate a sentence and mark it"] },
  "piece/listen-player": { intents: ["play a short audio clip to listen and write", "audio bar with a waveform"] },
  "piece/word-tiles": { intents: ["build a sentence from word tiles"] },
  "piece/read-along-player": { intents: ["control a lesson that is read aloud", "play, skip and change the speed of a long recording", "pick who reads the lesson", "a screen for just listening"] },
  "piece/read-along": { intents: ["highlight the words being said", "tap a sentence to hear it", "show the transcript of a recording"] },
  "piece/glass-nav": { intents: ["move between an app's few main places on a floating bar", "glass navigation over a picture", "icons in a pill where the open one shows its name", "nav at the foot of a phone"], notFor: [{ when: "the app has more than five places", signals: ["sidebar", "many pages", "groups"], use: "app-shell" }] },
  "piece/glass-top": { intents: ["the top of a page on a phone with a back button and one action", "show the page's title once it has scrolled away", "clear glass buttons over a picture", "a phone header with no bar"], notFor: [{ when: "it is a desktop page", signals: ["desktop", "breadcrumb", "wide"], use: "page-header" }] },
  "piece/narrator": { intents: ["show a voice reading a long text aloud", "round bubble of soft blue that moves with the voice", "something calm to look at while an audiobook plays", "matte chalk orb with a line drawing that draws itself"], notFor: [{ when: "an assistant is doing the talking", signals: ["assistant", "agent", "thinking"], use: "pulse" }] },
  "piece/job-tree": { intents: ["show several helpers working on one job", "see which part of a job waits for an answer"], notFor: [{ when: "one job runs step by step", signals: ["steps", "one after another", "log"], use: "trace" }] },
  "piece/activity-strip": { intents: ["keep what is running in sight at the top", "show progress in a small strip at the top edge"], notFor: [{ when: "how far one thing is", signals: ["per cent", "percentage", "upload"], use: "progress" }] },
  "piece/spending-limit": { intents: ["set a limit on what something may spend", "see who spent the budget"], notFor: [{ when: "only how full something is", signals: ["quota", "storage", "how full"], use: "meter" }] },
  "piece/call-card": { intents: ["join a call that is already on", "see who is talking in a call"] },
  "piece/site-fill": { intents: ["fill a form from a web address", "get a company's details from its website"] },
  "piece/setup-view": { intents: ["set something up while seeing the result", "walk a new person through choices with a live preview"], notFor: [{ when: "steps with pages of their own", signals: ["checkout", "pages", "long form"], use: "stepper" }] },
  "piece/picture-questions": { intents: ["answer questions before a booking with pictures"], notFor: [{ when: "there are many questions", signals: ["many questions", "long list", "help centre"], use: "accordion" }] },
  "piece/opening-bar": { intents: ["put a site's menu over a large picture", "open a full menu in large type"], notFor: [{ when: "an app's own menu", signals: ["app", "dashboard", "sidebar"], use: "sidebar" }] },
  "piece/page-lines": { intents: ["jump between the parts of a long page", "show where someone is in a long read"], notFor: [{ when: "a course with lessons", signals: ["course", "lessons", "chapters"], use: "course-outline" }] },
  "piece/quick-question": { intents: ["ask one quick question after something is done", "get feedback in one press"], notFor: [{ when: "stars or a score", signals: ["stars", "score", "out of five"], use: "rating" }] },
  "piece/drop-note": { intents: ["let someone write to the people behind a page", "collect feedback in a small note"], notFor: [{ when: "one question with set answers", signals: ["yes or no", "quick question", "set answers"], use: "quick-question" }] },
  "piece/slide-to-confirm": { intents: ["confirm with a slide of the thumb", "stop a payment from being pressed by mistake"], notFor: [{ when: "a desktop screen, or a delete", signals: ["delete", "desktop", "are you sure"], use: "alert-dialog" }] },
  "piece/discount-code": { intents: ["take a discount code at checkout", "show a price coming down"] },
  "piece/price-builder": { intents: ["let someone work out a price for a group", "build a quote on a site"] },
  "piece/share-drip": { intents: ["share a picture from the picture itself"], notFor: [{ when: "a list of actions", signals: ["menu", "many actions", "list"], use: "menu" }] },
  "piece/hand-fan": { intents: ["show a few pictures as a hand of cards"], notFor: [{ when: "people have to look at each picture", signals: ["gallery", "full size", "zoom"], use: "lightbox" }] },
  "piece/picture-row": { intents: ["let one picture in a row open up"], notFor: [{ when: "pictures to look through one by one", signals: ["slides", "next and previous", "carousel"], use: "carousel" }] },
  "piece/lamp-table": { intents: ["wander over many pictures in the dark"] },
  "piece/bay-window": { intents: ["step through a picture into what is behind it"] },
  "piece/picture-ball": { intents: ["turn a ball of pictures with a finger"] },
  "piece/curved-wall": { intents: ["let pictures go past on a curved wall"], notFor: [{ when: "logos or words going past", signals: ["logos", "words", "ticker"], use: "carousel" }] },
  "piece/hanging-cloth": { intents: ["show a picture as cloth in the wind"] },
  "piece/paper-swallow": { intents: ["put something alive on an empty page"], notFor: [{ when: "an empty list in an app", signals: ["empty list", "no results", "nothing yet"], use: "empty" }] },
  "piece/radio-dial": { intents: ["choose between a few places by turning a dial"] },
  "piece/book-shelf": { intents: ["show books on a shelf that open"], notFor: [{ when: "a list to search or sort", signals: ["search", "sort", "many books"], use: "data-table" }] },
  "piece/folder-stack": { intents: ["go through a few offers as folders"], notFor: [{ when: "tabs in an app", signals: ["app", "switch view", "settings"], use: "tabs" }] },
  "piece/soaked-quotes": { intents: ["show what people said about a place"], notFor: [{ when: "scores and dates", signals: ["stars", "score", "date"], use: "rating" }] },
  "piece/sand-words": { intents: ["let one line of type blow away into the next"] },
  "piece/work-pile": { intents: ["go through work by throwing cards"], notFor: [{ when: "cards to learn from", signals: ["learn", "words", "review"], use: "flashcard" }] },
  "piece/coast-walk": { intents: ["tell a journey down the coast on a map"] },
  "piece/five-suns": { intents: ["welcome someone the first time they come in"], notFor: [{ when: "something is loading", signals: ["loading", "wait", "busy"], use: "spinner" }] },
  "piece/dropped-prints": { intents: ["go through a few photo prints"], notFor: [{ when: "pictures to look at closely", signals: ["zoom", "full screen", "gallery"], use: "lightbox" }] },
  "piece/falling-pictures": { intents: ["let pictures fall from a title"] },
  "piece/sky-hero": { intents: ["open a site on a full picture", "light up words as someone scrolls"], notFor: [{ when: "a page inside an app", signals: ["app", "dashboard", "settings"], use: "page-header" }] },
  "piece/sticker-foot": { intents: ["end a site with its name set large"] },
  "piece/letter-name": { intents: ["set a name large in small letters"] },
  "piece/feature-shows": { intents: ["show what a product does with small scenes"] },
  "piece/drawn-squares": { intents: ["explain how something works in four squares"] },
  "piece/your-turn": { intents: ["pause for the learner to answer out loud"] },
  "piece/chat-test": { intents: ["a quiz that feels like texting someone", "test someone in a chat, with the score at the end", "turn a list of questions into a conversation"] },
  "piece/chat-question": { intents: ["quick replies to pick from under a message", "find the wrong word in a sentence", "match words to their meanings", "true or false inside a message"] },
  "piece/timer": { intents: ["show the time left on a timed test"] },
  "piece/note": {
    intents: ["good to know note in a lesson", "watch out note beside the text", "tinted callout in a read"],
    notFor: [{ when: "it reports a problem with the page or a form", signals: ["error", "failed", "problem", "form"], use: "alert" }],
  },
  "piece/scene": { intents: ["a drawn cover in the brand colour", "fine wavy lines on a coloured cover", "placeholder picture for a lesson or chapter"] },

  // Conversation
  "piece/message": { intents: ["show a chat message", "one turn in a conversation", "speech bubbles back and forth"] },
  "piece/prompt-box": { intents: ["chat composer for an assistant", "type a prompt", "box to ask an assistant", "ask the ai"] },
  "piece/trace": { intents: ["show the steps an agent took"] },
  "piece/pulse": { intents: ["show what an assistant is doing right now"] },
  "piece/notification-inbox": { intents: ["show notifications in a bell menu", "bell with a list of what happened", "answer a notification without opening it"] },
  "piece/inbox": { intents: ["list messages beside the open one", "read and answer messages", "email app layout", "sort messages by what they need"] },
  "piece/schedule": { intents: ["show a week by the hour", "show one day by the hour", "timetable with bookings in it", "see what moved this week"] },

  // Blocks
  "block/starter-list": { intents: ["list page with filters and a right panel", "start a list page", "new app list screen", "page with a table and a panel on the right"] },
  "block/starter-detail": { intents: ["start a record detail page"] },
  "block/starter-settings": { intents: ["account settings with a danger zone", "start a settings page", "settings page with sections"] },
  "block/starter-overview": { intents: ["start an overview or home page for an app", "dashboard with numbers and charts"] },
  "block/sign-in": { intents: ["sign in screen", "login page", "sign up and reset password", "log in screen with email and password", "sign up form"] },
  "block/empty-states": { intents: ["list page with nothing to show"] },
  "block/unsaved-changes": { intents: ["show save only after a change", "warn about unsaved changes", "bar with save and discard"] },
  "block/messages": { intents: ["start an inbox page", "check a reply an assistant wrote and send it"] },
  "block/week": { intents: ["start a calendar page for bookings", "plan a week of shifts or lessons"] },
  "block/agent-approval": { intents: ["review and approve what an assistant proposes"] },
  "block/pricing": { intents: ["pricing plans with monthly and yearly", "price table", "three plans side by side"] },
  "block/editorial-page": { intents: ["hero at the top of a landing page", "hero with a picture", "frequently asked questions section", "footer of a website", "portfolio home page"] },
  "block/site-nav": { intents: ["top navigation of a website", "links at the top of a website with a button", "header with a logo and a login button"] },
  "block/invoices": { intents: ["write and send an invoice", "list of invoices with what is unpaid", "record a payment on an invoice", "send a payment reminder"] },
  "block/invoice-page": { intents: ["page a customer opens to see their invoice", "invoice from a link in an email"] },
  "block/billing-usage": { intents: ["show usage against a plan and the bill", "bill and how much was used"] },
  "block/team-permissions": { intents: ["manage team members and roles", "list of people and what they can do"] },
  "block/onboarding-checklist": { intents: ["first run setup checklist", "list of things to finish with ticks"] },
  "block/command-palette": { intents: ["wire Cmd K to a command palette", "search over everything with cmd k"] },
  "block/reconciliation": { intents: ["check a bill against its invoice line by line"] },
  "block/long-read": { intents: ["lesson page to read in sections", "a long read cut into pages"] },
  "block/chapter": { intents: ["course home page for a learner", "chapter page with its lessons"] },
  "block/read-along-lesson": { intents: ["a lesson to read, listen to or both", "an audiobook page that follows the voice"] },
  "block/practice": { intents: ["practice questions after a lesson"] },
  "block/chapter-test": { intents: ["test at the end of a chapter as a conversation"] },
  "block/exam": { intents: ["timed exam with parts and hand in"] },
  "block/results": { intents: ["results after a quiz or exam with the score"] },
  "block/verb-forms": { intents: ["grammar page for a verb in every tense"] },
  "block/words": { intents: ["vocabulary page to search and filter words"] },
  "block/word": { intents: ["dictionary entry page for one word"] },
  "block/today": { intents: ["first page for a learner with today's lesson"] },
  "block/questionnaire": { intents: ["ask questions one at a time"] },
  "block/right-panels": { intents: ["panels docked on the right of an app", "panel fixed to the right of an app"] },
  "block/flashcards": { intents: ["review words with flashcards"] },
}

export { intents }
export type { Intents, PickRule }
