"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { HoldToConfirm } from "@/components/ui/hold-to-confirm"
import { CheckIcon, Trash2Icon } from "@/components/icons"

import { Row } from "./row"

function HoldToConfirmDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <>
      <Row label="Danger: delete">
        <HoldToConfirm
          key={`a${round}`}
          tone="danger"
          aria-label="Hold to delete booking"
          doneLabel={
            <>
              <CheckIcon /> Booking deleted
            </>
          }
        >
          <Trash2Icon /> Hold to delete booking
        </HoldToConfirm>
      </Row>
      <Row label="Default, 2 seconds">
        <HoldToConfirm
          key={`b${round}`}
          duration={2000}
          aria-label="Hold to close Saturday's bookings"
          doneLabel={
            <>
              <CheckIcon /> Saturday closed
            </>
          }
        >
          Hold to close Saturday
        </HoldToConfirm>
      </Row>
      <Button variant="ghost" onClick={() => setRound((n) => n + 1)}>
        Reset
      </Button>
    </>
  )
}

export { HoldToConfirmDemo }
