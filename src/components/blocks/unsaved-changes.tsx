"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  ChevronUpIcon,
  CircleUserIcon,
  HomeIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { ActionBar } from "@/components/ui/action-bar"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Diff, DiffValue } from "@/components/ui/diff"
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { InputGroup, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group"
import { FocusedColumn } from "@/components/ui/page-column"
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Text } from "@/components/ui/text"

// Unsaved changes: a booking's record in the App Shell (Strip), a form a
// few sections long. While nothing has changed there is no Save button at
// all. Once a field differs from what is saved, the Action Bar rises over
// the foot of the panel (App Shell's floating), clear of the form's scroll: "4 unsaved changes", Reset and Save. The count opens a Popover
// with every change, old value struck through beside the new one (Diff
// Value; a long note as an inline Diff), so nothing is saved unseen.
// Changing a field back to its saved value takes it off the list. Save
// makes the new values the saved ones; Reset (or Escape in the bar) puts
// every field back.

type Booking = {
  student: string
  email: string
  lesson: string
  date: string
  time: string
  instructor: string
  price: string
  board: boolean
  notes: string
}

const saved: Booking = {
  student: "Marta Silva",
  email: "marta.silva@mail.pt",
  lesson: "beginner",
  date: "Sat 5 Dec 2026",
  time: "09:00",
  instructor: "miguel",
  price: "45.00",
  board: true,
  notes: "First lesson. Meet at the beach hut by the north car park.",
}

// The edits already made when the block opens, so the bar shows at once.
const edited: Booking = {
  ...saved,
  lesson: "improver",
  time: "11:30",
  price: "55.00",
  notes: "First lesson. Meet at the beach hut by the south car park.",
}

const lessons = [
  { value: "beginner", label: "Beginner group" },
  { value: "improver", label: "Improver group" },
  { value: "private", label: "Private lesson" },
]

const instructors = [
  { value: "miguel", label: "Miguel Costa" },
  { value: "ana", label: "Ana Vieira" },
  { value: "pedro", label: "Pedro Matos" },
]

// How each field reads in the list of changes.
const fields: { key: keyof Booking; label: string; show: (booking: Booking) => string }[] = [
  { key: "student", label: "Student", show: (b) => b.student },
  { key: "email", label: "Email", show: (b) => b.email },
  { key: "lesson", label: "Lesson", show: (b) => lessons.find((each) => each.value === b.lesson)?.label ?? b.lesson },
  { key: "date", label: "Date", show: (b) => b.date },
  { key: "time", label: "Time", show: (b) => b.time },
  { key: "instructor", label: "Instructor", show: (b) => instructors.find((each) => each.value === b.instructor)?.label ?? b.instructor },
  { key: "price", label: "Price", show: (b) => `€${b.price}` },
  { key: "board", label: "Board and wetsuit", show: (b) => (b.board ? "Included" : "Not included") },
  { key: "notes", label: "Notes", show: (b) => b.notes },
]

const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Students: CircleUserIcon,
  Instructors: UsersIcon,
  Payouts: WalletIcon,
  Reports: BarChartIcon,
}

const nav: AppShellNavItem[] = Object.keys(stripIcons).map((label) => ({
  label,
  icon: stripIcons[label],
  count: label === "Bookings" ? "104" : undefined,
  active: label === "Bookings",
}))

function UnsavedChangesBlock({ state = "edited", onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const [base, setBase] = React.useState<Booking>(saved)
  const [form, setForm] = React.useState<Booking>(state === "edited" ? edited : saved)
  const [listOpen, setListOpen] = React.useState(false)

  // The stage's toolbar switches between the two starting points.
  const [startedAs, setStartedAs] = React.useState(state)
  if (startedAs !== state) {
    setStartedAs(state)
    setBase(saved)
    setForm(state === "edited" ? edited : saved)
  }

  const changes = fields.filter(({ key }) => form[key] !== base[key])
  const set = <K extends keyof Booking>(key: K, value: Booking[K]) => setForm((all) => ({ ...all, [key]: value }))
  const reset = () => {
    setForm(base)
    setListOpen(false)
    setStartedAs("saved")
    onStateChange?.("saved")
  }
  const save = () => {
    setBase(form)
    setListOpen(false)
    setStartedAs("saved")
    onStateChange?.("saved")
  }

  return (
    <AppShell
      id="mare-unsaved-changes"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Bookings</BreadcrumbSection>
            <BreadcrumbItem className="min-w-0" aria-current="page">
              <span className="truncate">{form.student}</span>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      }
      floating={
        <ActionBar
          count={changes.length}
          noun={changes.length === 1 ? "unsaved change" : "unsaved changes"}
          aria-label="Unsaved changes"
          clearLabel="Reset changes"
          closeButton={false}
          onClear={reset}
          summary={
            <Popover open={listOpen} onOpenChange={setListOpen}>
              <PopoverTrigger render={<Button variant="ghost" type="button" />}>
                {changes.length} {changes.length === 1 ? "unsaved change" : "unsaved changes"}
                <ChevronUpIcon data-icon="inline-end" />
              </PopoverTrigger>
              <PopoverContent side="top" align="start" sideOffset={8} className="w-80">
                <PopoverHeader>
                  <PopoverTitle>Changes to save</PopoverTitle>
                </PopoverHeader>
                <div className="flex flex-col gap-3">
                  {changes.map(({ key, label, show }, index) => (
                    <React.Fragment key={key}>
                      {index > 0 && <Separator />}
                      {key === "notes" ? (
                        <div className="flex flex-col gap-1.5">
                          <Text variant="quiet">{label}</Text>
                          <Diff before={show(base)} after={show(form)} />
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-between gap-3">
                          <Text variant="quiet">{label}</Text>
                          <DiffValue from={show(base)} to={show(form)} />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          }
        >
          <Button variant="ghost" type="button" onClick={reset}>
            Reset
          </Button>
          <Button type="submit" form="unsaved-booking">
            Save
          </Button>
        </ActionBar>
      }
    >
      <form
        id="unsaved-booking"
        className="pb-12"
        onSubmit={(event) => {
          event.preventDefault()
          save()
        }}
      >
        <FocusedColumn>
          <FieldSet>
            <FieldLegend>Student</FieldLegend>
            <FieldGroup className="gap-3">
              <Field>
                <InputGroup>
                  <InputGroupInput label="Name" value={form.student} onChange={(event) => set("student", event.target.value)} />
                </InputGroup>
              </Field>
              <Field>
                <InputGroup>
                  <InputGroupInput label="Email" type="email" value={form.email} onChange={(event) => set("email", event.target.value)} />
                </InputGroup>
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Lesson</FieldLegend>
            <FieldGroup className="gap-3">
              <Field>
                <FieldLabel htmlFor="unsaved-lesson">Lesson</FieldLabel>
                <Select items={lessons} value={form.lesson} onValueChange={(value) => value && set("lesson", value)}>
                  <SelectTrigger id="unsaved-lesson" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {lessons.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field>
                  <InputGroup>
                    <InputGroupInput label="Date" value={form.date} onChange={(event) => set("date", event.target.value)} />
                  </InputGroup>
                </Field>
                <Field>
                  <InputGroup>
                    <InputGroupInput label="Time" inputMode="numeric" value={form.time} onChange={(event) => set("time", event.target.value)} />
                  </InputGroup>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="unsaved-instructor">Instructor</FieldLabel>
                <Select items={instructors} value={form.instructor} onValueChange={(value) => value && set("instructor", value)}>
                  <SelectTrigger id="unsaved-instructor" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {instructors.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>Payment</FieldLegend>
            <FieldGroup className="gap-3">
              <Field>
                <InputGroup>
                  <InputGroupInput label="Price, €" inputMode="decimal" value={form.price} onChange={(event) => set("price", event.target.value)} />
                </InputGroup>
              </Field>
              <Field orientation="horizontal">
                <FieldLabel htmlFor="unsaved-board">Board and wetsuit included</FieldLabel>
                <Switch id="unsaved-board" checked={form.board} onCheckedChange={(checked) => set("board", checked)} />
              </Field>
              <Field>
                <InputGroup>
                  <InputGroupTextarea label="Notes" className="min-h-28" value={form.notes} onChange={(event) => set("notes", event.target.value)} />
                </InputGroup>
              </Field>
            </FieldGroup>
          </FieldSet>
        </FocusedColumn>
      </form>
    </AppShell>
  )
}

export { UnsavedChangesBlock }
