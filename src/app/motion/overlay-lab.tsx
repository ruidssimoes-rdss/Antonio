"use client"

import { useRef, useState, type ReactNode, type Ref } from "react"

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
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Toaster, createToastManager } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Row } from "@/app/library/demos/row"

import { useReplay } from "./stage"

// Overlay entrances, with the real pieces: every popup scales from its trigger
// (growFromTrigger in use-genie.ts), Dialog fades over the scrim, and toasts
// enter from the bottom right corner and slide back out to the right
// (toast.tsx). Reduced motion fades only. Replay plays the demo on show:
// each popup opens and closes in turn, or the Dialog does; on the others
// three toasts come in (they show over any demo).

// Each popup is open while Replay holds it, and works by hand as ever.
type Held = { open: boolean; onOpenChange: (open: boolean) => void }

function OverlayPopover(held: Held) {
  return (
    <Popover {...held}>
      <PopoverTrigger render={<Button variant="outline" />}>Popover</PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Move the lesson</PopoverTitle>
          <PopoverDescription>Beginner, Ericeira moves to Sun 6 Dec at 9:00. The six students get an email.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
}

function OverlayHoverCard(held: Held) {
  return (
    <HoverCard {...held}>
      <HoverCardTrigger
        href="#"
        onClick={(event) => event.preventDefault()}
        className="text-sm underline decoration-control-edge underline-offset-4"
      >
        Hover Card
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="font-medium">Miguel Costa</p>
        <p className="text-muted-foreground">Instructor at Ericeira. Teaches beginners on weekend mornings.</p>
      </HoverCardContent>
    </HoverCard>
  )
}

function OverlayTooltip(held: Held) {
  return (
    <Tooltip {...held}>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Weather" />}>
        <InfoIcon />
      </TooltipTrigger>
      <TooltipContent hint="Weather hold at 7:00">Tooltip</TooltipContent>
    </Tooltip>
  )
}

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "improver", label: "Improver" },
  { value: "private", label: "Private" },
]

function OverlaySelect(held: Held) {
  return (
    <Select items={levels} defaultValue="beginner" {...held}>
      <SelectTrigger className="w-36" aria-label="Level">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {levels.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// E16: Dialog opens in 150 (closing stays 100).
function OverlayDialog(held: Held) {
  return (
    <Dialog {...held}>
      <DialogTrigger render={<Button variant="outline" />}>Dialog</DialogTrigger>
      <DialogContent>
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

// Toasts: the Toast piece, on its own manager so this page's toasts stay here.
const manager = createToastManager()

function sendThree() {
  manager.add({ title: "Lesson saved", description: "Beginner, Ericeira, Sat 5 Dec at 9:00." })
  window.setTimeout(() => manager.add({ title: "Instructor told", description: "Miguel Costa has the new time." }), 150)
  window.setTimeout(() => manager.add({ title: "6 students emailed", description: "The new start time is in their booking." }), 300)
}

function OverlayToasts() {
  return (
    <Toaster toastManager={manager}>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => manager.add({ title: "Timetable updated", description: "12 lessons now start 30 minutes later." })}>
          Send one
        </Button>
        <Button variant="outline" onClick={sendThree}>
          Send three
        </Button>
      </div>
    </Toaster>
  )
}

// One kind of overlay, and the pieces that open it.
function Rule({ name, children, ref }: { name: string; children: ReactNode; ref?: Ref<HTMLDivElement> }) {
  return (
    <Row label={name}>
      <div ref={ref} className="flex flex-wrap items-center justify-center gap-4">
        {children}
      </div>
    </Row>
  )
}

type Popup = "popover" | "hover-card" | "tooltip" | "select" | "dialog"

function OverlayEntrancesStage() {
  const [open, setOpen] = useState<Popup | null>(null)
  const held = (popup: Popup): Held => ({
    open: open === popup,
    onOpenChange: (next) => setOpen((now) => (next ? popup : now === popup ? null : now)),
  })

  const popupsRow = useRef<HTMLDivElement>(null)
  const dialogRow = useRef<HTMLDivElement>(null)

  // Replay, on the demo on show: each popup opens for 900ms with 300ms
  // between, or the Dialog opens for 1200ms; on any other demo three toasts
  // come in. Focus then goes back to where it was.
  useReplay(() => {
    const before = document.activeElement
    const showing = (row: HTMLElement | null) => Boolean(row?.checkVisibility())
    const played: Popup[] = showing(popupsRow.current) ? ["popover", "hover-card", "tooltip", "select"] : showing(dialogRow.current) ? ["dialog"] : []
    const steps: [number, () => void][] = played.flatMap((popup, i): [number, () => void][] => [
      [i * 1200, () => setOpen(popup)],
      [i * 1200 + (popup === "dialog" ? 1200 : 900), () => setOpen(null)],
    ])
    if (!played.length) steps.push([0, sendThree])
    const end = played.length * 1200 + 300
    steps.push([end, () => before instanceof HTMLElement && before.focus({ preventScroll: true })])
    const timers = steps.map(([at, step]) => window.setTimeout(step, at))
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  })

  return (
    <>
      <Rule
        ref={popupsRow}
        name="Popups"
      >
        <OverlayPopover {...held("popover")} />
        <OverlayHoverCard {...held("hover-card")} />
        <OverlayTooltip {...held("tooltip")} />
        <OverlaySelect {...held("select")} />
      </Rule>
      <Rule ref={dialogRow} name="Dialogs">
        <OverlayDialog {...held("dialog")} />
      </Rule>
      <Rule
        name="Toasts"
      >
        <OverlayToasts />
      </Rule>
    </>
  )
}

export { OverlayEntrancesStage }
