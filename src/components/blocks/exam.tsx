"use client"

import * as React from "react"

import { BookOpenIcon, CircleDotIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, CourseHeading, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { ExamPart } from "@/components/ui/exam-part"
import { Question, QuestionChoice, QuestionList, QuestionPrompt, type QuestionMark } from "@/components/ui/question"
import { Timer } from "@/components/ui/timer"

// Exam: every part on one scrolling page, with no toolbar. The title sits
// at 36; a sticky row keeps the part, one dash per question, the time left
// and Hand in part in reach (on a phone Hand in moves to the end of the
// part, where there is room for it). The part handed in folds to a row
// with a disc; the current part opens with its text as a paper card
// floating in the flow, then its questions with the ones to come folded to
// a line (no reading ahead); the next part shows locked with when it
// opens. The sidebar state shows it in Course Frame's sidebar.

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

const marks: QuestionMark[] = ["right", "right", "right", "open", "todo", "todo"]

function ExamBlock({ state = "exam" }: { state?: string }) {
  const [choice, setChoice] = React.useState<number | undefined>(1)
  return (
    <CourseFrame sidebar={state === "sidebar" ? sidebar : undefined} back={{ label: "Level 1", href: "#" }}>
      <CourseHeading size="task" eyebrow="Exam · 3 parts · 30 minutes" title="Level 1 water check" />
      <QuestionList
        title="Part 2 · Reading"
        marks={marks}
        end={
          <>
            <Timer remaining={18 * 60 + 42} />
            <Button className="h-9 px-3 max-sm:hidden">Hand in part</Button>
          </>
        }
        className="mt-6"
      />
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
        foot={<Button className="sm:hidden">Hand in Reading</Button>}
        className="pb-10"
      >
        <QuestionList upcoming="folded">
          <Question n={1} kind="Choose one" state="answered" prompt="Which way does the beach face?" answer="Answered" />
          <Question n={2} kind="Choose one" state="answered" prompt="When does the sand bar form?" answer="Answered" />
          <Question n={3} kind="True or false" state="answered" prompt="The waves reform closer in." answer="Answered" />
          <Question n={4} kind="Choose one" state="open">
            <QuestionPrompt>When do the waves break first at low tide?</QuestionPrompt>
            <QuestionChoice
              choices={["Right at the water's edge", "On a sand bar about 80 metres out", "Only in summer", "When the lifeguards are on duty"]}
              value={choice}
              onValueChange={setChoice}
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="xl">Next question</Button>
              <Button variant="ghost" size="xl"><CircleDotIcon />Mark for later</Button>
            </div>
          </Question>
          <Question n={5} kind="Choose one" state="waiting" />
          <Question n={6} kind="Type the answer" state="waiting" />
        </QuestionList>
      </ExamPart>
      <ExamPart n={3} of={3} title="Writing" state="locked" line="Opens when you hand in Reading" />
    </CourseFrame>
  )
}

export { ExamBlock }
