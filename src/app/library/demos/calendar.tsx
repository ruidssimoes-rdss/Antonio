"use client"

import { useState, useSyncExternalStore } from "react"
import type { DateRange } from "react-day-picker"

import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/components/ui/card"

import { MonthCardsExample } from "./relatives"
import { Row } from "./row"

const december = new Date(2026, 11, 1)
const tagDay = new Date(2026, 11, 4)

// The first calendar shows today. The page is built ahead of time, so the
// server's markup shows a fixed day in the stage's December and the browser
// moves it to today once it runs: every calendar is in the first paint at
// its full size, and only the first one's month can change.
const subscribe = () => () => {}
const startOfToday = () => {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
}
const builtToday = new Date(2026, 11, 2).getTime()

// A day in today's month that is not today, so both marks show side by side.
function otherDay(today: Date) {
  const later = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3)
  return later.getMonth() === today.getMonth()
    ? later
    : new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3)
}

function CalendarDemo() {
  const todayTime = useSyncExternalStore(subscribe, startOfToday, () => builtToday)
  const [date, setDate] = useState<Date | undefined>(tagDay)
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 10, 30),
    to: tagDay,
  })
  const [review, setReview] = useState<Date | undefined>()
  // null until a day is picked, so today is read in the browser only.
  const [lesson, setLesson] = useState<Date | undefined | null>(null)

  const today = new Date(todayTime)

  return (
    <>
    <Row label="Today in cobalt, a lesson day picked">
      <Card className="w-fit p-0">
        <CardContent className="p-0">
          <Calendar
            today={today}
            mode="single"
            defaultMonth={today}
            selected={lesson === null ? otherDay(today) : lesson}
            onSelect={setLesson}
          />
        </CardContent>
      </Card>
    </Row>
    <Row label="Single date, tag due Fri 4 Dec">
      <Card className="w-fit p-0">
        <CardContent className="p-0">
          <Calendar
            today={today}
            mode="single"
            defaultMonth={december}
            selected={date}
            onSelect={setDate}
          />
        </CardContent>
      </Card>
    </Row>
    <Row label="Range, release week">
      <Card className="w-fit p-0">
        <CardContent className="p-0">
          <Calendar
            today={today}
            mode="range"
            defaultMonth={range?.from}
            selected={range}
            onSelect={setRange}
          />
        </CardContent>
      </Card>
    </Row>
    <Row label="Disabled days, no weekend reviews">
      <Card className="w-fit p-0">
        <CardContent className="p-0">
          <Calendar
            today={today}
            mode="single"
            defaultMonth={december}
            selected={review}
            onSelect={setReview}
            disabled={{ dayOfWeek: [0, 6] }}
          />
        </CardContent>
      </Card>
    </Row>
      <MonthCardsExample />
    </>
  )
}

export { CalendarDemo }
