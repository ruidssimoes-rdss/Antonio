import { ChevronRightIcon, CopyIcon, LibraryIcon } from "@/components/icons"

// The overview plates, one still drawing per behaviour, on António's tokens.
// Nothing moves on load or hover: these are drawings, not live pieces.

// Principles: the first rules as a short numbered list.
function PrinciplesArt() {
  return (
    <div className="flex w-40 flex-col text-sm">
      {["Intent", "Interruptible", "Quick exits"].map((name, index) => (
        <span key={name} className="flex h-7 items-center gap-2 border-t border-border first:border-t-0">
          <span className="text-muted-foreground tabular-nums">{index + 1}</span>
          {name}
        </span>
      ))}
    </div>
  )
}

function CurvesArt() {
  return (
    <svg viewBox="0 0 120 64" className="icon h-16 w-30 text-foreground" fill="none" aria-hidden="true">
      <path d="M2 62 C 26 8, 50 2, 118 2" stroke="currentColor" strokeWidth={1} />
      <path d="M2 62 C 50 62, 26 2, 118 2" stroke="currentColor" strokeWidth={1} className="text-muted-foreground" />
    </svg>
  )
}

function MovingHighlightArt() {
  return (
    <div className="flex gap-0.5 rounded-lg border border-border bg-background p-0.5 text-sm">
      {["Day", "Week", "Month"].map((name) => (
        <span key={name} className={`flex h-6 items-center rounded-md px-2.5 ${name === "Week" ? "bg-selected" : "text-muted-foreground"}`}>
          {name}
        </span>
      ))}
    </div>
  )
}

function SpringsArt() {
  return (
    <div className="flex items-center gap-5">
      <span className="flex h-4.5 w-8 items-center rounded-md bg-primary p-px">
        <span className="ml-auto h-4 w-5.5 rounded-sm bg-primary-foreground" />
      </span>
      <span className="relative flex h-1 w-24 items-center rounded-full bg-track">
        <span className="h-full w-14 rounded-full bg-range" />
        <span className="absolute left-14 h-6.5 w-4.5 -translate-x-1/2 rounded-md bg-background shadow-thumb" />
      </span>
    </div>
  )
}

function GenieArt() {
  return (
    <div className="flex flex-col items-start">
      <span className="flex h-7 items-center rounded-md bg-secondary px-2.5 text-sm">Options</span>
      <svg viewBox="0 0 120 56" className="h-14 w-30" aria-hidden="true">
        <path
          d="M6 0 H58 C 60 14, 118 16, 118 28 V 50 Q 118 56 112 56 H 6 Q 0 56 0 50 V 6 Q 0 0 6 0 Z"
          className="fill-popover stroke-popover-border"
          strokeWidth={1}
        />
      </svg>
    </div>
  )
}

function DayAndNightArt() {
  return (
    <div className="relative h-20 w-40 overflow-hidden rounded-xl ring-1 ring-foreground/10">
      <div className="light absolute inset-0 bg-background" />
      <div className="dark absolute -right-10 -bottom-12 size-28 rounded-full bg-background ring-1 ring-foreground/10" />
    </div>
  )
}

function PageTransitionsArt() {
  return (
    <div className="flex h-20 w-40 overflow-hidden rounded-xl bg-background ring-1 ring-foreground/10">
      <div className="flex w-12 flex-col gap-1.5 border-r border-border p-2">
        {[0, 1, 2].map((row) => (
          <span key={row} className={`h-1.5 rounded-full ${row === 1 ? "bg-foreground" : "bg-muted-foreground/40"}`} />
        ))}
      </div>
      <div className="relative flex-1 p-2">
        <div className="absolute inset-2 rounded-md border border-dashed border-border" />
        <div className="absolute inset-y-2 right-0 left-5 flex flex-col gap-1.5 rounded-md bg-accent p-2">
          <span className="h-1.5 w-10 rounded-full bg-foreground" />
          <span className="h-1.5 w-14 rounded-full bg-muted-foreground/60" />
        </div>
      </div>
    </div>
  )
}

function DrumArt() {
  return (
    <div className="flex flex-col items-center text-base leading-6">
      <span className="text-muted-foreground opacity-25 blur-(--blur-faint)">Buttons</span>
      <span className="text-foreground">Forms</span>
      <span className="text-muted-foreground opacity-45 blur-(--blur-faint)">Data display</span>
    </div>
  )
}

function TooltipArt() {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="flex h-6 items-center gap-1.5 rounded-lg border border-tooltip-border bg-tooltip px-2.5 text-xs text-tooltip-foreground">
        Copy link
      </span>
      <span className="flex size-7 items-center justify-center rounded-md border border-border bg-background">
        <CopyIcon className="size-3.5" />
      </span>
    </div>
  )
}

function TicksArt() {
  const widths = ["w-1.75", "w-1.75", "w-2.5", "w-3.5", "w-2.5", "w-1.75", "w-1.75"]
  const fades = [0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25]
  return (
    <div className="flex flex-col items-end gap-1.5">
      {widths.map((width, i) => (
        <span
          key={i}
          style={{ opacity: fades[i] }}
          className={`h-0.5 ${width} ${i === 3 ? "bg-foreground" : "bg-muted-foreground"}`}
        />
      ))}
    </div>
  )
}

function SidebarArt() {
  return (
    <div className="flex h-20 w-40 overflow-hidden rounded-xl ring-1 ring-foreground/10">
      <div className="w-6 border-r border-border bg-sidebar" />
      <div className="flex flex-1 flex-col gap-1.5 bg-background p-3">
        <span className="h-1.5 w-12 rounded-full bg-foreground" />
        <span className="h-1.5 w-20 rounded-full bg-muted-foreground/60" />
      </div>
    </div>
  )
}

function ResizableArt() {
  return (
    <div className="relative flex h-20 w-40 overflow-hidden rounded-xl bg-background ring-1 ring-foreground/10">
      <div className="w-16 border-r-2 border-foreground" />
      <div className="absolute inset-y-2 left-19 border-l border-dashed border-muted-foreground/60" />
    </div>
  )
}

function SpinnersArt() {
  return (
    <div className="flex gap-1.5">
      {[0.2, 1, 0.2].map((opacity, i) => (
        <span key={i} style={{ opacity }} className="size-2 rounded-full bg-foreground" />
      ))}
    </div>
  )
}

// The stage's own switch, on: Reduced motion.
function ReducedMotionArt() {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="flex h-4.5 w-8 items-center rounded-md bg-primary p-px">
        <span className="ml-auto h-4 w-5.5 rounded-sm bg-primary-foreground" />
      </span>
      Reduced motion
    </div>
  )
}

// Overlay entrances: a trigger and a popup growing out of it, drawn at three moments.
function OverlayEntrancesArt() {
  return (
    <div className="flex flex-col items-start gap-1">
      <span className="flex h-7 items-center rounded-md border border-border bg-background px-2.5 text-sm">Edit lesson</span>
      <div className="flex items-start gap-2">
        {["scale-90 opacity-40", "scale-95 opacity-70", ""].map((step) => (
          <span key={step || "open"} className={`h-10 w-14 origin-top-left rounded-lg bg-popover shadow-paper ring-1 ring-foreground/10 ${step}`} />
        ))}
      </div>
    </div>
  )
}

// Animated icons: the Library icon, its book drawn upright and leaning, the two ends of
// its gesture.
function AnimatedIconsArt() {
  return (
    <div className="flex items-center gap-6 text-foreground">
      <LibraryIcon className="size-10" />
      <svg viewBox="0 0 16 16" className="icon size-10" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="2.75" y1="2.25" x2="2.75" y2="13.75" />
        <line x1="5.75" y1="2.25" x2="5.75" y2="13.75" />
        <rect x="8.5" y="2.5" width="3" height="11" rx="0.8" />
      </svg>
    </div>
  )
}

function SlideToConfirmArt() {
  return (
    <div className="relative h-7 w-44 overflow-hidden rounded-md bg-muted">
      <span className="absolute inset-y-0 left-0 w-22 rounded-md bg-selected" />
      <span className="absolute top-0.5 left-14 flex h-6 w-8 items-center justify-center rounded-thumb bg-background shadow-thumb dark:bg-foreground">
        <ChevronRightIcon className="size-4 text-muted-foreground dark:text-background" />
      </span>
    </div>
  )
}

export {
  PrinciplesArt,
  SlideToConfirmArt,
  AnimatedIconsArt,
  OverlayEntrancesArt,
  CurvesArt,
  MovingHighlightArt,
  SpringsArt,
  GenieArt,
  DayAndNightArt,
  PageTransitionsArt,
  DrumArt,
  TooltipArt,
  TicksArt,
  SidebarArt,
  ResizableArt,
  SpinnersArt,
  ReducedMotionArt,
}
