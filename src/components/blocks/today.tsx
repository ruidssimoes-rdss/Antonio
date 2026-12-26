"use client"

import * as React from "react"

import { ArrowRightIcon, AsteriskIcon, BookOpenIcon, ChevronRightIcon, HomeIcon, SettingsIcon, WavesIcon } from "@/components/icons"
import { ActivityCalendar } from "@/components/ui/activity-calendar"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HalftoneField } from "@/components/ui/halftone-field"
import { PageGrid } from "@/components/ui/page-grid"
import { PageStrip, type PagedPage } from "@/components/ui/page-strip"
import { PagedReaderGridButton } from "@/components/ui/paged-reader"
import { SplitLayout } from "@/components/ui/split-layout"
import { Text } from "@/components/ui/text"

// Today: a learner's first page, on Split Layout. Start, the days spent in
// the water as an Activity Calendar under today's date, centred both ways
// on its day columns; each day names its sessions on hover, focus or tap.
// End, a picture with the greeting on it, the lesson to pick up, the pages
// folded for later and what comes next. The foot is the level: its name,
// the units as a Page Strip, the next level. The grid button in the top
// strip swaps the two cards for every unit of the level as covers (Page
// Grid's cover look), on the same frame and foot. On a phone the cards
// stack with the lesson first. First day: the calendar is empty and says
// so, and the end card offers the first lesson.

type Unit = PagedPage & { pages: number; read?: number }

const units: Unit[] = [
  { id: "1.1", title: "Water safety", pages: 18, done: true },
  { id: "1.2", title: "Your board and leash", pages: 14, done: true },
  { id: "1.3", title: "Reading the waves", pages: 22, read: 9, marked: true },
  { id: "1.4", title: "Paddling out", pages: 16 },
  { id: "1.5", title: "The pop-up", pages: 20, marked: true },
  { id: "1.6", title: "Riding white water", pages: 24 },
  { id: "1.7", title: "Falling well", pages: 12 },
  { id: "1.8", title: "Turning around", pages: 15 },
  { id: "1.9", title: "Catching a green wave", pages: 26 },
  { id: "1.10", title: "Right of way in the line-up", pages: 18 },
  { id: "1.11", title: "Tides, wind and swell", pages: 21 },
  { id: "1.12", title: "Level 1 water check", pages: 10 },
]

// The calendar's days: fixed, so the block reads the same on every visit.
const today = "2026-12-06"
const days: Record<string, number> = Object.fromEntries(
  Array.from({ length: 105 }, (_, at) => {
    const date = new Date(2026, 11, 6 - at)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    // A steady scatter: more days in the water lately, a gap in late October.
    const noise = (at * 37 + ((at * at) % 11) * 5) % 13
    const gap = at > 38 && at < 50
    return [key, at < 3 ? [4, 3, 0][at] : gap || noise > 7 ? 0 : (noise % 4) + 1]
  })
)

// A day's line for the calendar's tooltip: "Thursday, 20 November · 2 sessions".
const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long" })
const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" })
function describeDay(key: string, level: number) {
  const [year, month, day] = key.split("-").map(Number)
  const date = new Date(year, month - 1, day)
  const sessions = level === 0 ? "No time in the water" : level === 1 ? "1 session" : `${level} sessions`
  return `${weekday.format(date)}, ${dayMonth.format(date)} · ${sessions}`
}

const nav: AppShellNavItem[] = [
  { label: "Today", icon: HomeIcon, active: true },
  { label: "Lessons", icon: BookOpenIcon },
  { label: "Sessions", icon: WavesIcon },
]

function Now({ first }: { first: boolean }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Now</CardTitle>
        <CardDescription>{first ? "Unit 1.1 · page 1" : "Unit 1.3 · page 9"}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <Text variant="strong">{first ? "Water safety" : "Sets and lulls"}</Text>
          <Text>{first ? "6 sections and a short check · about 25 minutes" : "Reading the waves · 2 of 6 sections read"}</Text>
        </div>
        <Button className="w-full">
          {first ? "Start unit 1.1" : "Open on page 9"}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </CardContent>
    </Card>
  )
}

function Folded() {
  const rows = [
    { title: "Where the peak breaks", page: 6 },
    { title: "Counting a set", page: 11 },
  ]
  return (
    <Card>
      <CardHeader>
        <CardTitle>Folded pages</CardTitle>
        <CardDescription>2 pages</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row.page} className="flex items-center justify-between gap-3">
            <Text variant="strong">{row.title}</Text>
            <Text variant="quiet" className="whitespace-nowrap">p. {row.page}</Text>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

// `state` when given ("today", "first-day" or "all"); the grid button and a
// cover move it on and tell onStateChange.
function TodayBlock({ state, onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const [own, setOwn] = React.useState("today")
  const shown = state ?? own
  const show = (next: string) => {
    setOwn(next)
    onStateChange?.(next)
  }
  const first = shown === "first-day"
  const all = shown === "all"
  const [unit, setUnit] = React.useState("1.3")

  const calendar = (
    <div className="flex w-full flex-col items-center gap-10">
      <Text variant="strong">Sunday, 6 December</Text>
      <ActivityCalendar
        days={first ? {} : days}
        today={today}
        orientation="vertical"
        align="days"
        describe={describeDay}
        empty="Your calendar starts today. Each day in the water fills a square."
        labels={{ summary: "{count} days in the water in the last {weeks} weeks" }}
      />
    </div>
  )

  const lesson = (
    <div className="flex w-full flex-col gap-6">
      <div className="relative h-56 overflow-hidden">
        <HalftoneField seed="mare-today" className="absolute inset-0" />
        <Card look="paper" size="sm" className="absolute right-3 bottom-3 left-3 max-w-80">
          <CardHeader>
            <CardTitle>Hello, Inês.</CardTitle>
            <CardDescription>
              {first ? "Welcome to Maré. Start with the first unit." : "12 days in the water since 13 April. Today is day 3 in a row."}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
      <Now first={first} />
      {!first && <Folded />}
      <Text variant="small">{first ? "The Level 1 water check is unit 1.12." : "Next: unit 1.4, Paddling out. The Level 1 water check is unit 1.12."}</Text>
    </div>
  )

  const grid = (
    <div className="flex min-h-0 flex-1 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Text variant="strong">Level 1 · Beginner</Text>
        <Text>12 units, each with a short check · 2 passed</Text>
      </div>
      <PageGrid
        look="cover"
        pages={units}
        page={unit}
        onPageChange={(id) => {
          setUnit(id)
          show("today")
        }}
        renderMeta={(id) => {
          const each = units.find((one) => one.id === id)!
          return `${each.id} · ${each.pages} pages`
        }}
        renderStatus={(id) => {
          const each = units.find((one) => one.id === id)!
          if (each.done) return "Passed"
          if (each.read) return `Now · page ${each.read}`
          return "Not started"
        }}
        labels={{ grid: "Level 1 units", thumb: "Unit {title}" }}
      />
    </div>
  )

  return (
    <AppShell
      id="today"
      look="list"
      list={{ icons: true }}
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      contentAlign="fill"
      stripActions={<PagedReaderGridButton label="All units" pressed={all} onPressedChange={(pressed) => show(pressed ? "all" : first ? "first-day" : "today")} />}
    >
      <SplitLayout
        align={all ? "top" : { start: "center" }}
        stackOrder="end-first"
        labels={all ? { start: "All units" } : { start: "Days in the water", end: "Your next lesson" }}
        footLabel="Level 1"
        start={all ? grid : calendar}
        end={all ? undefined : lesson}
        foot={
          <div className="flex w-full flex-wrap items-center gap-3">
            <div className="flex min-w-min flex-1">
              <Text variant="strong">
                Level 1<span className="max-sm:hidden"> · Beginner</span>
              </Text>
            </div>
            <div className="flex items-center gap-3">
              <Text className="max-md:hidden">Unit 3 of 12 · 2 passed</Text>
              <PageStrip pages={units} page={unit} />
            </div>
            <div className="flex flex-1 justify-end">
              <Button variant="ghost">
                Level 2<span className="max-sm:hidden"> · Improver</span>
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        }
      />
    </AppShell>
  )
}

export { TodayBlock }
