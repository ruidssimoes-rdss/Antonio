import type { ComponentType } from "react"

import {
  AiSparkleFilledIcon,
  FileSearchIcon,
  MessageQuestionIcon,
  SettingsIcon,
  SideSheetIcon,
  CreditCardIcon,
  UsersIcon,
  type IconComponent,
} from "@/components/icons"
import {
  ErrorStateIcon,
  HeadingIcon,
  KpiCardIcon,
  LayoutCardsIcon,
  LayoutFooterIcon,
  LayoutHeaderIcon,
  PasswordFieldIcon,
  PricingColumnsIcon,
  CheckboxGroupIcon,
  SolutionStepsIcon,
  TableIcon,
  CommandPaletteIcon,
  PanelTopIcon,
  RocketIcon,
  FormFieldsIcon,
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
import { PortfolioHomeBlock } from "@/components/blocks/portfolio-home"
import { ProjectPageBlock } from "@/components/blocks/project-page"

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
  use: string[]
}

// The four starters first: bare App screens with no domain in them, to
// start a new app from. Then the rest, in the order they were added.
const blocks: Block[] = [
  {
    slug: "starter-list",
    group: "Starters",
    name: "List starter",
    icon: TableIcon,
    description: "A bare list page to start an app from: the trail in the top strip, one action in the top row, Search and filters on the list's toolbar, the framed Data Table, a row opening the right panel.",
    file: "src/components/blocks/starter-list.tsx",
    Block: StarterListBlock as ComponentType<BlockProps>,
    use: [
      "The first list in a new app: rename the record and swap the columns, keep the arrangement.",
      "Search is the icon on the list's toolbar; the app's one Search stays in the top strip.",
    ],
  },
  {
    slug: "starter-detail",
    group: "Starters",
    name: "Detail starter",
    icon: SideSheetIcon,
    description: "A bare record page to start an app from: the record's work in sections on thin rules, its properties in an Inspector in a docked aside that closes and comes back.",
    file: "src/components/blocks/starter-detail.tsx",
    Block: StarterDetailBlock as ComponentType<BlockProps>,
    use: [
      "One record and everything about it: a project, a customer, an order.",
      "Values that can change edit where they sit in the aside; the content keeps the record's own work.",
    ],
  },
  {
    slug: "starter-settings",
    group: "Starters",
    name: "Settings starter",
    icon: SettingsIcon,
    description: "A bare settings page to start an app from: one 400px column centred in the panel, sections on thin rules, each a title, a line and its fields, Save in the top row, Delete last behind an Alert Dialog.",
    file: "src/components/blocks/starter-settings.tsx",
    Block: StarterSettingsBlock as ComponentType<BlockProps>,
    use: [
      "Every setting on one page while there are a handful of sections; past that, split them with the trail's switcher, as Settings does.",
      "Save sits in the top row, so it stays in reach however far the page scrolls.",
    ],
  },
  {
    slug: "starter-overview",
    group: "Starters",
    name: "Overview starter",
    icon: KpiCardIcon,
    description: "A bare first page to start an app from: metric tabs, the chosen metric per day in a section, the latest records in a framed table, the period in the trail's switcher.",
    file: "src/components/blocks/starter-overview.tsx",
    Block: StarterOverviewBlock as ComponentType<BlockProps>,
    use: [
      "The page an app opens on: a few numbers, how one moved, what changed last.",
      "A chosen metric tab is a state, not a card; nothing inside the panel sits in a box.",
    ],
  },
  {
    slug: "sign-in",
    group: "App",
    name: "Sign in",
    icon: PasswordFieldIcon,
    description: "Sign in, sign up and reset password: the mark and a list of links beside a 400 wide form, centred in the window; an error on a wrong password.",
    file: "src/components/blocks/sign-in.tsx",
    Block: SignInBlock as ComponentType<BlockProps>,
    states: [
      { value: "sign-in", label: "Sign in" },
      { value: "sign-up", label: "Sign up" },
      { value: "reset", label: "Reset" },
    ],
    use: [
      "The one screen before an app, on its own page with nothing around it: no divider, no footer line, no provider buttons.",
      "Keep the error under the field it is about, and say what to do next.",
    ],
  },
  {
    slug: "settings",
    group: "App",
    name: "Settings",
    icon: SettingsIcon,
    description: "Settings in the App Shell (Strip): the sections in the top row's switcher, a 400 wide form centred under it, Save at its foot, Delete behind an Alert Dialog.",
    file: "src/components/blocks/settings.tsx",
    Block: SettingsBlock as ComponentType<BlockProps>,
    use: [
      "An account's or a school's settings, a few sections deep.",
      "Labels inside the fields, in sentence case; anything that cannot be undone sits last, in Danger zone, behind an Alert Dialog.",
    ],
  },
  {
    slug: "table-with-filters",
    group: "App",
    name: "Table with filters",
    icon: TableIcon,
    description: "A list page in the App Shell (Strip): the top row, the controls row, the framed table with status tags; a row opens the right panel, New booking the takeover.",
    file: "src/components/blocks/table-with-filters.tsx",
    Block: TableWithFiltersBlock as ComponentType<BlockProps>,
    use: [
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
    description: "An overview in the App Shell (Strip): six metric tabs, the chosen one over time as a heatmap, and the recent bookings.",
    file: "src/components/blocks/dashboard-header.tsx",
    Block: DashboardHeaderBlock as ComponentType<BlockProps>,
    use: [
      "The first page after signing in, with the numbers people check daily.",
      "The tabs are one radio group: the chosen metric drives the heatmap under them, by week across a year or by hour across a week.",
    ],
  },
  {
    slug: "empty-states",
    group: "App",
    name: "Empty states",
    icon: ErrorStateIcon,
    description: "A list page in the App Shell (Strip) with nothing to show: first run, no results after a filter, and an error, each message in a box in the middle of the panel.",
    file: "src/components/blocks/empty-states.tsx",
    Block: EmptyStatesBlock as ComponentType<BlockProps>,
    states: [
      { value: "first-run", label: "First run" },
      { value: "no-results", label: "No results" },
      { value: "error", label: "Error" },
    ],
    use: [
      "Every list page needs all three: before anything exists, after a filter, and when loading fails.",
      "Each keeps the page around it, with one action that moves it on.",
    ],
  },
  {
    slug: "site-nav",
    group: "Site",
    name: "Site nav",
    icon: LayoutHeaderIcon,
    description: "The top of a site: the brand, four links with the current one marked, one action; on a phone the links fold into a Sheet.",
    file: "src/components/blocks/site-nav.tsx",
    Block: SiteNavBlock as ComponentType<BlockProps>,
    use: [
      "The first thing on every page of a product's site, the same on each.",
      "Four links at most and one action; anything more belongs in the Footer.",
    ],
  },
  {
    slug: "footer",
    group: "Site",
    name: "Footer",
    icon: LayoutFooterIcon,
    description: "The end of a site: the brand and one line, three columns of quiet links, the small print under a rule.",
    file: "src/components/blocks/footer.tsx",
    Block: FooterBlock as ComponentType<BlockProps>,
    use: [
      "The last thing on every page of a product's site, the same on each.",
      "Columns of three to five links each, named by what they lead to.",
    ],
  },
  {
    slug: "section-header",
    group: "Site",
    name: "Section header",
    icon: HeadingIcon,
    description: "The head of a part of a page: a title, one short line and an optional action, on the start side or centred.",
    file: "src/components/blocks/section-header.tsx",
    Block: SectionHeaderBlock as ComponentType<BlockProps>,
    states: [
      { value: "start", label: "Start" },
      { value: "center", label: "Centre" },
    ],
    use: [
      "Above every part of a site's page: features, steps, prices, questions.",
      "One line under the title, not a paragraph. Centre it only where what follows is centred too.",
    ],
  },
  {
    slug: "faq",
    group: "Site",
    name: "FAQ",
    icon: MessageQuestionIcon,
    description: "A Section header and six questions in an Accordion, in one column or beside the header on wide screens.",
    file: "src/components/blocks/faq.tsx",
    Block: FaqBlock as ComponentType<BlockProps>,
    states: [
      { value: "one-column", label: "One column" },
      { value: "two-columns", label: "Two columns" },
    ],
    use: [
      "The questions people ask before they book or buy, near the end of a page.",
      "Short questions, worded as people ask them; each answer a few lines that settle the matter.",
    ],
  },
  {
    slug: "feature-grid",
    group: "Site",
    name: "Feature grid",
    icon: LayoutCardsIcon,
    description: "A Section header and six plain Cards, three across, each with an icon or a picture on top.",
    file: "src/components/blocks/feature-grid.tsx",
    Block: FeatureGridBlock as ComponentType<BlockProps>,
    states: [
      { value: "icons", label: "Icons" },
      { value: "pictures", label: "Pictures" },
    ],
    use: [
      "What a product does, in six short claims, each a title and one line.",
      "Icons when the claims are abstract; pictures when there is a real photo for each.",
    ],
  },
  {
    slug: "steps",
    group: "Site",
    name: "Steps",
    icon: SolutionStepsIcon,
    description: "A Section header and how something works in four numbered steps, across on wide screens, down on a phone.",
    file: "src/components/blocks/steps.tsx",
    Block: StepsBlock as ComponentType<BlockProps>,
    use: [
      "How to start, in three or four steps: booking, setting up, joining.",
      "Each step a short verb first title and one line; no step depends on reading the others.",
    ],
  },
  {
    slug: "pricing",
    group: "Site",
    name: "Pricing",
    icon: PricingColumnsIcon,
    description: "A Section header with a monthly or yearly switch, three plans as plain Cards, the popular one marked.",
    file: "src/components/blocks/pricing.tsx",
    Block: PricingBlock as ComponentType<BlockProps>,
    states: [
      { value: "monthly", label: "Monthly" },
      { value: "yearly", label: "Yearly" },
    ],
    use: [
      "The prices page, or the part of a page that asks people to choose.",
      "Three plans, one marked as popular; each with three points and one action.",
    ],
  },
  {
    slug: "right-panels",
    group: "App",
    name: "Right panels",
    icon: SideSheetIcon,
    description: "App Shell's docked panel beside the bookings table, in fourteen kinds (a booking, a student, activity, comments, a form, filters, an inspector, a file, a selection, revenue, logs, access, an instructor, a cancel), each in seven states.",
    file: "src/components/blocks/right-panels.tsx",
    Block: RightPanelsBlock as ComponentType<BlockProps>,
    use: [
      "Details, edits and tools for what is picked in the content, beside it, so the list stays in view.",
      "One title and one control in the head, one or two actions in the foot; Loading, Empty and Error keep the head in place.",
    ],
  },
  {
    slug: "questionnaire",
    group: "App",
    name: "Questionnaire",
    icon: CheckboxGroupIcon,
    description: "A guided booking that asks one question at a time, centred under its headline: choices, a typed answer, several picks, Next, Previous and Skip.",
    file: "src/components/blocks/questionnaire.tsx",
    Block: QuestionnaireBlock as ComponentType<BlockProps>,
    states: [
      { value: "booking", label: "Booking" },
      { value: "first-school", label: "First school" },
    ],
    use: [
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
    description: "One person's front page: a 440 column with the Orb, name and role, a short bio and links, then each project as a square Screen Stage; hover a project for its name and the open button.",
    file: "src/components/blocks/portfolio-home.tsx",
    Block: PortfolioHomeBlock as ComponentType<BlockProps>,
    use: [
      "Show real screens of the work, the same way for every project. No captions under the tiles: the name comes on hover.",
      "No chips or filters until there are more than about eight projects.",
    ],
  },
  {
    slug: "project-page",
    group: "Site",
    name: "Project page",
    icon: LayoutHeaderIcon,
    description: "One project, told short: name, one line, role, client and year, a wide Screen Stage, the story in two parts, two close-ups, what changed in numbers and the next project.",
    file: "src/components/blocks/project-page.tsx",
    Block: ProjectPageBlock as ComponentType<BlockProps>,
    use: [
      "Lead with the screen, then the story. Keep each part to a paragraph or two.",
      "Close-ups come from the same screen, panned to the detail the story is about.",
    ],
  },
  {
    slug: "site-hero",
    group: "Site",
    name: "Site hero",
    icon: PanelTopIcon,
    description: "The top of a front page: a line on what is new, the one h1 at the display size, two lines, one action and a quiet one, the rating as proof, a Halftone Field beside or under it.",
    file: "src/components/blocks/site-hero.tsx",
    Block: SiteHeroBlock as ComponentType<BlockProps>,
    states: [
      { value: "split", label: "Split" },
      { value: "center", label: "Centre" },
    ],
    use: [
      "The first thing under the Site nav on a front page, once per site.",
      "One h1 that says what people get, two lines at most under it, one primary action. Swap the field for a real picture when there is one.",
    ],
  },
  {
    slug: "billing-usage",
    group: "App",
    name: "Billing and usage",
    icon: CreditCardIcon,
    description: "A month's use against the plan in the App Shell (Strip): the plan and a Period Picker, four metric tabs, the chosen one as a Meter and daily bars, the charges with the bill as totals; Invoices in the switcher.",
    file: "src/components/blocks/billing-usage.tsx",
    Block: BillingUsageBlock as ComponentType<BlockProps>,
    use: [
      "An account's billing page: what is used, what it costs, what was invoiced.",
      "The bill is the totals row, so no metric tab repeats it; the invoice status is the one colour column.",
    ],
  },
  {
    slug: "team-permissions",
    group: "App",
    name: "Team and permissions",
    icon: UsersIcon,
    description: "Who can do what, in the App Shell (Strip): an invite row (email, role, Invite), the members in the framed Data Table, a row opens the member in the right panel to change the role, pending invites under a rule.",
    file: "src/components/blocks/team-permissions.tsx",
    Block: TeamPermissionsBlock as ComponentType<BlockProps>,
    use: [
      "A school's or a workspace's people, their roles and the invites still out.",
      "Roles change in the panel, one member at a time, never in a Select on every row; removing someone sits last, behind a Confirm Popover.",
    ],
  },
  {
    slug: "onboarding-checklist",
    group: "App",
    name: "Onboarding checklist",
    icon: RocketIcon,
    description: "First run in the App Shell (Strip): how far setup is as a Progress, the six steps as a vertical Stepper, the current one with its action; at the end, a done message with the next place to go.",
    file: "src/components/blocks/onboarding-checklist.tsx",
    Block: OnboardingChecklistBlock as ComponentType<BlockProps>,
    states: [
      { value: "start", label: "Start" },
      { value: "halfway", label: "Halfway" },
      { value: "done", label: "Done" },
    ],
    use: [
      "The first page a new account lands on, until setup is done or hidden.",
      "Six steps at most, each a verb first title and one line; only the current step has an action, and any step can be skipped.",
    ],
  },
  {
    slug: "command-palette",
    group: "Workflows",
    name: "Command palette",
    icon: CommandPaletteIcon,
    description: "App Shell's Search and Cmd+K wired to a full palette: recent items while empty, scopes (All, Bookings, Students, Actions) on Tab, actions with their keys, the keys that work in its foot.",
    file: "src/components/blocks/command-palette.tsx",
    Block: CommandPaletteBlock as ComponentType<BlockProps>,
    states: [
      { value: "open", label: "Open" },
      { value: "scoped", label: "Scoped" },
      { value: "closed", label: "Closed" },
    ],
    use: [
      "One place to find any record and run any action, from every page of an app.",
      "Recent items first while nothing is typed; a scope narrows what is searched, Tab moves through them; every action shows its own key.",
    ],
  },
  {
    slug: "reconciliation",
    group: "Workflows",
    name: "Reconciliation",
    icon: FileSearchIcon,
    description: "A bill checked against what arrived: the lines in a framed table with a totals foot, the invoice in a half-width aside; picking a line that differs finds it on the invoice.",
    file: "src/components/blocks/reconciliation.tsx",
    Block: ReconciliationBlock as ComponentType<BlockProps>,
    use: [
      "Bills against delivery notes, payouts against bookings, a statement against the ledger: anything checked line by line against a document.",
      "Each difference shows old beside new and is settled one at a time; the total stays in the attention ink until nothing is left to explain.",
    ],
  },
  {
    slug: "unsaved-changes",
    group: "Workflows",
    name: "Unsaved changes",
    icon: FormFieldsIcon,
    description: "A record's form with no Save button until something changes; then a bar at the foot of the panel counts the changes, lists them old beside new, and offers Reset and Save.",
    file: "src/components/blocks/unsaved-changes.tsx",
    Block: UnsavedChangesBlock as ComponentType<BlockProps>,
    states: [
      { value: "edited", label: "With changes" },
      { value: "saved", label: "Saved" },
    ],
    use: [
      "Long forms people edit in passing: a booking, a student, a school's details.",
      "Every change is listed before it is saved; changing a field back takes it off the list.",
    ],
  },
  {
    slug: "agent-approval",
    group: "Workflows",
    name: "Agent approval",
    icon: AiSparkleFilledIcon,
    description: "An assistant's proposals as cards: what it will do, how it got there in a folded trace, each value old beside new, then Approve, or Hold to Confirm when it cannot be undone.",
    file: "src/components/blocks/agent-approval.tsx",
    Block: AgentApprovalBlock as ComponentType<BlockProps>,
    states: [
      { value: "waiting", label: "Waiting" },
      { value: "decided", label: "Decided" },
    ],
    use: [
      "Any change an assistant prepares that a person signs off: moving lessons, refunds, messages to customers.",
      "Approve for what can be undone; Hold to Confirm for what cannot, and say so in the card.",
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
]

blocks.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))

export { blocks, blockGroups, getBlock }
export type { Block }
