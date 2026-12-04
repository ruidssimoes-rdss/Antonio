"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

const bookings = [
  { id: "MR-2041", school: "Ericeira", when: "Sat 12 Dec, 09:00", total: "€45.00", status: "Confirmed" },
  { id: "MR-2042", school: "Peniche", when: "Sat 12 Dec, 11:30", total: "€90.00", status: "Pending" },
  { id: "MR-2043", school: "Carcavelos", when: "Sun 13 Dec, 10:00", total: "€45.00", status: "Confirmed" },
]

// A grid of records: a click selects, a double click or Enter opens.
function SelectableCards() {
  const [selected, setSelected] = React.useState("MR-2041")
  const [opened, setOpened] = React.useState<string | null>(null)
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-3">
        {bookings.map((booking) => (
          <Card
            key={booking.id}
            size="sm"
            selected={selected === booking.id}
            onSelect={() => setSelected(booking.id)}
            onOpen={() => setOpened(booking.id)}
            aria-label={`Booking ${booking.id}, ${booking.school}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-medium">{booking.id}</span>
                <span className="truncate text-muted-foreground">{booking.school}</span>
              </div>
              <Badge look="status" tone={booking.status === "Pending" ? "warning" : "success"}>
                {booking.status}
              </Badge>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-muted-foreground">{booking.when}</span>
              <span className="tabular-nums">{booking.total}</span>
            </div>
          </Card>
        ))}
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {opened ? `Opened ${opened}` : "Double click a booking, or press Enter, to open it."}
      </p>
    </div>
  )
}

export { SelectableCards }
