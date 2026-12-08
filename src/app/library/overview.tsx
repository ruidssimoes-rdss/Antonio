"use client"

import Link from "next/link"
import { Fragment, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { ArrowUpRightIcon, FilterLinesIcon, ListViewIcon } from "@/components/icons"
import { GridViewIcon } from "@/components/icons"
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

import { PageIntro, SectionHead } from "@/app/page-intro"
import { TopRowActions } from "@/app/site-shell"

import { LiveTile } from "./miniatures"
import type { Group } from "./pieces"

type OverviewItem = { slug: string; name: string; group: Group; description: string; icon: ReactNode }

type View = "list" | "grid"

// The Grid or List choice lives on <html data-library-view>, set before paint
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
    root.dataset.libraryView = stored === "list" ? "list" : "grid"
  }
  return root.dataset.libraryView === "list" ? "list" : "grid"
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

// Grid first, and the default for a first visit.
const segments: { view: View; name: string; Icon: typeof ListViewIcon; className: string }[] = [
  {
    view: "grid",
    name: "Grid",
    Icon: GridViewIcon,
    className:
      "bg-selected in-data-[library-view=list]:bg-transparent in-data-[library-view=list]:hover:bg-muted",
  },
  {
    view: "list",
    name: "List",
    Icon: ListViewIcon,
    className: "hover:bg-muted in-data-[library-view=list]:bg-selected in-data-[library-view=list]:hover:bg-selected",
  },
]

// Built like the header dock: a bordered box with two 24 by 22 segments.
function ViewSwitch() {
  const view = useSyncExternalStore(subscribe, readView, () => "grid" as View)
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
                className={cn("inline-flex h-(--size-pill) w-6 items-center justify-center rounded-md", className)}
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
            className="inline-flex h-7 items-center rounded-lg bg-accent pr-0.75 pl-2.5 text-sm hover:bg-tint-accent aria-expanded:bg-tint-accent"
          />
        }
      >
        {label}
        <span className="inline-flex h-(--size-pill) w-6 items-center justify-center">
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
      className="relative hidden grid-flow-col grid-cols-2 grid-rows-[repeat(var(--rows-2),var(--size-row))] gap-x-1.5 gap-y-2.5 in-data-[library-view=list]:grid sm:grid-cols-3 sm:grid-rows-[repeat(var(--rows-3),var(--size-row))] lg:grid-cols-6 lg:grid-rows-[repeat(var(--rows-6),var(--size-row))]"
    >
      <li role="none" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      {items.map(({ slug, name }) => (
        <li key={slug} className="min-w-0">
          <Link
            href={`/library/${slug}`}
            data-change-row
            className="group relative flex h-(--size-row) items-center gap-1.5 rounded-md pr-7 pl-2.5 text-sm"
          >
            <span className="truncate">{name}</span>
            <ChangeTag page={`/library/${slug}`} />
            <ArrowUpRightIcon className="absolute right-2.5 size-3.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

// One section per group, 40 apart, as on Blocks and Patterns: four columns
// (three below 1024, two below 640), A to Z row by row. Each tile shows a
// live miniature of its piece (miniatures.tsx), or its icon, and its line.
function GridView({ items, groups }: { items: OverviewItem[]; groups: Group[] }) {
  return (
    <div className="flex flex-col gap-10 in-data-[library-view=list]:hidden">
      {groups.map((group) => {
        const inGroup = items.filter((item) => item.group === group)
        if (inGroup.length === 0) return null
        return (
          <section key={group} aria-labelledby={`library-${group}`} className="flex flex-col gap-3">
            <SectionHead id={`library-${group}`} title={group} />
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {inGroup.map(({ slug, name, description, icon }) => (
                <li key={slug} className="min-w-0">
                  <LiveTile
                    slug={slug}
                    href={`/library/${slug}`}
                    name={name}
                    tag={<ChangeTag page={`/library/${slug}`} />}
                    caption={description}
                    icon={icon}
                  />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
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
      <PageIntro title="Library">Every António piece, with its kinds, states and code.</PageIntro>
      <TopRowActions>
        <TypeFilter groups={groups} icons={groupIcons} items={items} value={filter} onChange={setFilter} />
        <ViewSwitch />
      </TopRowActions>
      <div className="mt-10">
        <ListView items={shown} />
        <GridView items={shown} groups={groups} />
      </div>
    </div>
  )
}

export { LibraryOverview, ViewSwitch }
