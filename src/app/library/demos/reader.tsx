"use client"

import * as React from "react"
import { cn } from "cn"

import { BookOpenIcon, ClockIcon, FileTextIcon, MaximizeIcon, MoonIcon, SearchIcon, SunIcon, VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CommandGroup, CommandItem, CommandShortcut } from "@/components/ui/command"
import { PagedReader, PagedReaderGridButton, PagedReaderOptions, type PagedOutline, type PagedReaderView } from "@/components/ui/paged-reader"
import { ReaderFrame, ReaderNext, ReaderOpener, ReaderSearch, ReaderSection, ReaderTable } from "@/components/ui/reader"
import { ToolbarButton } from "@/components/ui/toolbar"

import { useDemoTheme } from "./demo-theme"
import { handbook } from "./reading-sample"
import { Row } from "./row"

// The handbook's second chapter as one flow: Paged Reader cuts it into pages.
const chapter = handbook.filter((each) => each.group === "2 · In the water")

function Chapter() {
  return (
    <>
      <ReaderOpener
        mark="2"
        title="In the water"
        line="The first hour with a new group"
        meta={[
          { icon: <BookOpenIcon />, label: "Chapter 2" },
          { icon: <ClockIcon />, label: "14 min" },
          { icon: <VolumeIcon />, label: "With audio" },
        ]}
        tags={["Instructors", "Beginners", "Lesson day"]}
      />
      {chapter.map((each) => (
        <ReaderSection key={each.id} title={each.title} body={each.body}>
          {each.table && <ReaderTable rows={each.table} />}
        </ReaderSection>
      ))}
      <ReaderNext
        actions={
          <>
            <Button variant="outline">Listen</Button>
            <Button>Practise</Button>
          </>
        }
        title="Next in this handbook"
        items={[
          { title: "Safety in the water", meta: "Chapter 3 · 12 min" },
          { title: "Rips and currents", meta: "Chapter 3 · 8 min" },
        ]}
      />
    </>
  )
}

function ReaderApp({ startView, startFocus = false, startSearch = false }: { startView?: PagedReaderView; startFocus?: boolean; startSearch?: boolean }) {
  const [frame, setFrame] = React.useState<HTMLDivElement | null>(null)
  const [nightPicked, setNight] = React.useState<boolean | null>(null)
  const { night, themeClass } = useDemoTheme(nightPicked)
  const [page, setPage] = React.useState("1")
  const [outline, setOutline] = React.useState<PagedOutline>([])
  const [view, setView] = React.useState<PagedReaderView | undefined>(startView)
  const [shown, setShown] = React.useState<{ view: PagedReaderView; fits: boolean }>({ view: "single", fits: false })
  const [grid, setGrid] = React.useState(false)
  const [focus, setFocus] = React.useState(startFocus)
  const [search, setSearch] = React.useState(startSearch)
  return (
    <ReaderFrame ref={setFrame} view={shown.view} className={cn("brand-sample", themeClass)}>
      <PagedReader
        flow={<Chapter />}
        folio="toolbar"
        focus={focus}
        folioStart={
          <ToolbarButton size="icon" aria-label="Search and contents" onClick={() => setSearch(true)}>
            <SearchIcon />
          </ToolbarButton>
        }
        folioSlot={
          <>
            <PagedReaderGridButton inToolbar pressed={grid} onPressedChange={setGrid} />
            <PagedReaderOptions inToolbar view={shown.view} spreadFits={shown.fits} onViewChange={setView} />
            <ToolbarButton size="icon" aria-label={night ? "Switch to Day" : "Switch to Night"} onClick={() => setNight(!night)}>
              {night ? <SunIcon /> : <MoonIcon />}
            </ToolbarButton>
            <ToolbarButton size="icon" aria-label="Focus" aria-pressed={focus} onClick={() => setFocus(!focus)}>
              <MaximizeIcon />
            </ToolbarButton>
          </>
        }
        page={page}
        onPageChange={setPage}
        onFlowPages={(_, next) => setOutline(next)}
        view={view}
        onShownViewChange={(next, fits) => setShown({ view: next, fits })}
        grid={grid}
        onGridChange={setGrid}
      />
      <ReaderSearch open={search} onOpenChange={setSearch} container={frame}>
        <CommandGroup heading="2 · In the water">
          {chapter.map((each) => {
            const at = outline.find((line) => line.title === each.title)?.page
            return (
              <CommandItem
                key={each.id}
                value={each.title}
                keywords={each.body}
                onSelect={() => {
                  if (at) setPage(at)
                  setSearch(false)
                }}
              >
                <FileTextIcon />
                {each.title}
                {at && <CommandShortcut>{at}</CommandShortcut>}
              </CommandItem>
            )
          })}
        </CommandGroup>
      </ReaderSearch>
    </ReaderFrame>
  )
}

function ReaderBox({ children }: { children: React.ReactNode }) {
  return <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border md:in-data-[stage-width=wide]:h-225 md:in-data-[stage-width=wide]:w-360">{children}</div>
}

function ReaderDemo() {
  return (
    <>
      <Row label="A A chapter as one flow, cut into pages">
        <ReaderBox>
          <ReaderApp />
        </ReaderBox>
      </Row>
      <Row label="B Search and contents">
        <ReaderBox>
          <ReaderApp startSearch />
        </ReaderBox>
      </Row>
      <Row label="C Focus">
        <ReaderBox>
          <ReaderApp startFocus />
        </ReaderBox>
      </Row>
    </>
  )
}

export { ReaderDemo }
