import type { ComponentType } from "react"

import {
  BarChartIcon,
  BellIcon,
  BoldIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CircleAlertIcon,
  CircleUserIcon,
  ClockIcon,
  CopyIcon,
  DatePickerIcon,
  FileTextIcon,
  FilterLinesIcon,
  GaugeIcon,
  HeadphonesIcon,
  HistoryIcon,
  InboxIcon,
  ReceiptIcon,
  InfoIcon,
  LibraryIcon,
  LinkIcon,
  MailIcon,
  MenuSquareIcon,
  MessageIcon,
  MessageQuestionIcon,
  MusicIcon,
  MessagesIcon,
  MonitorIcon,
  MoonIcon,
  OctagonXIcon,
  PaletteIcon,
  PanelLeftIcon,
  PaperclipIcon,
  SearchIcon,
  SideSheetIcon,
  SliderHorizontalIcon,
  SlidersIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  TranscriptIcon,
  TreeViewIcon,
  TriangleAlertIcon,
  VolumeIcon,
  WavesIcon,
  type IconComponent,
} from "@/components/icons"
import {
  AccordionOpenIcon,
  ActionBarIcon,
  ActivityStripIcon,
  AlertDialogIcon,
  AlignCenterIcon,
  AlignLeftIcon,
  AnswerFieldIcon,
  AppShellIcon,
  BayWindowIcon,
  BeforeAfterIcon,
  BookShelfIcon,
  BrandIcon,
  BreadcrumbIcon,
  ButtonGroupIcon,
  ButtonIcon,
  CalendarRangeIcon,
  CallCardIcon,
  CardIcon,
  CarouselIcon,
  ChatQuestionIcon,
  ChatTestIcon,
  CheckboxCheckedIcon,
  CoastWalkIcon,
  CodeSquareIcon,
  ComboboxIcon,
  CommandIcon,
  CommandPaletteIcon,
  ConfirmPopoverIcon,
  ContextMenuIcon,
  ContextWindowIcon,
  CornerFoldIcon,
  CourseFrameIcon,
  CourseOutlineIcon,
  CropRatioIcon,
  CurvedWallIcon,
  DayLineIcon,
  DensityStripIcon,
  DiffIcon,
  DiscountCodeIcon,
  DrawerIcon,
  DrawnSquaresIcon,
  DropNoteIcon,
  DropdownIcon,
  DroppedPrintsIcon,
  ExamPartIcon,
  FallingPicturesIcon,
  FeatureShowsIcon,
  FeedLayoutIcon,
  FileUpIcon,
  FiveSunsIcon,
  FlashcardIcon,
  FloatingToolbarIcon,
  FolderStackIcon,
  FormFieldsIcon,
  FormsTableIcon,
  HalftoneIcon,
  HandFanIcon,
  HangingClothIcon,
  HeadingIcon,
  HighlighterIcon,
  HorizontalRuleIcon,
  InputGroupIcon,
  IntroCardIcon,
  InvoiceLinesIcon,
  JobTreeIcon,
  KeyValueIcon,
  KeyboardIcon,
  KeyframeIcon,
  KpiCardIcon,
  LabelPillIcon,
  LampTableIcon,
  LayoutCardsIcon,
  LayoutListIcon,
  LayoutSplitIcon,
  LetterNameIcon,
  LightboxIcon,
  LoaderCircleIcon,
  MediaSlotIcon,
  MegaphoneIcon,
  ModalIcon,
  GlassNavIcon,
  GlassTopIcon,
  NarratorIcon,
  NavigationMenuIcon,
  NumberFieldIcon,
  NumberFormatIcon,
  OpeningBarIcon,
  OrbIcon,
  OtpIcon,
  OverlayLayoutIcon,
  PageColumnIcon,
  PageDotsIcon,
  PageLinesIcon,
  PageStripIcon,
  PaperIcon,
  PaperSwallowIcon,
  PasswordFieldIcon,
  PeekCardIcon,
  PictureBallIcon,
  PictureQuestionsIcon,
  PictureRowIcon,
  PilcrowIcon,
  PopoverIcon,
  PriceBuilderIcon,
  PrismLightIcon,
  PromptComposerIcon,
  PulseIcon,
  QuickQuestionIcon,
  QuotaBarIcon,
  RadioDialIcon,
  RadioGroupIcon,
  ReaderIcon,
  RequiredFieldIcon,
  ResizableIcon,
  SandWordsIcon,
  ScrollAreaIcon,
  SectionReaderIcon,
  SegmentedControlIcon,
  SelectedRowIcon,
  SetupViewIcon,
  ShareDripIcon,
  SiteFillIcon,
  SkeletonLoaderIcon,
  SkyHeroIcon,
  SlideToConfirmIcon,
  SoakedQuotesIcon,
  SolutionStepsIcon,
  SortColumnIcon,
  SpendingLimitIcon,
  SphereIcon,
  SplitLayoutIcon,
  StatRowIcon,
  StatusDotIcon,
  StickerFootIcon,
  TableIcon,
  TabsIcon,
  TagInputIcon,
  TextCursorIcon,
  TextInputIcon,
  TextTruncateIcon,
  TextareaIcon,
  TimerIcon,
  ToastIcon,
  ToggleListIcon,
  ToggleOnIcon,
  TooltipIcon,
  TotalsIcon,
  TourIcon,
  VerticalTimelineIcon,
  WordCardIcon,
  WordTilesIcon,
  WorkPileIcon,
} from "@/components/site-icons"

import { cutRule, pickRule, textRule } from "./pick-rule"
import {
  ActivityStripDemo,
  CallCardDemo,
  DiscountCodeDemo,
  DropNoteDemo,
  JobTreeDemo,
  OpeningBarDemo,
  PageLinesDemo,
  PictureQuestionsDemo,
  PriceBuilderDemo,
  QuickQuestionDemo,
  SetupViewDemo,
  SiteFillDemo,
  SlideToConfirmDemo,
  SpendingLimitDemo,
} from "./demos/at-work"
import {
  BayWindowDemo,
  BookShelfDemo,
  CoastWalkDemo,
  CurvedWallDemo,
  DrawnSquaresDemo,
  DroppedPrintsDemo,
  FallingPicturesDemo,
  FeatureShowsDemo,
  FiveSunsDemo,
  FolderStackDemo,
  HandFanDemo,
  HangingClothDemo,
  LampTableDemo,
  LetterNameDemo,
  PaperSwallowDemo,
  PictureBallDemo,
  PictureRowDemo,
  RadioDialDemo,
  SandWordsDemo,
  ShareDripDemo,
  SkyHeroDemo,
  SoakedQuotesDemo,
  StickerFootDemo,
  WorkPileDemo,
} from "./demos/showpieces"
import { AccordionDemo } from "./demos/accordion"
import { ActionBarDemo } from "./demos/action-bar"
import { AlertDemo } from "./demos/alert"
import { AlertDialogDemo } from "./demos/alert-dialog"
import { AnimatedIconDemo } from "./demos/animated-icon"
import { AppShellDemo } from "./demos/app-shell"
import { AspectRatioDemo } from "./demos/aspect-ratio"
import { AttachmentDemo } from "./demos/attachment"
import { AvatarDemo } from "./demos/avatar"
import { BadgeDemo } from "./demos/badge"
import { BannerDemo } from "./demos/banner"
import { BrandMarkDemo } from "./demos/brand-mark"
import { BreadcrumbDemo } from "./demos/breadcrumb"
import { BubbleDemo } from "./demos/bubble"
import { ButtonDemo } from "./demos/button"
import { ButtonGroupDemo } from "./demos/button-group"
import { CalendarDemo } from "./demos/calendar"
import { CardDemo } from "./demos/card"
import { CarouselDemo } from "./demos/carousel"
import { ChartDemo } from "./demos/chart"
import { CheckboxDemo } from "./demos/checkbox"
import { CodeBlockDemo } from "./demos/code-block"
import { CollapsibleDemo } from "./demos/collapsible"
import { ComboboxDemo } from "./demos/combobox"
import { CommandDemo } from "./demos/command"
import { ConfirmPopoverDemo } from "./demos/confirm-popover"
import { ContextMenuDemo } from "./demos/context-menu"
import { ContextMeterDemo } from "./demos/context-meter"
import { CopyButtonDemo } from "./demos/copy-button"
import { DataTableDemo } from "./demos/data-table"
import { DatePickerDemo } from "./demos/date-picker"
import { DayLineDemo } from "./demos/day-line"
import { DensityStripDemo } from "./demos/density-strip"
import { PeriodPickerDemo } from "./demos/period-picker"
import { InvoiceDemo } from "./demos/invoice"
import { InvoiceLinesDemo } from "./demos/invoice-lines"
import { PaperDemo } from "./demos/paper"
import { TotalsDemo } from "./demos/totals"
import { SoundsDemo } from "./demos/sounds"
import { ThemeToggleDemo } from "./demos/theme-toggle"
import { GlassMarkDemo } from "./demos/glass-mark"
import { HalftoneFieldDemo } from "./demos/halftone-field"
import { DocumentViewerDemo } from "./demos/document-viewer"
import { DescriptionListDemo } from "./demos/description-list"
import { DialogDemo } from "./demos/dialog"
import { DiffDemo } from "./demos/diff"
import { DrawerDemo } from "./demos/drawer"
import { EmptyDemo } from "./demos/empty"
import { ErrorStateDemo } from "./demos/error-state"
import { FieldDemo } from "./demos/field"
import { FileUploadDemo } from "./demos/file-upload"
import { FilterBarDemo } from "./demos/filter-bar"
import { FormDemo } from "./demos/form"
import { HoverCardDemo } from "./demos/hover-card"
import { ImageCompareDemo } from "./demos/image-compare"
import { ScreenStageDemo } from "./demos/screen-stage"
import { MediaSlotDemo } from "./demos/media-slot"
import { BrandSphereDemo } from "./demos/brand-sphere"
import { PeekCardDemo } from "./demos/peek-card"
import { CornerFoldDemo, PageStripDemo } from "./demos/page-strip"
import { ReaderDemo } from "./demos/reader"
import { ActivityCalendarDemo, SplitLayoutDemo } from "./demos/split-layout"
import { InlineEditDemo } from "./demos/inline-edit"
import { InputDemo } from "./demos/input"
import { InputGroupDemo } from "./demos/input-group"
import { InputOtpDemo } from "./demos/input-otp"
import { ItemDemo } from "./demos/item"
import { KbdDemo } from "./demos/kbd"
import { LabelDemo } from "./demos/label"
import { LightboxDemo } from "./demos/lightbox"
import { LinkDemo } from "./demos/link"
import { MarkerDemo } from "./demos/marker"
import { MenuDemo } from "./demos/menu"
import { MessageDemo } from "./demos/message"
import { MessageScrollerDemo } from "./demos/message-scroller"
import { MeterDemo } from "./demos/meter"
import { NavItemDemo } from "./demos/nav-item"
import { NavigationMenuDemo } from "./demos/navigation-menu"
import { NumberFieldDemo } from "./demos/number-field"
import { PageColumnDemo } from "./demos/page-column"
import { PageHeaderDemo } from "./demos/page-header"
import { PaginationDemo } from "./demos/pagination"
import { PasswordInputDemo } from "./demos/password-input"
import { PopoverDemo } from "./demos/popover"
import { ProgressDemo } from "./demos/progress"
import { PromptBoxDemo } from "./demos/prompt-box"
import { RadioGroupDemo } from "./demos/radio-group"
import { RatingDemo } from "./demos/rating"
import { ResizableDemo } from "./demos/resizable"
import { RollingCounterDemo } from "./demos/rolling-counter"
import { ScrollAreaDemo } from "./demos/scroll-area"
import { SearchInputDemo } from "./demos/search-input"
import { SegmentedControlDemo } from "./demos/segmented-control"
import { SelectDemo } from "./demos/select"
import { SeparatorDemo } from "./demos/separator"
import { SheetDemo } from "./demos/sheet"
import { SidebarDemo } from "./demos/sidebar"
import { SkeletonDemo } from "./demos/skeleton"
import { SliderDemo } from "./demos/slider"
import { OrbDemo } from "./demos/orb"
import { GlassNavDemo } from "./demos/glass-nav"
import { GlassTopDemo } from "./demos/glass-top"
import { NarratorDemo } from "./demos/narrator"
import { ChatQuestionDemo, ChatTestDemo } from "./demos/chat-test"
import { PulseDemo } from "./demos/pulse"
import { SpinnerDemo } from "./demos/spinner"
import { StatCardDemo } from "./demos/stat-card"
import {
  CourseFrameDemo,
  CourseOutlineDemo,
  ExamPartDemo,
  AnswerFieldDemo,
  FlashcardDemo,
  ListenPlayerDemo,
  ReadAlongDemo,
  ReadAlongPlayerDemo,
  YourTurnDemo,
  WordTilesDemo,
  FormsTableDemo,
  IntroCardDemo,
  NoteDemo,
  QuestionDemo,
  SceneDemo,
  SectionReaderDemo,
  StatRowDemo,
  TimerDemo,
  WordCardDemo,
  WordListDemo,
} from "./demos/learning"
import { StatusDotDemo } from "./demos/status-dot"
import { StepperDemo } from "./demos/stepper"
import { SwitchDemo } from "./demos/switch"
import { TableDemo } from "./demos/table"
import { TabsDemo } from "./demos/tabs"
import { TagsInputDemo } from "./demos/tags-input"
import { TextDemo } from "./demos/text"
import { TextareaDemo } from "./demos/textarea"
import { TimePickerDemo } from "./demos/time-picker"
import { TimelineDemo } from "./demos/timeline"
import { ToastDemo } from "./demos/toast"
import { ToggleDemo } from "./demos/toggle"
import { ToggleGroupDemo } from "./demos/toggle-group"
import { ToolbarDemo } from "./demos/toolbar"
import { TooltipDemo } from "./demos/tooltip"
import { TourDemo } from "./demos/tour"
import { TraceDemo } from "./demos/trace"
import { TreeViewDemo } from "./demos/tree-view"
import { TruncateDemo } from "./demos/truncate"
import { InspectorDemo } from "./demos/inspector"
import { NotificationInboxDemo } from "./demos/notification-inbox"
import { InboxDemo } from "./demos/inbox"
import { ScheduleDemo } from "./demos/schedule"
import { ProseDemo } from "./demos/prose"
import { ShortcutSheetDemo } from "./demos/shortcut-sheet"
import { SwatchPickerDemo } from "./demos/swatch-picker"

// The filter's groups, in menu order.
const groups = ["Layout", "Navigation", "Actions", "Inputs", "Selection and Pickers", "Data and Display", "Media and Charts", "Overlays", "Feedback", "Conversation", "Ambient", "Showpieces"] as const

type Group = (typeof groups)[number]

// Each group's icon in the filter menu; All Types has its own.
const groupIcons: Record<Group | "all", IconComponent> = {
  all: LibraryIcon,
  Actions: ButtonIcon,
  Inputs: TextInputIcon,
  Overlays: PopoverIcon,
  Navigation: BreadcrumbIcon,
  "Selection and Pickers": DatePickerIcon,
  "Data and Display": LayoutCardsIcon,
  "Media and Charts": BarChartIcon,
  Ambient: WavesIcon,
  Showpieces: PictureBallIcon,
  Feedback: CircleAlertIcon,
  Conversation: MessagesIcon,
  Layout: LayoutSplitIcon,
}

type Piece = {
  slug: string
  name: string
  group: Group
  icon: IconComponent
  description: string
  Demo: ComponentType
  code: string
  use: string[]
}

// Alphabetical by name.
const pieces: Piece[] = [
  {
    slug: "accordion",
    name: "Accordion",
    group: "Data and Display",
    icon: AccordionOpenIcon,
    description: "A stack of headings that each open to show more text.",
    Demo: AccordionDemo,
    code: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

<Accordion defaultValue={["weather"]}>
  <AccordionItem value="weather">
    <AccordionTrigger>What happens on a weather hold?</AccordionTrigger>
    <AccordionContent>The lesson moves to the next free slot at the same school.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="release" disabled>
    <AccordionTrigger>When does Maré 2.4 ship?</AccordionTrigger>
    <AccordionContent>The tag is due Fri 4 Dec.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    use: [
      "Questions and answers, or long detail most people can skip.",
      "One open at a time by default. Add multiple when people compare sections.",
      "Use Tabs when the sections are views of the same thing, not a list to scan.",
    ],
  },
  {
    slug: "action-bar",
    name: "Action Bar",
    group: "Actions",
    icon: ActionBarIcon,
    description: "A bar that floats at the bottom of a list while rows are picked, with the count and their actions.",
    Demo: ActionBarDemo,
    code: `import { ActionBar } from "@/components/ui/action-bar"
import { Button } from "@/components/ui/button"
import { DropdownMenu } from "@/components/ui/dropdown-menu"

// The container is relative; the bar shows while count is above 0.
<div className="relative h-80">
  {/* rows with checkboxes */}
  <ActionBar count={picked.length} onClear={() => setPicked([])}>
    <Button variant="secondary">Reschedule</Button>
    <Button variant="ghost">Export</Button>
    <DropdownMenu>{/* More actions, Delete last */}</DropdownMenu>
  </ActionBar>
</div>`,
    use: [
      "Bulk actions on picked rows in a list or table, out of the way until something is picked.",
      "Close and Escape clear the selection. Send focus back to the list when it closes.",
      "Two or three actions at most; the rest go in its More menu.",
    ],
  },
  {
    slug: "activity-calendar",
    name: "Activity Calendar",
    group: "Data and Display",
    icon: CalendarCheckIcon,
    description: "Days of activity as a heat map of squares: weeks left to right, four levels and today ringed.",
    Demo: ActivityCalendarDemo,
    code: `import { ActivityCalendar } from "@/components/ui/activity-calendar"

// days: "2026-12-06" to a level, 1 to 4. Pass today from the server.
<ActivityCalendar
  days={days}
  today="2026-12-06"
  weeks={53}
  describe={(date, level) => \`\${date} · \${level} sessions\`}
  onDaySelect={(date) => openDay(date)}
  empty="Your calendar starts today. Each day in the water fills a square."
/>`,
    use: [
      "Left to right by default: one column per week, the week with today on the right, seven day rows with Mon, Wed and Fri named, month names along the top. A year (`weeks={53}`) of `12px` squares, `4px` apart, fits in `848px`; in less room the weeks scroll sideways and open on today.",
      "Each day is empty or one of four levels, from a faint brand to the full brand; today has a `2px` ring inside its square, and later days in the last week are left out. A Less to More legend sits under it; while no day has activity, the `empty` line takes its place. Words, weekdays and months are `labels`.",
      "`describe` makes days you can point at: a Tooltip on hover, keyboard focus and tap, Escape to close. The grid is one Tab stop; arrows move by day and week, Home and End along the row. Each day reads `describe`'s plain text, or `labels.day`. `onDaySelect` runs on click, Enter and Space. Days after today stay still.",
      "`from` and `until` show a fixed span instead of the last `weeks`, future days included: days outside the span are blank, days after today are quiet tiles that take no tooltip or focus, and arrows stop at today. `todayLook=\"dither\"` swaps today's ring for `2px` of `1px` checks in the brand and its faint level.",
      "`orientation=\"vertical\"` turns it on its side for a narrow column: seven day columns under their letters (`weekStart`), one row per week, `28px` squares. There, `align=\"days\"` centres the day columns under a title, with month names hanging to the left.",
    ],
  },
  {
    slug: "alert",
    name: "Alert",
    group: "Feedback",
    icon: TriangleAlertIcon,
    description: "A boxed message on the page, with an optional icon, title and action.",
    Demo: AlertDemo,
    code: `import { InfoIcon } from "@/components/icons"

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

<Alert>
  <InfoIcon />
  <AlertTitle>Maré 2.4 is in review</AlertTitle>
  <AlertDescription>The tag is due Fri 4 Dec.</AlertDescription>
  <AlertAction>
    <Button size="xs">Undo</Button>
  </AlertAction>
</Alert>

<Alert variant="destructive">
  <AlertTitle>Payout failed</AlertTitle>
</Alert>`,
    use: [
      "A message that belongs to the page and stays until the problem is gone.",
      "Destructive only for errors that block the work.",
      "Use a Toast for quick feedback after an action, and Alert Dialog when someone must decide.",
    ],
  },
  {
    slug: "alert-dialog",
    name: "Alert Dialog",
    group: "Overlays",
    icon: AlertDialogIcon,
    description: "A modal that asks for a yes or no before something important happens.",
    Demo: AlertDialogDemo,
    code: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>Delete booking</AlertDialogTrigger>
  <AlertDialogContent size="sm">
    <AlertDialogHeader>
      <AlertDialogTitle>Delete booking?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    use: [
      "Confirming actions that delete, publish or cannot be undone.",
      "It cannot be closed by clicking outside, so people must choose.",
      "Use Dialog when the modal holds a form or content instead of a decision.",
    ],
  },
  {
    slug: "animated-icon",
    name: "Animated Icon",
    group: "Media and Charts",
    icon: KeyframeIcon,
    description: "An icon whose parts move once when its control is hovered or focused.",
    Demo: AnimatedIconDemo,
    code: `import { AnimatedCopyCapture, AnimatedIcon } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"

<Button variant="ghost">
  <AnimatedIcon name="library" data-icon="inline-start" />
  Library
</Button>

<Button variant="ghost" size="icon" aria-label="Copy booking code">
  <AnimatedCopyCapture done={copied} />
</Button>`,
    use: [
      "Only where the rule on the Animated icons Motion page allows: header tabs, tiles as they wake, empty states after an action, result swaps.",
      "One gesture, once, 300ms to 400ms. Reduced motion shows the static icon.",
    ],
  },
  {
    slug: "answer-field",
    name: "Answer Field",
    group: "Inputs",
    icon: AnswerFieldIcon,
    description: "A typed answer with Check, marked kindly: right, almost (only the accents) or not quite, with the answer and why.",
    Demo: AnswerFieldDemo,
    code: `import { AnswerField, AnswerScene } from "@/components/ui/answer-field"

<AnswerScene
  scene="A friend on the sand asks what time it is. It is noon."
  line="Que horas são?"
  lang="pt-PT"
  onListen={play}
/>
<AnswerField
  answer="É meio-dia."
  accept={["É meio dia."]}
  lang="pt-PT"
  why="Meio-dia is noon."
  onResult={(mark) => score(mark)}
/>`,
    use: [
      "Put it inside an open Question. The field and Check are `48px` tall; once checked, a tinted box says right, almost or wrong and why. Case, spaces and end punctuation never count; any answer in accept is right.",
      "A miss only on accents is almost: the answer shows with the letters to fix underlined. markAnswer is exported for the app's own scoring.",
      "`mark` is your own marking in place of António's: it gets the answer given and the right one, and returns `right`, `almost` or `wrong`, with a `note` if you like. Word Tiles takes the same.",
      "Answer Scene sets up a reply: the scene in the learner's language, the line in a bubble with its own listen button.",
    ],
  },
  {
    slug: "app-shell",
    name: "App Shell",
    group: "Layout",
    icon: AppShellIcon,
    description: "An app's frame: a list of its pages, a bar with where you are and the page beside them, or a sidebar and one panel.",
    Demo: AppShellDemo,
    code: `import { AsteriskIcon, CircleUserIcon, DownloadIcon, MoonIcon, PlusIcon } from "@/components/icons"

import { AppShell, AppShellFigure } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { DayLine } from "@/components/ui/day-line"

// List: names down the left, a bar with where you are and the page's tools.
// A new group starts 20 under the last. Settings opens its pages under it,
// and an open record is a column beside the page.
<div className="h-svh">
  <AppShell
    look="list"
    brand={{ name: "Maré", logo: <AsteriskIcon />, href: "/" }}
    nav={[
      { label: "Overview", href: "/", group: "Today" },
      { label: "Bookings", href: "/bookings", group: "Today", active: true, count: "104" },
      { label: "Students", href: "/students", group: "People" },
    ]}
    settings={{ label: "Settings", href: "/settings", items: [{ label: "Team", href: "/settings/team" }] }}
    foot={[{ label: "António Ferreira", detail: "Head of Product", menu: <AccountMenu /> }]}
    stripActions={
      <>
        <Button variant="ghost" size="icon" aria-label="Export"><DownloadIcon /></Button>
        <Button>New booking</Button>
      </>
    }
    phoneLayout={{ action: { label: "New booking", icon: PlusIcon, onClick: newBooking } }}
    panel={{ open, onOpenChange: setOpen, title: "Marta Silva", children: <BookingDetails /> }}
  >
    <BookingsTable />
  </AppShell>
</div>

// The page an app opens on, on your own picture: a sheet over it on a phone,
// under it on a tablet, and left out on a desktop. Every row needs an icon.
<AppShell
  look="list"
  list={{ icons: true }}
  brand={{ name: "Maré", logo: <AsteriskIcon /> }}
  nav={nav}
  stage={{
    keep: true,
    picture: { src: "/clouds-day.webp", srcDark: "/clouds-night.webp" },
    children: (
      <AppShellFigure value="1.2 m" detail="Baleal, low tide 13:32">
        <DayLine label="Tide, low at 13:32" points={tide} />
      </AppShellFigure>
    ),
  }}
  phoneLayout={{ action: { label: "New booking", icon: PlusIcon, onClick: newBooking } }}
>
  <Today />
</AppShell>

// No icons, Settings pinned at the foot, Search opens
// Command over the nav. The panel scrolls, not the window.
<div className="h-svh">
  <AppShell
    brand={{ name: "Maré", logo: <AsteriskIcon /> }}
    nav={[
      { label: "Overview", href: "/" },
      { label: "Bookings", href: "/bookings", active: true, count: "104" },
    ]}
    settings={{ label: "Settings", href: "/settings" }}
    header={<BookingsTopRow />}
  >
    <BookingsTable />
  </AppShell>
</div>

// Strip options: a full mark, a table that starts under the top row, a
// docked panel beside the content, and the account at the sidebar's foot
// with the theme switch as an icon button at its end.
<AppShell
  brand={{ name: "Maré", mark: <MareLockup /> }}
  nav={nav}
  contentAlign="top"
  aside={{
    title: "Coach notes",
    control: <LanguageSwitch />,
    children: <CoachNotes />,
    foot: <AskTheCoach />,
  }}
  foot={[
    {
      label: "António Ferreira",
      icon: CircleUserIcon,
      menu: <AccountMenu />,
      action: { label: "Switch to Night", icon: MoonIcon, onClick: toggleTheme },
    },
  ]}
  header={<LessonTopRow />}
>
  <Lesson />
</AppShell>

// A real app: a section with pages (the tree opens it in place; folded,
// hovering its icon shows them), the theme switch at the strip's end,
// Settings and the account at the foot, the next step pinned at the foot of
// the panel, the scroll area for the page, the phone's dock, and the app's
// own words.
import { BookOpenIcon, HomeIcon, SettingsIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/ui/theme-toggle"

<AppShell
  id="mare-course"
  brand={{ name: "Maré", logo: <AsteriskIcon /> }}
  nav={[
    { label: "Today", icon: HomeIcon, href: "/" },
    {
      label: "Lessons",
      icon: BookOpenIcon,
      href: "/lessons",
      items: [
        { label: "Safety on the beach", href: "/lessons/safety" },
        { label: "Reading the waves", href: "/lessons/waves", active: true },
      ],
    },
  ]}
  stripEnd={<ThemeToggle />}
  foot={[
    { label: "Settings", icon: SettingsIcon, href: "/settings" },
    { label: "Rita Sousa", initials: "RS", href: "/profile" },
  ]}
  footer={<NextLesson />}
  scrollRef={scrollRef}
  phoneLayout={{ layout: "dock" }}
  labels={{ search: "Pesquisar", foldSidebar: "Recolher barra lateral" }}
  header={<LessonTopRow />}
>
  <Lesson />
</AppShell>`,
    use: [
      "`look=\"list\"`: names alone down the left (280px), a 57px bar along the top and the page beside them on one background. No fills or cards in the frame. The current page is in ink at 500, counts are in mono, and a new `group` starts 20px under the last. It is the look of this site. Apps on another look change only when they set it.",
      "List, the bar: where the page is (each step a link; `trail` sets it by hand), then `stripActions`: icon buttons with an `aria-label` and a tooltip, and one filled button last. `stripEnd` ends it.",
      "List, its rows: a row's own `items` open under it while the page is in it, 16px in, two levels at most. `settings` and any plain `foot` row are the last group. A `foot` row with a `menu` or a `detail` is the account, on two lines at the foot, its menu above it.",
      "List, folding: the button beside Search or Cmd+B takes the list away whole, and the button moves to the start of the bar. It stays open until someone folds it.",
      "List, in an app: `list={{ icons: true }}` puts each page's icon before its name. `views` is a menu after the page's name, for the same page seen another way (Members, Roles). A `foot` row takes a `face`.",
      "List, the page's title: the last name in the bar is the page's h1. A page that draws its own sets `list={{ heading: false }}`.",
      "List, a record: `panel` is a 360px column with a bar of its own, and the page gives it the room; under 1024px it fills the screen, with Back. `aside` stands the same way and stays.",
      "List in an app, with `list.icons` and an icon on every row, has a layout for each size. On a phone the page is a sheet on a sky. On a tablet it is one page, the width of the screen. From 1280px it is the named list, the bar and the page.",
      "On a phone and a tablet a bar of icons at the foot holds the first four pages, Menu, and `phoneLayout.action` as the round button, so put the four used most first and give each an icon that is clear without its name. Menu opens every page.",
      "`stage={{ picture: { src, srcDark } }}`: your own picture as the sky. `crop` says where it sits on a phone and a tablet. No picture gives the theme's plain sky, `--sky`.",
      "`stage.children` stands on the sky: an App Shell Figure, which is one large value, a line under it and room for a drawing (Day Line, a small Chart, faces). One figure per page, the thing people come to check.",
      "`stage.keep` leaves the picture and its figure over the page on a tablet too. Set it on one page, the one the app opens on; tables, calendars and records need the room there. A desktop has no picture, so say what the figure says on a line in the page.",
      "On a phone the sheet with a figure over it is pulled: drag it by its top, tap the grip or use the arrow keys. It rests at three heights.",
      "`phoneLayout.footer` pins a record's main button at the foot under 1280px. With a way back on the page it takes the bar's place, so Back and the button are all there is.",
      "`panel` covers the page on a phone and an upright tablet, with Back, and is a 360px column beside it from 1024px. `foot` pins its buttons, `control` puts one at its top, and `showTitle={false}` keeps the title for a screen reader.",
      "List without icons under 896px (1024px with `scroll=\"page\"`), or with `phoneLayout={{ layout: \"menu\" }}`: the bar is the brand and Menu, which opens the list over the whole screen with Search first and the account at the foot. The page starts with its name, its icon buttons and `phoneLayout.action`.",
      "Added to a phone's home screen: set `viewportFit: \"cover\"` in the app's viewport, and the bar and the page keep clear of the edges.",
      "List, more: `list={{ width: \"wide\" }}` is 380px from a 1280px window; `list.top`, `list.foot` and `list.content` put your own words over, under or in place of the rows. `scroll=\"page\"` scrolls the window instead of the page area, for a site.",
      "`look=\"strip\"`, the default: the sidebar sits on the page colour with no border; the panel on `--sheet` is the only surface. Nothing stacks inside it: sections sit on thin rules, tables keep their frame.",
      "Start a new screen from a starter block (List, Detail, Settings or Overview), not an empty shell. `npx antonio-ui add app-starter` brings the shell, Page Header and the agent skill.",
      "The panel pads 24px up to a 1680px window, 40px from there, 16px on a phone. `gutter=\"default\"` keeps 40px from 768px. Never add your own padding around the content.",
      "No boxes inside the panel: Card `look=\"section\"` for each part, a thin rule above its head, 32px between sections. A default Card in the panel is a box in a box.",
      "The top strip sits above the panel on the page colour: the mark over the sidebar; over the panel the fold button and the breadcrumb (from `breadcrumb`, else section then page; the panel never repeats it), Search 240px wide centred on the panel (Cmd+K), and `stripEnd` (a theme switch) at the end. The panel starts 12px below it, corner 6px.",
      "`onSearch` hands Search and Cmd+K to the app's own command palette (a CommandDialog whose open state it holds) instead of the built-in Go to list.",
      "The sidebar is a tree, 224px wide. A nav item with `items` is a section that opens in place, its pages indented 12px, one section open at a time. Once a page is current the other sections go quiet. The nav starts level with the panel's top, scrolls on its own and brings the current page into view.",
      "Fold: the fold button or Cmd+B folds to an icon rail, kept per shell id. A section's icon goes to its page; hovering it shows that section's pages beside it. Until the user chooses, it starts folded when staying open would leave the content under 1000px (aside counted): at 1512px a screen with a 360px aside folds and a settings page stays open; at 1920px everything stays open. `foldBelow` sets a fixed window width; `foldable={false}` keeps it open.",
      "Folded rows without an icon show their first letter, and every folded row names itself in a tooltip.",
      "Page Header's top row is pinned to the panel's top. Content scrolls under it, centred under it while shorter. `contentAlign=\"top\"` for tables and lists starts content right under the top row; forms and messages keep the default.",
      "`aside` docks a 360px panel beside the content, behind one thin rule: a head on the top row's line (a title, one control), a scrolling body, a pinned foot. Below 1024px it opens as a Sheet from an icon button in the top row, and on a phone with a `stage` it rises from the foot. It is a landmark named by its title, after the content in Tab order.",
      "`footer` pins the next step at the panel's foot. A line shows above it while content runs under it; the aside's foot does the same.",
      "`scrollRef` hands the page the panel's scroll area, for a page that scrolls itself (keeping a line centred while audio plays).",
      "`contentAlign=\"fill\"` gives a page that lays itself out the whole panel, edge to edge, with no padding and no shell scroll (a Paged Reader). `stripActions` puts the page's own actions in the top strip, `12px` apart, just before `stripEnd`; on a phone they stay in the strip before Search.",
      "`brand.mark`: an app's wordmark or lockup, as given, 28px tall at most. Folded or on a phone: the logo if given, else the mark clipped to a 28px square. `brand.href` links it home (through `linkComponent` when set), and it stays put when the sidebar folds. `brand.menu`: Context Menu items on right click or long press; a plain click still goes home. Name and logo are props; their colour comes from the brand layer.",
      "`foot`: rows for the sidebar's foot. Settings and the account in an app (initials on an Avatar, folded too), Credits on a site. A row with a menu opens it above. A row's action is one ghost icon button at its end, with its own Tab stop, labelled for what it does (\"Switch to Night\"). On a phone each row shows its icon only.",
      "Phone: the strip holds the mark, the menu, the page's name and Search; the menu opens the tree, the strip's end and the foot in a Sheet. `phoneLayout={{ layout: \"dock\" }}` puts the first four nav items and Menu in a bar at the foot. `phoneLayout.action` puts the page's one action in the top bar.",
      "`labels` sets every word the shell shows or reads out, English by default; `{title}` and `{name}` are filled in.",
      "Once per app, around every signed-in page.",
      "Right panel: details of one item beside its list. Esc closes it and focus returns to the row.",
      "Takeover: one focused task, like a form that needs the whole screen. Keep it short, with one main action.",
    ],
  },
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    group: "Layout",
    icon: CropRatioIcon,
    description: "A box that keeps a fixed width to height ratio at any size.",
    Demo: AspectRatioDemo,
    code: `import { AspectRatio } from "@/components/ui/aspect-ratio"

<div className="w-64">
  <AspectRatio ratio={16 / 9} className="rounded-lg bg-muted">
    <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
      Ericeira cover
    </div>
  </AspectRatio>
</div>`,
    use: [
      "Images, video and previews that must not jump while they load.",
      "Set the width on the parent. The height follows from the ratio.",
      "Use a plain div with a fixed height when the shape does not matter.",
    ],
  },
  {
    slug: "attachment",
    name: "Attachment",
    group: "Media and Charts",
    icon: PaperclipIcon,
    description: "A file tile with an icon, name, details and actions, in five upload states.",
    Demo: AttachmentDemo,
    code: `import { FileTextIcon, XIcon } from "@/components/icons"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"

<Attachment state="done">
  <AttachmentMedia>
    <FileTextIcon />
  </AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>mare-2.4-notes.pdf</AttachmentTitle>
    <AttachmentDescription>PDF, 240 KB</AttachmentDescription>
  </AttachmentContent>
  <AttachmentActions>
    <AttachmentAction aria-label="Remove mare-2.4-notes.pdf">
      <XIcon />
    </AttachmentAction>
  </AttachmentActions>
</Attachment>`,
    use: [
      "Files someone has added or is uploading, in a form or a message.",
      "Set state to idle, uploading, processing, error or done so people see progress.",
      "Group several in AttachmentGroup. Use Item for list rows that are not files.",
    ],
  },
  {
    slug: "avatar",
    name: "Avatar",
    group: "Data and Display",
    icon: CircleUserIcon,
    description: "A round picture or initials that stand for a person.",
    Demo: AvatarDemo,
    code: `import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"

<Avatar size="lg">
  <AvatarFallback>TA</AvatarFallback>
  <AvatarBadge />
</Avatar>

<AvatarGroup>
  <Avatar>
    <AvatarFallback>TA</AvatarFallback>
  </Avatar>
  <AvatarGroupCount>+3</AvatarGroupCount>
</AvatarGroup>`,
    use: [
      "Next to a name in lists, comments and the account menu.",
      "Always give a fallback with initials, shown while the image loads or when there is none.",
      "Badge for status, like online. Group with a count when space is tight.",
      "Four sizes: `sm` 24px, the default 32px, `lg` 40px, and `xl` 64px at the top of a record.",
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    group: "Data and Display",
    icon: LabelPillIcon,
    description: "A short status or label next to something else.",
    Demo: BadgeDemo,
    code: `import { Badge } from "@/components/ui/badge"

<Badge>Confirmed</Badge>
<Badge variant="destructive">Failed</Badge>`,
    use: [
      "look=\"status\" with tone success, warning or destructive marks a booking's state: the Level tag's shape on the tone at 10%, the text in its ink. tone neutral is the quiet grey, for a settled state that asks nothing (Refunded, Waitlist).",
      "One or two words of status in a row, card or title.",
      "Destructive only for states that need attention.",
      "Never as a button. Badges do not do anything when clicked.",
    ],
  },
  {
    slug: "banner",
    name: "Banner",
    group: "Feedback",
    icon: MegaphoneIcon,
    description: "A full width notice across a page, with an optional action and a dismiss button.",
    Demo: BannerDemo,
    code: `import { Banner, BannerAction, BannerText } from "@/components/ui/banner"

<Banner tone="info">
  <BannerText><strong>Maré 2.4</strong> is in review. The tag is due Fri 4 Dec.</BannerText>
  <BannerAction>Open release</BannerAction>
</Banner>

<Banner tone="warning" onDismiss={() => setShown(false)}>
  <BannerText>Swell over 3 m in Nazaré on Sat 5 Dec.</BannerText>
  <BannerAction>View lessons</BannerAction>
</Banner>`,
    use: [
      "News about the whole page or app that holds for a while, like a review or a limit.",
      "The tone colours the icon only. One banner at a time.",
      "For a message about one part of the page use Alert; for feedback after an action use Toast.",
    ],
  },
  {
    slug: "brand-mark",
    name: "Brand Mark",
    group: "Ambient",
    icon: BrandIcon,
    description: "An app's logo on a Primary square in the brand colour. 32px, or 40px on a standalone screen.",
    Demo: BrandMarkDemo,
    code: `import { WavesIcon } from "@/components/icons"
import { BrandMark } from "@/components/ui/brand-mark"

<BrandMark>
  <WavesIcon />
</BrandMark>

<BrandMark size="lg" role="img" aria-label="Maré">
  <WavesIcon />
</BrandMark>`,
    use: [
      "The app's logo wherever it shows: App Shell's brand row, the top of Sign in.",
      "Its colour is Primary, which an app sets in brand.css. Never colour the logo by hand.",
      "Beside the app's name it is decoration; alone, give it role img and the app's name as its label.",
    ],
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    group: "Navigation",
    icon: BreadcrumbIcon,
    description: "A trail of links that shows where a page sits and how to go back up.",
    Demo: BreadcrumbDemo,
    code: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSection,
  BreadcrumbSeparator,
  BreadcrumbSwitcher,
} from "@/components/ui/breadcrumb"
import { AppShell } from "@/components/ui/app-shell"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Maré</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/schools">Schools</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Ericeira</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

// An app page's trail, in App Shell's top strip: the section, then its views in a switcher.
<AppShell
  breadcrumb={
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbSection>Bookings</BreadcrumbSection>
        <BreadcrumbSwitcher label="Overview">
          <DropdownMenuRadioGroup value={view} onValueChange={setView}>
            <DropdownMenuRadioItem value="overview" closeOnClick>Overview</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="upcoming" closeOnClick>Upcoming</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </BreadcrumbSwitcher>
      </BreadcrumbList>
    </Breadcrumb>
  }
/>`,
    use: [
      "Pages three or more levels deep, at the top of the content.",
      "The last item is the current page and is not a link.",
      "Collapse the middle with an ellipsis when the trail is long. Use Tabs for moving between siblings.",
      "In an app, the trail goes in App Shell's breadcrumb, in the top strip, never in the panel: Breadcrumb Section for each level, then Breadcrumb Switcher listing the views, the current one checked.",
    ],
  },
  {
    slug: "bubble",
    name: "Bubble",
    group: "Conversation",
    icon: MessageIcon,
    description: "A chat message bubble in seven kinds, aligned to either side.",
    Demo: BubbleDemo,
    code: `import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"

<BubbleGroup>
  <Bubble variant="secondary">
    <BubbleContent>Is the Ericeira schedule ready?</BubbleContent>
  </Bubble>
  <Bubble align="end">
    <BubbleContent>Yes. All three lesson kinds are in.</BubbleContent>
  </Bubble>
</BubbleGroup>`,
    use: [
      "Conversations: the person writing on the end side, replies on the start side.",
      "Ghost for long replies that read like a page. Destructive for failed messages.",
      "Group messages sent in a row. Use Card or Alert for content that is not a conversation.",
    ],
  },
  {
    slug: "button",
    name: "Button",
    group: "Actions",
    icon: ButtonIcon,
    description: "Starts an action. Five kinds, four sizes (20px to 32px), a chip, an icon only form and a working state.",
    Demo: ButtonDemo,
    code: `import { EyeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost" size="icon" aria-label="View">
  <EyeIcon />
</Button>`,
    use: [
      "Primary for the one main action on a screen. One per view.",
      "Secondary or Outline for everything else, like Cancel.",
      "Ghost inside rows, title pills and toolbars, where a fill would be loud.",
      "Destructive only for actions that delete or cannot be undone.",
      "`busy` while what it started is running: dots at the same width, focus kept, more presses and submits ignored. Keep the label as it was, never a second one like Saving.",
      "`size=\"face\"` is round and 44px across, for an Avatar that opens something.",
      "Under a finger it is 44px tall. The small sizes and icon buttons keep their size and answer in a 44px area.",
    ],
  },
  {
    slug: "button-group",
    name: "Button Group",
    group: "Actions",
    icon: ButtonGroupIcon,
    description: "Buttons joined into one control, side by side or stacked.",
    Demo: ButtonGroupDemo,
    code: `import { ChevronDownIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

<ButtonGroup>
  <Button variant="outline">Publish</Button>
  <Button variant="outline" size="icon" aria-label="More publish options">
    <ChevronDownIcon />
  </Button>
</ButtonGroup>

<ButtonGroup>
  <ButtonGroupText>€</ButtonGroupText>
  <Input aria-label="Refund amount" defaultValue="45.00" />
  <Button variant="outline">Refund</Button>
</ButtonGroup>`,
    use: [
      "Related actions that belong together, like a split button or pagination.",
      "Can join an input with a button or a text label.",
      "Use Toggle Group when the buttons pick a value that stays on, like Day or Night.",
    ],
  },
  {
    slug: "calendar",
    name: "Calendar",
    group: "Selection and Pickers",
    icon: CalendarIcon,
    description: "A month grid for picking one date or a range of dates.",
    Demo: CalendarDemo,
    code: `"use client"

import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 4))

<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  disabled={{ dayOfWeek: [0, 6] }}
/>`,
    use: [
      "Picking a date when seeing the week and month helps, like a release day.",
      "Range mode picks a start and an end. Disabled days cannot be chosen.",
      "Put it in a Popover behind a Button for a compact date picker. Use an Input for dates people already know, like a birthday.",
    ],
  },
  {
    slug: "card",
    name: "Card",
    group: "Layout",
    icon: CardIcon,
    description: "A surface for one thing with a title: default, plain, section or paper, with slots for an icon, media, an action and a footer.",
    Demo: CardDemo,
    code: `import { WavesIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardMedia,
  CardTitle,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Maré 2.4</CardTitle>
    <CardAction>{/* a Ghost icon button */}</CardAction>
  </CardHeader>
  <CardContent>Tag due Fri 4 Dec.</CardContent>
  <CardFooter>
    <Button variant="secondary">Cancel</Button>
    <Button>Export</Button>
  </CardFooter>
</Card>

// Plain: a card that only tells, with an icon and a picture on top.
<Card look="plain">
  <CardMedia>
    {/* the picture, full width, about 112 tall */}
  </CardMedia>
  <CardHeader>
    <CardIcon>
      <WavesIcon />
    </CardIcon>
    <CardTitle>Ericeira, Saturday</CardTitle>
    <CardDescription>Swell 1.2 m, offshore</CardDescription>
  </CardHeader>
</Card>

// In an app's panel or a dialog the same Card is a section, no box.
// Box: keeps its box there.
<Card look="box">{/* header and content */}</Card>

// Paper: a page in a preview.
<Card look="paper">{/* the page */}</Card>

// Selectable: a record in a grid of cards.
<Card selected={picked} onSelect={pick} onOpen={open}>{/* header */}</Card>`,
    use: [
      "Where it sits decides. On a page or a site a card is a box. In App Shell's panel, a dialog, a sheet, another card, Reading Column or Focused Column it is a section: no box, its title a step larger, on a thin rule where the surface uses them.",
      "Looks, by job. default: answers its surface, as above. box: keeps the box anywhere. plain: a card that only tells, like a feature or a plan in a grid, with no box at all: no border, no fill, no padding. section: a part of an app panel, no box, a thin rule above the head, so sections never stack surfaces. paper: a page in a preview, on the popover surface with the paper shadow.",
      "Leave look out inside App Shell's panel: the panel is already the one surface. A card people choose or open keeps its box there, with a hairline at Night.",
      "Slots do the rest: CardIcon, in the header, is a muted tile at its end that marks what kind of thing the card is. CardMedia, first in the card, puts a picture inside its padding. CardAction is for the card itself, like a more menu. CardFooter holds its buttons.",
      "Footer actions sit at the end, Secondary before Primary. Text buttons share the row, an icon button keeps its square.",
      "onSelect and onOpen make it selectable, a record in a grid of cards: a click selects, a double click or Enter opens. selected marks the chosen one.",
      "One padding, 20px on every side, and the same step between media, header, content and footer, so everything starts on one left edge.",
      "Until its picture covers it, CardMedia shows the muted fill, with any icon inside in the muted text colour.",
    ],
  },
  {
    slug: "carousel",
    name: "Carousel",
    group: "Media and Charts",
    icon: CarouselIcon,
    description: "A row of slides people move through with arrows, swipe or the arrow keys.",
    Demo: CarouselDemo,
    code: `import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

<Carousel className="w-full max-w-xs">
  <CarouselContent>
    <CarouselItem>
      <div className="p-1">
        <Card><CardHeader><CardTitle>Ericeira</CardTitle></CardHeader></Card>
      </div>
    </CarouselItem>
    <CarouselItem>
      <div className="p-1">
        <Card><CardHeader><CardTitle>Baleal</CardTitle></CardHeader></Card>
      </div>
    </CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    use: [
      "A set of similar items where seeing one or a few at a time is enough, like featured schools.",
      "Wrap each slide's content in 4px of padding so card edges stay inside the clip.",
      "Anything people must compare or must not miss belongs in a grid or a Table instead.",
      "Use Tabs when the slides are different views of the same thing.",
    ],
  },
  {
    slug: "chart",
    name: "Chart",
    group: "Media and Charts",
    icon: BarChartIcon,
    description: "Bar, line, area, strip and other charts, coloured by the chart tokens.",
    Demo: ChartDemo,
    code: `import { AreaChart, Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartArea,
  ChartBar,
  ChartContainer,
  ChartMatrix,
  ChartStrip,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const config = {
  beginner: { label: "Beginner", color: "var(--chart-1)" },
} satisfies ChartConfig

<ChartContainer config={config} className="h-64 w-full">
  <BarChart data={[{ month: "Nov", beginner: 88 }]}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Bar dataKey="beginner" fill="var(--color-beginner)" radius={4} />
  </BarChart>
</ChartContainer>

// The matrix type: a column of squares per period, the chosen ones in ink,
// a card resting on the last column with data.
<ChartMatrix
  summary="Lesson takings by week"
  formatValue={(value) => \`€\${value / 1000}k\`}
  columns={[
    { key: "2026-11-02", label: "Nov", value: 3340, selected: true, title: "Week of 2 Nov", amount: "€3,340" },
    { key: "2026-11-09", label: "Nov", value: null, selected: true, title: "Week of 9 Nov", amount: "No data" },
  ]}
/>

// Area: a line over a 12% fill. Stack series with one stackId.
<ChartContainer config={config} className="h-64 w-full">
  <AreaChart data={weeks}>
    <XAxis dataKey="week" tickLine={false} axisLine={false} />
    <ChartArea dataKey="ios" stackId="bookings" />
    <ChartArea dataKey="web" stackId="bookings" />
  </AreaChart>
</ChartContainer>

// Stacked bars: one stackId, square corners on every segment but the top.
<ChartContainer config={config} className="h-64 w-full">
  <BarChart data={months}>
    <ChartBar dataKey="lessons" stackId="takings" fill="var(--color-lessons)" corners="none" />
    <ChartBar dataKey="shop" stackId="takings" fill="var(--color-shop)" />
  </BarChart>
</ChartContainer>

// The strip type: a whole split into its parts on one bar, a legend under it.
<ChartStrip
  summary="November's 412 bookings by source"
  parts={[
    { key: "app", label: "Maré app", value: 198 },
    { key: "web", label: "Website", value: 121 },
    { key: "held", label: "Held for weather", value: 9, token: "cobalt" },
  ]}
/>`,
    use: [
      "Title a chart with what it shows (\"Saturdays bring in a third of the money\") and light only the bars that say it: `highlight` takes one place or several.",
      "ChartHeatmap, the heatmap type: a year by week or a week by hour, one ink at five steps, a tooltip on every square and a summary for screen readers.",
      "ChartMatrix, the matrix type: an amount per week or month as whole squares, the chosen period in ink, losses under a zero line, a card on the column people point at.",
      "ChartStrip, the strip type: a whole split into its parts on one bar, with each part's amount and share under it. For parts of one total; for parts over time, stacked bars.",
      "ChartArea for a total over time, stacked with one stackId when its parts matter. ChartBar with a stackId for parts per month, corners=\"none\" on every segment but the top.",
      "Bars to compare amounts across categories or months. Lines to show a trend over time.",
      "One or two numbers read better as plain text or a Card than as a chart.",
      "Always give the container a height, or it renders empty.",
      "Nothing draws in when the page loads: give each bar or line isAnimationActive={useChartAnimation(data)}, so it moves only when its data changes, and never with reduced motion.",
    ],
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    group: "Selection and Pickers",
    icon: CheckboxCheckedIcon,
    description: "Turns one option on or off in a list or form.",
    Demo: CheckboxDemo,
    code: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Checkbox id="wetsuit" defaultChecked />
  <Label htmlFor="wetsuit">Include wetsuit hire</Label>
</div>`,
    use: [
      "Choices that are saved later, with the rest of a form.",
      "Picking several rows in a Table.",
      "`look=\"round\"` for a list of things to do, ticked off as they are done.",
      "For a setting that applies straight away, use a Switch.",
    ],
  },
  {
    slug: "code-block",
    name: "Code Block",
    group: "Data and Display",
    icon: CodeSquareIcon,
    description: "A box for showing code, with an optional title, copy button, line numbers and highlighting.",
    Demo: CodeBlockDemo,
    code: `import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"

<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle>Terminal</CodeBlockTitle>
    <CodeBlockActions>
      <CodeBlockCopyButton value="mare release 2.4 --tag" />
    </CodeBlockActions>
  </CodeBlockHeader>
  <CodeBlockContent>mare release 2.4 --tag</CodeBlockContent>
</CodeBlock>`,
    use: [
      textRule,
      "Code, commands or logs someone will read or copy.",
      "Add the useHighlightedCode hook for syntax colours, and the line variants for diffs.",
      "Destructive for error output. A token name inside a sentence needs Kbd or plain text, not a block.",
    ],
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    group: "Layout",
    icon: ToggleListIcon,
    description: "A section people can open and close to show or hide extra content.",
    Demo: CollapsibleDemo,
    code: `import { ChevronsUpDownIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

<Collapsible>
  <p>Maré 2.4, 4 changes in review</p>
  <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />}>
    <ChevronsUpDownIcon />
  </CollapsibleTrigger>
  <CollapsibleContent>Weather holds, Tide times on lessons, School payouts</CollapsibleContent>
</Collapsible>`,
    use: [
      "One block of secondary detail that most people can skip.",
      "Use Accordion when there are several sections in a stack.",
      "Use Tabs when people switch between views instead of expanding one.",
    ],
  },
  {
    slug: "combobox",
    name: "Combobox",
    group: "Selection and Pickers",
    icon: ComboboxIcon,
    description: "A text field that filters a list as people type, for picking one or several options.",
    Demo: ComboboxDemo,
    code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

<Combobox items={["Baleal", "Ericeira", "Sagres"]}>
  <ComboboxInput placeholder="Find a school" />
  <ComboboxContent>
    <ComboboxEmpty>No schools found.</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
    use: [
      pickRule,
      "Choosing from a long list where typing is faster than scrolling.",
      "Use the chips version when several picks are allowed.",
      "Under about ten fixed options, Select is simpler.",
    ],
  },
  {
    slug: "command",
    name: "Command",
    group: "Navigation",
    icon: CommandPaletteIcon,
    description: "A searchable list of commands and destinations, shown inline or in a dialog.",
    Demo: CommandDemo,
    code: `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

<Command>
  <CommandInput placeholder="Search bookings, schools and actions" />
  <CommandList>
    <CommandEmpty>Nothing matches that.</CommandEmpty>
    <CommandGroup heading="Go to">
      <CommandItem>Bookings</CommandItem>
      <CommandItem>Schools</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    use: [
      "A keyboard first menu that jumps to pages or runs actions.",
      "Wrap it in CommandDialog for a palette opened from a button or a shortcut. On a phone it comes up from the bottom edge, with the results above the keyboard.",
      "Use Combobox when people are picking a value for a form field.",
      "CommandDetail puts a quiet line at an item's end (a booking's time, \"Page\"); CommandShortcut is for keys only. CommandFooter, last in Command, lists the keys that work in a palette as Kbd hints.",
    ],
  },
  {
    slug: "confirm-popover",
    name: "Confirm Popover",
    group: "Overlays",
    icon: ConfirmPopoverIcon,
    description: "A small ask next to a delete button, with Cancel and a destructive button. Focus starts on Cancel.",
    Demo: ConfirmPopoverDemo,
    code: `import { TrashIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  ConfirmPopover,
  ConfirmPopoverContent,
  ConfirmPopoverTrigger,
} from "@/components/ui/confirm-popover"

<ConfirmPopover>
  <ConfirmPopoverTrigger render={<Button variant="ghost" size="icon" aria-label="Delete WINTER26" />}>
    <TrashIcon />
  </ConfirmPopoverTrigger>
  <ConfirmPopoverContent
    align="end"
    title="Delete WINTER26?"
    description="Bookings that used it keep their price."
    onConfirm={remove}
  />
</ConfirmPopover>`,
    use: [
      "Deleting one small thing from a row, where a whole dialog is too much.",
      "Focus starts on Cancel, so a stray Enter never deletes.",
      "For something large or that cannot be undone, use Alert Dialog.",
    ],
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    group: "Overlays",
    icon: ContextMenuIcon,
    description: "A menu that opens on right click or long press over an area.",
    Demo: ContextMenuDemo,
    code: `import { CopyIcon, PencilIcon, TrashIcon } from "@/components/icons"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Kbd } from "@/components/ui/kbd"

<ContextMenu>
  <ContextMenuTrigger>Tomás Amaro, Private lesson</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      <PencilIcon />
      Reschedule
      <ContextMenuShortcut>
        <Kbd>⌘</Kbd>
        <Kbd>R</Kbd>
      </ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem>
      <CopyIcon />
      Duplicate
      <ContextMenuShortcut>
        <Kbd>⌘</Kbd>
        <Kbd>D</Kbd>
      </ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">
      <TrashIcon />
      Delete
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    use: [
      "Shortcuts on an object, like a booking or a row, for people who expect right click.",
      "Nothing should live only here, because many people never right click.",
      "Put the same actions in a Menu on a visible button.",
    ],
  },
  {
    slug: "context-meter",
    name: "Context Meter",
    group: "Conversation",
    icon: ContextWindowIcon,
    description: "How full an AI model's context window is, split into what fills it, with a compact ring for toolbars.",
    Demo: ContextMeterDemo,
    code: `import { ContextMeter, ContextMeterRing } from "@/components/ui/context-meter"

const segments = [
  { label: "System", value: 12_000 },
  { label: "Files", value: 31_000 },
  { label: "History", value: 41_000 },
]

<ContextMeter segments={segments} total={200_000} warning={150_000} danger={180_000} />
<ContextMeterRing segments={segments} total={200_000} warning={150_000} danger={180_000} />`,
    use: [
      "Showing how much room an agent session has left, and what is taking it.",
      "Set warning and danger as for Meter: the steps turn tone as it fills. Free is the empty track.",
      "Use the ring where space is tight; its tooltip carries the breakdown. For other quotas, use Meter.",
    ],
  },
  {
    slug: "copy-button",
    name: "Copy Button",
    group: "Actions",
    icon: CopyIcon,
    description: "Copies a value and shows the copied icon for 1.5s. Snippet: a one-line command with copy.",
    Demo: CopyButtonDemo,
    code: `import { CopyButton, Snippet } from "@/components/ui/copy-button"

<CopyButton value="MR-2054" label="Copy booking ref" />
<CopyButton value="/schools/ericeira" label="Copy link" showLabel variant="outline" />

<Snippet command="mare release 2.4 --tag" />`,
    use: [
      "Ids, tokens, links and commands people paste somewhere else.",
      "Icon only needs a label for screen readers. The copied icon, a square inside capture corners, shows for 1.5 seconds.",
      "Snippet for one command. Longer code goes in a Code Block.",
    ],
  },
  {
    slug: "corner-fold",
    name: "Corner Fold",
    group: "Actions",
    icon: CornerFoldIcon,
    description: "A dog-ear on a page's outer top corner that marks the page, as folding a paper page does; its small filled mark goes in menus and thumbnails.",
    Demo: CornerFoldDemo,
    code: `import { CornerFold, CornerFoldMark } from "@/components/ui/corner-fold"

// Inside a page card (position relative). side="left" on a left-hand page.
<CornerFold
  side="right"
  folded={marked}
  onFoldedChange={setMarked}
  label={{ fold: "Fold the corner of page 9", unfold: "Unfold the corner of page 9" }}
  tooltip="Fold the corner"
  shortcut="d"
/>

// The mark on its own, 12px unless sized.
<CornerFoldMark />`,
    use: [
      "Open it is a quiet `16px` corner that grows to `20px` on hover and focus. Folded it is a `36px` flap in the faint brand, and the cut corner shows `--corner-fold-backdrop` (the surface behind the page).",
      "A real toggle: `aria-pressed`, a `44px` hit area and a label that names the page. Give `shortcut` to one fold at a time; in a spread, the right-hand page.",
      "Keep top-row controls out from under it. Use `CornerFoldMark` wherever a marked page is listed.",
    ],
  },
  {
    slug: "course-frame",
    name: "Course Frame",
    group: "Layout",
    icon: CourseFrameIcon,
    description: "The frame of a course's screens: a quiet top row, or the same content in App Shell's sidebar look, with an optional Toolbar at the foot.",
    Demo: CourseFrameDemo,
    code: `import { CourseFrame } from "@/components/ui/course-frame"

<CourseFrame back={{ label: "Chapter 3", href: "/chapters/3" }} tools={<SearchButton />}>
  <Lesson />
</CourseFrame>

// The same content with a sidebar.
<CourseFrame sidebar={{ brand, nav, settings, trail: "Lessons / Chapter 3" }}>
  <Lesson />
</CourseFrame>`,
    use: [
      "Without a sidebar the page has only a top row `56px` tall: back on the left (or the app's `brand` on a home screen), the tools and the theme on the right, every button `36px`. The column is `680px` (`width=\"text\"`), `768px` (`\"wide\"`) or `480px` (`\"narrow\"`), `20px` from the edges on a phone and `32px` from `768px`.",
      "`rail` puts a column `200px` wide beside the text from `1024px`: Section Reader Contents, a course's places.",
      "`sidebar` puts the same content in App Shell's sidebar look, the trail in the panel's top row, the tools at its end from `768px` (on a phone the shell's own row holds them).",
      "CourseHeading sets a screen's title on the book scale (`44px`), or at `36px` with `size=\"task\"` for practice and exams. A task's actions sit in its sticky row or at its end, not in a toolbar."
    ],
  },
  {
    slug: "course-outline",
    name: "Course Outline",
    group: "Navigation",
    icon: CourseOutlineIcon,
    description: "The lessons of a chapter or the chapters of a course in order, with what is done, what is next and how far the current one is.",
    Demo: CourseOutlineDemo,
    code: `import { Button } from "@/components/ui/button"
import { CourseOutline } from "@/components/ui/course-outline"

<CourseOutline
  items={[
    { id: "3.1", number: "3.1", title: "What a wave is", meta: "10 min", status: "done" },
    { id: "3.2", number: "3.2", title: "Where the peak breaks", status: "current", progress: 40, end: <Button size="sm">Continue</Button> },
  ]}
/>`,
    use: [
      "Rows are `64px` tall with the title at `17px`. Done rows carry a filled disc; the current one has its number in the brand and your action; a locked row is dimmed and says Locked unless `end` says more.",
      "`look=\"route\"` is the parts of one chapter as stops on a line. `fold` closes them behind one row that says where you are; with `until: \"md\"` they stand open from `768px`.",
      "For steps that must be done in order, with numbers on a line, use Stepper."
    ],
  },
  {
    slug: "data-table",
    name: "Data Table",
    group: "Data and Display",
    icon: SortColumnIcon,
    description: "A Table that sorts, filters, resizes, reorders and hides columns, selects rows and pages.",
    Demo: DataTableDemo,
    code: `import { DataTable, createDataTableColumns, dataTableSelectColumn } from "@/components/ui/data-table"
import { Empty } from "@/components/ui/empty"

type Booking = { id: string; student: string; date: string; status: string; amount: number }

const helper = createDataTableColumns<Booking>()

const columns = helper.columns([
  dataTableSelectColumn<Booking>(),
  helper.accessor("student", { header: "Student", meta: { kind: "person" } }),
  helper.accessor("date", { header: "Date", meta: { kind: "date" } }),
  helper.accessor("status", { header: "Status", meta: { kind: "status" } }),
  helper.accessor("amount", {
    header: "Amount",
    meta: { kind: "number", align: "end" },
    cell: ({ getValue }) => <div className="text-right tabular-nums">{euros.format(getValue())}</div>,
  }),
])

// Every header opens a menu (sort, filter, move, hide), drags to reorder
// and resizes from its edge. The id keeps widths, order and hidden columns.
<DataTable
  id="mare-bookings"
  columns={columns}
  data={bookings}
  getRowId={(booking) => booking.id}
  filterColumn="student"
  filterPlaceholder="Filter students"
  empty={<Empty>{/* No booking matches */}</Empty>}
/>

// While the first rows load, and when they fail to: Try again works while
// loading is set.
<DataTable columns={columns} data={rows} loading={loading} error={failed} onRetry={load} />

// A small icon for each column's kind in the header row.
<DataTable columns={columns} data={bookings} headerIcons />

// Rows in folding groups, on the rows' own grid. groupBy names each row's
// group; groups give the order, the label, a quiet detail, content for the
// groupEndColumn's cell and which start open. The column titles hide while
// every group is folded; currentRowId marks the row people are at now.
<DataTable
  columns={lessonColumns}
  data={lessons}
  getRowId={(lesson) => lesson.id}
  toolbar="none"
  groupBy={(lesson) => lesson.week}
  groups={[
    { id: "w1", label: "Week 1, white water", detail: "Lessons 1 to 4", end: "4 of 4" },
    { id: "w2", label: "Week 2, standing up", detail: "Lessons 5 to 8", end: "1 of 4", defaultOpen: true },
    { id: "w3", label: "Week 3, green waves", detail: "Lessons 9 to 11", end: "0 of 3" },
  ]}
  groupEndColumn="passed"
  hideHeaderWhenFolded
  currentRowId="l6"
/>

// A totals foot under the rows: each line's label, and its values by
// column id under their columns. It follows the columns as they move.
<DataTable
  columns={columns}
  data={bookings}
  pagination={false}
  totals={[
    { kind: "subtotal", label: "Weather hold", values: { amount: "€55.00" } },
    { kind: "total", label: "This week, 5 lessons", values: { amount: "€365.00" } },
  ]}
/>

// A wide table that opens on the columns the job needs; the rest wait in Columns.
// A long text column with meta: { truncate: true } gives way to the figures.
<DataTable columns={columns} data={bookings} defaultHidden={["school", "instructor"]} />

// Every word it shows or reads out, through labels.
<DataTable columns={columns} data={bookings} labels={{ columns: "Colunas", page: "Página {page} de {pages}" }} />`,
    use: [
      "On a phone each row becomes a list item (`phoneRow`): `title`, `description`, `end`, and `media` for a face or a picture before them.",
      "Records people sort, filter, pick and act on in bulk, more than one page long.",
      "Drag a header edge to resize, double click it to fit, or focus it and use the arrow keys. Drag a header to move its column.",
      "Keep columns, data and getRowId stable, outside the render or in state. Give the table an id to keep its layout between visits.",
      "For a short fixed list with nothing to sort, use Table.",
      "Groups for records that fall into sections (lessons by week, orders by month). A grouped table shows every row, unpaged; control the open groups with openGroups and onOpenGroupsChange.",
      "Beyond seven columns, open on the ones the job needs with defaultHidden; people bring the rest back from Columns.",
      "A long text column (a note, an address) takes meta truncate, so money and the job's figure are never the column that gets cut.",
    ],
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    group: "Selection and Pickers",
    icon: DatePickerIcon,
    description: "A field that opens a calendar to pick one date or a range, with optional presets.",
    Demo: DatePickerDemo,
    code: `import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

<DatePicker aria-label="Tag due" defaultValue={new Date(2026, 11, 4)} className="w-64" />

<DateRangePicker
  aria-label="Release week"
  defaultValue={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 4) }}
/>

<DatePicker
  aria-label="Lesson day"
  // A function, so Today is read when the picker opens.
  presets={() => [
    { label: "Today", date: startOfToday() },
    { label: "Tomorrow", date: addDays(startOfToday(), 1) },
  ]}
/>

<DatePicker
  aria-label="Payout day"
  disabledDays={[{ dayOfWeek: [0, 6] }, { before: new Date(2026, 11, 1) }]}
/>

<DatePicker label="Tag due" defaultValue={new Date(2026, 11, 4)} />
<DatePicker aria-label="Tag due" invalid />
<DatePicker aria-label="Tag due" disabled />`,
    use: [
      "Dates people pick rather than type, like a due date or a booking.",
      "Add presets for the dates people pick most. Disable days that cannot be chosen.",
      "For a whole month on the page, use Calendar. For a time, add Time Picker.",
    ],
  },
  {
    slug: "day-line",
    name: "Day Line",
    group: "Data and Display",
    icon: DayLineIcon,
    description: "A day as one line that rises and falls, with who or what is on it at their hour.",
    Demo: DayLineDemo,
    code: `import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DayLine } from "@/components/ui/day-line"

// points are the day's highs and lows, each a time and a height from 0 to 1.
<DayLine
  label="Tide at Baleal, low at 13:32"
  points={[
    { at: "06:00", level: 0.8 },
    { at: "13:32", level: 0.1 },
    { at: "20:00", level: 0.9 },
  ]}
  now="09:45"
  marks={lessons.map((lesson) => ({
    id: lesson.id,
    at: lesson.start,
    label: lesson.who,
    media: <Avatar><AvatarFallback>SN</AvatarFallback></Avatar>,
    onSelect: () => open(lesson.id),
  }))}
/>`,
    use: [
      "The shape of one day, with a few people or things on it: a tide with its lessons, a kitchen's busy hours with its bookings.",
      "`from` and `to` set the hours it covers, 07:00 to 19:00 unless you say. `now` draws an upright line.",
      "A mark with `onSelect` is a button, 44px across. Keep to about six, an hour apart or more, so none stands on another.",
      "It takes the colour of the text around it, so it works on App Shell's picture as well as on a page.",
      "For figures people read off, use Chart. For a day someone plans in, use Schedule.",
    ],
  },
  {
    slug: "density-strip",
    name: "Density Strip",
    group: "Data and Display",
    icon: DensityStripIcon,
    description: "A slim strip of bars showing where rows fall in time, with a window you drag to narrow them.",
    Demo: DensityStripDemo,
    code: `import { useState } from "react"
import { DataTable } from "@/components/ui/data-table"
import { DensityStrip, type DensityWindow } from "@/components/ui/density-strip"
import { PeriodPicker, periodRange, type Period } from "@/components/ui/period-picker"

const [period, setPeriod] = useState<Period>({ kind: "quarter", key: "2026-Q4" })
const [span, setSpan] = useState<DensityWindow | null>(null)

// One bin a day: { date, count }.
const bins = binsFor(period)
const { from, to } = span ?? periodRange(period)
const rows = bookings.filter((b) => b.date >= from && b.date <= to)

<PeriodPicker value={period} onValueChange={(next) => { setPeriod(next); setSpan(null) }} />
<DensityStrip aria-label="Bookings by day" bins={bins} value={span} onValueChange={setSpan} />
<DataTable columns={columns} data={rows} />

// Weeks instead of days for a year.
<DensityStrip bins={weeks} binDays={7} />`,
    use: [
      "Above a long table with dates, under its Period Picker: the picker sets the stretch, the strip narrows it.",
      "Drag to draw a window, drag inside to move it, drag an edge to resize; the rows follow live. Double click or Escape clears it.",
      "The edges are sliders: Arrow keys move one bin, Shift moves seven.",
      "For a chart people read rather than drag, use Chart.",
    ],
  },
  {
    slug: "description-list",
    name: "Description List",
    group: "Data and Display",
    icon: KeyValueIcon,
    description: "Label and value pairs for one record, stacked or in two columns.",
    Demo: DescriptionListDemo,
    code: `import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/ui/copy-button"
import {
  DescriptionDetails,
  DescriptionItem,
  DescriptionList,
  DescriptionTerm,
} from "@/components/ui/description-list"

<DescriptionList layout="columns">
  <DescriptionItem>
    <DescriptionTerm>Student</DescriptionTerm>
    <DescriptionDetails>Tomás Amaro</DescriptionDetails>
  </DescriptionItem>
  <DescriptionItem>
    <DescriptionTerm>Status</DescriptionTerm>
    <DescriptionDetails><Badge variant="secondary">Confirmed</Badge></DescriptionDetails>
  </DescriptionItem>
  <DescriptionItem>
    <DescriptionTerm>Booking</DescriptionTerm>
    <DescriptionDetails>
      <code>MR-2054</code>
      <CopyButton value="MR-2054" label="Copy booking ref" size="icon-xs" />
    </DescriptionDetails>
  </DescriptionItem>
</DescriptionList>`,
    use: [
      "The facts about one thing: a record's owner, status, dates and ids.",
      "Vertical for narrow spaces like a side panel, two columns where there is width.",
      "`layout=\"icons\"` for four to six facts at the top of a record, two to a row: each label is an icon with its words inside it for a screen reader.",
      "Many records with the same fields belong in a Table.",
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    group: "Overlays",
    icon: ModalIcon,
    description: "A window over the page, for a short task.",
    Demo: DialogDemo,
    code: `import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger render={<Button />}>New instructor</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>New instructor</DialogTitle>
    </DialogHeader>
    {/* fields */}
    <DialogFooter>
      <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
      <DialogClose render={<Button />}>Add instructor</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    use: [
      "A task of a few fields that should not leave the page.",
      "Confirming something that cannot be undone: use Alert Dialog.",
      "Not for long forms or reading. Those get their own page.",
      "Under 640px it comes up from the bottom edge, where a thumb reaches. `phone=\"center\"` keeps it in the middle.",
    ],
  },
  {
    slug: "diff",
    name: "Diff",
    group: "Data and Display",
    icon: DiffIcon,
    description: "What changed between two texts, inline or side by side, and a single value's change.",
    Demo: DiffDemo,
    code: `import { Diff, DiffReview, DiffValue } from "@/components/ui/diff"

<Diff
  before="Controls are 32px high with 8px corners."
  after="Controls are 28px high with 6px corners."
/>

<Diff before={before} after={after} layout="split" />

// Each change kept or undone where it sits.
<DiffReview
  title="Reply to Francisco"
  by="Written by Assistant"
  reasons={["Says yes in the first line."]}
  before={draft}
  after={shorter}
  action="Send"
  onAction={(text) => send(text)}
/>

<DiffValue from="32px" to="28px" />`,
    use: [
      "Reviewing an edit: a changed description, a setting, a note.",
      "Inline for short text, side by side when the before and after both need reading.",
      "DiffReview when someone decides on each change, such as a text an assistant rewrote. It reads as the finished text; a click on an underlined change shows the old words, the reason (`reasons`), Undo and Keep.",
      "DiffValue for one field in a history or an audit list.",
    ],
  },
  {
    slug: "document-viewer",
    name: "Document Viewer",
    group: "Media and Charts",
    icon: FileTextIcon,
    description: "A scanned document's pages with zoom, rotate and full screen, and room for the app's file tools.",
    Demo: DocumentViewerDemo,
    code: `import { UploadIcon } from "@/components/icons"
import { AppShell } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { DocumentViewer } from "@/components/ui/document-viewer"

// A page is any content with its own width and height: an image, or a
// canvas the app draws a PDF page on.
<DocumentViewer
  pages={[{ id: "p1", width: 595, height: 842, content: <img src={scanUrl} alt="" /> }]}
  tools={
    <Button variant="ghost" size="icon" aria-label="Replace the scan">
      <UploadIcon />
    </Button>
  }
/>

// Beside its record: in App Shell's aside at half the panel.
<AppShell aside={{ title: "Scan", width: "half", children: <DocumentViewer pages={pages} /> }}>
  <DataTable columns={columns} data={lines} totals={totals} />
</AppShell>`,
    use: [
      "A scan or a PDF people check a record against: an invoice, a statement, a receipt.",
      "Put it in App Shell's aside with width \"half\", the record on the left, so both read at once.",
      "Fit is the width the viewer has. Zoom and rotate change the view only, never the file.",
      "File tools (Replace, Open, Remove) go in tools, as ghost icon buttons with their names.",
    ],
  },
  {
    slug: "drawer",
    name: "Drawer",
    group: "Overlays",
    icon: DrawerIcon,
    description: "A sheet that rises from the bottom of the screen on touch and swipes down to close.",
    Demo: DrawerDemo,
    code: `import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger render={<Button variant="outline" />}>Open release</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Maré 2.4</DrawerTitle>
    </DrawerHeader>
    <DrawerFooter>
      <Button>Tag release</Button>
      <DrawerClose render={<Button variant="outline" />}>Not yet</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
    use: [
      "A task or detail view on a phone, which people swipe down to put away.",
      "Bottom only, with its handle by default. For a panel from any side (top, right, bottom or left), use Sheet.",
      "On desktop, a short task often fits a Dialog better.",
    ],
  },
  {
    slug: "empty",
    name: "Empty State",
    group: "Feedback",
    icon: InboxIcon,
    description: "The message shown where content would be, when there is none yet or nothing matches.",
    Demo: EmptyDemo,
    code: `import { PaletteIcon, SearchIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyBox,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><PaletteIcon /></EmptyMedia>
    <EmptyTitle>No lessons yet</EmptyTitle>
    <EmptyDescription>Add a lesson to open bookings at this school.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>Add lesson</Button>
  </EmptyContent>
</Empty>

// look="box": the icon, the title and line in a box, the action at its width.
<Empty look="box">
  <EmptyMedia><SearchIcon /></EmptyMedia>
  <EmptyBox>
    <EmptyTitle>No booking matches</EmptyTitle>
    <EmptyDescription>Nothing matches these filters this week.</EmptyDescription>
  </EmptyBox>
  <EmptyContent>
    <Button variant="secondary">Clear filters</Button>
  </EmptyContent>
</Empty>`,
    use: [
      "In an app panel, look box: the 20px icon in quiet grey, 20px above a 400px box with the title and line, the action 16px under it at the box's width.",
      "The default look has no box: the 20px icon, the title, one line at most 360px wide, then one action.",
      "An empty list, a first run or a search with no results. Say what happened and give the next step.",
      "Use Skeleton while content is still loading.",
      "Use Alert for an error that blocks the work.",
    ],
  },
  {
    slug: "error-state",
    name: "Error State",
    group: "Feedback",
    icon: OctagonXIcon,
    description: "For content that failed to load or doesn't exist, in a panel or across a page.",
    Demo: ErrorStateDemo,
    code: `import { RefreshCwIcon, TriangleAlertIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  ErrorState,
  ErrorStateBox,
  ErrorStateContent,
  ErrorStateDescription,
  ErrorStateHeader,
  ErrorStateMedia,
  ErrorStateTitle,
} from "@/components/ui/error-state"

<ErrorState className="border">
  <ErrorStateHeader>
    <ErrorStateMedia><TriangleAlertIcon /></ErrorStateMedia>
    <ErrorStateTitle>Bookings did not load</ErrorStateTitle>
    <ErrorStateDescription>The server took too long to answer. Nothing was lost.</ErrorStateDescription>
  </ErrorStateHeader>
  <ErrorStateContent>
    <Button variant="outline"><RefreshCwIcon data-icon="inline-start" />Try again</Button>
  </ErrorStateContent>
</ErrorState>

<ErrorState size="page">{/* ErrorStateCode, title, description, actions */}</ErrorState>

// look="box", in an app panel: the red icon, the message in a box, Try again at its width.
<ErrorState look="box">
  <ErrorStateMedia variant="plain"><TriangleAlertIcon /></ErrorStateMedia>
  <ErrorStateBox>
    <ErrorStateTitle>Bookings could not load</ErrorStateTitle>
    <ErrorStateDescription>The booking service did not answer. Nothing was lost.</ErrorStateDescription>
  </ErrorStateBox>
  <ErrorStateContent>
    <Button variant="secondary">Try again</Button>
  </ErrorStateContent>
</ErrorState>`,
    use: [
      "In an app panel, look box with the plain icon: as Empty's box, the icon in red.",
      "A part of the page or a whole page that could not load, or a link to something that is gone.",
      "Say what happened, whether anything was lost, and give a way on: Try again or a way back.",
      "Not found keeps the icon neutral. Use Empty when the content is fine but there is none.",
    ],
  },
  {
    slug: "exam-part",
    name: "Exam Part",
    group: "Data and Display",
    icon: ExamPartIcon,
    description: "One part of an exam as a section: handed in parts fold to a row, the current one carries its text, the next one is locked.",
    Demo: ExamPartDemo,
    code: `import { ExamPart } from "@/components/ui/exam-part"
import { QuestionList } from "@/components/ui/question"
import { Text } from "@/components/ui/text"

<ExamPart n={1} of={3} title="Listening" state="done" line="Handed in · 10 of 10 answered" />
<ExamPart n={2} of={3} title="Reading" state="current" passage={{ title: "The beach in winter", body: <Text /> }}>
  <QuestionList title="Reading" value={45} count="13 of 22" upcoming="folded">…</QuestionList>
</ExamPart>
<ExamPart n={3} of={3} title="Writing" state="locked" line="Opens when you hand in Reading" />`,
    use: [
      "The text to work from (`passage`) is a paper card floating in the flow, so it reads apart from the questions.",
      "A done part is a row with a filled disc, opening again on tap to show its answers; a locked part is a dimmed row with a lock and when it opens.",
      "`foot` sits under the current part's questions: Hand in on a phone, where the sticky row has no room for it."
    ],
  },
  {
    slug: "field",
    name: "Field",
    group: "Inputs",
    icon: RequiredFieldIcon,
    description: "A label, an input, and optional help or error text, stacked.",
    Demo: FieldDemo,
    code: `import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field>
  <FieldLabel htmlFor="name">Name</FieldLabel>
  <Input id="name" />
</Field>

<Field data-invalid>
  <FieldLabel htmlFor="name">Name</FieldLabel>
  <Input id="name" aria-invalid="true" />
  <FieldError>Names cannot have spaces. Use a hyphen.</FieldError>
</Field>`,
    use: [
      "Any value someone types: names, numbers, colours.",
      "A plain Input with no visible label only for search, with an aria-label.",
      "The error line says what is wrong and how to fix it.",
    ],
  },
  {
    slug: "file-upload",
    name: "File Upload",
    group: "Inputs",
    icon: FileUpIcon,
    description: "A drop zone and file list with size, progress and errors, or a compact button for one file.",
    Demo: FileUploadDemo,
    code: `import { FileDropZone, FileList, FileListItem, FileUploadButton } from "@/components/ui/file-upload"

<FileDropZone onFiles={add} accept=".pdf,.png,.jpg" hint="PDF, PNG or JPG, up to 10 MB each" />

<FileList aria-label="Attached files">
  <FileListItem name="Surf school licence.pdf" size={2516582} progress={100} onRemove={remove} />
  <FileListItem name="Miguel Costa headshot.jpg" size={845000} progress={64} onRemove={remove} />
  <FileListItem name="Baleal beach map.png" size={14890000} error="Over the 10 MB limit." onRemove={remove} />
</FileList>

<FileUploadButton file={file} onFile={setFile} accept=".pdf" />`,
    use: [
      "Attaching documents or images. The drop zone is also a button that opens the file picker.",
      "Show each file's progress and its own error; one bad file never blocks the others.",
      "For one file in a form, use the compact button.",
    ],
  },
  {
    slug: "filter-bar",
    name: "Filter Bar",
    group: "Inputs",
    icon: FilterLinesIcon,
    description: "The filters on a list as removable chips, typed as key:value or picked, with a live count.",
    Demo: FilterBarDemo,
    code: `import { FilterAdd, FilterBar, FilterChip, FilterClear, FilterOptions } from "@/components/ui/filter-bar"

<FilterBar aria-label="Filters for bookings">
  {filters.map((f) => (
    <FilterChip key={f.field + f.value} field={f.field} value={f.value} onRemove={() => toggle(f)} />
  ))}
  <FilterAdd>
    <FilterOptions
      field="Status"
      options={["Confirmed", "Weather hold", "Refunded"]}
      selected={selectedStatus}
      onToggle={(value) => toggle({ field: "Status", value })}
    />
  </FilterAdd>
  {filters.length > 0 && <FilterClear onClick={() => setFilters([])} />}
</FilterBar>

// Typed or picked: status:pending amount:>500, with a live count.
import { FilterQuery, filterQueryMatch, type FilterField, type FilterTerm } from "@/components/ui/filter-bar"

const fields: FilterField<Booking>[] = [
  { key: "status", label: "Status", options: ["Confirmed", "Pending", "Refunded"] },
  { key: "amount", label: "Amount", kind: "number" },
  { key: "student", label: "Student", kind: "text" },
]
const [terms, setTerms] = useState<FilterTerm[]>([])
const rows = bookings.filter((row) => filterQueryMatch(row, terms, fields))

<FilterQuery
  aria-label="Filter bookings"
  fields={fields}
  value={terms}
  onValueChange={setTerms}
  count={rows.length}
  total={bookings.length}
  noun="bookings"
/>`,
    use: [
      "Narrowing a list or table by a few fields, with what is on always in view.",
      "Filter Query for long lists and people who type: key:value terms (status:pending, amount:>500, status:!refunded, student:\"Marta Silva\"), suggestions as they type, Tab to take the quiet completion, Backspace twice to remove the last pill.",
      "In Filter Query, terms on one field with is match any of them; every other term must match too.",
      "Removing a chip sends focus to Add filter. Clear all shows only when a filter is on.",
      "For one text filter, a Search Input is enough.",
    ],
  },
  {
    slug: "flashcard",
    name: "Flashcard",
    group: "Data and Display",
    icon: FlashcardIcon,
    description: "A word to recall on one plain card, with the meaning and a sentence once it is shown.",
    Demo: FlashcardDemo,
    code: `import { Flashcard } from "@/components/ui/flashcard"

<Flashcard
  term="a maré"
  detail="noun, feminine"
  meaning="the tide"
  example={{ text: "A maré está a subir.", translation: "The tide is coming in." }}
  revealed={revealed}
  onListen={play}
/>`,
    use: [
      "Put Show meaning, then Again, Hard and Got it, under it as buttons `48px` tall across the column. The answer is announced as it shows.",
      "The word stands alone. Give `media` when a picture helps to recall it: it fills the top of the card, with the word under it."
    ],
  },
  {
    slug: "form",
    name: "Form",
    group: "Inputs",
    icon: FormFieldsIcon,
    description: "A form in fieldsets with legends, help text, errors shown on submit, and its actions.",
    Demo: FormDemo,
    code: `import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Fieldset, FieldsetLegend, Form, FormActions } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

<Form
  aria-label="Request access"
  onChange={(event) => {
    if (submitted) setErrors(check(Object.fromEntries(new FormData(event.currentTarget))))
  }}
  onSubmit={(event) => {
    event.preventDefault()
    setSubmitted(true)
    setErrors(check(Object.fromEntries(new FormData(event.currentTarget))))
  }}
>
  <Fieldset>
    <FieldsetLegend>Contact</FieldsetLegend>
    <FieldGroup>
      <Field data-invalid={!!errors.name || undefined}>
        <FieldLabel htmlFor="name">Full name</FieldLabel>
        <Input id="name" name="name" placeholder="Tomás Amaro" aria-invalid={!!errors.name || undefined} />
        <FieldError>{errors.name}</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="email">Work email</FieldLabel>
        <Input id="email" name="email" type="email" />
        <FieldDescription>Booking alerts go to this address.</FieldDescription>
      </Field>
    </FieldGroup>
  </Fieldset>
  <FormActions>
    <Button type="reset" variant="outline">Cancel</Button>
    <Button type="submit">Request access</Button>
  </FormActions>
</Form>`,
    use: [
      "Any set of fields sent together. Group related fields in a fieldset with a legend.",
      "Check on submit, show each error under its field and move focus to the first one. After that, recheck each field as it changes.",
      "Put the main action last, with Cancel beside it.",
    ],
  },
  {
    slug: "forms-table",
    name: "Forms Table",
    group: "Data and Display",
    icon: FormsTableIcon,
    description: "A word's forms across its sets, such as a verb in every tense: one table where there is room, one set at a time where there is not.",
    Demo: FormsTableDemo,
    code: `import { FormsTable } from "@/components/ui/forms-table"

<FormsTable
  label="remar"
  persons={["eu", "tu", "ele, ela, você", "nós", "vós", "eles, elas, vocês"]}
  sets={[{ name: "Present", forms: ["remo", "remas", "rema", "remamos", "remais", "remam"] }]}
  stem="rem"
  onListen={play}
/>`,
    use: [
      "Its own width decides: from `560px` one table with a column per set; below, a Segmented Control of the sets over rows with listen.",
      "`stem` sets the shared part in ink and the ending in the brand."
    ],
  },
  {
    slug: "glass-mark",
    name: "Glass Mark",
    group: "Ambient",
    icon: PrismLightIcon,
    description: "António's mark drawn in dots that the pointer pushes and a press scatters; they spring back into the mark.",
    Demo: GlassMarkDemo,
    code: `import { GlassMark } from "@/components/ui/glass-mark"

// Fills its box and centres the mark, about a third of the box.
<GlassMark className="aspect-video w-full" />

// A set size in px; speed 0 holds it still. interactive={false} leaves the
// pointer alone.
<GlassMark size={96} className="size-48" />
<GlassMark speed={0} interactive={false} className="size-48" />`,
    use: [
      "One per screen, as the picture in a hero or the docs home. It moves from load, like the Orb.",
      "Its colour is the mark's, --logo-1, Day and Night.",
      "Never as a loading state: use Spinner.",
    ],
  },
  {
    slug: "halftone-field",
    name: "Halftone Field",
    group: "Ambient",
    icon: HalftoneIcon,
    description: "A quiet texture of tiny squares drifting in slow clouds, in the theme's greys, for behind a header.",
    Demo: HalftoneFieldDemo,
    code: `import { HalftoneField } from "@/components/ui/halftone-field"

// Fills its box: put it behind the content.
<div className="relative">
  <HalftoneField seed="mare" className="absolute inset-0" />
  <div className="relative">...</div>
</div>

// The same seed draws the same field; speed 0 holds it still.
<HalftoneField seed="sagres" speed={0} className="h-32" />`,
    use: [
      "One per screen, behind a header, a sign in page or an empty panel. It moves from load, like the Orb.",
      "The ink sits one step from the page, so words over it stay readable. Keep it that way: for your own colours, set --field-ink and --field-paper, a Day and a Night value each.",
      "Never as a loading state: use Spinner.",
    ],
  },
  {
    slug: "intro-card",
    name: "Intro Card",
    group: "Data and Display",
    icon: IntroCardIcon,
    description: "The opening of a lesson, a chapter, a word or a result: a picture with the title in two tones and one way on.",
    Demo: IntroCardDemo,
    code: `import { Button } from "@/components/ui/button"
import { IntroCard } from "@/components/ui/intro-card"

<IntroCard
  eyebrow="Chapter 3"
  back={{ label: "Back to Level 1", href: "/level-1" }}
  title="Reading the waves,"
  subtitle="ler o mar."
  subtitleLang="pt-PT"
  media={<img src="/covers/waves.webp" alt="" />}
  actions={<Button>Continue part 3</Button>}
  facts={["Waves", "56 min", "18 words"]}
/>`,
    use: [
      "With a picture, the picture is the opening: `420px` tall on a phone, `400px` above it, `440px` on an open page. Its foot fades into a dark ground, so white words read on any picture. Keep faces and the subject in its upper half.",
      "The title is `32px` on a phone, `40px` from there and `44px` on an open page. `subtitle` is its second line, a tone quieter: the same words in the other language, or what it is about.",
      "`fill` makes the opening as tall as the window: the picture takes the height that is left, so the button and the facts are in view on a phone. Set `--opener-less` to the room around it; Course Frame with `opener` sets it for you. `mediaFocus` is what to keep in view where the picture is cut, as `40% 50%`.",
      "One button in `actions`: the width of a phone, at the end of the row above it. `back` is the round button at the top and `eyebrow` the dark tag.",
      "`media` is your own picture; without it a Scene in the brand is drawn from `seed`. `media={false}`, or an `aside` with no `media`, leaves the picture out and the words lead.",
      "`IntroCardPicture` is the picture on its own, for what comes next, and `IntroCardFacts` the row of tags.",
      "`look=\"card\"` keeps the earlier wide card with a Halftone Field, for apps already on it.",
    ],
  },
  {
    slug: "note",
    name: "Note",
    group: "Feedback",
    icon: InfoIcon,
    description: "A tinted aside in the text of a lesson or a read: Good to know, Watch out.",
    Demo: NoteDemo,
    code: `import { Note } from "@/components/ui/note"

<Note kind="info" title="Good to know">Peaks move with the tide.</Note>
<Note kind="warning" title="Watch out">Never sit right on the peak in your first weeks.</Note>`,
    use: [
      "A soft tint, no edge, corners `16px`, text at `16px` on `26px` in ink. The icon and the title carry the kind: info, warning, success or destructive.",
      "For what the reader should keep in mind, beside the text. For a problem with the page or a form, use Alert.",
    ],
  },
  {
    slug: "scene",
    name: "Scene",
    group: "Data and Display",
    icon: SunIcon,
    description: "A drawn cover in the brand colour, a swell in fine lines, for where there is no picture yet.",
    Demo: SceneDemo,
    code: `import { Scene } from "@/components/ui/scene"

<Scene seed="Where the peak breaks" className="aspect-[3/4] rounded-lg" />`,
    use: [
      "Each `seed` draws its own water: the peak moves, widens and leans, so a course's covers belong together and still differ.",
      "`look=\"solid\"` (default) is a deep plate of the brand, by Day and by Night. `look=\"pale\"` is lines on a breath of it, for a wide picture that stays quiet.",
      "It is still and drawn once: no motion, no canvas. Nothing goes over it. Under `120px` wide it draws fewer lines, so a small cover stays clear.",
      "For a texture that drifts, use Halftone Field.",
    ],
  },
  {
    slug: "question",
    name: "Question",
    group: "Inputs",
    icon: MessageQuestionIcon,
    description: "Practice and exam questions on one scrolling page: answered ones fold to a line, the current one is open, the rest wait.",
    Demo: QuestionDemo,
    code: `import { Button } from "@/components/ui/button"
import { Question, QuestionChoice, QuestionFeedback, QuestionList, QuestionPrompt } from "@/components/ui/question"

<QuestionList marks={["right", "open", "todo"]} count="1 of 3">
  <Question n={1} kind="Choose one" state="answered" result="right" prompt="Where does a wave break first?" answer="The peak">
    <QuestionFeedback result="right" title="Right.">The peak is where white water first shows.</QuestionFeedback>
  </Question>
  <Question n={2} kind="Choose one" state="open">
    <QuestionPrompt>When do the waves break first at low tide?</QuestionPrompt>
    <QuestionChoice choices={choices} value={value} onValueChange={setValue} checked={checked} answer={1} />
    <Button onClick={check}>Check</Button>
  </Question>
  <Question n={3} kind="Choose one" state="waiting" prompt="Which break peaks in the same spot?" />
</QuestionList>`,
    use: [
      "The list's head sticks to the top with the count and either a Progress line (`value`) or one dash per question (`marks`) in its result's colour. `end` takes a Timer or Hand in; with no questions inside, the head alone is the sticky row of a whole exam.",
      "An answered question folds to one line: the prompt, the answer in green or red (from `640px`), a filled disc with a tick or a cross. A tap opens its review. Without a `result` (an exam not marked yet) the answer is quiet and there is no disc.",
      "QuestionChoice is choose one: framed rows `48px` tall with keys A to D (number keys pick too). Checked, the right row fills green with a tick and a wrong pick red with a cross. QuestionFeedback is the tinted box that says why.",
      "`upcoming=\"shown\"` (default) shows the questions to come dimmed and inert, so the page can be read ahead; `\"folded\"` keeps them to one line, for exams.",
      "Any answer piece goes inside an open question: Radio Group cards, Input, or QuestionGap for fill the gap."
    ],
  },
  {
    slug: "chat-test",
    name: "Chat Test",
    group: "Inputs",
    icon: ChatTestIcon,
    description: "A test as one conversation: someone writes, each answer becomes the learner's own message, and the score comes in the same chat.",
    Demo: ChatTestDemo,
    code: `import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { ChatTest } from "@/components/ui/chat-test"
import type { ChatItem } from "@/components/ui/chat-question"

const items: ChatItem[] = [
  { id: "wake", kind: "choice", look: "replies", say: "A que horas acordas?", hint: "You wake up at seven.", options: ["Acorda às sete.", "Acordo às sete."], answer: "Acordo às sete." },
  { id: "board", kind: "write", say: "Já estou na praia.", hint: "Ask her: where is the board?", answer: "Onde está a prancha?" },
]

<ChatTest
  title="Reading the waves"
  media={<img src="/media/surf.jpg" alt="" />}
  from={{ name: "Marta", face: <AvatarImage src="/marta.jpg" alt="" /> }}
  items={items}
  pass={2}
  letters="áàâãçéêíóôõú"
  lang="pt-PT"
  progress={saved}
  onProgressChange={save}
  onHandIn={(result) => finish(result)}
  onClose={leave}
/>`,
    use: [
      "A whole screen: it is as tall as the window and scrolls inside itself. From `1024px` its picture stands beside the chat.",
      "Nothing is marked before Hand in. The step before it names what is still blank, and any message can be pressed and changed.",
      "`onProgressChange` gives the answers, the place and the plays used. Save them and pass them back as `progress` to pick a test up again, or with `handedIn` to show its result.",
      "A slip of an accent counts as right and is pointed out. `accentCost={0.5}` makes it cost half a point, so the score, `pass` and `onHandIn` can be 8.5. A `note` is never scored.",
      "`marking=\"each\"` is for practice: each answer is marked as it is sent and cannot be changed after. A right one moves on by itself, any other waits for Next, and the result follows the last one.",
      "A question can carry `why`, a line on the reason, and `link`, a label and an address such as Read §3. Both show under what the answer should have been. Pass your app's own link as `link` on the test.",
      "`mark` is your own marking: it gets the question and the answer and returns `right`, `almost` or `wrong`, or an object with a `note` and `points` from 0 to 1. Return nothing to leave an answer to António.",
      "`rate` is how fast voice messages play. A file that does not load says so, can be tried again and never uses up a play; `onError` tells your app which.",
      "It reads best when the questions follow one another as a real chat would. Questions drawn at random need messages that stand alone.",
      "Every word is in `labels` and `questionLabels`. For practice as a list on a page, use Question.",
    ],
  },
  {
    slug: "chat-question",
    name: "Chat Question",
    group: "Inputs",
    icon: ChatQuestionIcon,
    description: "One question asked as a message, in ten kinds, with the answer as the learner's own message.",
    Demo: ChatQuestionDemo,
    code: `import { ChatQuestion } from "@/components/ui/chat-question"

<ChatQuestion
  item={{
    id: "wake",
    kind: "choice",
    look: "replies",
    say: "A que horas acordas?",
    hint: "You wake up at seven.",
    options: ["Acorda às sete.", "Acordo às sete."],
    answer: "Acordo às sete.",
  }}
  value={value}
  onValueChange={setValue}
  state="open"
  lang="pt-PT"
/>`,
    use: [
      "Answered in the chat: `choice` (rows, or `look` `replies` or `pair`), `pictures`, `mistake` and `match`.",
      "Answered from a pad the screen brings: `gap`, `build`, `voice`, `write` and `note`. Chat Test has the pad.",
      "`state` is `open`, `answered` (the choices fold away, the answer can be pressed) or `marked` (right, almost or wrong in words, with what it should have been).",
      "ChatTicket is something to read inside a message: a ticket, a timetable, a tide table. Pass it as `detail` with the question as `ask`.",
      "`mark` is your own marking, with a `note` that stands under the answer. `why` and `link` on the question show there too.",
      "`judgeChat` gives the mark of an answer and `chatPoints` what it is worth, with an `accentCost`, for a score of your own.",
      "A voice message takes `rate`, and `onError` when its file does not load. `onPlayed` waits until there is sound.",
    ],
  },
  {
    slug: "section-reader",
    name: "Section Reader",
    group: "Layout",
    icon: SectionReaderIcon,
    description: "A read in sections, shown as a scroll, as one section a page, or as a grid of pages, switched under its opening.",
    Demo: SectionReaderDemo,
    code: `import { IntroCard } from "@/components/ui/intro-card"
import { Prose } from "@/components/ui/prose"
import { ReaderNext } from "@/components/ui/reader"
import { SectionReader } from "@/components/ui/section-reader"

<SectionReader
  sections={[{ id: "what", title: "What the peak is", content: <Prose>…</Prose> }]}
  intro={<IntroCard … />}
  head={<LessonHead />}
  tools={<ListenButton />}
  end={<ReaderNext … />}
  read={["what"]}
/>`,
    use: [
      "The switch (Scroll, Pages, Grid) sits under the opening with your tools at its end, and sticks to the top.",
      "Pages shows one section a page, so a heading never strands at a page's foot. Previous and next name their sections; the arrow keys turn.",
      "Grid shows every page as a card with a live miniature: the current one ringed, the read ones ticked. A card opens its page.",
      "The text is the book step, `17px` on `28px` in ink; each section opens with its number in the brand (01, 02) and its title at `24px`.",
      "SectionReaderContents is the rail beside it from `1024px`: the sections as links, the current one on a `2px` brand rule. Put it in Course Frame's `rail`.",
      "No toolbar and no book spread. For a book cut into pages that fit, use Paged Reader."
    ],
  },
  {
    slug: "stat-row",
    name: "Stat Row",
    group: "Data and Display",
    icon: StatRowIcon,
    description: "A few figures, each a value over its label, in a quiet grid or a framed strip.",
    Demo: StatRowDemo,
    code: `import { StatRow } from "@/components/ui/stat-row"

<StatRow items={[{ value: "12 min", label: "to read" }, { value: "4", label: "sections" }]} />
<StatRow look="framed" items={results} />`,
    use: [
      "`plain` (default): two across with no frame, for inside a card. `framed`: one strip of cells on thin rules, two across on a phone and all in a row from `640px`.",
      "For one figure with its change and a sparkline, use Stat Card."
    ],
  },
  {
    slug: "theme-toggle",
    name: "Theme Toggle",
    group: "Actions",
    icon: MoonIcon,
    description: "Switches between Day and Night with a circular reveal from the button.",
    Demo: ThemeToggleDemo,
    code: `import { ThemeProvider } from "next-themes"
import { ThemeToggle } from "@/components/ui/theme-toggle"

// In the root layout, once: the classes António's theme reads.
<ThemeProvider attribute="class" value={{ light: "theme-light", dark: "dark" }} defaultTheme="system" enableSystem disableTransitionOnChange>
  ...
</ThemeProvider>

// Anywhere inside it.
<ThemeToggle />

// At the end of App Shell's top strip: stripEnd={<ThemeToggle />}.`,
    use: [
      "One per app, where people expect it: the end of the top strip, or a row at the sidebar's foot.",
      "The circle grows from the button to the farthest corner in 400ms. With reduced motion, or in a browser without view transitions, the theme swaps at once.",
      "It remembers the choice and follows the system setting until one is made.",
    ],
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    group: "Overlays",
    icon: OverlayLayoutIcon,
    description: "A small card of extra detail that appears when the pointer rests on a link or button.",
    Demo: HoverCardDemo,
    code: `import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

<HoverCard>
  <HoverCardTrigger render={<Button variant="link" />}>
    Inês Carvalho
  </HoverCardTrigger>
  <HoverCardContent>
    Design lead at Maré. Maré 2.4 tag due Fri 4 Dec.
  </HoverCardContent>
</HoverCard>`,
    use: [
      "A preview of a person or a school behind a link, for those who want it.",
      "It does not open on touch, so never put something essential inside.",
      "Use Tooltip for a short label. Use Popover when the content has buttons or fields.",
    ],
  },
  {
    slug: "screen-stage",
    name: "Screen Stage",
    group: "Media and Charts",
    icon: MonitorIcon,
    description: "A real screen at its true size, scaled and cropped like a window. As a link, a name bar rises on hover.",
    Demo: ScreenStageDemo,
    code: `import { ScreenStage, ScreenStageBar } from "@/components/ui/screen-stage"

// A tile: the screen 32 in, running off two edges. Day and Night pictures.
<ScreenStage href="/work/overview" title="Team overview" src="/work/overview-day.webp" srcDark="/work/overview-night.webp" alt="The overview page" />

// The lead picture of a case study, and a close-up panned to a detail.
<ScreenStage shape="wide" src="/work/overview-day.webp" alt="The overview page" />
<ScreenStage scale={1.2} offset={[-296, -135]} src="/work/overview-day.webp" alt="The four numbers" />

// The bar on its own: the next project.
<ScreenStageBar href="/work/sign-in" title="Sign in" />`,
    use: [
      "Show the work as it is: a picture of the real screen at its true size, not a mock-up. Give a Night picture too, so the work follows the page.",
      "Treat every project the same: one shape, one scale, the screen 32px in. Pan with offset only for a close-up.",
      "As a link the whole stage is the target. Keep the title short; it is the project's name, nothing more.",
    ],
  },
  {
    slug: "media-slot",
    name: "Media Slot",
    group: "Media and Charts",
    icon: MediaSlotIcon,
    description: "A fixed-shape place for a picture, a film or a cutout. Empty, it is a quiet placeholder.",
    Demo: MediaSlotDemo,
    code: `import { MediaSlot } from "@/components/ui/media-slot"

// Empty: the placeholder, in the shape the page needs.
<MediaSlot ratio="16:9" alt="A short film of the work" />

// A picture, a film (muted, looping, still with reduced motion) or a cutout.
<MediaSlot ratio="4:5" src="/work/board.jpg" alt="A finished board" />
<MediaSlot ratio="16:9" kind="video" src="/work/shaping.mp4" poster="/work/shaping.jpg" alt="Shaping a board" />
<MediaSlot ratio="square" kind="cutout" src="/work/fin.png" alt="A fin" />`,
    use: [
      "Pick the shape first: square, 4:5 (a product), 4:3 (a photo) or 16:9 (a hero or a film). The page keeps its layout before anything is chosen.",
      "Give alt every time. On an empty slot it says what belongs there.",
      "A cutout has no fill or line, so use a transparent picture.",
    ],
  },
  {
    slug: "brand-sphere",
    name: "Brand Sphere",
    group: "Data and Display",
    icon: SphereIcon,
    description: "A small round mark in the brand colour, lit from above. Empty tone for the other side of a thread.",
    Demo: BrandSphereDemo,
    code: `import { BrandSphere } from "@/components/ui/brand-sphere"

// Follows --brand (then --primary); color sets one sphere.
<BrandSphere />
<BrandSphere size="lg" color="#3d6b45" />

// The customer's side of a conversation.
<BrandSphere tone="empty" size="sm" />`,
    use: [
      "One colour makes all three steps: a lighter top, the colour, a deeper foot. Give the brand colour, never a gradient.",
      "Use it as the owner's mark in a thread or a small logo stand-in. It is still: for a live state use Pulse or the Orb.",
    ],
  },
  {
    slug: "peek-card",
    name: "Peek Card",
    group: "Layout",
    icon: PeekCardIcon,
    description: "A card in two halves: an intro, and a panel that peeks in from the edge. Stacks below 768px.",
    Demo: PeekCardDemo,
    code: `import { BrandSphere } from "@/components/ui/brand-sphere"
import { PeekCard, PeekCardIntro, PeekCardTitle, PeekCardDescription, PeekCardPanel } from "@/components/ui/peek-card"

<PeekCard>
  <PeekCardIntro>
    <BrandSphere />
    <PeekCardTitle>Order by message</PeekCardTitle>
    <PeekCardDescription>Send a photo, get a price within a day.</PeekCardDescription>
  </PeekCardIntro>
  <PeekCardPanel title="A new order">{/* the thread */}</PeekCardPanel>
</PeekCard>`,
    use: [
      "For a site's how it works: show a glimpse of the real thing (a thread, an order, a booking), not a list of steps.",
      "Keep the panel to two or three rows. It runs off the card's end and foot, so nothing important goes at its edges.",
      "On a narrow column, break it out to 680px with md:-mx-30.",
    ],
  },
  {
    slug: "image-compare",
    name: "Image Compare",
    group: "Media and Charts",
    icon: BeforeAfterIcon,
    description: "Two images, before and after, with a handle to drag between them.",
    Demo: ImageCompareDemo,
    code: `import { ImageCompare } from "@/components/ui/image-compare"

<ImageCompare
  aria-label="Lesson photo, raw and graded"
  beforeLabel="Raw"
  afterLabel="Graded"
  before={<img src={raw} alt="" />}
  after={<img src={graded} alt="" />}
/>
<ImageCompare orientation="vertical" before={before} after={after} />`,
    use: [
      "Showing what an edit changed: a photo grade, a redesigned screen, a cleaned up map.",
      "Drag anywhere on it. On the handle, Arrow keys move it 5%, Home and End go to either edge.",
      "Both images should share a size and framing, or the comparison misleads.",
    ],
  },
  {
    slug: "inline-edit",
    name: "Inline Edit",
    group: "Inputs",
    icon: TextCursorIcon,
    description: "Text that turns into a field on click or Enter, saves with Enter and cancels with Escape.",
    Demo: InlineEditDemo,
    code: `import { InlineEdit } from "@/components/ui/inline-edit"

<InlineEdit aria-label="Release name" size="title" defaultValue="Maré 2.4" onSave={save} />
<InlineEdit aria-label="Instructor" defaultValue="Miguel Costa" onSave={save} />

// onSave can be async; return a message to keep the field open with an error.
async function save(value: string) {
  const result = await rename(value)
  if (!result.ok) return "A name is needed."
}`,
    use: [
      "Renaming in place, like a page title or a row's name, where a whole form is too much.",
      "Leaving the field saves too. Escape puts the old text back.",
      "At the end of a settings row, align end, the setting's name at the start.",
      "For several fields at once, use a Form or a Dialog.",
    ],
  },
  {
    slug: "input",
    name: "Input",
    group: "Inputs",
    icon: TextInputIcon,
    description: "A single line text field.",
    Demo: InputDemo,
    code: `import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field className="w-80">
  <FieldLabel htmlFor="token">Token name</FieldLabel>
  <Input id="token" placeholder="sea/button-hover" />
</Field>

<Input aria-label="Token value" defaultValue="#1F6F8" aria-invalid="true" />
<Input aria-label="Token name" disabled />`,
    use: [
      "One short line of text, like a name, a hex value or a search.",
      "Wrap it in Field to give it a label, a hint and an error.",
      "Use Textarea for longer text, and Input Group when the field needs an icon, a prefix or a button inside it.",
    ],
  },
  {
    slug: "input-group",
    name: "Input Group",
    group: "Inputs",
    icon: InputGroupIcon,
    description: "An input or textarea with icons, text, buttons or shortcuts attached inside the same frame.",
    Demo: InputGroupDemo,
    code: `import { CopyIcon, SearchIcon } from "@/components/icons"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

<InputGroup className="w-80">
  <InputGroupInput aria-label="Search bookings" placeholder="Search bookings" />
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
  <InputGroupAddon align="inline-end">
    <InputGroupButton size="icon-xs" aria-label="Copy">
      <CopyIcon />
    </InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,
    use: [
      "A field that needs something inside its frame: a search icon, a unit, a copy button or a shortcut.",
      "Addons go at the start, the end, or above and below a textarea.",
      "Use a plain Input when nothing is attached, and Button Group when the controls sit next to the field, not inside it.",
    ],
  },
  {
    slug: "input-otp",
    name: "Input OTP",
    group: "Inputs",
    icon: OtpIcon,
    description: "A row of single character slots for typing a one time code.",
    Demo: InputOtpDemo,
    code: `import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

<InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
    use: [
      "Short codes of a fixed length, like a sign in code or a PIN.",
      "Set maxLength to the code length. With no pattern a slot takes any character, spaces and accents included: pass one, letters and digits for a sign in code, digits only for a PIN.",
      "Use a plain Input for passwords or any code whose length varies.",
    ],
  },
  {
    slug: "inspector",
    name: "Inspector",
    group: "Inputs",
    icon: SlidersIcon,
    description: "A record's properties in two columns, each value edited where it sits: text, a choice or a date.",
    Demo: InspectorDemo,
    code: `import { StatusDot } from "@/components/ui/status-dot"
import {
  Inspector,
  InspectorDate,
  InspectorItem,
  InspectorSelect,
  InspectorText,
  InspectorValue,
} from "@/components/ui/inspector"

const statuses = [
  { value: "open", label: "Open", icon: <StatusDot tone="success" /> },
  { value: "held", label: "Held for weather", icon: <StatusDot tone="info" fill="half" /> },
]

<Inspector>
  <InspectorItem label="Status">
    <InspectorSelect options={statuses} value={status} onValueChange={setStatus} />
  </InspectorItem>
  <InspectorItem label="Title">
    {/* onSave may be async; a returned string keeps the field open with it. */}
    <InspectorText value={title} onSave={saveTitle} />
  </InspectorItem>
  <InspectorItem label="Date">
    <InspectorDate value={date} onValueChange={setDate} />
  </InspectorItem>
  <InspectorItem label="Created">
    <InspectorValue>28 Nov 2026, 14:02</InspectorValue>
  </InspectorItem>
</Inspector>

// Under 280 wide, each label over its value.
<Inspector layout="stacked">...</Inspector>`,
    use: [
      "The properties of one record in a side panel, where people change one value at a time: a slot, a booking, a ticket.",
      "Each value saves on its own, so there is no Save button. For a form people fill in and send as a whole, use Field.",
      "Values that never change (ids, created dates) go in InspectorValue, in the quiet grey, so nothing looks clickable that is not.",
      "Read only facts with nothing to edit read better as a Description List.",
    ],
  },
  {
    slug: "item",
    name: "Item",
    group: "Data and Display",
    icon: LayoutListIcon,
    description: "A row with optional media, a title, a description and actions.",
    Demo: ItemDemo,
    code: `import { PaletteIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

<Item variant="outline">
  <ItemMedia variant="icon">
    <PaletteIcon />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>sea/button-hover</ItemTitle>
    <ItemDescription>#1F6F8B</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button variant="outline" size="sm">Edit</Button>
  </ItemActions>
</Item>`,
    use: [
      "One entry in a list: a booking, a school, a person or a release.",
      "ItemCount in the media's place says how long until it, or how many: a figure with its unit under it, `current` for now.",
      "Group items with ItemGroup. Render it as a link when the whole row should open something.",
      "For a short list of label and value rows in a side panel or a card, use ItemGroup with variant=\"outline\" and size sm items: one frame, 32px rows, a hairline between them.",
      "For a list in groups, give each group an ItemGroup with variant=\"block\" and an ItemGroupHead. ItemMedia variant=\"tile\" holds the number each row is known by.",
      "Use Table when entries are compared column by column, and Card when one entry needs a panel of its own.",
    ],
  },
  {
    slug: "kbd",
    name: "Kbd",
    group: "Data and Display",
    icon: CommandIcon,
    description: "A small key cap that shows a keyboard key or shortcut.",
    Demo: KbdDemo,
    code: `import { Kbd, KbdGroup } from "@/components/ui/kbd"

<Kbd>⌘K</Kbd>

<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>Shift</Kbd>
  <Kbd>P</Kbd>
</KbdGroup>`,
    use: [
      "The key or shortcut that triggers an action.",
      "Put it in tooltips, menus and search fields, next to the action it triggers.",
      "KbdGroup for a combination of keys. In a menu, use the menu's own Shortcut part instead.",
    ],
  },
  {
    slug: "label",
    name: "Label",
    group: "Inputs",
    icon: TagIcon,
    description: "The text name for a form control, tied to it by id.",
    Demo: LabelDemo,
    code: `import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"

<Field orientation="horizontal">
  <Checkbox id="holds" />
  <Label htmlFor="holds">Show weather holds</Label>
</Field>`,
    use: [
      "Naming a checkbox, input or textarea, so clicking the text focuses the control.",
      "Always point htmlFor at the control's id.",
      "Inside a full form field, use FieldLabel from Field. It also follows the field's disabled and invalid states.",
    ],
  },
  {
    slug: "lightbox",
    name: "Lightbox",
    group: "Media and Charts",
    icon: LightboxIcon,
    description: "An image or a document page at full size, with a caption and Previous and Next.",
    Demo: LightboxDemo,
    code: `import { Lightbox, LightboxTrigger, type LightboxItem } from "@/components/ui/lightbox"

const items: LightboxItem[] = [
  {
    id: "dawn",
    title: "Dawn at Baleal",
    caption: "Cover for the Peniche school page.",
    content: <img src="/dawn.jpg" alt="Baleal beach at dawn" />,
  },
]

<Lightbox items={items}>
  <LightboxTrigger index={0} aria-label="Open Dawn at Baleal">
    <img src="/dawn-thumb.jpg" alt="" />
  </LightboxTrigger>
</Lightbox>`,
    use: [
      "Looking closely at images or pages from a set: attachments, covers, scans.",
      "The arrow keys step through the set and Escape closes it.",
      "For a form or a choice over the page, use Dialog.",
    ],
  },
  {
    slug: "listen-player",
    name: "Listen Player",
    group: "Data and Display",
    icon: VolumeIcon,
    description: "One recording: a framed row with a slower take, or a waveform for a longer listen.",
    Demo: ListenPlayerDemo,
    code: `import { ListenPlayer } from "@/components/ui/listen-player"

<ListenPlayer src="/audio/a-mare-esta-a-subir.mp3" />`,
    use: [
      "Give it src and it plays the file itself. With text to speech, leave src out, call onPlay and pass playing, value and duration.",
      "`look=\"wave\"` is for a longer listen at the top of a page: a waveform that fills as it plays and moves with a press, a drag or the arrow keys. Pass the recording's own `peaks` when you have them.",
      "`rate` is how fast it plays, `1` as recorded. A file that does not load says so and can be tried again; `onError` tells your app, and `onPlay` waits until there is sound.",
      "Put an Answer Field under it for listen and write.",
    ],
  },
  {
    slug: "read-along-player",
    name: "Read-along Player",
    group: "Data and Display",
    icon: HeadphonesIcon,
    description: "The controls of a lesson that is read aloud: a face to start it, a bar at the foot, and a view for just listening.",
    Demo: ReadAlongPlayerDemo,
    code: `import { Face } from "@/components/faces"
import { ReadAlongPlayer, ReadAlongStart } from "@/components/ui/read-along-player"

<ReadAlongStart
  teacher={{ id: "marta", name: "Marta", face: <Face name="Marta Silva" /> }}
  note="5 parts · 6 min"
  onPlay={play}
/>
<ReadAlongPlayer
  status={status}
  position={position}
  duration={92}
  parts={parts}
  part="waves"
  teachers={teachers}
  teacher="marta"
  onPlay={play}
  onPause={pause}
  onSeek={seek}
  onSkip={skip}
/>`,
    use: [
      "The app owns the audio. Pass status, position and duration, and answer onPlay, onPause, onSeek and onSkip.",
      "The place is one solid bar in `--player-paint`, which an app sets on it or above it; its lightness is held so a pale paint reads by Day and a deep one at Night. A press, a drag or the arrow keys move it.",
      "A teacher's `portrait` is their face with no ground of its own; it fills its square of glass. Without one the round `face` is used.",
      "Show the bar once the voice has been started, and leave 240 free under the page for it.",
      "ReadAlongListen takes the same bar as its children. Pass Your Turn as turn while it counts, and the Narrator waits. Pass level from voiceLevels, and it moves with the real voice. Pass narrator to choose its finish, tone, size and drawing.",
      "A part without a recording has audio false; pass status none while it is open.",
      "For one short clip, use Listen Player.",
    ],
  },
  {
    slug: "narrator",
    name: "Narrator",
    group: "Data and Display",
    icon: NarratorIcon,
    description: "A voice that reads for a long time: a round bubble of soft colour, with the words passing through it.",
    Demo: NarratorDemo,
    code: `import { Narrator, voiceLevels } from "@/components/ui/narrator"

// Once for each recording.
const levels = await voiceLevels("/audio/the-tide.mp3")

<Narrator
  state={playing ? "speaking" : "quiet"}
  level={() => levels(audio.currentTime)}
/>`,
    use: [
      "For a lesson, a book or an article read aloud. For what an assistant is doing, use Pulse.",
      "State is speaking, waiting while the listener answers, or quiet when nothing plays.",
      "Pass level as a function and nothing renders while the voice runs. Without level it keeps a made up cadence.",
      "voiceLevels fetches the file, so a recording on another domain has to allow it.",
      "Tones: cobalt, ink, sea and dusk. For a brand, set --orb-1 and --orb-2 on it or above it.",
      "`finish=\"chalk\"` is matte, in one paint: set `--orb-1` in its `style`. It takes a `drawing`, line art that draws itself while the voice speaks: 40 seconds, 4 whole, 4 to dust off, then the next.",
      "A drawing is a function that gets `progress` (0 to 1), `index` and `size`, and returns a square canvas, or null while it loads. Keep the lines inside the circle.",
      "One to a screen. It goes with a player that says in words what plays.",
    ],
  },
  {
    slug: "read-along",
    name: "Read Along",
    group: "Data and Display",
    icon: TranscriptIcon,
    description: "Marks what is being said on a page that already exists, plays from where it is pressed, and follows the voice.",
    Demo: ReadAlongDemo,
    code: `import { Prose } from "@/components/ui/prose"
import { ReadAlong } from "@/components/ui/read-along"

<ReadAlong current="tide-1" clips={["tide-1", "tide-2"]} onPlayFrom={playFrom} following>
  <Prose>
    <p>
      <span id="tide-1">The tide decides when you surf.</span>{" "}
      <span id="tide-2">It rises, and it falls.</span>
    </p>
  </Prose>
</ReadAlong>`,
    use: [
      "Give each clip's words an id: a sentence in a span, a paragraph, a Word List or Sentence List row, a Note. An id that is not on the page marks nothing.",
      "Pass word (from 0) only where words are timed one by one.",
      "Pass onPlayFrom once the voice has been started, so a page that is only read stays quiet.",
      "Hand onAwayChange to Read-along Player's away: it shows Back to the voice.",
      "ReadAlongTranscript goes inside it, with the same ids, for the exact words as lines.",
    ],
  },
  {
    slug: "your-turn",
    name: "Your Turn",
    group: "Data and Display",
    icon: MessageIcon,
    description: "The pause where a teacher waits for an answer said out loud.",
    Demo: YourTurnDemo,
    code: `import { YourTurn } from "@/components/ui/your-turn"

<YourTurn
  state="counting"
  seconds={5}
  left={3}
  answer="A maré está a subir."
  translation="The tide is rising."
  onShowAnswer={showAnswer}
/>`,
    use: [
      "Set seconds for each exercise, from 4 to 10. The app keeps the time and passes left.",
      "Size line is the same pause as one line of a transcript.",
      "A soft sound at the start is the app's to play.",
      "For the time left on a test, use Timer.",
    ],
  },
  {
    slug: "link",
    name: "Link",
    group: "Navigation",
    icon: LinkIcon,
    description: "A styled anchor: inline in text, standalone with an arrow, or external with its own icon.",
    Demo: LinkDemo,
    code: `import { Link } from "@/components/ui/link"

<p>Every lesson follows the <Link href="/weather-policy">weather policy</Link>.</p>

<Link variant="standalone" href="/releases">Read the release notes</Link>

<Link href="https://status.mare.pt" external>Maré status page</Link>

// Quiet, in a list of links like a footer's
<Link variant="quiet" href="/instructors">Instructors</Link>

// With the app's router link
<Link render={<RouterLink href="/bookings" />}>Bookings</Link>`,
    use: [
      "Going somewhere: a page, a section or another site. For doing something, use Button.",
      "External links open a new tab and say so to screen readers.",
      "Visited links look the same as the rest.",
      "Quiet is for a list of links, like a site's footer: muted until hovered, no underline.",
    ],
  },
  {
    slug: "marker",
    name: "Marker",
    group: "Conversation",
    icon: HighlighterIcon,
    description: "A system note in a conversation or feed, full width and quiet: who joined, what is loading, where a day starts.",
    Demo: MarkerDemo,
    code: `import { CheckIcon } from "@/components/icons"

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

<Marker>
  <MarkerContent>Maré 2.4 notes updated</MarkerContent>
</Marker>

<Marker variant="separator">
  <MarkerIcon>
    <CheckIcon />
  </MarkerIcon>
  <MarkerContent>Maré 2.4 tagged</MarkerContent>
</Marker>`,
    use: [
      "System notes between messages or steps: a status, an event or a date break.",
      "The separator variant splits a timeline. The border variant suits a list of steps.",
      "Give it a status role when it shows live progress.",
      "Use Alert when the note needs attention, and Message when someone is saying it.",
      "Not a Badge: a Badge labels one thing in a row; a Marker is a line of its own between messages. Not a Separator: use Separator with a label to split content outside a conversation.",
    ],
  },
  {
    slug: "menu",
    name: "Menu",
    group: "Overlays",
    icon: MenuSquareIcon,
    description: "A list of actions that opens from a button.",
    Demo: MenuDemo,
    code: `import { CopyIcon, EyeIcon, MonitorIcon, MoonIcon, PencilIcon, SunIcon, TrashIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"

<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="secondary" />}>
    Booking options
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>Booking</DropdownMenuLabel>
      <DropdownMenuItem>
        <PencilIcon />
        Reschedule
        <DropdownMenuShortcut>
          <Kbd>⌘</Kbd>
          <Kbd>R</Kbd>
        </DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <CopyIcon />
        Duplicate
        <DropdownMenuShortcut>
          <Kbd>⌘</Kbd>
          <Kbd>D</Kbd>
        </DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem defaultChecked>
      <EyeIcon />
      Show on calendar
    </DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuLabel>Theme</DropdownMenuLabel>
      <DropdownMenuRadioGroup defaultValue="Day">
        <DropdownMenuRadioItem value="Day">
          <SunIcon />
          Day
        </DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="Night">
          <MoonIcon />
          Night
        </DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="Both">
          <MonitorIcon />
          Both
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <TrashIcon />
      Delete
      <DropdownMenuShortcut>
        <Kbd>⌘</Kbd>
        <Kbd>⌫</Kbd>
      </DropdownMenuShortcut>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    use: [
      "Actions that do not need to be on screen all the time.",
      "Delete goes last, after a separator.",
      "Explanations go in a Tooltip, not in the menu.",
    ],
  },
  {
    slug: "message",
    name: "Message",
    group: "Conversation",
    icon: MessagesIcon,
    description: "One turn in a conversation, with optional avatar, header and footer around a bubble.",
    Demo: MessageDemo,
    code: `import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent } from "@/components/ui/message"

<Message align="end">
  <MessageContent>
    <Bubble>
      <BubbleContent>What time is the Ericeira lesson on Sun 29 Nov?</BubbleContent>
    </Bubble>
  </MessageContent>
</Message>
<Message>
  <MessageContent>
    <Bubble variant="muted">
      <BubbleContent>09:00 at Praia do Sul.</BubbleContent>
    </Bubble>
  </MessageContent>
</Message>`,
    use: [
      "Each turn in a chat. Align end for the person using the screen and start for everyone else.",
      "Put the text in a Bubble. Add MessageHeader or MessageFooter for names, status and actions.",
      "Wrap a long conversation in Message Scroller so it scrolls and stays on the latest turn.",
    ],
  },
  {
    slug: "message-scroller",
    name: "Message Scroller",
    group: "Conversation",
    icon: FeedLayoutIcon,
    description: "A scrolling chat area that keeps the latest message in view, with a button to jump to the end.",
    Demo: MessageScrollerDemo,
    code: `import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

<div className="h-80">
  <MessageScrollerProvider>
    <MessageScroller>
      <MessageScrollerViewport>
        <MessageScrollerContent>
          <MessageScrollerItem messageId="1" scrollAnchor>
            <Message align="end">
              <MessageContent>Is the Baleal lesson still on for Sun 29 Nov?</MessageContent>
            </Message>
          </MessageScrollerItem>
        </MessageScrollerContent>
      </MessageScrollerViewport>
      <MessageScrollerButton />
    </MessageScroller>
  </MessageScrollerProvider>
</div>`,
    use: [
      "A chat transcript that grows over time.",
      "Give its container a fixed height. It fills that height and scrolls inside it.",
      "Mark the person's own turns as scroll anchors so new replies land in view.",
      "Use Scroll Area for long content that is not a conversation.",
    ],
  },
  {
    slug: "meter",
    name: "Meter",
    group: "Feedback",
    icon: GaugeIcon,
    description: "How much of a known amount is used, like storage or a quota, with tones at high use.",
    Demo: MeterDemo,
    code: `import { Meter } from "@/components/ui/meter"

<Meter label="Storage" value={6.4} max={10} valueText="6.4 of 10 GB" warning={7.5} danger={9} />
<Meter label="Wetsuits out" value={78} valueText="78 of 100" warning={75} danger={90} />`,
    use: [
      "A level that is not a task in progress: storage, seats, a monthly quota.",
      "Set warning and danger so the fill turns tone as it gets full. The text stays neutral. Say the state in valueText when it matters, since tone is colour only.",
      "Blocks need about 240px wide at 60; set fewer blocks in a narrow column.",
      "For how far a task has got, use Progress.",
    ],
  },
  {
    slug: "nav-item",
    name: "Nav Item",
    group: "Navigation",
    icon: SelectedRowIcon,
    description: "A link in a side list, with an optional icon, count and nested links.",
    Demo: NavItemDemo,
    code: `import { LibraryIcon, PaletteIcon } from "@/components/icons"

import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"

<nav aria-label="Maré admin" className="w-60">
  <NavList>
    <NavItem href="/instructors">
      <PaletteIcon />
      Instructors
      <NavItemTrailing>12</NavItemTrailing>
    </NavItem>
    <NavItem href="/bookings">
      <LibraryIcon />
      Bookings
      <NavItemTrailing>68</NavItemTrailing>
    </NavItem>
    <NavItemChildren aria-label="Bookings">
      <NavItem href="/bookings/beginner">Beginner</NavItem>
      <NavItem href="/bookings/improver" active>Improver</NavItem>
    </NavItemChildren>
  </NavList>
</nav>`,
    use: [
      "look=\"plain\" is the row with no icon, as in App Shell's Strip sidebar: quiet grey at rest, the current row on the muted fill; look=\"text\" has no fill at all, for a list of links beside a form.",
      "Moving between pages in a side list, like this Library. Rows go in a NavList, which gives them one gliding hover; inside a Sidebar, put each in SidebarMenuItem.",
      "The current page gets active: aria-current and the selected fill.",
      "Trailing counts and text stay short. Nest one level at most.",
    ],
  },
  {
    slug: "navigation-menu",
    name: "Navigation Menu",
    group: "Navigation",
    icon: NavigationMenuIcon,
    description: "A row of top level links where some open a panel of further links.",
    Demo: NavigationMenuDemo,
    code: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Lessons</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="#">Beginner</NavigationMenuLink>
        <NavigationMenuLink href="#">Improver</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
        Changelog
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    use: [
      "A site's main navigation when sections have sub pages worth previewing.",
      "Every item should lead somewhere.",
      "For actions on the current page use a Menu. For side navigation in an app use Sidebar.",
    ],
  },
  {
    slug: "inbox",
    name: "Inbox",
    group: "Conversation",
    icon: MailIcon,
    description: "Messages in groups down the left, the open one beside them, one at a time on a phone.",
    Demo: InboxDemo,
    code: `import { ArchiveIcon, MapPinIcon } from "@/components/icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Inbox, InboxGroup, InboxItem, InboxMessage, InboxText } from "@/components/ui/inbox"

<Inbox
  open={reading}
  onBack={() => setReading(false)}
  list={
    <InboxGroup label="Needs you">
      <InboxItem
        media={<Avatar><AvatarFallback>LS</AvatarFallback></Avatar>}
        from="Leonor Santos"
        time="09:42"
        subject="Friday doesn't work for me"
        preview="Is there anything on Saturday?"
        unread
        current={openId === "leonor"}
        onClick={() => open("leonor")}
        done={archived && "Archived"}
        onUndo={() => setArchived(false)}
      />
    </InboxGroup>
  }
  tools={
    <Button variant="ghost" size="icon" aria-label="Archive" onClick={() => setArchived(true)}>
      <ArchiveIcon />
    </Button>
  }
>
  <InboxMessage
    subject="Friday doesn't work for me"
    from="Leonor Santos"
    time="Today, 09:42"
    facts={[{ icon: MapPinIcon, label: "Ericeira" }]}
  >
    <InboxText>{message.body}</InboxText>
  </InboxMessage>
</Inbox>`,
    use: [
      "Anywhere people write in and someone answers. In App Shell, with contentAlign fill.",
      "Name the groups for what a message asks (Needs you, Reply ready), not for its date.",
      "`tools` is the bar over the open message: icon buttons with an `aria-label` and a tooltip. It stays while the message scrolls.",
      "What was put away says so in its own row (`done`), with Undo (`onUndo`).",
      "`media` puts a face before each row: on every row or on none.",
      "A reply prepared by an assistant goes under the message as a Diff Review; without one, a Prompt Box.",
    ],
  },
  {
    slug: "schedule",
    name: "Schedule",
    group: "Data and Display",
    icon: CalendarCheckIcon,
    description: "A week by the hour where only what changed stands out, and one day at a time on a phone.",
    Demo: ScheduleDemo,
    code: `import { Schedule } from "@/components/ui/schedule"

<Schedule
  days={["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"]}
  events={[
    { id: "a", date: "2026-12-01", start: "09:00", end: "10:30", title: "Marta Silva", detail: "Beginner, Miguel" },
    { id: "b", date: "2026-12-03", start: "10:00", end: "11:30", title: "Beginner group", detail: "To Friday 10:00", state: "moved" },
    { id: "c", date: "2026-12-04", start: "10:00", end: "11:30", title: "Beginner group", detail: "5, Miguel", state: "new" },
  ]}
  bands={[{ date: "2026-12-03", start: "10:00", end: "16:00", label: "Wind, 38 km/h" }]}
  today="2026-12-02"
  now="09:48"
  onEventSelect={(event) => open(event.id)}
/>`,
    use: [
      "Bookings, shifts and rooms: things with a day and an hour. To pick a date, use Calendar or Date Picker.",
      "Give a state (new, waiting, moved) only to what changed; the rest stays plain.",
      "It fills its parent's height and scrolls inside. Under 576px of its own width it is one day at a time.",
    ],
  },
  {
    slug: "notification-inbox",
    name: "Notification Inbox",
    group: "Feedback",
    icon: BellIcon,
    description: "A bell that opens the notifications waiting for someone, grouped by day, with Mark all read.",
    Demo: NotificationInboxDemo,
    code: `import { CloudRainIcon } from "@/components/icons"
import { Link } from "@/components/ui/link"
import { NotificationInbox, type Notification } from "@/components/ui/notification-inbox"

const notifications: Notification[] = [
  {
    id: "n2",
    title: "Weather hold at Ribeira d'Ilhas",
    description: "Swell under 1 m after 14:00. Two afternoon slots held.",
    time: new Date(2026, 11, 5, 7, 5),
    media: <CloudRainIcon />,
  },
]

<NotificationInbox
  notifications={notifications}
  // Pass the server's time so the first paint matches.
  now={now}
  onSelect={(item) => markRead(item.id)}
  onMarkAllRead={markAllRead}
  // For items with actions: settle it, then set done on the item.
  onAction={(item, action) => settle(item.id, action)}
  foot={<Link href="/settings/notifications">Notification settings</Link>}
/>`,
    use: [
      "Things that happened while someone was away and still need a look: a moved lesson, a reply, a payout.",
      "For a moment's feedback on what someone just did, use Toast. For a notice about the whole page, Banner.",
      "Give an item actions when it asks for something small, so it is answered in the row; set done and it folds to one line.",
      "Choosing a row marks it read and should take people to the thing it is about.",
      "NotificationList is the same list without the bell, for an Inbox page or a panel.",
    ],
  },
  {
    slug: "invoice",
    name: "Invoice",
    group: "Data and Display",
    icon: ReceiptIcon,
    description: "The invoice a customer gets: an A4 page that prints, and a page of its own for a phone.",
    Demo: InvoiceDemo,
    code: `import { Invoice, InvoiceStatus } from "@/components/ui/invoice"
import { invoiceStatus, type InvoiceData } from "@/components/ui/invoice-rules"

const invoice: InvoiceData = {
  number: "MR-2026-118",
  from: { name: "Maré Surf Lessons", lines: ["Av. da Praia 4, 2520 Peniche"] },
  to: { name: "Vento Norte Hotel", lines: ["Rua do Farol 12, 2655 Ericeira"] },
  sent: "2026-12-10",
  due: "2027-01-09",
  vat: 23,
  lines: [{ id: "1", description: "Group lesson, beginner", quantity: 4, price: 18000 }],
  pay: [{ label: "IBAN", value: "PT50 0000 0000 0000 0000 0000 0", copy: true }],
}

<Invoice invoice={invoice} look="auto" picture="/waves.webp" printable />
<InvoiceStatus status={invoiceStatus(invoice, "2026-12-26")} />`,
    use: [
      "Money is whole cents and days are written 2026-12-26, so sums do not drift and a day is the same day everywhere.",
      "look auto for a screen a customer opens: paper where there is room, the phone's page where there is not. A4 on a phone reads at half its size.",
      "printable makes the browser's own Print, or Save as PDF, give the pages and nothing else. A server that makes the PDF file prints the same page.",
      "labels and locale put it in the customer's language while the app stays in its own.",
      "Colour on a status is for what needs someone: overdue and part paid. Paid is green, the rest grey.",
      "sumInvoice, invoiceStatus and invoiceProblem are plain functions in invoice-rules.ts. An app with other rules replaces them there.",
    ],
  },
  {
    slug: "invoice-lines",
    name: "Invoice Lines",
    group: "Inputs",
    icon: InvoiceLinesIcon,
    description: "The lines of an invoice as they are written: what, how many, the price, and what that makes.",
    Demo: InvoiceLinesDemo,
    code: `import * as React from "react"
import { InvoiceLines, newLine } from "@/components/ui/invoice-lines"

function Lines() {
  const [lines, setLines] = React.useState(() => [newLine()])
  return (
    <InvoiceLines
      lines={lines}
      onLinesChange={setLines}
      suggestions={[{ description: "Group lesson, beginner", price: 18000 }]}
    />
  )
}`,
    use: [
      "suggestions are what was sold before. Picking one fills the price and goes on to the quantity.",
      "Enter goes to the next box and, after the last, starts a line. Backspace in an empty line takes it away.",
      "A price is read the way it is typed or pasted: 1250,50 and 1.250,50 and 1,250.50 are the same amount.",
      "onRemove hands back the line and a function that restores it. Give it to a toast with Undo, and never ask first.",
      "On send, pass what invoiceProblem finds as problem: the box is marked, the reason is under it and focus goes there.",
      "vatRates puts a rate on each line. Leave it out while an invoice has one.",
    ],
  },
  {
    slug: "paper",
    name: "Paper",
    group: "Data and Display",
    icon: PaperIcon,
    description: "A4 pages with a table that runs over them, drawn as they print.",
    Demo: PaperDemo,
    code: `import { Paper } from "@/components/ui/paper"

<Paper
  label="Board count"
  lead={<h2>Board count</h2>}
  columns={[{ label: "Board" }, { label: "Dings", align: "end" }]}
  rows={[{ id: "1", cells: ["Board 1", "2"] }]}
  end={<p>Counted by Miguel Costa</p>}
  printable
/>`,
    use: [
      "For a document that leaves the app: an invoice, a quote, a packing list.",
      "It breaks pages by itself: the column titles come again, a row is never cut, and the end keeps a row with it.",
      "It is white with ink on it in Night too, and its text keeps the paper's sizes.",
      "One printable Paper on a screen. For files people upload, use Document Viewer.",
    ],
  },
  {
    slug: "totals",
    name: "Totals",
    group: "Data and Display",
    icon: TotalsIcon,
    description: "The sums at the end of an invoice, a quote or an order.",
    Demo: TotalsDemo,
    code: `import { Totals } from "@/components/ui/totals"

<Totals
  className="max-w-80"
  rows={[
    { label: "Subtotal", value: "€1,430.00" },
    { label: "VAT 23%", value: "€328.90" },
    { label: "Total", value: "€1,758.90", total: true },
  ]}
/>`,
    use: [
      "One row is the total, and it comes last. With a payment on it, what is left takes that place.",
      "A label can hold a control, such as the VAT rate or a discount.",
      "For the foot of a table, use Data Table's totals, which follow its columns.",
    ],
  },
  {
    slug: "number-field",
    name: "Number Field",
    group: "Inputs",
    icon: NumberFieldIcon,
    description: "A field for numbers with steppers, limits, steps and an optional currency or percent sign.",
    Demo: NumberFieldDemo,
    code: `import { NumberField } from "@/components/ui/number-field"

<NumberField aria-label="Students" defaultValue={5} min={1} max={20} />
<NumberField aria-label="Page size" defaultValue={25} step={5} />

<NumberField
  aria-label="Payout in euros"
  prefix="€"
  locale="pt-PT"
  format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
  defaultValue={1250}
/>

<NumberField aria-label="Discount" suffix="%" defaultValue={15} min={0} max={100} />
<NumberField aria-label="Students" disabled />
<NumberField aria-label="Students" invalid />

// Drag the label to change the value: Shift for ten steps, Alt for a tenth.
<NumberField label="Price" aria-label="Lesson price in euros" scrub prefix="€" defaultValue={45} min={0} />`,
    use: [
      "Counts, amounts and percentages. Arrow keys step; Shift steps by ten.",
      "With scrub, drag the label sideways: one step every 2px, Shift for ten, Alt for a tenth. Good for values people tune by feel, such as sizes and prices in a settings panel.",
      "Set min and max so the steppers stop at the limits.",
      "For a rough value on a scale, use Slider.",
    ],
  },
  {
    slug: "orb",
    name: "Orb",
    group: "Ambient",
    icon: OrbIcon,
    description: "A soft, slowly turning orb in the theme's colours, for a hero or an empty canvas.",
    Demo: OrbDemo,
    code: `import { Orb } from "@/components/ui/orb"

<Orb tone="ink" className="size-40" />
<Orb tone="sea" className="size-40" />
<Orb tone="dusk" className="size-40" />

<div className="aspect-video w-full">
  <Orb interactive size={0.8} />
</div>

<Orb className="size-24" size={0.7} intensity={0.6} speed={0.5} />`,
    use: [
      "One per screen, as the picture in a hero or behind an empty canvas. It moves from load, the named exception beside the landing field.",
      "Ink fits every screen; Sea and Dusk only where colour is the point.",
      "For your own colours, set --orb-1, --orb-2 and --orb-3 on the Orb or above it, a Day and a Night value each.",
      "Never behind text that must be read, and never as a loading state: use Spinner.",
    ],
  },
  {
    slug: "page-column",
    name: "Page Column",
    group: "Layout",
    icon: PageColumnIcon,
    description: "Says what kind of page this is, once, and every piece inside takes its type, gaps, widths and control height.",
    Demo: PageColumnDemo,
    code: `import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/ui/stat-card"
import {
  FocusedColumn,
  PageActions,
  PageRow,
  PageSection,
  PageSections,
  ReadingColumn,
} from "@/components/ui/page-column"

// An essay, a lesson, docs: words 560 wide, pictures and tables 680.
<ReadingColumn>{/* Page Header, Media Slot, Prose, Note, Table */}</ReadingColumn>

// The same page inside a frame of your own: the type and widths, nothing else.
<ReadingColumn bare>{/* the lesson, with your own gaps */}</ReadingColumn>

// A form, settings, one step: one column, 400 wide, controls 32 tall.
<FocusedColumn>{/* Page Header, Cards of fields, the one button */}</FocusedColumn>

// In an app or on a site: sections a page apart, things of one kind in a row.
<PageSections>
  <PageRow>
    <StatCard label="Lessons today" value="9" />
    <StatCard label="To confirm" value="2" />
  </PageRow>
  <PageSection>
    {/* a Page Header with size="section", then its content */}
    <PageActions>
      <Button>Book a lesson</Button>
    </PageActions>
  </PageSection>
</PageSections>`,
    use: [
      "Four kinds of page, and the container says which: App Shell for an app, Reading Column for reading, Site Column for a site, Focused Column for a form. Write plain pieces inside, with no looks, sizes or gaps of their own.",
      "In a frame of your own (a top bar, a tab bar, a back link), put the content in `<ReadingColumn bare>`: words `560px`, pictures and tables `680px` or the frame's width if that is less, with no padding and no gaps. Without it, Word List, Forms Table, Question and the other reading pieces take an app's sizes.",
      "Reading: body `17px` on `28px`, title `44px` on `52px` (`32px` on `40px` on a phone), sections `64px` apart. Cards draw no box.",
      "Focused: controls `32px` tall (`44px` under a finger), groups `48px` apart held by their titles, no boxes and no rules. End with one filled button.",
      "PageSections stacks a page's sections at its section gap: `40px` in an app, `128px` on a site. PageSection holds a heading and its content; wide lets the content run to `680px` on a site.",
      "PageRow puts things of one kind in equal columns, as many as fit; three become one column on a phone. PageActions puts buttons in a row.",
      "In App Shell's panel both columns drop their own padding.",
    ],
  },
  {
    slug: "page-header",
    name: "Page Header",
    group: "Layout",
    icon: HeadingIcon,
    description: "The top of a page: an optional Breadcrumb, the title, a subtitle and the page's actions.",
    Demo: PageHeaderDemo,
    code: `import { CopyIcon, DownloadIcon } from "@/components/icons"

import { Breadcrumb } from "@/components/ui/breadcrumb"
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"

<PageHeader>
  <Breadcrumb>{/* Releases / Maré app / Maré 2.4 */}</Breadcrumb>
  <PageHeaderRow>
    <PageHeaderContent>
      <PageHeaderTitle>Maré 2.4</PageHeaderTitle>
      <PageHeaderDescription>Owned by Tiago Mendes. Tag due Fri 4 Dec.</PageHeaderDescription>
    </PageHeaderContent>
    <PageHeaderActions
      secondary={[{ label: "Duplicate", icon: CopyIcon }, { label: "Export", icon: DownloadIcon }]}
      primary={{ label: "Tag release" }}
    />
  </PageHeaderRow>
</PageHeader>

// Centred, heading a section of a site, its title an h2
<PageHeader align="center">
  <PageHeaderRow>
    <PageHeaderContent>
      <PageHeaderTitle level={2}>Lessons for every tide</PageHeaderTitle>
      <PageHeaderDescription>Small groups on seven beaches.</PageHeaderDescription>
    </PageHeaderContent>
  </PageHeaderRow>
</PageHeader>`,
    use: [
      "look=\"toprow\" is an app panel's first row, 28px tall: the page's own 236px Search Input truly centred and the actions at the end. The trail goes in App Shell's top strip, not here; a page with no search or actions has no top row.",
      "Once at the top of each page, with the one main action on the end.",
      "On a site, align center heads a section where what follows is centred too; level sets the heading tag (one h1 a page, h2 for each section).",
      "It answers its own width: under 448px the secondary actions fold into a More menu.",
      "Leave the Breadcrumb out on top level pages.",
      "Under an eyebrow, the title takes size=\"heading\": 18px on 24px, weight 500.",
      "A site's front page title takes size=\"display\": 32px on 36px, weight 500, wrapping balanced instead of cut. Once a page, as its h1.",
    ],
  },
  {
    slug: "page-strip",
    name: "Page Strip",
    group: "Navigation",
    icon: PageStripIcon,
    description: "Where a paged read is and the way through it: a back button, five page numbers and a filled next button in one pill.",
    Demo: PageStripDemo,
    code: `import { PageStrip } from "@/components/ui/page-strip"

// Back, five numbers, next: each goes to its page.
<PageStrip pages={pages} page={page} spread onPageChange={setPage} />

// A picture: numbers only, hidden from screen readers.
<PageStrip pages={pages} page={page} />`,
    use: [
      "A `32px` pill on the muted fill: a raised back button, five page numbers around the current one (ink, then muted, then quiet), and a next button filled in Primary. Numbers keep two digits under 100.",
      "In a spread both pages are one place (\"08 09\"). A marked page has a small brand dot under its number.",
      "With `onPageChange` the numbers and buttons go to their page, named with its title and state; without it the strip is a picture, numbers only, hidden from screen readers. `buttons={false}` keeps the numbers and drops back and next.",
    ],
  },
  {
    slug: "reader",
    name: "Reader",
    group: "Layout",
    icon: ReaderIcon,
    description: "What stands inside a long read and at its end: sections, a quiet table, and what comes next.",
    Demo: ReaderDemo,
    code: `import { ReaderNext, ReaderSection, ReaderTable } from "@/components/ui/reader"

<ReaderSection title="The pop up" body={paragraphs}>
  <ReaderTable rows={[["One", "Hands beside the chest, push"]]} />
</ReaderSection>
<ReaderNext actions={<Buttons />} title="Next in this handbook" items={next} />`,
    use: [
      "`ReaderSection` is a heading over body text, both in ink; `strong` words stand out in medium, for the ones that matter (a term, a phrase to learn).",
      "`ReaderTable` puts terms beside their details in a frame with thin rules, as wide as the page's pictures.",
      "`ReaderNext` ends the read: actions `44px` tall, a rule, then what comes next with small covers.",
      "Open the read with Intro Card and give its sections to Section Reader, which shows them as one scroll, as pages or as a grid.",
    ],
  },
  {
    slug: "pagination",
    name: "Pagination",
    group: "Navigation",
    icon: PageDotsIcon,
    description: "Links for moving between pages of a long list.",
    Demo: PaginationDemo,
    code: `import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    use: [
      "Under a table or list when people need to jump to a known page or share a link to one.",
      "For feeds people just read through, load more as they scroll instead.",
      "Keep it with the list it controls.",
    ],
  },
  {
    slug: "password-input",
    name: "Password Input",
    group: "Inputs",
    icon: PasswordFieldIcon,
    description: "A password field with a Show and Hide button and an optional strength hint.",
    Demo: PasswordInputDemo,
    code: `import { FieldError } from "@/components/ui/field"
import { PasswordInput } from "@/components/ui/password-input"

<PasswordInput aria-label="Password" />
<PasswordInput aria-label="New password" strength />

<PasswordInput aria-label="Password" invalid />
<FieldError>Use 8 or more characters.</FieldError>`,
    use: [
      "Signing in and choosing a password.",
      "Add the strength hint only when a new password is being chosen.",
      "Say the rules up front, under the field, rather than only after a failed try.",
    ],
  },
  {
    slug: "period-picker",
    name: "Period Picker",
    group: "Selection and Pickers",
    icon: CalendarRangeIcon,
    description: "A report's period: a month, quarter, year or custom range, stepped with Previous and Next.",
    Demo: PeriodPickerDemo,
    code: `import { useState } from "react"
import { PeriodPicker, type Period } from "@/components/ui/period-picker"

const [period, setPeriod] = useState<Period>({ kind: "month", key: "2026-10" })

<PeriodPicker
  value={period}
  onValueChange={setPeriod}
  // The days the data covers: nothing outside them can be picked.
  bounds={{ from: new Date(2025, 0, 1), to: new Date(2026, 10, 30) }}
  // A dot on a month with data missing, or with none.
  status={(period) => (period.kind === "month" && period.key === "2026-11" ? "partial" : undefined)}
  presets={[{ label: "Summer 2026", from: new Date(2026, 5, 1), to: new Date(2026, 8, 30) }]}
/>

// Only some views.
<PeriodPicker defaultValue={{ kind: "quarter", key: "2026-Q3" }} kinds={["month", "quarter"]} />`,
    use: [
      "The period a report, a statement or a dashboard shows, where people step back and forth.",
      "Months are \"2026-09\", quarters \"2026-Q3\", years \"2026\"; custom is a from and a to. periodRange gives any period's first and last day.",
      "Give bounds so no one lands on a period with nothing in it, and status so a half-filled month says so.",
      "For one date or a booking's range, use Date Picker.",
    ],
  },
  {
    slug: "popover",
    name: "Popover",
    group: "Overlays",
    icon: PopoverIcon,
    description: "A small panel that opens next to a button and stays open until dismissed.",
    Demo: PopoverDemo,
    code: `import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>Maré 2.4</PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Maré 2.4</PopoverTitle>
      <PopoverDescription>Tag due Fri 4 Dec.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
    use: [
      "A quick detail or a short edit without leaving the page. It can hold fields and buttons.",
      "For a hint on hover use Tooltip.",
      "For a task that needs full attention use Dialog.",
    ],
  },
  {
    slug: "progress",
    name: "Progress",
    group: "Feedback",
    icon: QuotaBarIcon,
    description: "A bar that shows how far a task has got.",
    Demo: ProgressDemo,
    code: `import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

<Progress value={56}>
  <ProgressLabel>Maré 2.4</ProgressLabel>
  <ProgressValue />
</Progress>`,
    use: [
      "When the amount done is known, like an upload or a checklist.",
      "Give it a label so people know what is filling up.",
      "When the end is unknown, use Spinner. To let people set a value, use Slider.",
    ],
  },
  {
    slug: "prompt-box",
    name: "Prompt Box",
    group: "Conversation",
    icon: PromptComposerIcon,
    description: "The composer for an AI chat, with a tray above it that says what the model is doing, step by step.",
    Demo: PromptBoxDemo,
    code: `import { PaperclipIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import { PromptBox } from "@/components/ui/prompt-box"

<PromptBox
  aria-label="Message the Maré assistant"
  running={running}
  steps={steps}
  onSend={ask}
  onStop={stop}
  attach={<Button variant="ghost" size="icon" aria-label="Attach files"><PaperclipIcon /></Button>}
  model={modelPopup}
/>`,
    use: [
      "The input at the foot of an assistant or agent chat.",
      "Enter sends, Shift Enter breaks the line. Pass each step as it starts; the tray folds away when running ends.",
      "For a plain message thread between people, use Textarea with a Button.",
    ],
  },
  {
    slug: "pulse",
    name: "Pulse",
    group: "Conversation",
    icon: PulseIcon,
    description: "What an assistant is doing right now, in seven states: the Orb in a breathing air of dots from 48px up, a ball of dots below.",
    Demo: PulseDemo,
    code: `import { Pulse } from "@/components/ui/pulse"

// Beside a reply, in a row, and as the assistant's avatar.
<Pulse state="thinking" size="sm" />
<Pulse state="searching" size="md" />
<Pulse state="speaking" size="lg" level={voiceLevel} />

// Any size in px. The label is what a screen reader hears.
<Pulse state="error" size={128} label="The payouts file did not load" />

// A mark that answers a press: it wobbles from where it was pressed,
// throws off dots, then settles back into its state.
<Pulse state="thinking" size={96} pressable />`,
    use: [
      "Say what the assistant is doing: idle, listening, thinking, searching, speaking, done or error. States blend; change state as the work moves on.",
      "sm (20px) beside a line of text, md (28px) in a row, lg (64px) or larger as the assistant's avatar. From 48px up it wraps the Orb, so keep those to a few per screen.",
      "Pass level (0 to 1) from the microphone or the voice to drive listening and speaking; without it a gentle made up cadence stands in.",
      "pressable makes it answer a click, Enter or Space with a jelly wobble and a spray of dots, settling back within about a second. Off by default; nothing moves under reduced motion or paused. Best from 64px up.",
      "For a plain wait with no assistant, use Spinner. For decoration with no state, use Orb.",
    ],
  },
  {
    slug: "prose",
    name: "Prose",
    group: "Data and Display",
    icon: PilcrowIcon,
    description: "Formatted text from Markdown on António's type: headings, lists, code, quotes and tables.",
    Demo: ProseDemo,
    code: `import { Prose } from "@/components/ui/prose"

// Render the Markdown with what the app already uses, then put the result
// in Prose. It styles the elements; it parses nothing itself.
<Prose>
  <h2>Saturday at Ribeira d'Ilhas</h2>
  <p>Swell drops to <strong>1.2 m</strong> by the afternoon.</p>
  <ul>
    <li>10:30 improver group, 6 of 8 places</li>
    <li>15:00 beginners, moved from <code>slot_7f3a92</code></li>
  </ul>
  <blockquote>Wind turns onshore after 16:00.</blockquote>
</Prose>

// For a comment or a note in a narrow panel.
<Prose size="sm">{comment}</Prose>`,
    use: [
      textRule,
      "Text written by someone else, or by an agent: an answer in a Message, a doc page, a comment, a release note.",
      "Headings stay small (16px at most) so an answer never shouts over the screen around it.",
      "`size=\"book\"` is for reading at length (a lesson, a long read): `17px` on `28px`, headings at `24px` and `20px`, paragraphs `20px` apart.",
      "For a code sample people copy, use Code Block; inside Prose a pre is a plain block.",
      "Text the app writes itself (labels, descriptions) uses Text, not Prose.",
    ],
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    group: "Selection and Pickers",
    icon: RadioGroupIcon,
    description: "A set of options where only one can be picked.",
    Demo: RadioGroupDemo,
    code: `import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<FieldSet>
  <FieldLegend>Lesson</FieldLegend>
  <RadioGroup defaultValue="Beginner">
    <Field orientation="horizontal">
      <RadioGroupItem value="Beginner" id="lesson-beginner" />
      <FieldLabel htmlFor="lesson-beginner" className="font-normal">Beginner</FieldLabel>
    </Field>
    <Field orientation="horizontal">
      <RadioGroupItem value="Improver" id="lesson-improver" />
      <FieldLabel htmlFor="lesson-improver" className="font-normal">Improver</FieldLabel>
    </Field>
  </RadioGroup>
</FieldSet>`,
    use: [
      "Two to five options where seeing them all helps the choice. Only one can be on.",
      "For longer lists use Select.",
      "For on or off settings use Switch or Checkbox.",
    ],
  },
  {
    slug: "rating",
    name: "Rating",
    group: "Selection and Pickers",
    icon: StarIcon,
    description: "Five marks to give a score, or to show one read only, halves included.",
    Demo: RatingDemo,
    code: `import { Rating, RatingDisplay } from "@/components/ui/rating"

<Rating aria-label="Rate the Beginner lesson" value={score} onValueChange={setScore} />

<RatingDisplay value={4.5} />`,
    use: [
      "A quick score from 1 to 5. Arrow keys move it, like any radio group.",
      "Read only shows averages, with halves, next to the number of reviews.",
      "For a precise score, use Number Field or Slider.",
    ],
  },
  {
    slug: "resizable",
    name: "Resizable",
    group: "Layout",
    icon: ResizableIcon,
    description: "Panels side by side or stacked, with a divider that drags to resize them.",
    Demo: ResizableDemo,
    code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

// Every handle learns the widths it is let go at. With an id, the group
// keeps them in this browser; forgetLearnedWidths(id) clears them.
<div className="h-48 w-md max-w-full">
  <ResizablePanelGroup id="bookings" orientation="horizontal" className="rounded-lg border">
    <ResizablePanel defaultSize="30%" minSize={128}>Bookings</ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="70%" minSize={128}>Lesson</ResizablePanel>
  </ResizablePanelGroup>
</div>`,
    use: [
      "Work screens where people choose how much room each pane gets, like a preview next to code.",
      "The group fills its parent, so give the parent a fixed height. Give panels a minimum size in px so their content stays whole.",
      "For fixed layouts use a plain grid. For a collapsing app menu use Sidebar.",
    ],
  },
  {
    slug: "rolling-counter",
    name: "Rolling Counter",
    group: "Data and Display",
    icon: NumberFormatIcon,
    description: "A number whose digits roll like an odometer when it changes. Only the digits that change move.",
    Demo: RollingCounterDemo,
    code: `import { RollingCounter } from "@/components/ui/rolling-counter"

<RollingCounter value={bookingsToday} />
<RollingCounter value={45} format={{ style: "currency", currency: "EUR" }} />
<RollingCounter value={0.62} format={{ style: "percent" }} />`,
    use: [
      "A live figure people watch change: bookings today, a running total, a price that follows a choice.",
      "format takes number format options, so thousands, currency and percent come out right for the locale.",
      "Screen readers hear the final value once. For a figure that never changes, use plain text.",
    ],
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    group: "Layout",
    icon: ScrollAreaIcon,
    description: "A box with its own scrollbar for content taller or wider than the space.",
    Demo: ScrollAreaDemo,
    code: `import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

<ScrollArea className="h-72 w-48 rounded-md border">
  <div className="p-4">{/* long list of bookings */}</div>
</ScrollArea>

<ScrollArea className="w-96 rounded-md border p-4">
  <div className="flex gap-4">{/* wide row of surf spots */}</div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>`,
    use: [
      "A list that must stay inside a fixed box, like a panel or popover, with a scrollbar that matches the theme.",
      "Add a horizontal ScrollBar for wide rows.",
      "If the whole page can scroll, let it scroll normally.",
    ],
  },
  {
    slug: "search-input",
    name: "Search Input",
    group: "Inputs",
    icon: SearchIcon,
    description: "A search field with a clear button, a loading state, a shortcut key cap, and a form that opens from an icon.",
    Demo: SearchInputDemo,
    code: `import { SearchInput } from "@/components/ui/search-input"

<SearchInput aria-label="Search bookings" placeholder="Search bookings" shortcut="⌘K" />
<SearchInput aria-label="Search instructors" defaultValue="Miguel Costa" />
<SearchInput aria-label="Search releases" value={query} onValueChange={setQuery} loading={loading} />
<SearchInput expandable aria-label="Search lessons" placeholder="Search lessons" />`,
    use: [
      pickRule,
      "Searching or filtering a page or list. Escape and the clear button empty it.",
      "Show the spinner while results load, in place of the clear button.",
      "expandable rests as a 28px icon in a crowded toolbar and opens to its full width on click or focus. Escape or leaving it empty closes it.",
      "In an app, a list's own search is expandable and sits in the list's controls row, so it never reads as the app's search in App Shell's top strip.",
      "To search the whole site from anywhere, use Command.",
    ],
  },
  {
    slug: "segmented-control",
    name: "Segmented Control",
    group: "Actions",
    icon: SegmentedControlIcon,
    description: "A few options on one track where exactly one is on, like a view or a theme.",
    Demo: SegmentedControlDemo,
    code: `import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

<SegmentedControl aria-label="Lesson" defaultValue="beginner">
  <SegmentedControlItem value="beginner">Beginner</SegmentedControlItem>
  <SegmentedControlItem value="improver">Improver</SegmentedControlItem>
  <SegmentedControlItem value="private">Private</SegmentedControlItem>
</SegmentedControl>

<SegmentedControl aria-label="Period" defaultValue="month" fullWidth size="sm">
  <SegmentedControlItem value="week">Week</SegmentedControlItem>
  <SegmentedControlItem value="month">Month</SegmentedControlItem>
</SegmentedControl>`,
    use: [
      "Two to five short options that switch a view or a setting at once.",
      "One is always on. For on and off buttons where several can be on, use Toggle Group.",
      "For more options, or ones with long names, use Select or Tabs.",
    ],
  },
  {
    slug: "select",
    name: "Select",
    group: "Selection and Pickers",
    icon: DropdownIcon,
    description: "Picks one value from a short list.",
    Demo: SelectDemo,
    code: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

<Select defaultValue="Ericeira">
  <SelectTrigger id="school">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Ericeira">Ericeira</SelectItem>
    <SelectItem value="Nazaré">Nazaré</SelectItem>
  </SelectContent>
</Select>`,
    use: [
      "One choice from about 3 to 10 options.",
      "In a form, put it in a Field with a FieldLabel.",
      "In a row of settings, look quiet on the trigger: the value opens where it stands, with no box.",
      "For 2 options that switch something on or off, use a Switch.",
    ],
  },
  {
    slug: "separator",
    name: "Separator",
    group: "Layout",
    icon: HorizontalRuleIcon,
    description: "A thin line that divides content, across or upright, with an optional label on the line.",
    Demo: SeparatorDemo,
    code: `import { Separator } from "@/components/ui/separator"

<Separator label="or" />
<Separator label="Today" align="start" />

<div className="flex h-5 items-center gap-4 text-sm">
  <div>Bookings</div>
  <Separator orientation="vertical" />
  <div>Schools</div>
  <Separator orientation="vertical" />
  <div>Payouts</div>
</div>`,
    use: [
      "Splitting groups that sit close together, like links in a row or rows in a list.",
      "Upright lines need a parent with a height. Vertical separators take no label.",
      "A label centred for a choice between two ways, like a code or a passkey; at the start for a heading over a run of items, like a day in a feed. Keep it to a word or two.",
      "If spacing alone makes the groups clear, leave the line out.",
    ],
  },
  {
    slug: "sheet",
    name: "Sheet",
    group: "Overlays",
    icon: SideSheetIcon,
    description: "A panel that slides in from an edge of the screen over the page.",
    Demo: SheetDemo,
    code: `import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>Edit lesson</SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Edit lesson</SheetTitle>
      <SheetDescription>Changes apply to new bookings after saving.</SheetDescription>
    </SheetHeader>
    <SheetFooter>
      <Button type="submit">Save lesson</Button>
      <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
    use: [
      "Editing or inspecting something without leaving the page, like a lesson or a row in a table.",
      "It suits longer forms and detail views.",
      "For a short question or a confirmation, use Dialog. For navigation that stays on screen, use Sidebar.",
      "Any of four sides, no swipe. For a sheet on a phone that people swipe down to close, use Drawer.",
    ],
  },
  {
    slug: "shortcut-sheet",
    name: "Shortcut Sheet",
    group: "Overlays",
    icon: KeyboardIcon,
    description: "Every keyboard shortcut on one dialog that opens on ?, grouped and filterable.",
    Demo: ShortcutSheetDemo,
    code: `import { ShortcutSheet, type ShortcutGroup } from "@/components/ui/shortcut-sheet"

const groups: ShortcutGroup[] = [
  {
    title: "Global",
    shortcuts: [
      { label: "Search", keys: ["⌘", "K"] },
      { label: "Fold the sidebar", keys: ["⌘", "B"] },
    ],
  },
  {
    title: "Go to",
    // A sequence: G, then I.
    shortcuts: [{ label: "Inbox", keys: [["G"], ["I"]] }],
  },
]

// Mount it once, near the app's root: it listens for ? itself.
<ShortcutSheet groups={groups} />

// Opened from a Help menu instead: control it and turn the key off.
<ShortcutSheet groups={groups} open={open} onOpenChange={setOpen} hotkey={false} />`,
    use: [
      "One per app, mounted once, listing every shortcut the app has, so ? always answers.",
      "Write keys as the app shows them on that system (⌘ on a Mac, Ctrl elsewhere).",
      "? never fires while someone is typing in a field.",
      "For one shortcut beside its action, put a Kbd in the menu row or the tooltip instead.",
    ],
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    group: "Layout",
    icon: PanelLeftIcon,
    description: "The main side navigation for an app, with a header, menu groups and a footer. It can collapse.",
    Demo: SidebarDemo,
    code: `import {
  BookOpenIcon,
  ChevronDownIcon,
  ClockIcon,
  FileTextIcon,
  HomeIcon,
  LayersIcon,
  MenuSquareIcon,
  TagIcon,
} from "@/components/icons"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { NavItem, NavItemTrailing } from "@/components/ui/nav-item"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

// Projects, Lessons and Recents fold the same way. Recents starts closed.
const groups = [
  {
    title: "Projects",
    open: true,
    items: [
      { title: "Maré 2.4", icon: TagIcon },
      { title: "Help centre", icon: BookOpenIcon },
    ],
  },
  {
    title: "Lessons",
    open: true,
    items: [
      { title: "Lesson plans", icon: FileTextIcon },
      { title: "Timetable", icon: MenuSquareIcon },
    ],
  },
  {
    title: "Recents",
    open: false,
    items: [
      { title: "Booking MR-4820", icon: ClockIcon },
      { title: "Weather holds", icon: LayersIcon },
    ],
  },
]

<SidebarProvider>
  <Sidebar>
    <SidebarHeader>Maré</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <NavItem href="#" active>
                <HomeIcon />
                Overview
              </NavItem>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <NavItem href="#">
                <TagIcon />
                Releases
                <NavItemTrailing>1</NavItemTrailing>
              </NavItem>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      {groups.map((group) => (
        <Collapsible key={group.title} defaultOpen={group.open}>
          <SidebarGroup>
            <SidebarGroupLabel render={<CollapsibleTrigger />}>
              {group.title}
              <ChevronDownIcon className="ml-auto size-3.5" />
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <NavItem href="#">
                        <item.icon />
                        {item.title}
                      </NavItem>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      ))}
    </SidebarContent>
    <SidebarFooter>António Ferreira</SidebarFooter>
    <SidebarRail />
  </Sidebar>
  <SidebarInset>
    <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <span className="text-sm font-medium">Overview</span>
    </header>
  </SidebarInset>
</SidebarProvider>`,
    use: [
      "Once per app, for the top level sections people move between all day.",
      "It collapses to give the page more room. With collapsible=\"icon\" it folds to a 48px rail: every icon sits in one 32px column, open and folded, labels start at 48px and fade as the edge passes, and a row's fill becomes a square round its icon. Lead each row with its icon, and a large row with a 32px Brand Mark or Avatar.",
      "For a few sections on one page, use Tabs. For a temporary panel, use Sheet.",
    ],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    group: "Feedback",
    icon: SkeletonLoaderIcon,
    description: "A grey placeholder that shows the shape of content while it loads.",
    Demo: SkeletonDemo,
    code: `import { Skeleton } from "@/components/ui/skeleton"

<div className="flex items-center gap-4">
  <Skeleton className="size-10 rounded-full" />
  <div className="grid gap-2">
    <Skeleton className="h-4 w-[150px]" />
    <Skeleton className="h-4 w-[100px]" />
  </div>
</div>`,
    use: [
      "When the layout of what is loading is known, like a card, a list or a table.",
      "Match the real shape so nothing jumps when it arrives.",
      "For a short wait on a single action, use Spinner instead.",
    ],
  },
  {
    slug: "slider",
    name: "Slider",
    group: "Selection and Pickers",
    icon: SliderHorizontalIcon,
    description: "A track with one or more handles for picking a value or a range.",
    Demo: SliderDemo,
    code: `import { Slider } from "@/components/ui/slider"

const sizes = [
  { value: 0, label: "XS" },
  { value: 25, label: "S" },
  { value: 50, label: "M" },
  { value: 75, label: "L" },
  { value: 100, label: "XL" },
]

<Slider label="Alert volume" defaultValue={64} />
<Slider label="Wetsuit size" marks={sizes} defaultValue={50} />
<Slider label="Lesson places filled" defaultValue={100} />
<Slider label="Lesson price" defaultValue={[20, 80]} format={(v) => "€" + v} />
<Slider label="Lesson hours" min={6} max={22} minGap={2} defaultValue={[9, 11]} />
<Slider label="Alert volume" defaultValue={40} disabled />
<Slider defaultValue={50} orientation="vertical" aria-label="Swell, Ericeira" />`,
    use: [
      "When a rough value is fine and seeing the position helps, like opacity or volume.",
      "Give defaultValue two numbers for a range, like a price or a time window. Set minGap when the two ends must stay apart.",
      "When the exact number matters, use a Number Field, or two for a range.",
    ],
  },
  {
    slug: "sounds",
    name: "Sounds",
    group: "Feedback",
    icon: MusicIcon,
    description: "Eighteen short sounds drawn in code, a small player for them, and the switch that turns them off.",
    Demo: SoundsDemo,
    code: `import { Button } from "@/components/ui/button"
import { SoundToggle } from "@/components/ui/sound-toggle"
import { playSound, useSounds } from "@/components/ui/use-sounds"

const READY = ["success", "miss", "complete"] as const

function Quiz() {
  useSounds(READY) // draws them ahead; fades them when the screen goes
  return (
    <>
      <SoundToggle />
      <Button onClick={() => playSound("success")}>Check</Button>
    </>
  )
}`,
    use: [
      "A sound answers something the person did. Never on load, hover, scroll or typing.",
      "It never says anything alone: the screen shows the same thing.",
      "Any screen with sounds has Sound Toggle in reach.",
      "A sound that belongs to a movement is not played when reduced motion skips the movement.",
      "Work tools start with `defaultOn: false`. Games and learning may start on.",
      "Two families. Toy is for games and learning; Soft is shorter, lower and quieter, for work apps. Keep to one on a screen.",
      "Toy. `success`: something went right. `miss`: not this time. `complete`: a whole thing finished. `end`: stopped early. `shuffle`: cards shuffled twice over.",
      "Soft. `tap`: a button pressed. `on` and `off`: a switch turned. `copy`: something copied. `send` and `receive`: a message. `notify`: something needs a look. `saved`: saved, or went right. `done`: a long job finished. `undo`: a step taken back. `remove`: something deleted. `warning`: check before going on. `error`: it did not work.",
      "`configureSounds({ storageKey, defaultOn })` goes once at the top level of a client file the app always loads. The key holds `true` or `false`, so a choice an app already stores that way is kept.",
      "`hushSounds()` fades out what is sounding. Call it when speech or a recording starts: speech always wins.",
      "`wakeSounds({ ready: \"shuffle\", busy: 3500 })` goes in the tap when the sound itself comes later.",
      "`playSound(mySound)` plays a `Sound` the app draws with `mallet`, `felt`, `bubble`, `whistle` and `brush`, or one from `makeShuffle`. Define it outside components: it is kept by identity.",
    ],
  },
  {
    slug: "spinner",
    name: "Spinner",
    group: "Feedback",
    icon: LoaderCircleIcon,
    description: "A small looping mark that shows something is in progress.",
    Demo: SpinnerDemo,
    code: `import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

<Spinner variant="ticks" className="size-7" />
<Spinner variant="ring" className="size-7" />
<Spinner variant="dots" className="size-7" />
<Spinner variant="bars" className="size-7" />
<Spinner variant="pixels" className="size-7" />
<Spinner variant="arc" className="size-7" />

<Button>
  <Spinner data-icon="inline-start" /> Saving
</Button>

<Spinner className="size-3" />
<Spinner />
<Spinner className="size-6" />`,
    use: [
      "Short waits tied to one action, inside a button, badge or field. Disable the button while it spins.",
      "For whole sections that are loading, use Skeleton.",
      "For measurable progress, use Progress.",
    ],
  },
  {
    slug: "split-layout",
    name: "Split Layout",
    group: "Layout",
    icon: SplitLayoutIcon,
    description: "Two cards side by side that fill the app panel, with an optional bar card pinned under them.",
    Demo: SplitLayoutDemo,
    code: `import { AppShell } from "@/components/ui/app-shell"
import { SplitLayout } from "@/components/ui/split-layout"

// The layout fills the panel.
<AppShell brand={brand} nav={nav} contentAlign="fill">
  <SplitLayout
    align={{ start: "center" }}
    stackOrder="end-first"
    start={<DaysInTheWater />}
    end={<NextLesson />}
    foot={<LevelBar />}
  />
</AppShell>`,
    use: [
      "Cards have a `6px` radius and a `1px` border, `12px` apart and `12px` in from the panel, on the faint brand ground (`ground=\"plain\"` for the panel's own). `foot` is a `44px` bar card `12px` under them, as Paged Reader's folio.",
      "From a `1000px` panel the cards share the row by `ratio` (`1:1` default) and fill its height, each scrolling on its own. Below, they stack and scroll; `stackOrder=\"end-first\"` puts the end card on top.",
      "`align=\"center\"` centres a card's content both ways, per card with `{ start, end }`. Cards have `24px` of room inside, `48px` once `512px` wide; `inset=\"none\"` for a picture to the edge. Without `end`, one card fills the row.",
    ],
  },
  {
    slug: "stat-card",
    name: "Stat Card",
    group: "Data and Display",
    icon: KpiCardIcon,
    description: "One number with its label, its change and an optional sparkline.",
    Demo: StatCardDemo,
    code: `import { StatCard } from "@/components/ui/stat-card"

<StatCard
  label="Bookings"
  value="104"
  change={{ value: "35", direction: "up" }}
  caption="since Monday"
  sparkline={[41, 44, 52, 63, 68, 81, 104]}
/>

<StatCard
  label="Open tickets"
  value="12"
  change={{ value: "8", direction: "down", good: "down" }}
/>`,
    use: [
      "look=\"tab\" inside StatCardTabs: a row of metrics as one radio group, the chosen one on the card surface, driving what sits under it.",
      "A dashboard's headline numbers, three or four in a row.",
      "Only the change takes a status colour. Set good to \"down\" when a fall is good news.",
      "For a trend that needs reading, use Chart.",
    ],
  },
  {
    slug: "status-dot",
    name: "Status Dot",
    group: "Data and Display",
    icon: StatusDotIcon,
    description: "A small dot in a status tone, alone or with a label. It never pulses.",
    Demo: StatusDotDemo,
    code: `import { StatusDot } from "@/components/ui/status-dot"

<StatusDot tone="success">Confirmed</StatusDot>
<StatusDot tone="info">Awaiting the school</StatusDot>
<StatusDot tone="warning">Weather hold</StatusDot>
<StatusDot tone="destructive">Payment failed</StatusDot>
<StatusDot>Draft</StatusDot>

<StatusDot tone="success" aria-label="Online" />`,
    use: [
      "A status next to a name in a list, a table or a header.",
      "Always with a label or an aria-label. Colour alone does not say the status.",
      "For a status people act on, a Badge reads louder.",
    ],
  },
  {
    slug: "stepper",
    name: "Stepper",
    group: "Navigation",
    icon: SolutionStepsIcon,
    description: "The steps of a flow, done, current, upcoming or in error, across or down.",
    Demo: StepperDemo,
    code: `import { Stepper, StepperItem } from "@/components/ui/stepper"

<Stepper aria-label="Release steps">
  <StepperItem status="done" title="Draft" description="Notes written" />
  <StepperItem status="done" title="Review" description="Two approvals" />
  <StepperItem status="current" title="Tag" description="Due Fri 4 Dec" />
  <StepperItem status="upcoming" title="Publish" description="To web and iOS" />
</Stepper>

<Stepper aria-label="Import steps">
  <StepperItem status="done" title="Upload" />
  <StepperItem status="error" title="Check prices" />
  <StepperItem status="upcoming" title="Map schools" />
</Stepper>

<Stepper orientation="vertical" aria-label="Setup steps">
  <StepperItem status="error" title="Connect payouts" description="The bank did not answer." />
</Stepper>

// Plain, for how something works: no status; across from 672px, down below
<Stepper look="plain" orientation="responsive" aria-label="A day on the coast">
  <StepperItem title="Pick a beach" description="Seven schools, Ericeira to Sagres." />
  <StepperItem title="Catch a wave" description="Surf lessons for beginners and pros alike." />
</Stepper>`,
    use: [
      "A flow of three to six steps, like a setup or an import, so people see how far they are: a done step fills its square, the current one is tinted, an upcoming one only outlined, and the line runs dark as far as the flow got.",
      "Horizontal over a form, vertical beside it or for longer step names.",
      "For one question at a time, use Questionnaire.",
      "Look plain explains rather than tracks: every step the same mark, a ruler tick as the Slider draws its steps, with the number before the title; no status. Orientation responsive answers the Stepper's own width.",
      "A step's children sit 8 under its description: the current step's own action, for a checklist done from the list itself. Give an action to the current step only.",
    ],
  },
  {
    slug: "swatch-picker",
    name: "Swatch Picker",
    group: "Selection and Pickers",
    icon: PaletteIcon,
    description: "Pick a colour for a tag or a category from the theme's tokens, never a free colour.",
    Demo: SwatchPickerDemo,
    code: `import { useState } from "react"
import { Swatch, SwatchPicker, swatchSets } from "@/components/ui/swatch-picker"

// The value is a token's name, so it follows Day, Night and brand.css.
const [token, setToken] = useState<string | null>("swatch-2")

<SwatchPicker aria-label="Tag colour" value={token} onValueChange={setToken} />

// Cobalt and the status colours, with a first swatch for no colour.
<SwatchPicker aria-label="Label colour" swatches={swatchSets.accents} none="No colour" />

// Your own brand tokens: --brand-1 in brand.css is "brand-1".
<SwatchPicker swatches={[{ token: "brand-1", label: "Sea" }]} />

// The dot alone, in a trigger, a tag or a legend.
<Swatch token={token} />`,
    use: [
      "A colour people give to their own things: a tag, a calendar category, a label.",
      "Save the token's name and paint with var(--name), so the colour follows Day and Night.",
      "Put it in a Popover when the choice is rare; inline when it is the point of the form.",
      "Never for brand or theme colours themselves: those live in brand.css.",
    ],
  },
  {
    slug: "switch",
    name: "Switch",
    group: "Selection and Pickers",
    icon: ToggleOnIcon,
    description: "Turns a setting on or off, straight away.",
    Demo: SwitchDemo,
    code: `import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Switch id="show-in-app" defaultChecked />
  <Label htmlFor="show-in-app">Show in the app</Label>
</div>`,
    use: [
      "Settings that take effect the moment they change.",
      "Always with a label, visible or aria-label.",
    ],
  },
  {
    slug: "table",
    name: "Table",
    group: "Data and Display",
    icon: TableIcon,
    description: "Rows of records with the same columns.",
    Demo: TableDemo,
    code: `import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableTotalRow,
} from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>School</TableHead>
      <TableHead className="text-right">Students</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Ericeira</TableCell>
      <TableCell className="text-right tabular-nums">14</TableCell>
    </TableRow>
    <TableRow data-state="selected">
      <TableCell>Peniche, Baleal</TableCell>
      <TableCell className="text-right tabular-nums">7</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell>Total</TableCell>
      <TableCell className="text-right tabular-nums">21</TableCell>
    </TableRow>
  </TableFooter>
</Table>

// A group row folds the rows after it in its TableBody. Its label cell
// spans two columns; the cell passed in sits under Students.
<TableBody id="lisbon">
  <TableGroupRow open={open} onOpenChange={setOpen} label="Lisbon coast" detail="2 schools" span={2} controls="lisbon">
    <TableCell className="text-right tabular-nums">20</TableCell>
  </TableGroupRow>
  {open && rows}
</TableBody>

// A totals foot: quiet subtotals, then the bottom line. kind "attention"
// marks a figure that does not add up.
<TableFooter>
  <TableTotalRow kind="subtotal">
    <TableCell colSpan={3}>VAT 23%</TableCell>
    <TableCell numeric className="text-right">€234.14</TableCell>
  </TableTotalRow>
  <TableTotalRow kind="total">
    <TableCell colSpan={3}>Payout</TableCell>
    <TableCell numeric className="text-right">€1,252.14</TableCell>
  </TableTotalRow>
</TableFooter>`,
    use: [
      "Lists that people scan, compare or sort.",
      "Numbers align right in tabular figures. Secondary columns in body grey.",
      "A footer row holds totals. Mark a chosen row with data-state=\"selected\".",
      "For several totals, Table Total Row: subtotals first, the total last, an attention line only for a figure that does not add up.",
      "Table Group Row heads a group of rows and folds them. For groups that sort and filter too, use Data Table's groups.",
      "More columns than a phone has room for: `folds` on the Table, `fold` on the heads and cells that leave under 576px, and Table Fold inside another cell for what they held.",
    ],
  },
  {
    slug: "glass-top",
    name: "Glass Top",
    group: "Navigation",
    icon: GlassTopIcon,
    description: "The top of a page on a phone and a tablet: clear glass buttons over the page, and its name between them once the title has scrolled away.",
    Demo: GlassTopDemo,
    code: `import Link from "next/link"
import { ChevronLeftIcon, ListViewIcon } from "@/components/icons"
import { ClearButton, GlassTop } from "@/components/ui/glass-top"

// The capsule takes its name from the page's own h1.
<GlassTop
  className="lg:hidden"
  title
  tag="A1.2"
  media={<Image src={cover} alt="" />}
  start={
    <ClearButton label="Back to the course" render={<Link href="/course" />}>
      <ChevronLeftIcon />
    </ClearButton>
  }
  end={
    <ClearButton label="Contents" onClick={openContents}>
      <ListViewIcon />
    </ClearButton>
  }
/>`,
    use: [
      "Made for a phone and a tablet. On a desktop it stands behind Glass Nav: the mark at one end, the actions at the other, no capsule.",
      "On a main page: the app's mark at the start, two or three actions in a Clear Group at the end, and no capsule, since the title is in the page.",
      "Inside something: Back at the start, one action at the end, and title, so the page says its name while you read.",
      "A picture that leads runs under it to the top edge. The fade comes only once the page has scrolled.",
      "A page with no picture leaves about 80px at its top, so the title starts clear of the buttons.",
      "Clear Panel is the same glass for a list or a form over a picture. It follows Day and Night.",
      "In a box that scrolls on its own, pass the box as scroller.",
    ],
  },
  {
    slug: "glass-nav",
    name: "Glass Nav",
    group: "Navigation",
    icon: GlassNavIcon,
    description: "An app's few main places on one bar of glass that floats over the page.",
    Demo: GlassNavDemo,
    code: `import Link from "next/link"
import { HomeIcon, LibraryIcon, ListViewIcon, SearchIcon } from "@/components/icons"
import { GlassButton, GlassNav } from "@/components/ui/glass-nav"

// One bar in the layout: at the top on a desktop, at the foot on a phone.
<div className="fixed inset-x-0 bottom-4 flex justify-center gap-2 lg:top-5 lg:bottom-auto">
  <GlassNav
    label="Main"
    link={Link}
    items={[
      { label: "Today", href: "/", icon: HomeIcon, active: true },
      { label: "Course", href: "/course", icon: ListViewIcon },
      { label: "Library", href: "/library", icon: LibraryIcon },
    ]}
  />
  <GlassButton label="Search" keys="/" onClick={openSearch}>
    <SearchIcon />
  </GlassButton>
</div>`,
    use: [
      "3 to 5 places. More than that belongs in App Shell's list.",
      "The place you are in shows its icon and its name. The rest are icons, with a tooltip under a pointer.",
      "On a phone, a finger slid along the bar opens each name in turn and goes where it is lifted.",
      "The glass is light by Day and smoked by Night, and solid enough to read over a white page, a painting or a photograph.",
      "Leave room at the page's foot on a phone, so the last line clears the bar.",
      "Glass Button is one round control in the same glass. Glass Bar is the bare material for controls of your own.",
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    group: "Navigation",
    icon: TabsIcon,
    description: "Switches between views of the same thing, in place.",
    Demo: TabsDemo,
    code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// A set width, so nothing moves when the panel changes.
<Tabs defaultValue="overview" className="w-96">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="lessons">Lessons</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
  <TabsContent value="lessons">...</TabsContent>
</Tabs>`,
    use: [
      "2 to 5 views of one subject, where only one shows at a time.",
      "Not for moving between pages. That is the Nav item.",
    ],
  },
  {
    slug: "tags-input",
    name: "Tags Input",
    group: "Inputs",
    icon: TagInputIcon,
    description: "A field that turns typed words into removable chips, with an optional limit and suggestions.",
    Demo: TagsInputDemo,
    code: `import { TagsInput } from "@/components/ui/tags-input"

<TagsInput aria-label="Labels" placeholder="Add a label" defaultValue={["Maré 2.4", "iOS"]} />
<TagsInput aria-label="Reviewers" max={3} />
<TagsInput aria-label="Surf spots" suggestions={["Ericeira", "Nazaré", "Peniche"]} />`,
    use: [
      "Free labels, keywords or email addresses. Enter adds, Backspace removes the last.",
      "Add suggestions when there is a known list; free text is still allowed.",
      "When only listed options are allowed, use Combobox with multiple.",
    ],
  },
  {
    slug: "text",
    name: "Text",
    group: "Data and Display",
    icon: AlignLeftIcon,
    description: "Muted body text for notes around a form or list. A Link inside keeps its colour.",
    Demo: TextDemo,
    code: `import { Link } from "@/components/ui/link"
import { Text } from "@/components/ui/text"

<Text>
  New to Maré? <Link href="/sign-up">Create an account</Link>
</Text>

<Text variant="strong">Maré</Text>
<Text variant="small">© 2026 Maré, Lisbon</Text>
<Text variant="figure">€180</Text>
<Text variant="figure" size="display">€180</Text>

// Eyebrow: the small label above a title.
<Text variant="eyebrow">Lesson 3 of 8</Text>`,
    use: [
      textRule,
      "A line that is not a label, a description or an error: the way to the other form, a sent message.",
      "Under a field use Field Description; for a page's subtitle use Page Header.",
      "Variants for a site: strong (a name beside its Brand Mark, a column's heading), small (the small print) and figure (one large number, like a price). A figure at size=\"display\" takes the display step, 32px, for the prices on a pricing page. trim starts a line at its capitals' top, to line up with a box beside it, as a footer's column names with the Brand Mark.",
      "eyebrow is the small label above a title: 12px, weight 500, quiet, in sentence case. No uppercase and no letter spacing. The title under it is Page Header's title at size=\"heading\", 18px on 24px.",
    ],
  },
  {
    slug: "textarea",
    name: "Textarea",
    group: "Inputs",
    icon: TextareaIcon,
    description: "A text field for several lines of text, at a fixed height or growing with its content.",
    Demo: TextareaDemo,
    code: `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

// Fixed: holds its height, with a resize handle.
<Textarea mode="fixed" aria-label="Release notes" />

// Auto grow: grows to 160px, then scrolls with ticks. No handle.
<Textarea mode="grow" aria-label="Release notes" />

<Field>
  <FieldLabel htmlFor="notes">Release notes</FieldLabel>
  <Textarea id="notes" rows={4} />
  <FieldDescription>Shown in the app after the update.</FieldDescription>
</Field>
<Textarea aria-invalid placeholder="Add a note" />
<Textarea disabled />`,
    use: [
      "Notes, descriptions and messages that run past one line.",
      "Wrap it in Field for a label and help text.",
      "For a name, a value or anything short, use Input.",
    ],
  },
  {
    slug: "time-picker",
    name: "Time Picker",
    group: "Selection and Pickers",
    icon: ClockIcon,
    description: "A time field with hour and minute segments, 24 or 12 hour, stepped by arrow keys.",
    Demo: TimePickerDemo,
    code: `import { DateTimePicker, TimePicker } from "@/components/ui/time-picker"

<TimePicker aria-label="Ericeira lesson" defaultValue="14:30" />
<TimePicker aria-label="Call with Miguel Costa" hourCycle={12} defaultValue="09:00" />
<TimePicker aria-label="Lesson slot" step={15} defaultValue="10:15" />
<TimePicker aria-label="Tide check" step={5} defaultValue="07:35" />
<TimePicker aria-label="Ericeira lesson" disabled />

<DateTimePicker
  aria-label="Maré 2.4 tag"
  defaultDate={new Date(2026, 11, 4)}
  defaultTime="16:00"
  step={15}
/>`,
    use: [
      "A time of day. Type the digits, or step with the arrow keys; Left and Right move between parts.",
      "Set step in minutes: 1, 5, 10, 15, 30 or 60, 15 by default. The arrow keys move by it, and a typed time rounds to the nearest step on leaving the field.",
      "Use Date Time Picker when the date and time are one moment.",
    ],
  },
  {
    slug: "timeline",
    name: "Timeline",
    group: "Data and Display",
    icon: HistoryIcon,
    description: "An activity feed grouped by day: who did what, status changes and when.",
    Demo: TimelineDemo,
    code: `import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { StatusDot } from "@/components/ui/status-dot"
import {
  Timeline,
  TimelineContent,
  TimelineGroup,
  TimelineItem,
  TimelineMark,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

<Timeline>
  <TimelineGroup label="Today">
    <TimelineItem>
      <TimelineMark>
        <Avatar size="sm"><AvatarFallback>TA</AvatarFallback></Avatar>
      </TimelineMark>
      <TimelineContent>
        <TimelineTitle><strong>Tomás Amaro</strong> booked a Beginner lesson in Ericeira</TimelineTitle>
        <TimelineTime dateTime="2026-11-28T16:40">16:40</TimelineTime>
      </TimelineContent>
    </TimelineItem>
    <TimelineItem>
      <TimelineMark><StatusDot tone="success" /></TimelineMark>
      <TimelineContent>
        <TimelineTitle><strong>Booking MR-4820</strong> moved from Pending to Confirmed</TimelineTitle>
        <TimelineTime dateTime="2026-11-28T15:05">15:05</TimelineTime>
      </TimelineContent>
    </TimelineItem>
  </TimelineGroup>
</Timeline>`,
    use: [
      "The history of a record or a project: edits, comments and status changes, newest first.",
      "A person's change gets their Avatar; a status change gets a Status Dot in the new status's tone.",
      "For the steps of one running process, use Trace.",
    ],
  },
  {
    slug: "timer",
    name: "Timer",
    group: "Data and Display",
    icon: TimerIcon,
    description: "The time left on a test, a pill for a sticky row: counting down, paused, the last minutes and time up.",
    Demo: TimerDemo,
    code: `import { Timer } from "@/components/ui/timer"

<Timer duration={45 * 60} running={!paused} warnAt={300} onTimeUp={handIn} />`,
    use: [
      "A muted pill `36px` tall, for a sticky row. Give it duration and it counts down by itself; pass remaining instead when the app keeps the time.",
      "It turns the warning ink in the last warnAt seconds and says Time's up at zero, calling onTimeUp once. Screen readers hear both, not every second.",
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    group: "Feedback",
    icon: ToastIcon,
    description: "A short message that appears in a corner after an action, then goes away on its own.",
    Demo: ToastDemo,
    code: `import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

<Button onClick={() => toast.add({ type: "success", title: "Lesson saved" })}>
  Save lesson
</Button>
<Toaster />`,
    use: [
      "Confirming something just happened, like a save or a delete. Offer Undo where possible.",
      "Keep it to one line. Several stack as a deck; hovering or focusing the deck fans them out to read.",
      "It enters from the bottom right corner and, timed out or closed, slides out to the right. A swiped toast keeps going the way it was swiped.",
      "If people must read or answer it, use Dialog or Alert instead. Mount one Toaster per app.",
    ],
  },
  {
    slug: "toggle",
    name: "Toggle",
    group: "Actions",
    icon: BoldIcon,
    description: "A button that stays pressed or unpressed, for turning one option on or off.",
    Demo: ToggleDemo,
    code: `import { BoldIcon } from "@/components/icons"

import { Toggle } from "@/components/ui/toggle"

<Toggle aria-label="Bold" defaultPressed>
  <BoldIcon />
</Toggle>
<Toggle variant="outline" size="sm">Small</Toggle>
<Toggle disabled>Tide alerts</Toggle>`,
    use: [
      "A single on or off option in a toolbar, like bold or pin. Give icon only toggles an aria-label.",
      "For a setting in a form, use Switch or Checkbox.",
      "For a set of related options, use Toggle Group.",
    ],
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    group: "Actions",
    icon: AlignCenterIcon,
    description: "A row of on and off buttons where several can be on, like formatting or filters.",
    Demo: ToggleGroupDemo,
    code: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup variant="outline" spacing={0} defaultValue={["beginner"]}>
  <ToggleGroupItem value="beginner">Beginner</ToggleGroupItem>
  <ToggleGroupItem value="improver">Improver</ToggleGroupItem>
  <ToggleGroupItem value="private">Private</ToggleGroupItem>
</ToggleGroup>`,
    use: [
      "A few short options that change a view, like a lesson level or sort order.",
      "Add multiple when more than one can be on.",
      "`size=\"touch\"` is 44px tall, for choices on a sheet.",
      "To switch between whole panels of content, use Tabs. In a form, use Radio Group.",
    ],
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    group: "Navigation",
    icon: FloatingToolbarIcon,
    description: "A row of buttons, toggles and menus with one Tab stop and arrow keys between them, or a dock that grows under the pointer.",
    Demo: ToolbarDemo,
    code: `import { BoldIcon, ItalicIcon, LinkIcon, SchoolIcon, TicketIcon } from "@/components/icons"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"

<Toolbar aria-label="Text formatting">
  <DropdownMenu>
    <DropdownMenuTrigger render={<ToolbarButton />}>Body</DropdownMenuTrigger>
    <DropdownMenuContent>{/* Title, Heading, Body */}</DropdownMenuContent>
  </DropdownMenu>
  <ToolbarSeparator />
  <ToggleGroup multiple aria-label="Style">
    <ToolbarButton render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
      <BoldIcon />
    </ToolbarButton>
    <ToolbarButton render={<ToggleGroupItem value="italic" aria-label="Italic" />}>
      <ItalicIcon />
    </ToolbarButton>
  </ToggleGroup>
  <ToolbarSeparator />
  <ToolbarButton size="icon" aria-label="Add link">
    <LinkIcon />
  </ToolbarButton>
</Toolbar>

// Dock: the button under the pointer grows, its neighbours a little less.
<Toolbar variant="dock" aria-label="Maré">
  <ToolbarButton size="icon" aria-label="Bookings" tooltip="Bookings">
    <TicketIcon />
  </ToolbarButton>
  <ToolbarButton size="icon" aria-label="Schools" tooltip="Schools">
    <SchoolIcon />
  </ToolbarButton>
  {/* Instructors, Payouts, Messages, Settings */}
</Toolbar>`,
    use: [
      "Tools for an editor or a canvas, grouped by job with separators.",
      "One Tab stop: Tab reaches the bar, the arrow keys move inside it.",
      "The dock is for a short row of icon only places or tools, each with a tooltip. It stays still on touch and with reduced motion.",
      "`docked` is for a task's screen: below `640px` the bar runs the full width of the window's bottom edge, clear of a phone's home bar. Leave room for it under the last line, and set `viewport-fit=cover` so the phone gives its safe area. Course Frame takes `barDocked`.",
      "For a few page actions, plain Buttons are simpler.",
    ],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    group: "Overlays",
    icon: TooltipIcon,
    description: "A small label that appears on hover or focus to explain a control.",
    Demo: TooltipDemo,
    code: `import { InfoIcon } from "@/components/icons"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

<Tooltip>
  <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Tide info" />}>
    <InfoIcon />
  </TooltipTrigger>
  <TooltipContent side="top">High tide at 14:20</TooltipContent>
</Tooltip>

<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />}>Schools</TooltipTrigger>
  <TooltipContent hint="Every school, north to south">Schools</TooltipContent>
</Tooltip>`,
    use: [
      "Naming an icon button or showing a shortcut. Keep it to a few words.",
      "Add a hint for a second line that says what is behind a control.",
      "Never put anything people need only in a tooltip.",
      "For richer content, use Hover Card or Popover.",
      "On a disabled button, wrap it in a span trigger and give the Button focusableWhenDisabled, so the reason it is off reaches the keyboard too.",
    ],
  },
  {
    slug: "tour",
    name: "Tour",
    group: "Overlays",
    icon: TourIcon,
    description: "A guided walk through a screen, one step at a time, each a small card pointing at a part of it.",
    Demo: TourDemo,
    code: `import { CircleHelpIcon } from "@/components/icons"
import { AppShell } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Tour, type TourStep } from "@/components/ui/tour"

const steps: TourStep[] = [
  // No target: a centred welcome, with its own eyebrow and button.
  {
    eyebrow: "Welcome",
    title: "Welcome to Maré",
    body: "A quick look round the back office.",
    nextLabel: "Show me around",
  },
  // A ref, a selector or a function that finds the element.
  { target: searchRef, side: "bottom", title: "Find anything", body: "Press ⌘K from any screen." },
  { target: "[data-tour=help]", side: "bottom", align: "end", title: "Help is always here" },
]

// The app decides when it shows and remembers that it was seen.
<Tour
  steps={steps}
  open={open}
  onOpenChange={setOpen}
  onFinish={() => markSeen("tour")}
  onSkip={() => markSeen("tour")}
/>

// Help in every screen's top strip: App Shell's stripEnd.
<AppShell
  stripEnd={
    <Button variant="ghost" size="icon" aria-label="Help" data-tour="help">
      <CircleHelpIcon />
    </Button>
  }
/>`,
    use: [
      "A first run after sign-up, or a new part of a screen: three to six steps, each one idea.",
      "A step with no target, or one whose target is hidden (a folded sidebar, a phone), shows in the middle.",
      "Esc skips, the arrows go back and next. Below `768px` the card docks to the bottom, above App Shell's dock.",
      "It stores nothing: remember in the app that it was seen, and offer it again from Help.",
      "A step can set its own `eyebrow` and `nextLabel`, such as Welcome and Show me around on a first step; `eyebrow: null` hides the line.",
      "Every label is a prop (`labels`), so the tour reads in the app's own language.",
    ],
  },
  {
    slug: "trace",
    name: "Trace",
    group: "Conversation",
    icon: VerticalTimelineIcon,
    description: "A list of steps an agent or process took, each with a status and optional detail.",
    Demo: TraceDemo,
    code: `import { TerminalIcon } from "@/components/icons"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

<Trace>
  <TraceLine status="running">
    <TraceTitle>Checking 42 bookings for weather holds</TraceTitle>
  </TraceLine>
  <TraceCollapsible>
    <TraceCollapsibleTrigger>
      <TraceLine>
        <TraceIcon><TerminalIcon /></TraceIcon>
        <TraceTitle>Ran the type check on mare-app</TraceTitle>
      </TraceLine>
    </TraceCollapsibleTrigger>
    <TraceCollapsibleContent>No type errors in app/bookings.</TraceCollapsibleContent>
  </TraceCollapsible>
</Trace>`,
    use: [
      "The steps behind a result, like an agent's tool calls or a build log, with running, error and pending states.",
      "Steps with output can open.",
      "For a plain ordered list of tasks, use Item or Table instead.",
    ],
  },
  {
    slug: "tree-view",
    name: "Tree View",
    group: "Data and Display",
    icon: TreeViewIcon,
    description: "Nested folders and files that open and close, with keyboard moves between rows.",
    Demo: TreeViewDemo,
    code: `import { FileCodeIcon } from "@/components/icons"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"

const files: TreeNode[] = [
  {
    id: "bookings",
    name: "app/bookings",
    children: [
      { id: "page", name: "page.tsx", icon: FileCodeIcon },
      { id: "refund", name: "refund.ts", icon: FileCodeIcon },
    ],
  },
  { id: "changelog", name: "CHANGELOG.md" },
]

<TreeView
  aria-label="mare-app files"
  items={files}
  defaultExpanded={["bookings"]}
  defaultSelected="page"
/>`,
    use: [
      "Hierarchies people browse and pick from: files, folders, nested categories.",
      "Arrow keys move and open, Home and End jump, Enter picks.",
      "For two levels of links in an app's navigation, use Sidebar with Nav item.",
    ],
  },
  {
    slug: "truncate",
    name: "Truncate",
    group: "Data and Display",
    icon: TextTruncateIcon,
    description: "Long text cut to a few lines with Show more, or to one line with the rest in a Tooltip.",
    Demo: TruncateDemo,
    code: `import { Truncate, TruncateLine } from "@/components/ui/truncate"

<Truncate lines={3}>{releaseNote}</Truncate>

<TruncateLine>Move Saturday's beginner lessons to Sunday morning</TruncateLine>
<TruncateLine cut="middle">waiver-marta-silva-ericeira-signed.pdf</TruncateLine>
<TruncateLine cut="start">mare-app/app/bookings/booking-card-actions.tsx</TruncateLine>`,
    use: [
      "Notes and descriptions that would push the rest of a view down.",
      "TruncateLine for names and paths in tight columns. Its Tooltip shows only when the text is cut.",
      cutRule,
      "TruncateText is the cut alone, without the Tooltip, for text inside a button, a link or Attachment.",
      "Never cut text people must read in full to act, like an error.",
    ],
  },
  {
    slug: "word-tiles",
    name: "Word Tiles",
    group: "Inputs",
    icon: WordTilesIcon,
    description: "Build a sentence from words in a tray, with a few that do not belong; Check marks it.",
    Demo: WordTilesDemo,
    code: `import { WordTiles } from "@/components/ui/word-tiles"

<WordTiles
  tiles={["O", "Natal", "é", "em", "dezembro"]}
  distractors={["no", "está"]}
  lang="pt-PT"
  why="Months take em."
/>`,
    use: [
      "The words come sorted, so their order never gives the answer away. Tap a word to add it, tap it in the sentence to send it back.",
      "Marks like Answer Field: a sentence wrong only on accents is almost.",
    ],
  },
  {
    slug: "word-card",
    name: "Word Card",
    group: "Data and Display",
    icon: WordCardIcon,
    description: "A word to learn as a small card: the word, its meaning and a listen button.",
    Demo: WordCardDemo,
    code: `import { WordCard } from "@/components/ui/word-card"

<WordCard term="o pico" meaning="the peak, where a wave breaks first" onListen={() => play("o pico")} />`,
    use: [
      "Two across in a lesson's words section. The listen button is named after the word."
    ],
  },
  {
    slug: "word-list",
    name: "Word List",
    group: "Data and Display",
    icon: LibraryIcon,
    description: "Words to learn as rows with their kind, meaning, status and listen, and sentences with their translations.",
    Demo: WordListDemo,
    code: `import { SentenceList, WordList } from "@/components/ui/word-list"

<WordList words={[{ term: "a onda", meaning: "the wave", kind: "fem.", status: "known" }]} onListen={play} />
<SentenceList sentences={[{ text: "A maré está a subir.", translation: "The tide is coming in." }]} onListen={play} />`,
    use: [
      "From `640px` the word, meaning, status and listen sit in columns; on a phone the meaning goes under the word and the status hides.",
      "Status is a Badge: New, Learning or Known. `lang` (default `pt-PT`) marks the words' language."
    ],
  },
  {
    slug: "job-tree",
    name: "Job Tree",
    group: "Conversation",
    icon: JobTreeIcon,
    description: "One job split between helpers, each saying how far it is, where the one that needs an answer asks for it.",
    Demo: JobTreeDemo,
    code: `import { Button } from "@/components/ui/button"
import { Job, JobTree, JobTreeRoot } from "@/components/ui/job-tree"

<JobTree>
  <JobTreeRoot>Plan the August classes</JobTreeRoot>
  <Job name="Matching teachers" state="working" progress={60} note="60%" />
  <Job name="Friday evenings" state="asking" note="Waits for you">
    <p className="text-sm">Marta is away on the 14th. Ask Miguel?</p>
    <Button onClick={askMiguel}>Ask Miguel</Button>
  </Job>
</JobTree>`,
    use: [
      "For two to six jobs that run side by side. For one job step by step, use Trace.",
      "States: waiting, working, asking, done and left. Children show while it asks.",
      "Only one job should ask at a time.",
    ],
  },
  {
    slug: "activity-strip",
    name: "Activity Strip",
    group: "Conversation",
    icon: ActivityStripIcon,
    description: "What is running now, on a strip that hangs from the top edge and opens into every step so far.",
    Demo: ActivityStripDemo,
    code: `import { ActivityStrip } from "@/components/ui/activity-strip"

<div className="relative">
  <ActivityStrip
    steps={[{ label: "Reading the forecast", result: "1.2 m" }, { label: "Writing to the class" }]}
    current={1}
    doneLabel="The 9:30 class is ready"
  />
</div>`,
    use: [
      "Its frame has to be relative; in the body it hangs from the window.",
      "`current` is the step at work, or the number of steps once all is done.",
      "One to a page.",
    ],
  },
  {
    slug: "spending-limit",
    name: "Spending Limit",
    group: "Data and Display",
    icon: SpendingLimitIcon,
    description: "What has been spent and by whom, as a field of dots, with a line to drag to say where it stops.",
    Demo: SpendingLimitDemo,
    code: `import { SpendingLimit } from "@/components/ui/spending-limit"

<SpendingLimit
  title="Assistant, August"
  spenders={[{ label: "Bookings", amount: 4.2 }, { label: "Messages", amount: 2.35 }]}
  limit={limit}
  max={20}
  onLimitChange={setLimit}
  running={running}
  onRunningChange={setRunning}
/>`,
    use: [
      "Up to four spenders: each has its own strength of ink.",
      "The limit never goes under what is already spent.",
      "Leave out `onRunningChange` where nothing can be paused.",
    ],
  },
  {
    slug: "call-card",
    name: "Call Card",
    group: "Conversation",
    icon: CallCardIcon,
    description: "A call that is on: who is in it, who is talking and for how long, with a button to join.",
    Demo: CallCardDemo,
    code: `import { CallCard } from "@/components/ui/call-card"

<CallCard
  title="Monday, before the first class"
  seconds={754}
  people={people}
  talking="marta"
  joined={joined}
  onJoinedChange={setJoined}
/>`,
    use: [
      "`people` take an Avatar as `media`.",
      "The app holds the call; this shows it and asks for things.",
      "The microphone, the camera and the screen come once you are in.",
    ],
  },
  {
    slug: "site-fill",
    name: "Site Fill",
    group: "Inputs",
    icon: SiteFillIcon,
    description: "A form that fills itself from a website, field by field, and says what the site did not.",
    Demo: SiteFillDemo,
    code: `import { SiteFill } from "@/components/ui/site-fill"

<SiteFill
  fields={[{ key: "name", label: "Name" }, { key: "phone", label: "Phone" }]}
  reading={reading}
  found={found}
  onRead={readSite}
/>`,
    use: [
      "The app reads the site and hands over `found`.",
      "A value left out of `found` shows as not on the site. Never guess one.",
      "Let people change every field afterwards in the form it fills.",
    ],
  },
  {
    slug: "setup-view",
    name: "Setup View",
    group: "Layout",
    icon: SetupViewIcon,
    description: "A question on one side and the app itself on the other, moving in on the part the answer changes.",
    Demo: SetupViewDemo,
    code: `import { SetupPart, SetupView } from "@/components/ui/setup-view"

<SetupView
  onDone={finish}
  steps={[
    { id: "name", question: "What is it called?", answer: <NameField />, zoom: 1.7, at: "0% 0%" },
    { id: "all", question: "That is it" },
  ]}
>
  <SetupPart step="name">{name}</SetupPart>
</SetupView>`,
    use: [
      "Three to five questions, each with one short answer.",
      "Wrap each part of the picture in Setup Part with its step.",
      "End on a step with no zoom, so the whole is seen once.",
    ],
  },
  {
    slug: "picture-questions",
    name: "Picture Questions",
    group: "Data and Display",
    icon: PictureQuestionsIcon,
    description: "The questions people ask before they book, each with a picture that comes into focus with its answer.",
    Demo: PictureQuestionsDemo,
    code: `import { PictureQuestions } from "@/components/ui/picture-questions"

<PictureQuestions
  questions={[
    { question: "What if it rains?", answer: "We go in the rain.", picture: "/rain.webp" },
  ]}
/>`,
    use: [
      "Three to five questions. For more, use Accordion.",
      "Each picture has to say something about its answer.",
    ],
  },
  {
    slug: "opening-bar",
    name: "Opening Bar",
    group: "Navigation",
    icon: OpeningBarIcon,
    description: "A small bar over a site's picture that opens downward into the whole menu, in large type.",
    Demo: OpeningBarDemo,
    code: `import { OpeningBar } from "@/components/ui/opening-bar"

<OpeningBar
  className="absolute inset-x-3 top-3"
  links={[{ label: "Classes", href: "/classes" }, { label: "Find us", href: "/find-us" }]}
  aside="Ericeira, 17°"
/>`,
    use: [
      "For three to six pages over a full picture.",
      "Dark in Day and Night, as it stands on a picture.",
    ],
  },
  {
    slug: "page-lines",
    name: "Page Lines",
    group: "Navigation",
    icon: PageLinesIcon,
    description: "A line for each part of a long page, which fills as it is read and takes you there.",
    Demo: PageLinesDemo,
    code: `import { PageLines } from "@/components/ui/page-lines"

<PageLines
  side="right"
  className="fixed top-1/2 right-3 -translate-y-1/2"
  parts={[{ id: "arrive", title: "When to arrive" }, { id: "bring", title: "What to bring" }]}
/>`,
    use: [
      "Each `id` is the id of that part's element on the page.",
      "For four to twelve parts. A course has Course Outline.",
    ],
  },
  {
    slug: "quick-question",
    name: "Quick Question",
    group: "Feedback",
    icon: QuickQuestionIcon,
    description: "One question with two or three plain words for an answer. It thanks and leaves on its own.",
    Demo: QuickQuestionDemo,
    code: `import { QuickQuestion } from "@/components/ui/quick-question"

<div className="relative">
  <QuickQuestion question="Was booking easy?" answers={["Yes", "Almost", "No"]} onAnswer={save} />
</div>`,
    use: [
      "Ask right after the thing it is about, once.",
      "Two or three answers, a word or two each.",
      "More than one question is the Questionnaire screen.",
    ],
  },
  {
    slug: "drop-note",
    name: "Drop Note",
    group: "Feedback",
    icon: DropNoteIcon,
    description: "A way to write to the people behind a page: a drop that lands at its foot and opens into a note.",
    Demo: DropNoteDemo,
    code: `import { DropNote } from "@/components/ui/drop-note"

<div className="relative">
  <DropNote onSend={(text) => send(text)} />
</div>`,
    use: [
      "It fills its frame, which has to be relative, and lets the page under it be used.",
      "One to a page, and never beside a chat button.",
    ],
  },
  {
    slug: "slide-to-confirm",
    name: "Slide to Confirm",
    group: "Actions",
    icon: SlideToConfirmIcon,
    description: "A knob to drag all the way across, for the thing on a phone that cannot be taken back.",
    Demo: SlideToConfirmDemo,
    code: `import { SlideToConfirm } from "@/components/ui/slide-to-confirm"

<SlideToConfirm doneLabel="Calling the beach" onConfirm={call}>
  Slide to call the beach
</SlideToConfirm>`,
    use: [
      "For a call, a payment or a door: things done standing up, with one thumb.",
      "On a desktop, use Alert Dialog or Confirm Popover.",
      "Give it a new `key` to use it again.",
    ],
  },
  {
    slug: "discount-code",
    name: "Discount Code",
    group: "Inputs",
    icon: DiscountCodeIcon,
    description: "The field where a code goes at the till. When it works it turns over into a ticket, and the price rolls.",
    Demo: DiscountCodeDemo,
    code: `import { DiscountCode, PriceCut } from "@/components/ui/discount-code"

<PriceCut price={160} off={applied ? 0.25 : 0} />
<DiscountCode applied={applied} failed={failed} onApply={check} onRemove={() => setApplied(null)} />`,
    use: [
      "The app checks the code: `checking` while it does, `failed` when it does not work.",
      "Price Cut strikes the old price and rolls to the new one.",
    ],
  },
  {
    slug: "price-builder",
    name: "Price Builder",
    group: "Inputs",
    icon: PriceBuilderIcon,
    description: "For something with no fixed price: how often, how many and what else, with the price rolling to match.",
    Demo: PriceBuilderDemo,
    code: `import { PriceBuilder } from "@/components/ui/price-builder"

<PriceBuilder
  periods={[{ id: "monthly", label: "Every month", note: "a month" }]}
  amount={{ label: "People", min: 8, max: 40 }}
  extras={[{ id: "lunch", label: "Lunch on the beach" }]}
  defaultChoice={{ period: "monthly", amount: 16, extras: ["lunch"] }}
  price={priceOf}
  says={({ amount }) => (amount > 24 ? "Two groups" : "One group")}
  onSend={hold}
/>`,
    use: [
      "The sums are the app's own, in `price`.",
      "`says` puts the choice in words: what it buys, not what it costs.",
      "Plans side by side are the Pricing screen.",
    ],
  },
  {
    slug: "share-drip",
    name: "Share Drip",
    group: "Showpieces",
    icon: ShareDripIcon,
    description: "A picture whose foot melts into the ways to share it, in the picture's own colour.",
    Demo: ShareDripDemo,
    code: `import { LinkIcon } from "@/components/icons"
import { ShareDrip } from "@/components/ui/share-drip"

<ShareDrip
  picture={{ src: "/print.webp", name: "Blinds" }}
  ways={[{ id: "link", label: "Copy the link", icon: <LinkIcon /> }]}
  onShare={share}
/>`,
    use: [
      "Three or four ways.",
      "For one picture that matters, not for each in a list.",
    ],
  },
  {
    slug: "hand-fan",
    name: "Hand Fan",
    group: "Showpieces",
    icon: HandFanIcon,
    description: "A few pictures held like a hand of cards. Press one and it is lifted out.",
    Demo: HandFanDemo,
    code: `import { HandFan } from "@/components/ui/hand-fan"

<HandFan pictures={[{ src: "/clouds.webp", name: "Cloud" }, { src: "/tiles.webp", name: "Ceramic" }]} />`,
    use: [
      "Three to seven pictures of one thing.",
    ],
  },
  {
    slug: "picture-row",
    name: "Picture Row",
    group: "Showpieces",
    icon: PictureRowIcon,
    description: "A few pictures side by side in one frame, where the one you point at has the room.",
    Demo: PictureRowDemo,
    code: `import { PictureRow } from "@/components/ui/picture-row"

<PictureRow pictures={pictures} defaultOpen={1} />`,
    use: [
      "Four to seven pictures, all worth cropping tall.",
    ],
  },
  {
    slug: "lamp-table",
    name: "Lamp Table",
    group: "Showpieces",
    icon: LampTableIcon,
    description: "Pictures on a dark table that never ends, under one lamp that follows the pointer.",
    Demo: LampTableDemo,
    code: `import { LampTable } from "@/components/ui/lamp-table"

<LampTable pictures={pictures} />`,
    use: [
      "Twelve pictures or more; they repeat.",
      "Give it a page of its own.",
    ],
  },
  {
    slug: "bay-window",
    name: "Bay Window",
    group: "Showpieces",
    icon: BayWindowIcon,
    description: "A card with a real distance in it: a bay at dusk that you can lean into and step through.",
    Demo: BayWindowDemo,
    code: `import { BayWindow } from "@/components/ui/bay-window"

<BayWindow title="The bay at seven">
  <p>Water 17°, no wind, nobody out yet.</p>
</BayWindow>`,
    use: [
      "What stands in it comes up once someone is inside.",
      "One to a page.",
    ],
  },
  {
    slug: "picture-ball",
    name: "Picture Ball",
    group: "Showpieces",
    icon: PictureBallIcon,
    description: "Many pictures on a ball you can flick, which always rests with one in front.",
    Demo: PictureBallDemo,
    code: `import { PictureBall } from "@/components/ui/picture-ball"

<PictureBall pictures={pictures} onFrontChange={setFront} />`,
    use: [
      "Twelve pictures or more; they repeat until the ball is full.",
    ],
  },
  {
    slug: "curved-wall",
    name: "Curved Wall",
    group: "Showpieces",
    icon: CurvedWallIcon,
    description: "Two rows of pictures on a wall that bends round you and goes past slowly.",
    Demo: CurvedWallDemo,
    code: `import { CurvedWall } from "@/components/ui/curved-wall"

<CurvedWall pictures={pictures} />`,
    use: [
      "A band across a page. Nothing on it can be opened.",
      "Twelve pictures or more.",
    ],
  },
  {
    slug: "hanging-cloth",
    name: "Hanging Cloth",
    group: "Showpieces",
    icon: HangingClothIcon,
    description: "A picture printed on cloth that hangs from two pins, sways, and can be pulled by any thread.",
    Demo: HangingClothDemo,
    code: `import { HangingCloth } from "@/components/ui/hanging-cloth"

<HangingCloth pictures={pictures} />`,
    use: [
      "One to a page: it draws all the time it is seen.",
      "Pictures without words in them; the cloth bends them.",
    ],
  },
  {
    slug: "paper-swallow",
    name: "Paper Swallow",
    group: "Showpieces",
    icon: PaperSwallowIcon,
    description: "The swallow from Portuguese walls, folded from one sheet, beating its wings in a quiet corner.",
    Demo: PaperSwallowDemo,
    code: `import { PaperSwallow } from "@/components/ui/paper-swallow"

<PaperSwallow className="h-80" />`,
    use: [
      "For a page that is not there, the end of something, or a wait.",
    ],
  },
  {
    slug: "radio-dial",
    name: "Radio Dial",
    group: "Showpieces",
    icon: RadioDialIcon,
    description: "A radio for the front of a small site: the dial tunes between a few places, and its middle goes in.",
    Demo: RadioDialDemo,
    code: `import { RadioDial } from "@/components/ui/radio-dial"

<RadioDial
  places={[{ src: "/bay.webp", name: "The bay" }, { src: "/garden.webp", name: "The garden" }]}
  onEnter={(index) => setPlace(index)}
/>`,
    use: [
      "Three to five places, once on a site.",
      "Keep a plain menu on the page too.",
    ],
  },
  {
    slug: "book-shelf",
    name: "Book Shelf",
    group: "Showpieces",
    icon: BookShelfIcon,
    description: "Cloth bound books on a shelf. Press a spine and it slides out; press again and it opens on a page.",
    Demo: BookShelfDemo,
    code: `import { BookShelf } from "@/components/ui/book-shelf"

<BookShelf
  books={[
    { title: "Tide Table", text: "High at 6:12, low at 12:24.", picture: "/clouds.webp", cloth: "#26415f", ink: "#f3e9d4", thick: 30, tall: 206 },
  ]}
/>`,
    use: [
      "Five to twelve books. More want a list.",
      "`cloth` and `ink` are each book's own colours; keep them easy to read together.",
    ],
  },
  {
    slug: "folder-stack",
    name: "Folder Stack",
    group: "Showpieces",
    icon: FolderStackIcon,
    description: "Folders that slide up over each other as you scroll, each tab always in sight.",
    Demo: FolderStackDemo,
    code: `import { FolderStack } from "@/components/ui/folder-stack"

<FolderStack
  folders={[
    { title: "First time", text: "Two hours, flat water, a long board.", picture: "/clouds.webp", colour: "#f1e6cf" },
  ]}
/>`,
    use: [
      "Three or four things a place offers.",
      "`colour` is the card it is cut from: light, as its text is dark.",
      "It scrolls inside its own height.",
    ],
  },
  {
    slug: "soaked-quotes",
    name: "Soaked Quotes",
    group: "Showpieces",
    icon: SoakedQuotesIcon,
    description: "What people said, on cards where colour soaks into the paper from where you touch.",
    Demo: SoakedQuotesDemo,
    code: `import { SoakedQuotes } from "@/components/ui/soaked-quotes"

<SoakedQuotes
  quotes={[
    { text: "I went for one class. That was in March.", name: "Sofia Nunes", colours: ["#8fc1e8", "#d6e9f6", "#7fb0dc"] },
  ]}
/>`,
    use: [
      "Three or four short lines, from people who agreed to be named.",
      "Three light colours of one family for each; the text turns dark on them.",
    ],
  },
  {
    slug: "sand-words",
    name: "Sand Words",
    group: "Showpieces",
    icon: SandWordsIcon,
    description: "A line of large type that the wind takes away grain by grain, with the next one coming together behind it.",
    Demo: SandWordsDemo,
    code: `import { SandWords } from "@/components/ui/sand-words"

<SandWords lines={["Nothing here is urgent.", "Come when you can."]} />`,
    use: [
      "Three or four short lines.",
      "One to a page, with room round it.",
    ],
  },
  {
    slug: "work-pile",
    name: "Work Pile",
    group: "Showpieces",
    icon: WorkPileIcon,
    description: "A few pieces of work as a pile of cards. Throw the top one and it comes back at the bottom.",
    Demo: WorkPileDemo,
    code: `import { WorkPile } from "@/components/ui/work-pile"

<WorkPile
  cards={[
    { title: "The tile wall", text: "Six hundred by hand", picture: "/tiles.webp", colour: "#ece3cf" },
  ]}
/>`,
    use: [
      "Three to six pieces.",
      "`colour` is the card itself: light, as its text is dark.",
    ],
  },
  {
    slug: "coast-walk",
    name: "Coast Walk",
    group: "Showpieces",
    icon: CoastWalkIcon,
    description: "A road down the Portuguese coast, drawn as you scroll, with a stamp put down at every stop.",
    Demo: CoastWalkDemo,
    code: `import { CoastWalk } from "@/components/ui/coast-walk"

<CoastWalk
  stops={[
    { name: "Peniche", lon: -9.36, lat: 39.355, picture: "/clouds.webp", value: "45" },
    { name: "Sagres", lon: -8.94, lat: 37.02, picture: "/gold.webp", value: "90" },
  ]}
/>`,
    use: [
      "From Peniche to Sagres, three to eight stops, north to south.",
      "It scrolls inside its own height.",
      "Stamp can be used on its own.",
    ],
  },
  {
    slug: "five-suns",
    name: "Five Suns",
    group: "Showpieces",
    icon: FiveSunsIcon,
    description: "A welcome: five suns come in low, ride round once and settle, and the words come up under them.",
    Demo: FiveSunsDemo,
    code: `import { Button } from "@/components/ui/button"
import { FiveSuns } from "@/components/ui/five-suns"

<FiveSuns>
  <p>Good to have you, António</p>
  <Button size="lg">Set up the school</Button>
</FiveSuns>`,
    use: [
      "Only the first time someone comes in.",
      "It takes three seconds: never put it before something people come back for.",
    ],
  },
  {
    slug: "dropped-prints",
    name: "Dropped Prints",
    group: "Showpieces",
    icon: DroppedPrintsIcon,
    description: "A few photo prints on a desk, a little crooked. Let the top one drop to see the next.",
    Demo: DroppedPrintsDemo,
    code: `import { DroppedPrints } from "@/components/ui/dropped-prints"

<DroppedPrints pictures={[{ src: "/bay.webp", name: "The bay" }, { src: "/tiles.webp", name: "Ceramic" }]} />`,
    use: [
      "Three to six pictures from one day.",
    ],
  },
  {
    slug: "falling-pictures",
    name: "Falling Pictures",
    group: "Showpieces",
    icon: FallingPicturesIcon,
    description: "A title that pictures fall out of as the pointer moves. They bounce once and are gone.",
    Demo: FallingPicturesDemo,
    code: `import { FallingPictures } from "@/components/ui/falling-pictures"

<FallingPictures pictures={pictures}>
  <h1>Forty summers</h1>
</FallingPictures>`,
    use: [
      "Once on a site, behind a short title.",
      "The title stays readable and can be selected.",
    ],
  },
  {
    slug: "sky-hero",
    name: "Sky Hero",
    group: "Showpieces",
    icon: SkyHeroIcon,
    description: "A picture the height of the screen with the title in it, and the page as a sheet that slides up over it.",
    Demo: SkyHeroDemo,
    code: `import { Button } from "@/components/ui/button"
import { SkyHero, SkyWords } from "@/components/ui/sky-hero"

<SkyHero picture="/clouds.webp" title="Go outside this week" actions={<Button size="lg">Find a class</Button>}>
  <SkyWords>We teach in Portuguese and in English, in winter and in summer.</SkyWords>
</SkyHero>`,
    use: [
      "A light picture: the title on it is dark.",
      "Sky Words light up as they are read; one paragraph, not a page.",
    ],
  },
  {
    slug: "sticker-foot",
    name: "Sticker Foot",
    group: "Showpieces",
    icon: StickerFootIcon,
    description: "The foot of a site as a box lid: the name large across it and stickers that can be peeled off.",
    Demo: StickerFootDemo,
    code: `import { StickerFoot } from "@/components/ui/sticker-foot"

<StickerFoot
  name="Maré"
  stickers={[
    { art: "wave", label: "Wave sticker", x: 20, y: 30, turn: -8 },
    { art: "sun", label: "Sun sticker", x: 60, y: 45, turn: 6 },
  ]}
/>`,
    use: [
      "The last thing on a site, under its links.",
      "Five drawings: wave, sun, fish, tile and bread.",
      "A short name, up to nine letters.",
    ],
  },
  {
    slug: "letter-name",
    name: "Letter Name",
    group: "Showpieces",
    icon: LetterNameIcon,
    description: "A name set large in small letters that part under the pointer.",
    Demo: LetterNameDemo,
    code: `import { LetterName } from "@/components/ui/letter-name"

<LetterName name="Maré" words="wave tide sand salt board" className="h-72 w-full" />`,
    use: [
      "For the foot of a site.",
      "`words` are your own; the letters come from them.",
    ],
  },
  {
    slug: "feature-shows",
    name: "Feature Shows",
    group: "Showpieces",
    icon: FeatureShowsIcon,
    description: "What a product does, each thing shown doing it in a small box over its name.",
    Demo: FeatureShowsDemo,
    code: `import { FeatureShow, FeatureShows, ShowFill, ShowLevel, ShowQueue } from "@/components/ui/feature-shows"

<FeatureShows>
  <FeatureShow title="Follows the tide">
    <ShowLevel levels={[1.2, 2.1, 3.4, 2.8]} unit="m" />
  </FeatureShow>
  <FeatureShow title="Finds the full days">
    <ShowFill weeks={[[40, 60, 30, 85, 50], [50, 30, 90, 40, 60]]} />
  </FeatureShow>
</FeatureShows>`,
    use: [
      "Three of them, or six.",
      "The name says it all: no sentence under it.",
      "Your own scene goes in as children.",
    ],
  },
  {
    slug: "drawn-squares",
    name: "Drawn Squares",
    group: "Showpieces",
    icon: DrawnSquaresIcon,
    description: "Four equal squares, each a promise with a small drawing that draws itself when you come to it.",
    Demo: DrawnSquaresDemo,
    code: `import { DrawnSquares } from "@/components/ui/drawn-squares"

<DrawnSquares
  squares={[
    { title: "Tell us when you can", drawing: "tell" },
    { title: "We find your class", drawing: "match" },
    { title: "Pay after the first", drawing: "pay" },
    { title: "Your weeks, planned", drawing: "plan" },
  ]}
/>`,
    use: [
      "Four, always.",
      "Drawings: tell, match, pay and plan.",
    ],
  },
]

function getPiece(slug: string) {
  return pieces.find((piece) => piece.slug === slug)
}

export { pieces, groups, groupIcons, getPiece }
export type { Piece, Group }
