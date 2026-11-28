import { ContextMeter, ContextMeterRing } from "@/components/ui/context-meter"
import { Button } from "@/components/ui/button"
import { PaperclipIcon, HistoryIcon } from "@/components/icons"

import { Row } from "./row"

// An agent session in the Maré team: it has read the bookings code and a
// long thread about Saturday's payouts.
const calm = [
  { label: "System", value: 12_000 },
  { label: "Files", value: 31_000 },
  { label: "History", value: 41_000 },
]
const warm = [
  { label: "System", value: 12_000 },
  { label: "Files", value: 58_000 },
  { label: "History", value: 88_000 },
]
const full = [
  { label: "System", value: 12_000 },
  { label: "Files", value: 64_000 },
  { label: "History", value: 110_000 },
]

const limits = { total: 200_000, warning: 150_000, danger: 180_000 }

function ContextMeterDemo() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <Row label="Calm: payouts session">
        <ContextMeter segments={calm} {...limits} />
      </Row>
      <Row label="Warning from 150k">
        <ContextMeter segments={warm} {...limits} />
      </Row>
      <Row label="Danger from 180k">
        <ContextMeter segments={full} {...limits} />
      </Row>
      <Row label="Ring in a toolbar, breakdown in the tooltip">
        <div className="flex items-center gap-1 rounded-lg border p-0.5">
          <Button variant="ghost" size="icon" aria-label="Attach files">
            <PaperclipIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Session history">
            <HistoryIcon />
          </Button>
          <ContextMeterRing segments={calm} {...limits} />
          <ContextMeterRing segments={warm} {...limits} />
          <ContextMeterRing segments={full} {...limits} />
        </div>
      </Row>
    </div>
  )
}

export { ContextMeterDemo }
