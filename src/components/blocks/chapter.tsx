"use client"

import * as React from "react"

import { ArrowRightIcon, BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, SearchIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardContent, CardHeader } from "@/components/ui/card"
import { CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { CourseOutline, type CourseOutlineItem } from "@/components/ui/course-outline"
import { IntroCard, IntroCardFloat } from "@/components/ui/intro-card"
import { Note } from "@/components/ui/note"
import { PageSections } from "@/components/ui/page-column"
import { Progress } from "@/components/ui/progress"
import { ReaderNext } from "@/components/ui/reader"
import { SectionReaderContents } from "@/components/ui/section-reader"
import { StatRow } from "@/components/ui/stat-row"
import { Text } from "@/components/ui/text"
import { WordCard } from "@/components/ui/word-card"

// Chapter: a chapter's page. The Intro Card's page look opens it with the
// chapter's progress and figures on a paper card floating on the picture
// and two actions (continue the lesson in progress, practise); from 1024
// the level's chapters sit in a rail beside it. Under it the lessons as a
// Course Outline: done ones with a disc, the current one with Continue, the
// next plain, the check locked until the lesson before it. A Note says what
// opens the check; the next chapter closes it. The home state is the same
// page a level up, where a learner lands: the app's mark in the top row, a
// greeting, the level's progress, its chapters as the outline and a few
// words due for review as Word Cards. The sidebar state shows the chapter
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

const search = <Button variant="ghost" size="icon" aria-label="Search"><SearchIcon /></Button>

const actions = (
  <>
    <Button>Continue lesson 3.3<ArrowRightIcon data-icon="inline-end" /></Button>
    <Button variant="outline"><PencilIcon />Practise</Button>
  </>
)

function Home() {
  return (
    <CourseFrame
      brand={sidebar.brand}
      rail={
        <SectionReaderContents
          title="Course"
          items={sidebar.nav.map((n) => ({ id: n.label, title: n.label, href: "#" }))}
          current="Home"
          foot="Level 1 · Beginner"
        />
      }
      tools={search}
    >
      <PageSections>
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
          actions={actions}
        />
        <CourseSection title="Chapters" note="6 · 2 done">
          <CourseOutline items={chapters} />
        </CourseSection>
        <CourseSection title="Words to review" action={<Button variant="ghost" className="h-9">Review all</Button>}>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {due.map((w) => <WordCard key={w.term} term={w.term} meaning={w.meaning} onListen={() => {}} />)}
          </div>
        </CourseSection>
      </PageSections>
    </CourseFrame>
  )
}

function ChapterBlock({ state = "chapter" }: { state?: string }) {
  if (state === "home") return <Home />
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
      tools={search}
    >
      <PageSections>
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
          actions={actions}
        />
        <CourseSection title="Lessons" note="5 lessons · 2 done">
          <CourseOutline items={lessons} />
          <Note kind="info" title="After this chapter" className="mt-5">
            The chapter check opens once 3.4 is read. Seven of ten right moves you on.
          </Note>
        </CourseSection>
        <ReaderNext title="Next chapter" items={[{ title: "Paddling out", meta: "Chapter 4 · 4 lessons" }]} />
      </PageSections>
    </CourseFrame>
  )
}

export { ChapterBlock }
