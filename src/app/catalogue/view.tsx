"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Fragment, useMemo, type ReactNode } from "react"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { FilterLinesIcon } from "@/components/icons"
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
import { SearchInput } from "@/components/ui/search-input"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Badge } from "@/components/ui/badge"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"

import { PageIntro, SectionHead } from "@/app/page-intro"
import { TopRowActions } from "@/app/site-shell"
import { ViewSwitch } from "@/app/library/overview"
import { LiveTile } from "@/app/library/miniatures"
import { BlockMiniature } from "@/app/blocks/overview"
import { Tile, tileGrid } from "@/components/tile"
import type { CatalogueRow, PackInfo } from "@/catalogue"


// The facets, each in the address (?job=forms&status=stable), so any view
// can be shared and an agent can open it directly. Values are lower case.
type Facet = "kind" | "job" | "pack" | "status"
type Facets = Record<Facet, string>
const anyValue = "any"

type Option = { value: string; name: string }

// A row matches the facets, the text typed and, on a pack's page, the pack.
function matches(item: CatalogueRow, facets: Facets, query: string, skip?: Facet) {
  const is = (facet: Facet, value: string | undefined) => skip === facet || facets[facet] === anyValue || facets[facet] === value
  const status = facets.status === "core" ? (item.layer === "core" ? "core" : "other") : item.status
  if (!is("kind", item.kind) || !is("job", item.job?.toLowerCase()) || !is("pack", item.pack) || !is("status", status)) return false
  if (!query) return true
  const text = `${item.name} ${item.line} ${item.synonyms.join(" ")}`.toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word))
}

// The filters, folded into one menu: each facet a radio group, its choices
// with how many rows each would leave, given the others. A choice that
// would leave none is not offered. The button reads "Filter", or how many
// filters are on.
type MenuFacet = { label: string; any: string; facet: Facet; options: Option[] }

function FilterMenu({
  menus,
  rows,
  facets,
  query,
  fixed,
  onChange,
}: {
  menus: MenuFacet[]
  rows: CatalogueRow[]
  facets: Facets
  query: string
  fixed?: Facet
  onChange: (facet: Facet, value: string) => void
}) {
  const on = menus.filter(({ facet }) => facet !== fixed && facets[facet] !== anyValue).length
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className={cn(
              "inline-flex h-7 items-center rounded-lg pr-0.75 pl-2.5 text-sm hover:bg-tint-accent aria-expanded:bg-tint-accent",
              on ? "bg-selected" : "bg-accent"
            )}
          />
        }
      >
        {on ? `${on} filter${on === 1 ? "" : "s"}` : "Filter"}
        <span className="inline-flex h-(--size-pill) w-6 items-center justify-center">
          <FilterLinesIcon className="size-4" />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {menus.map(({ label, any, facet, options }, index) => {
          const others = rows.filter((item) => matches(item, facets, query, facet))
          const counted = options
            .map((option) => ({ ...option, count: others.filter((item) => matches(item, { ...facets, [facet]: option.value }, query)).length }))
            .filter((option) => option.count > 0 || option.value === facets[facet])
          return (
            <Fragment key={facet}>
              {index > 0 && <DropdownMenuSeparator />}
              <DropdownMenuGroup>
                <DropdownMenuLabel>{label}</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={facets[facet]} onValueChange={(value: string) => onChange(facet, value)}>
                  <DropdownMenuRadioItem value={anyValue}>
                    {any}
                    <span className="ml-auto text-muted-foreground tabular-nums">{others.length}</span>
                  </DropdownMenuRadioItem>
                  {counted.map((option) => (
                    <DropdownMenuRadioItem key={option.value} value={option.value}>
                      {option.name}
                      <span className="ml-auto text-muted-foreground tabular-nums">{option.count}</span>
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            </Fragment>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// The Catalogue's own view: every piece and block A to Z in one index, a
// letter over each run, a name on each line (its line shows on hover), as a book's
// index reads. Nothing is grouped by job or pack: a name is found by its
// first letter, or by Search.
function IndexView({ rows }: { rows: CatalogueRow[] }) {
  const sorted = [...rows].sort((a, b) => a.name.localeCompare(b.name))
  const letters: { letter: string; rows: CatalogueRow[] }[] = []
  for (const item of sorted) {
    const letter = item.name[0].toUpperCase()
    const last = letters.at(-1)
    if (last?.letter === letter) last.rows.push(item)
    else letters.push({ letter, rows: [item] })
  }
  return (
    <div className="columns-1 gap-12 sm:columns-2 xl:columns-3">
      {letters.map(({ letter, rows }) => (
        <section key={letter} aria-labelledby={`index-${letter}`} className="mb-6 break-inside-avoid">
          <h2 id={`index-${letter}`} className="mb-1 border-b border-border pb-1.5 text-sm leading-4 font-medium text-muted-foreground">
            {letter}
          </h2>
          <ul>
            {rows.map((item) => (
              <li key={`${item.kind}-${item.slug}`}>
                <Link
                  href={item.path}
                  title={item.line}
                  className="-mx-2 flex h-7 min-w-0 items-center gap-2 rounded-md px-2 text-sm hover:bg-muted"
                >
                  <span className="min-w-0 truncate">{item.name}</span>
                  <span className="ml-auto flex shrink-0 items-center gap-1.5">
                    <ChangeTag page={item.path} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

const usedLabel = (screen: string) => {
  const [app, ...rest] = screen.split("/")
  return app === "site" ? `Site, ${rest.join(" ")}` : `${app.replace(/-/g, " ").replace(/^./, (l) => l.toUpperCase())}, ${rest.join(" ")}`
}

// Status as a Badge, one look each, as the Data Table shows record states:
// Core filled, Stable outlined. An item no screen uses yet carries no mark;
// its Used by cell says so.
function Status({ item }: { item: CatalogueRow }) {
  if (item.status === "experimental") return null
  return item.layer === "core" ? <Badge variant="secondary">Core</Badge> : <Badge variant="outline">Stable</Badge>
}

const usedText = (item: CatalogueRow) =>
  item.usedBy.length ? `${item.usedBy.length} screen${item.usedBy.length === 1 ? "" : "s"}` : "None yet"

type Groups = { job: string; rows: CatalogueRow[] }[]

const helper = createDataTableColumns<CatalogueRow>()

function catalogueColumns(packs: PackInfo[]) {
  const packName = (slug?: string) => packs.find((pack) => pack.slug === slug)?.name ?? ""
  return helper.columns([
    helper.accessor("name", {
      header: "Name",
      meta: { emphasis: "strong" },
      // The name, then its New or Updated mark while it shows.
      cell: ({ row }) => (
        <span className="inline-flex items-center gap-1.5">
          <Link href={row.original.path} onClick={(event) => event.stopPropagation()}>
            {row.original.name}
          </Link>
          <ChangeTag page={row.original.path} />
        </span>
      ),
    }),
    helper.accessor((item) => item.short ?? item.line, {
      id: "what",
      header: "What it is",
      meta: { truncate: true, emphasis: "muted" },
      cell: ({ row, getValue }) => <span title={row.original.line}>{getValue()}</span>,
    }),
    // Kind and pack in one, as a person would say it: "Base piece".
    helper.accessor((item) => `${packName(item.pack)} ${item.kind}`, {
      id: "kind",
      header: "Kind",
      cell: ({ getValue }) => <span className="text-muted-foreground">{getValue()}</span>,
    }),
    helper.accessor("status", { header: "Status", cell: ({ row }) => <Status item={row.original} /> }),
    helper.accessor((item) => item.usedBy.length, {
      id: "used",
      header: "Used by",
      meta: { numeric: true },
      cell: ({ row }) => (
        <span className={row.original.usedBy.length ? undefined : "text-muted-foreground"} title={row.original.usedBy.map(usedLabel).join("; ")}>
          {usedText(row.original)}
        </span>
      ),
    }),
  ])
}

// List: António's Data Table in its frame, a folding group per job, a row
// per item, its few words beside its name. A click anywhere on a row opens
// it (the name is also a real link); the group rows only fold. Below 768 each row is an Item.
function ListView({ groups, packs }: { groups: Groups; packs: PackInfo[] }) {
  const router = useRouter()
  const columns = useMemo(() => catalogueColumns(packs), [packs])
  return (
    <div className="hidden in-data-[library-view=list]:block">
      <DataTable
        columns={columns}
        data={groups.flatMap(({ rows }) => rows)}
        getRowId={(item) => `${item.kind}-${item.slug}`}
        onRowClick={(item) => router.push(item.path)}
        toolbar="none"
        evenColumns
        groupBy={(item) => item.job ?? ""}
        groups={groups.map(({ job, rows }) => ({ id: job, label: job, detail: rows.length, defaultOpen: true }))}
        phoneRow={(item) => ({ title: item.name, description: item.short ?? item.line, end: <Status item={item} /> })}
        className="w-full"
      />
    </div>
  )
}

// Cards: a section per job, its count beside its name, one grid of cloth
// cards: the pieces' live miniatures, then the blocks' screens, each with
// its name and one line.
function GridView({ groups, icons }: { groups: { job: string; rows: CatalogueRow[] }[]; icons: Record<string, ReactNode> }) {
  return (
    <div className="flex flex-col gap-16 in-data-[library-view=list]:hidden">
      {groups.map(({ job, rows }) => {
        const ordered = [...rows.filter((item) => item.kind === "piece"), ...rows.filter((item) => item.kind === "block")]
        return (
          <section key={job} aria-labelledby={`catalogue-${job}`} className="flex flex-col gap-6">
            <SectionHead id={`catalogue-${job}`} title={job} count={rows.length} />
            <ul className={tileGrid}>
              {ordered.map((item) => (
                <li key={`${item.kind}-${item.slug}`} className="min-w-0">
                  {item.kind === "piece" ? (
                    <LiveTile slug={item.slug} href={item.path} name={item.name} caption={item.short ?? item.line} icon={icons[`piece/${item.slug}`]} />
                  ) : (
                    <Tile href={item.path} name={item.name} caption={item.short ?? item.line}>
                      <BlockMiniature slug={item.slug} />
                    </Tile>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

const kindOptions: Option[] = [
  { value: "piece", name: "Pieces" },
  { value: "block", name: "Blocks" },
]
const statusOptions: Option[] = [
  { value: "core", name: "Core" },
  { value: "stable", name: "Stable" },
  { value: "experimental", name: "Experimental" },
]

// The Catalogue: every piece and block a person can add, filtered by kind,
// job, pack and status, as a grid of tiles or a list. A pack's page is the
// same view with its pack fixed.
function CatalogueView({
  rows,
  jobs,
  packs,
  icons,
  pack,
  title,
  line,
}: {
  rows: CatalogueRow[]
  jobs: string[]
  packs: PackInfo[]
  icons: Record<string, ReactNode>
  pack?: string
  title: string
  line: string
}) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const facets: Facets = {
    kind: params.get("kind") ?? anyValue,
    job: params.get("job") ?? anyValue,
    pack: pack ?? params.get("pack") ?? anyValue,
    status: params.get("status") ?? anyValue,
  }
  const query = params.get("q") ?? ""

  function set(name: Facet | "q", value: string) {
    const next = new URLSearchParams(params)
    if (!value || value === anyValue) next.delete(name)
    else next.set(name, value)
    const search = next.toString()
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false })
  }

  const shown = rows.filter((item) => matches(item, facets, query))
  const groups = jobs.map((job) => ({ job, rows: shown.filter((item) => item.job === job) })).filter(({ rows }) => rows.length > 0)
  const menus: MenuFacet[] = [
    { label: "Kind", any: "Pieces and blocks", facet: "kind", options: kindOptions },
    { label: "Status", any: "Any status", facet: "status", options: statusOptions },
    ...(pack ? [] : [{ label: "Pack", any: "Every pack", facet: "pack" as Facet, options: packs.map(({ slug, name }) => ({ value: slug, name })) }]),
    { label: "Job", any: "Every job", facet: "job", options: jobs.map((job) => ({ value: job.toLowerCase(), name: job })) },
  ]
  // Cards by job to look through, and a list to find a thing by its name:
  // the Catalogue's list is the A to Z index, a pack's is the table.
  const index = !pack

  return (
    <div className="flex flex-col">
      <PageIntro title={title}>{line}</PageIntro>
      <TopRowActions>
        <SearchInput
          className={index ? "min-w-0 flex-1 md:w-80 md:flex-none" : undefined}
          expandable={!index}
          aria-label="Search the catalogue"
          placeholder={index ? `Search all ${rows.length}` : "Search"}
          value={query}
          onValueChange={(value) => set("q", value)}
          matches={shown.length}
          total={rows.length}
        />
        <FilterMenu menus={menus} rows={rows} facets={facets} query={query} fixed={pack ? "pack" : undefined} onChange={set} />
        <ViewSwitch />
      </TopRowActions>
      {shown.length === 0 ? (
        // The No results pattern: the filters stay in the top row, one line
        // says nothing matches, one way out.
        <Empty kind="filtered" size="page" className="py-16">
          <EmptyMedia variant="tile">
            <FilterLinesIcon />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>Nothing matches</EmptyTitle>
            <EmptyDescription>Clear a filter, or search by what it does.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="secondary" onClick={() => router.replace(pathname, { scroll: false })}>
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div>
          {index ? (
            <div className="hidden in-data-[library-view=list]:block">
              <IndexView rows={shown} />
            </div>
          ) : (
            <ListView groups={groups} packs={packs} />
          )}
          <GridView groups={groups} icons={icons} />
        </div>
      )}
    </div>
  )
}

export { CatalogueView }
