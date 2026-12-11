"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Fragment, useState, type ReactNode } from "react"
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
import { Table, TableBody, TableCell, TableGroupRow, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { PageIntro, SectionHead } from "@/app/page-intro"
import { TopRowActions } from "@/app/site-shell"
import { ViewSwitch } from "@/app/library/overview"
import { LiveTile } from "@/app/library/miniatures"
import { BlocksGrid } from "@/app/blocks/overview"
import type { CatalogueRow, PackInfo } from "@/catalogue"

import { ExperimentalTag } from "./tags"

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

// One facet as a menu: the choices with how many rows each would leave,
// given the other facets. A choice that would leave none is not offered.
function FacetMenu({
  label,
  any,
  facet,
  options,
  rows,
  facets,
  query,
  onChange,
}: {
  label: string
  any: string
  facet: Facet
  options: Option[]
  rows: CatalogueRow[]
  facets: Facets
  query: string
  onChange: (facet: Facet, value: string) => void
}) {
  const others = rows.filter((item) => matches(item, facets, query, facet))
  const counted = options
    .map((option) => ({ ...option, count: others.filter((item) => matches(item, { ...facets, [facet]: option.value }, query)).length }))
    .filter((option) => option.count > 0 || option.value === facets[facet])
  const current = options.find((option) => option.value === facets[facet])
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className={cn(
              "inline-flex h-7 items-center rounded-lg pr-0.75 pl-2.5 text-sm hover:bg-tint-accent aria-expanded:bg-tint-accent",
              current ? "bg-selected" : "bg-accent"
            )}
          />
        }
      >
        {current?.name ?? label}
        <span className="inline-flex h-(--size-pill) w-6 items-center justify-center">
          <FilterLinesIcon className="size-4" />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={facets[facet]} onValueChange={(value: string) => onChange(facet, value)}>
            <DropdownMenuRadioItem value={anyValue}>
              {any}
              <span className="ml-auto text-muted-foreground tabular-nums">{others.length}</span>
            </DropdownMenuRadioItem>
            <DropdownMenuSeparator />
            {counted.map((option) => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>
                {option.name}
                <span className="ml-auto text-muted-foreground tabular-nums">{option.count}</span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const usedLabel = (screen: string) => {
  const [app, ...rest] = screen.split("/")
  return app === "site" ? `Site, ${rest.join(" ")}` : `${app.replace(/-/g, " ").replace(/^./, (l) => l.toUpperCase())}, ${rest.join(" ")}`
}

function Status({ item }: { item: CatalogueRow }) {
  if (item.status === "experimental") return <ExperimentalTag />
  return <span className="text-muted-foreground">{item.layer === "core" ? "Core" : "Stable"}</span>
}

// List: one framed table, a folding group per job, a row per item.
function ListView({ groups, packs }: { groups: { job: string; rows: CatalogueRow[] }[]; packs: PackInfo[] }) {
  const [closed, setClosed] = useState<string[]>([])
  const packName = (slug?: string) => packs.find((pack) => pack.slug === slug)?.name ?? ""
  return (
    <div className="hidden in-data-[library-view=list]:block">
      <Table className="md:table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="md:w-52">Name</TableHead>
            <TableHead className="hidden md:table-cell">What it is</TableHead>
            <TableHead className="hidden w-20 md:table-cell">Kind</TableHead>
            <TableHead className="w-24 md:w-28">Pack</TableHead>
            <TableHead className="w-28 md:w-32">Status</TableHead>
            <TableHead className="hidden w-44 lg:table-cell">Used by</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.map(({ job, rows }) => {
            const open = !closed.includes(job)
            return (
              <Fragment key={job}>
                <TableGroupRow
                  span={6}
                  open={open}
                  onOpenChange={(next) => setClosed((list) => (next ? list.filter((g) => g !== job) : [...list, job]))}
                  label={job}
                  detail={rows.length}
                />
                {open &&
                  rows.map((item) => (
                    <TableRow key={`${item.kind}-${item.slug}`} className="relative">
                      <TableCell className="truncate font-medium">
                        <Link href={item.path} className="after:absolute after:inset-0">
                          {item.name}
                        </Link>
                      </TableCell>
                      <TableCell className="hidden truncate text-muted-foreground md:table-cell">{item.line}</TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">{item.kind === "block" ? "Block" : "Piece"}</TableCell>
                      <TableCell className="text-muted-foreground">{packName(item.pack)}</TableCell>
                      <TableCell>
                        <Status item={item} />
                      </TableCell>
                      <TableCell className="hidden truncate text-muted-foreground lg:table-cell" title={item.usedBy.map(usedLabel).join("; ")}>
                        {item.usedBy.length ? `${item.usedBy.length} screen${item.usedBy.length === 1 ? "" : "s"}` : ""}
                      </TableCell>
                    </TableRow>
                  ))}
              </Fragment>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

// Grid: a section per job, the pieces' live tiles then the blocks' screens.
function GridView({ groups, icons }: { groups: { job: string; rows: CatalogueRow[] }[]; icons: Record<string, ReactNode> }) {
  const tag = (item: CatalogueRow) => (
    <>
      {item.status === "experimental" && <ExperimentalTag className="relative z-1" />}
      <ChangeTag page={item.path} />
    </>
  )
  return (
    <div className="flex flex-col gap-10 in-data-[library-view=list]:hidden">
      {groups.map(({ job, rows }) => {
        const pieces = rows.filter((item) => item.kind === "piece")
        const blocks = rows.filter((item) => item.kind === "block")
        return (
          <section key={job} aria-labelledby={`catalogue-${job}`} className="flex flex-col gap-3">
            <SectionHead id={`catalogue-${job}`} title={job} />
            {pieces.length > 0 && (
              <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {pieces.map((item) => (
                  <li key={item.slug} className="min-w-0">
                    <LiveTile slug={item.slug} href={item.path} name={item.name} tag={tag(item)} caption={item.line} icon={icons[`piece/${item.slug}`]} />
                  </li>
                ))}
              </ul>
            )}
            {blocks.length > 0 && <BlocksGrid items={blocks.map(({ slug, name, line }) => ({ slug, name, description: line }))} />}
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
  const menu = { rows, facets, query, onChange: set }

  return (
    <div className="flex flex-col">
      <PageIntro title={title}>{line}</PageIntro>
      <TopRowActions>
        <SearchInput expandable aria-label="Search the catalogue" placeholder="Search" value={query} onValueChange={(value) => set("q", value)} />
        <FacetMenu label="Kind" any="Pieces and blocks" facet="kind" options={kindOptions} {...menu} />
        <FacetMenu label="Job" any="Every job" facet="job" options={jobs.map((job) => ({ value: job.toLowerCase(), name: job }))} {...menu} />
        {!pack && <FacetMenu label="Pack" any="Every pack" facet="pack" options={packs.map(({ slug, name }) => ({ value: slug, name }))} {...menu} />}
        <FacetMenu label="Status" any="Any status" facet="status" options={statusOptions} {...menu} />
        <ViewSwitch />
      </TopRowActions>
      {groups.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">Nothing matches. Clear a filter, or search by what it does.</p>
      ) : (
        <div>
          <ListView groups={groups} packs={packs} />
          <GridView groups={groups} icons={icons} />
        </div>
      )}
    </div>
  )
}

export { CatalogueView }
