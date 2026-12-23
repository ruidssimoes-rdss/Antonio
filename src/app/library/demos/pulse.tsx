"use client"

import * as React from "react"

import { Pulse, pulseLabels, pulseStates, type PulseState } from "@/components/ui/pulse"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { Row } from "./row"

// A turn with the Maré assistant: it listens, thinks, looks up the
// bookings, answers, and is done.
const turn: PulseState[] = ["listening", "thinking", "searching", "speaking", "done"]

function PulseDemo() {
  const [state, setState] = React.useState<PulseState>("thinking")
  const [step, setStep] = React.useState(0)
  React.useEffect(() => {
    const id = setInterval(() => setStep((value) => (value + 1) % turn.length), 3200)
    return () => clearInterval(id)
  }, [])
  const live = turn[step]

  return (
    <>
      <Row label="Every state, large">
        <div className="flex max-w-full min-w-0 flex-col items-center gap-6">
          <Pulse state={state} size={160} />
          {/* On a phone the five states scroll in their own row. */}
          <div className="max-w-full overflow-x-auto overflow-y-hidden">
            <SegmentedControl size="sm" aria-label="State" value={state} onValueChange={(value) => value && setState(value as PulseState)}>
              {pulseStates.map((name) => (
                <SegmentedControlItem key={name} value={name}>
                  {name === "error" ? "Error" : pulseLabels[name]}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
        </div>
      </Row>
      <Row label="Pressable: press it">
        <Pulse state="thinking" size={160} pressable />
      </Row>
      <Row label="As the assistant's avatar, through a turn">
        <div className="flex items-center gap-4">
          <Pulse state={live} size="lg" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">Maré assistant</span>
            <span className="text-sm text-muted-foreground">{pulseLabels[live]}</span>
          </div>
        </div>
      </Row>
      <Row label="Small: beside a reply and in a row">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Pulse state="thinking" size="sm" />
            Checking Saturday&rsquo;s lessons
          </div>
          <div className="flex items-center gap-3 rounded-lg border px-3 py-2 text-sm">
            <Pulse state="searching" size="md" />
            <span className="text-foreground">Searching bookings</span>
            <span className="ml-auto text-muted-foreground tabular-nums">12 found</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Pulse state="error" size="sm" />
            The payouts file did not load
          </div>
        </div>
      </Row>
    </>
  )
}

export { PulseDemo }
