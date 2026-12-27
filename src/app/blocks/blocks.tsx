import type { ComponentType } from "react"

import {
  HeadphonesIcon,
  AiSparkleFilledIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckIcon,
  CreditCardIcon,
  FileSearchIcon,
  InboxIcon,
  type IconComponent,
  LibraryIcon,
  ListViewIcon,
  MessagesIcon,
  PencilIcon,
  ReceiptIcon,
  SettingsIcon,
  SideSheetIcon,
  TypeIcon,
  UsersIcon,
} from "@/components/icons"
import {
  CheckboxGroupIcon,
  CommandPaletteIcon,
  ErrorStateIcon,
  ExamPartIcon,
  FlashcardIcon,
  FormFieldsIcon,
  KpiCardIcon,
  LayoutBentoIcon,
  LayoutHeaderIcon,
  PaperIcon,
  PasswordFieldIcon,
  PricingColumnsIcon,
  RocketIcon,
  TableIcon,
  WordCardIcon,
} from "@/components/site-icons"
import { InvoicePageBlock } from "@/components/blocks/invoice-page"
import { InvoicesBlock } from "@/components/blocks/invoices"
import { MessagesBlock } from "@/components/blocks/messages"
import { WeekBlock } from "@/components/blocks/week"
import { AgentApprovalBlock } from "@/components/blocks/agent-approval"
import { EmptyStatesBlock } from "@/components/blocks/empty-states"
import { PricingBlock } from "@/components/blocks/pricing"
import { QuestionnaireBlock } from "@/components/blocks/questionnaire"
import { ReconciliationBlock } from "@/components/blocks/reconciliation"
import { RightPanelsBlock } from "@/components/blocks/right-panels"
import { SignInBlock } from "@/components/blocks/sign-in"
import { SiteNavBlock } from "@/components/blocks/site-nav"
import { BillingUsageBlock } from "@/components/blocks/billing-usage"
import { TeamPermissionsBlock } from "@/components/blocks/team-permissions"
import { OnboardingChecklistBlock } from "@/components/blocks/onboarding-checklist"
import { CommandPaletteBlock } from "@/components/blocks/command-palette"
import { UnsavedChangesBlock } from "@/components/blocks/unsaved-changes"
import { StarterListBlock } from "@/components/blocks/starter-list"
import { StarterDetailBlock } from "@/components/blocks/starter-detail"
import { StarterSettingsBlock } from "@/components/blocks/starter-settings"
import { StarterOverviewBlock } from "@/components/blocks/starter-overview"
import { LongReadBlock } from "@/components/blocks/long-read"
import { TodayBlock } from "@/components/blocks/today"
import { ChapterBlock } from "@/components/blocks/chapter"
import { ReadAlongLessonBlock } from "@/components/blocks/read-along-lesson"
import { PracticeBlock } from "@/components/blocks/practice"
import { ChapterTestBlock } from "@/components/blocks/chapter-test"
import { ExamBlock } from "@/components/blocks/exam"
import { ResultsBlock } from "@/components/blocks/results"
import { VerbFormsBlock } from "@/components/blocks/verb-forms"
import { WordsBlock } from "@/components/blocks/words"
import { WordBlock } from "@/components/blocks/word"
import { FlashcardsBlock } from "@/components/blocks/flashcards"
import { EditorialPageBlock } from "@/components/blocks/editorial-page"

// A block's props when it has states the stage switches between.
type BlockProps = { state?: string; onStateChange?: (state: string) => void }

// App blocks are screens inside a product (wave 1); Site blocks are the
// parts of its marketing pages (wave 2).
type BlockGroup = "Starters" | "App" | "Workflows" | "Site"

const blockGroups: BlockGroup[] = ["Starters", "App", "Workflows", "Site"]

type Block = {
  slug: string
  name: string
  group: BlockGroup
  icon: IconComponent
  description: string
  // Its one file, in src/components/blocks.
  file: string
  Block: ComponentType<BlockProps>
  // States the stage's toolbar switches between, first is the default.
  states?: { value: string; label: string }[]
  // The block takes an aside prop: what stands in its docked aside.
  aside?: boolean
  use: string[]
  // Shown in the sample brand (the Maré teal), as an app on António would be.
  brand?: boolean
}

// The four starters first: bare App screens with no domain in them, to
// start a new app from. Then the rest, in the order they were added.
// The Editorial page with the site's own hero pictures for its full bleed states.
function EditorialDemo({ state }: BlockProps) {
  return <EditorialPageBlock state={state} picture={{ src: "/blocks/editorial/clouds-day.webp", srcDark: "/blocks/editorial/clouds-night.webp" }} />
}

const blocks: Block[] = [
  {
    slug: "starter-list",
    group: "Starters",
    name: "List starter",
    icon: TableIcon,
    description: "A list of people to start an app from: search, filters and a row that opens.",
    file: "src/components/blocks/starter-list.tsx",
    Block: StarterListBlock as ComponentType<BlockProps>,
    aside: true,
    states: [
      { value: "demo", label: "Demo" },
      { value: "long", label: "Long" },
      { value: "empty", label: "Empty" },
      { value: "error", label: "Error" },
      { value: "open", label: "Row open" },
      { value: "new", label: "New student" },
    ],
    use: [
      "Parts: How many there are and their faces on a phone's sky, one main button, Search and filters on the list's toolbar, the framed Data Table, each person with their face, a row opening the right panel, New student opening the takeover.",
      "The first list in a new app: rename the record and swap the columns, keep the arrangement.",
      "Search is the icon on the list's toolbar; the app's one Search stays in the top strip.",
    ],
  },
  {
    slug: "starter-detail",
    group: "Starters",
    name: "Detail starter",
    icon: SideSheetIcon,
    description: "One booking in full, to start a record page from.",
    file: "src/components/blocks/starter-detail.tsx",
    Block: StarterDetailBlock as ComponentType<BlockProps>,
    aside: true,
    states: [
      { value: "demo", label: "Demo" },
      { value: "long", label: "Long" },
      { value: "empty", label: "Empty" },
      { value: "error", label: "Error" },
    ],
    use: [
      "Parts: The record in one column with its facts as icons and what is left to do, its main button in the bar or at the foot of a phone and a tablet, and its properties in an Inspector that opens from its button.",
      "One record and everything about it: a booking, a customer, an order.",
      "Values that can change edit where they sit in the aside; the content keeps the record's own work.",
    ],
  },
  {
    slug: "starter-settings",
    group: "Starters",
    name: "Settings starter",
    icon: SettingsIcon,
    description: "Settings as quiet rows, each value changed where it stands.",
    file: "src/components/blocks/starter-settings.tsx",
    Block: StarterSettingsBlock as ComponentType<BlockProps>,
    aside: true,
    states: [
      { value: "page", label: "One page" },
      { value: "sections", label: "Sections" },
    ],
    use: [
      "Parts: A Focused Column of rows between hairlines, each a name and its value: Inline Edit for text, Inline Select for a choice, a Switch for on and off. What cannot be undone sits last, behind an Alert Dialog.",
      "Every setting on one page while there are a handful of sections; past that, one at a time from the pages under Settings, as the Sections state does.",
      "Each value saves by itself, so there is no Save. Give a row a second line only where its name is not enough.",
    ],
  },
  {
    slug: "starter-overview",
    group: "Starters",
    name: "Overview starter",
    icon: KpiCardIcon,
    description: "The page an app opens on: the one figure of the day on a picture, and what comes next.",
    file: "src/components/blocks/starter-overview.tsx",
    Block: StarterOverviewBlock as ComponentType<BlockProps>,
    aside: true,
    states: [
      { value: "demo", label: "Demo" },
      { value: "open", label: "Booking open" },
      { value: "new", label: "New booking" },
      { value: "figures", label: "Figures" },
      { value: "long", label: "Long" },
      { value: "empty", label: "Empty" },
      { value: "error", label: "Error" },
    ],
    use: [
      "Parts: One figure on the sky with the day drawn under it, today counted down in hours, the days after it, and a booking that opens beside the list.",
      "Put your own picture behind it, a Day one and a Night one. Without one it is the theme's plain sky.",
      "The Figures state is the same app's report: figures as tabs, the chosen one as a chart, who is waiting, and today in a table.",
      "Title the chart with its finding, not its measure, and light only the bars the title is about.",
      "Someone waiting is answered in their own row, with Undo after it.",
    ],
  },
  {
    slug: "sign-in",
    group: "App",
    name: "Sign in",
    icon: PasswordFieldIcon,
    description: "Sign in, sign up and reset password, centred in the window.",
    file: "src/components/blocks/sign-in.tsx",
    Block: SignInBlock as ComponentType<BlockProps>,
    states: [
      { value: "sign-in", label: "Sign in" },
      { value: "sign-up", label: "Sign up" },
      { value: "reset", label: "Reset" },
    ],
    use: [
      "Parts: The mark and a list of links beside a 400px form; an error on a wrong password.",
      "The one screen before an app, on its own page with nothing around it: no divider, no footer line, no provider buttons.",
      "Keep the error under the field it is about, and say what to do next.",
    ],
  },
  {
    slug: "empty-states",
    group: "App",
    name: "Empty states",
    icon: ErrorStateIcon,
    description: "A list page with nothing to show: first run, no results, an error.",
    file: "src/components/blocks/empty-states.tsx",
    Block: EmptyStatesBlock as ComponentType<BlockProps>,
    states: [
      { value: "first-run", label: "First run" },
      { value: "no-results", label: "No results" },
      { value: "error", label: "Error" },
    ],
    use: [
      "Parts: Each message in a box in the middle of the panel.",
      "Every list page needs all three: before anything exists, after a filter, and when loading fails.",
      "Each keeps the page around it, with one action that moves it on.",
    ],
  },
  {
    slug: "site-nav",
    group: "Site",
    name: "Site nav",
    icon: LayoutHeaderIcon,
    description: "The top of a site: brand, four links and one action.",
    file: "src/components/blocks/site-nav.tsx",
    Block: SiteNavBlock as ComponentType<BlockProps>,
    states: [
      { value: "bar", label: "Bar" },
      { value: "picture", label: "On a picture" },
    ],
    use: [
      "Parts: The current link marked; on a phone the links fold into a Sheet. On a picture, an Opening Bar that opens into the menu.",
      "The first thing on every page of a product's site, the same on each.",
      "Four links at most and one action; anything more belongs in the Footer.",
    ],
  },
  {
    slug: "pricing",
    group: "Site",
    name: "Pricing",
    icon: PricingColumnsIcon,
    description: "Three plans with a monthly or yearly switch.",
    file: "src/components/blocks/pricing.tsx",
    Block: PricingBlock as ComponentType<BlockProps>,
    states: [
      { value: "monthly", label: "Monthly" },
      { value: "yearly", label: "Yearly" },
      { value: "build", label: "Build a price" },
    ],
    use: [
      "Parts: A Section header and three plain Cards, the popular one marked. Or a Price Builder, for what is priced by size.",
      "The prices page, or the part of a page that asks people to choose.",
      "Three plans, one marked as popular; each with three points and one action.",
    ],
  },
  {
    slug: "right-panels",
    group: "App",
    name: "Right panels",
    icon: SideSheetIcon,
    description: "App Shell's docked panel in fourteen kinds and seven states.",
    file: "src/components/blocks/right-panels.tsx",
    Block: RightPanelsBlock as ComponentType<BlockProps>,
    use: [
      "Parts: Beside the bookings table: a booking, a student, activity, comments, a form, filters, an inspector, a file, a selection, revenue, logs, access, an instructor, a cancel.",
      "Details, edits and tools for what is picked in the content, beside it, so the list stays in view.",
      "One title and one control in the head, one or two actions in the foot; Loading, Empty and Error keep the head in place.",
    ],
  },
  {
    slug: "questionnaire",
    group: "App",
    name: "Questionnaire",
    icon: CheckboxGroupIcon,
    description: "A guided flow that asks one question at a time.",
    file: "src/components/blocks/questionnaire.tsx",
    Block: QuestionnaireBlock as ComponentType<BlockProps>,
    states: [
      { value: "booking", label: "Booking" },
      { value: "first-school", label: "First school" },
    ],
    use: [
      "Parts: Centred under its headline: choices, a typed answer, several picks, Next, Previous and Skip.",
      "A short guided set of questions where one at a time keeps people focused, like a first booking or a setup flow.",
      "Choices can be single, multiple or typed; letters pick a choice. Keep it under about seven questions.",
      "For a form people scan and fill in any order, use the Settings block's form: Field with normal inputs.",
    ],
  },
  {
    slug: "editorial-page",
    group: "Site",
    name: "Editorial page",
    icon: LayoutBentoIcon,
    description: "A calm site in one column or across the window: one page for a small business, a product site, a services site with a stepped enquiry, a fuller page of extra sections, or a feed with its entry page.",
    file: "src/components/blocks/editorial-page.tsx",
    Block: EditorialDemo as ComponentType<BlockProps>,
    states: [
      { value: "one-page", label: "One page" },
      { value: "bleed", label: "Full bleed" },
      { value: "bleed-centre", label: "Full bleed, centred" },
      { value: "bleed-plain", label: "Full bleed, no fade" },
      { value: "bleed-plain-centre", label: "No fade, centred" },
      { value: "home", label: "Product home" },
      { value: "fuller", label: "Product, fuller" },
      { value: "wide", label: "Product, wide" },
      { value: "how", label: "How it works" },
      { value: "services", label: "Services home" },
      { value: "can-do", label: "What we can do" },
      { value: "sections", label: "Fuller page" },
      { value: "feed", label: "Feed" },
      { value: "entry", label: "Entry" },
    ],
    use: [
      "Parts: In a 440px Site Column: logo and name, FAQ, one contact action and the theme switch; a hero (Media Slot, display heading with one word in the brand colour, a line, two buttons); a photo with a caption; the story; a two-up gallery; how ordering works as a Peek Card in the column; an invitation tile; questions; a footer with the brand, Contact and Find us, a still halftone band, the year and Back to top.",
      "Product home and How it works: the same column for a product of more than one page. Give pages for the header's tray (a menu on a phone) and wordmark to stand in for the mark and name. Home: hero, a Screen Stage in Day and Night, features as a two-up gallery of close-ups, plans on one Peek Card that switches between them, the invitation, questions. How it works: a numbered list of the steps, then each step with its screen.",
      "Product, fuller: the product home on the measures of a narrow product site. The hero opens on the brand's sphere (mark), the screen runs 680px wide right under it in a hairline window cut flat at its foot (Screen Stage look window), what the product does sits two up in the column with a mark on a small tile, a name, a line and a way to try it where there is one, the ways in are rows in one frame with the action at the end of each, and plans sit side by side at 680px between two hairlines, the plan to look at first on the muted fill. Every part is exported (EditorialWideScreen, EditorialTools, EditorialWays, EditorialPricing).",
      "Product, wide: the product site across the whole window on Site Grid, twelve columns up to 1536px. Each section opens with one sentence in a rail of three columns, its first words in the text colour and the rest muted, staying in view while the section scrolls past; the fourth column stays empty and the content runs from the fifth. Heads are one tone, 36px at the display weight, the hero 48px with its one accented word. A ruled line for what is new, the screen in frosted glass on a picture band (Screen Stage look glass on Site Grid Picture), what it does as rows two up with an arrow, the ways in with a count at their foot, plans side by side, questions and a footer on the same lines. On a phone the rail's sentence sits above its heading. Every part is exported (EditorialProductWide, EditorialWide).",
      "Full bleed: give the hero's media bleed and the picture runs the whole width behind the header and the words, fading into the page. align centres the words at hero size. fade false keeps the picture whole, 800px tall, with the words on it: that only reads on a picture with a calm, even area where the words sit (open sky, a plain wall), so choose or make the picture for it. srcDark is the same picture for Night; given, picture and words follow the theme.",
      "Fill the one data object: name, brand colour, the contact action and each part's words. Every picture is a Media Slot and every screen a Screen Stage, empty until the owner adds one. Pictures load lazily, the hero's at once.",
      "Headings are two-tone: the claim in the text colour, the rest muted at the same size. One italic word at most, in the hero.",
      "Services home and What we can do: two pages for a services business (a trade, a practice, an installer). Home: hero with an open-now line from hours, the services as a numbered index that opens in place, a customer's words with figures, examples as tiles with the words inside, plans, the enquiry, questions. What we can do: a filter by service and every example as a tile at 680px.",
      "The enquiry is the one action: short questions one at a time on a Peek Card, the request filling in on the right, then the details and Send. A question can change with an earlier answer (after). Ask about this on a service starts it with that service. Pass onSend to send it on, such as a route that emails it.",
      "Fuller page: nine more sections on the same measures, to take as a site needs them. A statement at the display size, figures two up, names as words or logos, people with a small portrait, a journal with the newest post as a tile, a history by year, a price list in groups, Find us on a Peek Card with opening hours, and one field to sign up. Rows sit 16px above and below with a hairline between them only; the column splits in four, labels in the first part.",
      "Feed and Entry: two pages for anything that comes in a stream, such as listings, posts, openings or events. Feed: a filter by kind, the newest entry whole, the rest as compact rows with a small picture, and a way to follow on a Peek Card. Entry: the lead picture with four small ones under it, the title, four key figures, the other facts as rows, the words, who to ask on a Peek Card with what happens next, all at the column's width, and more entries as tiles.",
      "Sections are exported one by one (EditorialHero, EditorialPlans, EditorialSteps, EditorialServiceList, EditorialEnquiry, EditorialFigures, EditorialPrices, EditorialFeed, EditorialEntry and so on) to drop or reorder; EditorialProductHome, EditorialHowPage, EditorialServicesHome and EditorialExamplesPage are whole pages.",
    ],
  },
  {
    slug: "invoices",
    group: "App",
    name: "Invoices",
    icon: ReceiptIcon,
    description: "Writing an invoice, sending it and getting it paid.",
    file: "src/components/blocks/invoices.tsx",
    Block: InvoicesBlock as ComponentType<BlockProps>,
    states: [
      { value: "list", label: "List" },
      { value: "write", label: "Write" },
      { value: "send", label: "Send" },
      { value: "one", label: "One invoice" },
      { value: "payment", label: "Payment" },
      { value: "long", label: "40 lines" },
      { value: "empty", label: "Empty" },
    ],
    use: [
      "Parts: A list with what is to come in and what is late, a page to write on with Invoice Lines and Totals, one invoice with its payments, a Dialog each for sending and for a payment, and the Invoice as paper beside the page.",
      "Any business that sends invoices and waits to be paid.",
      "A draft opens where it is written. A sent invoice opens as what is left to pay.",
      "The numbers, the locking of a sent invoice, the email and the PDF file are the app's. Sums and statuses are in invoice-rules.ts, to read or to replace.",
      "Nothing is asked twice: sending, a reminder and a payment go through once, and the toast takes them back.",
    ],
  },
  {
    slug: "invoice-page",
    group: "App",
    name: "Invoice page",
    icon: PaperIcon,
    description: "The invoice a customer opens from their email.",
    file: "src/components/blocks/invoice-page.tsx",
    Block: InvoicePageBlock as ComponentType<BlockProps>,
    states: [
      { value: "open", label: "To pay" },
      { value: "part", label: "Part paid" },
      { value: "paid", label: "Paid" },
    ],
    use: [
      "Parts: The Invoice, as a phone's page or as paper by the room it has, and one button that prints it or saves it as a PDF.",
      "The page behind View invoice in an email. The email still carries the PDF.",
      "No sign-in: the address is long and random, one per invoice, and kept out of search engines.",
    ],
  },
  {
    slug: "billing-usage",
    group: "App",
    name: "Billing and usage",
    icon: CreditCardIcon,
    description: "Monthly usage against the plan, plus the bill.",
    file: "src/components/blocks/billing-usage.tsx",
    Block: BillingUsageBlock as ComponentType<BlockProps>,
    use: [
      "Parts: The plan and a Period Picker, four metric tabs, the chosen one as a Meter and daily bars, the charges with the bill as totals; Invoices in the switcher.",
      "An account's billing page: what is used, what it costs, what was invoiced.",
      "The bill is the totals row, so no metric tab repeats it; the invoice status is the one colour column.",
    ],
  },
  {
    slug: "team-permissions",
    group: "App",
    name: "Team and permissions",
    icon: UsersIcon,
    description: "Members, their roles and pending invites.",
    file: "src/components/blocks/team-permissions.tsx",
    Block: TeamPermissionsBlock as ComponentType<BlockProps>,
    use: [
      "Parts: An invite row (email, role, Invite), the members in the framed Data Table, a row opening the member in the right panel to change the role, pending invites under a rule.",
      "A school's or a workspace's people, their roles and the invites still out.",
      "Roles change in the panel, one member at a time, never in a Select on every row; removing someone sits last, behind a Confirm Popover.",
    ],
  },
  {
    slug: "onboarding-checklist",
    group: "App",
    name: "Onboarding checklist",
    icon: RocketIcon,
    description: "First-run setup as a checklist with progress.",
    file: "src/components/blocks/onboarding-checklist.tsx",
    Block: OnboardingChecklistBlock as ComponentType<BlockProps>,
    states: [
      { value: "start", label: "Start" },
      { value: "halfway", label: "Halfway" },
      { value: "done", label: "Done" },
    ],
    use: [
      "Parts: Setup as a Progress, six steps as a vertical Stepper, the current one with its action; at the end, a done message with the next place to go.",
      "The first page a new account lands on, until setup is done or hidden.",
      "Six steps at most, each a verb-first title and one line; only the current step has an action, and any step can be skipped.",
    ],
  },
  {
    slug: "command-palette",
    group: "Workflows",
    name: "Command palette",
    icon: CommandPaletteIcon,
    description: "Search and Cmd+K wired to a full command palette.",
    file: "src/components/blocks/command-palette.tsx",
    Block: CommandPaletteBlock as ComponentType<BlockProps>,
    states: [
      { value: "open", label: "Open" },
      { value: "scoped", label: "Scoped" },
      { value: "closed", label: "Closed" },
    ],
    use: [
      "Parts: Recent items while empty, scopes (All, Bookings, Students, Actions) on Tab, actions with their keys, the working keys in its foot.",
      "One place to find any record and run any action, from every page of an app.",
      "Recent items first while nothing is typed; a scope narrows what is searched, Tab moves through them; every action shows its own key.",
    ],
  },
  {
    slug: "reconciliation",
    group: "Workflows",
    name: "Reconciliation",
    icon: FileSearchIcon,
    description: "A bill checked line by line against its invoice.",
    file: "src/components/blocks/reconciliation.tsx",
    Block: ReconciliationBlock as ComponentType<BlockProps>,
    use: [
      "Parts: The lines in a framed table with a totals foot, the invoice in a half-width aside; picking a line that differs finds it on the invoice.",
      "Bills against delivery notes, payouts against bookings, a statement against the ledger: anything checked line by line against a document.",
      "Each difference shows old beside new and is settled one at a time; the total stays in the attention ink until nothing is left to explain.",
    ],
  },
  {
    slug: "unsaved-changes",
    group: "Workflows",
    name: "Unsaved changes",
    icon: FormFieldsIcon,
    description: "A form that shows Save only once something changes.",
    file: "src/components/blocks/unsaved-changes.tsx",
    Block: UnsavedChangesBlock as ComponentType<BlockProps>,
    states: [
      { value: "edited", label: "With changes" },
      { value: "saved", label: "Saved" },
    ],
    use: [
      "Parts: A bar at the panel's foot counts the changes, lists them old beside new, and offers Reset and Save.",
      "Long forms people edit in passing: a booking, a student, a school's details.",
      "Every change is listed before it is saved; changing a field back takes it off the list.",
    ],
  },
  {
    slug: "messages",
    group: "Workflows",
    name: "Messages",
    icon: InboxIcon,
    description: "An inbox sorted by what each message asks, with replies ready to check and send.",
    file: "src/components/blocks/messages.tsx",
    Block: MessagesBlock as ComponentType<BlockProps>,
    states: [
      { value: "inbox", label: "Reply ready" },
      { value: "sent", label: "Sent" },
      { value: "notifications", label: "Notifications" },
    ],
    use: [
      "Parts: An Inbox in the App Shell's list look, the messages in groups and the open one beside them, the tools over it (Archive, Snooze, Star), a Diff Review for a reply the assistant prepared, a Prompt Box where there is none, and the Notification Inbox in the top bar.",
      "Any place people write in and someone answers: a school, a shop, a support desk.",
      "Name the groups for what a message asks of the person reading, never for its date or its sender.",
      "What was archived, snoozed or sent says so where it was, with Undo.",
    ],
  },
  {
    slug: "week",
    group: "Workflows",
    name: "Week",
    icon: CalendarIcon,
    description: "A week of lessons where only what changed stands out, one day at a time on a phone.",
    file: "src/components/blocks/week.tsx",
    Block: WeekBlock as ComponentType<BlockProps>,
    states: [
      { value: "week", label: "Week" },
      { value: "day", label: "Day" },
      { value: "open", label: "Lesson open" },
    ],
    use: [
      "Parts: A Schedule that fills the page, Previous, Next and the view in the top bar, and the chosen event in the column beside it.",
      "Bookings, shifts, rooms: anything that has a day and an hour, and moves.",
      "Give a state only to what changed since the person last looked; the rest stays plain.",
    ],
  },
  {
    slug: "agent-approval",
    group: "Workflows",
    name: "Agent approval",
    icon: AiSparkleFilledIcon,
    description: "What an assistant found and did, with the one decision it leaves to a person.",
    file: "src/components/blocks/agent-approval.tsx",
    Block: AgentApprovalBlock as ComponentType<BlockProps>,
    states: [
      { value: "waiting", label: "Waiting" },
      { value: "decided", label: "Decided" },
      { value: "working", label: "Working" },
    ],
    use: [
      "Parts: What it found in a trace, the answer in plain words, then one list: each change old beside new, and last the row that waits, with its answers in it. While it works, a Job Tree with the branch that asks.",
      "Any work an assistant does that a person signs off: moving lessons, refunds, messages to customers.",
      "A Button for what can be undone; Hold to Confirm for what cannot, such as money going back.",
    ],
  },
  {
    slug: "today",
    group: "App",
    name: "Today",
    icon: CalendarIcon,
    description: "A learner's first page: days of practice and the next step.",
    file: "src/components/blocks/today.tsx",
    Block: TodayBlock as ComponentType<BlockProps>,
    states: [
      { value: "today", label: "Today" },
      { value: "first-day", label: "First day" },
    ],
    use: [
      "Parts: Split Layout on the brand ground, an Activity Calendar centred in the start card, a picture with the greeting under it, the lesson to pick up and folded pages in the end card, the level in the foot with a Page Strip.",
      "The page a course, a habit or a plan opens on: how often, where it stopped, what comes next.",
      "On a phone the cards stack with the next step first. A first day keeps the empty calendar and says what fills it.",
    ],
  },
  {
    slug: "long-read",
    brand: true,
    group: "App",
    name: "Long read",
    icon: BookOpenIcon,
    description: "A lesson, a chapter or an article: scroll, pages or grid.",
    file: "src/components/blocks/long-read.tsx",
    Block: LongReadBlock as ComponentType<BlockProps>,
    states: [
      { value: "scroll", label: "Scroll" },
      { value: "pages", label: "Pages" },
      { value: "grid", label: "Grid" },
      { value: "search", label: "Search" },
      { value: "sidebar", label: "With sidebar" },
    ],
    use: [
      "Parts: Course Frame with the contents in a rail from 1024, an Intro Card on its picture, Section Reader (Scroll, Pages, Grid) with ReaderSection, Prose, ReaderTable, the two Notes and Word Cards, ReaderNext at the end. Search, or Cmd+K, opens a Command dialog: this chapter's sections, then the other chapters.",
      "On the reading register: words 560 wide, the picture and tables 680, sections numbered. No toolbar at the foot and no book spread.",
      "A lesson, a chapter, a handbook or an article read at length.",
    ],
  },
  {
    slug: "chapter",
    brand: true,
    group: "App",
    name: "Chapter",
    icon: ListViewIcon,
    description: "A chapter to read and hear, as a reader or an open page, and a course's home.",
    file: "src/components/blocks/chapter.tsx",
    Block: ChapterBlock as ComponentType<BlockProps>,
    states: [
      { value: "chapter", label: "Reader" },
      { value: "open", label: "Open" },
      { value: "home", label: "Home" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, an Intro Card with the way back, the title in two languages and one way on, a Listen Player waveform, the parts as a Course Outline route, the story with Read Along on the sentence being said, the next chapters as two pictures from Reader.",
      "Reader is for lessons: one column in the middle, the parts in a rail from 1024 and folded under the audio below that. Open is for pages led by their picture, such as culture: 1200 wide, with the audio and the parts beside the story from 768. On a phone they are the same page.",
      "The main action comes back at the foot once the opener has scrolled away.",
      "The Home state is where a learner lands: the same opening, the level's chapters, Word Cards due for review.",
    ],
  },
  {
    slug: "read-along-lesson",
    group: "App",
    name: "Read-along lesson",
    icon: HeadphonesIcon,
    description: "A lesson to read, to listen to, or both at once.",
    file: "src/components/blocks/read-along-lesson.tsx",
    Block: ReadAlongLessonBlock as ComponentType<BlockProps>,
    states: [
      { value: "start", label: "Start" },
      { value: "reading", label: "Read along" },
      { value: "turn", label: "Your turn" },
      { value: "transcript", label: "Transcript" },
      { value: "listening", label: "Just listen" }
    ],
    use: [
      "Parts: Course Frame, Read-along Start with the teacher's face, Read Along around the lesson, Your Turn in each exercise, Read-along Player at the foot and Read-along Listen with the orb.",
      "useVoice is the part an app replaces: one audio element, and a list that says when each clip starts and ends in each teacher's recording.",
      "The recordings are short samples with made up timings. Put your own in public and change the list."
    ],
  },
  {
    slug: "practice",
    brand: true,
    group: "App",
    name: "Practice",
    icon: PencilIcon,
    description: "A lesson's questions on one scrolling page.",
    file: "src/components/blocks/practice.tsx",
    Block: PracticeBlock as ComponentType<BlockProps>,
    states: [
      { value: "practice", label: "Practice" },
      { value: "language", label: "Language" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, a Course Heading at task size, a Question List with one dash per question in its sticky row: answered questions folded with a disc, the open one with Question Choice rows and its tinted feedback, the ones to come dimmed. No toolbar.",
      "The Language state shows a language course's kinds: write it (Answer Field), reply to a line (Answer Scene and Answer Field), listen and write (Listen Player) and build the sentence (Word Tiles).",
      "Practice after a lesson, a quiz, a check for understanding."
    ],
  },
  {
    slug: "chapter-test",
    brand: true,
    group: "App",
    name: "Chapter test",
    icon: MessagesIcon,
    description: "The end of a chapter as a conversation, from its picture to the score.",
    file: "src/components/blocks/chapter-test.tsx",
    Block: ChapterTestBlock as ComponentType<BlockProps>,
    states: [
      { value: "start", label: "Start" },
      { value: "choices", label: "Something to read" },
      { value: "words", label: "Build a sentence" },
      { value: "match", label: "Match" },
      { value: "hand-in", label: "Hand in" },
      { value: "result", label: "Result" },
      { value: "half", label: "Half points" },
      { value: "practice", label: "Practice, marked as you go" },
      { value: "cover", label: "Start, as tall as the window" }
    ],
    use: [
      "Half points is a B1 test: `accentCost={0.5}`, so one missing accent makes the score 8.5. Practice has `marking=\"each\"` with a `why` and a `link` on the questions; a right answer moves on by itself. Start, as tall as the window is `fill` on the Intro Card.",
      "Parts: Course Frame with an Intro Card that opens it, then Chat Test with twelve questions of ten kinds, a Chat Ticket as a tide table and Theme Toggle at the end of the top row.",
      "Every state can be played from where it opens to the result.",
      "The voice message has no recording here: its bar runs for 3 seconds. Pass `src` to play a file.",
      "A test at the end of a chapter, where nothing is marked until it is handed in. For a timed test in parts with a text to read, use Exam."
    ],
  },
  {
    slug: "exam",
    brand: true,
    group: "App",
    name: "Exam",
    icon: ExamPartIcon,
    description: "Every part of an exam on one scrolling page.",
    file: "src/components/blocks/exam.tsx",
    Block: ExamBlock as ComponentType<BlockProps>,
    states: [
      { value: "exam", label: "Exam" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, a Course Heading at task size, a sticky Question List head (the part, one dash per question, the Timer, Hand in part), Exam Parts: the part handed in folded with a disc, the current one with its text as a paper card and its questions with the rest folded, the next one locked. No toolbar.",
      "On a phone Hand in leaves the sticky row and sits at the end of the part.",
      "A timed test in parts, where reading ahead is not wanted."
    ],
  },
  {
    slug: "results",
    brand: true,
    group: "App",
    name: "Results",
    icon: CheckIcon,
    description: "The end of a practice or an exam: the score and why.",
    file: "src/components/blocks/results.tsx",
    Block: ResultsBlock as ComponentType<BlockProps>,
    states: [
      { value: "practice", label: "Practice" },
      { value: "exam", label: "Exam" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, an Intro Card with no picture: the verdict in two tones, the score beside it (figure, Progress, Stat Row), two actions and two points (what went well, what to look at again), then every answer folded (open one to see why) or each part with its score.",
      "The page after any test, quiz or check."
    ],
  },
  {
    slug: "verb-forms",
    brand: true,
    group: "App",
    name: "Verb forms",
    icon: TypeIcon,
    description: "A verb in every tense, with sentences.",
    file: "src/components/blocks/verb-forms.tsx",
    Block: VerbFormsBlock as ComponentType<BlockProps>,
    states: [
      { value: "forms", label: "Forms" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, the verb's head with listen, a Forms Table (all tenses side by side where there is room, one tense at a time on a phone), a Good to know Note and a Sentence List.",
      "A grammar reference page: conjugations, declensions, any word with many forms."
    ],
  },
  {
    slug: "words",
    brand: true,
    group: "App",
    name: "Words",
    icon: LibraryIcon,
    description: "A set of words to learn, searchable by status.",
    file: "src/components/blocks/words.tsx",
    Block: WordsBlock as ComponentType<BlockProps>,
    states: [
      { value: "list", label: "Words" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, a head with the counts, Search Input and a Segmented Control (All, New, Learning, Known) that filter together, and a Word List.",
      "A vocabulary list, a glossary with progress."
    ],
  },
  {
    slug: "word",
    brand: true,
    group: "App",
    name: "Word",
    icon: WordCardIcon,
    description: "One word's page: meaning, sentences, related words.",
    file: "src/components/blocks/word.tsx",
    Block: WordBlock as ComponentType<BlockProps>,
    states: [
      { value: "word", label: "Word" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame with the set's words in a rail from 1024, an Intro Card in its page look without a picture (the word as the title with listen, the meaning as the lead, how to say it and the plural), a Good to know Note, a Sentence List and a Word List of the words that go with it.",
      "A dictionary entry or a glossary term in a course."
    ],
  },
  {
    slug: "flashcards",
    brand: true,
    group: "App",
    name: "Flashcards",
    icon: FlashcardIcon,
    description: "A review of words due, one card at a time.",
    file: "src/components/blocks/flashcards.tsx",
    Block: FlashcardsBlock as ComponentType<BlockProps>,
    states: [
      { value: "front", label: "Word" },
      { value: "back", label: "Meaning" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame, a head with End and Progress, the Flashcard (the word on a paper card floating on its picture), then the answers 48 tall across the column (Show meaning; then Again, Hard, Got it). No toolbar.",
      "Spaced review of words, terms or facts."
    ],
  },
]

function getBlock(slug: string) {
  return blocks.find((block) => block.slug === slug)
}

// The order the sidebar and the overview show, group by group.
const order = [
  "List starter",
  "Detail starter",
  "Settings starter",
  "Overview starter",
  "Sign in",
  "Billing and usage",
  "Team and permissions",
  "Onboarding checklist",
  "Today",
  "Long read",
  "Right panels",
  "Empty states",
  "Questionnaire",
  "Command palette",
  "Reconciliation",
  "Unsaved changes",
  "Agent approval",
  "Site nav",
  "Pricing",
  "Editorial page",
]

// Group first, then the order above. A block missing from the list goes last
// in its own group, so its group never splits into two runs in the sidebar.
const rank = (name: string) => (order.includes(name) ? order.indexOf(name) : order.length)
blocks.sort((a, b) => blockGroups.indexOf(a.group) - blockGroups.indexOf(b.group) || rank(a.name) - rank(b.name))

export { blocks, blockGroups, getBlock }
export type { Block }
