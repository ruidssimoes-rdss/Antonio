"use client"

import * as React from "react"

import { ArrowRightIcon, BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, SearchIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CardContent, CardHeader } from "@/components/ui/card"
import { CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { CourseOutline, type CourseOutlineItem } from "@/components/ui/course-outline"
import { IntroCard, IntroCardFloat } from "@/components/ui/intro-card"
import { Note } from "@/components/ui/note"
import { Progress } from "@/components/ui/progress"
import { ReaderNext } from "@/components/ui/reader"
import { SectionReaderContents } from "@/components/ui/section-reader"
import { StatRow } from "@/components/ui/stat-row"
import { Text } from "@/components/ui/text"

// Chapter: a chapter's page. The Intro Card's page look opens it with the
// chapter's progress and figures on a paper card floating on the picture
// and two actions (continue the lesson in progress, practise); from 1024
// the level's chapters sit in a rail beside it. Under it the lessons as a
// Course Outline: done ones with a disc, the current one with Continue, the
// next plain, the check locked until the lesson before it. A Note says what
// opens the check; the next chapter closes it. The sidebar state shows it
// in Course Frame's sidebar.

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
  trail: "Lessons",
}

const lessons: CourseOutlineItem[] = [
  { id: "3.1", number: "3.1", title: "What a wave is", meta: "10 min", status: "done", href: "#" },
  { id: "3.2", number: "3.2", title: "Sets and lulls", meta: "12 min", status: "done", href: "#" },
  { id: "3.3", number: "3.3", title: "Where the peak breaks", meta: "12 min · page 2 of 4", status: "current", href: "#", end: <Button size="xl">Continue</Button> },
  { id: "3.4", number: "3.4", title: "Rips and currents", meta: "10 min", status: "next", href: "#" },
  { id: "3.5", number: "3.5", title: "Chapter check", meta: "10 questions", status: "locked" },
]

function ChapterBlock({ state = "chapter" }: { state?: string }) {
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      back={{ label: "Level 1", href: "#" }}
      rail={
        <SectionReaderContents
          title="Level 1"
          items={["Safety first", "Your board", "Reading the waves", "Paddling out", "The pop up", "Your first green wave"].map((title) => ({ id: title, title, href: "#" }))}
          current="Reading the waves"
          foot="Chapter 3 of 6"
        />
      }
      tools={<Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>}
    >
      <div className="flex flex-col gap-14">
        <IntroCard
          eyebrow="Chapter 3 of 6"
          title="Reading the waves"
          description="Learn to read a beach from the sand: where waves break, when they come, and which water to stay out of."
          aside={
            <IntroCardFloat>
              <CardHeader><Text variant="eyebrow">This chapter</Text></CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Progress value={40} aria-label="Chapter done"><Text variant="strong">2 of 5 lessons</Text></Progress>
                <StatRow items={[{ value: "56 min", label: "to read" }, { value: "18", label: "new words" }]} />
              </CardContent>
            </IntroCardFloat>
          }
          actions={
            <>
              <Button>Continue lesson 3.3<ArrowRightIcon data-icon="inline-end" /></Button>
              <Button variant="outline"><PencilIcon />Practise</Button>
            </>
          }
        />
        <CourseSection title="Lessons" note="5 lessons · 2 done">
          <CourseOutline items={lessons} />
          <Note kind="info" title="After this chapter" className="mt-5">
            The chapter check opens once 3.4 is read. Seven of ten right moves you on.
          </Note>
        </CourseSection>
        <ReaderNext title="Next chapter" items={[{ title: "Paddling out", meta: "Chapter 4 · 4 lessons" }]} />
      </div>
    </CourseFrame>
  )
}

export { ChapterBlock }
