"use client"

import * as React from "react"

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// The current second, so the snapshot only changes once a second.
function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000)
  return () => window.clearInterval(timer)
}
const second = () => Math.floor(Date.now() / 1000)

// The landing's clock, local time over the date ("20:06:49" over "Sun, 29
// Nov, 2026"), every second. Decoration: hidden from screen readers. Empty
// until the browser knows the time, so the built page never shows a stale one.
function Clock({ className }: { className?: string }) {
  const now = React.useSyncExternalStore(subscribe, second, () => null)
  const date = now === null ? null : new Date(now * 1000)
  return (
    <div aria-hidden="true" className={className}>
      <div className="h-4">{date?.toTimeString().slice(0, 8)}</div>
      <div className="h-4">
        {date && `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}`}
      </div>
    </div>
  )
}

export { Clock }
