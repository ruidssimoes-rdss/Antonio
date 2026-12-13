"use client"

import * as React from "react"

import { ArrowRightIcon, BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, ListViewIcon, PencilIcon, SearchIcon, TypeIcon, VolumeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { IntroCard, IntroCardFloat } from "@/components/ui/intro-card"
import { Note } from "@/components/ui/note"
import { Prose } from "@/components/ui/prose"
import { ReaderNext, ReaderSection } from "@/components/ui/reader"
import { SectionReader, SectionReaderContents, SectionReaderHead, type SectionReaderSection, type SectionReaderView } from "@/components/ui/section-reader"
import { StatRow } from "@/components/ui/stat-row"
import { WordCard } from "@/components/ui/word-card"
import { CardContent } from "@/components/ui/card"

// Lesson: one lesson, read three ways, with no toolbar. It reads like a
// book page: the Intro Card's page look opens it (the title at 44, a lead,
// the picture with the lesson's figures on a floating paper card, two key
// points), the body at 17 on 28 in ink, each section numbered 01, 02 at 24.
// From 1024 the lesson's contents sit in a rail beside the text. Under the
// intro Section Reader's switch: Scroll (every section in a column), Pages
// (one section a page, a compact head, previous and next at the foot) or
// Grid (every page as a card). Sections hold text, the two Notes (Good to
// know, Watch out), a table and Word Cards; what comes next closes it. The
// sidebar state shows the same lesson in Course Frame's sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", active: true, group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Lessons / Chapter 3",
}

const words = [
  { term: "o pico", meaning: "the peak, where a wave breaks first" },
  { term: "o ombro", meaning: "the shoulder, the open face beside the peak" },
  { term: "a série", meaning: "a set of bigger waves arriving together" },
  { term: "a calmaria", meaning: "the lull, the calm between two sets" },
]

const sections: SectionReaderSection[] = [
  {
    id: "what",
    title: "What the peak is",
    content: (
      <>
        <ReaderSection
          body={[
            "Every wave breaks first at one point, the peak, and then peels away to one or both sides. Where you sit decides which waves you catch: too far inside and they break on your head, too far out and they pass under you.",
            "From the beach, the peak is the spot where white water first shows. Watch three or four sets before you paddle out and it will start to repeat.",
          ]}
        />
        <Note kind="info" title="Good to know" className="mt-6">
          Peaks move with the tide. A spot that works at low tide can be empty two hours later.
        </Note>
      </>
    ),
  },
  {
    id: "find",
    title: "How to find it",
    content: (
      <>
        <Prose size="book">
          <ol>
            <li>Stand still on the beach for five minutes before you go in.</li>
            <li>Pick two marks on land, a lifeguard tower and a rock, and line them up with the peak.</li>
            <li>Count the waves in a set. Most beaches give three to seven.</li>
            <li>Paddle out in the lull, then sit just wide of your two marks.</li>
          </ol>
        </Prose>
        <Note kind="warning" title="Watch out" className="mt-6">
          Never sit right on the peak in your first weeks. That is where the most surfers are, and where the lip lands.
        </Note>
      </>
    ),
  },
  {
    id: "breaks",
    title: "Three kinds of break",
    content: (
      <>
        <Prose size="book">
          <table>
            <thead>
              <tr><th>Break</th><th>Where it peaks</th><th>Good for</th></tr>
            </thead>
            <tbody>
              <tr><td>Beach</td><td>Moves with the sand</td><td>First lessons</td></tr>
              <tr><td>Reef</td><td>Same spot every time</td><td>Level 3 and up</td></tr>
              <tr><td>Point</td><td>Peels along the land</td><td>Long rides</td></tr>
            </tbody>
          </table>
        </Prose>
        <ReaderSection body={["A beach break is the kindest place to learn. The sand moves after every storm, so the peak moves too, but a fall lands you on sand rather than rock."]} />
      </>
    ),
  },
  {
    id: "words",
    title: "Words from this lesson",
    content: (
      <div className="grid gap-3 sm:grid-cols-2">
        {words.map((w) => <WordCard key={w.term} term={w.term} meaning={w.meaning} onListen={() => {}} />)}
      </div>
    ),
  },
]

function Intro() {
  return (
    <IntroCard
      eyebrow="Lesson 3.3 · Chapter 3"
      title="Where the peak breaks"
      description="Find the spot where each wave breaks first, so you catch it instead of being caught by it."
      aside={
        <IntroCardFloat>
          <CardContent>
            <StatRow items={[{ value: "12 min", label: "to read" }, { value: "4", label: "sections" }, { value: "4", label: "new words" }, { value: "8", label: "questions" }]} />
          </CardContent>
        </IntroCardFloat>
      }
      points={[
        { title: "Read the water", text: "Spot the peak from the beach before you paddle out." },
        { title: "Pick your place", text: "Line up two marks on land and sit just wide of them." },
      ]}
    />
  )
}

function LessonBlock({ state = "scroll", onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const view: SectionReaderView = state === "pages" || state === "grid" ? state : "scroll"
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      back={{ label: "Chapter 3", href: "#" }}
      rail={
        <SectionReaderContents
          title="In this lesson"
          items={sections.map(({ id, title }) => ({ id, title }))}
          current={view === "pages" ? "find" : "what"}
          foot="1 of 4 · 9 min left"
        />
      }
      tools={
        <>
          <Button variant="ghost" size="icon" aria-label="Contents"><ListViewIcon /></Button>
          <Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>
        </>
      }
    >
      <SectionReader
        sections={sections}
        intro={<Intro />}
        head={<SectionReaderHead seed="Where the peak breaks" eyebrow="Lesson 3.3 · Chapter 3" title="Where the peak breaks" />}
        view={view}
        onViewChange={(next) => onStateChange?.(next)}
        defaultPage={1}
        read={["what"]}
        tools={
          <>
            <Button variant="ghost" size="icon" aria-label="Listen"><VolumeIcon /></Button>
            <Button variant="ghost" size="icon" aria-label="Text size"><TypeIcon /></Button>
          </>
        }
        end={
          <ReaderNext
            title="Next in this chapter"
            actions={
              <>
                <Button><PencilIcon />Practise this lesson</Button>
                <Button variant="outline">Next: Rips and currents<ArrowRightIcon data-icon="inline-end" /></Button>
              </>
            }
            items={[
              { title: "Rips and currents", meta: "Lesson 3.4 · 10 minutes" },
              { title: "Chapter check", meta: "12 questions · 8 minutes" },
            ]}
          />
        }
      />
    </CourseFrame>
  )
}

export { LessonBlock }
