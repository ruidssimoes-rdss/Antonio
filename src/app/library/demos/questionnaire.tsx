"use client"

import { useState, type FormEvent } from "react"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"

import { Row } from "./row"

const bookingItems = [
  {
    choices: [{ value: "beginner" }, { value: "improver" }, { value: "private" }],
    name: "lesson",
    required: true,
  },
  {
    choices: [{ value: "board" }, { value: "wetsuit" }, { value: "photos" }],
    name: "extras",
  },
  {
    choices: [{ value: "saturday" }, { value: "next-week" }, { value: "later" }],
    name: "date",
    required: true,
  },
] as const

const startItems = [
  {
    choices: [
      { value: "ericeira" },
      { value: "caparica" },
      { value: "nazare", disabled: true },
    ],
    name: "school",
    required: true,
  },
] as const

function Navigation() {
  return (
    <QuestionnaireActions>
      <QuestionnairePrevious />
      <QuestionnaireSkip />
      <QuestionnaireNext />
      <QuestionnaireSubmit>Save answers</QuestionnaireSubmit>
    </QuestionnaireActions>
  )
}

function QuestionnaireDemo() {
  const [saved, setSaved] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved("Answers saved.")
  }

  return (
    <>
      <Row label="Several questions, one at a time">
        <Questionnaire
          className="max-w-lg"
          defaultItem="lesson"
          items={bookingItems}
          shortcuts="letters"
          onSubmit={handleSubmit}
        >
          <QuestionnaireProgress />
          <QuestionnaireItem name="lesson" required>
            <QuestionnaireTitle>Which lesson suits the group best?</QuestionnaireTitle>
            <QuestionnaireDescription>
              Choose one, or write another answer.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="beginner">
                <span className="font-medium">Beginner</span>
                <QuestionnaireChoiceDescription>
                  Foam boards and waist deep water, 90 minutes.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="improver">
                <span className="font-medium">Improver</span>
                <QuestionnaireChoiceDescription>
                  Green waves, coached from the water.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="private">
                <span className="font-medium">Private</span>
                <QuestionnaireChoiceDescription>
                  One instructor for one student.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireInput aria-label="Another lesson" placeholder="Another answer" />
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="extras" multiple>
            <QuestionnaireTitle>What should the booking include?</QuestionnaireTitle>
            <QuestionnaireDescription>
              Select all that apply, or skip this question.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="board">Board hire</QuestionnaireChoice>
              <QuestionnaireChoice value="wetsuit">Wetsuit hire</QuestionnaireChoice>
              <QuestionnaireChoice value="photos">Photos</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="date" required>
            <QuestionnaireTitle>When should the lesson be booked?</QuestionnaireTitle>
            <QuestionnaireDescription>The swell looks best on Sat 5 Dec.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="saturday">Sat 5 Dec</QuestionnaireChoice>
              <QuestionnaireChoice value="next-week">Next week</QuestionnaireChoice>
              <QuestionnaireChoice value="later">Later</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <Navigation />
          {saved && <p className="text-sm text-muted-foreground">{saved}</p>}
        </Questionnaire>
      </Row>
      <Row label="With a disabled choice">
        <Questionnaire
          className="max-w-lg"
          defaultItem="school"
          items={startItems}
          onSubmit={handleSubmit}
        >
          <QuestionnaireItem name="school" required>
            <QuestionnaireTitle>Where should Tomás Amaro surf first?</QuestionnaireTitle>
            <QuestionnaireDescription>
              Nazaré is closed to lessons and opens again in spring.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="ericeira">
                <span className="font-medium">Ericeira</span>
                <QuestionnaireChoiceDescription>
                  Beach break at Foz do Lizandro
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="caparica">
                <span className="font-medium">Costa da Caparica</span>
                <QuestionnaireChoiceDescription>
                  Long sandy beach near Lisbon
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="nazare" disabled>
                <span className="font-medium">Nazaré</span>
                <QuestionnaireChoiceDescription>
                  Opens again in spring
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <Navigation />
        </Questionnaire>
      </Row>
    </>
  )
}

export { QuestionnaireDemo }
