"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  TriangleAlertIcon,
  UsersIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellAside, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field"
import { FilterAdd, FilterBar, FilterChip, FilterClear, FilterOptions } from "@/components/ui/filter-bar"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { FocusedColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"

// List starter: a bare list page to start an app from, with no domain in it.
// Rename Project to the app's own record and swap the columns; the
// arrangement stays. The top strip holds the trail ("Projects / All", the
// second part a switcher of the views). The panel's top row holds the
// page's one action. The list's own controls sit on its toolbar: Columns,
// Search as an icon that opens to a field, the filters as chips. Then the
// framed Data Table, which pages its rows. A row opens the record in the
// right panel, so the list stays where it was. New project opens the
// takeover, a short form over the whole shell. On a phone the rows become a
// list and the filters fold into one button.
//
// state shows the page under strain, to check before it ships: "long" (twice
// the rows, names and owners two and a half times as long, large numbers),
// "empty" (no project yet), "error" (the list did not load), "open" (a row
// open in the right panel) and "new" (the New project form).

type StarterListState = "demo" | "long" | "empty" | "error" | "open" | "new"

type Status = "Active" | "Paused" | "Done"

type Project = { id: string; name: string; owner: string; status: Status; updated: string; items: number }

const demoProjects: Project[] = [
  { id: "P-101", name: "Website refresh", owner: "Ana Vieira", status: "Active", updated: "2026-12-04", items: 24 },
  { id: "P-102", name: "Spring campaign", owner: "Miguel Costa", status: "Active", updated: "2026-12-04", items: 18 },
  { id: "P-103", name: "Support handbook", owner: "Luísa Brito", status: "Paused", updated: "2026-12-03", items: 9 },
  { id: "P-104", name: "Annual report", owner: "Pedro Matos", status: "Done", updated: "2026-12-02", items: 31 },
  { id: "P-105", name: "New starter guide", owner: "Ana Vieira", status: "Active", updated: "2026-12-02", items: 12 },
  { id: "P-106", name: "Price review", owner: "João Freitas", status: "Active", updated: "2026-12-01", items: 7 },
  { id: "P-107", name: "Partner portal", owner: "Vasco Reis", status: "Paused", updated: "2026-11-30", items: 15 },
  { id: "P-108", name: "Year planning", owner: "Miguel Costa", status: "Active", updated: "2026-11-29", items: 21 },
  { id: "P-109", name: "Office move", owner: "Luísa Brito", status: "Done", updated: "2026-11-27", items: 40 },
  { id: "P-110", name: "Brand photos", owner: "Pedro Matos", status: "Active", updated: "2026-11-26", items: 6 },
  { id: "P-111", name: "Hiring round", owner: "João Freitas", status: "Active", updated: "2026-11-25", items: 11 },
  { id: "P-112", name: "Survey results", owner: "Vasco Reis", status: "Done", updated: "2026-11-24", items: 8 },
]

const longProjects: Project[] = [...demoProjects, ...demoProjects.map((project) => ({ ...project, id: `${project.id}-2` }))].map((project) => ({
  ...project,
  name: `${project.name} for the northern region, second half of the year, revised`,
  owner: `${project.owner} de Albuquerque e Vasconcelos`,
  items: project.items * 1234,
}))

const tones: Record<Status, "success" | "warning" | "neutral"> = {
  Active: "success",
  Paused: "warning",
  Done: "neutral",
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// "4 Dec 2026", read from the text so the time zone never shifts it.
function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number)
  return `${day} ${months[month - 1]} ${year}`
}

const helper = createDataTableColumns<Project>()

const columns = helper.columns([
  helper.accessor("name", { header: "Name", meta: { kind: "text", emphasis: "strong" } }),
  helper.accessor("status", {
    header: "Status",
    meta: { kind: "status" },
    cell: ({ getValue }) => (
      <Badge look="status" tone={tones[getValue()]}>
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("owner", { header: "Owner", meta: { kind: "person", emphasis: "muted" } }),
  helper.accessor("updated", {
    header: "Updated",
    meta: { kind: "date", numeric: true },
    cell: ({ getValue }) => formatDate(getValue()),
  }),
  helper.accessor("items", { header: "Items", meta: { kind: "number", align: "end", numeric: true } }),
])

const filterFields = [
  { field: "Status", options: ["Active", "Paused", "Done"] },
  { field: "Owner", options: ["Ana Vieira", "João Freitas", "Luísa Brito", "Miguel Costa", "Pedro Matos", "Vasco Reis"] },
] as const

type Filter = { field: (typeof filterFields)[number]["field"]; value: string }

type View = "all" | "mine" | "archived"

const views: { value: View; label: string; shows: (project: Project) => boolean }[] = [
  { value: "all", label: "All", shows: (project) => project.status !== "Done" },
  { value: "mine", label: "Mine", shows: (project) => project.owner === "Ana Vieira" && project.status !== "Done" },
  { value: "archived", label: "Archived", shows: (project) => project.status === "Done" },
]

// The sidebar's sections; Settings is pinned at its foot.
const sections: { label: string; icon: IconComponent }[] = [
  { label: "Overview", icon: HomeIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "People", icon: UsersIcon },
  { label: "Reports", icon: BarChartIcon },
]

function matches(project: Project, filters: Filter[], search: string) {
  const text = search.trim().toLowerCase()
  if (text && !`${project.name} ${project.id}`.toLowerCase().includes(text)) return false
  // Values of one field are either/or; fields are both.
  return filterFields.every(({ field }) => {
    const values = filters.filter((filter) => filter.field === field).map((filter) => filter.value)
    if (values.length === 0) return true
    return values.includes(field === "Status" ? project.status : project.owner)
  })
}

function Screen({ state, aside, phoneLayout }: { state: StarterListState; aside?: AppShellAside | null; phoneLayout?: "menu" | "dock" }) {
  const projects = state === "long" ? longProjects : state === "empty" ? [] : demoProjects
  const [filters, setFilters] = React.useState<Filter[]>(state === "demo" || state === "open" || state === "new" ? [{ field: "Status", value: "Active" }] : [])
  const [search, setSearch] = React.useState("")
  const [view, setView] = React.useState<View>("all")
  const [openId, setOpenId] = React.useState<string | null>(state === "open" ? "P-101" : null)
  const [creating, setCreating] = React.useState(state === "new")
  const addFilter = React.useRef<HTMLButtonElement>(null)
  const currentView = views.find((each) => each.value === view) ?? views[0]
  const inView = projects.filter((project) => currentView.shows(project))
  const shown = inView.filter((project) => matches(project, filters, search))
  const open = projects.find((project) => project.id === openId)

  const toggle = (field: Filter["field"], value: string) =>
    setFilters((current) =>
      current.some((each) => each.field === field && each.value === value)
        ? current.filter((each) => !(each.field === field && each.value === value))
        : [...current, { field, value }]
    )

  const nav: AppShellNavItem[] = sections.map(({ label, icon }) => ({ label, icon, active: label === "Projects" }))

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
    <AppShell
      id="starter-list"
      aside={aside ?? undefined}
      contentAlign="top"
      brand={{ name: "Workspace", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Projects</BreadcrumbSection>
            <BreadcrumbSwitcher label={currentView.label} aria-label={`Projects view: ${currentView.label}`}>
              <DropdownMenuRadioGroup
                value={view}
                onValueChange={(value) => {
                  const next = views.find((each) => each.value === value)
                  if (next) setView(next.value)
                }}
              >
                {views.map((each) => (
                  <DropdownMenuRadioItem key={each.value} value={each.value} closeOnClick>
                    {each.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </BreadcrumbSwitcher>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions primary={{ label: "New project", onClick: () => setCreating(true) }} />
        </PageHeader>
      }
      phoneLayout={
        phoneLayout && {
          layout: phoneLayout === "dock" ? "dock" : undefined,
          action: { label: "New project", icon: PlusIcon, onClick: () => setCreating(true) },
        }
      }
      takeover={{
        open: creating,
        onOpenChange: setCreating,
        title: "New project",
        actions: <Button onClick={() => setCreating(false)}>Create project</Button>,
        children: (
          <FocusedColumn>
            <FieldGroup>
              {[
                { id: "new-name", label: "Name", value: "Autumn catalogue" },
                { id: "new-owner", label: "Owner", value: "Ana Vieira" },
                { id: "new-start", label: "Starts", value: "7 Dec 2026" },
              ].map(({ id, label, value }) => (
                <Field key={id}>
                  <InputGroup>
                    <InputGroupInput id={id} label={label} defaultValue={value} />
                  </InputGroup>
                </Field>
              ))}
              <FieldDescription>The owner gets an email once the project is created.</FieldDescription>
            </FieldGroup>
          </FocusedColumn>
        ),
      }}
      panel={
        open && {
          open: true,
          onOpenChange: (next) => !next && setOpenId(null),
          title: open.name,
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
                  <DescriptionTerm>Owner</DescriptionTerm>
                  <DescriptionDetails>{open.owner}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Updated</DescriptionTerm>
                  <DescriptionDetails numeric>{formatDate(open.updated)}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Items</DescriptionTerm>
                  <DescriptionDetails numeric>{open.items}</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
              <div className="flex gap-2">
                <Button variant="outline">Open project</Button>
                <Button variant="ghost">Archive</Button>
              </div>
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
            <ErrorStateTitle>Projects did not load</ErrorStateTitle>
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
        getRowId={(project) => project.id}
        pageSize={8}
        onRowClick={(project) => setOpenId(project.id)}
        toolbar="columns"
        controls={
          <>
            <SearchInput
              aria-label="Search projects"
              placeholder="Search projects"
              expandable
              value={search}
              onValueChange={setSearch}
              matches={search ? shown.length : undefined}
              total={search ? inView.length : undefined}
            />
            <FilterBar size="default" aria-label="Filters for projects" className="hidden justify-end md:flex">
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
            <FilterBar size="default" aria-label="Filters for projects" className="md:hidden">
              <FilterAdd label={filters.length ? `Filters, ${filters.length}` : "Filters"}>{filterChoices}</FilterAdd>
            </FilterBar>
          </>
        }
        phoneRow={(project) => ({
          title: project.name,
          description: `${project.owner}, ${formatDate(project.updated)}`,
          end: (
            <Badge look="status" tone={tones[project.status]}>
              {project.status}
            </Badge>
          ),
        })}
        empty={
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyMedia>{projects.length ? <SearchIcon /> : <FolderIcon />}</EmptyMedia>
              <EmptyTitle>{projects.length ? "No project matches" : "No projects yet"}</EmptyTitle>
              <EmptyDescription>{projects.length ? "Try another name, or clear the filters." : "New project starts the first one."}</EmptyDescription>
            </EmptyHeader>
          </Empty>
        }
      />
      )}
    </AppShell>
  )
}

// A change of state starts the screen again, so each state opens as itself.
// aside puts a docked aside beside the page (an App Shell aside); the
// starter has none of its own. phoneLayout is App Shell's own choice for a
// phone ("menu", or "dock", with New project in the bar); unset, the phone
// gets the shell's default.
function StarterListBlock({ state = "demo", aside, phoneLayout }: { state?: StarterListState; aside?: AppShellAside | null; phoneLayout?: "menu" | "dock" }) {
  return <Screen key={state} state={state} aside={aside} phoneLayout={phoneLayout} />
}

export { StarterListBlock }
