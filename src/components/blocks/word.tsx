"use client"

import * as React from "react"

import { BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, RotateCwIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { IntroCard, IntroCardTerm } from "@/components/ui/intro-card"
import { WordList, SentenceList } from "@/components/ui/word-list"

// Word: one word's page. The Intro Card carries the word itself on its
// picture (a paper card with the word at 24 and listen), the meaning as its
// title, how it is used and where it came from, and two actions. Then the
// word in sentences and the words that go with it. The same card, turned
// into a pile, is the Flashcard. The sidebar state shows it in Course
// Frame's sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", active: true, group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Words / a maré",
}

function WordBlock({ state = "word" }: { state?: string }) {
  return (
    <CourseFrame sidebar={state === "sidebar" ? sidebar : undefined} back={{ label: "In the water", href: "#" }}>
      <div className="flex flex-col gap-10">
        <IntroCard
          breakout
          seed="a maré"
          eyebrow="Noun, feminine · Lesson 3.3"
          title="the tide"
          description="The sea rising and falling twice a day. Surfers check it before every session, because the same beach works at one tide and not at another."
          aside={
            <IntroCardTerm term="a maré" onListen={() => {}}>
              <CardDescription>
                <Badge look="status" tone="info">Learning</Badge>
              </CardDescription>
            </IntroCardTerm>
          }
          points={[
            { title: "Say it", text: "ma-RÉ, the stress on the last syllable." },
            { title: "Plural", text: "as marés" },
          ]}
          actions={
            <>
              <Button><RotateCwIcon />Review with cards</Button>
              <Button variant="outline">Mark as known</Button>
            </>
          }
        />
        <CourseSection title="In a sentence">
          <SentenceList
            onListen={() => {}}
            sentences={[
              { text: "A maré está a subir.", translation: "The tide is coming in." },
              { text: "Com a maré baixa, o pico fica mais longe.", translation: "At low tide, the peak is further out." },
            ]}
          />
        </CourseSection>
        <CourseSection title="Goes with">
          <WordList
            onListen={() => {}}
            words={[
              { term: "a maré alta", meaning: "high tide", kind: "fem.", status: "new" },
              { term: "a maré baixa", meaning: "low tide", kind: "fem.", status: "new" },
              { term: "a corrente", meaning: "the current", kind: "fem.", status: "known" },
            ]}
          />
        </CourseSection>
      </div>
    </CourseFrame>
  )
}

export { WordBlock }
