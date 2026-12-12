"use client"

import * as React from "react"

import { BookOpenIcon, CircleHelpIcon, CloseIcon, FileTextIcon, HomeIcon, LibraryIcon, PencilIcon, TypeIcon, VolumeIcon, WavesIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CourseFrame, type CourseFrameSidebar } from "@/components/ui/course-frame"
import { Input } from "@/components/ui/input"
import { Question, QuestionFeedback, QuestionGap, QuestionList } from "@/components/ui/question"
import { RadioGroup, RadioGroupCard } from "@/components/ui/radio-group"
import { Text } from "@/components/ui/text"
import { ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"

// Practice: a lesson's questions as one scrolling page. Answered ones fold
// to a line with the answer and a tick or a cross (open one to see why),
// the current one is open, and the ones to come show dimmed so the page can
// be read ahead. The head stays at the top with the Progress line and the
// count; a Toolbar at the foot carries End, the score so far and listen.
// Check fills the gap; the feedback line says why. The sidebar state shows
// it in Course Frame's sidebar.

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

function PracticeBlock({ state = "practice" }: { state?: string }) {
  const [choice, setChoice] = React.useState<string>()
  const [checked, setChecked] = React.useState(false)
  return (
    <CourseFrame
      sidebar={state === "sidebar" ? sidebar : undefined}
      back={{ label: "Lesson 3.3", href: "#" }}
      barLabel="Practice"
      bar={
        <>
          <ToolbarButton><CloseIcon /><span className="max-sm:hidden">End</span></ToolbarButton>
          <Text inline variant="small" className="px-2 whitespace-nowrap">3 right · 1 to look at</Text>
          <ToolbarSeparator />
          <ToolbarButton size="icon" aria-label="Listen"><VolumeIcon /></ToolbarButton>
        </>
      }
    >
      <Text>Lesson 3.3 · 8 questions · about 5 minutes. Answered questions fold up; open one to see it again.</Text>
      <QuestionList title="Practice · Where the peak breaks" value={50} count="4 of 8" className="mt-3">
        <Question n={1} kind="Choose" state="answered" result="right" prompt="Where does a wave break first?" answer="The peak">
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
        <Question n={5} kind="Fill the gap" state="open">
          <QuestionGap
            before="Most beaches give three to seven waves in a"
            after="."
            choices={["peak", "shoulder", "lull", "set"]}
            value={choice}
            onValueChange={(next) => !checked && setChoice(next)}
            checked={checked}
            answer="set"
          />
          {checked ? (
            <QuestionFeedback result={choice === "set" ? "right" : "wrong"} title={choice === "set" ? "Right." : "Not quite."}>A set is a group of bigger waves arriving together.</QuestionFeedback>
          ) : (
            <div className="flex gap-2">
              <Button disabled={!choice} onClick={() => setChecked(true)}>Check</Button>
              <Button variant="ghost"><CircleHelpIcon />Hint</Button>
            </div>
          )}
        </Question>
        <Question n={6} kind="Type the answer" state="waiting" prompt="In your own words: why paddle out in the lull?">
          <Input placeholder="Your answer" className="max-w-80" />
        </Question>
        <Question n={7} kind="Choose" state="waiting" prompt="Which break peaks in the same spot every time?">
          <RadioGroup>
            <RadioGroupCard value="beach" title="Beach" />
            <RadioGroupCard value="reef" title="Reef" />
          </RadioGroup>
        </Question>
        <Question n={8} kind="Listen and write" state="waiting" prompt="Write the word you hear.">
          <Input placeholder="Your answer" className="max-w-80" />
        </Question>
      </QuestionList>
    </CourseFrame>
  )
}

export { PracticeBlock }
