"use client"

import { useState, type FormEvent } from "react"

import { FocusedColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderContent, PageHeaderDescription, PageHeaderTitle } from "@/components/ui/page-header"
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
import { Text } from "@/components/ui/text"

// Questionnaire: a guided booking, one question at a time, centred in the
// window under its headline, no App Shell. Two states: Booking, three
// questions (a lesson with a typed answer, extras to pick several, a day);
// and First school, one question with a choice that cannot be picked.
// Letters pick a choice; Next, Previous and Skip move between questions.

type QuestionnaireState = "booking" | "first-school"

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

const schoolItems = [
  {
    choices: [{ value: "ericeira" }, { value: "caparica" }, { value: "nazare", disabled: true }],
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

function Booking({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <Questionnaire defaultItem="lesson" items={bookingItems} shortcuts="letters" onSubmit={onSubmit}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="lesson" required>
        <QuestionnaireTitle>Which lesson suits the group best?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose one, or write another answer.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="beginner">
            <Text inline variant="strong">Beginner</Text>
            <QuestionnaireChoiceDescription>Foam boards and waist deep water, 90 minutes.</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="improver">
            <Text inline variant="strong">Improver</Text>
            <QuestionnaireChoiceDescription>Green waves, coached from the water.</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="private">
            <Text inline variant="strong">Private</Text>
            <QuestionnaireChoiceDescription>One instructor for one student.</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireInput aria-label="Another lesson" placeholder="Another answer" />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="extras" multiple>
        <QuestionnaireTitle>What should the booking include?</QuestionnaireTitle>
        <QuestionnaireDescription>Select all that apply, or skip this question.</QuestionnaireDescription>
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
    </Questionnaire>
  )
}

function FirstSchool({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <Questionnaire defaultItem="school" items={schoolItems} onSubmit={onSubmit}>
      <QuestionnaireItem name="school" required>
        <QuestionnaireTitle>Where should Tomás Amaro surf first?</QuestionnaireTitle>
        <QuestionnaireDescription>Nazaré is closed to lessons and opens again in spring.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="ericeira">
            <Text inline variant="strong">Ericeira</Text>
            <QuestionnaireChoiceDescription>Beach break at Foz do Lizandro</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="caparica">
            <Text inline variant="strong">Costa da Caparica</Text>
            <QuestionnaireChoiceDescription>Long sandy beach near Lisbon</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="nazare" disabled>
            <Text inline variant="strong">Nazaré</Text>
            <QuestionnaireChoiceDescription>Opens again in spring</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <Navigation />
    </Questionnaire>
  )
}

function QuestionnaireBlock({ state }: { state?: QuestionnaireState }) {
  const current = state ?? "booking"
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  return (
    <div className="flex min-h-dvh w-full items-center justify-center">
      <FocusedColumn>
        <PageHeader>
          <PageHeaderContent>
            <PageHeaderTitle size="heading">Book a lesson</PageHeaderTitle>
            <PageHeaderDescription>A few questions, one at a time. It takes about a minute.</PageHeaderDescription>
          </PageHeaderContent>
        </PageHeader>
        {current === "booking" ? (
          <Booking key="booking" onSubmit={handleSubmit} />
        ) : (
          <FirstSchool key="first-school" onSubmit={handleSubmit} />
        )}
        {saved && <Text variant="quiet">Answers saved.</Text>}
      </FocusedColumn>
    </div>
  )
}

export { QuestionnaireBlock }
export type { QuestionnaireState }
