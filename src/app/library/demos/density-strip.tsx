"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DensityStrip, type DensityBin, type DensityWindow } from "@/components/ui/density-strip"
import { PeriodPicker, periodRange, type Period } from "@/components/ui/period-picker"

import { sampleBookings, type SampleBooking } from "./bookings-sample"
import { Row } from "./row"

const bounds = { from: new Date(2026, 8, 1), to: new Date(2026, 11, 31) }

// One bin a day for a month or a quarter.
function binsFor(period: Period): DensityBin[] {
  const { from, to } = periodRange(period)
  const bins: DensityBin[] = []
  for (let day = new Date(from); day <= to; day.setDate(day.getDate() + 1)) {
    const date = new Date(day)
    bins.push({ date, count: 0 })
  }
  for (const booking of sampleBookings) {
    if (booking.date < from || booking.date > new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59)) continue
    const i = Math.floor((booking.date.getTime() - from.getTime()) / 86400000)
    if (bins[i]) bins[i].count++
  }
  return bins
}

const when = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
const euros = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })

const helper = createDataTableColumns<SampleBooking>()

const columns = helper.columns([
  helper.accessor("student", { header: "Student", meta: { emphasis: "strong" } }),
  helper.accessor("school", { header: "School" }),
  helper.accessor((row) => row.date.getTime(), {
    id: "date",
    header: "Date",
    cell: ({ row }) => <span className="tabular-nums">{when.format(row.original.date)}</span>,
  }),
  helper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => <Badge variant={getValue() === "Confirmed" ? "secondary" : "outline"}>{getValue()}</Badge>,
  }),
  helper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    cell: ({ getValue }) => <div className="text-right tabular-nums">{euros.format(getValue())}</div>,
  }),
])

function Report() {
  const [period, setPeriod] = React.useState<Period>({ kind: "quarter", key: "2026-Q4" })
  const [span, setSpan] = React.useState<DensityWindow | null>({ from: new Date(2026, 9, 5), to: new Date(2026, 9, 25) })
  const bins = React.useMemo(() => binsFor(period), [period])
  const { from, to } = span ?? periodRange(period)
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59)
  const rows = sampleBookings.filter((b) => b.date >= from && b.date <= end && b.date >= bins[0].date)

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PeriodPicker
          value={period}
          onValueChange={(next) => {
            setPeriod(next)
            setSpan(null)
          }}
          bounds={bounds}
          kinds={["month", "quarter"]}
        />
        <p className="text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {rows.length} bookings
        </p>
      </div>
      <DensityStrip aria-label="Bookings by day" bins={bins} value={span} onValueChange={setSpan} />
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        toolbar="none"
        pageSize={5}
        phoneRow={(row) => ({
          title: row.student,
          description: `${row.school}, ${when.format(row.date)}`,
          end: <span className="tabular-nums">{euros.format(row.amount)}</span>,
        })}
      />
    </div>
  )
}

function DensityStripDemo() {
  return (
    <div className="flex w-3xl max-w-full flex-col gap-8 in-data-[demo-stage]:w-full in-data-[demo-stage]:[--demo-width:var(--container-3xl)]">
      <Row label="Period, window and table" id="report">
        <Report />
      </Row>
      <Row label="On its own, no window">
        <DensityStrip aria-label="Bookings by day in November" bins={binsFor({ kind: "month", key: "2026-11" })} />
      </Row>
    </div>
  )
}

export { DensityStripDemo }
