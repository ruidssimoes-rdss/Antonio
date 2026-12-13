"use client"

import * as React from "react"

import { BookOpenIcon, CheckIcon, FileTextIcon, SearchIcon, TypeIcon, VolumeIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { CourseFrame } from "@/components/ui/course-frame"
import { IntroCard, IntroCardFloat } from "@/components/ui/intro-card"
import { Note } from "@/components/ui/note"
import { ReaderNext, ReaderSection, ReaderTable } from "@/components/ui/reader"
import { SectionReader, SectionReaderContents, SectionReaderHead, type SectionReaderSection, type SectionReaderView } from "@/components/ui/section-reader"
import { StatRow } from "@/components/ui/stat-row"

// Long read: a chapter, a handbook or an article, on the same page as a
// lesson. Course Frame's quiet top row (back to the book; search and the
// theme), the contents in a rail beside the text from 1024, the Intro
// Card's page look to open it (the title at 44, a lead, the picture with
// the read's figures on a floating paper card), then Section Reader: the
// body at 17 on 28 in ink, sections numbered 01, 02 at 24, read three ways
// (Scroll, Pages, Grid) from the sticky switch, with listen and text size
// beside it. ReaderTable and the Notes (Good to know, Watch out) sit in the
// text; ReaderNext closes it. Search opens as a dialog over the read: this
// chapter's sections first, then the other chapters.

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

const chapters = ["Before the lesson", "In the water", "Safety", "After the lesson"]
const reading = 1

const id = (title: string) => title.toLowerCase().replaceAll(" ", "-")

const read: SectionReaderSection[] = sections.map((section) => ({
  id: id(section.title),
  title: section.title,
  content: (
    <>
      <ReaderSection body={section.body}>{section.table && <ReaderTable rows={section.table} />}</ReaderSection>
      {section.title === "The pop up" && (
        <Note kind="warning" title="Watch out" className="mt-6">
          Never let a student pop up on their knees first. It becomes a habit that takes weeks to undo.
        </Note>
      )}
      {section.title === "Riding the white water" && (
        <Note kind="info" title="Good to know" className="mt-6">
          Small, broken waves are the kindest teachers. A wave still building will stall or throw the board.
        </Note>
      )}
    </>
  ),
}))

function Intro() {
  return (
    <IntroCard
      eyebrow="Instructor handbook · Chapter 2"
      title="In the water"
      description="The first hour with a new group: the sand, the pop up and the first waves."
      aside={
        <IntroCardFloat>
          <CardContent>
            <StatRow items={[{ value: "14 min", label: "to read" }, { value: "6", label: "sections" }, { value: "With", label: "audio" }, { value: "2 of 4", label: "chapters" }]} />
          </CardContent>
        </IntroCardFloat>
      }
    />
  )
}

function LongReadBlock({ state = "scroll", onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const view: SectionReaderView = state === "pages" || state === "grid" ? state : "scroll"
  const [search, setSearch] = React.useState(state === "search")
  const [shownFor, setShownFor] = React.useState(state)
  if (shownFor !== state) {
    setShownFor(state)
    setSearch(state === "search")
  }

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

  return (
    <CourseFrame
      back={{ label: "Instructor handbook", href: "#" }}
      rail={
        <SectionReaderContents
          title="In the water"
          items={read.map(({ id, title }) => ({ id, title }))}
          current={id(sections[view === "pages" ? 1 : 0].title)}
          foot="Chapter 2 of 4 · 14 min"
        />
      }
      tools={
        <Button variant="ghost" size="icon" aria-label="Search and contents" onClick={() => setSearch(true)}>
          <SearchIcon />
        </Button>
      }
    >
      <SectionReader
        sections={read}
        intro={<Intro />}
        head={<SectionReaderHead seed="In the water" eyebrow="Instructor handbook · Chapter 2" title="In the water" />}
        view={view}
        onViewChange={(next) => onStateChange?.(next)}
        defaultPage={1}
        read={[id(sections[0].title)]}
        tools={
          <>
            <Button variant="ghost" size="icon" aria-label="Listen"><VolumeIcon /></Button>
            <Button variant="ghost" size="icon" aria-label="Text size"><TypeIcon /></Button>
          </>
        }
        end={
          <ReaderNext
            title="Next in this handbook"
            actions={
              <>
                <Button>Next: Safety in the water</Button>
                <Button variant="outline"><VolumeIcon />Listen to this chapter</Button>
              </>
            }
            items={later}
          />
        }
      />
      <CommandDialog open={search} onOpenChange={setSearch} size="lg" title="Search the handbook" description="Find a section or a chapter.">
        <Command label="Search the handbook">
          <CommandInput placeholder="Search the handbook" />
          <CommandList>
            <CommandEmpty>Nothing here matches.</CommandEmpty>
            <CommandGroup heading={`Chapter 2 · ${chapters[reading]}`}>
              {sections.map((section) => (
                <CommandItem key={section.title} value={section.title} keywords={section.body} onSelect={() => setSearch(false)}>
                  <FileTextIcon />
                  {section.title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Chapters">
              {chapters.map((chapter, at) =>
                at === reading ? null : (
                  <CommandItem key={chapter} value={chapter} onSelect={() => setSearch(false)}>
                    <BookOpenIcon />
                    {at + 1} · {chapter}
                    {at < reading && (
                      <CommandShortcut>
                        <CheckIcon />
                      </CommandShortcut>
                    )}
                  </CommandItem>
                )
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </CourseFrame>
  )
}

export { LongReadBlock }
