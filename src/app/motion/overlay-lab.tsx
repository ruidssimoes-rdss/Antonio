"use client"

import type { ReactNode } from "react"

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

// Overlay entrances, with the real pieces: every popup scales from its trigger
// (growFromTrigger in use-genie.ts), Dialog fades over the scrim, and toasts
// enter from the bottom right corner and slide back out to the right
// (toast.tsx). Reduced motion fades only.

function OverlayPopover() {
  return (
    <Popover>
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

function OverlayHoverCard() {
  return (
    <HoverCard>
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

function OverlayTooltip() {
  return (
    <Tooltip>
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

function OverlaySelect() {
  return (
    <Select items={levels} defaultValue="beginner">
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
function OverlayDialog() {
  return (
    <Dialog>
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

// The decision rule: which entrance each kind of overlay takes.
const entrances = [
  ["Menus", "Genie."],
  ["Popups", "Scale from their trigger."],
  ["Tooltips", "Scale and fade, on glass."],
  ["Dialogs", "Fade over the scrim."],
  ["Toasts", "Enter from the corner."],
] as const

// One rule as a demo row: its name at the left, what it does above the pieces.
function Rule({ name, detail, children }: { name: string; detail: string; children: ReactNode }) {
  return (
    <Row label={name}>
      <div className="flex w-full flex-col gap-3">
        <p className="text-sm text-muted-foreground">{detail}</p>
        <div className="flex flex-wrap items-center gap-4">{children}</div>
      </div>
    </Row>
  )
}

function OverlayEntrancesStage() {
  return (
    <>
      <Row label="Which entrance">
        <dl className="grid w-full grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 text-sm">
          {entrances.map(([kind, how]) => (
            <div key={kind} className="col-span-2 grid grid-cols-subgrid border-t border-border py-2 first:border-t-0">
              <dt className="font-medium">{kind}</dt>
              <dd className="text-muted-foreground">{how}</dd>
            </div>
          ))}
        </dl>
      </Row>
      <Rule
        name="Popups scale from their trigger"
        detail="Scale from 0.96 and fade, 150ms on the even curve, out in 100ms. Origin at the trigger. Every popup that opens from a trigger: Popover, Hover Card, Tooltip, Select, Combobox, the pickers, Context Menu, Inline Select and Navigation Menu. Menus keep the Genie."
      >
        <OverlayPopover />
        <OverlayHoverCard />
        <OverlayTooltip />
        <OverlaySelect />
      </Rule>
      <Rule name="Dialogs fade over the scrim" detail="Dialog and Alert Dialog fade only, no scale: in 150ms, out 100ms.">
        <OverlayDialog />
      </Rule>
      <Rule
        name="Toasts enter from the corner"
        detail="A small Genie from the bottom right corner on two springs, settled in about 250ms, no overshoot. The stack peels on the same spring. Timed out or closed, a toast slides out to the right, 300ms on the even curve, fading over the last 150ms. A swiped toast keeps going the way it was swiped."
      >
        <OverlayToasts />
      </Rule>
      <Row>
        <p className="text-sm text-muted-foreground">Reduced motion: all of them only fade.</p>
      </Row>
    </>
  )
}

export { OverlayEntrancesStage }
