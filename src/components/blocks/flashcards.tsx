"use client"

import * as React from "react"

import { BookOpenIcon, CheckIcon, CloseIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, RotateCwIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { Flashcard } from "@/components/ui/flashcard"
import { Progress } from "@/components/ui/progress"
import { Text } from "@/components/ui/text"

// Flashcards: a review of the words due, one card at a time, with no
// toolbar. A head with End, a Progress line and the count; the Flashcard
// (the word on a paper card floating on its picture); a line of advice;
// then the answers in reach of a thumb, 48 tall across the column: Show
// meaning, then, once the meaning shows, Again, Hard and Got it. The
// sidebar state shows it in Course Frame's sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", active: true, group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Practice / Words due",
}

function FlashcardsBlock({ state = "front", onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const [revealed, setRevealed] = React.useState(state === "back")
  // The stage's state picks the side; a click flips it until the state changes.
  const [shownFor, setShownFor] = React.useState(state)
  if (shownFor !== state) {
    setShownFor(state)
    setRevealed(state === "back")
  }
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      width="narrow"
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="End review" className="-ms-2 size-9"><CloseIcon /></Button>
          <Progress value={40} aria-label="Review done" className="flex-1" />
          <Text variant="small" className="whitespace-nowrap">6 of 14</Text>
        </div>
        <Flashcard
          term="a maré"
          detail="noun, feminine · from lesson 3.3"
          meaning="the tide"
          example={{ text: "A maré está a subir.", translation: "The tide is coming in." }}
          revealed={revealed}
          onListen={() => {}}
        />
        <Text variant="small" className="text-center">{revealed ? "Got it moves it to Known after 3 days in a row." : "Say it out loud, then show the meaning."}</Text>
        {revealed ? (
          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" size="xl" onClick={() => setRevealed(false)}><RotateCwIcon />Again</Button>
            <Button variant="outline" size="xl" onClick={() => setRevealed(false)}>Hard</Button>
            <Button size="xl" onClick={() => setRevealed(false)}><CheckIcon />Got it</Button>
          </div>
        ) : (
          <Button
            size="xl"
            onClick={() => {
              setRevealed(true)
              if (state !== "sidebar") onStateChange?.("back")
            }}
          >
            Show meaning
          </Button>
        )}
      </div>
    </CourseFrame>
  )
}

export { FlashcardsBlock }
