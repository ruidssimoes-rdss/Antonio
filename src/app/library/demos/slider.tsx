"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

import { Row } from "./row"

function SliderDemo() {
  const [value, setValue] = React.useState([0.3, 0.7])

  return (
    <>
    <Row label="Default">
      <div className="w-full max-w-sm">
        <Slider defaultValue={50} max={100} step={1} aria-label="Volume" />
      </div>
    </Row>
    <Row label="Range">
      <div className="w-full max-w-sm">
        <Slider defaultValue={[25, 50]} max={100} step={5} aria-label="Range" />
      </div>
    </Row>
    <Row label="Multiple thumbs">
      <div className="w-full max-w-sm">
        <Slider
          defaultValue={[10, 20, 70]}
          max={100}
          step={10}
          aria-label="Stops"
        />
      </div>
    </Row>
    <Row label="Controlled">
      <div className="grid w-full max-w-sm gap-3">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="slider-control-hover">
            neutral/control-hover opacity
          </Label>
          <span className="text-sm text-muted-foreground">
            {value.join(", ")}
          </span>
        </div>
        <Slider
          id="slider-control-hover"
          value={value}
          onValueChange={(next) => setValue(next as number[])}
          min={0}
          max={1}
          step={0.1}
        />
      </div>
    </Row>
    <Row label="Vertical">
      <div className="flex items-center gap-6">
        <Slider
          defaultValue={[50]}
          max={100}
          step={1}
          orientation="vertical"
          className="h-40"
          aria-label="Day"
        />
        <Slider
          defaultValue={[25]}
          max={100}
          step={1}
          orientation="vertical"
          className="h-40"
          aria-label="Night"
        />
      </div>
    </Row>
    <Row label="Disabled">
      <div className="w-full max-w-sm">
        <Slider defaultValue={[50]} max={100} step={1} disabled aria-label="Disabled" />
      </div>
    </Row>
    </>
  )
}

export { SliderDemo }
