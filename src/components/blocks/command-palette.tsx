"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  MoonIcon,
  PlusIcon,
  SchoolIcon,
  SettingsIcon,
  StarIcon,
  SurfboardIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import {
  Command,
  CommandDetail,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

// Command palette: App Shell's Search wired to the app's own palette, in
// the App Shell (Strip), Bookings chosen, today's lessons behind it. The
// strip's Search and Cmd+K open it through App Shell's onSearch, in place of
// the built-in Go to list. While nothing is typed it shows Recent (what was
// opened last) and Actions; typing searches bookings, students, pages and
// actions at once. The scopes under the field (All, Bookings, Students,
// Actions) narrow it: Tab moves to the next scope, Shift+Tab back, and the
// field keeps focus. Every action shows its key; the foot lists the keys
// that work in the palette. A booking or student item carries its address,
// so Cmd+Enter opens it in a new tab. Three states: open, scoped (Students,
// "mar" typed) and closed.

type PaletteState = "open" | "scoped" | "closed"
type Scope = "all" | "bookings" | "students" | "actions"

const scopes: { value: Scope; label: string }[] = [
  { value: "all", label: "All" },
  { value: "bookings", label: "Bookings" },
  { value: "students", label: "Students" },
  { value: "actions", label: "Actions" },
]

type Lesson = { id: string; student: string; time: string; level: string; school: string; instructor: string }

const today: Lesson[] = [
  { id: "MR-2041", student: "Marta Silva", time: "09:00", level: "Beginner", school: "Ericeira", instructor: "Miguel Costa" },
  { id: "MR-2043", student: "Leonor Santos", time: "08:30", level: "Private", school: "Costa da Caparica", instructor: "Ana Vieira" },
  { id: "MR-2042", student: "Duarte Pereira", time: "11:30", level: "Improver", school: "Peniche", instructor: "Pedro Matos" },
  { id: "MR-2045", student: "Carolina Rocha", time: "12:00", level: "Improver", school: "Ericeira", instructor: "Miguel Costa" },
  { id: "MR-2046", student: "Francisco Almeida", time: "14:00", level: "Private", school: "Nazaré", instructor: "Vasco Reis" },
  { id: "MR-2048", student: "Henrique Gomes", time: "16:00", level: "Improver", school: "Carcavelos", instructor: "João Freitas" },
].sort((a, b) => a.time.localeCompare(b.time))

const bookings = [
  { id: "MR-2041", line: "Marta Silva, Mon 30 Nov, 09:00" },
  { id: "MR-2042", line: "Duarte Pereira, Mon 30 Nov, 11:30" },
  { id: "MR-2047", line: "Sofia Nunes, Thu 3 Dec, 09:30" },
  { id: "MR-2051", line: "Mariana Cardoso, Sat 5 Dec, 09:00" },
  { id: "MR-2053", line: "Catarina Correia, Sun 6 Dec, 10:00" },
  { id: "MR-2056", line: "Inês Lopes, Mon 7 Dec, 10:30" },
]

const students = [
  { name: "Marta Silva", line: "Beginner, Ericeira" },
  { name: "Mariana Cardoso", line: "Improver, Costa da Caparica" },
  { name: "Matilde Teixeira", line: "Beginner, Peniche" },
  { name: "Duarte Pereira", line: "Improver, Peniche" },
  { name: "Leonor Santos", line: "Private, Costa da Caparica" },
  { name: "Tomás Amaro", line: "Beginner, Ericeira" },
]

const recent: { label: string; detail: string; icon: IconComponent; href: string }[] = [
  { label: "MR-2042", detail: "Duarte Pereira, today 11:30", icon: CalendarCheckIcon, href: "#bookings/MR-2042" },
  { label: "Leonor Santos", detail: "Student", icon: UserIcon, href: "#students/leonor-santos" },
  { label: "Payouts", detail: "Page", icon: WalletIcon, href: "#payouts" },
  { label: "Ericeira", detail: "School", icon: SchoolIcon, href: "#schools/ericeira" },
]

const actions: { label: string; icon: IconComponent; keys: string }[] = [
  { label: "New booking", icon: PlusIcon, keys: "B" },
  { label: "Invite an instructor", icon: UsersIcon, keys: "I" },
  { label: "Message a student", icon: MessagesIcon, keys: "M" },
  { label: "Switch to Night", icon: MoonIcon, keys: "⇧ D" },
]

const helper = createDataTableColumns<Lesson>()
const columns = helper.columns([
  helper.accessor("time", { header: "Time", meta: { kind: "date", numeric: true } }),
  helper.accessor("student", { header: "Student", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("level", {
    header: "Level",
    meta: { kind: "text" },
    cell: ({ getValue }) => <Badge variant="secondary">{getValue()}</Badge>,
  }),
  helper.accessor("school", { header: "School", meta: { kind: "text" } }),
  helper.accessor("instructor", { header: "Instructor", meta: { kind: "person", emphasis: "muted" } }),
])

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

// Each row's icon, for the folded sidebar.
const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Schools: SchoolIcon,
  Instructors: UsersIcon,
  Students: CircleUserIcon,
  Lessons: SurfboardIcon,
  Payouts: WalletIcon,
  Reviews: StarIcon,
  Messages: MessagesIcon,
  Reports: BarChartIcon,
}

const pages = stripNav.map((label) => ({ label, icon: stripIcons[label] }))

const startScope: Record<PaletteState, Scope> = { open: "all", scoped: "students", closed: "all" }

function CommandPaletteBlock({
  state,
  onStateChange,
}: {
  state?: PaletteState
  onStateChange?: (state: PaletteState) => void
}) {
  const current = state ?? "open"
  const [open, setOpen] = React.useState(current !== "closed")
  const [scope, setScope] = React.useState<Scope>(startScope[current])
  const [query, setQuery] = React.useState(current === "scoped" ? "mar" : "")

  // The stage's toolbar sets the state: start again from it.
  const [seen, setSeen] = React.useState(current)
  if (seen !== current) {
    setSeen(current)
    setOpen(current !== "closed")
    setScope(startScope[current])
    setQuery(current === "scoped" ? "mar" : "")
  }

  const setOpenAndSay = (next: boolean) => {
    setOpen(next)
    if (!next) {
      setScope("all")
      setQuery("")
    }
    const said: PaletteState = next ? (current === "scoped" ? "scoped" : "open") : "closed"
    if (said !== current) onStateChange?.(said)
  }

  const nav: AppShellNavItem[] = stripNav.map((label) => ({
    label,
    icon: stripIcons[label],
    count: label === "Bookings" ? "104" : undefined,
    active: label === "Bookings",
  }))

  const shows = (group: Scope) => scope === "all" || scope === group
  const empty = query.trim() === ""
  const scopeLabel = scopes.find((each) => each.value === scope)?.label ?? "All"

  return (
    <AppShell
      id="mare-palette"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      onSearch={() => setOpenAndSay(true)}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Bookings</BreadcrumbSection>
            <BreadcrumbItem>
              <BreadcrumbPage>Today</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions primary={{ label: "New booking" }} />
        </PageHeader>
      }
    >
      <DataTable
        id="mare-palette-today"
        columns={columns}
        data={today}
        getRowId={(lesson) => lesson.id}
        toolbar="none"
        pagination={false}
        phoneRow={(lesson) => ({ title: lesson.student, description: `${lesson.time}, ${lesson.school}`, end: lesson.level })}
      />

      <CommandDialog open={open} onOpenChange={setOpenAndSay} title="Search Maré" description="Find a booking, a student or a page, or run an action.">
        <Command
          label="Search Maré"
          onKeyDown={(event) => {
            if (event.key !== "Tab") return
            event.preventDefault()
            const at = scopes.findIndex((each) => each.value === scope)
            const step = event.shiftKey ? scopes.length - 1 : 1
            setScope(scopes[(at + step) % scopes.length].value)
          }}
        >
          <CommandInput
            placeholder={scope === "all" ? "Search bookings, students, pages and actions" : `Search ${scopeLabel.toLowerCase()}`}
            value={query}
            onValueChange={setQuery}
          />
          <div className="px-2 pt-2 pb-1">
            <SegmentedControl
              size="sm"
              aria-label="Search in"
              value={scope}
              onValueChange={(value) => {
                const next = scopes.find((each) => each.value === value)
                if (next) setScope(next.value)
              }}
            >
              {scopes.map((each) => (
                <SegmentedControlItem key={each.value} value={each.value} tabIndex={-1}>
                  {each.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <CommandList>
            <CommandEmpty>Nothing in {scopeLabel.toLowerCase()} matches that.</CommandEmpty>
            {empty && scope === "all" && (
              <CommandGroup heading="Recent">
                {recent.map((item) => (
                  <CommandItem key={item.label} value={`recent ${item.label} ${item.detail}`} data-href={item.href} onSelect={() => setOpenAndSay(false)}>
                    <item.icon />
                    {item.label}
                    <CommandDetail>{item.detail}</CommandDetail>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {(!empty || scope === "bookings") && shows("bookings") && (
              <CommandGroup heading="Bookings">
                {bookings.map((item) => (
                  <CommandItem key={item.id} value={`${item.id} ${item.line}`} data-href={`#bookings/${item.id}`} onSelect={() => setOpenAndSay(false)}>
                    <CalendarCheckIcon />
                    {item.id}
                    <CommandDetail>{item.line}</CommandDetail>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {(!empty || scope === "students") && shows("students") && (
              <CommandGroup heading="Students">
                {students.map((item) => (
                  <CommandItem key={item.name} value={`${item.name} ${item.line}`} data-href={`#students/${item.name}`} onSelect={() => setOpenAndSay(false)}>
                    <UserIcon />
                    {item.name}
                    <CommandDetail>{item.line}</CommandDetail>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {!empty && scope === "all" && (
              <CommandGroup heading="Pages">
                {pages.map((item) => (
                  <CommandItem key={item.label} value={`page ${item.label}`} data-href={`#${item.label.toLowerCase()}`} onSelect={() => setOpenAndSay(false)}>
                    <item.icon />
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {shows("actions") && (
              <CommandGroup heading="Actions">
                {actions.map((item) => (
                  <CommandItem key={item.label} value={`action ${item.label}`} onSelect={() => setOpenAndSay(false)}>
                    <item.icon />
                    {item.label}
                    <CommandShortcut>{item.keys}</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
          <CommandFooter>
            <span className="flex items-center gap-1">
              <KbdGroup>
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
              </KbdGroup>
              Move
            </span>
            <span className="flex items-center gap-1">
              <Kbd>↵</Kbd>
              Open
            </span>
            <span className="flex items-center gap-1">
              <Kbd>Tab</Kbd>
              Scope
            </span>
            <span className="ml-auto flex items-center gap-1">
              <Kbd>Esc</Kbd>
              Close
            </span>
          </CommandFooter>
        </Command>
      </CommandDialog>
    </AppShell>
  )
}

export { CommandPaletteBlock }
export type { PaletteState }
