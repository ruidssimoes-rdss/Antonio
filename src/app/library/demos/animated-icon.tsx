"use client"

import * as React from "react"

import { AnimatedCopyCheck, AnimatedIcon, type AnimatedIconName } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"

import { Row } from "./row"

const icons: { name: AnimatedIconName; label: string }[] = [
  { name: "library", label: "Library" },
  { name: "layers", label: "Foundations" },
  { name: "motion-path", label: "Motion" },
  { name: "layout-bento", label: "Blocks" },
]

// The result swap in a Copy Button's own button: the tick draws in.
function CopyDone() {
  const [done, setDone] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Copy booking code"
      className="text-muted-foreground hover:text-foreground"
      onClick={() => {
        void navigator.clipboard?.writeText("MR-4820").catch(() => {})
        setDone(true)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setDone(false), 1500)
      }}
    >
      <AnimatedCopyCheck done={done} />
    </Button>
  )
}

function AnimatedIconDemo() {
  return (
    <>
      <Row label="Hover or focus a button">
        {icons.map(({ name, label }) => (
          <Button key={name} variant="ghost">
            <AnimatedIcon name={name} data-icon="inline-start" />
            {label}
          </Button>
        ))}
      </Row>
      <Row label="At 28px">
        {icons.map(({ name, label }) => (
          <Button key={name} variant="ghost" size="icon-lg" aria-label={label} className="size-11">
            <AnimatedIcon name={name} className="size-7" />
          </Button>
        ))}
      </Row>
      <Row label="Result swap">
        <CopyDone />
      </Row>
    </>
  )
}

export { AnimatedIconDemo }
