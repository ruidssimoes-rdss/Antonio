"use client"

import * as React from "react"

import { AsteriskIcon, BookOpenIcon, ChevronDownIcon, HomeIcon, MoonIcon, SunIcon, UsersIcon } from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { CornerFold, CornerFoldMark } from "@/components/ui/corner-fold"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { PageGrid } from "@/components/ui/page-grid"
import { PageStrip } from "@/components/ui/page-strip"
import { PagedReader, PagedReaderGridButton, PagedReaderOptions, type PagedReaderView } from "@/components/ui/paged-reader"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { useStageTheme } from "@/components/ui/stage-theme"

import { handbook, type HandbookPage } from "./reading-sample"
import { Row } from "./row"
import { PageGridCoverDemo } from "./split-layout"

function HandbookBody({ page }: { page: HandbookPage }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-medium text-foreground">{page.title}</h2>
      {page.body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      {page.table && (
        <div className="overflow-hidden rounded-lg border border-border">
          <Table>
            <TableBody>
              {page.table.map(([term, detail]) => (
                <TableRow key={term}>
                  <TableCell className="w-24 font-medium">{term}</TableCell>
                  <TableCell>{detail}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}

// A sketch of a page for its thumbnail: the title, the lines, a table's rows.
function HandbookThumb({ page }: { page: HandbookPage }) {
  return (
    <div aria-hidden="true" className="flex h-full flex-col gap-1.5 p-3">
      <span className="mb-1 h-1.5 w-3/5 rounded-full bg-muted-foreground/40" />
      {page.body.slice(0, 3).map((line) => (
        <span key={line} className="flex flex-col gap-1">
          <span className="h-1 w-full rounded-full bg-border" />
          <span className="h-1 w-4/5 rounded-full bg-border" />
        </span>
      ))}
      {page.table && (
        <span className="mt-1 flex flex-col gap-1 rounded-sm border border-border p-1">
          {page.table.map(([term]) => (
            <span key={term} className="h-1 w-full rounded-full bg-muted" />
          ))}
        </span>
      )}
    </div>
  )
}

const nav = (): AppShellNavItem[] => [
  { label: "Today", icon: HomeIcon },
  {
    label: "Handbook",
    icon: BookOpenIcon,
    items: ["1 · Before the lesson", "2 · In the water", "3 · Safety", "4 · After the lesson"].map((label, at) => ({
      label,
      active: at === 1,
      count: String([1, 7, 13, 17][at]),
    })),
  },
  { label: "Students", icon: UsersIcon },
]

// Maré's instructor handbook, 20 pages, in App Shell with the aside closed:
// the reader in the panel, Options and the grid button in the top strip, a
// menu of the folded pages in the folio. Three pages start folded.
function ReadingApp({ id = "mare-handbook", startView, startNight }: { id?: string; startView?: PagedReaderView; startNight?: boolean }) {
  const stageNight = useStageTheme()?.startsWith("dark") ?? false
  const [nightPicked, setNight] = React.useState<boolean | null>(startNight ?? null)
  const night = nightPicked ?? stageNight
  const [pages, setPages] = React.useState(handbook)
  const [page, setPage] = React.useState("pop-up")
  const [view, setView] = React.useState<PagedReaderView | undefined>(startView)
  const [shown, setShown] = React.useState<{ view: PagedReaderView; fits: boolean }>({ view: "single", fits: false })
  const [grid, setGrid] = React.useState(false)
  const [tips, setTips] = React.useState(true)
  const folded = pages.filter((each) => each.marked)
  const byId = (pageId: string) => pages.find((each) => each.id === pageId)!

  return (
    <div className={night ? "brand-sample dark h-full bg-background text-foreground" : "brand-sample light h-full bg-background text-foreground"}>
      <AppShell
        id={id}
        mainAs="section"
        brand={{ name: "Maré", logo: <AsteriskIcon /> }}
        nav={nav()}
        contentAlign="fill"
        stripActions={
          <>
            <PagedReaderGridButton pressed={grid} onPressedChange={setGrid} />
            <PagedReaderOptions view={shown.view} spreadFits={shown.fits} onViewChange={setView}>
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor={`${id}-tips`}>Coaching tips</Label>
                <Switch id={`${id}-tips`} checked={tips} onCheckedChange={setTips} />
              </div>
            </PagedReaderOptions>
          </>
        }
        stripEnd={
          <Button variant="ghost" size="icon" aria-label={night ? "Switch to Day" : "Switch to Night"} onClick={() => setNight(!night)}>
            {night ? <SunIcon /> : <MoonIcon />}
          </Button>
        }
      >
        <PagedReader
          pages={pages}
          page={page}
          onPageChange={setPage}
          view={view}
          onShownViewChange={(next, fits) => setShown({ view: next, fits })}
          grid={grid}
          onGridChange={setGrid}
          renderPage={(pageId) => <HandbookBody page={byId(pageId)} />}
          renderHead={(pageId, side) => (side === "left" ? `Instructor handbook · ${byId(pageId).group}` : byId(pageId).title)}
          renderThumb={(pageId) => <HandbookThumb page={byId(pageId)} />}
          onMarkedChange={(pageId, marked) => setPages((all) => all.map((each) => (each.id === pageId ? { ...each, marked } : each)))}
          foldShortcut="d"
          folioSlot={
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="sm" className="gap-1 px-1.5 tabular-nums" aria-label={`Folded pages, ${folded.length}`}>
                    <CornerFoldMark />
                    {folded.length}
                    <ChevronDownIcon />
                  </Button>
                }
              />
              <DropdownMenuContent align="center" side="top" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Folded pages</DropdownMenuLabel>
                  {folded.length === 0 && <DropdownMenuItem disabled>None yet</DropdownMenuItem>}
                  {folded.map((each) => (
                    <DropdownMenuItem key={each.id} onClick={() => setPage(each.id)}>
                      <CornerFoldMark />
                      <span className="min-w-0 flex-1 truncate">{each.title}</span>
                      <span className="text-xs text-quiet-foreground tabular-nums">{pages.indexOf(each) + 1}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          }
        />
      </AppShell>
    </div>
  )
}

function ReadingBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border md:in-data-[stage-width=wide]:h-225 md:in-data-[stage-width=wide]:w-360">
      {children}
    </div>
  )
}

function PagedReaderDemo() {
  return (
    <>
      <Row label="A Instructor handbook, 20 pages">
        <ReadingBox>
          <ReadingApp />
        </ReadingBox>
      </Row>
      <Row label="B Continuous">
        <ReadingBox>
          <ReadingApp id="mare-handbook-continuous" startView="continuous" />
        </ReadingBox>
      </Row>
    </>
  )
}

function PageGridDemo() {
  const [page, setPage] = React.useState("pop-up")
  return (
    <>
      <Row label="A All pages, three folded">
        <div className="flex h-140 w-224 max-w-full flex-col rounded-lg border bg-sheet p-3">
          <PageGrid
            pages={handbook}
            page={page}
            spread
            onPageChange={setPage}
            renderThumb={(pageId) => <HandbookThumb page={handbook.find((each) => each.id === pageId)!} />}
          />
        </div>
      </Row>
      <PageGridCoverDemo />
    </>
  )
}

function PageStripDemo() {
  const [page, setPage] = React.useState("pop-up")
  const long = Array.from({ length: 120 }, (_, at) => ({ id: `p${at}`, title: `Page ${at + 1}`, done: at < 50, marked: at === 12 || at === 77 }))
  return (
    <>
      <Row label="A Spread, click a tick">
        <PageStrip pages={handbook} page={page} spread onPageChange={setPage} />
      </Row>
      <Row label="B One page">
        <PageStrip pages={handbook} page="white-water" />
      </Row>
      <Row label="C 120 pages, grouped">
        <PageStrip pages={long} page="p50" />
      </Row>
    </>
  )
}

function CornerFoldDemo() {
  const [left, setLeft] = React.useState(false)
  const [right, setRight] = React.useState(true)
  const sheet = (side: "left" | "right", folded: boolean, setFolded: (next: boolean) => void, n: number) => (
    <div className="relative flex h-48 w-40 flex-col justify-end rounded-lg border border-border bg-card p-4 text-xs text-quiet-foreground">
      <CornerFold
        side={side}
        folded={folded}
        onFoldedChange={setFolded}
        label={{ fold: `Fold the corner of page ${n}`, unfold: `Unfold the corner of page ${n}` }}
        tooltip="Fold the corner"
        shortcut={side === "right" ? "d" : undefined}
      />
      <span className={side === "right" ? "text-right" : undefined}>{n}</span>
    </div>
  )
  return (
    <>
      <Row label="A Left and right pages, D folds the right">
        <div className="flex gap-3 rounded-lg bg-(--corner-fold-backdrop) p-3 [--corner-fold-backdrop:color-mix(in_oklab,var(--primary)_5%,var(--sheet))]">
          {sheet("left", left, setLeft, 8)}
          {sheet("right", right, setRight, 9)}
        </div>
      </Row>
      <Row label="B The mark">
        <div className="flex items-center gap-3 text-sm">
          <CornerFoldMark className="size-2.5" />
          <CornerFoldMark />
          <CornerFoldMark className="size-3.5" />
        </div>
      </Row>
    </>
  )
}

export { CornerFoldDemo, PageGridDemo, PageStripDemo, PagedReaderDemo, ReadingApp }
