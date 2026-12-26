"use client"

import { Fragment, useEffect, useRef, useState, type ComponentType, type FocusEvent, type ReactNode } from "react"
import { cn } from "cn"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { AsteriskIcon, WavesIcon, ArrowLeftIcon, BoldIcon, BookOpenIcon, CalendarIcon, ClockIcon, CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronsUpDownIcon, CircleCheckIcon, CircleDashedIcon, CircleDotIcon, CircleUserIcon, CopyIcon, DownloadIcon, FileCodeIcon, FileTextIcon, HomeIcon, InfoIcon, ItalicIcon, LayersIcon, LibraryIcon, MoreHorizontalIcon, PaletteIcon, PencilIcon, PlayIcon, PlusIcon, RefreshCwIcon, SchoolIcon, SearchIcon, TagIcon, TrashIcon, TriangleAlertIcon, UserIcon, WalletIcon, XIcon } from "@/components/icons"
import { BookmarkIcon } from "@/components/icons"
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, BoxIcon, FileWarningIcon, UnderlineIcon } from "@/components/site-icons"
import { Tile, TileIcon } from "@/components/tile"
import { miniaturesLearning } from "./miniatures-learning"
import { Prose } from "@/components/ui/prose"
import { Inspector, InspectorItem } from "@/components/ui/inspector"
import { SwatchPicker, swatchSets } from "@/components/ui/swatch-picker"
import { InboxGroup, InboxItem } from "@/components/ui/inbox"
import { Schedule } from "@/components/ui/schedule"
import { NotificationList } from "@/components/ui/notification-inbox"
import { ShortcutKeys } from "@/components/ui/shortcut-sheet"
import { StatusDot as StatusDotE } from "@/components/ui/status-dot"
import { Badge } from "@/components/ui/badge"
import { BrandMark } from "@/components/ui/brand-mark"
import { Text } from "@/components/ui/text"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { menuLabel, menuPaper, menuRow, menuSeparator, menuShortcut } from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Orb } from "@/components/ui/orb"
import { Narrator } from "@/components/ui/narrator"
import { Pulse } from "@/components/ui/pulse"
import { Switch } from "@/components/ui/switch"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ActionBar } from "@/components/ui/action-bar"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { AnimatedCopyCapture, AnimatedIcon } from "@/components/ui/animated-icon"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Banner, BannerAction, BannerText } from "@/components/ui/banner"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardIcon, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block"
import { ContextMeter } from "@/components/ui/context-meter"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Combobox, ComboboxInput } from "@/components/ui/combobox"
import { ConfirmPopover, ConfirmPopoverTrigger } from "@/components/ui/confirm-popover"
import { CopyButton, Snippet } from "@/components/ui/copy-button"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { SoundToggle } from "@/components/ui/sound-toggle"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Popover, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { DataTable, createDataTableColumns, dataTableSelectColumn } from "@/components/ui/data-table"
import { DatePicker } from "@/components/ui/date-picker"
import { Totals } from "@/components/ui/totals"
import { PeriodPicker } from "@/components/ui/period-picker"
import { DensityStrip } from "@/components/ui/density-strip"
import { GlassMark } from "@/components/ui/glass-mark"
import { HalftoneField } from "@/components/ui/halftone-field"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Diff } from "@/components/ui/diff"
import { Drawer, DrawerDescription, DrawerFooter, DrawerHeader, DrawerSwipeHandle, DrawerTitle } from "@/components/ui/drawer"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { FileList, FileListItem } from "@/components/ui/file-upload"
import { FilterAdd, FilterBar, FilterChip, FilterOptions } from "@/components/ui/filter-bar"
import { Fieldset, FieldsetLegend, Form, FormActions } from "@/components/ui/form"
import { InlineEdit } from "@/components/ui/inline-edit"
import { Input } from "@/components/ui/input"
import { Invoice } from "@/components/ui/invoice"
import { InvoiceLines } from "@/components/ui/invoice-lines"
import { InputOTPGroup, InputOTPSeparator } from "@/components/ui/input-otp"
import { Link } from "@/components/ui/link"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Message, MessageContent } from "@/components/ui/message"
import { Meter } from "@/components/ui/meter"
import { NavItem, NavItemTrailing } from "@/components/ui/nav-item"
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { NumberField } from "@/components/ui/number-field"
import { ReadingColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderActions, PageHeaderContent, PageHeaderDescription, PageHeaderRow, PageHeaderTitle } from "@/components/ui/page-header"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { PasswordInput } from "@/components/ui/password-input"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PromptBox } from "@/components/ui/prompt-box"
import { Rating } from "@/components/ui/rating"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { StatCard } from "@/components/ui/stat-card"
import { StatusDot } from "@/components/ui/status-dot"
import { Stepper, StepperItem } from "@/components/ui/stepper"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TagsInput } from "@/components/ui/tags-input"
import { Textarea } from "@/components/ui/textarea"
import { TimePicker } from "@/components/ui/time-picker"
import { Timeline, TimelineContent, TimelineGroup, TimelineItem, TimelineMark, TimelineTime, TimelineTitle } from "@/components/ui/timeline"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"
import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"
import { Truncate } from "@/components/ui/truncate"
import { ActivityCalendar } from "@/components/ui/activity-calendar"
import { BrandSphere } from "@/components/ui/brand-sphere"
import { CornerFold } from "@/components/ui/corner-fold"
import { DocumentViewer } from "@/components/ui/document-viewer"
import { MediaSlot } from "@/components/ui/media-slot"
import { PageGrid } from "@/components/ui/page-grid"
import { PageStrip } from "@/components/ui/page-strip"
import { PeekCard, PeekCardDescription, PeekCardIntro, PeekCardPanel, PeekCardTitle } from "@/components/ui/peek-card"
import { ReaderOpener, ReaderSection } from "@/components/ui/reader"
import { ScreenStage } from "@/components/ui/screen-stage"
import { SplitLayout } from "@/components/ui/split-layout"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { handbook } from "./demos/reading-sample"
import { ScanPage } from "./demos/scan-page"
// The Library grid's live tiles. Each tile's well shows a quiet miniature of
// the real piece, keyed by slug: the piece itself, scaled down to fit the
// well inside a 16px padding, inert and hidden from assistive tech. At rest
// nothing moves (CSS animations are paused). Hover or keyboard focus wakes
// it: the one natural motion the piece has plays once, from a change of its
// own state, on the pieces' own motion. Leaving puts it back to rest at
// once (it mounts fresh). Touch and reduced motion never wake it. A
// miniature mounts only once its tile comes near the viewport. A piece with
// no miniature keeps its icon.
import { invoice as invoiceSample } from "./demos/invoice-data"

type MiniatureProps = { awake: boolean }
type Miniature = ComponentType<MiniatureProps>

// The well's padding around a miniature.
const inset = 16

function MiniatureWell({ awake, children }: { awake: boolean; children: ReactNode }) {
  const well = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [scale, setScale] = useState<number | null>(null)

  useEffect(() => {
    const el = well.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: "400px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Fits the miniature's own size into the well, never above the well's
  // height over 150 (miniatures are drawn for a 150 well, so in the
  // Library's 190 well they grow in proportion). The scale
  // waits for the fonts and a frame, so pieces that measure themselves on
  // mount (Data Table's columns) measure at full size, not scaled.
  useEffect(() => {
    const box = well.current
    const piece = content.current
    if (!near || !box || !piece) return
    const fit = () => {
      const width = piece.offsetWidth
      const height = piece.offsetHeight
      if (!width || !height) return
      setScale(Math.min(box.clientHeight / 150, (box.clientWidth - inset * 2) / width, (box.clientHeight - inset * 2) / height))
    }
    const observer = new ResizeObserver(fit)
    let frame = 0
    let live = true
    document.fonts.ready.then(() => {
      frame = requestAnimationFrame(() => {
        if (!live) return
        fit()
        observer.observe(box)
        observer.observe(piece)
      })
    })
    return () => {
      live = false
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [near])

  return (
    <div
      ref={well}
      aria-hidden="true"
      data-miniature={awake ? "awake" : "rest"}
      className={cn("pointer-events-none relative size-full select-none", !awake && "[&_*]:[animation-play-state:paused]")}
    >
      {near && (
        <div
          ref={content}
          style={{ scale: scale ?? 1, opacity: scale === null ? 0 : undefined }}
          className="absolute top-1/2 left-1/2 w-max -translate-x-1/2 -translate-y-1/2"
        >
          {children}
        </div>
      )}
    </div>
  )
}

// A grid tile: the miniature when the piece has one, otherwise its icon.
function LiveTile({
  slug,
  href,
  name,
  tag,
  caption,
  icon,
}: {
  slug: string
  href: string
  name: string
  tag?: ReactNode
  caption?: ReactNode
  icon: ReactNode
}) {
  const reduce = useReducedMotion()
  const [awake, setAwake] = useState(false)
  const [rest, setRest] = useState(0)
  const Mini = miniatures[slug]

  if (!Mini) {
    return (
      <Tile href={href} name={name} tag={tag} caption={caption}>
        <TileIcon>{icon}</TileIcon>
      </Tile>
    )
  }

  const wake = () => {
    if (!reduce) setAwake(true)
  }
  const sleep = () => {
    if (!awake) return
    setAwake(false)
    setRest((count) => count + 1)
  }

  return (
    <div
      className="contents"
      onPointerEnter={(event) => event.pointerType !== "touch" && wake()}
      onPointerLeave={sleep}
      onFocus={(event: FocusEvent<HTMLElement>) => event.target.matches(":focus-visible") && wake()}
      onBlur={sleep}
    >
      <Tile href={href} name={name} tag={tag} caption={caption}>
        <MiniatureWell awake={awake}>
          <Mini key={rest} awake={awake} />
        </MiniatureWell>
      </Tile>
    </div>
  )
}

// Miniatures ------------------------------------------------------------------

// Drawn open: an overlay that cannot sit still small is drawn in its open
// state with its own classes (copied from its ui file, noted at each), static.

// Menu paper and rows: the real classes from dropdown-menu.tsx. Awake, the
// row highlight glides from the first row to the second, as the menu's own
// glide does: 150 on the drum curve.
function MenuGlideRows({ awake, rows }: { awake: boolean; rows: ReactNode[] }) {
  return (
    <div className="relative flex flex-col">
      <span
        className={cn(
          "absolute inset-x-0 top-0 h-(--size-row) rounded-md bg-popover-accent transition-[translate] duration-quick ease-drum",
          awake && "translate-y-(--size-row)"
        )}
      />
      {rows}
    </div>
  )
}

function ButtonMini() {
  return (
    <div className="flex items-center gap-2">
      <Button>Book lesson</Button>
      <Button variant="secondary">Cancel</Button>
    </div>
  )
}

function BadgeMini() {
  return (
    <div className="flex items-center gap-1.5">
      <Badge>Confirmed</Badge>
      <Badge variant="secondary">Beginner</Badge>
      <Badge variant="outline">Ericeira</Badge>
    </div>
  )
}

// Awake: ticks.
function CheckboxMini({ awake }: MiniatureProps) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox checked={awake} aria-label="Board hire" />
      <Label>Board hire</Label>
    </div>
  )
}

// Awake: flips on, with its squish.
function SwitchMini({ awake }: MiniatureProps) {
  return (
    <div className="flex items-center gap-2">
      <Switch checked={awake} aria-label="Weather hold" />
      <Label>Weather hold</Label>
    </div>
  )
}

// Awake: the thumb springs from 40 to 70.
function SliderMini({ awake }: MiniatureProps) {
  return (
    <div className="w-56">
      <Slider label="Tide" value={awake ? 70 : 40} />
    </div>
  )
}

// Awake: the orb drifts; at rest it holds still.
function OrbMini({ awake }: MiniatureProps) {
  return <Orb className="size-28" speed={awake ? 1 : 0} />
}

// At rest it holds still, ready; awake, it thinks.
function PulseMini({ awake }: MiniatureProps) {
  return <Pulse state={awake ? "thinking" : "idle"} size={112} paused={!awake} />
}

// At rest it holds still; awake, it reads.
function NarratorMini({ awake }: MiniatureProps) {
  return <Narrator size={128} paused={!awake} />
}

// Still at rest; awake, it drifts.
function GlassMarkMini({ awake }: MiniatureProps) {
  return <GlassMark size={64} label="" speed={awake ? 1 : 0} interactive={false} className="size-28" />
}

function HalftoneFieldMini({ awake }: MiniatureProps) {
  return <HalftoneField seed="mare" speed={awake ? 1 : 0} className="h-28 w-48 rounded-xl border" />
}

// Awake: spins (paused at rest like every CSS animation in a well).
// The spinner where it turns: in a button that is saving and beside a list
// that is loading. Static at rest.
function SpinnerMini() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <div className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
        <Spinner className="size-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Loading Saturday&apos;s lessons</span>
      </div>
      <Button disabled className="self-end">
        <Spinner />
        Saving
      </Button>
    </div>
  )
}

function MenuMini({ awake }: MiniatureProps) {
  return (
    <div className={cn(menuPaper, "w-48")}>
      <div className={menuLabel}>Booking</div>
      <MenuGlideRows
        awake={awake}
        rows={[
          <div key="edit" className={menuRow}>
            <PencilIcon />
            Reschedule
          </div>,
          <div key="copy" className={menuRow}>
            <CopyIcon />
            Duplicate
          </div>,
        ]}
      />
      <div className={menuSeparator} />
      <div data-variant="destructive" className={menuRow}>
        <TrashIcon />
        Delete
      </div>
    </div>
  )
}

// Drawn open, static: the popup's classes from dialog.tsx, the real header,
// title, description and footer inside a closed Dialog root.
function DialogMini() {
  return (
    <Dialog>
      <div className="grid w-80 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-paper">
        <DialogHeader>
          <DialogTitle>Cancel lesson</DialogTitle>
          <DialogDescription>Tomás Amaro, Private lesson, Fri 4 Dec at Ericeira.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="secondary">Keep</Button>
          <Button>Cancel lesson</Button>
        </DialogFooter>
      </div>
    </Dialog>
  )
}

// Part A ----------------------------------------------------------------------

type MiniaturePropsA = { awake: boolean }

// The one gliding highlight of a drawn open list, as MenuGlideRows in
// miniatures.tsx: awake, it glides from the first row to the second, 150 on
// the drum curve. `mark` carries the row height and the piece's own
// highlight fill, `travel` the one row step.
function GlideRowsA({
  awake,
  mark,
  travel,
  rows,
}: {
  awake: boolean
  mark: string
  travel: string
  rows: ReactNode[]
}) {
  return (
    <div className="relative flex flex-col">
      <span
        className={cn(
          "absolute inset-x-0 top-0 transition-[translate] duration-quick ease-drum",
          mark,
          awake && travel
        )}
      />
      {rows}
    </div>
  )
}

// Accordion: three Maré help questions, all closed; awake, the first opens.
const faqA = [
  {
    value: "weather",
    trigger: "What happens on a weather hold?",
    content: "The lesson moves to the next free slot at the same school.",
  },
  { value: "boards", trigger: "Are boards and wetsuits included?", content: "Yes, at all seven schools." },
  { value: "release", trigger: "When does Maré 2.4 ship?", content: "The tag is due Fri 4 Dec." },
]

function AccordionMini({ awake }: MiniaturePropsA) {
  return (
    <Accordion value={awake ? ["weather"] : []} className="w-72">
      {faqA.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

// Action Bar: two lessons, one picked, the bar floating under them; awake,
// the second row is picked too and the count goes to 2.
const lessonsA = [
  { id: "caparica", name: "Costa da Caparica, Private", status: "Weather hold" },
  { id: "carcavelos", name: "Carcavelos, Beginner", status: "Pending" },
]

function ActionBarMini({ awake }: MiniaturePropsA) {
  const picked = awake ? ["caparica", "carcavelos"] : ["caparica"]
  return (
    <div className="relative w-80 overflow-hidden rounded-xl border pb-16">
      <ul className="flex flex-col gap-0.5 p-1.5">
        {lessonsA.map((lesson) => {
          const on = picked.includes(lesson.id)
          return (
            <li key={lesson.id}>
              <div
                data-selected={on || undefined}
                className="flex h-7 items-center gap-3 rounded-md px-2.5 text-sm transition-colors duration-quick data-selected:bg-selected"
              >
                <Checkbox checked={on} aria-label={lesson.name} />
                <span className="flex-1">{lesson.name}</span>
                <span className="text-muted-foreground">{lesson.status}</span>
              </div>
            </li>
          )
        })}
      </ul>
      <ActionBar count={picked.length} onClear={() => {}}>
        <Button variant="secondary">Reschedule</Button>
        <Button variant="ghost" size="icon" aria-label="More actions">
          <MoreHorizontalIcon />
        </Button>
      </ActionBar>
    </div>
  )
}

// Alert: the Maré 2.4 review notice with its icon. Static.
function AlertMini() {
  return (
    <Alert className="w-72">
      <InfoIcon />
      <AlertTitle>Maré 2.4 is in review</AlertTitle>
      <AlertDescription>The tag is due Fri 4 Dec. The booking flow still changes until then.</AlertDescription>
    </Alert>
  )
}

// Drawn open, static: the popup's classes from alert-dialog.tsx, the real
// header, title, description and footer inside a closed AlertDialog root.
function AlertDialogMini() {
  return (
    <AlertDialog>
      <div
        data-size="default"
        className="group/alert-dialog-content grid w-80 gap-4 rounded-xl bg-popover p-4 text-popover-foreground shadow-paper"
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Release Maré 2.4?</AlertDialogTitle>
          <AlertDialogDescription>
            This ships Maré 2.4 on web and iOS. Students will see the new flow straight away.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Release</AlertDialogAction>
        </AlertDialogFooter>
      </div>
    </AlertDialog>
  )
}

// Aspect Ratio: a 16:9 Ericeira cover. Static.
// One picture held in three shapes: wide, portrait and square, each cropped
// by the ratio and not squashed. Static.
function AspectRatioMini() {
  const shapes = [
    { ratio: 16 / 9, label: "16:9", width: "w-56" },
    { ratio: 4 / 5, label: "4:5", width: "w-28" },
  ]
  return (
    <div className="flex items-end gap-3">
      {shapes.map(({ ratio, label, width }) => (
        <div key={label} className={`flex flex-col gap-1.5 ${width}`}>
          <AspectRatio ratio={ratio} className="overflow-hidden rounded-lg border border-border">
            <div
              className="absolute inset-0 bg-cover bg-center dark:hidden"
              style={{ backgroundImage: "url(/blocks/editorial/clouds-day.webp)" }}
            />
            <div
              className="absolute inset-0 hidden bg-cover bg-center dark:block"
              style={{ backgroundImage: "url(/blocks/editorial/clouds-night.webp)" }}
            />
          </AspectRatio>
          <span className="font-mono text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  )
}

// Attachment: one file uploaded, one uploading. Awake, the uploading one's
// shimmer runs (a CSS animation the well pauses at rest).
function AttachmentMini() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <Attachment className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>mare-2.4-notes.pdf</AttachmentTitle>
          <AttachmentDescription>Uploaded · 240 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="uploading" className="w-full">
        <AttachmentMedia>
          <FileCodeIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>tide-tables.json</AttachmentTitle>
          <AttachmentDescription>Uploading · 64%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  )
}


// Avatar: a group of instructors with a count. Static.
function AvatarMini() {
  return (
    <AvatarGroup>
      <Avatar size="lg">
        <AvatarFallback>TA</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>MC</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>
          <UserIcon className="size-4" />
        </AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  )
}

// Banner: the Maré 2.4 review notice with its action. Static.
function BannerMini() {
  return (
    <Banner tone="info" className="w-80">
      <BannerText>
        <strong>Maré 2.4</strong> is in review.
      </BannerText>
      <BannerAction>Open release</BannerAction>
    </Banner>
  )
}

// Static: Maré's mark, both sizes, beside the name.
function BrandMarkMini() {
  return (
    <div className="flex items-center gap-6">
      <BrandMark size="lg">
        <WavesIcon />
      </BrandMark>
      <div className="flex items-center gap-2.5">
        <BrandMark>
          <WavesIcon />
        </BrandMark>
        <span className="flex flex-col">
          <span className="text-sm font-medium">Maré</span>
          <span className="text-xs text-muted-foreground">Admin</span>
        </span>
      </div>
    </div>
  )
}

// Breadcrumb: Maré, Schools, Ericeira. Static.
function BreadcrumbMini() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink>Maré</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink>Schools</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Ericeira</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

// Bubble: a question about Nazaré and the reply. Static.
function BubbleMini() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <BubbleGroup>
        <Bubble variant="secondary">
          <BubbleContent>Hold the Nazaré lessons?</BubbleContent>
        </Bubble>
      </BubbleGroup>
      <BubbleGroup>
        <Bubble variant="tinted" align="end">
          <BubbleContent>Yes, hold them.</BubbleContent>
        </Bubble>
        <Bubble variant="tinted" align="end">
          <BubbleContent>Then message the students.</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>
  )
}

// Button Group: the three lesson levels. Static.
function ButtonGroupMini() {
  return (
    <ButtonGroup>
      <Button variant="outline">Beginner</Button>
      <Button variant="outline">Improver</Button>
      <Button variant="outline">Private</Button>
    </ButtonGroup>
  )
}

// Calendar: December 2026 with the tag day picked; awake, the pick moves to
// the next day.
const decemberA = new Date(2026, 11, 1)
const tagDayA = new Date(2026, 11, 4)
const nextDayA = new Date(2026, 11, 5)

function CalendarMini({ awake }: MiniaturePropsA) {
  return (
    <Card className="w-fit p-0">
      <CardContent className="p-0">
        <Calendar mode="single" defaultMonth={decemberA} selected={awake ? nextDayA : tagDayA} />
      </CardContent>
    </Card>
  )
}

// Card: Maré 2.4 with its action, a line of content and a footer. Static.
// The icon slot in the default look, so the tile shows the new part.
function CardMini() {
  return (
    <Card className="w-72">
      <CardHeader>
        <CardIcon>
          <WavesIcon />
        </CardIcon>
        <CardTitle>Maré 2.4</CardTitle>
        <CardAction>
          <Button variant="ghost" size="icon" aria-label="Maré 2.4 actions">
            <MoreHorizontalIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>New booking flow and weather holds.</CardContent>
      <CardFooter>
        <Button>Export</Button>
      </CardFooter>
    </Card>
  )
}

// Carousel, drawn static: the frame, slide and arrow classes from
// carousel.tsx around a real school Card and real Buttons. The real Carousel
// starts a slider engine with window listeners on mount and has no
// controlled slide prop, so it is not mounted here.
function CarouselMini() {
  return (
    <div className="px-12">
      <div className="relative w-56">
        <div className="overflow-hidden">
          <div className="-ml-4 flex">
            <div className="min-w-0 shrink-0 grow-0 basis-full pl-4">
              <div className="p-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Ericeira</CardTitle>
                    <CardDescription>12 instructors, all levels</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          size="icon-sm"
          disabled
          className="absolute inset-y-0 -left-12 my-auto touch-manipulation rounded-full"
        >
          <ChevronLeftIcon />
          <span className="sr-only">Previous slide</span>
        </Button>
        <Button variant="outline" size="icon-sm" className="absolute inset-y-0 -right-12 my-auto touch-manipulation rounded-full">
          <ChevronRightIcon />
          <span className="sr-only">Next slide</span>
        </Button>
      </div>
    </div>
  )
}

// Chart: lessons booked per month, Beginner and Improver bars with the
// legend. Static (the bars' mount animation is off, so nothing moves at rest).
const lessonsDataA = [
  { month: "Jul", beginner: 184, improver: 62 },
  { month: "Aug", beginner: 241, improver: 95 },
  { month: "Sep", beginner: 207, improver: 113 },
  { month: "Oct", beginner: 146, improver: 71 },
  { month: "Nov", beginner: 88, improver: 42 },
]

const lessonsConfigA = {
  beginner: { label: "Beginner", color: "var(--chart-1)" },
  improver: { label: "Improver", color: "var(--chart-2)" },
} satisfies ChartConfig

function ChartMini() {
  return (
    <ChartContainer config={lessonsConfigA} className="h-44 w-80">
      <BarChart data={lessonsDataA}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="beginner" fill="var(--color-beginner)" radius={4} isAnimationActive={false} />
        <Bar dataKey="improver" fill="var(--color-improver)" radius={4} isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  )
}

// Code Block: a file header with the copy button over numbered lines. Static.
const sourceA = `export function BookLessonButton() {
  return (
    <Button size="sm">Book a lesson</Button>
  )
}`

function CodeBlockMini() {
  return (
    <CodeBlock className="w-80">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <FileCodeIcon />
          book-lesson-button.tsx
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={sourceA} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>{sourceA}</CodeBlockContent>
    </CodeBlock>
  )
}

// Collapsible: the Maré 2.4 checklist, one change showing; awake, it opens
// to show the other three.
const inReviewA = ["Weather holds", "Tide times on lessons", "School payouts"]

function CollapsibleMini({ awake }: MiniaturePropsA) {
  return (
    <Collapsible open={awake} className="flex w-64 flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium">Maré 2.4, 4 changes in review</p>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" />} aria-label="Show all changes in review">
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>New booking flow</ItemTitle>
        </ItemContent>
      </Item>
      <CollapsibleContent className="flex flex-col gap-2">
        {inReviewA.map((change) => (
          <Item key={change} variant="outline" size="sm">
            <ItemContent>
              <ItemTitle>{change}</ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

// Drawn open: the real field (in a closed Combobox root, Ericeira picked)
// with the list drawn under it, paper and item classes from combobox.tsx.
// Awake, the highlight (bg-popover-accent, the menus' glide) moves from the
// first row to the second.
const schoolsA = ["Baleal", "Carcavelos", "Costa da Caparica", "Ericeira"]
const comboboxItemA = "relative flex h-(--size-row) w-full items-center gap-2.5 rounded-md pr-8 pl-2 text-sm"

function ComboboxMini({ awake }: MiniaturePropsA) {
  return (
    <div className="flex w-60 flex-col gap-1.5">
      <Combobox items={schoolsA} defaultValue="Ericeira">
        <ComboboxInput placeholder="Find a school" className="w-52" />
      </Combobox>
      <div className="relative w-60 overflow-hidden rounded-xl border border-popover-border bg-popover text-popover-foreground shadow-paper">
        <div className="relative p-1.5">
          <GlideRowsA
            awake={awake}
            mark="h-(--size-row) rounded-md bg-popover-accent"
            travel="translate-y-(--size-row)"
            rows={schoolsA.map((school) => (
              <div key={school} className={cn(comboboxItemA, school === "Ericeira" && "bg-popover-selected")}>
                {school}
                {school === "Ericeira" && (
                  <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
                    <CheckIcon className="pointer-events-none size-4" />
                  </span>
                )}
              </div>
            ))}
          />
        </div>
      </div>
    </div>
  )
}

// Command, drawn: the root, input, group and item classes from command.tsx
// in the demo's Card, real InputGroup around a plain read-only field. The
// real Command scrolls its picked row into view on mount, which could scroll
// the page, so it is not mounted here. Awake, the highlight
// (bg-popover-accent, its glide) moves from the first row to the second.
const commandItemA =
  "relative flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm select-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
const commandShortcutA = "ml-auto text-xs tracking-widest text-muted-foreground"

function CommandMini({ awake }: MiniaturePropsA) {
  return (
    <Card className="w-64 p-0">
      <CardContent className="p-0">
        <div className="flex size-full flex-col overflow-hidden rounded-xl bg-popover p-1 text-popover-foreground">
          <div className="p-1 pb-0">
            <InputGroup className="h-7! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!">
              <input
                readOnly
                tabIndex={-1}
                placeholder="Search bookings and schools"
                className="w-full text-sm outline-hidden"
              />
              <InputGroupAddon>
                <SearchIcon className="size-4 shrink-0 opacity-50" />
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className="overflow-hidden p-1 text-foreground">
            <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">Go to</div>
            <GlideRowsA
              awake={awake}
              mark="h-7 rounded-md bg-popover-accent"
              travel="translate-y-7"
              rows={[
                <div key="bookings" className={commandItemA}>
                  <BookOpenIcon />
                  <span>Bookings</span>
                  <span className={commandShortcutA}>⌘B</span>
                </div>,
                <div key="schools" className={commandItemA}>
                  <PaletteIcon />
                  <span>Schools</span>
                  <span className={commandShortcutA}>⌘S</span>
                </div>,
                <div key="ericeira" className={commandItemA}>
                  <LayersIcon />
                  <span>Ericeira</span>
                </div>,
              ]}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Drawn open, static: the real trigger and, under it, the popup's classes
// from popover.tsx with confirm-popover.tsx's own size, the real header,
// title and description inside a closed ConfirmPopover root.
function ConfirmPopoverMini() {
  return (
    <ConfirmPopover>
      <div className="flex flex-col items-start gap-1">
        <ConfirmPopoverTrigger render={<Button variant="destructive" />}>Delete release</ConfirmPopoverTrigger>
        <div className="flex w-64 flex-col gap-3 rounded-lg bg-popover p-3 text-sm text-popover-foreground shadow-paper">
          <PopoverHeader>
            <PopoverTitle>Delete Maré 2.4?</PopoverTitle>
            <PopoverDescription>Its notes and tag go too. This cannot be undone.</PopoverDescription>
          </PopoverHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button variant="destructive" size="sm">
              Delete release
            </Button>
          </div>
        </div>
      </div>
    </ConfirmPopover>
  )
}

// Drawn open: the menu paper, rows, separator and shortcut classes from
// dropdown-menu.tsx (the ones context-menu.tsx uses), real Kbd keys. Awake,
// the highlight (bg-popover-accent, the menus' glide) moves from Reschedule
// to Duplicate.
function ContextMenuMini({ awake }: MiniaturePropsA) {
  return (
    <div className={cn(menuPaper, "w-48")}>
      <GlideRowsA
        awake={awake}
        mark="h-(--size-row) rounded-md bg-popover-accent"
        travel="translate-y-(--size-row)"
        rows={[
          <div key="reschedule" className={menuRow}>
            <PencilIcon />
            Reschedule
            <span className={menuShortcut}>
              <Kbd>⌘</Kbd>
              <Kbd>R</Kbd>
            </span>
          </div>,
          <div key="duplicate" className={menuRow}>
            <CopyIcon />
            Duplicate
            <span className={menuShortcut}>
              <Kbd>⌘</Kbd>
              <Kbd>D</Kbd>
            </span>
          </div>,
        ]}
      />
      <div data-disabled="" className={menuRow}>
        Move to Sagres
      </div>
      <div className={menuSeparator} />
      <div data-variant="destructive" className={menuRow}>
        <TrashIcon />
        Delete
      </div>
    </div>
  )
}

// Copy Button: a one line command in a Snippet and a labelled Copy Button.
// Static: the copied icon only follows a real copy, no prop drives it.
function CopyButtonMini() {
  return (
    <div className="flex w-64 flex-col items-start gap-3">
      <Snippet command="mare release 2.4 --tag" />
      <CopyButton value="/schools/ericeira" label="Copy link" showLabel variant="outline" />
    </div>
  )
}

const miniaturesA: Record<string, ComponentType<{ awake: boolean }>> = {
  accordion: AccordionMini,
  "action-bar": ActionBarMini,
  alert: AlertMini,
  "alert-dialog": AlertDialogMini,
  "aspect-ratio": AspectRatioMini,
  attachment: AttachmentMini,
  avatar: AvatarMini,
  banner: BannerMini,
  "brand-mark": BrandMarkMini,
  breadcrumb: BreadcrumbMini,
  bubble: BubbleMini,
  "button-group": ButtonGroupMini,
  calendar: CalendarMini,
  card: CardMini,
  carousel: CarouselMini,
  chart: ChartMini,
  "code-block": CodeBlockMini,
  collapsible: CollapsibleMini,
  combobox: ComboboxMini,
  command: CommandMini,
  "confirm-popover": ConfirmPopoverMini,
  "context-menu": ContextMenuMini,
  "copy-button": CopyButtonMini,
}

// Part B ----------------------------------------------------------------------


const noopB = () => {}

// Popover paper, from popover.tsx (PopoverContent's popup classes).
const popoverPaperB =
  "z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-paper outline-hidden"

// Data table ------------------------------------------------------------------

type BookingB = {
  id: string
  student: string
  school: string
  status: "Confirmed" | "Weather hold" | "Cancelled"
}

const bookingsB: BookingB[] = [
  { id: "MR-2041", student: "Marta Silva", school: "Ericeira", status: "Confirmed" },
  { id: "MR-2042", student: "Duarte Pereira", school: "Baleal", status: "Weather hold" },
  { id: "MR-2054", student: "Tomás Amaro", school: "Carcavelos", status: "Confirmed" },
]

const helperB = createDataTableColumns<BookingB>()

const columnsB = helperB.columns([
  dataTableSelectColumn<BookingB>(),
  helperB.accessor("student", {
    header: "Student",
    meta: { kind: "person" },
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  helperB.accessor("school", { header: "School", meta: { kind: "text" } }),
  helperB.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => {
      const status = getValue()
      return <Badge variant={status === "Confirmed" ? "secondary" : "outline"}>{status}</Badge>
    },
  }),
])

// The real table, three bookings on one page, no id so nothing is stored. Static.
function DataTableMini() {
  return (
    <DataTable
      columns={columnsB}
      data={bookingsB}
      getRowId={(booking) => booking.id}
      pageSize={3}
      className="w-105"
    />
  )
}

// Date picker -----------------------------------------------------------------

const tagDayB = new Date(2026, 11, 4)
const nextDayB = new Date(2026, 11, 5)
const decemberB = new Date(2026, 11, 1)

// Drawn open: the real closed trigger, and under it the popup's classes from
// popover.tsx (as date-picker.tsx sets them) holding the real Calendar.
// Awake: the picked day moves from Fri 4 Dec to Sat 5 Dec.
function DatePickerMini({ awake }: MiniatureProps) {
  const day = awake ? nextDayB : tagDayB
  return (
    <div className="flex flex-col items-start gap-1">
      <DatePicker aria-label="Tag due" value={day} className="w-64" />
      <div data-slot="popover-content" className={cn(popoverPaperB, "w-auto flex-row gap-0 p-0")}>
        <Calendar mode="single" required month={decemberB} selected={day} />
      </div>
    </div>
  )
}

// Density strip -----------------------------------------------------------------

// Five weeks of days, busier at weekends. Awake: the window moves a week on.
const densityBins = Array.from({ length: 35 }, (_, i) => ({
  date: new Date(2026, 9, 1 + i),
  count: [3, 2, 4, 3, 5, 9, 8][i % 7] - (i > 10 && i < 17 ? 2 : 0),
}))

function DensityStripMini({ awake }: MiniatureProps) {
  return (
    <DensityStrip
      aria-label="Bookings by day"
      className="w-64"
      bins={densityBins}
      value={awake ? { from: new Date(2026, 9, 15), to: new Date(2026, 9, 28) } : { from: new Date(2026, 9, 8), to: new Date(2026, 9, 21) }}
    />
  )
}

// Description list ------------------------------------------------------------

// A booking's details in two columns. Static.
function DescriptionListMini() {
  return (
    <DescriptionList layout="columns" className="w-72">
      <DescriptionItem>
        <DescriptionTerm>Student</DescriptionTerm>
        <DescriptionDetails>Tomás Amaro</DescriptionDetails>
      </DescriptionItem>
      <DescriptionItem>
        <DescriptionTerm>Status</DescriptionTerm>
        <DescriptionDetails>
          <Badge variant="secondary">Confirmed</Badge>
        </DescriptionDetails>
      </DescriptionItem>
      <DescriptionItem>
        <DescriptionTerm>Booking</DescriptionTerm>
        <DescriptionDetails>
          <code className="font-mono text-xs">MR-2054</code>
          <CopyButton value="MR-2054" label="Copy booking ref" size="icon-xs" />
        </DescriptionDetails>
      </DescriptionItem>
      <DescriptionItem>
        <DescriptionTerm>Updated</DescriptionTerm>
        <DescriptionDetails>Fri 27 Nov, 14:20</DescriptionDetails>
      </DescriptionItem>
    </DescriptionList>
  )
}

// Diff ------------------------------------------------------------------------

const beforeB = "Controls are 32px high with 8px corners."
const afterB = "Controls are 28px high with 6px corners."

// An inline word diff. Static.
function DiffMini() {
  return <Diff before={beforeB} after={afterB} className="w-72" />
}

// Drawer ----------------------------------------------------------------------

// Drawn open, static: the bottom drawer's popup and content classes from
// drawer.tsx, with the real swipe handle, header, title, description and
// footer inside a closed Drawer root.
function DrawerMini() {
  return (
    <Drawer>
      <div
        data-swipe-axis="y"
        data-swipe-direction="down"
        className="group/drawer-popup flex w-72 flex-col rounded-t-xl border-t bg-popover text-sm text-popover-foreground"
      >
        <DrawerSwipeHandle />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[inherit]">
          <DrawerHeader>
            <DrawerTitle>Maré 2.4</DrawerTitle>
            <DrawerDescription>Tag due Fri 4 Dec. 3 fixes are still in review.</DrawerDescription>
          </DrawerHeader>
          <div className="p-4 text-sm">Schools and Payouts screens are ready on web.</div>
          <DrawerFooter>
            <Button>Tag release</Button>
            <Button variant="outline">Not yet</Button>
          </DrawerFooter>
        </div>
      </div>
    </Drawer>
  )
}

// Empty -----------------------------------------------------------------------

// No lessons yet, with an icon and one action. Static.
function EmptyMini() {
  return (
    <Empty className="w-80">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PaletteIcon />
        </EmptyMedia>
        <EmptyTitle>No lessons yet</EmptyTitle>
        <EmptyDescription>Add a lesson to open bookings at this school.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <PlusIcon data-icon="inline-start" />
          Add lesson
        </Button>
      </EmptyContent>
    </Empty>
  )
}

// Error state -----------------------------------------------------------------

// A panel that failed, with Try again. Static.
function ErrorStateMini() {
  return (
    <ErrorState className="w-80 border">
      <ErrorStateHeader>
        <ErrorStateMedia>
          <TriangleAlertIcon />
        </ErrorStateMedia>
        <ErrorStateTitle>Bookings did not load</ErrorStateTitle>
        <ErrorStateDescription>The server took too long to answer. Nothing was lost.</ErrorStateDescription>
      </ErrorStateHeader>
      <ErrorStateContent>
        <Button variant="outline">
          <RefreshCwIcon data-icon="inline-start" />
          Try again
        </Button>
      </ErrorStateContent>
    </ErrorState>
  )
}

// Field -----------------------------------------------------------------------

// A field with its label inside and a description. Static.
function FieldMini() {
  return (
    <Field className="w-64">
      <InputGroup>
        <InputGroupInput id="mini-b-field" defaultValue="ericeira/beginner-am" />
        <InputGroupAddon align="block-start">
          <Label htmlFor="mini-b-field">Name</Label>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Lowercase, with a slash after the school.</FieldDescription>
    </Field>
  )
}

// File upload -----------------------------------------------------------------

// A file list: one uploaded, one uploading. Awake: the upload's bar fills
// from 64 to 92 percent.
function FileUploadMini({ awake }: MiniatureProps) {
  return (
    <FileList aria-label="Attached files" className="w-80">
      <FileListItem name="Surf school licence.pdf" size={2_516_582} progress={100} onRemove={noopB} />
      <FileListItem name="Miguel Costa headshot.jpg" size={845_000} progress={awake ? 92 : 64} onRemove={noopB} />
    </FileList>
  )
}

// Filter bar ------------------------------------------------------------------

const statusesB = ["Confirmed", "Weather hold", "Refunded"]

// Drawn open: the real bar with a chip and a closed Add filter, and under Add
// filter the popup's classes from popover.tsx (as filter-bar.tsx sets them)
// holding the real options. Awake: Refunded is pressed too.
function FilterBarMini({ awake }: MiniatureProps) {
  return (
    <FilterBar aria-label="Filters for bookings" className="items-start">
      <FilterChip field="Status" value="Weather hold" onRemove={noopB} />
      <div className="flex flex-col items-start gap-1">
        <FilterAdd>{null}</FilterAdd>
        <div data-slot="popover-content" className={cn(popoverPaperB, "w-56 gap-3 p-2")}>
          <FilterOptions
            field="Status"
            options={statusesB}
            selected={awake ? ["Weather hold", "Refunded"] : ["Weather hold"]}
            onToggle={noopB}
          />
        </div>
      </div>
    </FilterBar>
  )
}

// Form ------------------------------------------------------------------------

// A short form: one fieldset with one field, and its actions. Static.
function FormMini() {
  return (
    <Form aria-label="Request access" className="w-72">
      <Fieldset>
        <FieldsetLegend>Contact</FieldsetLegend>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="mini-b-form-name">Full name</FieldLabel>
            <Input id="mini-b-form-name" name="name" placeholder="Tomás Amaro" />
          </Field>
        </FieldGroup>
      </Fieldset>
      <FormActions>
        <Button variant="outline">Cancel</Button>
        <Button>Request access</Button>
      </FormActions>
    </Form>
  )
}

// Hover card ------------------------------------------------------------------

// Drawn open, static: the link trigger, and under it the popup's classes from
// hover-card.tsx holding a person.
function HoverCardMini() {
  return (
    <div className="flex flex-col items-center gap-1">
      <Button variant="link">Inês Carvalho</Button>
      <div className="z-50 w-64 origin-(--transform-origin) rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-paper outline-hidden">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback>IC</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <p className="font-medium">Inês Carvalho</p>
            <p className="text-muted-foreground">Design lead at Maré. Maré 2.4 tag due Fri 4 Dec.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Inline edit -----------------------------------------------------------------

// A title at rest and a body line open for editing. Static.
function InlineEditMini() {
  return (
    <div className="flex w-64 flex-col gap-2 px-2">
      <InlineEdit aria-label="Release name" size="title" defaultValue="Maré 2.4" />
      <InlineEdit aria-label="Instructor" defaultValue="Miguel Costa" defaultEditing />
    </div>
  )
}

// Input -----------------------------------------------------------------------

// A search field, and a field with a button. Static.
function InputMini() {
  return (
    <div className="flex w-60 flex-col gap-3">
      <Input aria-label="Search lessons" placeholder="Search lessons" />
      <div className="flex gap-2">
        <Input aria-label="Release tag" defaultValue="Maré 2.4" />
        <Button>Tag</Button>
      </div>
    </div>
  )
}

// Input group -----------------------------------------------------------------

// An icon and a count addon, and a button addon. Static.
function InputGroupMini() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Search bookings" placeholder="Search bookings" />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Booking ref" defaultValue="MR-2054" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy booking ref">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

// Input OTP -------------------------------------------------------------------

// Slot classes from input-otp.tsx (InputOTPSlot): the real OTP input listens
// on the document, so the slots are drawn. Group and separator are real.
const otpSlotB =
  "relative flex size-7 items-center justify-center border-y border-r border-input text-sm transition outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40"

function OtpSlotB({ char, active }: { char?: string; active: boolean }) {
  return (
    <div data-slot="input-otp-slot" data-active={active} className={otpSlotB}>
      {char}
      {active && !char && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
}

const otpCodeB = "041226"

// A six slot sign-in code, three digits in. Awake: the fourth digit lands and
// the active slot moves on.
function InputOtpMini({ awake }: MiniatureProps) {
  const filled = awake ? 4 : 3
  const slot = (index: number) => (
    <OtpSlotB key={index} char={index < filled ? otpCodeB[index] : undefined} active={index === filled} />
  )
  return (
    <div className="flex flex-col gap-2">
      <Label>Sign-in code</Label>
      <div className="flex items-center">
        <InputOTPGroup>{[0, 1, 2].map(slot)}</InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>{[3, 4, 5].map(slot)}</InputOTPGroup>
      </div>
    </div>
  )
}

// Item ------------------------------------------------------------------------

// Two outline items, one with a chevron and one with an action. Static.
function ItemMini() {
  return (
    <ItemGroup className="w-72">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <TagIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Maré 2.4</ItemTitle>
          <ItemDescription>Tag due Fri 4 Dec</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon className="size-4" />
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <CircleUserIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Ericeira</ItemTitle>
          <ItemDescription>12 lessons, Sat 28 Nov</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Edit
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}

// Kbd -------------------------------------------------------------------------

// Single keys, a group and a key with an icon. Static.
function KbdMini() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>Esc</Kbd>
        <Kbd>⌘K</Kbd>
      </div>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
      <Kbd>
        <ArrowLeftIcon />
        Previous booking
      </Kbd>
    </div>
  )
}

// Label -----------------------------------------------------------------------

// A label over an input and a label beside a checkbox. Static.
function LabelMini() {
  return (
    <div className="flex w-64 flex-col gap-4">
      <Field>
        <Label htmlFor="mini-b-label">Lesson name</Label>
        <Input id="mini-b-label" placeholder="Beginner, Ericeira, 09:00" />
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="mini-b-label-check" defaultChecked />
        <Label htmlFor="mini-b-label-check">Show weather holds</Label>
      </Field>
    </div>
  )
}

// Lightbox --------------------------------------------------------------------

// The images are drawn from the chart greys, as in the Lightbox demo.
const scenesB = [
  {
    title: "Dawn at Baleal",
    caption: "Cover for the Peniche school page.",
    hills: ["var(--chart-2)", "var(--chart-3)", "var(--chart-4)"],
    sun: "var(--chart-1)",
    cx: 1180,
    cy: 300,
  },
  {
    title: "Low tide at noon",
    caption: "App banner, cropped for the home screen.",
    hills: ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"],
    sun: "var(--chart-4)",
    cx: 420,
    cy: 260,
  },
  {
    title: "Dusk",
    caption: "Cover for the Sagres school page.",
    hills: ["var(--chart-3)", "var(--chart-4)", "var(--chart-5)"],
    sun: "var(--chart-2)",
    cx: 800,
    cy: 220,
  },
]

function PlateB({ scene }: { scene: (typeof scenesB)[number] }) {
  return (
    <svg viewBox="0 0 1600 1000" aria-hidden="true" className="block aspect-[8/5] h-full w-auto max-w-full rounded-xl">
      <rect width="1600" height="1000" fill="var(--muted)" />
      <circle cx={scene.cx} cy={scene.cy} r="120" fill={scene.sun} />
      <path d="M0 640 C 300 520 520 560 760 620 S 1260 540 1600 600 L 1600 1000 L 0 1000 Z" fill={scene.hills[0]} />
      <path d="M0 760 C 260 680 560 700 820 760 S 1300 700 1600 740 L 1600 1000 L 0 1000 Z" fill={scene.hills[1]} />
      <path d="M0 880 C 360 820 700 840 1000 880 S 1400 850 1600 870 L 1600 1000 L 0 1000 Z" fill={scene.hills[2]} />
    </svg>
  )
}

// Drawn open: the backdrop and popup classes from lightbox.tsx in a small
// frame, with the count, Close, Previous, Next and the captioned item.
// Awake: Next, the second image fades in on the figure's own fade.
function LightboxMini({ awake }: MiniatureProps) {
  const index = awake ? 1 : 0
  const scene = scenesB[index]
  return (
    <div className="relative h-64 w-96">
      <div className="absolute inset-0 bg-background/90 supports-backdrop-filter:backdrop-blur-sm" />
      <div className="relative grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-4 p-4 text-sm outline-none">
        <div className="flex items-center justify-between gap-4">
          <p className="text-muted-foreground tabular-nums">
            {index + 1} of {scenesB.length}
          </p>
          <Button variant="secondary" size="icon" aria-label="Close">
            <XIcon />
          </Button>
        </div>
        <div className="grid min-h-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
          <Button variant="secondary" size="icon" aria-label="Previous">
            <ChevronLeftIcon />
          </Button>
          <figure
            key={scene.title}
            className={cn(
              "flex h-full min-h-0 flex-col items-center justify-center gap-3",
              awake && "animate-in fade-in-0 duration-quick"
            )}
          >
            <div className="flex min-h-0 w-full flex-1 items-center justify-center [&>svg]:max-h-full [&>svg]:max-w-full">
              <PlateB scene={scene} />
            </div>
            <figcaption className="flex max-w-xl flex-col items-center gap-0.5 text-center">
              <p className="font-medium text-foreground">{scene.title}</p>
              <p className="text-muted-foreground">{scene.caption}</p>
            </figcaption>
          </figure>
          <Button variant="secondary" size="icon" aria-label="Next">
            <ChevronRightIcon />
          </Button>
        </div>
        <span />
      </div>
    </div>
  )
}

// Link ------------------------------------------------------------------------

// Inline links in running text, and a standalone link. Static.
function LinkMini() {
  return (
    <div className="flex w-64 flex-col gap-3 text-sm">
      <p className="leading-5 text-muted-foreground">
        Every lesson follows the <Link href="#">weather policy</Link>, so a hold reaches every{" "}
        <Link href="#">booked student</Link> at once.
      </p>
      <Link variant="standalone" href="#">
        See all 104 bookings
      </Link>
    </div>
  )
}

// Marker ----------------------------------------------------------------------

// Three markers: an event, a running check and a date separator. Awake: the
// spinner turns (paused at rest like every CSS animation in a well).
function MarkerMini() {
  return (
    <div className="flex w-64 flex-col gap-4">
      <Marker>
        <MarkerIcon>
          <CircleUserIcon />
        </MarkerIcon>
        <MarkerContent>Tomás Amaro joined the chat</MarkerContent>
      </Marker>
      <Marker role="status">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Checking the swell at Ericeira</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Fri 4 Dec</MarkerContent>
      </Marker>
    </div>
  )
}

// Menubar ---------------------------------------------------------------------

// Drawn open: the bar and trigger classes from menubar.tsx (the real bar
// listens on the window for its hover), File shown open, and its menu drawn
// with the dropdown-menu.tsx paper and rows. Awake: the highlight glides from
// New booking to Duplicate.
const miniaturesB: Record<string, ComponentType<{ awake: boolean }>> = {
  "data-table": DataTableMini,
  "date-picker": DatePickerMini,
  "density-strip": DensityStripMini,
  "description-list": DescriptionListMini,
  diff: DiffMini,
  drawer: DrawerMini,
  empty: EmptyMini,
  "error-state": ErrorStateMini,
  field: FieldMini,
  "file-upload": FileUploadMini,
  "filter-bar": FilterBarMini,
  form: FormMini,
  "hover-card": HoverCardMini,
  "inline-edit": InlineEditMini,
  input: InputMini,
  "input-group": InputGroupMini,
  "input-otp": InputOtpMini,
  item: ItemMini,
  kbd: KbdMini,
  label: LabelMini,
  lightbox: LightboxMini,
  link: LinkMini,
  marker: MarkerMini,
}

// Part C ----------------------------------------------------------------------

type MiniaturePropsC = { awake: boolean }

// Data ------------------------------------------------------------------------

const chatC = [
  { id: "1", role: "user", text: "Is the Baleal lesson still on for Sun 29 Nov?" },
  { id: "2", role: "assistant", text: "It is on a weather hold. The school checks the swell at 07:00." },
  { id: "3", role: "user", text: "And if it is called off?" },
  { id: "4", role: "assistant", text: "It moves to Sat 5 Dec, or €45.00 goes back to the card." },
] as const

const modesC = ["Beginner", "Improver", "Private"]

const bookingsC = Array.from({ length: 12 }, (_, i) => `Booking MR-${4820 - i}`)

const schoolsC = ["Ericeira", "Carcavelos", "Costa da Caparica", "Sagres"]

// Glide rows ------------------------------------------------------------------

// The menus' row highlight, as MenuGlideRows in miniatures.tsx: awake, it
// glides from the first row to the second on the drum curve. The caller
// passes the popup's own highlight fill and row height (mark) and the one row
// step it travels (moved).
function MenuGlideRowsC({
  awake,
  rows,
  mark,
  moved,
}: {
  awake: boolean
  rows: ReactNode[]
  mark: string
  moved: string
}) {
  return (
    <div className="relative flex flex-col">
      <span
        className={cn(
          "absolute inset-x-0 top-0 rounded-md transition-[translate] duration-quick ease-drum",
          mark,
          awake && moved
        )}
      />
      {rows}
    </div>
  )
}

// Miniatures ------------------------------------------------------------------

// Two chat bubbles, a question and its answer. Static.
function MessageMini() {
  return (
    <div className="flex w-72 flex-col gap-6">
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
            <BubbleContent>09:00 at Praia do Sul. Boards and wetsuits are included.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  )
}

// Drawn: a short chat in the scroller's frame, settled at its end (the real
// viewport stays hidden until it has scrolled, which never happens in a well). Static.
function MessageScrollerMini() {
  return (
    <div className="flex h-48 w-64 flex-col justify-end gap-3 overflow-hidden rounded-lg border px-3 pb-3">
      {chatC.map((message) => (
        <Message key={message.id} align={message.role === "user" ? "end" : "start"}>
          <MessageContent>
            <Bubble variant={message.role === "user" ? "default" : "muted"}>
              <BubbleContent>{message.text}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      ))}
    </div>
  )
}

// Places booked at Ericeira. Awake: fills from 42 to 78, past the warning
// threshold, so the fill turns to the warning tone.
function MeterMini({ awake }: MiniaturePropsC) {
  const value = awake ? 78 : 42
  return (
    <div className="w-64">
      <Meter
        label="Places booked, Ericeira"
        value={value}
        max={100}
        valueText={`${value} of 100`}
        warning={75}
        danger={90}
      />
    </div>
  )
}

// A labelled lesson select with a hint. Static.
// Four admin rows with icons, Overview current. Awake: the current page moves
// to Bookings. The list box takes NavList's classes from nav-item.tsx, drawn
// without its fluid hover, which listens on the window.
function NavItemMini({ awake }: MiniaturePropsC) {
  return (
    <nav aria-label="Maré admin" className="w-56">
      <div className="relative flex flex-col gap-0.5">
        <NavItem active={!awake}>
          <HomeIcon />
          Overview
        </NavItem>
        <NavItem active={awake}>
          <LibraryIcon />
          Bookings
          <NavItemTrailing>68</NavItemTrailing>
        </NavItem>
        <NavItem>
          <SchoolIcon />
          Schools
          <NavItemTrailing>6</NavItemTrailing>
        </NavItem>
        <NavItem>
          <WalletIcon />
          Payouts
        </NavItem>
      </div>
    </nav>
  )
}

// Drawn open: the bar with the Maré 2.4 trigger open, first, and its panel
// below, aligned to its start.
// Trigger classes from navigationMenuTriggerStyle with its open fill and
// turned chevron; panel classes from the Popup and Content, link classes
// from NavigationMenuLink, all in navigation-menu.tsx. Awake: the link
// highlight glides from To do to In review.
function NavigationMenuMini({ awake }: MiniaturePropsC) {
  const link = "relative flex items-center gap-2 rounded-md p-2 text-sm [&_svg:not([class*='size-'])]:size-4"
  const chevron = "relative top-px ml-1 size-3 transition duration-move"
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex items-center">
        <div className={cn(navigationMenuTriggerStyle(), "bg-muted/50")}>
          Maré 2.4 <ChevronDownIcon className={cn(chevron, "rotate-180")} aria-hidden="true" />
        </div>
        <div className={navigationMenuTriggerStyle()}>
          Lessons <ChevronDownIcon className={chevron} aria-hidden="true" />
        </div>
        <div className={navigationMenuTriggerStyle()}>Changelog</div>
      </div>
      <div className="w-48 rounded-lg bg-popover p-1 text-popover-foreground shadow-paper">
        <MenuGlideRowsC
          awake={awake}
          mark="h-8 bg-muted"
          moved="translate-y-8"
          rows={[
            <div key="todo" className={link}>
              <CircleDashedIcon />
              To do
            </div>,
            <div key="review" className={link}>
              <CircleDotIcon />
              In review
            </div>,
            <div key="done" className={link}>
              <CircleCheckIcon />
              Done
            </div>,
          ]}
        />
      </div>
    </div>
  )
}

// Students on a lesson, with steppers. Awake: steps from 5 to 6.
function NumberFieldMini({ awake }: MiniaturePropsC) {
  return (
    <div className="flex flex-col gap-2">
      <Label>Students</Label>
      <NumberField aria-label="Students" value={awake ? 6 : 5} min={1} max={20} />
    </div>
  )
}

// The Maré 2.4 release header: breadcrumb, title, subtitle, and its actions
// folded to a More button and the primary one, as at narrow widths. Static.
function PageColumnMini() {
  return (
    <ReadingColumn className="w-90 gap-3 p-0 md:pt-0">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle level={2}>First lesson</PageHeaderTitle>
          <PageHeaderDescription>Two hours, a group of six.</PageHeaderDescription>
        </PageHeaderContent>
      </PageHeader>
    </ReadingColumn>
  )
}

function PageHeaderMini() {
  return (
    <div className="w-90">
      <PageHeader>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink>Releases</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Maré 2.4</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <PageHeaderRow>
          <PageHeaderContent>
            <PageHeaderTitle>Maré 2.4</PageHeaderTitle>
            <PageHeaderDescription>Tag due Fri 4 Dec.</PageHeaderDescription>
          </PageHeaderContent>
          <PageHeaderActions
            secondary={[
              { label: "Duplicate", icon: CopyIcon },
              { label: "Export", icon: DownloadIcon },
            ]}
            primary={{ label: "Tag release" }}
          />
        </PageHeaderRow>
      </PageHeader>
    </div>
  )
}

// Previous, pages 1 to 3, a gap and Next. Awake: the current page moves from
// 2 to 3.
function PaginationMini({ awake }: MiniaturePropsC) {
  const current = awake ? 3 : 2
  return (
    <Pagination className="mx-0 w-auto">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink isActive={page === current}>{page}</PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

// A new password with the strength hint. Awake: the password grows from
// Fair to Strong and the bars fill and change tone.
function PasswordInputMini({ awake }: MiniaturePropsC) {
  return (
    <PasswordInput
      aria-label="New password"
      value={awake ? "Ericeira-2026!" : "ericeira2026"}
      readOnly
      strength
      className="w-64"
    />
  )
}

// Drawn open, static: the trigger and, below it, the popup with the classes
// of PopoverContent's Popup in popover.tsx; the real header, title and
// description inside a closed Popover root.
function PopoverMini() {
  return (
    <Popover>
      <div className="flex flex-col items-start gap-1">
        <PopoverTrigger render={<Button variant="outline" />}>Maré 2.4</PopoverTrigger>
        <div className="flex w-72 flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-paper">
          <PopoverHeader>
            <PopoverTitle>Maré 2.4</PopoverTitle>
            <PopoverDescription>Tag due Fri 4 Dec. In review, with tide alerts and group bookings.</PopoverDescription>
          </PopoverHeader>
        </div>
      </div>
    </Popover>
  )
}

// The Maré 2.4 release, with label and value. Awake: fills from 56 to 80.
function ProgressMini({ awake }: MiniaturePropsC) {
  return (
    <Progress value={awake ? 80 : 56} className="w-64">
      <ProgressLabel>Maré 2.4</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}

// Three lessons. Awake: the pick moves from Beginner to Improver.
function RadioGroupMini({ awake }: MiniaturePropsC) {
  return (
    <RadioGroup value={awake ? "Improver" : "Beginner"} aria-label="Lesson" className="w-fit">
      {modesC.map((mode) => (
        <div key={mode} className="flex items-center gap-2">
          <RadioGroupItem value={mode} aria-label={mode} />
          <Label className="font-normal">{mode}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

// A lesson rating with its count. Awake: one more star fills, 3 to 4.
function RatingMini({ awake }: MiniaturePropsC) {
  const score = awake ? 4 : 3
  return (
    <div className="flex items-center gap-3">
      <Rating aria-label="Rate the Beginner lesson" value={score} />
      <span className="w-10 text-sm text-muted-foreground tabular-nums">{score} of 5</span>
    </div>
  )
}

// Drawn static: two panes split by a handle with a grip, with the classes of
// ResizablePanelGroup and ResizableHandle from resizable.tsx and the demo's
// pane. The real group listens on the window from mount, so it is drawn.
function ResizableMini() {
  const pane = "flex h-full items-center justify-center p-6"
  return (
    <div className="flex h-32 w-64 rounded-lg border">
      <div className={cn(pane, "w-2/5")}>
        <span className="text-sm font-medium">Bookings</span>
      </div>
      <div className="relative flex w-px items-center justify-center bg-border">
        <div className="z-10 flex h-6 w-1 shrink-0 rounded-lg bg-border" />
      </div>
      <div className={cn(pane, "flex-1")}>
        <span className="text-sm font-medium">Lesson</span>
      </div>
    </div>
  )
}

// A framed list of bookings that runs past its edge. Static: its ticks show
// on scroll or pointer only.
function ScrollAreaMini() {
  return (
    <ScrollArea className="h-36 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm leading-none font-medium">Bookings</h4>
        {bookingsC.map((booking) => (
          <Fragment key={booking}>
            <div className="text-sm">{booking}</div>
            <Separator className="my-2" />
          </Fragment>
        ))}
      </div>
    </ScrollArea>
  )
}

// A framed list of bookings with its bottom edge faded where it carries on.
// Static: its ticks show on scroll or pointer only.
// An empty search with its shortcut key cap. Static.
function SearchInputMini() {
  return <SearchInput aria-label="Search bookings" placeholder="Search bookings" shortcut="⌘K" className="w-64" />
}

// Three lessons on a track. Awake: the selected fill glides from Beginner to
// Improver.
function SegmentedControlMini({ awake }: MiniaturePropsC) {
  return (
    <SegmentedControl aria-label="Lesson" value={awake ? "improver" : "beginner"}>
      <SegmentedControlItem value="beginner">Beginner</SegmentedControlItem>
      <SegmentedControlItem value="improver">Improver</SegmentedControlItem>
      <SegmentedControlItem value="private">Private</SegmentedControlItem>
    </SegmentedControl>
  )
}

// Drawn open: the real trigger in a closed Select root, and below it the
// list with the Popup and Item classes from select.tsx, the chosen school
// ticked. Awake: the row highlight glides from Ericeira to Carcavelos.
function SelectMini({ awake }: MiniaturePropsC) {
  const row = "relative flex h-(--size-row) w-full items-center gap-2.5 rounded-md pr-8 pl-2 text-sm"
  const check = "pointer-events-none absolute right-2 flex size-4 items-center justify-center"
  return (
    <div className="flex w-56 flex-col gap-1">
      <Select defaultValue="Costa da Caparica">
        <SelectTrigger aria-label="School" className="w-full">
          <SelectValue />
        </SelectTrigger>
      </Select>
      <div className="relative isolate min-w-36 overflow-hidden rounded-xl border border-popover-border bg-popover p-1.5 text-popover-foreground shadow-paper">
        <MenuGlideRowsC
          awake={awake}
          mark="h-(--size-row) bg-popover-accent"
          moved="translate-y-(--size-row)"
          rows={schoolsC.map((school) => (
            <div
              key={school}
              className={cn(row, school === "Costa da Caparica" && "bg-popover-selected")}
            >
              {school}
              {school === "Costa da Caparica" && (
                <span className={check}>
                  <CheckIcon />
                </span>
              )}
            </div>
          ))}
        />
      </div>
    </div>
  )
}

// The Maré header, a line, and three sections split by vertical lines.
// Static.
function SeparatorMini() {
  return (
    <div className="flex w-64 flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1">
        <div className="leading-none font-medium">Maré</div>
        <div className="text-muted-foreground">Surf lessons on the Portuguese coast</div>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4">
        <div>Bookings</div>
        <Separator orientation="vertical" />
        <div>Schools</div>
        <Separator orientation="vertical" />
        <div>Payouts</div>
      </div>
    </div>
  )
}

// Period picker -----------------------------------------------------------------

// The closed control. Awake: Next steps from October to November.
function PeriodPickerMini({ awake }: { awake: boolean }) {
  return (
    <PeriodPicker
      value={{ kind: "month", key: awake ? "2026-11" : "2026-10" }}
      bounds={{ from: new Date(2025, 0, 1), to: new Date(2026, 10, 30) }}
    />
  )
}

const miniaturesC: Record<string, ComponentType<{ awake: boolean }>> = {
  message: MessageMini,
  "message-scroller": MessageScrollerMini,
  meter: MeterMini,
  "nav-item": NavItemMini,
  "navigation-menu": NavigationMenuMini,
  "number-field": NumberFieldMini,
  "page-column": PageColumnMini,
  "page-header": PageHeaderMini,
  pagination: PaginationMini,
  "password-input": PasswordInputMini,
  "period-picker": PeriodPickerMini,
  popover: PopoverMini,
  progress: ProgressMini,
  "radio-group": RadioGroupMini,
  rating: RatingMini,
  resizable: ResizableMini,
  "scroll-area": ScrollAreaMini,
  "search-input": SearchInputMini,
  "segmented-control": SegmentedControlMini,
  select: SelectMini,
  separator: SeparatorMini,
}

// Part D ----------------------------------------------------------------------

type MiniaturePropsD = { awake: boolean }

const noopD = () => {}

// Data ------------------------------------------------------------------------

const navD = [
  { title: "Overview", icon: HomeIcon },
  { title: "Bookings", icon: CalendarIcon },
  { title: "Schools", icon: SchoolIcon },
  { title: "Releases", icon: TagIcon, count: "1" },
]

const schoolsD = [
  { name: "Ericeira", status: "Paid", lessons: 6 },
  { name: "Carcavelos", status: "Paid", lessons: 4 },
  { name: "Peniche, Baleal", status: "Due", lessons: 2 },
  { name: "Sagres", status: "Due", lessons: 1 },
]

const modesD = [
  { value: "beginner", name: "Beginner" },
  { value: "improver", name: "Improver" },
  { value: "private", name: "Private" },
]

const filesD: TreeNode[] = [
  {
    id: "app",
    name: "app",
    children: [
      { id: "bookings", name: "bookings", children: [{ id: "booking-card", name: "booking-card.tsx", icon: FileCodeIcon }] },
      {
        id: "schools",
        name: "schools",
        children: [
          { id: "schools-page", name: "page.tsx", icon: FileCodeIcon },
          { id: "payouts", name: "payouts.ts", icon: FileCodeIcon },
        ],
      },
    ],
  },
  { id: "changelog", name: "CHANGELOG.md", icon: FileTextIcon },
]

const noteD =
  "Maré 2.4 brings group bookings to every school on the coast: up to eight students in one go, a Beginner, Improver or Private lesson, boards and wetsuits in each size, and one payment. Payouts to schools go out each Monday."

// Miniatures ------------------------------------------------------------------

// Drawn open, static: a page with the sheet open on the right. Overlay and
// panel classes from sheet.tsx (SheetOverlay, SheetContent side right, its
// close button); the real header, title, description and footer inside a
// closed Sheet root.
function SheetMini() {
  return (
    <div className="relative h-48 w-80 overflow-hidden rounded-lg border bg-background">
      <div className="absolute inset-0 bg-scrim supports-backdrop-filter:backdrop-blur-xs" />
      <Sheet>
        <div className="absolute inset-y-0 right-0 flex w-3/4 flex-col gap-4 border-l bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg">
          <SheetHeader>
            <SheetTitle>Edit lesson</SheetTitle>
            <SheetDescription>Changes apply to new bookings after saving.</SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <Button>Save lesson</Button>
          </SheetFooter>
          <Button variant="ghost" size="icon-sm" className="absolute top-3 right-3">
            <XIcon />
          </Button>
        </div>
      </Sheet>
    </div>
  )
}

// Drawn, since Sidebar Provider listens for a keyboard shortcut on the
// window: the panel's classes from sidebar.tsx (Sidebar, collapsible none;
// the header's menu button from sidebarMenuButtonVariants, size lg), with
// the real header, group, label, menu and Nav items inside. Awake, the
// current page moves from Overview to Bookings.
function SidebarMini({ awake }: MiniaturePropsD) {
  const current = awake ? "Bookings" : "Overview"
  return (
    <div className="flex w-64 flex-col overflow-hidden rounded-lg border bg-sidebar text-sidebar-foreground">
      <SidebarHeader>
        <div className="flex h-12 w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm [&_svg]:size-4 [&_svg]:shrink-0">
          <BoxIcon />
          <div className="flex flex-col">
            <span className="font-medium">Maré</span>
            <span className="text-xs text-muted-foreground">Maré 2.4 in review</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navD.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <NavItem render={<div />} active={item.title === current}>
                    <item.icon />
                    {item.title}
                    {item.count && <NavItemTrailing>{item.count}</NavItemTrailing>}
                  </NavItem>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </div>
  )
}

// Static: an avatar and name line over a card of text lines. The pulse is
// the skeleton's own animation, running only while awake.
function SkeletonMini() {
  return (
    <Card className="w-60">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="grid flex-1 gap-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </CardContent>
    </Card>
  )
}

// Drawn, since Split View sits on Resizable, whose handle listens on the
// window: the frame, panes and handle line from split-view.tsx and
// resizable.tsx, with the real list rows. Awake, the pick moves from
// Refund to Wetsuit size and the detail follows.
// Static: bookings this week, up 35, with its sparkline.
function StatCardMini() {
  return (
    <StatCard
      label="Bookings"
      value="104"
      change={{ value: "35", direction: "up" }}
      caption="since Monday"
      sparkline={[41, 44, 52, 63, 68, 81, 104]}
    />
  )
}

// Static: four tones with labels. The dot never pulses.
function StatusDotMini() {
  return (
    <div className="flex flex-col gap-3">
      <StatusDot tone="success">Confirmed</StatusDot>
      <StatusDot tone="info">Awaiting the school</StatusDot>
      <StatusDot tone="warning">Weather hold</StatusDot>
      <StatusDot tone="destructive">Payment failed</StatusDot>
    </div>
  )
}

// Awake: the release advances a step, Tag done and Publish current.
function StepperMini({ awake }: MiniaturePropsD) {
  return (
    <Stepper aria-label="Release steps" className="w-80">
      <StepperItem status="done" title="Draft" />
      <StepperItem status="done" title="Review" />
      <StepperItem status={awake ? "done" : "current"} title="Tag" />
      <StepperItem status={awake ? "current" : "upcoming"} title="Publish" />
    </Stepper>
  )
}

// Static: school payouts, Peniche selected.
function TableMini() {
  return (
    <Table className="w-80">
      <TableHeader>
        <TableRow>
          <TableHead>School</TableHead>
          <TableHead>Payout</TableHead>
          <TableHead className="text-right">Lessons</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {schoolsD.map((school) => (
          <TableRow key={school.name} data-state={school.name === "Peniche, Baleal" ? "selected" : undefined}>
            <TableCell>{school.name}</TableCell>
            <TableCell>
              <Badge variant={school.status === "Paid" ? "default" : "outline"}>{school.status}</Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">{school.lessons}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

// Awake: the indicator moves from Overview to Lessons.
function TabsMini({ awake }: MiniaturePropsD) {
  return (
    <Tabs value={awake ? "lessons" : "overview"} className="w-72">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="lessons">Lessons</TabsTrigger>
        <TabsTrigger value="kit">Kit</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-muted-foreground">
        Seven schools on the coast, from Nazaré to Sagres.
      </TabsContent>
      <TabsContent value="lessons" className="text-muted-foreground">
        Beginner, Improver and Private, at every school.
      </TabsContent>
      <TabsContent value="kit" className="text-muted-foreground">
        Every lesson includes a board and a wetsuit.
      </TabsContent>
    </Tabs>
  )
}

// Static: three surf spots as chips.
function TagsInputMini() {
  return <TagsInput aria-label="Surf spots" placeholder="Add a spot" defaultValue={["Ericeira", "Peniche", "Sagres"]} className="w-64" />
}

// Static: the line under a sign in form.
function TextMini() {
  return (
    <Text>
      New to Maré? <Link render={<span />}>Create an account</Link>
    </Text>
  )
}

// Static: release notes with a label and description.
function TextareaMini() {
  return (
    <Field className="w-64">
      <FieldLabel>Release notes</FieldLabel>
      <Textarea rows={3} defaultValue="Maré 2.4 adds tide alerts and group bookings at every school." />
      <FieldDescription>Shown in the app after the update.</FieldDescription>
    </Field>
  )
}

// Static: the segmented field, no popup to draw.
function TimePickerMini() {
  return (
    <Field className="w-fit">
      <FieldLabel>Ericeira lesson</FieldLabel>
      <TimePicker aria-label="Ericeira lesson" defaultValue="14:30" />
    </Field>
  )
}

// Static: three entries from today.
function TimelineMini() {
  return (
    <Timeline className="w-80">
      <TimelineGroup label="Today">
        <TimelineItem>
          <TimelineMark>
            <Avatar size="sm">
              <AvatarFallback>TA</AvatarFallback>
            </Avatar>
          </TimelineMark>
          <TimelineContent>
            <TimelineTitle>
              <strong>Tomás Amaro</strong> booked a lesson
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-28T16:40">16:40</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineMark>
            <StatusDot tone="success" />
          </TimelineMark>
          <TimelineContent>
            <TimelineTitle>
              <strong>MR-4820</strong> confirmed
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-28T15:05">15:05</TimelineTime>
          </TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineMark>
            <StatusDot tone="warning" />
          </TimelineMark>
          <TimelineContent>
            <TimelineTitle>
              <strong>Peniche</strong> on a weather hold
            </TimelineTitle>
            <TimelineTime dateTime="2026-11-28T11:30">11:30</TimelineTime>
          </TimelineContent>
        </TimelineItem>
      </TimelineGroup>
    </Timeline>
  )
}

// Drawn open, static: one toast with an action. Classes from toast.tsx
// (Toast, ToastContent, ToastTitle, ToastDescription, ToastAction,
// ToastClose), since its parts need a toast in a manager.
function ToastMini() {
  return (
    <div className="w-80 rounded-2xl bg-popover text-popover-foreground shadow-paper">
      <div className="flex items-center gap-3 overflow-hidden p-4">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="text-sm font-medium">Booking cancelled</div>
          <div className="text-sm text-muted-foreground">MR-4820 was removed from Sat 5 Dec.</div>
        </div>
        <Button variant="outline" size="sm" className="shrink-0">
          Undo
        </Button>
        <Button variant="ghost" size="icon-sm" className="relative shrink-0 text-muted-foreground">
          <XIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}

// Awake: presses on.
function ToggleMini({ awake }: MiniaturePropsD) {
  return (
    <Toggle variant="outline" pressed={awake}>
      <BookmarkIcon />
      Save the spot
    </Toggle>
  )
}

// Awake: the highlight slides from Beginner to Improver.
function ToggleGroupMini({ awake }: MiniaturePropsD) {
  return (
    <ToggleGroup variant="outline" spacing={0} value={[awake ? "improver" : "beginner"]}>
      {modesD.map(({ value, name }) => (
        <ToggleGroupItem key={value} value={value}>
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

// Awake: the alignment highlight slides from left to centre. The text style
// button is a plain toolbar button here, no menu.
function ToolbarMini({ awake }: MiniaturePropsD) {
  return (
    <Toolbar aria-label="Text formatting">
      <ToolbarButton>
        Body
        <ChevronDownIcon data-icon="inline-end" />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToggleGroup multiple aria-label="Style" value={["bold"]}>
        <ToolbarButton render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
          <BoldIcon />
        </ToolbarButton>
        <ToolbarButton render={<ToggleGroupItem value="italic" aria-label="Italic" />}>
          <ItalicIcon />
        </ToolbarButton>
        <ToolbarButton render={<ToggleGroupItem value="underline" aria-label="Underline" />}>
          <UnderlineIcon />
        </ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToggleGroup aria-label="Alignment" value={[awake ? "center" : "left"]}>
        <ToolbarButton render={<ToggleGroupItem value="left" aria-label="Align left" />}>
          <AlignLeftIcon />
        </ToolbarButton>
        <ToolbarButton render={<ToggleGroupItem value="center" aria-label="Align centre" />}>
          <AlignCenterIcon />
        </ToolbarButton>
        <ToolbarButton render={<ToggleGroupItem value="right" aria-label="Align right" />}>
          <AlignRightIcon />
        </ToolbarButton>
      </ToggleGroup>
    </Toolbar>
  )
}

// Drawn open, static: the popup's classes (side top, plain) from
// tooltip.tsx (TooltipContent), 6 above the real trigger.
function TooltipMini() {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative z-50 inline-flex w-fit max-w-xs items-center gap-1.5 rounded-lg border border-tooltip-border/80 bg-tooltip/55 bg-(image:--grain) px-2.5 py-(--size-tooltip-y) text-xs text-tooltip-foreground shadow-2xs backdrop-blur-(--blur-glass) dark:shadow-none">
        Adds the Beginner lesson to Sat 5 Dec
      </div>
      <Button variant="outline">Add to timetable</Button>
    </div>
  )
}

// Awake: the Peniche payouts check opens to show its issue.
function TraceMini({ awake }: MiniaturePropsD) {
  return (
    <Trace className="w-80">
      <TraceLine>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>Read lib/tides/forecast.ts</TraceTitle>
        <TraceDescription>0.4s</TraceDescription>
      </TraceLine>
      <TraceCollapsible open={awake} onOpenChange={noopD}>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <FileWarningIcon />
            </TraceIcon>
            <TraceTitle>Checked Peniche payouts, 1 issue</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>November is €1,240.00. December has no invoice yet.</TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

// Static: app files with schools open and payouts.ts picked.
function TreeViewMini() {
  return (
    <TreeView
      aria-label="mare-app files"
      items={filesD}
      defaultExpanded={["app", "schools"]}
      defaultSelected="payouts"
      className="w-56"
    />
  )
}

// Static: release notes cut to three lines with Show more.
function TruncateMini() {
  return (
    <Truncate lines={3} className="w-64">
      {noteD}
    </Truncate>
  )
}

const miniaturesD: Record<string, ComponentType<{ awake: boolean }>> = {
  sheet: SheetMini,
  sidebar: SidebarMini,
  skeleton: SkeletonMini,
  "stat-card": StatCardMini,
  "status-dot": StatusDotMini,
  stepper: StepperMini,
  table: TableMini,
  tabs: TabsMini,
  "tags-input": TagsInputMini,
  text: TextMini,
  textarea: TextareaMini,
  "time-picker": TimePickerMini,
  timeline: TimelineMini,
  toast: ToastMini,
  toggle: ToggleMini,
  "toggle-group": ToggleGroupMini,
  toolbar: ToolbarMini,
  tooltip: TooltipMini,
  trace: TraceMini,
  "tree-view": TreeViewMini,
  truncate: TruncateMini,
}

// More pieces ---------------------------------------------------------------

// Bookings today. Awake: the units roll one step, 128 to 129.
function RollingCounterMini({ awake }: MiniatureProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-muted-foreground">Bookings today</span>
      <RollingCounter value={awake ? 129 : 128} className="text-display weight-display" />
    </div>
  )
}

// The lesson photo, raw and graded, a smaller copy of the demo's Ericeira.
function BeachMini({ graded }: { graded: boolean }) {
  const id = graded ? "mini-graded" : "mini-raw"
  return (
    <svg
      viewBox="0 0 300 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={graded ? undefined : { filter: "grayscale(1) contrast(0.7) brightness(1.08)" }}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cobalt)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--warning)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--info)" />
          <stop offset="1" stopColor="var(--cobalt)" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="var(--background)" />
      <rect width="300" height="120" fill={`url(#${id}-sky)`} />
      <circle cx="210" cy="92" r="18" fill="var(--warning)" opacity="0.85" />
      <rect y="110" width="300" height="50" fill={`url(#${id}-sea)`} />
      <path d="M0 160 Q 80 148 160 158 T 300 152 L 300 200 L 0 200 Z" fill="var(--warning)" opacity="0.45" />
      <path d="M0 172 Q 90 162 170 170 T 300 166 L 300 200 L 0 200 Z" fill="var(--warning)" opacity="0.35" />
    </svg>
  )
}

// Drawn with the classes from image-compare.tsx (the real one only moves
// under a hand). Awake: the handle and the cut move from 40 to 68 percent,
// 300 on the drum curve.
function ImageCompareMini({ awake }: MiniatureProps) {
  const position = awake ? 68 : 40
  const move = "duration-move ease-drum"
  const label = "absolute rounded-md bg-background/80 px-2 py-0.5 text-xs text-foreground backdrop-blur-(--blur-glass)"
  return (
    <div className="relative isolate aspect-[3/2] w-72 overflow-hidden rounded-xl border">
      <div className="absolute inset-0 [&>*]:size-full">
        <BeachMini graded />
      </div>
      <div
        className={cn("absolute inset-0 transition-[clip-path] [&>*]:size-full", move)}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <BeachMini graded={false} />
      </div>
      <span className={cn(label, "top-2 left-2")}>Raw</span>
      <span className={cn(label, "top-2 right-2")}>Graded</span>
      <div
        style={{ left: `${position}%` }}
        className={cn("absolute inset-y-0 w-px -translate-x-1/2 bg-background shadow-thumb transition-[left] dark:bg-foreground", move)}
      />
      <div
        style={{ left: `${position}%` }}
        className={cn("absolute top-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-[left]", move)}
      >
        <span className="flex h-(--size-thumb) w-3.5 items-center justify-center rounded-thumb bg-background shadow-thumb dark:bg-foreground">
          <span className="h-2 w-px bg-control-edge" />
        </span>
      </div>
    </div>
  )
}

// Drawn with the classes from hold-to-confirm.tsx on the real Button (the
// real one only fills under a held press). Awake: the fill sweeps half way
// at the hold's even pace (1.2s for all of it), then drains, 300 on the
// even curve, as when let go early.
// A Maré team agent session. Awake: History grows a step, 84k to 110k of
// 200k, on the meter's own 150 width change.
function ContextMeterMini({ awake }: MiniatureProps) {
  return (
    <ContextMeter
      label="Context"
      total={200_000}
      warning={150_000}
      danger={180_000}
      segments={[
        { label: "System", value: 12_000 },
        { label: "Files", value: 31_000 },
        { label: "History", value: awake ? 67_000 : 41_000 },
      ]}
      className="w-72"
    />
  )
}

// Drawn open, static: a booking row with its level trigger at the end (the
// classes from inline-select.tsx), and the list opened on it with Select's rows, the
// current level's row centred on the trigger, as the real one opens under
// the pointer.
// The composer, idle at rest. Awake: the model starts, and the tray opens
// above the field with its first step (300 on the even curve) without
// moving it. Room is kept above for the tray.
function PromptBoxMini({ awake }: MiniatureProps) {
  return (
    <div className="w-80 pt-8">
      <PromptBox
        onSend={() => {}}
        running={awake}
        steps={["Checking Saturday's swell"]}
        placeholder="Ask about Saturday's lessons"
      />
    </div>
  )
}

// App Shell, List. The mark and the names down the left, the bar with where
// you are and one button, and the page's rows. Awake: a row lights.
function AppShellMini({ awake }: MiniatureProps) {
  const rows = ["Marta Silva", "Leonor Santos", "Tomás Amaro", "Sofia Nunes"]
  return (
    <div className="flex h-52 w-96 overflow-hidden rounded-lg border bg-background text-left text-sm">
      <div className="flex w-28 shrink-0 flex-col gap-5 border-r px-4 pt-3">
        <span className="flex size-5 items-center justify-center rounded-sm bg-primary text-primary-foreground [&_svg]:size-3.5">
          <AsteriskIcon />
        </span>
        <div className="flex flex-col gap-2.5 text-muted-foreground">
          {["Overview", "Bookings", "Calendar", "Schools"].map((title) => (
            <span key={title} className={cn(title === "Bookings" && "font-medium text-foreground")}>
              {title}
            </span>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between border-b px-4 font-medium">
          Bookings
          <span className="flex h-6 items-center rounded-md bg-primary px-2 text-xs text-primary-foreground">New</span>
        </div>
        <div className="flex flex-col px-4 pt-2">
          {rows.map((name, index) => (
            <div key={name} className={cn("-mx-2 flex h-8 items-center rounded-md px-2 transition-colors duration-quick", awake && index === 0 && "bg-muted")}>
              {name}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Animated Icon. The four header tab icons, still, and a copy
// button; awake, copy turns into capture.
function AnimatedIconMini({ awake }: MiniatureProps) {
  return (
    <div className="flex items-center gap-4">
      {(["library", "layers", "motion", "layout-bento"] as const).map((name) => (
        <AnimatedIcon key={name} name={name} className="size-7" />
      ))}
      <span className="flex size-11 items-center justify-center rounded-lg bg-muted">
        <AnimatedCopyCapture done={awake} className="size-7" />
      </span>
    </div>
  )
}

// More pieces ---------------------------------------------------------------

// A short answer: a heading, a line, a list. Static.
function ProseMini() {
  return (
    <Prose size="sm" className="w-56">
      <h2>Saturday at Ribeira</h2>
      <p>
        Swell drops to <strong>1.2 m</strong>, so the improvers move to <code>10:30</code>.
      </p>
      <ul>
        <li>6 of 8 places taken</li>
        <li>Board hire open all day</li>
      </ul>
    </Prose>
  )
}

// A slot's properties, drawn at rest (the values are plain text). Awake:
// the hover fills the Status row, as pointing at it does.
function InspectorMini({ awake }: { awake: boolean }) {
  const value = "-mx-2 flex h-(--size-row) min-w-0 items-center gap-2 rounded-lg px-2 text-foreground transition-colors duration-quick"
  return (
    <Inspector className="w-64">
      <InspectorItem label="Status">
        <span className={cn(value, awake && "bg-muted")}>
          <StatusDotE tone="success" />
          Open
          <ChevronDownIcon className={cn("ms-auto size-3.5 text-muted-foreground opacity-0 transition-opacity duration-quick", awake && "opacity-100")} />
        </span>
      </InspectorItem>
      <InspectorItem label="Date">
        <span className={cn(value, "tabular-nums")}>Sat 5 Dec 2026</span>
      </InspectorItem>
      <InspectorItem label="Instructor">
        <span className={value}>Ana Vieira</span>
      </InspectorItem>
      <InspectorItem label="Level">
        <span className={value}>Improver</span>
      </InspectorItem>
    </Inspector>
  )
}

// The inks. Awake: the choice moves from Slate to Ink.
function SwatchPickerMini({ awake }: { awake: boolean }) {
  return <SwatchPicker aria-label="Tag colour" className="w-56 justify-center" swatches={swatchSets.inks} value={awake ? "swatch-1" : "swatch-2"} tabIndex={-1} />
}

// Drawn open, static: the popover paper with two rows, one unread.
function InboxMini() {
  return (
    <div className="flex w-80 flex-col gap-3 rounded-lg border bg-background p-2">
      <InboxGroup label="Needs you">
        <InboxItem from="Leonor Santos" time="09:42" subject="Friday doesn't work" preview="Saturday?" unread />
        <InboxItem from="Duarte Pereira" time="09:15" subject="Paying for Tuesday" preview="At the beach?" unread />
      </InboxGroup>
      <InboxGroup label="Reply ready">
        <InboxItem from="Francisco Almeida" time="08:12" subject="We are ten now" preview="Not eight." current />
      </InboxGroup>
    </div>
  )
}

function ScheduleMini() {
  return (
    <div className="h-70 w-90 overflow-hidden rounded-lg border bg-background">
      <Schedule
        view="day"
        days={["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"]}
        day="2026-12-04"
        from={9}
        to={13}
        events={[
          { id: "a", date: "2026-12-04", start: "09:00", end: "10:00", title: "Marta Silva", detail: "Beginner, Miguel" },
          { id: "b", date: "2026-12-04", start: "10:15", end: "11:30", title: "Beginner group", detail: "5, Miguel", state: "new" },
        ]}
      />
    </div>
  )
}

function NotificationInboxMini() {
  const now = new Date(2026, 11, 5, 9, 40)
  return (
    <div className="flex w-72 flex-col rounded-xl border border-popover-border bg-popover text-popover-foreground shadow-paper">
      <div className="flex h-10 items-center gap-2 border-b border-border px-4">
        <span className="text-sm font-medium">Notifications</span>
        <span className="text-sm text-muted-foreground">1 unread</span>
      </div>
      <NotificationList
        className="p-1.5"
        now={now}
        notifications={[
          { id: "a", title: "Weather hold at Ribeira", description: "Two afternoon slots held.", time: new Date(2026, 11, 5, 7, 5) },
          { id: "b", title: "New booking: private lesson", time: new Date(2026, 11, 4, 18, 12), read: true },
        ]}
      />
    </div>
  )
}

// Drawn open, static: the dialog's paper with three shortcuts.
function ShortcutSheetMini() {
  const rows: [string, string[] | string[][]][] = [
    ["Search", ["⌘", "K"]],
    ["Fold the sidebar", ["⌘", "B"]],
    ["Inbox", [["G"], ["I"]]],
  ]
  return (
    <div className="flex w-64 flex-col gap-2 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-paper">
      <span className="font-medium">Keyboard shortcuts</span>
      <div className="flex flex-col">
        {rows.map(([label, keys]) => (
          <div key={label} className="flex h-(--size-row) items-center gap-3">
            <span className="flex-1 truncate">{label}</span>
            <ShortcutKeys keys={keys} />
          </div>
        ))}
      </div>
    </div>
  )
}

// Drawn, static: a cut-out ring round a button and the tour's card under it.
function TourMini() {
  return (
    <div className="flex w-64 flex-col items-start gap-3">
      <span className="ml-2 inline-flex h-7 items-center rounded-md bg-primary px-2.5 text-sm text-primary-foreground ring-2 ring-primary ring-offset-4 ring-offset-popover">
        New booking
      </span>
      <div className="flex w-full flex-col gap-3 rounded-xl border border-popover-border bg-popover p-4 text-sm text-popover-foreground shadow-paper">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Tour · 3 of 5</span>
          <span className="font-medium">Add a booking</span>
        </div>
        <span className="leading-5 text-muted-foreground">Pick the school, a free slot and send the confirmation.</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Skip</span>
          <span className="ml-auto inline-flex h-6 items-center rounded-md border border-border px-2.5 text-xs">Back</span>
          <span className="inline-flex h-6 items-center rounded-md bg-primary px-2.5 text-xs text-primary-foreground">Next</span>
        </div>
      </div>
    </div>
  )
}

const miniaturesE: Record<string, ComponentType<{ awake: boolean }>> = {
  prose: ProseMini,
  inspector: InspectorMini,
  "swatch-picker": SwatchPickerMini,
  inbox: InboxMini,
  schedule: ScheduleMini,
  "notification-inbox": NotificationInboxMini,
  "shortcut-sheet": ShortcutSheetMini,
  tour: TourMini,
}

// Part F: the reading, site and frame pieces ---------------------------------

// The ground a paged read sits on, as Paged Reader sets it.
const readGround =
  "bg-(--corner-fold-backdrop) [--corner-fold-backdrop:color-mix(in_oklab,var(--muted)_60%,var(--background))] dark:[--corner-fold-backdrop:var(--background)]"
// A sheet of paper, as Paged Reader draws one.
const readSheet = "relative flex min-w-0 flex-1 flex-col bg-background dark:bg-card"
const noopF = () => {}

// Sixteen weeks of days in the water, fixed so the tile never moves.
const waterDays = (() => {
  const days: Record<string, number> = {}
  for (let at = 0; at < 120; at += 1) {
    const date = new Date(2026, 11, 6 - at)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    days[key] = Math.max(0, Math.round((Math.sin(at * 1.7) + Math.cos(at * 0.6)) * 2))
  }
  return days
})()

// Sixteen weeks, left to right, with the legend. Static.
function ActivityCalendarMini() {
  return <ActivityCalendar days={waterDays} today="2026-12-06" weeks={16} />
}

// A left and a right page on the read's ground. Awake: the left corner folds.
function CornerFoldMini({ awake }: MiniatureProps) {
  const sheet = (side: "left" | "right", folded: boolean, n: number) => (
    <div className="relative flex h-40 w-32 flex-col justify-end rounded-md bg-background p-3 text-xs text-muted-foreground dark:bg-card">
      <CornerFold side={side} folded={folded} onFoldedChange={noopF} label={{ fold: "Fold", unfold: "Unfold" }} />
      <span className={side === "right" ? "text-right" : undefined}>{n}</span>
    </div>
  )
  return (
    <div className={cn("flex gap-3 rounded-lg p-3", readGround)}>
      {sheet("left", awake, 8)}
      {sheet("right", true, 9)}
    </div>
  )
}

// A page's sketch for a thumbnail: its title and a few lines.
function HandbookSketch({ lines }: { lines: number }) {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-1.5 p-3">
      <span className="mb-1 h-1.5 w-3/5 rounded-full bg-muted-foreground/40" />
      {Array.from({ length: lines }, (_, at) => (
        <span key={at} className="flex flex-col gap-1">
          <span className="h-1 w-full rounded-full bg-border" />
          <span className="h-1 w-4/5 rounded-full bg-border" />
        </span>
      ))}
    </div>
  )
}

// The first six pages of the handbook, a spread current. Awake: the next spread.
function PageGridMini({ awake }: MiniatureProps) {
  return (
    <div className={cn("w-130 rounded-lg p-4", readGround)}>
      <PageGrid pages={handbook.slice(0, 6)} page={awake ? "your-day" : "welcome"} spread onPageChange={noopF} renderThumb={() => <HandbookSketch lines={3} />} />
    </div>
  )
}

const stripPages = Array.from({ length: 24 }, (_, at) => ({ id: `l${at + 1}`, title: `Page ${at + 1}`, done: at < 12, marked: at === 13 }))

// One page of 24, with its buttons. Awake: a page on.
function PageStripMini({ awake }: MiniatureProps) {
  return <PageStrip pages={stripPages} page={awake ? "l14" : "l13"} onPageChange={noopF} />
}

// A spread of the handbook on its ground, the Page Strip under it as the
// folio. Awake: the right page's corner folds.
function PagedReaderMini({ awake }: MiniatureProps) {
  const page = (at: number, side: "left" | "right", folded: boolean) => (
    <div className={cn(readSheet, "gap-2 p-6 text-xs text-muted-foreground", side === "left" ? "rounded-s-md" : "rounded-e-md")}>
      <CornerFold side={side} folded={folded} onFoldedChange={noopF} label={{ fold: "Fold", unfold: "Unfold" }} />
      <p className="text-sm font-medium text-foreground">{handbook[at].title}</p>
      {handbook[at].body.slice(0, 2).map((line) => (
        <p key={line}>{line}</p>
      ))}
      <span className={cn("mt-auto text-muted-foreground tabular-nums", side === "right" && "text-right")}>{at + 1}</span>
    </div>
  )
  return (
    <div className={cn("flex w-130 flex-col gap-3 rounded-lg p-3", readGround)}>
      <div className="relative flex h-64">
        {page(1, "left", false)}
        <span aria-hidden="true" className="absolute inset-y-6 left-1/2 z-10 w-px bg-border" />
        {page(2, "right", awake)}
      </div>
      <div className="flex justify-center">
        <PageStrip pages={handbook} page="your-day" spread />
      </div>
    </div>
  )
}

// A chapter's opening on one sheet: the cover band, its mark, the title,
// the meta and the first section. Static.
function ReaderMini() {
  return (
    <div className={cn("rounded-lg p-3", readGround)}>
      <div className={cn(readSheet, "w-96 rounded-md px-8 pt-8 pb-6 text-sm")}>
        <ReaderOpener
          mark="2"
          title="In the water"
          line="The first hour with a new group"
          meta={[
            { icon: <BookOpenIcon />, label: "Chapter 2" },
            { icon: <ClockIcon />, label: "14 min" },
          ]}
        />
        <ReaderSection title={handbook[6].title} body={handbook[6].body.slice(0, 1)} />
      </div>
    </div>
  )
}

// Two cards on the faint brand ground: a day's line and its calendar on its side. Static.
function SplitLayoutMini() {
  return (
    <div className="h-80 w-130 overflow-hidden rounded-lg border">
      <SplitLayout
        align="center"
        start={
          <div className="flex flex-col gap-1 text-center">
            <p className="text-sm font-medium">Sunday, 6 December</p>
            <p className="text-sm text-muted-foreground">Two sessions at Ribeira</p>
          </div>
        }
        end={<ActivityCalendar days={waterDays} today="2026-12-06" weeks={8} orientation="vertical" />}
      />
    </div>
  )
}

const scanPages = [{ id: "p1", width: 595, height: 842, content: <ScanPage page={1} /> }]
const scanMarks = [{ id: "board-7", page: "p1", x: 62, y: 296, width: 471, height: 22, label: "Soft-top board 7'0" }]

// A scanned invoice under its toolbar, the line that differs marked. Static.
function DocumentViewerMini() {
  return (
    <div className="h-90 w-100 overflow-hidden rounded-xl border bg-sheet px-5">
      <DocumentViewer pages={scanPages} marks={scanMarks} name="atlantico-pranchas-AP-118.pdf" />
    </div>
  )
}

// The switch at the end of a top strip, as an app places it. Static.
// The same small page in Day and in Night, side by side, each with its
// toggle in the bar: the moon in Day, the sun in Night. Static.
function ThemeToggleMini() {
  return (
    <div className="flex gap-3">
      {(["light", "dark"] as const).map((theme) => (
        <div
          key={theme}
          className={`${theme} flex w-44 flex-col overflow-hidden rounded-xl border border-border bg-background text-foreground`}
        >
          <div className="flex h-10 items-center justify-between border-b border-border pr-1 pl-3">
            <span className="text-xs text-muted-foreground">Bookings</span>
            <ThemeToggle />
          </div>
          <div className="flex flex-col gap-2 p-3">
            <span className="text-sm">Morning lesson</span>
            <span className="text-xs text-muted-foreground">08:30, Ribeira beach</span>
            <div className="mt-1 h-1.5 w-full rounded-full bg-muted">
              <div className="h-1.5 w-2/3 rounded-full bg-primary" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// The invoicing pieces, each with a line or two of its own. Static.
function InvoiceMini() {
  return (
    <div className="h-64 w-72 overflow-hidden">
      <Invoice invoice={invoiceSample} />
    </div>
  )
}

function InvoiceLinesMini() {
  return (
    <div className="w-72 rounded-xl border border-border bg-background px-4 pb-4">
      <InvoiceLines lines={invoiceSample.lines.slice(0, 1)} onLinesChange={() => {}} />
    </div>
  )
}

function PaperMini() {
  return (
    <div className="relative h-52 w-48">
      {["top-6 left-6", "top-0 left-0"].map((at) => (
        <div key={at} className={`light absolute ${at} flex h-44 w-36 flex-col gap-2 bg-background p-4 ring-1 ring-border`}>
          <div className="h-2 w-14 rounded-full bg-muted-foreground" />
          {[1, 2, 3, 4].map((line) => (
            <div key={line} className="flex justify-between border-t border-border pt-2">
              <div className="h-1.5 w-12 rounded-full bg-secondary" />
              <div className="h-1.5 w-6 rounded-full bg-secondary" />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function TotalsMini() {
  return (
    <Totals
      className="w-60"
      rows={[
        { label: "Subtotal", value: "€1,430.00" },
        { label: "VAT 23%", value: "€328.90" },
        { label: "Total", value: "€1,758.90", total: true },
      ]}
    />
  )
}

// Two sounds to play, under the switch that turns them off. Static.
function SoundsMini() {
  return (
    <div className="flex w-72 flex-col rounded-xl border border-border bg-background">
      <div className="flex h-11 items-center justify-between border-b border-border pr-2 pl-4">
        <span className="text-sm font-medium">Sounds</span>
        <SoundToggle />
      </div>
      {["success", "miss", "complete"].map((name) => (
        <div key={name} className="flex h-11 items-center justify-between pr-2 pl-4">
          <span className="text-sm">{name}</span>
          <Button variant="ghost" size="icon" aria-label={`Play ${name}`}>
            <PlayIcon />
          </Button>
        </div>
      ))}
    </div>
  )
}

const portfolioShots = "/blocks/portfolio"

// A project tile: the screen inside its window. Static.
function ScreenStageMini() {
  return (
    <ScreenStage
      className="w-80"
      title="Team overview"
      src={`${portfolioShots}/overview-day.webp`}
      srcDark={`${portfolioShots}/overview-night.webp`}
      alt=""
    />
  )
}

// The empty slots in their shapes. Static.
function MediaSlotMini() {
  return (
    <div className="flex w-80 flex-col gap-2">
      <MediaSlot ratio="16:9" />
      <div className="grid grid-cols-3 items-start gap-2">
        <MediaSlot ratio="square" />
        <MediaSlot ratio="4:5" />
        <MediaSlot ratio="4:3" />
      </div>
    </div>
  )
}

// One brand colour in three sizes, then the empty tone. Static.
function BrandSphereMini() {
  return (
    <div className="flex items-center gap-4">
      <BrandSphere size="sm" />
      <BrandSphere />
      <BrandSphere size="lg" />
      <BrandSphere tone="empty" />
    </div>
  )
}

// How ordering works, with a thread peeking in. Static.
function PeekCardMini() {
  return (
    <PeekCard className="w-160 grid-cols-2!">
      <PeekCardIntro>
        <BrandSphere />
        <div className="flex flex-col gap-2">
          <PeekCardTitle>Order by message</PeekCardTitle>
          <PeekCardDescription>Send a photo of what you want, and get a price back within a day.</PeekCardDescription>
        </div>
      </PeekCardIntro>
      <PeekCardPanel title="A new order">
        <div className="flex gap-3">
          <BrandSphere tone="empty" size="sm" />
          <Text>Could you shape a 6&apos;2 fish for small summer waves?</Text>
        </div>
        <div className="flex gap-3">
          <BrandSphere size="sm" />
          <Text>Yes: 640 euros, ready in three weeks.</Text>
        </div>
      </PeekCardPanel>
    </PeekCard>
  )
}

const miniaturesF: Record<string, ComponentType<{ awake: boolean }>> = {
  "activity-calendar": ActivityCalendarMini,
  "corner-fold": CornerFoldMini,
  "page-grid": PageGridMini,
  "page-strip": PageStripMini,
  "paged-reader": PagedReaderMini,
  reader: ReaderMini,
  "split-layout": SplitLayoutMini,
  "document-viewer": DocumentViewerMini,
  "theme-toggle": ThemeToggleMini,
  invoice: InvoiceMini,
  "invoice-lines": InvoiceLinesMini,
  paper: PaperMini,
  totals: TotalsMini,
  sounds: SoundsMini,
  "screen-stage": ScreenStageMini,
  "media-slot": MediaSlotMini,
  "brand-sphere": BrandSphereMini,
  "peek-card": PeekCardMini,
}

const miniatures: Record<string, Miniature> = {
  "animated-icon": AnimatedIconMini,
  "app-shell": AppShellMini,
  ...miniaturesA,
  ...miniaturesB,
  ...miniaturesC,
  ...miniaturesD,
  ...miniaturesE,
  ...miniaturesF,
  ...miniaturesLearning,
  badge: BadgeMini,
  button: ButtonMini,
  checkbox: CheckboxMini,
  dialog: DialogMini,
  menu: MenuMini,
  slider: SliderMini,
  narrator: NarratorMini,
  orb: OrbMini,
  pulse: PulseMini,
  "glass-mark": GlassMarkMini,
  "halftone-field": HalftoneFieldMini,
  spinner: SpinnerMini,
  switch: SwitchMini,
  "rolling-counter": RollingCounterMini,
  "image-compare": ImageCompareMini,
  "context-meter": ContextMeterMini,
  "prompt-box": PromptBoxMini,
}

// A piece's miniature on its own: awake it plays, at rest it holds still.
function PieceMini({ slug, awake = true }: { slug: string; awake?: boolean }) {
  const Mini = miniatures[slug]
  return Mini ? <Mini awake={awake} /> : null
}

export { LiveTile, PieceMini }
