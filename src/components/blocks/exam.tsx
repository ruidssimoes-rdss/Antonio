"use client"

import * as React from "react"

import { BookOpenIcon, CircleDotIcon, ClockIcon, CloseIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { ExamPart } from "@/components/ui/exam-part"
import { Question, QuestionList } from "@/components/ui/question"
import { RadioGroup, RadioGroupCard } from "@/components/ui/radio-group"
import { Text } from "@/components/ui/text"
import { ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"

// Exam: every part on one scrolling page. The part handed in folds to a
// row; the current part opens with its text as a paper card floating in
// the flow, then its questions with the ones to come folded to a line (no
// reading ahead); the next part shows locked with when it opens. A Toolbar
// at the foot keeps Leave, the time left, the marked questions and Hand in
// in reach. The sidebar state shows it in Course Frame's sidebar.

const sidebar: CourseFrameSidebar = {
  brand: { name: "Maré", logo: <WavesIcon /> },
  navLabel: "Course",
  nav: [
    { label: "Home", icon: HomeIcon, href: "#" },
    { label: "Lessons", icon: BookOpenIcon, href: "#", group: "Course" },
    { label: "Practice", icon: PencilIcon, href: "#", group: "Course", count: "3" },
    { label: "Exams", icon: FileTextIcon, href: "#", active: true, group: "Course" },
    { label: "Verb forms", icon: TypeIcon, href: "#", group: "Library" },
    { label: "Words", icon: LibraryIcon, href: "#", group: "Library", count: "48" },
  ],
  settings: { label: "Settings", href: "#" },
  trail: "Exams",
}

function ExamBlock({ state = "exam" }: { state?: string }) {
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      back={{ label: "Level 1", href: "#" }}
      barLabel="Exam"
      bar={
        <>
          <ToolbarButton><CloseIcon /><span className="max-sm:hidden">Leave</span></ToolbarButton>
          <ToolbarSeparator />
          <Text inline variant="strong" role="timer" aria-label="Time left 18 minutes" className="flex items-center gap-1.5 px-2 whitespace-nowrap">
            <ClockIcon className="size-4" />18:42
          </Text>
          <ToolbarSeparator />
          <ToolbarButton size="icon" aria-label="Marked questions"><CircleDotIcon /></ToolbarButton>
          <Button className="ms-1">Hand in</Button>
        </>
      }
    >
      <div className="flex flex-col gap-10">
        <ExamPart n={1} of={3} title="Listening" state="done" line="Handed in · 10 of 10 answered" />
        <ExamPart
          n={2}
          of={3}
          title="Reading"
          state="current"
          passage={{
            title: "The beach in winter",
            description: "Read the text, then answer 1 to 6.",
            paragraphs: [
              "The beach faces south west, so it picks up most swells from the Atlantic in winter. At low tide a sand bar forms about eighty metres out, and the waves break there first before reforming closer in.",
              "In summer the swell drops and the waves are small enough for first lessons. Lifeguards are on duty from June to September, from nine in the morning to seven in the evening.",
            ],
          }}
        >
          <QuestionList title="Reading" value={45} count="13 of 22" upcoming="folded">
            <Question n={1} kind="Choose" state="answered" result="right" prompt="Which way does the beach face?" answer="South west" />
            <Question n={2} kind="Choose" state="answered" result="right" prompt="When does the sand bar form?" answer="At low tide" />
            <Question n={3} kind="True or false" state="answered" result="right" prompt="The waves reform closer in." answer="True" />
            <Question n={4} kind="Choose" state="open">
              <Text variant="strong">When do the waves break first at low tide?</Text>
              <RadioGroup defaultValue="bar" aria-label="When do the waves break first at low tide?">
                <RadioGroupCard value="edge" title="Right at the water's edge" />
                <RadioGroupCard value="bar" title="On a sand bar about 80 metres out" />
                <RadioGroupCard value="summer" title="Only in summer" />
              </RadioGroup>
              <div className="flex gap-2">
                <Button variant="outline">Next question</Button>
                <Button variant="ghost"><CircleDotIcon />Mark for later</Button>
              </div>
            </Question>
            <Question n={5} kind="Choose" state="waiting" />
            <Question n={6} kind="Type the answer" state="waiting" />
          </QuestionList>
        </ExamPart>
        <ExamPart n={3} of={3} title="Writing" state="locked" line="2 tasks · opens when you hand in Reading" />
      </div>
    </CourseFrame>
  )
}

export { ExamBlock }
