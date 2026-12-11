import { BellIcon, CopyIcon, PaletteIcon, SearchIcon, TypeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

import { theme } from "./theme"

// The index plates, one small picture per foundation, built from real
// António pieces where there is one. The plates are inert: the tile's link
// is the one control.

function ColourArt() {
  return (
    <div className="flex h-8 w-51.75 overflow-hidden rounded-sm">
      {theme().scale.map(({ step }) => (
        <span key={step} className="flex-1" style={{ background: `var(--antonio-${step})` }} />
      ))}
    </div>
  )
}

// The type plates: one sample each, so the five type pages read apart.
// Faces: the two faces side by side.
function FacesArt() {
  return (
    <div className="flex items-baseline gap-4">
      <span className="text-display-lg font-medium">Aa</span>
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
    <span className="text-display font-medium tabular-nums">
      <span className="text-muted-foreground">€</span>1,280.50
    </span>
  )
}

// Code: one command in the mono face.
function CodeArt() {
  return (
    <code className="rounded-md bg-muted px-2.5 py-1.5 font-mono text-sm ring-1 ring-foreground/10">npx antonio-ui add button</code>
  )
}

function SizeArt() {
  return (
    <div className="flex items-end gap-2">
      {["h-5", "h-6", "h-7", "h-8"].map((height) => (
        <span key={height} className={`w-10 rounded-md bg-control-edge ${height}`} />
      ))}
    </div>
  )
}

function CornersArt() {
  return (
    <div className="w-36 rounded-xl bg-background p-1.5 ring-1 ring-foreground/10">
      <div className="flex h-(--size-row) items-center rounded-md bg-accent px-2 text-sm">Row</div>
    </div>
  )
}

function SpacingArt() {
  return (
    <div className="flex flex-col gap-1.5">
      {["w-1", "w-2", "w-4", "w-6", "w-10"].map((width) => (
        <span key={width} className={`h-1.5 rounded-full bg-muted-foreground ${width}`} />
      ))}
    </div>
  )
}

function LayoutArt() {
  return (
    <div className="flex h-20 w-40 gap-1.5 rounded-xl bg-background p-1.5 ring-1 ring-foreground/10">
      <div className="flex w-9 flex-col gap-1 pt-1">
        {["w-6", "w-7", "w-5"].map((width) => (
          <span key={width} className={`h-1.5 rounded-full bg-muted-foreground ${width}`} />
        ))}
      </div>
      <div className="flex-1 rounded-md bg-card ring-1 ring-foreground/10" />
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
    <div className="flex items-center gap-4">
      <Checkbox defaultChecked aria-label="On" tabIndex={-1} />
      <RadioGroup defaultValue="on" aria-label="On" className="w-auto">
        <RadioGroupItem value="on" aria-label="On" tabIndex={-1} />
      </RadioGroup>
      <Switch defaultChecked aria-label="On" tabIndex={-1} />
    </div>
  )
}

function IconsArt() {
  return (
    <div className="flex gap-4 [&_svg]:size-5">
      <PaletteIcon />
      <TypeIcon />
      <SearchIcon />
      <BellIcon />
      <CopyIcon />
    </div>
  )
}

function ElevationArt() {
  return (
    <div className="relative h-20 w-40">
      <div className="absolute top-0 left-0 h-14 w-32 rounded-xl bg-card ring-1 ring-foreground/10" />
      <div className="absolute right-0 bottom-0 h-14 w-32 rounded-xl border border-popover-border bg-popover shadow-paper" />
    </div>
  )
}

function DayAndNightArt() {
  return (
    <div className="flex h-20 w-40 overflow-hidden rounded-xl ring-1 ring-foreground/10">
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
