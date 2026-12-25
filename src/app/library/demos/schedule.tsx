"use client"

import * as React from "react"

import { Schedule, type ScheduleEvent } from "@/components/ui/schedule"

import { Row } from "./row"

const days = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"]

const events: ScheduleEvent[] = [
  { id: "a", date: "2026-11-30", start: "09:00", end: "11:00", title: "Beginner group", detail: "6, Miguel" },
  { id: "b", date: "2026-12-01", start: "09:00", end: "10:30", title: "Marta Silva", detail: "Miguel" },
  { id: "c", date: "2026-12-01", start: "09:30", end: "11:00", title: "Duarte Pereira", detail: "Ana" },
  { id: "d", date: "2026-12-02", start: "11:30", end: "13:00", title: "Matilde Teixeira", detail: "Improver, Ana" },
  { id: "e", date: "2026-12-03", start: "10:00", end: "11:30", title: "Beginner group", detail: "To Friday 10:00", state: "moved" },
  { id: "f", date: "2026-12-04", start: "10:00", end: "11:30", title: "Beginner group", detail: "5, Miguel", state: "new" },
  { id: "g", date: "2026-12-04", start: "12:00", end: "13:00", title: "Leonor Santos", detail: "Waiting for a yes", state: "waiting" },
]

const bands = [{ date: "2026-12-03", start: "10:00", end: "13:00", label: "Wind, 38 km/h" }]

function ScheduleDemo() {
  return (
    <>
      <Row label="A week">
        <div className="h-120 w-224 max-w-full overflow-hidden rounded-lg border bg-background">
          <Schedule days={days} events={events} bands={bands} from={8} to={15} today="2026-12-02" now="09:48" onEventSelect={() => {}} />
        </div>
      </Row>
      <Row label="A day">
        <div className="h-120 w-90 max-w-full overflow-hidden rounded-lg border bg-background">
          <Schedule view="day" days={days} day="2026-12-04" events={events} bands={bands} from={8} to={15} today="2026-12-02" now="09:48" />
        </div>
      </Row>
    </>
  )
}

export { ScheduleDemo }
