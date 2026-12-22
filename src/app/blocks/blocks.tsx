import type { ComponentType } from "react"

import {
  AiSparkleFilledIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckIcon,
  CreditCardIcon,
  FileSearchIcon,
  HomeIcon,
  type IconComponent,
  LibraryIcon,
  ListViewIcon,
  MessageQuestionIcon,
  PencilIcon,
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
  HeadingIcon,
  KpiCardIcon,
  LayoutBentoIcon,
  LayoutCardsIcon,
  LayoutFooterIcon,
  LayoutHeaderIcon,
  PanelTopIcon,
  PasswordFieldIcon,
  PricingColumnsIcon,
  RocketIcon,
  SolutionStepsIcon,
  TableIcon,
  WordCardIcon,
} from "@/components/site-icons"
import { AgentApprovalBlock } from "@/components/blocks/agent-approval"
import { DashboardHeaderBlock } from "@/components/blocks/dashboard-header"
import { EmptyStatesBlock } from "@/components/blocks/empty-states"
import { FaqBlock } from "@/components/blocks/faq"
import { FeatureGridBlock } from "@/components/blocks/feature-grid"
import { FooterBlock } from "@/components/blocks/footer"
import { PricingBlock } from "@/components/blocks/pricing"
import { QuestionnaireBlock } from "@/components/blocks/questionnaire"
import { ReconciliationBlock } from "@/components/blocks/reconciliation"
import { RightPanelsBlock } from "@/components/blocks/right-panels"
import { SectionHeaderBlock } from "@/components/blocks/section-header"
import { SettingsBlock } from "@/components/blocks/settings"
import { SignInBlock } from "@/components/blocks/sign-in"
import { SiteNavBlock } from "@/components/blocks/site-nav"
import { StepsBlock } from "@/components/blocks/steps"
import { TableWithFiltersBlock } from "@/components/blocks/table-with-filters"
import { SiteHeroBlock } from "@/components/blocks/site-hero"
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
import { CourseHomeBlock } from "@/components/blocks/course-home"
import { ChapterBlock } from "@/components/blocks/chapter"
import { LessonBlock } from "@/components/blocks/lesson"
import { PracticeBlock } from "@/components/blocks/practice"
import { ExamBlock } from "@/components/blocks/exam"
import { ResultsBlock } from "@/components/blocks/results"
import { VerbFormsBlock } from "@/components/blocks/verb-forms"
import { WordsBlock } from "@/components/blocks/words"
import { WordBlock } from "@/components/blocks/word"
import { FlashcardsBlock } from "@/components/blocks/flashcards"
import { PortfolioHomeBlock } from "@/components/blocks/portfolio-home"
import { ProjectPageBlock } from "@/components/blocks/project-page"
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
    description: "A bare list page to start an app from.",
    file: "src/components/blocks/starter-list.tsx",
    Block: StarterListBlock as ComponentType<BlockProps>,
    aside: true,
    states: [
      { value: "demo", label: "Demo" },
      { value: "long", label: "Long" },
      { value: "empty", label: "Empty" },
      { value: "error", label: "Error" },
      { value: "open", label: "Row open" },
    ],
    use: [
      "Parts: The trail in the top strip, one action in the top row, Search and filters on the list's toolbar, the framed Data Table, a row opening the right panel.",
      "The first list in a new app: rename the record and swap the columns, keep the arrangement.",
      "Search is the icon on the list's toolbar; the app's one Search stays in the top strip.",
    ],
  },
  {
    slug: "starter-detail",
    group: "Starters",
    name: "Detail starter",
    icon: SideSheetIcon,
    description: "A bare record page to start an app from.",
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
      "Parts: The record's work in sections on thin rules, its properties in an Inspector in a docked aside that closes and comes back.",
      "One record and everything about it: a project, a customer, an order.",
      "Values that can change edit where they sit in the aside; the content keeps the record's own work.",
    ],
  },
  {
    slug: "starter-settings",
    group: "Starters",
    name: "Settings starter",
    icon: SettingsIcon,
    description: "A bare settings page to start an app from.",
    file: "src/components/blocks/starter-settings.tsx",
    Block: StarterSettingsBlock as ComponentType<BlockProps>,
    aside: true,
    use: [
      "Parts: One 400px column centred in the panel, sections on thin rules (each a title, a line and its fields), Save in the top row, Delete last behind an Alert Dialog.",
      "Every setting on one page while there are a handful of sections; past that, split them with the trail's switcher, as Settings does.",
      "Save sits in the top row, so it stays in reach however far the page scrolls.",
    ],
  },
  {
    slug: "starter-overview",
    group: "Starters",
    name: "Overview starter",
    icon: KpiCardIcon,
    description: "A bare first page to start an app from.",
    file: "src/components/blocks/starter-overview.tsx",
    Block: StarterOverviewBlock as ComponentType<BlockProps>,
    aside: true,
    states: [
      { value: "demo", label: "Demo" },
      { value: "long", label: "Long" },
      { value: "empty", label: "Empty" },
      { value: "error", label: "Error" },
    ],
    use: [
      "Parts: Metric tabs, the chosen metric per day in a section, the latest records in a framed table, the period in the trail's switcher.",
      "The page an app opens on: a few numbers, how one moved, what changed last.",
      "A chosen metric tab is a state, not a card; nothing inside the panel sits in a box.",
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
    slug: "settings",
    group: "App",
    name: "Settings",
    icon: SettingsIcon,
    description: "Account settings in sections, with Save and a danger zone.",
    file: "src/components/blocks/settings.tsx",
    Block: SettingsBlock as ComponentType<BlockProps>,
    use: [
      "Parts: The sections in the top row's switcher, a 400px form centred under it, Save at its foot, Delete behind an Alert Dialog.",
      "An account's or a school's settings, a few sections deep.",
      "Labels inside the fields, in sentence case; anything that cannot be undone sits last, in Danger zone, behind an Alert Dialog.",
    ],
  },
  {
    slug: "table-with-filters",
    group: "App",
    name: "Table with filters",
    icon: TableIcon,
    description: "A list page with filters, status tags and a right panel.",
    file: "src/components/blocks/table-with-filters.tsx",
    Block: TableWithFiltersBlock as ComponentType<BlockProps>,
    use: [
      "Parts: The top row, the controls row, the framed table with status tags; a row opens the right panel, New booking the takeover.",
      "Any long list people search and narrow: bookings, students, payouts.",
      "A row opens its details in the right panel, so the list stays in place behind it.",
      "The top row's switcher picks the view: Overview, Upcoming, Past or Cancelled.",
    ],
  },
  {
    slug: "dashboard-header",
    group: "App",
    name: "Dashboard header",
    icon: KpiCardIcon,
    description: "An overview: six metric tabs, a heatmap and recent bookings.",
    file: "src/components/blocks/dashboard-header.tsx",
    Block: DashboardHeaderBlock as ComponentType<BlockProps>,
    use: [
      "Parts: The chosen metric over time as a heatmap, then the recent bookings.",
      "The first page after signing in, with the numbers people check daily.",
      "The tabs are one radio group: the chosen metric drives the heatmap under them, by week across a year or by hour across a week.",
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
    use: [
      "Parts: The current link marked; on a phone the links fold into a Sheet.",
      "The first thing on every page of a product's site, the same on each.",
      "Four links at most and one action; anything more belongs in the Footer.",
    ],
  },
  {
    slug: "footer",
    group: "Site",
    name: "Footer",
    icon: LayoutFooterIcon,
    description: "The end of a site: brand, link columns and small print.",
    file: "src/components/blocks/footer.tsx",
    Block: FooterBlock as ComponentType<BlockProps>,
    use: [
      "Parts: The brand and one line, three columns of quiet links, the small print under a rule.",
      "The last thing on every page of a product's site, the same on each.",
      "Columns of three to five links each, named by what they lead to.",
    ],
  },
  {
    slug: "section-header",
    group: "Site",
    name: "Section header",
    icon: HeadingIcon,
    description: "The head of a page section: a title, one line, an optional action.",
    file: "src/components/blocks/section-header.tsx",
    Block: SectionHeaderBlock as ComponentType<BlockProps>,
    states: [
      { value: "start", label: "Start" },
      { value: "center", label: "Centre" },
    ],
    use: [
      "Parts: On the start side or centred.",
      "Above every part of a site's page: features, steps, prices, questions.",
      "One line under the title, not a paragraph. Centre it only where what follows is centred too.",
    ],
  },
  {
    slug: "faq",
    group: "Site",
    name: "FAQ",
    icon: MessageQuestionIcon,
    description: "Six questions in an Accordion under a Section header.",
    file: "src/components/blocks/faq.tsx",
    Block: FaqBlock as ComponentType<BlockProps>,
    states: [
      { value: "one-column", label: "One column" },
      { value: "two-columns", label: "Two columns" },
    ],
    use: [
      "Parts: One column, or beside the header on wide screens.",
      "The questions people ask before they book or buy, near the end of a page.",
      "Short questions, worded as people ask them; each answer a few lines that settle the matter.",
    ],
  },
  {
    slug: "feature-grid",
    group: "Site",
    name: "Feature grid",
    icon: LayoutCardsIcon,
    description: "Six plain Cards, three across, under a Section header.",
    file: "src/components/blocks/feature-grid.tsx",
    Block: FeatureGridBlock as ComponentType<BlockProps>,
    states: [
      { value: "icons", label: "Icons" },
      { value: "pictures", label: "Pictures" },
    ],
    use: [
      "Parts: Each with an icon or a picture on top.",
      "What a product does, in six short claims, each a title and one line.",
      "Icons when the claims are abstract; pictures when there is a real photo for each.",
    ],
  },
  {
    slug: "steps",
    group: "Site",
    name: "Steps",
    icon: SolutionStepsIcon,
    description: "How something works, in four numbered steps.",
    file: "src/components/blocks/steps.tsx",
    Block: StepsBlock as ComponentType<BlockProps>,
    use: [
      "Parts: Under a Section header; across on wide screens, down on a phone.",
      "How to start, in three or four steps: booking, setting up, joining.",
      "Each step a short verb-first title and one line; no step depends on reading the others.",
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
    ],
    use: [
      "Parts: A Section header and three plain Cards, the popular one marked.",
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
    slug: "portfolio-home",
    group: "Site",
    name: "Portfolio home",
    icon: LayoutCardsIcon,
    description: "One person's front page: bio, links and project screens.",
    file: "src/components/blocks/portfolio-home.tsx",
    Block: PortfolioHomeBlock as ComponentType<BlockProps>,
    use: [
      "Parts: A 440px column with the Orb, name and role, a short bio and links, then each project as a square Screen Stage, its name and open button on hover.",
      "Show real screens of the work, the same way for every project. No captions under the tiles: the name comes on hover.",
      "No chips or filters until there are more than about eight projects.",
    ],
  },
  {
    slug: "project-page",
    group: "Site",
    name: "Project page",
    icon: LayoutHeaderIcon,
    description: "A short case study built around a wide screen.",
    file: "src/components/blocks/project-page.tsx",
    Block: ProjectPageBlock as ComponentType<BlockProps>,
    use: [
      "Parts: Name, one line, role, client and year, a wide Screen Stage, the story in two parts, two close-ups, results in numbers and the next project.",
      "Lead with the screen, then the story. Keep each part to a paragraph or two.",
      "Close-ups come from the same screen, panned to the detail the story is about.",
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
    slug: "site-hero",
    group: "Site",
    name: "Site hero",
    icon: PanelTopIcon,
    description: "The top of a front page: headline, actions and a rating.",
    file: "src/components/blocks/site-hero.tsx",
    Block: SiteHeroBlock as ComponentType<BlockProps>,
    states: [
      { value: "split", label: "Split" },
      { value: "center", label: "Centre" },
    ],
    use: [
      "Parts: A line on what is new, the one h1 at the display size, two lines, one action and a quiet one, the rating as proof, a Halftone Field beside or under it.",
      "The first thing under the Site nav on a front page, once per site.",
      "One h1 that says what people get, two lines at most under it, one primary action. Swap the field for a real picture when there is one.",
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
    slug: "agent-approval",
    group: "Workflows",
    name: "Agent approval",
    icon: AiSparkleFilledIcon,
    description: "Assistant proposals ready for review and approval.",
    file: "src/components/blocks/agent-approval.tsx",
    Block: AgentApprovalBlock as ComponentType<BlockProps>,
    states: [
      { value: "waiting", label: "Waiting" },
      { value: "decided", label: "Decided" },
    ],
    use: [
      "Parts: Cards: what it will do, how it got there in a folded trace, each value old beside new, then Approve, or Hold to Confirm when it cannot be undone.",
      "Any change an assistant prepares that a person signs off: moving lessons, refunds, messages to customers.",
      "Approve for what can be undone; Hold to Confirm for what cannot, and say so in the card.",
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
      { value: "all", label: "All units" },
    ],
    use: [
      "Parts: Split Layout on the brand ground, an Activity Calendar centred in the start card, a picture with the greeting, the lesson to pick up and folded pages in the end card, the level in the foot with a Page Strip. The grid button swaps the cards for Page Grid covers.",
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
    description: "A long read on the lesson's page: scroll, pages or grid.",
    file: "src/components/blocks/long-read.tsx",
    Block: LongReadBlock as ComponentType<BlockProps>,
    states: [
      { value: "scroll", label: "Scroll" },
      { value: "pages", label: "Pages" },
      { value: "grid", label: "Grid" },
      { value: "search", label: "Search" },
    ],
    use: [
      "Parts: Course Frame with the contents in a rail from 1024, an Intro Card in its page look, Section Reader (Scroll, Pages, Grid) with ReaderSection, ReaderTable and the two Notes, ReaderNext at the end. Search, or Cmd+K, opens a Command dialog: this chapter's sections, then the other chapters.",
      "The same page as a lesson: body at 17 on 28 in ink, sections numbered at 24, no toolbar at the foot and no book spread.",
      "A chapter, a handbook or an article read at length.",
    ],
  },
  {
    slug: "course-home",
    brand: true,
    group: "App",
    name: "Course home",
    icon: HomeIcon,
    description: "Where a learner lands: the level, the chapters and words due.",
    file: "src/components/blocks/course-home.tsx",
    Block: CourseHomeBlock as ComponentType<BlockProps>,
    states: [
      { value: "home", label: "Home" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame with the brand in its top row and the course's places in a rail from 1024, an Intro Card in its page look with the level's progress on its picture and Continue, the chapters as a Course Outline, Word Cards due for review.",
      "The first page of a course, a programme or a level.",
      "Without a sidebar the page has only a quiet top row; with one, the same content sits in App Shell's sidebar look."
    ],
  },
  {
    slug: "chapter",
    brand: true,
    group: "App",
    name: "Chapter",
    icon: ListViewIcon,
    description: "A chapter's page: what it covers and its lessons.",
    file: "src/components/blocks/chapter.tsx",
    Block: ChapterBlock as ComponentType<BlockProps>,
    states: [
      { value: "chapter", label: "Chapter" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame with the level's chapters in a rail from 1024, an Intro Card in its page look with the chapter's progress and two actions, the lessons as a Course Outline, a Note on what opens the check, what comes next from Reader.",
      "Any part of a course with steps in it: a chapter, a module, a unit."
    ],
  },
  {
    slug: "lesson",
    brand: true,
    group: "App",
    name: "Lesson",
    icon: BookOpenIcon,
    description: "One lesson, read as a scroll, as pages or as a grid.",
    file: "src/components/blocks/lesson.tsx",
    Block: LessonBlock as ComponentType<BlockProps>,
    states: [
      { value: "scroll", label: "Scroll" },
      { value: "pages", label: "Pages" },
      { value: "grid", label: "Grid" },
      { value: "sidebar", label: "With sidebar" }
    ],
    use: [
      "Parts: Course Frame with the lesson's contents in a rail from 1024, an Intro Card in its page look, Section Reader (Scroll, Pages, Grid) with Prose in its book size, the two Notes (Good to know, Watch out), a table and Word Cards, and Reader's next list at the end.",
      "No toolbar and no book spread: the view switch sits under the opening and sticks to the top. Pages show one section each, so a heading never strands at a page's foot.",
      "A lesson, a guide or any read in sections."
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
      "Parts: Course Frame, an Intro Card in its page look with the score on its picture (figure, Progress, Stat Row) and two actions, two Notes (what went well, what to look at again), then every answer folded (open one to see why) or each part with its score.",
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
  "Settings",
  "Billing and usage",
  "Team and permissions",
  "Onboarding checklist",
  "Table with filters",
  "Dashboard header",
  "Today",
  "Long read",
  "Right panels",
  "Empty states",
  "Questionnaire",
  "Command palette",
  "Reconciliation",
  "Unsaved changes",
  "Agent approval",
  "Site hero",
  "Site nav",
  "Section header",
  "Feature grid",
  "Steps",
  "Pricing",
  "FAQ",
  "Footer",
  "Portfolio home",
  "Project page",
  "Editorial page",
]

// Group first, then the order above. A block missing from the list goes last
// in its own group, so its group never splits into two runs in the sidebar.
const rank = (name: string) => (order.includes(name) ? order.indexOf(name) : order.length)
blocks.sort((a, b) => blockGroups.indexOf(a.group) - blockGroups.indexOf(b.group) || rank(a.name) - rank(b.name))

export { blocks, blockGroups, getBlock }
export type { Block }
