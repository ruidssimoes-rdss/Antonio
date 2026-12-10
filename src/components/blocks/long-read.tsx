"use client"

import * as React from "react"

import { BookOpenIcon, CheckIcon, ClockIcon, FileTextIcon, HomeIcon, MaximizeIcon, SearchIcon, VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CommandEmpty, CommandGroup, CommandItem, CommandShortcut } from "@/components/ui/command"
import { PagedReader, PagedReaderGridButton, PagedReaderOptions, type PagedOutline, type PagedReaderView } from "@/components/ui/paged-reader"
import { ReaderFrame, ReaderNext, ReaderOpener, ReaderSearch, ReaderSection, ReaderTable } from "@/components/ui/reader"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"

// Long read: a chapter, a lesson or an article in a calm frame. The contents button top left; the
// grid, Options and the theme top right; Paged Reader fills the rest with
// the read written once as a flow, which it cuts into pages that fit (and
// cuts again when the window or the view changes). The read opens with
// ReaderOpener and ends with ReaderNext; ReaderSection and ReaderTable
// carry the text. Contents open on click as a floating panel, each section
// with the page it starts on, from Paged Reader's outline.

type Section = { title: string; body: string[]; table?: [string, string][] | null }

const sections: Section[] = [
  {
    "title": "On the sand",
    "body": [
      "Every lesson starts on the sand: the warm up, the parts of the board, how to carry it, and the pop up, ten times each.",
      "Draw the board in the sand and have each student lie on it. Check where their chest is. Too far back and the nose lifts; too far forward and it dives."
    ],
    "table": null
  },
  {
    "title": "The pop up",
    "body": [
      "Hands flat beside the chest, push up, bring the back foot to the tail, then the front foot between the hands. Look up, not down.",
      "Teach it in three counts and only join them once each count is clean.",
      "Start on the sand with the boards flat and the fins pushed into the sand so nothing slides. Let the group watch you once at full speed, then once slowly, saying each count out loud.",
      "Watch the back foot first. Most students bring it up too far forward, which leaves the weight on the nose; the board then dives as soon as it meets the water. A foot on the tail pad keeps the nose up.",
      "Then watch the eyes. A student who looks at their feet will fall towards them. Pick a point on the beach for each person and ask them to tell you what they see when they stand.",
      "Ten clean pop ups on the sand is enough. More than that and legs get tired before the water, which is where the pop up matters."
    ],
    "table": [
      [
        "One",
        "Hands beside the chest, push"
      ],
      [
        "Two",
        "Back foot to the tail"
      ],
      [
        "Three",
        "Front foot between the hands, look up"
      ]
    ]
  },
  {
    "title": "Riding the white water",
    "body": [
      "Stand in water to the waist. Hold the tail, turn the board to the beach, and push the student into the white water as it reaches you.",
      "Call the pop up as the board starts to glide, not before. Give one thing to fix after each wave, never three.",
      "Most students stand by their fifth wave. If someone has not by the tenth, go back to the sand for two minutes.",
      "Choose the wave, not the student. The first waves should be small and already broken, with white water at least knee deep; a wave that is still building will either stall or throw the board.",
      "Keep the group in a line beside you, never behind or in front, so you can see every face and every board. Count heads after each wave. If the line drifts down the beach with the current, walk everyone back up before the next set.",
      "Praise the part that went right before you name what to fix. A student who hears only the mistake stops trying the part that worked.",
      "When someone stands for the first time, let them ride it to the sand. The walk back is the best moment for a word of advice: they are listening, and the next wave is still a minute away."
    ],
    "table": null
  },
  {
    "title": "Paddling out",
    "body": [
      "Long strokes, one arm at a time, chest up. Paddle between the sets, not into them.",
      "When a wave comes, push the board's nose under or turn turtle, holding the rails and rolling under the board."
    ],
    "table": null
  },
  {
    "title": "Your first green wave",
    "body": [
      "Only students who stand every time in the white water try green waves, and only on a small, clean day.",
      "Sit beside them out back. Choose the wave for them, turn them early, and call the paddle."
    ],
    "table": null
  },
  {
    "title": "Turning",
    "body": [
      "Look where you want to go. The shoulders follow the eyes, the hips follow the shoulders, and the board follows the hips.",
      "Practise on the sand first: stand on the drawn board and turn the head, then the shoulders."
    ],
    "table": null
  }
]

const later = [
  { title: "Safety in the water", meta: "Chapter 3 · 12 min" },
  { title: "Rips and currents", meta: "Chapter 3 · 8 min" },
  { title: "After the lesson", meta: "Chapter 4 · 6 min" },
]

const chapters = ["1 · Before the lesson", "2 · In the water", "3 · Safety", "4 · After the lesson"]
const reading = 1
// The reader's other books, with how far in each one is.
const books = [
  { title: "Surf school handbook", done: "40%" },
  { title: "Board care", done: "100%" },
  { title: "Reading the sea", done: "12%" },
  { title: "Running a camp", done: "New" },
]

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
      {sections.map((section) => (
        <ReaderSection key={section.title} title={section.title} body={section.body}>
          {section.table && <ReaderTable rows={section.table} />}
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
        items={later}
      />
    </>
  )
}

const views: Record<string, PagedReaderView | undefined> = { book: "spread", page: "single", scroll: "continuous" }

function LongReadBlock({ state = "book" }: { state?: string; onStateChange?: (state: string) => void }) {
  const [frame, setFrame] = React.useState<HTMLDivElement | null>(null)
  const [view, setView] = React.useState<PagedReaderView | undefined>(views[state])
  const [shown, setShown] = React.useState<{ view: PagedReaderView; fits: boolean }>({ view: "single", fits: false })
  const [page, setPage] = React.useState("1")
  const [outline, setOutline] = React.useState<PagedOutline>([])
  const [grid, setGrid] = React.useState(state === "grid")
  const [search, setSearch] = React.useState(state === "search")
  const [focus, setFocus] = React.useState(state === "focus")
  const [marked, setMarked] = React.useState<string[]>([])
  const [scope, setScope] = React.useState("book")

  // Cmd+K (Ctrl+K) opens search from anywhere in the read.
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearch((open) => !open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Each section's first page.
  const startOf = (title: string) => outline.find((each) => each.title === title)?.page
  const go = (id: string) => {
    setPage(id)
    setSearch(false)
  }

  return (
    <ReaderFrame ref={setFrame} view={shown.view} className="min-h-140">
      <PagedReader
        flow={<Chapter />}
        folio="toolbar"
        focus={focus}
        folioStart={
          <>
            <ToolbarButton size="icon" aria-label="Home">
              <HomeIcon />
            </ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton size="icon" aria-label="Search and contents" onClick={() => setSearch(!search)}>
              <SearchIcon />
            </ToolbarButton>
          </>
        }
        folioSlot={
          <>
            <PagedReaderGridButton inToolbar pressed={grid} onPressedChange={setGrid} />
            <PagedReaderOptions inToolbar view={shown.view} spreadFits={shown.fits} onViewChange={setView} />
            <ThemeToggle />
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
        marked={marked}
        onMarkedChange={(id, folded) => setMarked((all) => (folded ? [...all, id] : all.filter((each) => each !== id)))}
      />
      <ReaderSearch
        open={search}
        onOpenChange={setSearch}
        container={frame}
        head={
          <SegmentedControl fullWidth value={scope} onValueChange={setScope} aria-label="Show">
            <SegmentedControlItem value="book">This book</SegmentedControlItem>
            <SegmentedControlItem value="all">All books</SegmentedControlItem>
          </SegmentedControl>
        }
      >
        <CommandEmpty>Nothing here matches.</CommandEmpty>
        {scope === "all" ? (
          <CommandGroup heading="Your books">
            {books.map((book) => (
              <CommandItem key={book.title} value={book.title} onSelect={() => setSearch(false)}>
                <BookOpenIcon />
                {book.title}
                <CommandShortcut>{book.done}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        ) : (
          <>
            <CommandGroup heading={chapters[reading]}>
              {sections.map((section) => {
                const id = startOf(section.title)
                return (
                  <CommandItem key={section.title} value={section.title} keywords={section.body} onSelect={() => id && go(id)}>
                    <FileTextIcon />
                    {section.title}
                    {id && <CommandShortcut>{id}</CommandShortcut>}
                  </CommandItem>
                )
              })}
            </CommandGroup>
            <CommandGroup heading="Chapters">
              {chapters.map((chapter, at) =>
                at === reading ? null : (
                  <CommandItem key={chapter} value={chapter} onSelect={() => setSearch(false)}>
                    <BookOpenIcon />
                    {chapter}
                    {at < reading && (
                      <CommandShortcut>
                        <CheckIcon />
                      </CommandShortcut>
                    )}
                  </CommandItem>
                )
              )}
            </CommandGroup>
          </>
        )}
      </ReaderSearch>
    </ReaderFrame>
  )
}

export { LongReadBlock }
