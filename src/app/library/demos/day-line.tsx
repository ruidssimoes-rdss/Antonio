"use client"

import * as React from "react"

import { Person } from "@/components/school"
import { DayLine } from "@/components/ui/day-line"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

const tide = [
  { at: "06:00", level: 0.82 },
  { at: "13:32", level: 0.12 },
  { at: "20:00", level: 0.9 },
]
const lessons = [
  { at: "09:00", who: "Sofia Nunes" },
  { at: "11:30", who: "Matilde Teixeira" },
  { at: "16:00", who: "Francisco Almeida" },
]

function DayLineDemo() {
  const [picked, setPicked] = React.useState(lessons[0])
  return (
    <>
      <Row label="With people">
        <div className="flex w-full max-w-170 flex-col items-center gap-6">
          <DayLine label="Tide at Baleal, low at 13:32" points={tide} now="09:45" marks={lessons.map((lesson) => ({ id: lesson.at, at: lesson.at, label: lesson.who, media: <Person name={lesson.who} />, onSelect: () => setPicked(lesson) }))} />
          <Text>
            {picked.at}, {picked.who}
          </Text>
        </div>
      </Row>
      <Row label="The line alone">
        <div className="w-full max-w-170">
          <DayLine label="How busy the beach gets, most at 15:00" points={[{ at: "07:00", level: 0.05 }, { at: "11:00", level: 0.7 }, { at: "13:00", level: 0.45 }, { at: "15:00", level: 0.95 }, { at: "19:00", level: 0.1 }]} />
        </div>
      </Row>
    </>
  )
}

export { DayLineDemo }
