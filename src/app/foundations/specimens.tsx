import type { ReactNode } from "react"
import { cn } from "cn"

import {
  BellIcon,
  BookmarkIcon,
  CodeIcon,
  CopyIcon,
  EyeIcon,
  LayersIcon,
  MoonIcon,
  PaletteIcon,
  PencilIcon,
  SearchIcon,
  SunIcon,
  TrashIcon,
} from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SearchInput } from "@/components/ui/search-input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { Row } from "@/app/library/demos/row"

import { ColourRoles, type Pair } from "./colour-roles"
import { IconBrowser } from "./icon-browser"
import { LayoutShell } from "./layout-shell"
import { stepOf, theme } from "./theme"

// One foundation page's stage content each, drawn from the theme.

function px(value: string | undefined) {
  return value?.replace("px", "") ?? ""
}

function Caption({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-xs text-muted-foreground", className)}>{children}</p>
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <Caption>{title}</Caption>
      {children}
    </section>
  )
}

// Colour --------------------------------------------------------------------

// Each role's contrast pair: its text on its surface (a text colour on the
// page; a fill under its own text; an edge or a line against the page).
const onPage = (text: string, label = "On the page."): Pair => ({ text, on: "background", label })
const under = (on: string, text: string, label: string): Pair => ({ text, on, label })

const roles: { role: string; token: string; use: string; pair: Pair }[] = [
  { role: "Text", token: "foreground", use: "Headings, values and body copy.", pair: onPage("foreground") },
  { role: "Muted text", token: "muted-foreground", use: "Descriptions, labels, placeholders.", pair: onPage("muted-foreground") },
  { role: "Background", token: "background", use: "The page.", pair: under("background", "foreground", "Text on it.") },
  { role: "Primary", token: "primary", use: "Primary button, checked marks, on Switch.", pair: under("primary", "primary-foreground", "On primary on it.") },
  { role: "On primary", token: "primary-foreground", use: "Text and icons on Primary.", pair: under("primary", "primary-foreground", "On Primary.") },
  { role: "Secondary", token: "secondary", use: "Secondary button, value boxes.", pair: under("secondary", "secondary-foreground", "Its text on it.") },
  { role: "Hover", token: "muted", use: "Hover on the page: rows, Ghost and Outline.", pair: under("muted", "foreground", "Text on it.") },
  { role: "Sidebar hover", token: "sidebar-hover", use: "Hover inside sidebars.", pair: under("sidebar-hover", "sidebar-foreground", "Sidebar text on it.") },
  { role: "Paper", token: "popover", use: "Menus, select lists and popovers.", pair: under("popover", "popover-foreground", "Its text on it.") },
  { role: "Menu hover", token: "popover-accent", use: "Hover inside menus and select lists.", pair: under("popover-accent", "popover-foreground", "Menu text on it.") },
  { role: "Selected", token: "selected", use: "Selected and pressed fills.", pair: under("selected", "foreground", "Text on it.") },
  { role: "Border", token: "border", use: "Dividers and table lines.", pair: onPage("border", "A line on the page, not text.") },
  { role: "Control edge", token: "control-edge", use: "Slider grip and ruler, link underlines.", pair: onPage("control-edge", "A line on the page, not text.") },
  { role: "Mark edge", token: "mark-edge", use: "Checkbox and Radio edges, off Switch.", pair: onPage("mark-edge", "An edge on the page, not text.") },
  { role: "Field focus", token: "field-focus", use: "A field's edge while typing.", pair: onPage("field-focus", "An edge on the page, not text.") },
  { role: "Track", token: "track", use: "The empty part of Progress and Slider.", pair: onPage("track", "A fill on the page, not text.") },
  { role: "Paper edge", token: "popover-border", use: "The edge of menus and select lists.", pair: under("popover", "popover-border", "An edge on Paper, not text.") },
  { role: "Scrim", token: "scrim", use: "Dims the page behind Dialog, Alert Dialog, Sheet and Drawer.", pair: under("scrim", "foreground", "Text on the dimmed page.") },
  { role: "Destructive", token: "destructive", use: "Delete actions and errors.", pair: onPage("destructive") },
  {
    role: "Destructive ink",
    token: "destructive-ink",
    use: "Red text on a red tint: destructive buttons, badges, bubbles.",
    pair: { text: "destructive-ink", on: "destructive", tint: { day: 0.1, night: 0.2 }, label: "On the red tint (10 percent, Night 20)." },
  },
  { role: "Success", token: "success", use: "Green marks: Status Dot, Toast's icon, Password Input's strength.", pair: onPage("success") },
  {
    role: "Success ink",
    token: "success-ink",
    use: "Green text on a green tint: the success Badge, a rise on Stat Card.",
    pair: { text: "success-ink", on: "success", tint: { day: 0.1, night: 0.1 }, label: "On the green tint (10 percent)." },
  },
  { role: "Warning", token: "warning", use: "Amber marks: Meter past its warning, Banner, Status Dot.", pair: onPage("warning") },
  {
    role: "Warning ink",
    token: "warning-ink",
    use: "Amber text on an amber tint: the warning Badge.",
    pair: { text: "warning-ink", on: "warning", tint: { day: 0.1, night: 0.1 }, label: "On the amber tint (10 percent)." },
  },
  { role: "Info", token: "info", use: "Blue marks: Banner, Status Dot, Toast's icon.", pair: onPage("info") },
  { role: "Cobalt", token: "cobalt", use: "Look here, nothing is wrong: today in calendars, New and Updated tags.", pair: onPage("cobalt") },
]

// Which role for what, one line each.
const uses = [
  { what: "Page", how: "--background, with --foreground for text." },
  { what: "Card", how: "--card on the page, set apart by a ring of the text colour at 10 percent." },
  { what: "Quiet text", how: "--muted-foreground, for descriptions, labels and placeholders." },
  { what: "Borders", how: "--border for rules and table lines; --control-edge and --mark-edge where an edge must read." },
  { what: "Selected", how: "--selected for a selected or pressed fill; hovers are --muted, --popover-accent in menus." },
  { what: "Status", how: "--destructive, --success, --warning and --info for marks; the -ink colours for text on their tint." },
]

function ColourSpecimen() {
  const { scale, day, night } = theme()
  const ceiling = scale.findIndex(({ step }) => step === "300")
  const at = `${(ceiling / scale.length) * 100}%`
  const shown = (value: string | undefined) => ({ value: value ?? "", step: stepOf(value) })
  const rows = roles.map((row) => ({ ...row, day: shown(day[row.token]), night: shown(night[row.token]) }))

  return (
    <div className="flex w-180 max-w-full flex-col gap-10">
      <Block title="The antonio scale">
        <div className="relative pt-6">
          <span className="absolute top-0 text-xs whitespace-nowrap" style={{ left: at }}>
            Night ceiling
          </span>
          <span aria-hidden="true" className="absolute top-5 z-10 h-11 w-px bg-foreground" style={{ left: at }} />
          <div className="flex">
            {scale.map(({ step, hex }) => (
              <div key={step} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <span
                  className="h-10 w-full ring-1 ring-foreground/10 ring-inset first:rounded-l-sm"
                  style={{ background: `var(--antonio-${step})` }}
                />
                <span className="text-xs tabular-nums">{step}</span>
                <span className="font-mono text-xs text-muted-foreground [writing-mode:vertical-rl]">{hex}</span>
              </div>
            ))}
          </div>
        </div>
        <Caption>Night uses nothing lighter than 300. Day&apos;s page, cards and menus are white, off the scale.</Caption>
      </Block>

      <Block title="Roles">
        <ColourRoles rows={rows} />
        <Caption>Contrast is measured in the browser from the live tokens. AA for text is 4.5; edges and lines are not text.</Caption>
      </Block>

      <Block title="Use">
        <ul className="flex flex-col gap-2 text-sm">
          {uses.map(({ what, how }) => (
            <li key={what} className="grid grid-cols-[--spacing(24)_1fr] gap-4">
              <span className="font-medium">{what}</span>
              <span className="text-muted-foreground">{how}</span>
            </li>
          ))}
        </ul>
      </Block>
    </div>
  )
}

// Type ----------------------------------------------------------------------

// Every Inter step in use, smallest job first after the two text steps. 16,
// 20 and 24 are the stock steps (text-base, text-xl, text-2xl). The line on
// the index counts the sizes here: keep them in step.
function typeSteps() {
  const { type } = theme()
  const step = (name: string) => `${px(type[`text-${name}`])}/${px(type[`text-${name}--line-height`])}`
  const displayLg = px(type["text-display-lg"])
  return [
    { name: "Body", size: px(type["text-sm"]), spec: `${step("sm")} 400`, className: "text-sm", use: "Body copy, fields, menus, cells." },
    { name: "Medium", size: px(type["text-sm"]), spec: `${step("sm")} 500`, className: "text-sm font-medium", use: "Buttons, titles, labels." },
    { name: "Small", size: px(type["text-xs"]), spec: `${step("xs")} 400`, className: "text-xs", use: "Captions, hints, mark labels." },
    { name: "Small medium", size: px(type["text-xs"]), spec: `${step("xs")} 500`, className: "text-xs font-medium", use: "Badges, key caps, labels inside fields." },
    { name: "Title", size: "16", spec: "16/24 500", className: "text-base font-medium", sample: "Move the lesson", use: "Dialog, Sheet and Drawer titles, demo section titles." },
    { name: "Heading", size: px(type["text-heading"]), spec: `${step("heading")} 500`, className: "text-heading font-medium", sample: "Reading the waves", use: "Page Header's heading size, a title under an eyebrow." },
    { name: "Page title", size: "20", spec: "20/28 500", className: "text-xl font-medium", sample: "Bookings", use: "Page titles, an error page's title, the landing wordmark." },
    { name: "Figure", size: "24", spec: "24/32 500", className: "text-2xl font-medium tabular-nums", sample: "128", use: "One number: Stat Card, Text's figure look." },
    { name: "Display", size: px(type["text-display"]), spec: `${step("display")} 500`, className: "text-display font-medium tabular-nums", sample: "€58.00", use: "Large figures: Pricing's prices, Text's display size." },
    { name: "Display large", size: displayLg, spec: `${displayLg}/${displayLg} 500`, className: "text-display-lg font-medium", sample: "Aa", use: "The Type tile on the Foundations overview; no piece." },
  ]
}

// The number of Inter sizes the Type page shows, for its line on the index.
function typeSizeCount() {
  return new Set(typeSteps().map(({ size }) => size)).size
}

function TypeSpecimen() {
  const { type } = theme()
  const sm = `${px(type["text-sm"])}`
  const xs = `${px(type["text-xs"])}`
  const faces = [
    { name: "Inter", className: "font-sans", sample: "Beginner lesson, Ericeira, 08:30", use: "Every word in the interface." },
    { name: "Geist Mono", className: "font-mono", sample: "bookLesson(\"Ericeira\", \"08:30\")", use: "Code: Code Block, Snippet, token names." },
  ]
  const code = [
    { spec: `${sm} 400, line 1.625`, className: "font-mono text-sm leading-relaxed", use: "Code Block." },
    { spec: `${xs} 400`, className: "font-mono text-xs", use: "Snippet, Code Block's small size." },
  ]
  const cell = "grid grid-cols-[1fr_--spacing(24)_--spacing(50)] items-baseline gap-4 border-b border-border py-4 last:border-b-0"

  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <Block title="Faces">
        <div className="flex flex-col">
          {faces.map(({ name, className, sample, use }) => (
            <div key={name} className={cell}>
              <span className={cn("truncate text-sm", className)}>{sample}</span>
              <span className="text-sm font-medium">{name}</span>
              <span className="text-sm text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Inter">
        <div className="flex flex-col">
          {typeSteps().map(({ name, spec, className, sample, use }) => (
            <div key={name} data-type-step={name} className={cell}>
              <span className={cn("truncate", className)}>{sample ?? `${name}: Ericeira, 08:30`}</span>
              <span className="text-sm text-muted-foreground tabular-nums">{spec}</span>
              <span className="text-sm text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Geist Mono">
        <div className="flex flex-col">
          {code.map(({ spec, className, use }) => (
            <div key={spec} className={cell}>
              <span className={cn("truncate", className)}>--size-row: 28px;</span>
              <span className="text-sm text-muted-foreground tabular-nums">{spec}</span>
              <span className="text-sm text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </Block>
    </div>
  )
}

// Size ----------------------------------------------------------------------

// A box drawn at a named size, its edge showing where the size ends.
const sizeBox = "flex items-center rounded-md px-2 ring-1 ring-foreground/10 ring-inset"

function SizeSpecimen() {
  const { heights, size } = theme()
  const sizes = [
    { size: "xs", name: "Extra small" },
    { size: "sm", name: "Small" },
    { size: "default", name: "Default" },
    { size: "lg", name: "Large" },
  ] as const

  return (
    <div className="flex flex-col">
      <Row label="Buttons">
        <div className="flex flex-wrap items-end gap-6">
          {sizes.map(({ size, name }) => (
            <div key={size} className="flex flex-col items-start gap-2.5">
              <Button variant="secondary" size={size}>
                {name}
              </Button>
              <Caption>{heights[size]}</Caption>
            </div>
          ))}
        </div>
      </Row>
      <Row label="Field with its label inside">
        <InputGroup className="w-72">
          <InputGroupAddon align="block-start">
            <Label htmlFor="size-name">Name</Label>
          </InputGroupAddon>
          <InputGroupInput id="size-name" placeholder="Tomás Amaro" />
        </InputGroup>
      </Row>
      <Row label={`Row, ${size["size-row"]}`}>
        <div className="flex flex-col gap-2.5">
          <div className={cn(sizeBox, "h-(--size-row) w-60 text-sm")}>Beginner lesson</div>
          <Caption>--size-row: a row in Menu, Select, Combobox and Autocomplete.</Caption>
        </div>
      </Row>
      <Row label={`Group label, ${size["size-row-label"]}`}>
        <div className="flex flex-col gap-2.5">
          <div className={cn(sizeBox, "h-(--size-row-label) w-60 text-xs text-muted-foreground")}>Lessons</div>
          <Caption>--size-row-label: a group&apos;s label in Menu.</Caption>
        </div>
      </Row>
      <Row label={`Pill, ${size["size-pill"]}`}>
        <div className="flex flex-col gap-2.5">
          <div className={cn(sizeBox, "h-(--size-pill) w-fit text-xs tabular-nums")}>08:30</div>
          <Caption>--size-pill: the Slider&apos;s value tag.</Caption>
        </div>
      </Row>
      <Row label={`Thumb, ${size["size-thumb"]}`}>
        <div className="flex flex-col gap-2.5">
          <Slider defaultValue={[40]} aria-label="Wave height" className="w-60" />
          <Caption>--size-thumb: the long side of the Slider&apos;s and Image Compare&apos;s thumb.</Caption>
        </div>
      </Row>
      <Row label={`Focus outline, ${size["size-focus"]}`}>
        <div className="flex flex-col gap-2.5">
          <div>
            <Button variant="secondary" tabIndex={-1} className={keyboardRing}>
              Save
            </Button>
          </div>
          <Caption>--size-focus: the keyboard outline&apos;s width.</Caption>
        </div>
      </Row>
    </div>
  )
}

// Corners -------------------------------------------------------------------

// Every step a piece uses, each with one piece that uses it, small to large.
// 2xl, 3xl, 4xl and panel are in the theme but no piece uses them.
function CornersSpecimen() {
  const { radius } = theme()
  const corners = [
    { key: "radius-xs", className: "rounded-xs", piece: "Search Input's clear button", demo: <SearchInput defaultValue="Ericeira" aria-label="Search lessons" className="w-48" /> },
    { key: "radius-sm", className: "rounded-sm", piece: "Checkbox", demo: <Checkbox defaultChecked aria-label="Confirmed" /> },
    { key: "radius-thumb", className: "rounded-thumb", piece: "Slider's thumb", demo: <Slider defaultValue={[40]} aria-label="Wave height" className="w-48" /> },
    { key: "radius-md", className: "rounded-md", piece: "Badge", demo: <Badge variant="secondary">Confirmed</Badge> },
    { key: "radius-lg", className: "rounded-lg", piece: "Button", demo: <Button variant="secondary">Save</Button> },
    {
      key: "radius-xl",
      className: "rounded-xl",
      piece: "Card",
      demo: (
        <Card size="sm" className="w-48">
          <CardContent>Beginner lesson</CardContent>
        </Card>
      ),
    },
  ]

  return (
    <div className="flex flex-col">
      {corners.map(({ key, className, piece, demo }) => (
        <Row key={key} label={`${key.slice("radius-".length)}, ${radius[key]}`}>
          <div className="flex flex-wrap items-center gap-6">
            <div className={cn("h-10 w-24 bg-accent ring-1 ring-foreground/10 ring-inset", className)} />
            <div className="flex flex-col items-start gap-2.5">
              {demo}
              <Caption>{piece}</Caption>
            </div>
          </div>
        </Row>
      ))}
      <Row label={`Nested corners: ${radius["radius-xl"]} = ${radius["radius-md"]} + 6`}>
        <div className="w-72 rounded-xl bg-accent p-1.5">
          <div className="flex h-(--size-row) items-center rounded-md bg-background px-2 text-sm">Beginner lesson, Ericeira</div>
        </div>
      </Row>
    </div>
  )
}

// Spacing -------------------------------------------------------------------

const spaces = [
  { px: 2, className: "w-0.5" },
  { px: 4, className: "w-1" },
  { px: 6, className: "w-1.5" },
  { px: 8, className: "w-2" },
  { px: 10, className: "w-2.5" },
  { px: 12, className: "w-3" },
  { px: 16, className: "w-4" },
  { px: 20, className: "w-5" },
  { px: 24, className: "w-6" },
  { px: 32, className: "w-8" },
  { px: 40, className: "w-10" },
]

function SpacingSpecimen() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-2">
      {spaces.map(({ px: size, className }) => (
        <div key={size} className="grid grid-cols-[--spacing(10)_1fr] items-center gap-4">
          <span className="text-sm tabular-nums">{size}</span>
          <span className={cn("h-4 rounded-sm bg-primary", className)} />
        </div>
      ))}
    </div>
  )
}

// Layout --------------------------------------------------------------------

// What each breakpoint changes in the pieces. sm and md are classes in the
// pieces; 768 and 1024 are also the widths App Shell, Sidebar, Chart and
// Data Table ask the window about.
const breakpointUse: Record<string, string> = {
  sm: "Dialog and Alert Dialog put their buttons in a row; Toast moves to the corner; Pagination and Questionnaire step up.",
  md: "The phone layouts end: App Shell, Sidebar, Chart and Data Table; field text takes the small body size.",
  lg: "App Shell's docked aside and Rail's sidebar leave their Sheets.",
}

function LayoutSpecimen() {
  const { size, breakpoints } = theme()
  const page = size["size-page"]
  const gutters = size["size-page-gutters"]
  const gutter = (gutters - page) / 2
  const widest = Math.max(...breakpoints.map(({ px: width }) => width))

  return (
    <div className="flex flex-col">
      <Row label="Page width">
        <div className="flex w-160 max-w-full flex-col gap-2.5">
          <div className="relative h-14 rounded-md bg-accent">
            <div
              className="absolute inset-y-0 flex items-center justify-center rounded-sm bg-background text-sm tabular-nums ring-1 ring-foreground/10 ring-inset"
              style={{ left: `${(gutter / gutters) * 100}%`, right: `${(gutter / gutters) * 100}%` }}
            >
              {page}
            </div>
          </div>
          <Caption>
            --size-page {page}: the widest the content runs. --size-page-gutters {gutters}: the same with {gutter} a side.
          </Caption>
        </div>
      </Row>
      <Row label="Breakpoints">
        <div className="flex w-160 max-w-full flex-col gap-4">
          <div className="relative h-8 border-b border-border">
            {breakpoints.map(({ name, px: width }) => (
              <span
                key={name}
                className={cn("absolute bottom-0 flex -translate-x-full flex-col items-end pr-1.5 text-xs tabular-nums", breakpointUse[name] ? "text-foreground" : "text-muted-foreground")}
                style={{ left: `${(width / widest) * 100}%` }}
              >
                <span>{name}</span>
                <span>{width}</span>
                <span aria-hidden="true" className="absolute right-0 bottom-0 h-8 w-px bg-control-edge" />
              </span>
            ))}
          </div>
          <ul className="flex flex-col gap-2 text-sm">
            {breakpoints.map(({ name, px: width }) => (
              <li key={name} className="grid grid-cols-[--spacing(16)_1fr] gap-4">
                <span className="font-medium tabular-nums">
                  {name} {width}
                </span>
                <span className="text-muted-foreground">{breakpointUse[name] ?? "No piece uses it."}</span>
              </li>
            ))}
          </ul>
        </div>
      </Row>
      <Row label="App Shell, Strip: sidebar, panel, aside">
        <LayoutShell look="strip" />
      </Row>
      <Row label="App Shell, Rail: the folded sidebar">
        <LayoutShell look="rail" />
      </Row>
    </div>
  )
}

// States --------------------------------------------------------------------

// The Hover and Pressed columns set data-hover, which the theme's hover
// variant also matches, so each shows the piece's own hover.
const variants = [
  { variant: "default", name: "Primary" },
  { variant: "secondary", name: "Secondary" },
  { variant: "ghost", name: "Ghost" },
  { variant: "outline", name: "Outline" },
  { variant: "destructive", name: "Destructive" },
] as const

const keyboardRing = "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"

function StatesSpecimen() {
  const states = ["Rest", "Hover", "Pressed", "Focus", "Disabled"]
  return (
    <div className="flex flex-col gap-10">
      <Row>
        {/* Five buttons do not fit a phone: the grid scrolls in its own box,
            as a Table does, so the page never scrolls sideways. 4 of room
            round it keeps the keyboard outline in view. */}
        <div className="-m-1 max-w-[calc(100%+--spacing(2))] overflow-x-auto p-1">
          <div className="mx-auto grid w-160 grid-cols-[--spacing(24)_repeat(5,minmax(0,1fr))] items-center gap-3">
            <span />
            {states.map((state) => (
              <Caption key={state}>{state}</Caption>
            ))}
            {variants.map(({ variant, name }) => (
              <div key={variant} className="contents">
                <Caption>{name}</Caption>
                <div>
                  <Button variant={variant} tabIndex={-1}>
                    {name}
                  </Button>
                </div>
                <div>
                  <Button variant={variant} tabIndex={-1} data-hover="">
                    {name}
                  </Button>
                </div>
                <div>
                  <Button variant={variant} tabIndex={-1} data-hover="" className="translate-y-px">
                    {name}
                  </Button>
                </div>
                <div>
                  <Button variant={variant} tabIndex={-1} className={keyboardRing}>
                    {name}
                  </Button>
                </div>
                <div>
                  <Button variant={variant} disabled>
                    {name}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Row>
      <Row label="Rows: rest, hover, selected">
        <div className="flex w-60 flex-col gap-0.5">
          <span className="flex h-(--size-row) items-center rounded-md px-2.5 text-sm">Bookings</span>
          <span className="flex h-(--size-row) items-center rounded-md bg-muted px-2.5 text-sm">Schools</span>
          <span className="flex h-(--size-row) items-center rounded-md bg-selected px-2.5 text-sm font-medium">Instructors</span>
        </div>
      </Row>
    </div>
  )
}

// Focus ---------------------------------------------------------------------

// The outline (buttons, marks, tabs, links), a field's edge, its halo, and
// the outline's width.
const focusTokens = ["ring", "field-focus", "halo", "size-focus"]

function FocusSpecimen() {
  const { day, night, size } = theme()
  return (
    <div className="flex flex-col">
      <Row label="Typing in a field">
        <InputGroup className="w-72 border-ring ring-3">
          <InputGroupAddon align="block-start">
            <Label htmlFor="focus-name">Name</Label>
          </InputGroupAddon>
          <InputGroupInput id="focus-name" tabIndex={-1} readOnly defaultValue="Tomás Amaro" />
        </InputGroup>
      </Row>
      <Row label="Reached by keyboard">
        <Button variant="secondary" tabIndex={-1} className={keyboardRing}>
          Save
        </Button>
      </Row>
      <Row label="After a click">
        <Button variant="secondary" tabIndex={-1}>
          Save
        </Button>
      </Row>
      <Row label="Tokens">
        <div className="grid grid-cols-[auto_auto_auto] gap-x-6 gap-y-2 text-sm">
          <Caption>Token</Caption>
          <Caption>Day</Caption>
          <Caption>Night</Caption>
          {focusTokens.map((token) => (
            <div key={token} className="contents">
              <span className="font-mono text-xs leading-5">--{token}</span>
              <span className="tabular-nums">{day[token] ?? size[token]}</span>
              <span className="tabular-nums">{night[token] ?? size[token]}</span>
            </div>
          ))}
        </div>
      </Row>
    </div>
  )
}

// Marks ---------------------------------------------------------------------

function MarksSpecimen() {
  return (
    <div className="flex flex-col">
      <Row label="Checkbox">
        <div className="flex min-h-7 items-center gap-4">
          <Checkbox aria-label="Off" />
          <Checkbox aria-label="On" defaultChecked />
        </div>
      </Row>
      <Row label="Radio">
        <RadioGroup defaultValue="on" aria-label="Radio" className="flex min-h-7 w-auto items-center gap-4">
          <RadioGroupItem value="off" aria-label="Off" />
          <RadioGroupItem value="on" aria-label="On" />
        </RadioGroup>
      </Row>
      <Row label="Switch">
        <div className="flex min-h-7 items-center gap-4">
          <Switch aria-label="Off" />
          <Switch aria-label="On" defaultChecked />
        </div>
      </Row>
    </div>
  )
}

// Icons ---------------------------------------------------------------------

const icons = [
  PaletteIcon,
  SearchIcon,
  BellIcon,
  BookmarkIcon,
  CopyIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  SunIcon,
  MoonIcon,
  LayersIcon,
  CodeIcon,
]

function IconsSpecimen() {
  const sizes = [
    { px: 14, className: "[&_svg]:size-3.5" },
    { px: 16, className: "[&_svg]:size-4" },
    { px: 24, className: "[&_svg]:size-6" },
  ]
  return (
    <div className="flex flex-col">
      {sizes.map(({ px: size, className }) => (
        <Row key={size} label={String(size)}>
          <div className={cn("flex min-h-7 flex-wrap items-center gap-5", className)}>
            {icons.map((Icon, i) => (
              <Icon key={i} />
            ))}
          </div>
        </Row>
      ))}
      <Row label="Stroke: 1px at any size">
        <div className="flex min-h-7 items-center gap-5">
          <PaletteIcon className="size-4" />
          <PaletteIcon className="size-12" />
        </div>
      </Row>
      <Row label="In a Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary">
            <PencilIcon data-icon="inline-start" />
            Edit lesson
          </Button>
          <Button variant="secondary" size="sm">
            <CopyIcon data-icon="inline-start" />
            Copy link
          </Button>
        </div>
      </Row>
      <Row label="Icon only: give it a name">
        <div className="flex flex-col items-start gap-2.5">
          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Delete booking" />}>
              <TrashIcon />
            </TooltipTrigger>
            <TooltipContent>Delete booking</TooltipContent>
          </Tooltip>
          <Caption>An icon only Button needs an accessible name: aria-label, and the same words in its Tooltip.</Caption>
        </div>
      </Row>
      <Row label="Every icon">
        <IconBrowser />
      </Row>
    </div>
  )
}

// Elevation -----------------------------------------------------------------

function ElevationSpecimen() {
  const levels = [
    { name: "Flat", use: "Cards and panels, on the page.", className: "bg-card ring-1 ring-foreground/10" },
    { name: "Paper", use: "Menus and select lists.", className: "border border-popover-border bg-popover shadow-paper" },
    { name: "Overlay", use: "Dialogs, over a dimmed page.", className: "bg-popover ring-1 ring-foreground/10" },
  ]
  return (
    <div className="flex flex-col gap-10">
      <Row>
        <div className="mx-auto grid w-160 max-w-full grid-cols-3 gap-6">
          {levels.map(({ name, use, className }) => (
            <div key={name} className="flex flex-col gap-2.5">
              <div className={cn("flex h-28 items-end rounded-xl p-4 text-sm font-medium", className)}>{name}</div>
              <p className="text-sm text-muted-foreground">{use}</p>
            </div>
          ))}
        </div>
      </Row>
      <Row label="Thumb shadow">
        <div className="flex flex-col gap-2.5">
          <Slider defaultValue={[40]} aria-label="Wave height" className="w-60" />
          <Caption>--thumb-shadow: the thumbs of Slider, Image Compare and Slide to Confirm.</Caption>
        </div>
      </Row>
      <Row label="Scrim">
        <div className="flex flex-col gap-2.5">
          <div className="relative flex h-28 w-60 flex-col gap-2 overflow-hidden rounded-xl bg-background p-4 ring-1 ring-foreground/10">
            <span className="text-sm font-medium">Bookings</span>
            <span className="text-sm text-muted-foreground">Marta Silva, Mon 30 Nov</span>
            <span className="text-sm text-muted-foreground">Leonor Santos, Tue 1 Dec</span>
            <span aria-hidden="true" className="absolute inset-0 bg-scrim" />
            <span className="absolute inset-x-8 bottom-4 rounded-xl bg-popover px-3 py-2 text-sm font-medium ring-1 ring-foreground/10">
              Move the lesson?
            </span>
          </div>
          <Caption>--scrim: dims the page behind Dialog, Alert Dialog, Sheet and Drawer.</Caption>
        </div>
      </Row>
      <Row label="Glass">
        <div className="flex flex-col gap-2.5">
          <div className="relative flex h-16 w-60 items-center overflow-hidden rounded-xl bg-background px-4 ring-1 ring-foreground/10">
            <span className="text-sm text-muted-foreground">Low tide at 08:30, Ericeira</span>
            <span className="absolute top-1/2 left-24 -translate-y-1/2 rounded-lg border border-tooltip-border/80 bg-tooltip/55 px-2.5 py-(--size-tooltip-y) text-xs text-tooltip-foreground backdrop-blur-(--blur-glass)">
              Blurred behind
            </span>
          </div>
          <Caption>--blur-glass: behind Tooltip and Image Compare&apos;s labels.</Caption>
        </div>
      </Row>
      <Row label="Grain">
        <div className="flex flex-col gap-2.5">
          <div className="h-16 w-60 rounded-xl bg-tooltip bg-(image:--grain) ring-1 ring-foreground/10" />
          <Caption>--grain: fine noise over Tooltip&apos;s glass, tiled at 120.</Caption>
        </div>
      </Row>
    </div>
  )
}

// Day and Night -------------------------------------------------------------

function DayAndNightSpecimen() {
  const { scale } = theme()
  const ceiling = scale.find(({ step }) => step === "300")
  return (
    <div className="flex w-160 max-w-full flex-col gap-8">
      <div className="grid grid-cols-2 gap-5">
        {(["light", "dark"] as const).map((mode) => (
          <div key={mode} className={mode}>
            <Card className="bg-background text-foreground">
              <CardHeader>
                <CardTitle>{mode === "light" ? "Day" : "Night"}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">Maré 2.4</p>
                  <p className="text-sm text-muted-foreground">In review, tag due Fri 4 Dec.</p>
                </div>
                <div className="flex gap-2">
                  <Button tabIndex={-1}>Publish</Button>
                  <Button variant="secondary" tabIndex={-1}>
                    Preview
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
      <p className="text-sm">
        Night ceiling: no Night value is lighter than 300 {ceiling?.hex}, so text and Primary never glare.
      </p>
      <p className="text-sm text-muted-foreground">
        The page&apos;s root carries the class dark for Night and theme-light for Day. A pick on the toggle is kept in
        this browser and comes back on the next visit; until one is made, the page follows the system setting. Inside
        Night, the class light brings Day back for one sample, as on the card above.
      </p>
    </div>
  )
}

export {
  typeSizeCount,
  ColourSpecimen,
  TypeSpecimen,
  SizeSpecimen,
  CornersSpecimen,
  SpacingSpecimen,
  LayoutSpecimen,
  StatesSpecimen,
  FocusSpecimen,
  MarksSpecimen,
  IconsSpecimen,
  ElevationSpecimen,
  DayAndNightSpecimen,
}
