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

// Overlay entrances, the rule (Batch 14, from the Batch 11 lab, Rui's pick
// A). The real pieces: every popup grows from its trigger (growFromTrigger in
// use-genie.ts), Dialog opens in 150 beside them, and toasts pour out of the
// bottom right corner and slide back out to the right (toast.tsx). Reduced
// motion fades only.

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

function Rule({ name, detail, children }: { name: string; detail: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t border-border pt-4 first:border-t-0 first:pt-0">
      <div className="flex flex-col gap-0.5 text-sm">
        <h2 className="font-medium">{name}</h2>
        <p className="text-muted-foreground">{detail}</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </section>
  )
}

function OverlayEntrancesStage() {
  return (
    <div className="flex flex-col gap-6">
      <Rule
        name="Popups grow from their trigger"
        detail="Scale from 0.96 and fade, 150 on the even curve; out in 100. Origin at the trigger. Every popup that opens from a trigger: Popover, Hover Card, Tooltip, Select, Combobox, the pickers, Context Menu, Popup and Navigation Menu. Menus keep the Genie."
      >
        <OverlayPopover />
        <OverlayHoverCard />
        <OverlayTooltip />
        <OverlaySelect />
      </Rule>
      <Rule name="Dialog opens in 150" detail="Dialog and Alert Dialog fade and grow in over 150 and leave in 100.">
        <OverlayDialog />
      </Rule>
      <Rule
        name="Toasts pour out of the corner"
        detail="A small Genie out of the bottom right corner on two springs, settled by about 250, no overshoot; the stack peels on the same spring. Timed out or closed, a toast slides back out to the right, 300 on the even curve, fading over the last 150; a swiped one keeps going the way it was swiped."
      >
        <OverlayToasts />
      </Rule>
      <p className="text-sm text-muted-foreground">Reduced motion: every one of them only fades.</p>
    </div>
  )
}

export { OverlayEntrancesStage }
