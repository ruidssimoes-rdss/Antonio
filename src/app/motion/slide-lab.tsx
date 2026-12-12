"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Row } from "@/app/library/demos/row"

import { SlideToConfirm } from "./slide-to-confirm"
import { useReplay } from "./stage"
import { path, playDrag } from "./stages"

// The Slide to Confirm study: the Slider's rubber spring on a thumb that
// confirms at the end of its track. Not in the kit: Hold to Confirm is the
// pick for confirming a risky action.
function SlideToConfirmStage() {
  const [round, setRound] = React.useState(0)
  const [cancelled, setCancelled] = React.useState(false)
  const first = React.useRef<HTMLDivElement>(null)

  // Replay resets every row, then a pointer drags the Default thumb to the
  // end of its track: the fill follows and it confirms.
  useReplay(() => {
    setRound((n) => n + 1)
    setCancelled(false)
    let stop = () => {}
    const timer = window.setTimeout(() => {
      const thumb = first.current?.querySelector("[role=slider]")
      const track = first.current?.querySelector("[data-slot=slide-to-confirm]")
      if (!thumb || !track || !thumb.checkVisibility()) return
      const a = thumb.getBoundingClientRect()
      const t = track.getBoundingClientRect()
      const from = { x: a.left + a.width / 2, y: a.top + a.height / 2 }
      stop = playDrag(thumb, [from, ...path(from, { x: t.right - a.width / 2, y: from.y }, 16)], 24)
    }, 300)
    return () => {
      window.clearTimeout(timer)
      stop()
    }
  })

  return (
    <>
      <Row label="Default">
        <div ref={first}>
          <SlideToConfirm key={`a${round}`} label="Slide to send the payouts" doneLabel="Payouts sent" />
        </div>
      </Row>
      <Row label="Danger">
        <div className="flex flex-col gap-2">
          <SlideToConfirm
            key={`b${round}`}
            tone="danger"
            label="Slide to cancel the lesson"
            doneLabel="Lesson cancelled"
            onConfirm={() => setCancelled(true)}
          />
          <p className="h-4 text-xs text-muted-foreground">
            {cancelled ? "Beginner, Ericeira, Sat 5 Dec at 9:00 is cancelled. 6 students told." : ""}
          </p>
        </div>
      </Row>
      <Row label="Disabled">
        <SlideToConfirm label="Slide to refund the booking" doneLabel="Refunded" disabled />
      </Row>
      <Button
        variant="ghost"
        onClick={() => {
          setRound((n) => n + 1)
          setCancelled(false)
        }}
      >
        Reset
      </Button>
    </>
  )
}

export { SlideToConfirmStage }
