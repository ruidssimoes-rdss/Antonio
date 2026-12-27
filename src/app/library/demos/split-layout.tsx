"use client"

import * as React from "react"
import { cn } from "cn"

import { TodayBlock } from "@/components/blocks/today"
import { ActivityCalendar } from "@/components/ui/activity-calendar"
import { SplitLayout } from "@/components/ui/split-layout"

import { useDemoTheme } from "./demo-theme"
import { Row } from "./row"

function Box({ children }: { children: React.ReactNode }) {
  const { themeClass } = useDemoTheme()
  return (
    <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border md:in-data-[stage-width=wide]:h-225 md:in-data-[stage-width=wide]:w-360">
      <div className={cn("brand-sample h-full bg-background text-foreground", themeClass)}>{children}</div>
    </div>
  )
}

function SplitLayoutDemo() {
  return (
    <>
      <Row label="A Today, on the brand ground">
        <Box>
          <TodayBlock />
        </Box>
      </Row>
      <Row label="B Plain ground, 3:2, centred">
        <div className="flex h-96 w-224 max-w-full overflow-hidden rounded-lg border bg-sheet">
          <SplitLayout
            ground="plain"
            ratio="3:2"
            align="center"
            start={<p className="text-sm text-muted-foreground">Start, centred both ways</p>}
            end={<p className="text-sm text-muted-foreground">End, centred both ways</p>}
            foot={<p className="text-sm text-muted-foreground">A 44px foot</p>}
          />
        </div>
      </Row>
    </>
  )
}

// A year ending on 6 December 2026, fixed so the demo never moves.
function sampleDays() {
  const days: Record<string, number> = {}
  for (let at = 0; at < 371; at += 1) {
    const date = new Date(2026, 11, 6 - at)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    const wave = (Math.sin(at * 1.7) + Math.cos(at * 0.6)) * 2
    days[key] = Math.max(0, Math.round(wave))
  }
  return days
}

// "Thursday, 20 November · 2 sessions"
const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long" })
const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" })
function describeDay(key: string, level: number) {
  const [year, month, day] = key.split("-").map(Number)
  const date = new Date(year, month - 1, day)
  const sessions = level === 0 ? "No time in the water" : level === 1 ? "1 session" : `${level} sessions`
  return `${weekday.format(date)}, ${dayMonth.format(date)} · ${sessions}`
}

function ActivityCalendarDemo() {
  const days = React.useMemo(() => sampleDays(), [])
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <>
      <Row label="A A year, left to right">
        <ActivityCalendar days={days} today="2026-12-06" weeks={53} describe={describeDay} />
      </Row>
      <Row label="B A quarter, 16px cells">
        <ActivityCalendar days={days} today="2026-12-06" from="2026-10-01" until="2026-12-31" cellSize={16} describe={describeDay} />
      </Row>
      <Row label="C First day, empty">
        <ActivityCalendar days={{}} today="2026-12-06" weeks={26} empty="Your calendar starts today. Each day in the water fills a square." />
      </Row>
      <Row label="D On its side, fifteen weeks">
        <ActivityCalendar days={days} today="2026-12-06" orientation="vertical" />
      </Row>
      <Row label="E On its side, days you can point at">
        <div className="flex w-full flex-col items-center gap-6">
          <p className="text-sm font-medium">Sunday, 6 December</p>
          <ActivityCalendar
            days={days}
            today="2026-12-06"
            weeks={10}
            orientation="vertical"
            align="days"
            describe={describeDay}
            onDaySelect={setPicked}
          />
          <p className="text-sm text-muted-foreground">{picked ? `Opened ${describeDay(picked, days[picked] ?? 0).split(" · ")[0]}` : "Click a day, or Tab in and press Enter"}</p>
        </div>
      </Row>
      <Row label="F Today in dither">
        <ActivityCalendar days={days} today="2026-12-06" from="2026-10-01" until="2026-12-31" cellSize={16} todayLook="dither" describe={describeDay} />
      </Row>
    </>
  )
}

export { ActivityCalendarDemo, SplitLayoutDemo }
