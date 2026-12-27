"use client"

import * as React from "react"

import { BookOpenIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, TypeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, CourseSection, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { ExamScoreList, type ExamScore } from "@/components/ui/exam-part"
import { IntroCard, IntroCardScore } from "@/components/ui/intro-card"
import { PageSections } from "@/components/ui/page-column"
import { Question, QuestionFeedback, QuestionList } from "@/components/ui/question"

// Results: the end of a practice or an exam, in the lesson's own opening
// look. The Intro Card's page look carries the verdict as its title, with
// two actions, and the score where a lesson has its cover (the figure, a
// Progress line and two more figures). Two points
// on a rule say what went well and what to look at again. Then
// the detail: every answer folded to a line with its disc (open one to see
// why), or for an exam each part with its Progress and score, and the part
// still being marked as Waiting. The sidebar state shows it in Course
// Frame's sidebar.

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
  trail: "Practice",
}

const answers: { prompt: string; answer: string; right: boolean; why: string }[] = [
  { prompt: "Where does a wave break first?", answer: "The peak", right: true, why: "The peak is where white water first shows." },
  { prompt: "The calm between two sets is the ___.", answer: "lull", right: true, why: "A lull is your moment to paddle out." },
  { prompt: "Match each word to its meaning", answer: "3 of 4", right: false, why: "O ombro is the shoulder, not the peak." },
  { prompt: "How to find the peak", answer: "Right order", right: true, why: "Watch, line up, count, then paddle in the lull." },
  { prompt: "Most beaches give three to seven waves in a ___.", answer: "set", right: true, why: "A set is a group of bigger waves arriving together." },
  { prompt: "In your own words: why paddle out in the lull?", answer: "Fewer waves", right: true, why: "You reach the line-up without being pushed back." },
  { prompt: "Which break peaks in the same spot every time?", answer: "Beach", right: false, why: "A reef peaks in the same spot; sand moves." },
  { prompt: "Write the word you hear.", answer: "prancha", right: true, why: "A prancha is the board." },
]

const parts: ExamScore[] = [
  { name: "Listening", line: "Marked", score: "9 of 10", value: 90 },
  { name: "Reading", line: "Marked", score: "5 of 6", value: 83 },
  { name: "Writing", line: "Your teacher marks it by Tuesday" },
]

function ResultsBlock({ state = "practice" }: { state?: string }) {
  const exam = state === "exam"
  return (
    <CourseFrame sidebar={state === "sidebar" ? sidebar : undefined} back={{ label: exam ? "Level 1" : "Lesson 3.3", href: "#" }}>
      <PageSections>
        <IntroCard
          eyebrow={exam ? "Level 1 water check" : "Practice · Lesson 3.3"}
          title={exam ? "You passed," : "Good session,"}
          subtitle={exam ? "with one part to come." : "six of eight right."}
          description={exam ? "Two parts marked. Writing comes back from your teacher by Tuesday." : "Two to look at again before the chapter check."}
          aside={
            exam ? (
              <IntroCardScore label="So far" score="88%" value={88} items={[{ value: "14 of 16", label: "right" }, { value: "70%", label: "to pass" }]} />
            ) : (
              <IntroCardScore label="Your score" score="6 of 8" value={75} items={[{ value: "4 min", label: "taken" }, { value: "3", label: "words learnt" }]} />
            )
          }
          points={[
            { title: exam ? "Strongest" : "Got right", text: exam ? "Listening: 9 of 10, only the tide times slipped." : "Finding the peak, the lull, and the order to paddle out." },
            { title: "Look again", text: "Matching the words, and which break peaks in one spot." },
          ]}
          actions={
            <>
              <Button>{exam ? "Review answers" : "Practise the 2 again"}</Button>
              <Button variant="ghost">{exam ? "Back to course" : "Next lesson"}</Button>
            </>
          }
        />
        {exam ? (
          <CourseSection title="By part" note="3 parts">
            <ExamScoreList parts={parts} />
          </CourseSection>
        ) : (
          <CourseSection title="Your answers" note="6 of 8 right">
            <QuestionList>
              {answers.map((a, at) => (
                <Question key={a.prompt} n={at + 1} kind="" state="answered" result={a.right ? "right" : "wrong"} prompt={a.prompt} answer={a.answer}>
                  <QuestionFeedback result={a.right ? "right" : "wrong"} title={a.right ? "Right." : "Not quite."}>{a.why}</QuestionFeedback>
                </Question>
              ))}
            </QuestionList>
          </CourseSection>
        )}
      </PageSections>
    </CourseFrame>
  )
}

export { ResultsBlock }
