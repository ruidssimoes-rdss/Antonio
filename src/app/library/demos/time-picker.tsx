"use client"

import { FieldError } from "@/components/ui/field"
import { DateTimePicker, TimePicker } from "@/components/ui/time-picker"

import { Row } from "./row"

function TimePickerDemo() {
  return (
    <>
      <Row label="24 hour">
        <TimePicker aria-label="Standup" defaultValue="14:30" />
      </Row>
      <Row label="12 hour">
        <TimePicker aria-label="Review call" hourCycle={12} defaultValue="09:00" />
        <TimePicker aria-label="Release call" hourCycle={12} defaultValue="16:45" />
      </Row>
      <Row label="Step of 15 minutes">
        <TimePicker aria-label="Slot" step={15} defaultValue="10:15" />
      </Row>
      <Row label="Empty">
        <TimePicker aria-label="Reminder" />
      </Row>
      <Row label="Invalid, off the 15 minute step">
        <div className="flex flex-col gap-2">
          <TimePicker aria-label="Slot, invalid" step={15} defaultValue="10:07" />
          <FieldError>Pick a time on the quarter hour.</FieldError>
        </div>
      </Row>
      <Row label="Disabled">
        <TimePicker aria-label="Standup, disabled" defaultValue="14:30" disabled />
      </Row>
      <Row label="Date Time Picker">
        <DateTimePicker aria-label="Release tag" defaultDate={new Date(2026, 11, 4)} defaultTime="16:00" step={15} />
      </Row>
    </>
  )
}

export { TimePickerDemo }
