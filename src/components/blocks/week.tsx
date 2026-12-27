"use client"

import * as React from "react"

import { ChevronLeftIcon, ChevronRightIcon, PlusIcon } from "@/components/icons"
import { PersonName, school } from "@/components/school"
import { AppShell, AppShellFigure } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { DiffValue } from "@/components/ui/diff"
import { Schedule, type ScheduleBand, type ScheduleEvent } from "@/components/ui/schedule"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Text } from "@/components/ui/text"

// Week: a school's lessons in the App Shell (List), on a Schedule. The wind
// on Thursday shades the hours it takes, the lessons it moved are struck
// through where they were and outlined where they went, and the one still to
// be agreed is dashed. Everything else stays quiet. A lesson opens in the
// column beside the week. On a phone it is one day at a time, with the days
// along the top. On a phone the week stands on the picture in one figure. The stage's states: the week, one day, and a lesson open.

type WeekState = "week" | "day" | "open"

const thisWeek = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"]
const nextWeek = ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12"]
const weeks = [
  { label: "30 Nov to 5 Dec", days: thisWeek },
  { label: "7 to 12 Dec", days: nextWeek },
]

type Lesson = ScheduleEvent & { teacher: string; school: string; was?: string }

const lessons: Lesson[] = [
  { id: "l1", date: "2026-11-30", start: "09:00", end: "11:00", title: "Beginner group", detail: "6, Miguel", teacher: "Miguel Costa", school: "Ericeira" },
  { id: "l2", date: "2026-11-30", start: "14:00", end: "15:30", title: "Tomás Amaro", detail: "Private, Ana", teacher: "Ana Vieira", school: "Carcavelos" },
  { id: "l3", date: "2026-12-01", start: "09:00", end: "10:30", title: "Marta Silva", detail: "Beginner, Miguel", teacher: "Miguel Costa", school: "Ericeira" },
  { id: "l4", date: "2026-12-01", start: "11:00", end: "12:30", title: "Duarte Pereira", detail: "Improver, Ana", teacher: "Ana Vieira", school: "Carcavelos" },
  { id: "l5", date: "2026-12-01", start: "15:00", end: "17:00", title: "Improver group", detail: "4, Vasco", teacher: "Vasco Reis", school: "Peniche" },
  { id: "l6", date: "2026-12-02", start: "09:00", end: "10:30", title: "Sofia Nunes", detail: "Private, Miguel", teacher: "Miguel Costa", school: "Costa da Caparica" },
  { id: "l7", date: "2026-12-02", start: "11:30", end: "13:00", title: "Matilde Teixeira", detail: "Improver, Ana", teacher: "Ana Vieira", school: "Ericeira" },
  { id: "l8", date: "2026-12-02", start: "16:00", end: "18:00", title: "Francisco Almeida", detail: "Group of 8, Miguel", teacher: "Miguel Costa", school: "Peniche" },
  { id: "l9", date: "2026-12-03", start: "08:30", end: "10:00", title: "Beatriz Carvalho", detail: "Beginner, Vasco", teacher: "Vasco Reis", school: "Ericeira" },
  { id: "m1", date: "2026-12-03", start: "10:00", end: "12:00", title: "Beginner group", detail: "To Friday 10:00", state: "moved", teacher: "Miguel Costa", school: "Ericeira" },
  { id: "m2", date: "2026-12-03", start: "12:30", end: "13:45", title: "Henrique Gomes", detail: "To Friday 13:00", state: "moved", teacher: "Ana Vieira", school: "Ericeira" },
  { id: "m3", date: "2026-12-03", start: "14:00", end: "15:00", title: "Improver pair", detail: "To Friday 15:00", state: "moved", teacher: "Ana Vieira", school: "Ericeira" },
  { id: "m4", date: "2026-12-03", start: "15:00", end: "16:00", title: "Leonor Santos", detail: "Saturday 11:00?", state: "moved", teacher: "Ana Vieira", school: "Ericeira" },
  { id: "n1", date: "2026-12-04", start: "10:00", end: "12:00", title: "Beginner group", detail: "5, Miguel", state: "new", teacher: "Miguel Costa", school: "Ericeira", was: "Thursday 10:00" },
  { id: "n2", date: "2026-12-04", start: "13:00", end: "14:15", title: "Henrique Gomes", detail: "Private, Ana", state: "new", teacher: "Ana Vieira", school: "Ericeira", was: "Thursday 12:30" },
  { id: "n3", date: "2026-12-04", start: "15:00", end: "16:00", title: "Improver pair", detail: "2, Ana", state: "new", teacher: "Ana Vieira", school: "Ericeira", was: "Thursday 14:00" },
  { id: "l10", date: "2026-12-05", start: "09:00", end: "10:30", title: "Beginner group", detail: "8, Vasco", teacher: "Vasco Reis", school: "Ericeira" },
  { id: "n4", date: "2026-12-05", start: "11:00", end: "12:00", title: "Leonor Santos", detail: "Waiting for a yes", state: "waiting", teacher: "Ana Vieira", school: "Ericeira", was: "Thursday 15:00" },
  { id: "l11", date: "2026-12-08", start: "09:00", end: "10:30", title: "Joana Reis", detail: "Private, Ana", teacher: "Ana Vieira", school: "Ericeira" },
  { id: "l12", date: "2026-12-10", start: "10:00", end: "12:00", title: "Beginner group", detail: "7, Miguel", teacher: "Miguel Costa", school: "Peniche" },
  { id: "l13", date: "2026-12-12", start: "09:00", end: "11:00", title: "Improver group", detail: "5, Vasco", teacher: "Vasco Reis", school: "Ericeira" },
]

const bands: ScheduleBand[] = [{ date: "2026-12-03", start: "10:00", end: "16:00", label: "Wind, 38 km/h" }]

const longDay = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
const dayName = (date: string) => longDay.format(new Date(`${date}T00:00:00Z`))

function Screen({ state }: { state: WeekState }) {
  const [week, setWeek] = React.useState(0)
  const [view, setView] = React.useState<"week" | "day">(state === "day" ? "day" : "week")
  const [openId, setOpenId] = React.useState<string | null>(state === "open" ? "n1" : null)
  const open = lessons.find(({ id }) => id === openId)
  // The day on screen where one shows at a time; an open lesson brings its own.
  const [day, setDay] = React.useState(open?.date ?? "2026-12-02")
  const { label, days } = weeks[week]

  const inWeek = lessons.filter(({ date, state: how }) => days.includes(date) && how !== "moved")
  const count = inWeek.length
  const moved = inWeek.filter(({ was }) => was).length

  const pick = (event: ScheduleEvent) => {
    setOpenId(event.id === openId ? null : event.id)
    setDay(event.date)
  }

  return (
    <AppShell
      id="mare-week"
      {...school("Calendar")}
      stage={{
        ...school("Calendar").stage,
        children: open ? (
          <AppShellFigure value={open.start} detail={`${dayName(open.date)}, ${open.school}`} />
        ) : (
          <AppShellFigure value={view === "day" ? dayName(day).split(" ")[0] : `${count} lessons`} detail={view === "day" ? dayName(day).split(" ").slice(1).join(" ") : moved ? `${label}, ${moved} moved by the wind` : label} />
        ),
      }}
      contentAlign="fill"
      stripActions={
        <>
          <Text variant="muted" className={open ? "@max-6xl/app-shell:hidden" : "@max-2xl/app-shell:hidden"}>
            {label}
          </Text>
          <Button size="icon" variant="ghost" aria-label="Previous week" disabled={week === 0} onClick={() => setWeek(0)}>
            <ChevronLeftIcon />
          </Button>
          <Button size="icon" variant="ghost" aria-label="Next week" disabled={week === 1} onClick={() => setWeek(1)}>
            <ChevronRightIcon />
          </Button>
          <SegmentedControl
            aria-label="View"
            value={view}
            onValueChange={(value) => {
              if (value === "week" || value === "day") setView(value)
            }}
            className={open ? "@max-6xl/app-shell:hidden" : "@max-2xl/app-shell:hidden"}
          >
            <SegmentedControlItem value="week">Week</SegmentedControlItem>
            <SegmentedControlItem value="day">Day</SegmentedControlItem>
          </SegmentedControl>
          <Button>New booking</Button>
        </>
      }
      phoneLayout={{ action: { label: "New booking", icon: PlusIcon, onClick: () => {} } }}
      panel={
        open && {
          open: true,
          onOpenChange: (next) => !next && setOpenId(null),
          title: open.title,
          description: `${dayName(open.date)}, ${open.start} to ${open.end}`,
          children: (
            <div className="flex flex-col gap-6">
              <DescriptionList>
                {open.was && (
                  <DescriptionItem>
                    <DescriptionTerm>Moved</DescriptionTerm>
                    <DescriptionDetails>
                      <DiffValue from={open.was} to={`${dayName(open.date).split(" ")[0]} ${open.start}`} />
                    </DescriptionDetails>
                  </DescriptionItem>
                )}
                <DescriptionItem>
                  <DescriptionTerm>Instructor</DescriptionTerm>
                  <DescriptionDetails>
                    <PersonName name={open.teacher} />
                  </DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>School</DescriptionTerm>
                  <DescriptionDetails>{open.school}</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
              <Button variant="outline" className="self-start">
                Change the time
              </Button>
            </div>
          ),
        }
      }
    >
      <Schedule days={days} events={lessons} bands={bands} today="2026-12-02" now="09:48" view={view} day={day} onDayChange={setDay} onEventSelect={pick} />
    </AppShell>
  )
}

// A change of state starts the screen again, so each state opens as itself.
function WeekBlock({ state = "week" }: { state?: WeekState }) {
  return <Screen key={state} state={state} />
}

export { WeekBlock }
