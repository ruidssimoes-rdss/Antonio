import type { ComponentType } from "react"

import { getPiece } from "@/app/library/pieces"

import { source } from "./source"
import {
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

// The Motion section: one page per behaviour, grouped and ordered as in the
// index. Every fact comes from globals.css and the code.
type Behaviour = {
  slug: string
  name: string
  why: string
  // What plays on the canvas. Without one the page is a board
  // (src/app/foundations/boards.tsx).
  Stage?: ComponentType
  // The names of its examples, in the order the stage draws them.
  demos?: string[]
  // What it does in words, for the table under them.
  words?: { head: string[]; rows: { name: string; text: string }[] }
  code: string
  // Library slugs.
  usedBy: string[]
  // The browser tab's title, when the name alone would match another page's.
  title?: string
  group: MotionGroup
}

// The section's groups, in the index's order.
type MotionGroup = "System" | "Layout and navigation" | "Overlays" | "Controls and feedback" | "Studies"
const motionGroups: MotionGroup[] = ["System", "Layout and navigation", "Overlays", "Controls and feedback", "Studies"]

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

// In the index's order: by group, then as listed.
const behaviours: Behaviour[] = [
  {
    slug: "principles",
    name: "Principles",
    why: "Seven rules for motion across António.",
    group: "System",
    title: "Motion principles",
    code: `/* Durations and curves, in globals.css */
--duration-overlay: 100ms  /* leaving */
--duration-quick: 150ms    /* entering, colour */
--duration-move: 300ms     /* travel, resize */
--duration-theme: 400ms    /* the theme reveal only */

/* Cheap properties only */
transition-[translate,opacity] duration-move ease-drum motion-reduce:transition-none

/* Never */
transition-all
transition-[top,left,margin]`,
    usedBy: [],
  },
  {
    slug: "curves-and-timings",
    name: "Curves and timings",
    why: "Two curves, four durations. Same in Day and Night.",
    group: "System",
    code: `/* Motion variables, in globals.css (Day and Night alike) */
${src.variables}

/* The drum curve is for things arriving (fast start, long
   settle), the even curve for things resizing or leaving.
   100ms: overlays and the tooltip leaving. 150ms: colour,
   content entering, the tooltip and ticks in. 300ms:
   anything that travels or resizes, and ticks out. 400ms:
   the theme reveal only. */

/* Utilities */
ease-drum  ease-even
duration-overlay  duration-quick  duration-move  duration-theme

/* In use */
<span className="transition-[translate] duration-move ease-drum motion-reduce:transition-none" />`,
    usedBy: ["tabs", "toggle-group", "menu", "tooltip", "scroll-progress", "switch", "sidebar"],
  },
  {
    slug: "springs",
    name: "Springs",
    why: "Slider springs and sways. Switch squishes on press.",
    group: "System",
    Stage: SpringsStage,
    demos: ["Switch", "Slider"],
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

/* Track colour 320ms, hover 1.035 over --duration-quick.
   Pressed buttons drop 1px. Nothing scales up on press.
   Reduced motion: no springs, no stretch, no squish. */`,
    usedBy: ["slider", "switch"],
  },
  {
    slug: "reduced-motion",
    name: "Reduced motion",
    why: "Nothing travels, springs or slides. State changes still fade.",
    group: "System",
    Stage: ReducedMotionStage,
    demos: ["Switch", "Select", "Moving highlight", "Page slide"],
    words: {
      head: ["What moves", "With reduced motion"],
      rows: [
        { name: "CSS", text: "Fades only. No travel or scale." },
        { name: "View Transitions", text: "An instant swap. No circle." },
        { name: "Canvas and WebGL", text: "One still frame, never a blank box." },
        { name: "Moving highlights", text: "Tabs, Toggle Group and Segmented Control jump to the pick; list hover fades in place." },
        { name: "Content entering and leaving", text: "Only fades: 150ms in, 100ms out." },
        { name: "Genie", text: "No shape: menus fade in 150ms and out 100ms." },
        { name: "Springs", text: "Off: no Slider thumb spring, swaying tag or rubber stretch, no Switch squish." },
        { name: "Theme switch", text: "The theme swaps at once, no circle." },
        { name: "Page transitions", text: "Slides become fades." },
        { name: "Overlays scaling", text: "The fade stays, the scale from 0.96 goes." },
        { name: "Spinners", text: "The same variant, slowed to a 3s cycle." },
        { name: "Drum", text: "Only the active item shows. Nothing rolls or blurs." },
        { name: "Scroll wave", text: "Shows while scrolling, with no ripple and no easing." },
        { name: "Sidebar reflow, preview width, code panel", text: "Jump to the new size." },
        { name: "Sidebar scroll to the current page", text: "Placed at once, no glide." },
      ],
    },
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
   and nothing wakes on hover. */`,
    usedBy: ["switch", "select", "toggle-group", "slider", "spinner", "tooltip"],
  },
  {
    slug: "page-transitions",
    name: "Page transitions",
    why: "Pages slide in by their order in the section.",
    group: "Layout and navigation",
    Stage: PageTransitionsDemo,
    code: `/* globals.css. <html data-page-nav> is forward, back or fade
   (page-transition.tsx), from the two pages' order in the index. */
${src.pageTransitions}

/* A page's content, in a ViewTransition */
<ViewTransition enter="page" exit="page" default="none">
  {children}
</ViewTransition>

/* Between sections, to or from the landing, and with reduced
   motion: fades only. Without view transitions: no animation. */`,
    usedBy: [],
  },
  {
    slug: "theme-switch",
    name: "Theme switch",
    title: "Theme switch reveal",
    why: "Circular reveal from the toggle, 400ms.",
    group: "Layout and navigation",
    Stage: DayAndNightStage,
    demos: ["Theme toggle in the header"],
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
    usedBy: [],
  },
  {
    slug: "sidebar-reflow",
    name: "Sidebar reflow",
    why: "The page expands smoothly as the sidebar closes.",
    group: "Layout and navigation",
    Stage: SidebarStage,
    code: `/* sidebar.tsx, offcanvas. The panel stays at left 0; the gap
   closes and the inset slides over it (z 11 over 10). */
transition-[width] duration-move ease-even motion-reduce:transition-none

/* The panel is invisible after 300ms and inert at once,
   shown at once on open. */
group-data-[collapsible=offcanvas]:invisible group-data-[collapsible=offcanvas]:delay-(--duration-move)

/* Folding groups: grid rows and opacity, 300ms on the even
   curve, the chevron turns 180 degrees. */`,
    usedBy: ["sidebar"],
  },
  {
    slug: "resizable-snap",
    name: "Resizable snap",
    why: "Remembers released widths and snaps back to them.",
    group: "Layout and navigation",
    Stage: ResizableStage,
    code: `/* resizable.tsx */
${src.resizable}

${src.favourite}

/* Within HOLD px of the learned width the edge holds and the
   line thickens. Holding still for STILL_MS (under STILL_PX)
   releases it for the rest of that drag. A dashed marker shows the
   learned width while dragging only. Arrow keys move STEP px
   and never snap. Reduced motion: nothing animates, so no change. */`,
    usedBy: ["resizable", "split-view"],
  },
  {
    slug: "scroll-wave",
    name: "Scroll wave",
    why: "Edge ticks swell with scroll speed, then settle flat.",
    group: "Layout and navigation",
    Stage: TicksDemo,
    code: `/* scroll-progress.tsx */
${src.wave}

/* Every frame each tick eases toward its goal, so fast scrolls
   never stutter. One axis per swipe. Reduced motion: the bell
   shows while scrolling, no ripple, no easing. */`,
    usedBy: ["scroll-progress", "scroll-area", "select", "combobox", "command", "data-table", "app-shell", "message-scroller", "textarea", "split-view"],
  },
  {
    slug: "overlay-entrances",
    name: "Overlay entrances",
    why: "Popups scale from their trigger. Toasts enter from the corner.",
    group: "Overlays",
    Stage: OverlayEntrancesStage,
    demos: ["Popups", "Dialogs", "Toasts"],
    words: {
      head: ["Overlay", "Entrance"],
      rows: [
        { name: "Menus", text: "Genie." },
        { name: "Popups", text: "Scale from their trigger." },
        { name: "Tooltips", text: "Scale and fade, on glass." },
        { name: "Dialogs", text: "Fade over the scrim." },
        { name: "Toasts", text: "Enter from the corner." },
      ],
    },
    code: `/* growFromTrigger in use-genie.ts, on every popup that opens from a
   trigger. In: 150ms from 0.96 on the even curve, origin at the trigger.
   Out: 100ms. Reduced motion keeps only the fade. */
"origin-(--transform-origin) data-open:animate-in data-open:fade-in-0
 data-open:duration-quick data-open:ease-even data-closed:animate-out
 data-closed:fade-out-0 data-closed:duration-overlay data-closed:ease-even
 motion-safe:[--tw-enter-scale:.96] motion-safe:[--tw-exit-scale:.96]"

/* Dialog and Alert Dialog: fade only over the scrim, in 150ms,
   out 100ms. No scale. A transition, so it reverses mid-close. */
"transition-opacity duration-quick ease-drum data-starting-style:opacity-0
 data-ending-style:opacity-0 data-ending-style:duration-overlay data-ending-style:ease-even"

/* Toasts, toast.tsx: in from the bottom right corner on two critically
   damped springs (height k 1296, width k 676: no overshoot, settled by
   about 250ms); the stack peels on the width spring, as a linear()
   easing. Leaving: back out to the right, off the window's edge,
   --duration-move on --ease-even, fading over the last
   --duration-quick; a swiped toast keeps going the way it was swiped.
   Reduced motion: a fade, in and out. */`,
    usedBy: ["popover", "hover-card", "tooltip", "select", "combobox", "autocomplete", "context-menu", "inline-select", "navigation-menu", "dialog", "alert-dialog", "toast"],
  },
  {
    slug: "genie",
    name: "Genie",
    why: "Menus scale out from their trigger.",
    group: "Overlays",
    Stage: GenieStage,
    demos: ["Opening below", "Opening above"],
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

/* Reduced motion: no shape. In 150ms on the drum curve,
   out 100ms on the even curve. */`,
    usedBy: [
      "menu",
      "menubar",
    ],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    title: "Tooltip motion",
    why: "Scales and fades from its trigger, on glass.",
    group: "Overlays",
    Stage: TooltipStage,
    demos: ["Tooltip, with a hint"],
    code: `/* tooltip.tsx, with growFromTrigger from use-genie.ts. In: 150ms
   from 0.96 on the even curve, origin at the trigger. Out: 100ms. */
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
    slug: "moving-highlight",
    name: "Moving highlight",
    why: "A highlight glides to the active item or hovered row.",
    group: "Controls and feedback",
    Stage: MovingHighlightStage,
    demos: ["Nav List", "Tabs", "Toggle Group", "Menu"],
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
   Fades in fresh on entering (150ms), out on leaving (100ms).
   Travels 150ms on the drum curve, by transform only.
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
    ],
  },
  {
    slug: "drum",
    name: "Drum",
    why: "Items roll, fade and soften away from the active one.",
    group: "Controls and feedback",
    Stage: DrumStage,
    code: `/* word-drum.tsx: opacity and blur by distance, one word every 2.2s */
${src.drum}

/* Each word, 700ms on the drum curve */
transition-[opacity,filter] duration-700 ease-drum

/* Pauses while hovered. Reduced motion: only the active
   word shows, nothing moves, no blur. */`,
    // The drum lives on this page only.
    usedBy: [],
  },
  {
    slug: "spinners",
    name: "Spinners",
    why: "Six variants, Dots by default, in the text colour.",
    group: "Controls and feedback",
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
    slug: "animated-icons",
    name: "Animated icons",
    why: "Icon parts animate once on hover or focus.",
    group: "Controls and feedback",
    Stage: AnimatedIconsStage,
    demos: ["At 14px", "At 28px", "Copy Button"],
    words: {
      head: ["Where", "May it move"],
      rows: [
        { name: "Tab icons: each plays its gesture once when its tab is hovered or focused.", text: "Yes" },
        { name: "Empty state illustrations, only when the empty state appears because of something the person did (a search that finds nothing), never on page load.", text: "Yes" },
        { name: "Result swaps: copy to capture, upload to done, loading to done. The loading itself stays the Spinner; only the done moment plays.", text: "Yes" },
        { name: "Sidebar and nav row icons.", text: "No" },
        { name: "Icons inside buttons, inputs, menus and tables, except a result swap.", text: "No" },
        { name: "Status and alert icons.", text: "No" },
        { name: "Anything that loops on its own.", text: "No" },
      ],
    },
    code: `/* animated-icon.tsx. The static icon's own paths; one gesture,
   once, on hover or keyboard focus of its control; 300ms to 400ms on the drum
   and even curves; never loops; reduced motion: no motion. */
import { AnimatedCopyCapture, AnimatedIcon } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"

<a href="/library" aria-label="Library">
  <AnimatedIcon name="library" className="size-3.5" />
</a>

// Library: the leaning book stands up and leans back, 400ms
// Foundations: the top layer lifts 1.5px and settles, 300ms
// Motion: the outer dashes turn one dash step (45 degrees), 400ms, even
// Blocks: the tiles press in one after the other, 400ms

<Button variant="ghost" size="icon" aria-label="Copy booking code">
  <AnimatedCopyCapture done={copied} />
</Button>
// Copy to capture: the back square fades, the front square moves to the
// centre and four corners draw in, 350ms on the drum curve; back in a 100ms fade.`,
    usedBy: ["animated-icon", "copy-button", "code-block"],
  },
  {
    slug: "slide-to-confirm",
    name: "Slide to confirm",
    title: "Slide to confirm study",
    why: "Study: drag to confirm, built on the Slider spring.",
    group: "Studies",
    Stage: SlideToConfirmStage,
    demos: ["Default", "Danger", "Disabled"],
    code: `/* A study of the small one, for a desktop: the kit's own Slide to
   Confirm is large, for a thumb. The code lives with the Motion
   pages, in src/app/motion/slide-to-confirm.tsx. */

/* The thumb rides the Slider's rubber spring, in slider.tsx */
import { rubber, Spring } from "@/components/ui/slider"
const spring = new Spring(0, rubber.stiffness, rubber.damping, 0.001)

/* Released short of the end: the thumb springs back to the start,
   the track's start a wall. Reach the end: the track fills and
   the label turns to the done text. The grab offset is kept, so
   the thumb never jumps under the finger. Keyboard: Enter or
   Space takes hold, Arrow Right moves a quarter at a time.
   Reduced motion: no spring, it goes straight back. */`,
    usedBy: ["hold-to-confirm"],
  },
]

function getBehaviour(slug: string) {
  return behaviours.find((behaviour) => behaviour.slug === slug)
}

// Used by, as links: Library pages by slug, or the page given.
// The pieces that move this way, as cards.
function usedByCards({ usedBy }: Behaviour) {
  return usedBy.flatMap((slug) => {
    const piece = getPiece(slug)
    return piece ? [{ href: `/library/${piece.slug}`, name: piece.name, kind: "piece", slug: piece.slug }] : []
  })
}

export { behaviours, getBehaviour, motionGroups, usedByCards }
export type { Behaviour, MotionGroup }
