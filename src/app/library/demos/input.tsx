"use client"

import { useId, useRef, useState } from "react"

import { DatePickerIcon, PaperclipIcon, SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

import { Board, BoardGroup } from "./board"
import { Row } from "./row"

// A file field: an Outline button drives a visually hidden file input, and
// the quiet text beside it names the picked file.
function FilePicker() {
  const input = useRef<HTMLInputElement>(null)
  const status = useId()
  const [file, setFile] = useState<string | null>(null)
  return (
    <div className="flex w-80 items-center gap-3">
      <Button variant="outline" aria-describedby={status} onClick={() => input.current?.click()}>
        <PaperclipIcon />
        Choose file
      </Button>
      <span id={status} className="min-w-0 truncate text-sm text-muted-foreground">
        {file ?? "No file yet"}
      </span>
      <input
        ref={input}
        type="file"
        aria-label="Release notes file"
        tabIndex={-1}
        className="sr-only"
        onChange={(event) => setFile(event.target.files?.[0]?.name ?? null)}
      />
    </div>
  )
}

// The browser's own picker icon is see-through and stretched over the
// DatePickerIcon at the right end, so clicking the icon still opens it.
function DateField() {
  return (
    <InputGroup className="w-80">
      <InputGroupInput
        aria-label="Tag date"
        type="date"
        className="[&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-y-0 [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-8 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
      />
      <InputGroupAddon align="inline-end" className="pointer-events-none">
        <DatePickerIcon />
      </InputGroupAddon>
    </InputGroup>
  )
}

function InputDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="Kinds">
            <Input aria-label="Student" placeholder="Student name" className="w-50" />
            <Input aria-label="Student, filled" defaultValue="Marta Silva" className="w-50" />
            <InputGroup className="w-50">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput aria-label="Search students" placeholder="Search students" />
            </InputGroup>
          </BoardGroup>
          <BoardGroup name="States">
            <Input aria-label="Phone, invalid" defaultValue="912 34" aria-invalid="true" className="w-50" />
            <Input aria-label="Booking ref, read only" defaultValue="MR-2041" readOnly className="w-50" />
            <Input aria-label="Student, disabled" defaultValue="Marta Silva" disabled className="w-50" />
          </BoardGroup>
        </Board>
      </Row>
      <Row label="With a label">
        <Field className="w-80">
          <FieldLabel htmlFor="input-piece">School</FieldLabel>
          <Input id="input-piece" placeholder="Maré Peniche" />
          <FieldDescription>The name shown in the app.</FieldDescription>
        </Field>
      </Row>
      <Row label="Types">
        {/* One column at the other rows' width, so the tile keeps its margins. */}
        <div className="flex w-80 max-w-full flex-col gap-3">
          <Input aria-label="Search lessons" type="search" placeholder="Search lessons" />
          <DateField />
          <FilePicker />
        </div>
      </Row>
      <Row label="With a button">
        <div className="flex w-80 gap-2">
          <Input aria-label="Release tag" placeholder="Maré 2.4" />
          <Button>Tag</Button>
        </div>
      </Row>
    </>
  )
}

export { InputDemo }
