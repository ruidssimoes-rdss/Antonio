"use client"

import * as React from "react"

import { ArrowRightIcon, BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, SearchIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardContent, CardHeader } from "@/components/ui/card"
import { CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { CourseOutline, type CourseOutlineItem } from "@/components/ui/course-outline"
import { SectionReaderContents } from "@/components/ui/section-reader"
import { IntroCard, IntroCardFloat } from "@/components/ui/intro-card"
import { Progress } from "@/components/ui/progress"
import { StatRow } from "@/components/ui/stat-row"
import { Text } from "@/components/ui/text"
import { WordCard } from "@/components/ui/word-card"

// Course home: where a learner lands. The app's mark tops it; the Intro
// Card's page look greets them (the title at 44, the level's progress and
// figures on a paper card floating on the picture, the lesson to pick up as
// its action). From 1024 the course's places sit in a rail beside it. Then
// the chapters as a Course Outline (done with a disc, current with its
// Progress, the rest to come, the exam locked) and a few words due for
// review as Word Cards. The sidebar state shows it in Course Frame's
// sidebar, Home in the nav.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#", active: true },
    { label: "Lessons", icon: BookOpenIcon, href: "#", group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Home",
}

const chapters: CourseOutlineItem[] = [
  { id: "1", number: "1", title: "Safety first", meta: "4 lessons", status: "done", href: "#" },
  { id: "2", number: "2", title: "Your board", meta: "5 lessons", status: "done", href: "#" },
  { id: "3", number: "3", title: "Reading the waves", status: "current", progress: 40, href: "#" },
  { id: "4", number: "4", title: "Paddling out", meta: "4 lessons", status: "next", href: "#" },
  { id: "5", number: "5", title: "The pop up", meta: "5 lessons", status: "next", href: "#" },
  { id: "6", number: "6", title: "Level 1 water check", meta: "3 parts", status: "locked", end: <Badge look="status" tone="neutral">After chapter 5</Badge> },
]

const due = [
  { term: "a maré", meaning: "the tide" },
  { term: "remar", meaning: "to paddle" },
  { term: "o pico", meaning: "the peak" },
  { term: "a série", meaning: "the set" },
]

function CourseHomeBlock({ state = "home" }: { state?: string }) {
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      brand={sidebar.brand}
      rail={
        <SectionReaderContents
          title="Course"
          items={sidebar.nav.map((n) => ({ id: n.label, title: n.label, href: "#" }))}
          current="Home"
          foot="Level 1 · Beginner"
        />
      }
      tools={<Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>}
    >
      <div className="flex flex-col gap-14">
        <IntroCard
          eyebrow="Surf school · Level 1"
          title="Good morning, Inês"
          description="Day 4 in a row. Twelve minutes left in Where the peak breaks."
          seed="Surf school, Level 1"
          aside={
            <IntroCardFloat>
              <CardHeader><Text variant="eyebrow">Level 1</Text></CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Progress value={38} aria-label="Level done"><Text variant="strong">11 of 29 lessons</Text></Progress>
                <StatRow items={[{ value: "4 days", label: "in a row" }, { value: "48", label: "words" }]} />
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
        <CourseSection title="Chapters" note="6 · 2 done">
          <CourseOutline items={chapters} />
        </CourseSection>
        <CourseSection title="Words to review" action={<Button variant="ghost" className="h-9">Review all</Button>}>
          <div className="grid gap-3 sm:grid-cols-2">
            {due.map((w) => <WordCard key={w.term} term={w.term} meaning={w.meaning} onListen={() => {}} />)}
          </div>
        </CourseSection>
      </div>
    </CourseFrame>
  )
}

export { CourseHomeBlock }
