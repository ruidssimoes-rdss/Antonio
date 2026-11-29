"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"

import { InfoIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useStageTheme } from "@/components/ui/stage-theme"
import {
  Toast,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  Toaster,
  createToastManager,
  useToastManager,
} from "@/components/ui/toast"
import { prefersReducedMotion, useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"

// Lab: overlay entrances (Batch 11, note 4). Three ways for a popup to
// arrive, each on a live Popover, Hover Card, Tooltip and Select, and two
// for toasts. Nothing here changes the pieces: each option's popups are
// built on the same Base UI parts with the pieces' own paper, and only the
// entrance differs. No bounce, no overshoot; reduced motion fades only.

type Option = "A" | "B" | "C"

// Every option fades in over 150 and out over 100, on the even curve.
const fade =
  "origin-(--transform-origin) data-open:animate-in data-open:fade-in-0 data-open:duration-quick data-open:ease-even data-closed:animate-out data-closed:fade-out-0 data-closed:duration-overlay data-closed:ease-even"

// A: grows from its trigger, from 0.96, the transform origin at the trigger.
const grow = "motion-safe:[--tw-enter-scale:.96] motion-safe:[--tw-exit-scale:.96]"

// B: A plus 4px of travel away from the trigger.
const travel =
  "motion-safe:data-[side=bottom]:slide-in-from-top-1 motion-safe:data-[side=top]:slide-in-from-bottom-1 motion-safe:data-[side=left]:slide-in-from-right-1 motion-safe:data-[side=right]:slide-in-from-left-1 motion-safe:data-[side=bottom]:slide-out-to-top-1 motion-safe:data-[side=top]:slide-out-to-bottom-1 motion-safe:data-[side=left]:slide-out-to-right-1 motion-safe:data-[side=right]:slide-out-to-left-1"

const entrance: Record<Option, string> = {
  A: cn(fade, grow),
  B: cn(fade, grow, travel),
  C: fade,
}

const options: { option: Option; name: string; detail: string }[] = [
  { option: "A", name: "Grows from its trigger", detail: "Scale from 0.96 and fade, 150 on the even curve; out in 100. Origin at the trigger." },
  { option: "B", name: "Grows and travels", detail: "A, plus 4px of travel away from the trigger." },
  { option: "C", name: "Fade only", detail: "The control: a fade, 150 in and 100 out." },
]

// The pieces' paper, as in popover.tsx, hover-card.tsx, tooltip.tsx and select.tsx.
const popoverPaper =
  "z-50 flex w-72 flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden"
const hoverCardPaper =
  "z-50 w-64 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden"
const tooltipGlass =
  "z-50 flex w-fit max-w-xs flex-col rounded-lg border border-tooltip-border/80 bg-tooltip/55 bg-(image:--grain) px-2.5 py-[7px] text-xs text-tooltip-foreground shadow-2xs backdrop-blur-[6px] dark:shadow-none"
const selectPaper =
  "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 overflow-x-hidden overflow-y-auto rounded-xl border border-popover-border bg-popover p-1.5 text-popover-foreground shadow-paper"

function LabPopover({ option }: { option: Option }) {
  const stage = useStageTheme()
  const reduced = useReducedMotionAttribute()
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger render={<Button variant="outline" />}>Popover</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal className={stage}>
        <PopoverPrimitive.Positioner sideOffset={4} className="isolate z-50">
          <PopoverPrimitive.Popup {...reduced} className={cn(popoverPaper, entrance[option])}>
            <PopoverPrimitive.Title className="font-medium">Move the lesson</PopoverPrimitive.Title>
            <PopoverPrimitive.Description className="text-muted-foreground">
              Beginner, Ericeira moves to Sun 6 Dec at 9:00. The six students get an email.
            </PopoverPrimitive.Description>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

function LabHoverCard({ option }: { option: Option }) {
  const stage = useStageTheme()
  const reduced = useReducedMotionAttribute()
  return (
    <PreviewCardPrimitive.Root>
      <PreviewCardPrimitive.Trigger
        href="#"
        onClick={(event) => event.preventDefault()}
        className="text-sm underline decoration-control-edge underline-offset-4"
      >
        Hover Card
      </PreviewCardPrimitive.Trigger>
      <PreviewCardPrimitive.Portal className={stage}>
        <PreviewCardPrimitive.Positioner sideOffset={4} className="isolate z-50">
          <PreviewCardPrimitive.Popup {...reduced} className={cn(hoverCardPaper, entrance[option])}>
            <p className="font-medium">Miguel Costa</p>
            <p className="text-muted-foreground">Instructor at Ericeira. Teaches beginners on weekend mornings.</p>
          </PreviewCardPrimitive.Popup>
        </PreviewCardPrimitive.Positioner>
      </PreviewCardPrimitive.Portal>
    </PreviewCardPrimitive.Root>
  )
}

function LabTooltip({ option }: { option: Option }) {
  const stage = useStageTheme()
  const reduced = useReducedMotionAttribute()
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger render={<Button variant="outline" size="icon" aria-label="Tooltip" />}>
        <InfoIcon />
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal className={stage}>
        <TooltipPrimitive.Positioner sideOffset={6} className="isolate z-50">
          <TooltipPrimitive.Popup {...reduced} className={cn(tooltipGlass, entrance[option])}>
            <span className="font-medium">Tooltip</span>
            <span className="text-muted-foreground">Weather hold at 7:00</span>
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "improver", label: "Improver" },
  { value: "private", label: "Private" },
]

function LabSelect({ option }: { option: Option }) {
  const stage = useStageTheme()
  const reduced = useReducedMotionAttribute()
  return (
    <Select items={levels} defaultValue="beginner">
      <SelectTrigger className="w-36" aria-label="Select">
        <SelectValue />
      </SelectTrigger>
      <SelectPrimitive.Portal className={stage}>
        <SelectPrimitive.Positioner sideOffset={4} alignItemWithTrigger={false} className="isolate z-50">
          <SelectPrimitive.Popup {...reduced} className={cn(selectPaper, entrance[option])}>
            <SelectPrimitive.List>
              {levels.map(({ value, label }) => (
                <SelectItem key={value} value={value} className="data-highlighted:bg-popover-accent">
                  {label}
                </SelectItem>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </Select>
  )
}

// E16, for judging in context beside A: the Dialog piece, opening in 150
// instead of its 100 (closing stays 100).
function LabDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Dialog, opens in 150</DialogTrigger>
      <DialogContent className="data-open:duration-quick">
        <DialogHeader>
          <DialogTitle>Cancel the lesson?</DialogTitle>
          <DialogDescription>Beginner, Ericeira on Sat 5 Dec. The six students get a refund.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Keep it</DialogClose>
          <DialogClose render={<Button variant="destructive" />}>Cancel lesson</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Toasts ----------------------------------------------------------------------

// Two critically damped springs (no overshoot), as the Genie's front and
// back edges: the front (the toast's height) settles in about 180ms, the
// back (its width) in about 250ms.
const front = { k: 1296, c: 72 }
const back = { k: 676, c: 52 }

function springFrames() {
  const dt = 1 / 240
  let pf = 0
  let vf = 0
  let pb = 0
  let vb = 0
  const frames: { pf: number; pb: number }[] = [{ pf, pb }]
  for (let i = 1; i <= 120; i++) {
    for (let s = 0; s < 4; s++) {
      vf += (-front.k * (pf - 1) - front.c * vf) * dt
      pf += vf * dt
      vb += (-back.k * (pb - 1) - back.c * vb) * dt
      pb += vb * dt
    }
    frames.push({ pf, pb })
    if (1 - pf < 0.01 && 1 - pb < 0.01) break
  }
  frames.push({ pf: 1, pb: 1 })
  return frames
}

const genieFrames = springFrames()
const genieDuration = ((genieFrames.length - 1) * 1000) / 60

// The back spring as a CSS easing, for the stack peel: the deck fans out and
// folds back on the same spring the toast arrives on.
const peel = `linear(${genieFrames.map(({ pb }) => pb.toFixed(3)).join(", ")})`

// A: the toast pours out of the window's bottom right corner, height on the
// front spring and width on the back one, fading in as it opens. Leaving, it
// fades out over 100 with a slight shrink. Reduced motion: a fade.
function pourFromCorner(element: HTMLElement | null) {
  if (!element || prefersReducedMotion(element)) return
  element.animate(
    genieFrames.map(({ pf, pb }) => ({
      scale: `${0.1 + 0.9 * pb} ${0.1 + 0.9 * pf}`,
      opacity: Math.min(1, pb / 0.45),
      transformOrigin: "100% 100%",
    })),
    { duration: genieDuration, easing: "linear" }
  )
}

const cornerToast = cn(
  "[transition:transform_var(--duration-move)_var(--toast-peel),opacity_var(--duration-overlay)_var(--ease-even),scale_var(--duration-overlay)_var(--ease-even),height_var(--duration-quick)_var(--ease-even)]",
  "data-starting-style:[transform:none]",
  "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))]",
  "data-ending-style:opacity-0 motion-safe:data-ending-style:[scale:.96]"
)

function CornerToasts() {
  const { toasts } = useToastManager()
  return toasts.map((item) => (
    <Toast key={item.id} toast={item} ref={pourFromCorner} className={cornerToast}>
      <ToastContent>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

const managers = { A: createToastManager(), B: createToastManager() }

function sendThree(manager: ReturnType<typeof createToastManager>) {
  manager.add({ title: "Lesson saved", description: "Beginner, Ericeira, Sat 5 Dec at 9:00." })
  window.setTimeout(() => manager.add({ title: "Instructor told", description: "Miguel Costa has the new time." }), 150)
  window.setTimeout(() => manager.add({ title: "6 students emailed", description: "The new start time is in their booking." }), 300)
}

function LabToasts({ option }: { option: "A" | "B" }) {
  const manager = managers[option]
  const buttons = (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => manager.add({ title: "Timetable updated", description: "12 lessons now start 30 minutes later." })}>
        Send one
      </Button>
      <Button variant="outline" onClick={() => sendThree(manager)}>
        Send three
      </Button>
    </div>
  )
  if (option === "B") return <Toaster toastManager={manager}>{buttons}</Toaster>
  return (
    <ToastProvider toastManager={manager}>
      {buttons}
      <ToastPortal>
        <ToastViewport style={{ "--toast-peel": peel } as React.CSSProperties}>
          <CornerToasts />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

const toastOptions: { option: "A" | "B"; name: string; detail: string }[] = [
  { option: "A", name: "A small Genie from the corner", detail: "Pours out of the bottom right corner on two springs, settled by about 250ms, no overshoot; the stack peels on the same spring." },
  { option: "B", name: "Slide up", detail: "The control: today's Toast, 300 on the drum curve." },
]

function OptionRow({ letter, name, detail, children }: { letter: string; name: string; detail: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4">
      <div className="flex items-baseline gap-2.5 text-sm">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-selected text-xs font-medium">{letter}</span>
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{detail}</span>
      </div>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  )
}

function OverlayEntrancesStage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Overlays</h2>
        {options.map(({ option, name, detail }) => (
          <OptionRow key={option} letter={option} name={name} detail={detail}>
            <LabPopover option={option} />
            <LabHoverCard option={option} />
            <LabTooltip option={option} />
            <LabSelect option={option} />
            {option === "A" && <LabDialog />}
          </OptionRow>
        ))}
      </section>
      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Toasts</h2>
        {toastOptions.map(({ option, name, detail }) => (
          <OptionRow key={option} letter={option} name={name} detail={detail}>
            <LabToasts option={option} />
          </OptionRow>
        ))}
      </section>
    </div>
  )
}

export { OverlayEntrancesStage }
