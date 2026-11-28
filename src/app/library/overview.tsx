"use client"

import Link from "next/link"
import { Fragment, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { ArrowUpRightIcon, FilterLinesIcon, GridViewIcon, ListViewIcon } from "@/components/icons"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"

import type { Group } from "./pieces"

type OverviewItem = { slug: string; name: string; group: Group; icon: ReactNode; added?: string; updated?: string }

type View = "list" | "grid"

// The List or Grid choice lives on <html data-library-view>, set before paint
// by the Library layout, and in localStorage. Everything that shows the
// choice is styled from that attribute, so the first paint is already right.
const viewKey = "antonio:library-view"
const listeners = new Set<() => void>()

function readView(): View {
  const root = document.documentElement
  if (root.dataset.libraryView === undefined) {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(viewKey)
    } catch {}
    root.dataset.libraryView = stored === "grid" ? "grid" : "list"
  }
  return root.dataset.libraryView === "grid" ? "grid" : "list"
}

function setView(view: View) {
  document.documentElement.dataset.libraryView = view
  try {
    localStorage.setItem(viewKey, view)
  } catch {}
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const segments: { view: View; name: string; Icon: typeof ListViewIcon; className: string }[] = [
  {
    view: "list",
    name: "List",
    Icon: ListViewIcon,
    className:
      "bg-selected in-data-[library-view=grid]:bg-transparent in-data-[library-view=grid]:hover:bg-muted",
  },
  {
    view: "grid",
    name: "Grid",
    Icon: GridViewIcon,
    className: "hover:bg-muted in-data-[library-view=grid]:bg-selected in-data-[library-view=grid]:hover:bg-selected",
  },
]

// Built like the header dock: a bordered box with two 24 by 22 segments.
function ViewSwitch() {
  const view = useSyncExternalStore(subscribe, readView, () => "list" as View)
  return (
    <div role="group" aria-label="View" className="flex gap-0.5 rounded-lg border border-border p-0.5">
      {segments.map(({ view: value, name, Icon, className }) => (
        <Tooltip key={value}>
          <TooltipTrigger
            render={
              <button
                type="button"
                aria-label={name}
                aria-pressed={view === value}
                onClick={() => setView(value)}
                className={cn("inline-flex h-[22px] w-6 items-center justify-center rounded-md", className)}
              >
                <Icon className="size-4" />
              </button>
            }
          />
          <TooltipContent>{name}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

type GroupIcons = Record<Group | "all", ReactNode>

function TypeFilter({
  groups,
  icons,
  items,
  value,
  onChange,
}: {
  groups: Group[]
  icons: GroupIcons
  items: OverviewItem[]
  value: Group | "all"
  onChange: (value: Group | "all") => void
}) {
  const options = [
    { value: "all" as const, name: "All Types", count: items.length },
    ...groups.map((group) => ({
      value: group,
      name: group,
      count: items.filter((item) => item.group === group).length,
    })),
  ]
  const label = options.find((option) => option.value === value)?.name

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="inline-flex h-7 items-center rounded-lg bg-accent pr-[3px] pl-2.5 text-sm hover:bg-[color-mix(in_oklch,var(--accent),var(--foreground)_5%)] aria-expanded:bg-[color-mix(in_oklch,var(--accent),var(--foreground)_5%)]"
          />
        }
      >
        {label}
        <span className="inline-flex h-[22px] w-6 items-center justify-center">
          <FilterLinesIcon className="size-4" />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Type</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={value} onValueChange={(next: Group | "all") => onChange(next)}>
            {options.map((option) => (
              <Fragment key={option.value}>
                <DropdownMenuRadioItem value={option.value}>
                  {icons[option.value]}
                  {option.name}
                  <span className="ml-auto text-muted-foreground tabular-nums">{option.count}</span>
                </DropdownMenuRadioItem>
                {option.value === "all" && <DropdownMenuSeparator />}
              </Fragment>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Six columns (three below 1024, two below 640), filled A to Z down each
// column: the row count for each width is worked out from the item count.
// Hover is António's fluid hover over the whole grid: the highlight glides to
// the row nearest the pointer, across columns too.
function ListView({ items }: { items: OverviewItem[] }) {
  const rows = (columns: number) => Math.max(1, Math.ceil(items.length / columns))
  const style = { "--rows-2": rows(2), "--rows-3": rows(3), "--rows-6": rows(6) } as CSSProperties
  const hover = useFluidHover<HTMLUListElement>({ rows: "a", axis: "both" })
  return (
    <ul
      ref={hover}
      style={style}
      className="relative grid grid-flow-col grid-cols-2 grid-rows-[repeat(var(--rows-2),30px)] gap-x-1.5 gap-y-2.5 in-data-[library-view=grid]:hidden sm:grid-cols-3 sm:grid-rows-[repeat(var(--rows-3),30px)] lg:grid-cols-6 lg:grid-rows-[repeat(var(--rows-6),30px)]"
    >
      <li aria-hidden="true" role="none" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      {items.map(({ slug, name, added, updated }) => (
        <li key={slug} className="min-w-0">
          <Link
            href={`/library/${slug}`}
            className="group relative flex h-[30px] items-center gap-1.5 rounded-md pr-7 pl-2.5 text-sm"
          >
            <span className="truncate">{name}</span>
            <ChangeTag added={added} updated={updated} />
            <ArrowUpRightIcon className="absolute right-2.5 size-3.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

// Five columns (three below 1024, two below 640), A to Z row by row.
function GridView({ items }: { items: OverviewItem[] }) {
  return (
    <ul className="hidden grid-cols-2 gap-x-5 gap-y-8 in-data-[library-view=grid]:grid sm:grid-cols-3 lg:grid-cols-5">
      {items.map(({ slug, name, icon, added, updated }) => (
        <li key={slug} className="min-w-0">
          <Link href={`/library/${slug}`} className="group flex flex-col gap-2.5 rounded-xl">
            <span className="flex h-[150px] items-center justify-center rounded-xl bg-accent ring-foreground/15 ring-inset group-hover:ring-1 group-focus-visible:ring-1 [&_svg]:size-7">
              {icon}
            </span>
            <span className="flex items-center justify-between gap-2 text-sm font-medium">
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="truncate">{name}</span>
                <ChangeTag added={added} updated={updated} />
              </span>
              <ArrowUpRightIcon className="size-3.5 shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

function LibraryOverview({
  items,
  groups,
  groupIcons,
}: {
  items: OverviewItem[]
  groups: Group[]
  groupIcons: GroupIcons
}) {
  const [filter, setFilter] = useState<Group | "all">("all")
  const shown = filter === "all" ? items : items.filter((item) => item.group === filter)

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <h1 className="text-sm font-medium">Library</h1>
        <ViewSwitch />
      </div>
      <div className="mt-10">
        <TypeFilter groups={groups} icons={groupIcons} items={items} value={filter} onChange={setFilter} />
      </div>
      <div className="mt-6">
        <ListView items={shown} />
        <GridView items={shown} />
      </div>
    </div>
  )
}

export { LibraryOverview }
