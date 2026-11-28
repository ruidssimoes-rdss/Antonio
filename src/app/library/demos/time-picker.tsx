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
      <Row label="Every 5 minutes">
        <TimePicker aria-label="Tide check" step={5} defaultValue="07:35" />
      </Row>
      <Row label="Empty">
        <TimePicker aria-label="Reminder" />
      </Row>
      <Row label="Invalid, outside lesson hours">
        <div className="flex flex-col gap-2">
          <TimePicker aria-label="Lesson start, invalid" defaultValue="21:00" invalid />
          <FieldError>Lessons run from 08:00 to 19:00.</FieldError>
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
