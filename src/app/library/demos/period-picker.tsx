"use client"

import * as React from "react"

import { PeriodPicker, formatPeriod, type Period, type PeriodPreset } from "@/components/ui/period-picker"

import { Row } from "./row"

// Maré's bookings report: data from January 2025 to the end of November
// 2026. November 2026 is still open (partial); August 2025 has no data, the
// month the app was down for the move.
const bounds = { from: new Date(2025, 0, 1), to: new Date(2026, 10, 30) }

function status(period: Period) {
  if (period.kind === "month" && period.key === "2026-11") return "partial" as const
  if (period.kind === "quarter" && period.key === "2026-Q4") return "partial" as const
  if (period.kind === "year" && period.key === "2026") return "partial" as const
  if (period.kind === "month" && period.key === "2025-08") return "none" as const
  return undefined
}

const presets: PeriodPreset[] = [
  { label: "Summer 2026", from: new Date(2026, 5, 1), to: new Date(2026, 8, 30) },
  { label: "Winter season", from: new Date(2025, 10, 1), to: new Date(2026, 2, 31) },
  { label: "Since launch", from: new Date(2025, 0, 1), to: new Date(2026, 10, 30) },
]

function Report() {
  const [period, setPeriod] = React.useState<Period>({ kind: "month", key: "2026-10" })
  return (
    <div className="flex flex-col items-center gap-3">
      <PeriodPicker value={period} onValueChange={setPeriod} bounds={bounds} status={status} presets={presets} />
      <p className="text-sm text-muted-foreground">Bookings for {formatPeriod(period)}</p>
    </div>
  )
}

function PeriodPickerDemo() {
  return (
    <>
      <Row label="A report's period, with partial and empty months">
        <Report />
      </Row>
      <Row label="A custom range, from the Custom view">
        <PeriodPicker
          defaultValue={{ kind: "custom", from: new Date(2026, 5, 1), to: new Date(2026, 8, 30) }}
          bounds={bounds}
          presets={presets}
        />
      </Row>
      <Row label="Months and quarters only">
        <PeriodPicker
          defaultValue={{ kind: "quarter", key: "2026-Q3" }}
          bounds={bounds}
          kinds={["month", "quarter"]}
        />
      </Row>
    </>
  )
}

export { PeriodPickerDemo }
