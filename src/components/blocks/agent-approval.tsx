"use client"

import * as React from "react"

import { CalendarIcon, CheckIcon, PlusIcon } from "@/components/icons"
import { school } from "@/components/school"
import { AppShell } from "@/components/ui/app-shell"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { DiffValue } from "@/components/ui/diff"
import { HoldToConfirm } from "@/components/ui/hold-to-confirm"
import { Job, JobTree, JobTreeRoot } from "@/components/ui/job-tree"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Message, MessageContent } from "@/components/ui/message"
import { PromptBox } from "@/components/ui/prompt-box"
import { Text } from "@/components/ui/text"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

// Agent approval: an assistant inside the App Shell (List) that has done
// what it was asked and leaves the one thing it cannot decide. First what it
// found, in a Trace that opens on its own findings (the wind, the number of
// lessons), not on the names of its steps. Then the answer in plain words.
// Then one list: a row for each thing that changed, old beside new (Diff
// Value), and last the row that waits, with its answers in it: a Button for
// what can be undone, Hold to Confirm for what cannot (money going back).
// Once decided the row says what happened and its answers are gone. The
// stage's states: working, where a Job Tree shows how far it is and the branch
// that stopped to ask, then waiting, and decided.

type Decision = "waiting" | "offered" | "refunded"

const findings = [
  { what: "Read the forecast for Ericeira", fact: "wind 38 km/h from 10:00" },
  { what: "Looked at Thursday", fact: "4 lessons after 10:00" },
  { what: "Checked who is free on Friday", fact: "Miguel and Ana" },
  { what: "Asked 9 students", fact: "8 said yes" },
]

const moves = [
  { lesson: "Beginner group, 5 students", from: "Thu 10:00", to: "Fri 10:00" },
  { lesson: "Henrique Gomes, private", from: "Thu 12:30", to: "Fri 13:00" },
  { lesson: "Improver pair", from: "Thu 14:00", to: "Fri 15:00" },
]

const lines: Record<Decision, string> = {
  waiting: "Free on Saturday at 11:00, or €90 back",
  offered: "Offered Saturday at 11:00. She has the message.",
  refunded: "€90 is on its way back to her card.",
}

function Working({ onAnswer }: { onAnswer: () => void }) {
  return (
    <div className="flex flex-col gap-6">
      <Text variant="reading">I am moving what can&apos;t go out. One thing first.</Text>
      <JobTree>
        <JobTreeRoot icon={<CalendarIcon />}>Move Thursday&apos;s lessons</JobTreeRoot>
        <Job name="Read the forecast" state="done" note="38 km/h from 10:00" />
        <Job name="Find who is free" state="done" note="Miguel and Ana" />
        <Job name="Ask 9 students" state="working" progress={60} note="5 answered" />
        <Job name="Book the beach" state="asking" note="Waits for you">
          <Text>Foz do Lizandro is full on Friday morning. Use Ribeira, or keep the beach and start at 13:00?</Text>
          <div className="flex flex-wrap gap-2">
            <Button onClick={onAnswer}>Use Ribeira</Button>
            <Button variant="secondary" onClick={onAnswer}>
              Start at 13:00
            </Button>
          </div>
        </Job>
        <Job name="Write to everyone" note="After that" />
      </JobTree>
    </div>
  )
}

function AgentApprovalBlock({ state = "waiting", onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const start: Decision = state === "decided" ? "offered" : "waiting"
  const [decision, setDecision] = React.useState<Decision>(start)

  // The stage's toolbar sets the row.
  const [startedAs, setStartedAs] = React.useState(start)
  if (startedAs !== start) {
    setStartedAs(start)
    setDecision(start)
  }

  const decide = (next: Decision) => {
    setDecision(next)
    // The toolbar follows, and the row keeps what was chosen.
    setStartedAs("offered")
    onStateChange?.("decided")
  }

  return (
    <AppShell
      id="mare-agent-approval"
      {...school("Assistant")}
      contentAlign="fill"
      stripActions={
        <Button variant="outline" className="@max-4xl/app-shell:hidden">
          New task
        </Button>
      }
      phoneLayout={{ action: { label: "New task", icon: PlusIcon, onClick: () => {} } }}
    >
      <div className="flex h-full min-h-0 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto px-6">
          <div className="mx-auto flex w-full max-w-140 flex-col gap-6 py-8">
            <Message align="end">
              <MessageContent>
                <Bubble align="end" variant="secondary">
                  <BubbleContent>Thursday looks too windy. Move what can&apos;t go out and tell everyone.</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>

            {state === "working" ? (
              <Working onAnswer={() => onStateChange?.("waiting")} />
            ) : (
              <>
                <Trace>
                  <TraceCollapsible defaultOpen>
                    <TraceCollapsibleTrigger>
                      <TraceLine>
                        <TraceTitle>Worked for 2 minutes</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <Trace>
                        {findings.map(({ what, fact }) => (
                          <TraceLine key={what}>
                            <TraceIcon>
                              <CheckIcon />
                            </TraceIcon>
                            <TraceTitle>
                              {what}, <Text inline variant="strong">{fact}</Text>
                            </TraceTitle>
                          </TraceLine>
                        ))}
                      </Trace>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>

                <div className="flex flex-col gap-3">
                  <Text variant="reading">
                    Three of the four lessons are on Friday now, at the same beach with the same instructors. The 08:30 stays, the wind comes after it.
                  </Text>
                  <Text variant="reading">Leonor can&apos;t do Friday. She has already paid.</Text>
                </div>

                <ItemGroup variant="outline">
                  {moves.map(({ lesson, from, to }) => (
                    <Item key={lesson} size="sm">
                      <ItemContent>
                        <Text>{lesson}</Text>
                      </ItemContent>
                      <ItemActions>
                        <Text inline>
                          <DiffValue from={from} to={to} />
                        </Text>
                      </ItemActions>
                    </Item>
                  ))}
                  <Item size="sm" className="py-2.5">
                    <ItemContent>
                      <ItemTitle>Leonor Santos, private</ItemTitle>
                      <ItemDescription aria-live="polite">{lines[decision]}</ItemDescription>
                    </ItemContent>
                    {decision === "waiting" && (
                      <ItemActions>
                        <HoldToConfirm aria-label="Hold to refund €90" doneLabel="Refunded" onConfirm={() => decide("refunded")}>
                          Hold to refund €90
                        </HoldToConfirm>
                        <Button onClick={() => decide("offered")}>Offer Saturday</Button>
                      </ItemActions>
                    )}
                  </Item>
                </ItemGroup>
              </>
            )}
          </div>
        </div>
        <div className="px-6 pb-6">
          <PromptBox onSend={() => {}} placeholder="Ask for something else" className="mx-auto max-w-140" />
        </div>
      </div>
    </AppShell>
  )
}

export { AgentApprovalBlock }
