"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"

// Press it: the dots run for a moment, as a save would, then the label is back.
function SaveBooking() {
  const [saving, setSaving] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <Button
      busy={saving}
      onClick={() => {
        setSaving(true)
        timer.current = window.setTimeout(() => setSaving(false), 1600)
      }}
    >
      Save booking
    </Button>
  )
}

export { SaveBooking }
