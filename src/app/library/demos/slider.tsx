"use client"

import { Slider } from "@/components/ui/slider"

import { Row } from "./row"

const sizes = [
  { value: 0, label: "XS" },
  { value: 25, label: "S" },
  { value: 50, label: "M" },
  { value: 75, label: "L" },
  { value: 100, label: "XL" },
]

function SliderDemo() {
  return (
    <>
      <Row label="Default">
        <div className="w-80">
          <Slider label="Alert volume" defaultValue={64} />
        </div>
      </Row>
      <Row label="Marks">
        <div className="w-80">
          <Slider label="Wetsuit size" marks={sizes} defaultValue={50} />
        </div>
      </Row>
      <Row label="At the end">
        <div className="w-80">
          <Slider label="Lesson places filled" defaultValue={100} />
        </div>
      </Row>
      <Row label="Range">
        <div className="w-80">
          <Slider label="Lesson price" defaultValue={[20, 80]} />
        </div>
      </Row>
      <Row label="Disabled">
        <div className="w-80">
          <Slider label="Alert volume" defaultValue={40} disabled />
        </div>
      </Row>
      <Row label="Vertical">
        <div className="flex h-40 items-center gap-6">
          <Slider defaultValue={50} orientation="vertical" aria-label="Swell, Ericeira" />
          <Slider defaultValue={25} orientation="vertical" aria-label="Swell, Peniche" />
        </div>
      </Row>
    </>
  )
}

export { SliderDemo }
