"use client"

import * as React from "react"

import { ArrowRightIcon, BookOpenIcon, CircleHelpIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, TypeIcon, VolumeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, CourseHeading, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { AnswerField, AnswerScene } from "@/components/ui/answer-field"
import { ListenPlayer } from "@/components/ui/listen-player"
import { Question, QuestionChoice, QuestionFeedback, QuestionGap, QuestionList, QuestionPrompt, type QuestionMark } from "@/components/ui/question"
import { WordTiles } from "@/components/ui/word-tiles"

// Practice: a lesson's questions as one scrolling page, with no toolbar.
// The title sits at 36; a sticky row keeps one dash per question (green
// right, red wrong, the brand for the open one) and the count. Answered
// questions fold to a line with the answer and a filled disc (open one to
// see why), the current one is open (the kind, the question at 20, framed
// choice rows 48 tall with keys A to D, a tinted box that says why once
// checked), and the ones to come show dimmed so the page can be read
// ahead. The language state is a Portuguese practice with the four kinds a
// course asks most. The sidebar state shows it in Course Frame's sidebar.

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

const listen = <Button variant="ghost" size="icon" aria-label="Listen"><VolumeIcon /></Button>

// The language state: write, reply, listen and write, and build the sentence.
function LanguagePractice({ state }: { state: string }) {
  const marks: QuestionMark[] = ["right", "open", "todo", "todo", "todo", "todo", "todo", "todo", "todo", "todo"]
  return (
    <CourseFrame sidebar={state === "sidebar" ? sidebar : undefined} back={{ label: "Lesson 2.1", href: "#" }} tools={listen}>
      <CourseHeading
        size="task"
        eyebrow="Practice · 10 questions · about 6 minutes"
        title="At the beach"
        line="Type in Portuguese. Accents count, but a missed one is only nearly wrong."
      />
      <QuestionList marks={marks} count="1 of 10" className="mt-6">
        <Question n={1} kind="Write it in Portuguese" state="answered" result="right" prompt="I'm going to the beach on Saturday." answer="Vou à praia no sábado.">
          <QuestionFeedback result="right" title="Right.">À is a plus a: to the beach.</QuestionFeedback>
        </Question>
        <Question n={2} kind="Reply" state="open">
          <AnswerScene scene="A friend on the sand asks what time it is. It is noon." line="Que horas são?" lang="pt-PT" onListen={() => {}} />
          <AnswerField answer="É meio-dia." lang="pt-PT" defaultValue="E meio-dia." defaultChecked why="Meio-dia is noon; é, not são, because it is one hour." />
          <Button size="xl" className="self-start">Next question<ArrowRightIcon data-icon="inline-end" /></Button>
        </Question>
        <Question n={3} kind="Listen and write" state="waiting">
          <ListenPlayer duration={3} />
          <AnswerField answer="A maré está a subir." lang="pt-PT" />
        </Question>
        <Question n={4} kind="Build the sentence" state="waiting" prompt="Christmas is in December.">
          <WordTiles tiles={["O", "Natal", "é", "em", "dezembro"]} distractors={["no", "está"]} lang="pt-PT" />
        </Question>
      </QuestionList>
    </CourseFrame>
  )
}

function PracticeBlock({ state = "practice" }: { state?: string }) {
  return state === "language" ? <LanguagePractice state={state} /> : <LessonPractice state={state} />
}

const choices = ["Right at the water's edge", "On the sand bar, about 80 metres out", "Only when the tide is rising", "In the lull between sets"]

function LessonPractice({ state }: { state: string }) {
  const [choice, setChoice] = React.useState<number | undefined>(0)
  const [checked, setChecked] = React.useState(true)
  const right = choice === 1
  const marks: QuestionMark[] = ["right", "right", "wrong", "right", checked ? (right ? "right" : "wrong") : "open", "todo", "todo", "todo"]
  return (
    <CourseFrame sidebar={state === "sidebar" ? sidebar : undefined} back={{ label: "Lesson 3.3", href: "#" }} tools={listen}>
      <CourseHeading size="task" eyebrow="Practice · 8 questions · about 5 minutes" title="Where the peak breaks" />
      <QuestionList marks={marks} count={`${checked ? 5 : 4} of 8`} className="mt-6">
        <Question n={1} kind="Choose one" state="answered" result="right" prompt="Where does a wave break first?" answer="The peak">
          <QuestionFeedback result="right" title="Right.">The peak is where white water first shows.</QuestionFeedback>
        </Question>
        <Question n={2} kind="Fill the gap" state="answered" result="right" prompt="The calm between two sets is the ___." answer="lull">
          <QuestionFeedback result="right" title="Right.">A lull is your moment to paddle out.</QuestionFeedback>
        </Question>
        <Question n={3} kind="Match" state="answered" result="wrong" prompt="Match each word to its meaning" answer="3 of 4">
          <QuestionFeedback result="wrong" title="Nearly.">O ombro is the shoulder, not the peak.</QuestionFeedback>
        </Question>
        <Question n={4} kind="Put in order" state="answered" result="right" prompt="How to find the peak" answer="Right order">
          <QuestionFeedback result="right" title="Right.">Watch, line up, count, then paddle in the lull.</QuestionFeedback>
        </Question>
        <Question n={5} kind="Choose one" state="open">
          <QuestionPrompt>When do the waves break first at low tide?</QuestionPrompt>
          <QuestionChoice choices={choices} value={choice} onValueChange={setChoice} checked={checked} answer={1} />
          {checked ? (
            <>
              <QuestionFeedback result={right ? "right" : "wrong"} title={right ? "Right." : "Not quite."}>
                At low tide the sand bar is close to the surface, so waves trip on it first, about 80 metres out.
              </QuestionFeedback>
              <Button size="xl" className="self-start">Next question<ArrowRightIcon data-icon="inline-end" /></Button>
            </>
          ) : (
            <div className="flex gap-2">
              <Button size="xl" disabled={choice === undefined} onClick={() => setChecked(true)}>Check</Button>
              <Button variant="ghost" size="xl"><CircleHelpIcon />Hint</Button>
            </div>
          )}
        </Question>
        <Question n={6} kind="Fill the gap" state="waiting">
          <QuestionGap before="Most beaches give three to seven waves in a" after="." choices={["peak", "shoulder", "lull", "set"]} />
        </Question>
        <Question n={7} kind="Type the answer" state="waiting" prompt="What is the calm between two sets called?">
          <AnswerField answer="The lull" accept={["Lull", "A lull"]} />
        </Question>
        <Question n={8} kind="Listen and write" state="waiting" prompt="Write the word you hear.">
          <ListenPlayer duration={2} />
          <AnswerField answer="shoulder" />
        </Question>
      </QuestionList>
    </CourseFrame>
  )
}

export { PracticeBlock }
