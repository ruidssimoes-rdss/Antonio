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
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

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

const roles = [
  { role: "Text", token: "foreground", use: "Headings, values and body copy." },
  { role: "Muted text", token: "muted-foreground", use: "Descriptions, labels, placeholders." },
  { role: "Background", token: "background", use: "The page." },
  { role: "Primary", token: "primary", use: "Primary button, checked marks, on Switch." },
  { role: "On primary", token: "primary-foreground", use: "Text and icons on Primary." },
  { role: "Secondary", token: "secondary", use: "Secondary button, value boxes." },
  { role: "Hover", token: "muted", use: "Row and Ghost hover." },
  { role: "Selected", token: "selected", use: "Selected and pressed fills." },
  { role: "Border", token: "border", use: "Dividers and table lines." },
  { role: "Control edge", token: "control-edge", use: "Off Switch, Slider grip and ruler." },
  { role: "Field focus", token: "field-focus", use: "A field's edge while typing." },
  { role: "Track", token: "track", use: "The empty part of Progress and Slider." },
  { role: "Paper edge", token: "popover-border", use: "The edge of menus and select lists." },
  { role: "Destructive", token: "destructive", use: "Delete actions and errors." },
]

function Value({ value }: { value: string | undefined }) {
  const step = stepOf(value)
  return (
    <div className="flex items-center gap-2">
      <span className="size-4 shrink-0 rounded-sm ring-1 ring-foreground/10 ring-inset" style={{ background: value }} />
      <span className="flex flex-col">
        <span className="tabular-nums">{value?.startsWith("#") ? value : step === "red" ? "Red" : value}</span>
        {step && step !== "red" && <span className="text-xs text-muted-foreground tabular-nums">{step}</span>}
      </span>
    </div>
  )
}

function ColourSpecimen() {
  const { scale, day, night } = theme()
  const ceiling = scale.findIndex(({ step }) => step === "300")
  const at = `${(ceiling / scale.length) * 100}%`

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
        <Caption>Night uses nothing lighter than 300.</Caption>
      </Block>

      <Block title="Roles">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-44">Role</TableHead>
              <TableHead className="w-32">Day</TableHead>
              <TableHead className="w-32">Night</TableHead>
              <TableHead>Used for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map(({ role, token, use }) => (
              <TableRow key={token} className="hover:bg-transparent">
                <TableCell className="py-2.5">
                  <span className="flex flex-col">
                    <span className="font-medium">{role}</span>
                    <span className="font-mono text-xs text-muted-foreground">--{token}</span>
                  </span>
                </TableCell>
                <TableCell className="py-2.5">
                  <Value value={day[token]} />
                </TableCell>
                <TableCell className="py-2.5">
                  <Value value={night[token]} />
                </TableCell>
                <TableCell className="py-2.5 whitespace-normal text-muted-foreground">{use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Block>
    </div>
  )
}

// Type ----------------------------------------------------------------------

function TypeSpecimen() {
  const { type } = theme()
  const sm = `${px(type["text-sm"])}/${px(type["text-sm--line-height"])}`
  const xs = `${px(type["text-xs"])}/${px(type["text-xs--line-height"])}`
  const rows = [
    { name: "Body", spec: `${sm} 400`, className: "text-sm", use: "Body copy, fields, menus, cells." },
    { name: "Medium", spec: `${sm} 500`, className: "text-sm font-medium", use: "Buttons, titles, labels." },
    { name: "Small", spec: `${xs} 400`, className: "text-xs", use: "Captions, hints, mark labels." },
    { name: "Small medium", spec: `${xs} 500`, className: "text-xs font-medium", use: "Badges, key caps, labels inside fields." },
    { name: "Display", spec: "32/36 400", className: "text-[32px] leading-9 tracking-[-0.02em]", use: "The landing headline only." },
  ]

  return (
    <div className="flex w-160 max-w-full flex-col">
      {rows.map(({ name, spec, className, use }) => (
        <div key={name} className="grid grid-cols-[1fr_96px_200px] items-baseline gap-4 border-b border-border py-4 last:border-b-0">
          <span className={cn("truncate", className)}>{name === "Display" ? "Foundations" : `${name}, set in Inter`}</span>
          <span className="text-sm text-muted-foreground tabular-nums">{spec}</span>
          <span className="text-sm text-muted-foreground">{use}</span>
        </div>
      ))}
    </div>
  )
}

// Size ----------------------------------------------------------------------

function SizeSpecimen() {
  const { heights } = theme()
  const sizes = [
    { size: "xs", name: "Extra small" },
    { size: "sm", name: "Small" },
    { size: "default", name: "Default" },
    { size: "lg", name: "Large" },
  ] as const

  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <Block title="Buttons">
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
      </Block>
      <Block title="Field with its label inside">
        <InputGroup className="w-72">
          <InputGroupAddon align="block-start">
            <Label htmlFor="size-name">Name</Label>
          </InputGroupAddon>
          <InputGroupInput id="size-name" placeholder="Tomás Amaro" />
        </InputGroup>
      </Block>
    </div>
  )
}

// Corners -------------------------------------------------------------------

function CornersSpecimen() {
  const { radius } = theme()
  const corners = [
    { key: "radius-sm", className: "rounded-sm", use: "Marks, Kbd, Switch knob." },
    { key: "radius-md", className: "rounded-md", use: "Controls, rows, chips." },
    { key: "radius-xl", className: "rounded-xl", use: "Cards, menus, dialogs." },
  ]

  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <div className="grid grid-cols-3 gap-5">
        {corners.map(({ key, className, use }) => (
          <div key={key} className="flex flex-col gap-2.5">
            <div className={cn("h-20 bg-accent ring-1 ring-foreground/10 ring-inset", className)} />
            <p className="text-sm font-medium tabular-nums">{px(radius[key])}</p>
            <p className="text-sm text-muted-foreground">{use}</p>
          </div>
        ))}
      </div>
      <Block title="Outer corner equals inner corner plus padding: 12 = 6 + 6">
        <div className="w-72 rounded-xl bg-accent p-1.5">
          <div className="flex h-[30px] items-center rounded-md bg-background px-2 text-sm">A row inside a card</div>
        </div>
      </Block>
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
  { px: 40, className: "w-10" },
  { px: 64, className: "w-16" },
]

function SpacingSpecimen() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-2">
      {spaces.map(({ px: size, className }) => (
        <div key={size} className="grid grid-cols-[40px_1fr] items-center gap-4">
          <span className="text-sm tabular-nums">{size}</span>
          <span className={cn("h-4 rounded-sm bg-primary", className)} />
        </div>
      ))}
    </div>
  )
}

// States --------------------------------------------------------------------

const variants = [
  { variant: "default", name: "Primary", hover: "bg-primary/80" },
  { variant: "secondary", name: "Secondary", hover: "bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]" },
  { variant: "ghost", name: "Ghost", hover: "bg-muted dark:bg-muted/50" },
  { variant: "outline", name: "Outline", hover: "bg-muted dark:bg-input/50" },
  { variant: "destructive", name: "Destructive", hover: "bg-destructive/20 dark:bg-destructive/30" },
] as const

const keyboardRing = "outline-[1.5px] outline-offset-1 outline-ring outline-solid"

function StatesSpecimen() {
  const states = ["Rest", "Hover", "Pressed", "Focus", "Disabled"]
  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <div className="grid grid-cols-[96px_repeat(5,minmax(0,1fr))] items-center gap-3">
        <span />
        {states.map((state) => (
          <Caption key={state}>{state}</Caption>
        ))}
        {variants.map(({ variant, name, hover }) => (
          <div key={variant} className="contents">
            <Caption>{name}</Caption>
            <div>
              <Button variant={variant} tabIndex={-1}>
                {name}
              </Button>
            </div>
            <div>
              <Button variant={variant} tabIndex={-1} className={hover}>
                {name}
              </Button>
            </div>
            <div>
              <Button variant={variant} tabIndex={-1} className={cn(hover, "translate-y-px")}>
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
      <Block title="Rows: rest, hover, selected">
        <div className="flex w-60 flex-col gap-0.5">
          <span className="flex h-[30px] items-center rounded-md px-2.5 text-sm">Accordion</span>
          <span className="flex h-[30px] items-center rounded-md bg-muted px-2.5 text-sm">Alert</span>
          <span className="flex h-[30px] items-center rounded-md bg-selected px-2.5 text-sm font-medium">Badge</span>
        </div>
      </Block>
    </div>
  )
}

// Focus ---------------------------------------------------------------------

function FocusSpecimen() {
  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <Block title="A field while typing: the edge darkens, a soft halo outside">
        <InputGroup className="w-72 border-ring ring-3">
          <InputGroupAddon align="block-start">
            <Label htmlFor="focus-name">Name</Label>
          </InputGroupAddon>
          <InputGroupInput id="focus-name" tabIndex={-1} readOnly defaultValue="Tomás Amaro" />
        </InputGroup>
      </Block>
      <div className="flex gap-10">
        <Block title="Reached with the keyboard">
          <div>
            <Button variant="secondary" tabIndex={-1} className={keyboardRing}>
              Save
            </Button>
          </div>
        </Block>
        <Block title="After a click">
          <div>
            <Button variant="secondary" tabIndex={-1}>
              Save
            </Button>
          </div>
        </Block>
      </div>
    </div>
  )
}

// Marks ---------------------------------------------------------------------

function MarksSpecimen() {
  return (
    <div className="grid w-160 max-w-full grid-cols-3 gap-8">
      <Block title="Checkbox">
        <div className="flex items-center gap-4">
          <Checkbox aria-label="Off" />
          <Checkbox aria-label="On" defaultChecked />
        </div>
      </Block>
      <Block title="Radio">
        <RadioGroup defaultValue="on" aria-label="Radio" className="flex w-auto items-center gap-4">
          <RadioGroupItem value="off" aria-label="Off" />
          <RadioGroupItem value="on" aria-label="On" />
        </RadioGroup>
      </Block>
      <Block title="Switch">
        <div className="flex items-center gap-4">
          <Switch aria-label="Off" />
          <Switch aria-label="On" defaultChecked />
        </div>
      </Block>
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
    <div className="flex w-160 max-w-full flex-col gap-8">
      {sizes.map(({ px: size, className }) => (
        <div key={size} className="grid grid-cols-[40px_1fr] items-center gap-4">
          <Caption>{size}</Caption>
          <div className={cn("flex flex-wrap items-center gap-5", className)}>
            {icons.map((Icon, i) => (
              <Icon key={i} />
            ))}
          </div>
        </div>
      ))}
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
    <div className="grid w-160 max-w-full grid-cols-3 gap-6">
      {levels.map(({ name, use, className }) => (
        <div key={name} className="flex flex-col gap-2.5">
          <div className={cn("flex h-28 items-end rounded-xl p-4 text-sm font-medium", className)}>{name}</div>
          <p className="text-sm text-muted-foreground">{use}</p>
        </div>
      ))}
    </div>
  )
}

// Motion --------------------------------------------------------------------

// Each row as built in Motion 01: the variable from globals.css, or the literal
// value listed in REPORT-motion-01.md. The Slider spring has no duration; about
// 250 is how long the firm spring takes to settle (slider.tsx).
const timings = [
  { name: "Code panel", ms: 300, label: "300", use: "The Preview widens over the code panel. --duration-move, ease-in-out." },
  { name: "Screen size", ms: 300, label: "300", use: "The frame resizes to phone, tablet or full. --duration-move, --ease-even. The device toggle's highlight glides with it." },
  { name: "Day and Night", ms: 400, label: "400", use: "A circle reveal from the toggle. --duration-theme, ease-in-out." },
  { name: "Landing drum", ms: 700, label: "700", use: "Words roll, fade and blur by distance. 700ms on the drum curve." },
  { name: "Tooltip", ms: 150, label: "150, 100", use: "Fades in and drops 4px toward the trigger: --duration-quick, --ease-drum. Fades out: --duration-overlay, --ease-even." },
  { name: "Ticks ripple", ms: 150, label: "150, 300", use: "Scroll Progress and the Slider ruler. Each tick fades 20ms per step from the current one: 150 in, 300 out, 800ms after the last change." },
  { name: "Moving highlight", ms: 300, label: "300, 150", use: "Tabs and single toggle groups: --duration-move. Menus: --duration-quick, a --duration-overlay fade on leaving. All on --ease-drum." },
  { name: "Switch", ms: 300, label: "300", use: "The thumb stretches to 1.4 and squishes to 0.9: --duration-move, --ease-drum. Drag to scrub. Track colour 320, hover 1.035 over --duration-quick." },
  { name: "Slider spring", ms: 250, label: "about 250", use: "Thumb grows, tag sways, track stretches. Springs, no set duration." },
  { name: "Sidebar give back", ms: 300, label: "300", use: "The page takes the sidebar's space back. --duration-move, ease-in-out." },
  { name: "Sidebar folding groups", ms: 200, label: "200", use: "Groups fold and fade, the chevron turns. 200ms on --ease-even." },
]

function MotionSpecimen() {
  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <div className="flex flex-col">
        {timings.map(({ name, ms, label, use }) => (
          <div key={name} className="grid grid-cols-[140px_160px_1fr] items-center gap-4 border-b border-border py-3 last:border-b-0">
            <span className="text-sm font-medium">{name}</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 rounded-full bg-primary" style={{ width: `${(ms / 700) * 80}px` }} />
              <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">{label}</span>
            </span>
            <span className="text-sm text-muted-foreground">
              {/* Variable names never break across lines. */}
              {use.split(/(--[a-z-]+)/).map((part, i) =>
                part.startsWith("--") ? <span key={i} className="whitespace-nowrap">{part}</span> : part
              )}
            </span>
          </div>
        ))}
      </div>
      <p className="text-sm">Reduced motion: highlights jump, content only fades, the theme swaps at once, the springs and squish are off.</p>
      <Block title="Feel the spring: hold the thumb, drag past the end">
        <div className="w-80">
          <Slider label="Volume" defaultValue={64} />
        </div>
      </Block>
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
                  <p className="text-sm font-medium">Release 1.0</p>
                  <p className="text-sm text-muted-foreground">64 pieces, tagged Fri 4 Dec.</p>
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
    </div>
  )
}

export {
  ColourSpecimen,
  TypeSpecimen,
  SizeSpecimen,
  CornersSpecimen,
  SpacingSpecimen,
  StatesSpecimen,
  FocusSpecimen,
  MarksSpecimen,
  IconsSpecimen,
  ElevationSpecimen,
  MotionSpecimen,
  DayAndNightSpecimen,
}
