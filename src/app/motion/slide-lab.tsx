"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Row } from "@/app/library/demos/row"

import { SlideToConfirm } from "./slide-to-confirm"

// The Slide to Confirm study: the Slider's rubber spring on a thumb that
// confirms at the end of its track. Not in the kit: Hold to Confirm is the
// pick for confirming a risky action.
function SlideToConfirmStage() {
  const [round, setRound] = React.useState(0)
  const [cancelled, setCancelled] = React.useState(false)

  return (
    <>
      <Row label="Default">
        <SlideToConfirm key={`a${round}`} label="Slide to send the payouts" doneLabel="Payouts sent" />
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
