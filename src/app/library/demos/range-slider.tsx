"use client"

import { RangeSlider } from "@/components/ui/range-slider"

import { Row } from "./row"

function RangeSliderDemo() {
  return (
    <>
      <Row label="Min and max values">
        <div className="w-80">
          <RangeSlider label="Lesson price" defaultValue={[20, 80]} format={(v) => `€${v}`} />
        </div>
      </Row>
      <Row label="Minimum gap of 2 hours">
        <div className="w-80">
          <RangeSlider label="Lesson hours" min={6} max={22} minGap={2} defaultValue={[9, 11]} format={(v) => `${v}:00`} />
        </div>
      </Row>
      <Row label="Step of 5">
        <div className="w-80">
          <RangeSlider label="Chance of rain" step={5} defaultValue={[30, 70]} format={(v) => `${v}%`} />
        </div>
      </Row>
      <Row label="Disabled">
        <div className="w-80">
          <RangeSlider label="Lesson price" defaultValue={[20, 80]} format={(v) => `€${v}`} disabled />
        </div>
      </Row>
    </>
  )
}

export { RangeSliderDemo }
