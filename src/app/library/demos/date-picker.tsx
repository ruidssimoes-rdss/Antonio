"use client"

import { addDays, endOfMonth, nextMonday, startOfMonth, startOfToday } from "date-fns"

import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"

import { Row } from "./row"

const tagDay = new Date(2026, 11, 4)
const december = new Date(2026, 11, 1)

// Presets read today's date only when the picker opens.
function dayPresets() {
  const today = startOfToday()
  return [
    { label: "Today", date: today },
    { label: "Tomorrow", date: addDays(today, 1) },
    { label: "Next Monday", date: nextMonday(today) },
    { label: "In two weeks", date: addDays(today, 14) },
  ]
}

function rangePresets() {
  const today = startOfToday()
  return [
    { label: "Next 7 days", range: { from: today, to: addDays(today, 6) } },
    { label: "Next 14 days", range: { from: today, to: addDays(today, 13) } },
    { label: "This month", range: { from: startOfMonth(today), to: endOfMonth(today) } },
  ]
}

function DatePickerDemo() {
  return (
    <>
      <Row label="Single date">
        <DatePicker aria-label="Tag due" defaultValue={tagDay} className="w-64" />
      </Row>
      <Row label="Date range">
        <DateRangePicker
          aria-label="Release week"
          defaultValue={{ from: new Date(2026, 10, 30), to: tagDay }}
          className="w-64"
        />
      </Row>
      <Row label="With presets">
        <DatePicker aria-label="Review on" presets={dayPresets} placeholder="Pick a review day" className="w-64" />
        <DateRangePicker aria-label="Freeze window" presets={rangePresets} placeholder="Pick a freeze window" className="w-64" />
      </Row>
      <Row label="Disabled dates, weekdays from 1 Dec">
        <DatePicker
          aria-label="Handover"
          placeholder="Pick a handover day"
          defaultMonth={december}
          disabledDays={[{ dayOfWeek: [0, 6] }, { before: december }]}
          className="w-64"
        />
      </Row>
      <Row label="Label inside the field">
        <DatePicker label="Tag due" defaultValue={tagDay} className="w-64" />
        <DateRangePicker label="Release week" defaultMonth={december} className="w-64" />
      </Row>
      <Row label="Invalid">
        <DatePicker aria-label="Tag due, invalid" defaultValue={new Date(2026, 10, 2)} invalid className="w-64" />
      </Row>
      <Row label="Disabled">
        <DatePicker aria-label="Tag due, disabled" defaultValue={tagDay} disabled className="w-64" />
      </Row>
    </>
  )
}

export { DatePickerDemo }
