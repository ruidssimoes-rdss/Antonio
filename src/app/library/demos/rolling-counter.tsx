"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { RollingCounter } from "@/components/ui/rolling-counter"

import { Row } from "./row"

const euros: Intl.NumberFormatOptions = { style: "currency", currency: "EUR" }
const percent: Intl.NumberFormatOptions = { style: "percent" }

const prices = [
  { label: "Beginner", value: 45 },
  { label: "Private", value: 120 },
  { label: "Group of 8", value: 1080 },
]

function RollingCounterDemo() {
  const [bookings, setBookings] = React.useState(1186)
  const [price, setPrice] = React.useState(0)
  const [filled, setFilled] = React.useState(0.62)

  return (
    <>
      <Row label="Bookings today, display size">
        <div className="flex flex-wrap items-center gap-4">
          <RollingCounter value={bookings} className="text-display weight-display" />
          <Button variant="outline" onClick={() => setBookings((n) => n + 1)}>
            Add booking
          </Button>
          <Button variant="outline" onClick={() => setBookings((n) => n + 27)}>
            Add 27
          </Button>
        </div>
      </Row>
      <Row label="Price in euros, heading size">
        <div className="flex flex-wrap items-center gap-4">
          <RollingCounter value={prices[price].value} format={euros} className="w-28 text-heading font-medium" />
          {prices.map((item, i) => (
            <Button key={item.label} variant={i === price ? "secondary" : "ghost"} onClick={() => setPrice(i)}>
              {item.label}
            </Button>
          ))}
        </div>
      </Row>
      <Row label="Percent, in body text">
        <div className="flex flex-wrap items-center gap-4">
          <RollingCounter value={filled} format={percent} className="text-sm" />
          <span className="text-sm text-muted-foreground">of Saturday&apos;s places booked</span>
          <Button variant="ghost" onClick={() => setFilled((n) => Math.min(1, Math.round((n + 0.09) * 100) / 100))}>
            Fill more
          </Button>
        </div>
      </Row>
    </>
  )
}

export { RollingCounterDemo }
