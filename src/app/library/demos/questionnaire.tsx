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

const releaseItems = [
  {
    choices: [{ value: "day" }, { value: "night" }, { value: "system" }],
    name: "mode",
    required: true,
  },
  {
    choices: [{ value: "pieces" }, { value: "tokens" }, { value: "fixes" }],
    name: "notes",
  },
  {
    choices: [{ value: "friday" }, { value: "next-week" }, { value: "later" }],
    name: "tag",
    required: true,
  },
] as const

const startItems = [
  {
    choices: [
      { value: "foundations" },
      { value: "library" },
      { value: "old-look", disabled: true },
    ],
    name: "start",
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
          defaultItem="mode"
          items={releaseItems}
          shortcuts="letters"
          onSubmit={handleSubmit}
        >
          <QuestionnaireProgress />
          <QuestionnaireItem name="mode" required>
            <QuestionnaireTitle>Which mode should the Library open in?</QuestionnaireTitle>
            <QuestionnaireDescription>
              Choose one, or write another answer.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="day">
                <span className="font-medium">Day</span>
                <QuestionnaireChoiceDescription>
                  Light surfaces, neutral/control-hover at #E1E1E1.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="night">
                <span className="font-medium">Night</span>
                <QuestionnaireChoiceDescription>
                  Dark surfaces, never pure black.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="system">
                <span className="font-medium">Follow the system</span>
                <QuestionnaireChoiceDescription>
                  Match the setting on the device.
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireInput aria-label="Another mode" placeholder="Another answer" />
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="notes" multiple>
            <QuestionnaireTitle>What should every release note include?</QuestionnaireTitle>
            <QuestionnaireDescription>
              Select all that apply, or skip this question.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="pieces">New pieces</QuestionnaireChoice>
              <QuestionnaireChoice value="tokens">Changed tokens</QuestionnaireChoice>
              <QuestionnaireChoice value="fixes">Fixes</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="tag" required>
            <QuestionnaireTitle>When should Release 1.0 be tagged?</QuestionnaireTitle>
            <QuestionnaireDescription>The tag is due Fri 4 Dec.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="friday">Fri 4 Dec</QuestionnaireChoice>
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
          defaultItem="start"
          items={startItems}
          onSubmit={handleSubmit}
        >
          <QuestionnaireItem name="start" required>
            <QuestionnaireTitle>Where should Tomás Amaro start?</QuestionnaireTitle>
            <QuestionnaireDescription>
              The old look is saved at a tag and is not available yet.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="foundations">
                <span className="font-medium">Foundations</span>
                <QuestionnaireChoiceDescription>
                  Tokens, type and spacing
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="library">
                <span className="font-medium">Library</span>
                <QuestionnaireChoiceDescription>
                  All 63 pieces
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="old-look" disabled>
                <span className="font-medium">Old look</span>
                <QuestionnaireChoiceDescription>
                  Comes back later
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
