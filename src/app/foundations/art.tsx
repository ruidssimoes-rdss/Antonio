import { BellIcon, CalendarIcon, ClockIcon, CopyIcon, HomeIcon, MessagesIcon, PaletteIcon, SearchIcon, SettingsIcon, StarIcon, TypeIcon, UserIcon, WalletIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

import { theme } from "./theme"

// The index plates, one picture per foundation that fills its well, built
// from real António pieces where there is one. The plates are inert: the
// tile's link is the one control.

function ColourArt() {
  const scale = theme().scale
  return (
    <div className="flex w-72 flex-col gap-2">
      <div className="flex h-24 overflow-hidden rounded-xl ring-1 ring-border">
        {scale.map(({ step }) => (
          <span key={step} className="flex-1" style={{ background: `var(--antonio-${step})` }} />
        ))}
      </div>
      <div className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>{scale[0]?.step}</span>
        <span>{scale.at(-1)?.step}</span>
      </div>
    </div>
  )
}

// The type plates: one sample each, so the five type pages read apart.
// Faces: the two faces side by side.
function FacesArt() {
  return (
    <div className="flex items-baseline gap-4">
      <span className="text-display-lg weight-display">Aa</span>
      <span className="font-mono text-display-lg">Aa</span>
    </div>
  )
}

// Text: a short paragraph at the reading step.
function TextArt() {
  return (
    <p className="w-44 text-reading text-muted-foreground">
      <span className="text-foreground">Lessons move with the tide.</span> Pick a slot, we confirm by noon.
    </p>
  )
}

// Headings: a heading, a section head and its quiet line.
function HeadingsArt() {
  return (
    <div className="flex w-44 flex-col gap-1">
      <span className="text-heading font-medium">This week</span>
      <span className="text-sm font-medium">Bookings</span>
      <span className="text-sm text-muted-foreground">Five lessons, two on hold</span>
    </div>
  )
}

// Figures: one amount at the display step, its unit quiet.
function FiguresArt() {
  return (
    <span className="text-display weight-display tabular-nums">
      <span className="text-muted-foreground">€</span>1,280.50
    </span>
  )
}

// Code: one command in the mono face.
function CodeArt() {
  return (
    <code className="rounded-md bg-muted px-2.5 py-1.5 font-mono text-sm ring-1 ring-border">npx antonio-ui add button</code>
  )
}

function SizeArt() {
  return (
    <div className="flex items-end gap-3">
      {[
        ["h-5", "20"],
        ["h-6", "24"],
        ["h-7", "28"],
        ["h-8", "32"],
      ].map(([height, label]) => (
        <div key={height} className="flex flex-col items-center gap-2">
          <span className={`w-14 rounded-md bg-control-edge ${height}`} />
          <span className="font-mono text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  )
}

function CornersArt() {
  return (
    <div className="w-36 rounded-xl bg-background p-1.5 ring-1 ring-border">
      <div className="flex h-(--size-row) items-center rounded-md bg-accent px-2 text-sm">Row</div>
    </div>
  )
}

function SpacingArt() {
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
      {[
        ["w-1", "4"],
        ["w-2", "8"],
        ["w-4", "16"],
        ["w-6", "24"],
        ["w-10", "40"],
        ["w-16", "64"],
      ].map(([width, label]) => (
        <div key={width} className="contents">
          <span className="w-6 text-right font-mono text-xs text-muted-foreground">{label}</span>
          <span className={`h-2 rounded-full bg-muted-foreground ${width}`} />
        </div>
      ))}
    </div>
  )
}

function LayoutArt() {
  return (
    <div className="flex h-32 w-64 gap-1.5 rounded-xl bg-background p-1.5 ring-1 ring-border">
      <div className="flex w-9 flex-col gap-1 pt-1">
        {["w-6", "w-7", "w-5"].map((width) => (
          <span key={width} className={`h-1.5 rounded-full bg-muted-foreground ${width}`} />
        ))}
      </div>
      <div className="flex-1 rounded-md bg-card ring-1 ring-border" />
      <div className="w-8 rounded-md bg-accent" />
    </div>
  )
}

function StatesArt() {
  return (
    <div className="flex gap-2">
      <Button tabIndex={-1}>Save</Button>
      <Button tabIndex={-1} className="bg-primary/80">
        Save
      </Button>
      <Button disabled>Save</Button>
    </div>
  )
}

function FocusArt() {
  return (
    <InputGroup className="w-44 border-ring bg-background ring-3">
      <InputGroupAddon align="block-start">
        <Label htmlFor="focus-art">Name</Label>
      </InputGroupAddon>
      <InputGroupInput id="focus-art" tabIndex={-1} readOnly defaultValue="Tomás Amaro" />
    </InputGroup>
  )
}

function MarksArt() {
  return (
    <div className="flex w-60 flex-col divide-y divide-border rounded-xl bg-background ring-1 ring-border">
      <div className="flex h-11 items-center gap-3 px-4 text-sm">
        <Checkbox defaultChecked aria-label="Board hire" tabIndex={-1} />
        Board hire
      </div>
      <RadioGroup defaultValue="on" aria-label="Level" className="gap-0">
        <div className="flex h-11 items-center gap-3 px-4 text-sm">
          <RadioGroupItem value="on" aria-label="Beginner" tabIndex={-1} />
          Beginner
        </div>
      </RadioGroup>
      <div className="flex h-11 items-center justify-between px-4 text-sm">
        Weather holds
        <Switch defaultChecked aria-label="Weather holds" tabIndex={-1} />
      </div>
    </div>
  )
}

function IconsArt() {
  return (
    <div className="grid grid-cols-6 gap-x-6 gap-y-5 [&_svg]:size-6">
      <PaletteIcon />
      <TypeIcon />
      <SearchIcon />
      <BellIcon />
      <CopyIcon />
      <HomeIcon />
      <CalendarIcon />
      <ClockIcon />
      <UserIcon />
      <StarIcon />
      <WalletIcon />
      <WavesIcon />
      <MessagesIcon />
      <SettingsIcon />
    </div>
  )
}

function ElevationArt() {
  return (
    <div className="relative h-32 w-64">
      <div className="absolute top-0 left-0 h-22 w-52 rounded-xl bg-card ring-1 ring-border" />
      <div className="absolute right-0 bottom-0 h-22 w-52 rounded-xl border border-popover-border bg-popover shadow-paper" />
    </div>
  )
}

function DayAndNightArt() {
  return (
    <div className="flex h-32 w-64 overflow-hidden rounded-xl ring-1 ring-border">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} flex flex-1 flex-col justify-center gap-1.5 bg-background px-3 text-foreground`}>
          <span className="text-sm font-medium">Aa</span>
          <span className="h-1.5 w-8 rounded-full bg-muted-foreground" />
          <span className="h-1.5 w-12 rounded-full bg-primary" />
        </div>
      ))}
    </div>
  )
}

export {
  ColourArt,
  FacesArt,
  TextArt,
  HeadingsArt,
  FiguresArt,
  CodeArt,
  SizeArt,
  CornersArt,
  SpacingArt,
  LayoutArt,
  StatesArt,
  FocusArt,
  MarksArt,
  IconsArt,
  ElevationArt,
  DayAndNightArt,
}
