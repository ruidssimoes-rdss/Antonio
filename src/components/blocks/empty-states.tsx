"use client"

import * as React from "react"

import {
  CalendarIcon,
  TriangleAlertIcon,
  HomeIcon,
  LogOutIcon,
  PlusIcon,
  RefreshCwIcon,
  SchoolIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  WavesIcon,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import {
  ErrorState,
  ErrorStateContent,
  ErrorStateDescription,
  ErrorStateHeader,
  ErrorStateMedia,
  ErrorStateTitle,
} from "@/components/ui/error-state"
import { FilterAdd, FilterBar, FilterChip, FilterClear, FilterOptions } from "@/components/ui/filter-bar"
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Empty states: the Maré bookings page inside the App Shell, in its three
// empty moments. First run: no bookings yet, with the one action that
// starts them. No results: a filter left nothing, with Clear filters. Error:
// the bookings could not load, with Try again. Controlled by `state` when
// given; its own actions move it on and tell onStateChange ("list" is the
// page with its rows, once filters are cleared or a retry works).

type EmptyStatesState = "first-run" | "no-results" | "error" | "list"

const rows = [
  { id: "MR-2041", student: "Marta Silva", school: "Ericeira", level: "Beginner", when: "Mon 30 Nov, 09:00" },
  { id: "MR-2043", student: "Leonor Santos", school: "Costa da Caparica", level: "Private", when: "Tue 1 Dec, 08:30" },
  { id: "MR-2054", student: "Tomás Amaro", school: "Ericeira", level: "Beginner", when: "Sun 6 Dec, 12:30" },
]

const sections = [
  { label: "Overview", icon: HomeIcon },
  { label: "Bookings", icon: CalendarIcon },
  { label: "Schools", icon: SchoolIcon },
  { label: "Instructors", icon: UsersIcon },
  { label: "Payouts", icon: WalletIcon },
]

const account = {
  name: "António Ferreira",
  detail: "Head of Product",
  initials: "AF",
  menu: (
    <>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <UserIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <LogOutIcon />
        Sign out
      </DropdownMenuItem>
    </>
  ),
}

const noResultFilters = [
  { field: "School", value: "Sagres" },
  { field: "Status", value: "Weather hold" },
]

function BookingRows() {
  return (
    <div className="rounded-xl ring-1 ring-border">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-4">Student</TableHead>
            <TableHead>School</TableHead>
            <TableHead>Level</TableHead>
            <TableHead>When</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="pl-4 font-medium">{row.student}</TableCell>
              <TableCell>{row.school}</TableCell>
              <TableCell>
                <Badge variant="secondary">{row.level}</Badge>
              </TableCell>
              <TableCell className="tabular-nums">{row.when}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function EmptyStatesBlock({
  state,
  onStateChange,
}: {
  state?: EmptyStatesState
  onStateChange?: (state: EmptyStatesState) => void
}) {
  const [own, setOwn] = React.useState<EmptyStatesState>("first-run")
  const current = state ?? own
  const [retrying, setRetrying] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function go(next: EmptyStatesState) {
    setOwn(next)
    onStateChange?.(next)
  }

  function retry() {
    setRetrying(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setRetrying(false)
      go("list")
    }, 900)
  }

  const nav: AppShellNavItem[] = sections.map((section) => ({ ...section, active: section.label === "Bookings" }))
  const filtered = current === "no-results"
  const count = current === "list" ? `${rows.length} this week` : current === "first-run" ? "None yet" : filtered ? "0 match the filters" : "Could not load"

  return (
    <AppShell
      id="mare-empty"
      brand={{ name: "Maré", detail: "Admin", logo: <WavesIcon /> }}
      nav={nav}
      account={account}
      title="Bookings"
      header={
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle>Bookings</PageHeaderTitle>
              <PageHeaderDescription>{count}</PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions primary={{ label: "New lesson slot", icon: PlusIcon }} />
          </PageHeaderRow>
        </PageHeader>
      }
    >
      <div className="flex flex-1 flex-col gap-4">
        {(current === "no-results" || current === "list") && (
          <div className="flex flex-wrap items-center gap-3">
            <SearchInput aria-label="Search students" placeholder="Search students" className="w-full sm:w-64" />
            <FilterBar aria-label="Filters for bookings" className="flex-1">
              {filtered &&
                noResultFilters.map((filter) => (
                  <FilterChip key={filter.field} field={filter.field} value={filter.value} onRemove={() => go("list")} />
                ))}
              <FilterAdd>
                <FilterOptions
                  field="Status"
                  options={["Confirmed", "Weather hold", "Cancelled"]}
                  selected={filtered ? ["Weather hold"] : []}
                  onToggle={() => {}}
                />
              </FilterAdd>
              {filtered && <FilterClear onClick={() => go("list")} />}
            </FilterBar>
          </div>
        )}

        {current === "first-run" && (
          <Empty className="border py-16">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CalendarIcon />
              </EmptyMedia>
              <EmptyTitle>No bookings yet</EmptyTitle>
              <EmptyDescription>
                Bookings show here once students book. Open a lesson slot at a school to take the first one.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>
                <PlusIcon data-icon="inline-start" />
                Open a lesson slot
              </Button>
            </EmptyContent>
          </Empty>
        )}

        {current === "no-results" && (
          <Empty className="border py-16">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchIcon />
              </EmptyMedia>
              <EmptyTitle>No booking matches</EmptyTitle>
              <EmptyDescription>Nothing at Sagres is on a weather hold this week.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" onClick={() => go("list")}>
                Clear filters
              </Button>
            </EmptyContent>
          </Empty>
        )}

        {current === "error" && (
          <ErrorState className="border py-16">
            <ErrorStateHeader>
              <ErrorStateMedia>
                <TriangleAlertIcon />
              </ErrorStateMedia>
              <ErrorStateTitle>Bookings could not load</ErrorStateTitle>
              <ErrorStateDescription>The booking service did not answer. Nothing was lost.</ErrorStateDescription>
            </ErrorStateHeader>
            <ErrorStateContent>
              <Button variant="outline" onClick={retry} disabled={retrying}>
                {retrying ? <Spinner data-icon="inline-start" /> : <RefreshCwIcon data-icon="inline-start" />}
                {retrying ? "Trying again" : "Try again"}
              </Button>
            </ErrorStateContent>
          </ErrorState>
        )}

        {current === "list" && <BookingRows />}
      </div>
    </AppShell>
  )
}

export { EmptyStatesBlock }
export type { EmptyStatesState }
