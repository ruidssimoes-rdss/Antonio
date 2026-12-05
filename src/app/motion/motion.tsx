import type { ComponentType } from "react"

import { type IconComponent } from "@/components/icons"
import {
  CollapseLeftPanelIcon,
  EaseOutIcon,
  GenieLampIcon,
  KeyframeIcon,
  LoaderIcon,
  MagnetIcon,
  PauseCircleIcon,
  SlideToStopIcon,
  PopoverIcon,
  PushTransitionIcon,
  RulerIcon,
  SpringIcon,
  SwapSquareIcon,
  ThemeToggleIcon,
  TimePickerIcon,
  TooltipInfoIcon,
} from "@/components/site-icons"
import { getPiece } from "@/app/library/pieces"

import {
  AnimatedIconsArt,
  CurvesArt,
  DayAndNightArt,
  DrumArt,
  GenieArt,
  MovingHighlightArt,
  OverlayEntrancesArt,
  PageTransitionsArt,
  ReducedMotionArt,
  ResizableArt,
  SidebarArt,
  SlideToConfirmArt,
  SpinnersArt,
  SpringsArt,
  TicksArt,
  TooltipArt,
} from "./art"
import { source } from "./source"
import {
  CurvesStage,
  DayAndNightStage,
  DrumStage,
  GenieStage,
  MovingHighlightStage,
  PageTransitionsStage,
  ReducedMotionStage,
  ResizableStage,
  SidebarStage,
  SpinnersStage,
  SpringsStage,
  TicksStage,
  TooltipStage,
} from "./stages"
import { AnimatedIconsStage } from "./icon-lab"
import { OverlayEntrancesStage } from "./overlay-lab"
import { SlideToConfirmStage } from "./slide-lab"
import { TimingTable } from "./timings"

// The Motion section: one page per behaviour, in the sidebar's order. Every
// fact comes from globals.css, CLAUDE.md, REPORT-motion-01.md,
// REPORT-motion-02.md, the Batch 02 Part 2 report and the code.
type Behaviour = {
  slug: string
  name: string
  icon: IconComponent
  why: string
  Art: ComponentType
  Stage: ComponentType
  code: string
  // Library slugs, or a page of the site for behaviours no piece uses.
  usedBy: (string | { href: string; name: string })[]
  // The stage grows to its content instead of fitting the window.
  tall?: boolean
  // The browser tab's title, when the name alone would match another page's.
  title?: string
}

const src = source()

// The board's five pieces, with their descriptions from the Library.
function PageTransitionsDemo() {
  const picked = ["accordion", "badge", "button", "calendar", "dialog"]
  const pages = picked.flatMap((slug) => {
    const piece = getPiece(slug)
    return piece ? [{ name: piece.name, description: piece.description }] : []
  })
  return <PageTransitionsStage pages={pages} />
}

// A day of Maré lessons, to scroll through.
const lessons = [
  "08:00 Beginner, Carcavelos",
  "08:30 Beginner, Ericeira",
  "08:30 Improver, Baleal",
  "09:00 Private, Costa da Caparica",
  "09:00 Beginner, Sagres",
  "09:30 Improver, Ericeira",
  "10:00 Beginner, Nazaré",
  "10:00 Private, Carcavelos",
  "10:30 Beginner, Baleal",
  "11:00 Improver, Costa da Caparica",
  "11:00 Beginner, Ericeira",
  "11:30 Private, Sagres",
  "12:00 Beginner, Carcavelos",
  "13:30 Improver, Nazaré",
  "14:00 Beginner, Costa da Caparica",
  "14:00 Private, Ericeira",
  "14:30 Improver, Baleal",
  "15:00 Beginner, Sagres",
  "15:00 Improver, Carcavelos",
  "15:30 Private, Baleal",
  "16:00 Beginner, Ericeira",
  "16:00 Improver, Sagres",
  "16:30 Beginner, Nazaré",
  "17:00 Private, Costa da Caparica",
]

function TicksDemo() {
  return <TicksStage names={lessons} />
}

function CurvesDemo() {
  return (
    <>
      <CurvesStage />
      <TimingTable />
    </>
  )
}

const behaviours: Behaviour[] = [
  {
    slug: "curves-and-timings",
    name: "Curves and timings",
    icon: EaseOutIcon,
    why: "Two curves and four durations, the same in Day and Night.",
    Art: CurvesArt,
    Stage: CurvesDemo,
    code: `/* Motion variables, in globals.css (Day and Night alike) */
${src.variables}

/* The drum curve is for things arriving (fast start, long
   settle), the even curve for things resizing or leaving.
   100 overlays leaving and the tooltip out; 150 colour,
   content entering, the tooltip in and ticks in; 300
   anything that travels or resizes, and ticks out; 400 the
   Day and Night reveal only. */

/* Utilities */
ease-drum  ease-even
duration-overlay  duration-quick  duration-move  duration-theme

/* In use */
<span className="transition-[translate] duration-move ease-drum motion-reduce:transition-none" />`,
    usedBy: ["tabs", "toggle-group", "menu", "tooltip", "scroll-progress", "switch", "sidebar"],
  },
  {
    slug: "moving-highlight",
    name: "Moving highlight",
    icon: SwapSquareIcon,
    why: "A highlight glides to the chosen item or hovered row.",
    Art: MovingHighlightArt,
    Stage: MovingHighlightStage,
    code: `/* Tabs: the indicator, in tabs.tsx */
transition-[translate,width,height] duration-move ease-drum motion-reduce:transition-none

/* Toggle Group, pick one: use-fluid-hover.ts */
useFluidHover({ follow: "[data-pressed]", duration: "var(--duration-move)", mark: "selected" })

/* Fluid hover: every list, one highlight under the rows */
useFluidHover({ rows: "[data-slot=nav-item]" })          // a nav list, axis y
useFluidHover({ rows: "[data-slot=tabs-trigger]", axis: "both" })

/* Menus: the same hook follows the highlighted row */
useFluidHover({ follow: "[data-highlighted]", fade: true })

/* Lights the row nearest the pointer, so gaps never go dark.
   Fades in fresh on entering (150), out on leaving (100).
   Travels 150 on the drum curve, by transform only.
   Never crosses a divider or group label.
   Touch: none. Reduced motion: no travel, a fade in place. */`,
    usedBy: [
      "tabs",
      "toggle-group",
      "segmented-control",
      "nav-item",
      "sidebar",
      "menu",
      "context-menu",
      "menubar",
      "select",
      "combobox",
      "autocomplete",
      "tags-input",
      "command",
      "navigation-menu",
      "tree-view",
      { href: "/library", name: "The Library list" },
      { href: "/credits", name: "The Credits header" },
    ],
  },
  {
    slug: "springs",
    name: "Springs (Slider and Switch)",
    icon: SpringIcon,
    why: "The Slider springs and sways; the Switch squishes.",
    Art: SpringsArt,
    Stage: SpringsStage,
    code: `/* The Slider's springs, in slider.tsx (mass 1) */
${src.springs}

/* Thumb grows while held, the value tag sways against the
   drag, the track stretches past either end (rubber). */

/* The Switch's squish, in switch.tsx: Web Animations */
thumb.animate([
  { translate: start, scale: "1 1" },
  { translate: mid, scale: "1.4 1", offset: 0.5 },
  { translate: end, scale: "0.9 1", offset: 0.8 },
  { translate: end, scale: "1 1" },
], { duration: 300 /* --duration-move */, easing: "var(--ease-drum)" })

/* Track colour 320, hover 1.035 over --duration-quick.
   Reduced motion: no springs, no stretch, no squish. */`,
    usedBy: ["slider", "switch"],
  },
  {
    slug: "genie",
    name: "Genie",
    icon: GenieLampIcon,
    why: "Menus pour out of their trigger.",
    Art: GenieArt,
    Stage: GenieStage,
    code: `/* Two springs, mass 1, in use-genie.ts. k is stiffness, c damping. */
${src.genie}

/* The front edge is the popup's edge far from the trigger,
   the back edge the one nearest it. The back spring also
   drives the cross axis, from half the trigger's size at its
   centre to the popup's full size. Content fades in between
   back progress .45 and .75, out between .7 and 1. */

/* In a popup */
const popup = useMergedRefs(useGenie<HTMLDivElement>(), ref)
<MenuPrimitive.Popup ref={popup} />

/* Reduced motion: no shape; in 150 on the drum curve,
   out 100 on the even curve. */`,
    usedBy: [
      "menu",
      "menubar",
    ],
  },
  {
    slug: "day-and-night",
    name: "Day and Night",
    title: "Day and Night reveal",
    icon: ThemeToggleIcon,
    why: "The new theme grows as a circle from the toggle.",
    Art: DayAndNightArt,
    Stage: DayAndNightStage,
    code: `/* theme-toggle.tsx */
const transition = document.startViewTransition(() => {
  flushSync(() => setTheme(next))
})

transition.ready.then(() => {
  root.animate(
    { clipPath: [\`circle(0px at \${x}px \${y}px)\`, \`circle(\${radius}px at \${x}px \${y}px)\`] },
    { duration: 400 /* --duration-theme */, easing: "cubic-bezier(.4, 0, .2, 1)" /* --ease-even */,
      pseudoElement: "::view-transition-new(root)" }
  )
})

/* From the button's centre to the farthest corner.
   No view transitions, or reduced motion: the theme swaps at once. */`,
    usedBy: [
      { href: "/", name: "The landing" },
      { href: "/library", name: "The sidebar" },
      { href: "/credits", name: "The Credits header" },
    ],
  },
  {
    slug: "page-transitions",
    name: "Page transitions",
    icon: PushTransitionIcon,
    why: "Pages slide in from their side of the section's list.",
    Art: PageTransitionsArt,
    Stage: PageTransitionsDemo,
    code: `/* globals.css. <html data-page-nav> is forward, back or fade
   (page-transition.tsx), from the two pages' sidebar order. */
${src.pageTransitions}

/* A page's content, in a ViewTransition */
<ViewTransition enter="page" exit="page" default="none">
  {children}
</ViewTransition>

/* Between sections, to or from the landing, and with reduced
   motion: fades only. Without view transitions: no animation. */`,
    usedBy: [
      { href: "/library", name: "Library" },
      { href: "/foundations", name: "Foundations" },
      { href: "/motion", name: "Motion" },
    ],
  },
  {
    slug: "drum",
    name: "Drum",
    icon: TimePickerIcon,
    why: "Words roll, fade and soften away from the active one.",
    Art: DrumArt,
    Stage: DrumStage,
    code: `/* word-drum.tsx: opacity and blur by distance, one word every 2.2s */
${src.drum}

/* Each word, 700 on the drum curve */
transition-[opacity,filter] duration-700 ease-drum

/* Pauses while hovered. Reduced motion: only the active
   word shows, nothing moves, no blur. */`,
    // The drum lives on this page only.
    usedBy: [],
  },
  {
    slug: "tooltip-drop-in",
    name: "Tooltip grow",
    icon: TooltipInfoIcon,
    why: "Grows from its trigger with a fade, on glass.",
    Art: TooltipArt,
    Stage: TooltipStage,
    code: `/* tooltip.tsx, with growFromTrigger from use-genie.ts. In: 150
   from 0.96 on the even curve, origin at the trigger. Out: 100. */
origin-(--transform-origin) data-open:animate-in data-open:fade-in-0
data-open:duration-quick data-open:ease-even data-closed:animate-out
data-closed:fade-out-0 data-closed:duration-overlay data-closed:ease-even
motion-safe:[--tw-enter-scale:.96] motion-safe:[--tw-exit-scale:.96]

/* Glass */
bg-tooltip/55 bg-(image:--grain) backdrop-blur-[6px] border-tooltip-border/80

/* Reduced motion: the fade stays, the grow goes. */`,
    usedBy: ["tooltip", "truncate", "sidebar"],
  },
  {
    slug: "ticks-ripple",
    name: "Scroll wave",
    icon: RulerIcon,
    why: "Ticks swell where the reader is scrolling, then settle flat.",
    Art: TicksArt,
    Stage: TicksDemo,
    code: `/* scroll-progress.tsx */
${src.wave}

/* Every frame each tick eases toward its goal, so fast scrolls
   never stutter. One axis per swipe. Reduced motion: the bell
   shows while scrolling, no ripple, no easing. */`,
    usedBy: ["scroll-progress", "scroll-area", "select", "combobox", "command", "data-table", "app-shell", "message-scroller", "textarea", "split-view"],
  },
  {
    slug: "sidebar-give-back",
    name: "Sidebar give back",
    icon: CollapseLeftPanelIcon,
    why: "The page takes the sidebar's space back as it closes.",
    Art: SidebarArt,
    Stage: SidebarStage,
    code: `/* sidebar.tsx, offcanvas. The panel stays at left 0; the gap
   closes and the inset slides over it (z 11 over 10). */
transition-[width] duration-move ease-even motion-reduce:transition-none

/* The panel is invisible after the 300 and inert at once,
   shown at once on open. */
group-data-[collapsible=offcanvas]:invisible group-data-[collapsible=offcanvas]:delay-(--duration-move)

/* Folding groups: grid rows and opacity, 300 on the even
   curve, the chevron turns 180 degrees. */`,
    usedBy: ["sidebar"],
  },
  {
    slug: "resizable-snap",
    name: "Resizable snap",
    icon: MagnetIcon,
    why: "Learns the widths it is let go at, and holds there.",
    Art: ResizableArt,
    Stage: ResizableStage,
    code: `/* resizable.tsx */
${src.resizable}

${src.favourite}

/* Within HOLD px of the learned width the edge holds and the
   line thickens; still for STILL_MS (hand under STILL_PX) lets
   go for the rest of that drag. A dashed marker shows the
   learned width while dragging only. Arrow keys move STEP px
   and never snap. Reduced motion: nothing animates, so no change. */`,
    usedBy: ["resizable", "split-view"],
  },
  {
    slug: "spinners",
    name: "Spinners",
    icon: LoaderIcon,
    why: "Six looks, Dots by default, in the colour of the text.",
    Art: SpinnersArt,
    Stage: SpinnersStage,
    code: `import { Spinner } from "@/components/ui/spinner"

<Spinner />
<Spinner variant="ticks" />
<Spinner variant="ring" />
<Spinner variant="bars" />
<Spinner variant="pixels" />
<Spinner variant="arc" />

/* Cycles: ticks 1s, ring .7s, dots 1s, bars 1s, pixels 1.2s,
   arc 1.4s. Reduced motion: the same look on a 3s cycle. */`,
    usedBy: ["spinner", "toast", "attachment", "error-state", "input-group", "marker", "inline-edit", "search-input"],
  },
  {
    slug: "reduced-motion",
    name: "Reduced motion",
    icon: PauseCircleIcon,
    why: "Nothing travels, springs or slides. Changes still fade.",
    Art: ReducedMotionArt,
    Stage: ReducedMotionStage,
    tall: true,
    code: `/* use-reduced-motion.ts: on when the system asks for it, or inside a
   scope marked data-reduced-motion (a Motion stage's switch). */
import { prefersReducedMotion, useReducedMotion } from "@/components/ui/use-reduced-motion"

// While rendering
const reduce = useReducedMotion()
thumb.animate(frames, { duration: reduce ? 0 : 300 /* --duration-move */ })

// On an event, for one element
const reduce = prefersReducedMotion(button)
if (reduce) setTheme(next)

/* In CSS: the motion-reduce and motion-safe variants read both
   the system setting and the data-reduced-motion scope. */
<span className="transition-[translate] duration-move ease-drum motion-reduce:transition-none" />
<span className="group-hover:motion-safe:scale-110" />

/* Highlights jump, content only fades, the theme swaps at once,
   spinners slow to 3s, springs are off, page slides become fades,
   Library tiles do not wake. */`,
    usedBy: ["switch", "select", "toggle-group", "slider", "spinner", "tooltip", { href: "/library", name: "Library tiles" }],
  },
  {
    slug: "overlay-entrances",
    name: "Overlay entrances",
    icon: PopoverIcon,
    why: "Popups grow from their trigger; toasts pour from the corner.",
    Art: OverlayEntrancesArt,
    Stage: OverlayEntrancesStage,
    code: `/* growFromTrigger in use-genie.ts, on every popup that opens from a
   trigger. In: 150 from 0.96 on the even curve, origin at the trigger.
   Out: 100. Reduced motion keeps only the fade. */
"origin-(--transform-origin) data-open:animate-in data-open:fade-in-0
 data-open:duration-quick data-open:ease-even data-closed:animate-out
 data-closed:fade-out-0 data-closed:duration-overlay data-closed:ease-even
 motion-safe:[--tw-enter-scale:.96] motion-safe:[--tw-exit-scale:.96]"

/* Dialog and Alert Dialog: in 150, out 100. */
"duration-overlay data-open:duration-quick"

/* Toasts, toast.tsx: out of the bottom right corner on two critically
   damped springs (height k 1296, width k 676: no overshoot, settled by
   about 250ms); the stack peels on the width spring, as a linear()
   easing. Leaving: back out to the right, off the window's edge,
   --duration-move on --ease-even, fading over the last
   --duration-quick; a swiped toast keeps going the way it was swiped.
   Reduced motion: a fade, in and out. */`,
    usedBy: ["popover", "hover-card", "tooltip", "select", "combobox", "autocomplete", "context-menu", "inline-select", "navigation-menu", "dialog", "alert-dialog", "toast"],
  },
  {
    slug: "animated-icons",
    name: "Animated icons",
    icon: KeyframeIcon,
    why: "Icons whose parts move once on hover or focus.",
    Art: AnimatedIconsArt,
    Stage: AnimatedIconsStage,
    code: `/* animated-icon.tsx. The static icon's own paths; one gesture,
   once, on hover or keyboard focus of its control; 300 to 400 on the drum
   and even curves; never loops; reduced motion: no motion. */
import { AnimatedCopyCapture, AnimatedIcon } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"

<a href="/library" aria-label="Library">
  <AnimatedIcon name="library" className="size-3.5" />
</a>

// Library: the leaning book stands up and leans back, 400
// Foundations: the top layer lifts 1.5px and settles, 300
// Motion: the outer dashes turn one dash step (45 degrees), 400, even
// Blocks: the tiles press in one after the other, 400

<Button variant="ghost" size="icon" aria-label="Copy booking code">
  <AnimatedCopyCapture done={copied} />
</Button>
// Copy to capture: the back square fades, the front square moves to the
// centre and four corners draw in, 350 on the drum curve; back in a 100 fade.`,
    usedBy: ["animated-icon", "copy-button", "code-block"],
  },
  {
    slug: "slide-to-confirm",
    name: "Slide to Confirm",
    title: "Slide to Confirm study",
    icon: SlideToStopIcon,
    why: "A study: a thumb dragged to the end confirms, on the Slider's rubber spring.",
    Art: SlideToConfirmArt,
    Stage: SlideToConfirmStage,
    code: `/* A study, not a piece: the kit confirms a risky action with
   Hold to Confirm (or Alert Dialog). The code lives with the
   Motion pages, in src/app/motion/slide-to-confirm.tsx. */

/* The thumb rides the Slider's rubber spring, in slider.tsx */
import { rubber, Spring } from "@/components/ui/slider"
const spring = new Spring(0, rubber.stiffness, rubber.damping, 0.001)

/* Let go short of the end: the thumb springs back to the start,
   the track's start a wall. Reach the end: the track fills and
   the label turns to the done text. The grab offset is kept, so
   the thumb never jumps under the finger. Keyboard: Enter or
   Space takes hold, Arrow Right moves a quarter at a time.
   Reduced motion: no spring, it goes straight back. */`,
    usedBy: [{ href: "/library/hold-to-confirm", name: "Hold to Confirm, the piece to use" }],
  },
]

function getBehaviour(slug: string) {
  return behaviours.find((behaviour) => behaviour.slug === slug)
}

// Used by, as links: Library pages by slug, or the page given.
function usedByLinks({ usedBy }: Behaviour) {
  return usedBy.flatMap((entry) => {
    if (typeof entry !== "string") return [entry]
    const piece = getPiece(entry)
    return piece ? [{ href: `/library/${piece.slug}`, name: piece.name }] : []
  })
}

export { behaviours, getBehaviour, usedByLinks }
