"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon, ChevronDownIcon, MenuIcon, MoonIcon, SunIcon } from "@/components/icons"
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
import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { PageGrid } from "@/components/ui/page-grid"
import { PageStrip } from "@/components/ui/page-strip"
import { PagedReader, PagedReaderGridButton, PagedReaderOptions, type PagedReaderView } from "@/components/ui/paged-reader"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"

import { useDemoTheme } from "./demo-theme"
import { handbook, type HandbookPage } from "./reading-sample"
import { Row } from "./row"
import { PageGridCoverDemo } from "./split-layout"

function HandbookBody({ page }: { page: HandbookPage }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium text-foreground">{page.title}</h2>
      {page.body.map((line) => (
        <p key={line}>{line}</p>
      ))}
      {page.table && (
        <div>
          <Table>
            <TableBody>
              {page.table.map(([term, detail]) => (
                <TableRow key={term}>
                  <TableCell className="w-24 ps-0 font-medium">{term}</TableCell>
                  <TableCell className="pe-0 whitespace-normal text-muted-foreground">{detail}</TableCell>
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

// The contents: a floating Sheet from the top left corner, opened on click.
// Chapters as Nav Items, the current chapter open with its pages, a check on
// the pages read, each page's number at the end.
function Contents({ open, onOpenChange, container, pages, page, onPick }: {
  open: boolean
  onOpenChange: (open: boolean) => void
  container: HTMLElement | null
  pages: HandbookPage[]
  page: string
  onPick: (id: string) => void
}) {
  const chapters = [...new Set(pages.map((each) => each.group))]
  const now = pages.find((each) => each.id === page)?.group
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" floating container={container} showCloseButton={false} className="w-80 gap-0 sm:max-w-80">
        <div className="px-4 pt-4 pb-2">
          <SheetTitle className="text-xs font-normal text-muted-foreground">Contents</SheetTitle>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
          <NavList>
            {chapters.map((chapter) => {
              const inChapter = pages.filter((each) => each.group === chapter)
              const first = pages.indexOf(inChapter[0]) + 1
              return (
                <React.Fragment key={chapter}>
                  <NavItem look="plain" render={<button type="button" />} className={chapter === now ? "text-foreground" : undefined} onClick={() => onPick(inChapter[0].id)}>
                    <span className="min-w-0 truncate">{chapter}</span>
                    <NavItemTrailing>{first}</NavItemTrailing>
                  </NavItem>
                  {chapter === now && (
                    <NavItemChildren>
                      {inChapter.map((each) => (
                        <NavItem key={each.id} look="plain" render={<button type="button" />} active={each.id === page} className="pl-6" onClick={() => onPick(each.id)}>
                          <span className="min-w-0 truncate">{each.title}</span>
                          {each.done && <CheckIcon className="size-3.5 shrink-0 text-quiet-foreground" />}
                          <NavItemTrailing>{pages.indexOf(each) + 1}</NavItemTrailing>
                        </NavItem>
                      ))}
                    </NavItemChildren>
                  )}
                </React.Fragment>
              )
            })}
          </NavList>
        </div>
      </SheetContent>
    </Sheet>
  )
}

// Maré's instructor handbook, 20 pages, in a calm frame with no app
// chrome: the title quiet in the top left corner, the grid button, Options
// and the theme in the top right, the reader filling the rest, a menu of the
// folded pages in the folio. Three pages start folded.
function ReadingApp({ id = "mare-handbook", startView, startNight, startContents = false, startGrid = false }: { id?: string; startView?: PagedReaderView; startNight?: boolean; startContents?: boolean; startGrid?: boolean }) {
  const [frame, setFrame] = React.useState<HTMLDivElement | null>(null)
  const [contents, setContents] = React.useState(startContents)
  const [nightPicked, setNight] = React.useState<boolean | null>(startNight ?? null)
  const { night, themeClass } = useDemoTheme(nightPicked)
  const [pages, setPages] = React.useState(handbook)
  const [page, setPage] = React.useState("pop-up")
  const [view, setView] = React.useState<PagedReaderView | undefined>(startView)
  const [shown, setShown] = React.useState<{ view: PagedReaderView; fits: boolean }>({ view: "single", fits: false })
  const [grid, setGrid] = React.useState(startGrid)
  const [tips, setTips] = React.useState(true)
  const folded = pages.filter((each) => each.marked)
  const byId = (pageId: string) => pages.find((each) => each.id === pageId)!

  return (
    <div ref={setFrame} className={cn("brand-sample relative flex h-full transform-gpu flex-col overflow-hidden bg-[color-mix(in_oklab,var(--muted)_60%,var(--background))] text-foreground dark:bg-background", shown.view === "continuous" && "bg-background", themeClass)}>
      <div className="flex h-12 shrink-0 items-center justify-between px-2">
        <div className="flex min-w-0 items-center gap-2">
          <Button variant="ghost" size="icon" className="icons-ink" aria-label="Contents" aria-expanded={contents} onClick={() => setContents(true)}>
            <MenuIcon />
          </Button>
          <span className="truncate text-xs text-muted-foreground">Instructor handbook</span>
        </div>
        <div className="flex items-center gap-1">
          <PagedReaderGridButton pressed={grid} onPressedChange={setGrid} />
          <PagedReaderOptions view={shown.view} spreadFits={shown.fits} onViewChange={setView}>
            <div className="mt-3 flex items-center justify-between gap-3">
              <Label htmlFor={`${id}-tips`}>Coaching tips</Label>
              <Switch id={`${id}-tips`} checked={tips} onCheckedChange={setTips} />
            </div>
          </PagedReaderOptions>
          <Button variant="ghost" size="icon" className="icons-ink" aria-label={night ? "Switch to Day" : "Switch to Night"} onClick={() => setNight(!night)}>
            {night ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <PagedReader
          className="pt-0"
          pages={pages}
          page={page}
          onPageChange={setPage}
          view={view}
          onShownViewChange={(next, fits) => setShown({ view: next, fits })}
          grid={grid}
          onGridChange={setGrid}
          renderPage={(pageId) => <HandbookBody page={byId(pageId)} />}
          renderThumb={(pageId) => <HandbookThumb page={byId(pageId)} />}
          onMarkedChange={(pageId, marked) => setPages((all) => all.map((each) => (each.id === pageId ? { ...each, marked } : each)))}
          foldShortcut="d"
          folioSlot={
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="sm" className="gap-1 px-1.5 text-muted-foreground tabular-nums" aria-label={`Folded pages, ${folded.length}`}>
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
                      <span className="text-xs text-muted-foreground tabular-nums">{pages.indexOf(each) + 1}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          }
        />
      </div>
      <Contents
        open={contents}
        onOpenChange={setContents}
        container={frame}
        pages={pages}
        page={page}
        onPick={(pageId) => {
          setPage(pageId)
          setContents(false)
        }}
      />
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
        <div className="flex h-140 w-224 max-w-full flex-col rounded-lg border bg-[color-mix(in_oklab,var(--muted)_60%,var(--background))] p-4 dark:bg-background">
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
  const lesson = Array.from({ length: 24 }, (_, at) => ({ id: `l${at + 1}`, title: `Page ${at + 1}`, done: at < 12, marked: at === 13 }))
  const long = Array.from({ length: 120 }, (_, at) => ({ id: `p${at + 1}`, title: `Page ${at + 1}`, done: at < 50 }))
  const [one, setOne] = React.useState("l13")
  const [two, setTwo] = React.useState("pop-up")
  const [three, setThree] = React.useState("p50")
  return (
    <>
      <Row label="A One page of 24, page 14 marked">
        <PageStrip pages={lesson} page={one} onPageChange={setOne} />
      </Row>
      <Row label="B A spread">
        <PageStrip pages={handbook} page={two} spread onPageChange={setTwo} />
      </Row>
      <Row label="C 120 pages">
        <PageStrip pages={long} page={three} onPageChange={setThree} />
      </Row>
      <Row label="D A picture, no buttons">
        <PageStrip pages={lesson} page="l5" />
      </Row>
    </>
  )
}

function CornerFoldDemo() {
  const [left, setLeft] = React.useState(false)
  const [right, setRight] = React.useState(true)
  const sheet = (side: "left" | "right", folded: boolean, setFolded: (next: boolean) => void, n: number) => (
    <div className="relative flex h-48 w-40 flex-col max-md:w-30 justify-end rounded-md bg-background p-4 text-xs text-muted-foreground dark:bg-card">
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
        <div className="flex gap-3 rounded-lg bg-(--corner-fold-backdrop) p-3 [--corner-fold-backdrop:color-mix(in_oklab,var(--muted)_60%,var(--background))] dark:[--corner-fold-backdrop:var(--background)]">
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
