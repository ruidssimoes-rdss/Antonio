"use client"

import * as React from "react"

import { AsteriskIcon, BarChartIcon, CalendarIcon, CircleHelpIcon, HomeIcon, PlayIcon, SchoolIcon, SettingsIcon, UsersIcon, WalletIcon, BookOpenIcon } from "@/components/icons"
import type { IconComponent } from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { NavItem, NavList } from "@/components/ui/nav-item"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { Tour, type TourStep } from "@/components/ui/tour"

import { Row } from "./row"

const nav: [string, IconComponent][] = [
  ["Overview", HomeIcon],
  ["Bookings", BookOpenIcon],
  ["Calendar", CalendarIcon],
  ["Schools", SchoolIcon],
  ["Instructors", UsersIcon],
  ["Payouts", WalletIcon],
  ["Reports", BarChartIcon],
]

const bookings = [
  { id: "MR-2041", student: "Marta Silva", when: "Mon 30 Nov, 09:00" },
  { id: "MR-2043", student: "Leonor Santos", when: "Tue 1 Dec, 08:30" },
  { id: "MR-2054", student: "Tomás Amaro", when: "Sun 6 Dec, 12:30" },
]

// A target inside one demo's box, found when its step shows: the first
// match that is on screen (the strip has a wide Search and a narrow one).
function within(box: string, selector: string, text?: string) {
  return () => {
    const found = Array.from(document.getElementById(box)?.querySelectorAll(selector) ?? [])
    return found.find((each) => each.getClientRects().length > 0 && (!text || each.textContent?.trim() === text)) ?? null
  }
}

// Maré's back office with Help at the strip's end, in the Strip demos' box.
function Shell({
  box,
  onHelp,
  children,
}: {
  box: string
  onHelp: () => void
  children?: React.ReactNode
}) {
  const [current, setCurrent] = React.useState("Bookings")
  const row = (label: string, icon?: IconComponent): AppShellNavItem => ({
    label,
    icon,
    count: label === "Bookings" ? "104" : undefined,
    active: label === current,
    onSelect: () => setCurrent(label),
  })
  return (
    <div id={box} className="h-140 w-224 max-w-full overflow-hidden rounded-lg border md:in-data-[stage-width=wide]:h-225 md:in-data-[stage-width=wide]:w-360">
      <AppShell
        id="mare-tour-demo"
        brand={{ name: "Maré", logo: <AsteriskIcon /> }}
        nav={nav.map(([label, icon]) => row(label, icon))}
        settings={row("Settings", SettingsIcon)}
        contentAlign="top"
        phoneLayout={{ layout: "dock" }}
        stripEnd={
          <Button variant="ghost" size="icon" aria-label="Help" data-tour="help" onClick={onHelp}>
            <CircleHelpIcon />
          </Button>
        }
        header={
          <PageHeader look="toprow">
            <PageHeaderActions primary={{ label: "New booking" }} />
          </PageHeader>
        }
      >
        <div className="flex flex-col gap-6">
          <NavList aria-label="Bookings this week">
            {bookings.map((each) => (
              <NavItem key={each.id} render={<button type="button" />} className="h-auto min-h-7 py-1.5 text-left">
                <span className="min-w-0">{each.student}</span>
                <span className="ml-auto shrink-0 text-muted-foreground">{each.when}</span>
              </NavItem>
            ))}
          </NavList>
          {children}
        </div>
      </AppShell>
    </div>
  )
}

// Five steps: a welcome, then the sidebar, Search, the page's action and Help.
function FiveSteps() {
  const box = React.useId()
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const start = () => {
    setStep(0)
    setOpen(true)
  }
  const steps: TourStep[] = [
    {
      eyebrow: "Welcome",
      title: "Welcome to Maré",
      body: "A quick look round the back office: five stops, under a minute. You can leave at any point and come back from Help.",
      nextLabel: "Show me around",
    },
    {
      target: within(box, '[data-slot="app-shell-sidebar"]'),
      side: "right",
      align: "start",
      title: "Everything lives here",
      body: (
        <p>
          Bookings, the calendar, schools and payouts. Fold it with <Kbd>⌘</Kbd> <Kbd>B</Kbd> when you need the room.
        </p>
      ),
    },
    {
      target: within(box, '[data-slot="app-shell-search"], [data-slot="app-shell-strip"] button[aria-label="Search"]'),
      side: "bottom",
      title: "Find anything",
      body: (
        <p>
          Search bookings, students and pages from any screen. Press <Kbd>⌘</Kbd> <Kbd>K</Kbd>.
        </p>
      ),
    },
    {
      target: within(box, "button", "New booking"),
      side: "bottom",
      align: "end",
      title: "Add a booking",
      body: (
        <ul>
          <li>Pick the school and the lesson.</li>
          <li>Choose a free slot.</li>
          <li>Send the confirmation.</li>
        </ul>
      ),
    },
    {
      target: within(box, '[data-tour="help"]'),
      side: "bottom",
      align: "end",
      title: "Help is always here",
      body: "Open the guide, see the keyboard shortcuts or take this tour again.",
      nextLabel: "Start booking",
    },
  ]
  return (
    <Row label="Five steps over App Shell">
      <div className="flex w-full flex-col items-center gap-4">
        <Button variant="outline" onClick={start} data-tour-start="">
          <PlayIcon data-icon="inline-start" />
          Start the tour
        </Button>
        <Shell box={box} onHelp={start} />
      </div>
      <Tour steps={steps} open={open} onOpenChange={setOpen} step={step} onStepChange={setStep} />
    </Row>
  )
}

// A long body, and a target that is not on the page: that step is centred.
function LongAndMissing() {
  const [open, setOpen] = React.useState(false)
  const button = React.useRef<HTMLButtonElement>(null)
  const steps: TourStep[] = [
    {
      target: button,
      side: "right",
      title: "Weather holds",
      body: (
        <>
          <p>
            When the forecast turns, a school can hold the morning or afternoon slots. Everyone booked into a held slot
            gets a message straight away, with the option to move to the next free slot at the same school or to take a
            full refund.
          </p>
          <p>
            Holds lift on their own at the end of the day unless the school extends them. Instructors keep their pay for
            a held slot, and the slot shows in amber on the calendar until it is lifted or the lesson is moved.
          </p>
          <ul>
            <li>Hold one slot, a morning or a whole day.</li>
            <li>See who is affected before you confirm.</li>
            <li>Undo a hold within ten minutes.</li>
          </ul>
        </>
      ),
    },
    {
      target: "#a-report-that-is-not-here",
      side: "bottom",
      title: "Reports",
      body: "This step points at a part of the screen that is not there, so it shows in the middle instead.",
    },
  ]
  return (
    <Row label="A long body and a missing target">
      <Button ref={button} variant="outline" onClick={() => setOpen(true)}>
        Start
      </Button>
      <Tour steps={steps} open={open} onOpenChange={setOpen} />
    </Row>
  )
}

function TourDemo() {
  return (
    <>
      <FiveSteps />
      <LongAndMissing />
    </>
  )
}

export { TourDemo }
