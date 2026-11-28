"use client"

import { useState } from "react"

import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"

import { Row } from "./row"

const values = [0, 25, 50, 75, 100]

function ProgressDemo() {
  const [value, setValue] = useState(50)

  return (
    <>
      <Row label="Values">
        <div className="flex w-full max-w-md flex-col gap-4">
          {values.map((v) => (
            <Progress key={v} value={v} aria-label={`${v} percent`} />
          ))}
        </div>
      </Row>
      <Row label="With a label and value">
        <Progress value={56} className="w-full max-w-md">
          <ProgressLabel>Maré 2.4</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Row>
      <Row label="Controlled">
        <div className="flex w-full max-w-md flex-col gap-4">
          <Progress value={value} aria-label="Bookings confirmed" />
          <Slider
            aria-label="Bookings confirmed"
            value={[value]}
            onValueChange={(next) => setValue(typeof next === "number" ? next : next[0])}
            min={0}
            max={100}
            step={1}
          />
        </div>
      </Row>
    </>
  )
}

export { ProgressDemo }
