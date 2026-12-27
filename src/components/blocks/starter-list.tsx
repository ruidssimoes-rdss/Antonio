"use client"

import * as React from "react"

import {
  MessagesIcon,
  PlusIcon,
  SearchIcon,
  TriangleAlertIcon,
  UsersIcon,
} from "@/components/icons"
import { Person, PersonName, school, useSchoolSheets } from "@/components/school"
import { AppShell, AppShellFigure, type AppShellAside } from "@/components/ui/app-shell"
import { AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field"
import { FilterAdd, FilterBar, FilterChip, FilterClear, FilterOptions } from "@/components/ui/filter-bar"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { SearchInput } from "@/components/ui/search-input"
import { Toaster, toast } from "@/components/ui/toast"

// List starter: a list page to start an app from, in the App Shell (List),
// told with a surf school's students. Rename Student to the app's own record
// and swap the columns; the arrangement stays. The bar holds the page's name,
// its views in a menu after it, and the page's one action. The list's own
// controls sit on its toolbar: Columns, Search as an icon that opens to a
// field, the filters as chips. Then the framed Data Table, which pages its
// rows. A row opens the student in the right panel, so the list stays where
// it was. New student opens the takeover, a short form over the whole shell.
// On a phone the rows become a list and the filters fold into one button.
//
// state shows the page under strain, to check before it ships: "long" (twice
// the rows, names two and a half times as long, large numbers), "empty" (no
// student yet), "error" (the list did not load), "open" (a row open in the
// right panel) and "new" (the New student form).

type StarterListState = "demo" | "long" | "empty" | "error" | "open" | "new"

type Status = "Active" | "Waiting" | "Stopped"

type Level = "Beginner" | "Improver" | "Private"

// next is the next lesson, or the last one for a student who stopped.
type Student = { id: string; name: string; level: Level; instructor: string; status: Status; next: string; lessons: number }

const demoStudents: Student[] = [
  { id: "S-210", name: "Marta Silva", level: "Beginner", instructor: "Miguel Costa", status: "Active", next: "2026-12-05", lessons: 3 },
  { id: "S-211", name: "Tomás Amaro", level: "Improver", instructor: "Ana Vieira", status: "Active", next: "2026-12-07", lessons: 14 },
  { id: "S-212", name: "Leonor Santos", level: "Private", instructor: "Ana Vieira", status: "Waiting", next: "2026-12-05", lessons: 6 },
  { id: "S-213", name: "Duarte Pereira", level: "Improver", instructor: "Ana Vieira", status: "Active", next: "2026-12-08", lessons: 9 },
  { id: "S-214", name: "Sofia Nunes", level: "Private", instructor: "Miguel Costa", status: "Active", next: "2026-12-06", lessons: 12 },
  { id: "S-215", name: "Matilde Teixeira", level: "Improver", instructor: "Ana Vieira", status: "Active", next: "2026-12-09", lessons: 21 },
  { id: "S-216", name: "Francisco Almeida", level: "Beginner", instructor: "Miguel Costa", status: "Waiting", next: "2026-12-02", lessons: 1 },
  { id: "S-217", name: "Beatriz Carvalho", level: "Beginner", instructor: "Vasco Reis", status: "Active", next: "2026-12-03", lessons: 4 },
  { id: "S-218", name: "Henrique Gomes", level: "Private", instructor: "Ana Vieira", status: "Active", next: "2026-12-04", lessons: 18 },
  { id: "S-219", name: "Joana Reis", level: "Private", instructor: "Ana Vieira", status: "Active", next: "2026-12-08", lessons: 7 },
  { id: "S-220", name: "Carolina Rocha", level: "Beginner", instructor: "Vasco Reis", status: "Active", next: "2026-12-05", lessons: 2 },
  { id: "S-221", name: "Rita Fonseca", level: "Improver", instructor: "João Freitas", status: "Stopped", next: "2026-09-19", lessons: 11 },
  { id: "S-222", name: "Afonso Moreira", level: "Beginner", instructor: "Luísa Brito", status: "Stopped", next: "2026-08-30", lessons: 5 },
]

const longStudents: Student[] = [...demoStudents, ...demoStudents.map((student) => ({ ...student, id: `${student.id}-2` }))].map((student) => ({
  ...student,
  name: `${student.name} de Albuquerque e Vasconcelos`,
  instructor: `${student.instructor} de Albuquerque`,
  lessons: student.lessons * 1234,
}))

const tones: Record<Status, "success" | "warning" | "neutral"> = {
  Active: "success",
  Waiting: "warning",
  Stopped: "neutral",
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// "4 Dec 2026", read from the text so the time zone never shifts it.
function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number)
  return `${day} ${months[month - 1]} ${year}`
}

const helper = createDataTableColumns<Student>()

const columns = helper.columns([
  helper.accessor("name", { header: "Name", meta: { kind: "person", emphasis: "strong" }, cell: ({ getValue }) => <PersonName name={getValue()} /> }),
  helper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={tones[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("level", { header: "Level", meta: { kind: "text", emphasis: "muted" } }),
  helper.accessor("instructor", { header: "Instructor", meta: { kind: "person", emphasis: "muted" }, cell: ({ getValue }) => <PersonName name={getValue()} /> }),
  helper.accessor("next", {
    header: "Next lesson",
    meta: { kind: "date", numeric: true },
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  helper.accessor("lessons", { header: "Lessons", meta: { kind: "number", align: "end", numeric: true } }),
])

const filterFields = [
  { field: "Status", options: ["Active", "Waiting", "Stopped"] },
  { field: "Level", options: ["Beginner", "Improver", "Private"] },
  { field: "Instructor", options: ["Ana Vieira", "João Freitas", "Luísa Brito", "Miguel Costa", "Vasco Reis"] },
] as const

type Filter = { field: (typeof filterFields)[number]["field"]; value: string }

type View = "all" | "private" | "stopped"

const views: { value: View; label: string; shows: (student: Student) => boolean }[] = [
  { value: "all", label: "All", shows: (student) => student.status !== "Stopped" },
  { value: "private", label: "Private lessons", shows: (student) => student.level === "Private" && student.status !== "Stopped" },
  { value: "stopped", label: "Stopped", shows: (student) => student.status === "Stopped" },
]

function matches(student: Student, filters: Filter[], search: string) {
  const text = search.trim().toLowerCase()
  if (text && !`${student.name} ${student.id}`.toLowerCase().includes(text)) return false
  // Values of one field are either/or; fields are both.
  return filterFields.every(({ field }) => {
    const values = filters.filter((filter) => filter.field === field).map((filter) => filter.value)
    if (values.length === 0) return true
    return values.includes(field === "Status" ? student.status : field === "Level" ? student.level : student.instructor)
  })
}

function Screen({ state, aside, phoneLayout }: { state: StarterListState; aside?: AppShellAside | null; phoneLayout?: "menu" | "dock" }) {
  const students = state === "long" ? longStudents : state === "empty" ? [] : demoStudents
  const [filters, setFilters] = React.useState<Filter[]>(state === "demo" || state === "open" || state === "new" ? [{ field: "Status", value: "Active" }] : [])
  const [search, setSearch] = React.useState("")
  const [view, setView] = React.useState<View>("all")
  const [openId, setOpenId] = React.useState<string | null>(state === "open" ? "S-210" : null)
  const [creating, setCreating] = React.useState(state === "new")
  // The two sheets of every screen (book, write), or this one's own.
  const [asked, setAsked] = React.useState(false)
  const sheets = useSchoolSheets({
    onBook: ({ who, day, start }) => toast.add({ title: `${who.split(" ")[0]} is booked, ${day} ${start}` }),
    onSend: (who) => toast.add({ title: `Sent to ${who.split(" ")[0]}` }),
  })
  const ask = (go: () => void) => {
    setAsked(true)
    go()
  }
  const create = () => {
    setAsked(false)
    setCreating(true)
  }
  const addFilter = React.useRef<HTMLButtonElement>(null)
  const currentView = views.find((each) => each.value === view) ?? views[0]
  const inView = students.filter((student) => currentView.shows(student))
  const shown = inView.filter((student) => matches(student, filters, search))
  const open = students.find((student) => student.id === openId)

  const toggle = (field: Filter["field"], value: string) =>
    setFilters((current) =>
      current.some((each) => each.field === field && each.value === value)
        ? current.filter((each) => !(each.field === field && each.value === value))
        : [...current, { field, value }]
    )

  const filterChoices = filterFields.map(({ field, options }) => (
    <FilterOptions
      key={field}
      field={field}
      options={[...options]}
      selected={filters.filter((filter) => filter.field === field).map((filter) => filter.value)}
      onToggle={(value) => toggle(field, value)}
    />
  ))

  return (
    <>
    <AppShell
      id="starter-list"
      aside={aside ?? undefined}
      {...school("Students")}
      stage={{
        ...school("Students").stage,
        children: open ? (
          <AppShellFigure value={formatDate(open.next).replace(/ \d{4}$/, "")} detail={`${open.status === "Stopped" ? "Last lesson" : "Next lesson"}, with ${open.instructor.split(" ")[0]}`}>
            <div className="flex justify-center">
              <Person name={open.instructor.replace(" de Albuquerque", "")} size="lg" />
            </div>
          </AppShellFigure>
        ) : inView.length > 0 && (
          <AppShellFigure value={inView.length} detail={currentView.value === "stopped" ? "Students who stopped" : currentView.value === "private" ? "Students in private lessons" : "Students this season"}>
            <AvatarGroup className="justify-center">
              {inView.slice(0, 6).map(({ id, name }) => (
                <Person key={id} name={name.replace(" de Albuquerque e Vasconcelos", "")} size="lg" />
              ))}
              {inView.length > 6 && <AvatarGroupCount>+{inView.length - 6}</AvatarGroupCount>}
            </AvatarGroup>
          </AppShellFigure>
        ),
      }}
      contentAlign="top"
      views={{
        label: "Students view",
        value: view,
        options: views,
        onValueChange: (value) => {
          const next = views.find((each) => each.value === value)
          if (next) setView(next.value)
        },
      }}
      stripActions={<Button onClick={create}>New student</Button>}
      phoneLayout={{
        layout: phoneLayout,
        action: { label: "New student", icon: PlusIcon, onClick: create },
      }}
      takeover={asked ? sheets.takeover : {
        open: creating,
        onOpenChange: setCreating,
        title: "New student",
        actions: <Button onClick={() => (setCreating(false), toast.add({ title: "Inês is added" }))}>Add student</Button>,
        children: (
            <FieldGroup>
              {[
                { id: "new-name", label: "Name", value: "Inês Lopes" },
                { id: "new-level", label: "Level", value: "Beginner" },
                { id: "new-start", label: "First lesson", value: "7 Dec 2026, 10:30" },
              ].map(({ id, label, value }) => (
                <Field key={id}>
                  <InputGroup>
                    <InputGroupInput id={id} label={label} defaultValue={value} />
                  </InputGroup>
                </Field>
              ))}
              <FieldDescription>They get an email with the day, the beach and what to bring.</FieldDescription>
            </FieldGroup>
        ),
      }}
      panel={
        open && {
          open: true,
          onOpenChange: (next) => !next && setOpenId(null),
          title: open.name,
          foot: (
            <div className="flex items-center gap-2">
              <Button className="flex-1" onClick={() => ask(() => sheets.book(open.name))}>
                Book a lesson
              </Button>
              <Button variant="secondary" size="icon" aria-label={`Write to ${open.name.split(" ")[0]}`} onClick={() => ask(() => sheets.write(open.name))}>
                <MessagesIcon />
              </Button>
            </div>
          ),
          description: open.id,
          children: (
            <div className="flex flex-col gap-6">
              <DescriptionList>
                <DescriptionItem>
                  <DescriptionTerm>Status</DescriptionTerm>
                  <DescriptionDetails>
                    <Badge look="status" tone={tones[open.status]}>
                      {open.status}
                    </Badge>
                  </DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Level</DescriptionTerm>
                  <DescriptionDetails>{open.level}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Instructor</DescriptionTerm>
                  <DescriptionDetails>
                    <PersonName name={open.instructor} />
                  </DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>{open.status === "Stopped" ? "Last lesson" : "Next lesson"}</DescriptionTerm>
                  <DescriptionDetails numeric>{formatDate(open.next)}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Lessons</DescriptionTerm>
                  <DescriptionDetails numeric>{open.lessons}</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
            </div>
          ),
        }
      }
    >
      {state === "error" ? (
        <ErrorState>
          <ErrorStateHeader>
            <ErrorStateMedia>
              <TriangleAlertIcon />
            </ErrorStateMedia>
            <ErrorStateTitle>Students did not load</ErrorStateTitle>
            <ErrorStateDescription>Nothing is lost. Check the connection and try again.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <Button variant="outline">Try again</Button>
          </ErrorStateContent>
        </ErrorState>
      ) : (
      <DataTable
        id="starter-list-table"
        columns={columns}
        data={shown}
        getRowId={(student) => student.id}
        pageSize={8}
        onRowClick={(student) => setOpenId(student.id)}
        toolbar="columns"
        controls={
          <>
            <SearchInput
              aria-label="Search students"
              placeholder="Search students"
              expandable
              value={search}
              onValueChange={setSearch}
              matches={search ? shown.length : undefined}
              total={search ? inView.length : undefined}
            />
            <FilterBar size="default" aria-label="Filters for students" className="hidden justify-end md:flex">
              {filters.map((filter) => (
                <FilterChip
                  key={`${filter.field}-${filter.value}`}
                  field={filter.field}
                  value={filter.value}
                  onRemove={() => {
                    toggle(filter.field, filter.value)
                    addFilter.current?.focus()
                  }}
                />
              ))}
              <FilterAdd triggerRef={addFilter}>{filterChoices}</FilterAdd>
              {filters.length > 0 && (
                <FilterClear
                  onClick={() => {
                    setFilters([])
                    addFilter.current?.focus()
                  }}
                />
              )}
            </FilterBar>
            <FilterBar size="default" aria-label="Filters for students" className="md:hidden">
              <FilterAdd label={filters.length ? `Filters, ${filters.length}` : "Filters"}>{filterChoices}</FilterAdd>
            </FilterBar>
          </>
        }
        phoneRow={(student) => ({
          media: <Person name={student.name} />,
          title: student.name,
          description: `${student.level}, ${formatDate(student.next).replace(/ \d{4}$/, "")}`,
          // Active is the rule, so only the others say what they are.
          end: student.status !== "Active" && (
            <Badge look="status" tone={tones[student.status]}>
              {student.status}
            </Badge>
          ),
        })}
        empty={
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyMedia>{students.length ? <SearchIcon /> : <UsersIcon />}</EmptyMedia>
              <EmptyTitle>{students.length ? "No student matches" : "No students yet"}</EmptyTitle>
              <EmptyDescription>{students.length ? "Try another name, or clear the filters." : "New student starts the first one."}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        }
      />
      )}
    </AppShell>
    <Toaster />
    </>
  )
}

// A change of state starts the screen again, so each state opens as itself.
// aside puts a docked aside beside the page (an App Shell aside); the
// starter has none of its own. phoneLayout is App Shell's own choice for a
// phone ("menu", or "dock", with New student in the bar); unset, the phone
// gets the shell's default.
function StarterListBlock({ state = "demo", aside, phoneLayout }: { state?: StarterListState; aside?: AppShellAside | null; phoneLayout?: "menu" | "dock" }) {
  return <Screen key={state} state={state} aside={aside} phoneLayout={phoneLayout} />
}

export { StarterListBlock }
