"use client"

import * as React from "react"

import {
  AiSparkleFilledIcon,
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CloudRainIcon,
  CreditCardIcon,
  HomeIcon,
  MessagesIcon,
  SettingsIcon,
  UsersIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList } from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Diff, DiffValue } from "@/components/ui/diff"
import { HoldToConfirm } from "@/components/ui/hold-to-confirm"
import { Message, MessageContent } from "@/components/ui/message"
import { PageHeader } from "@/components/ui/page-header"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

// Agent approval: an assistant inside the App Shell (Strip) that proposes
// changes and waits to be told. Each proposal is a Card: what it will do
// (the title) and who it touches (the line under it), a status tag, then
// how it got there as a folded Trace, then the change itself, each value
// old beside new (Diff Value) and any message it will send as an inline
// Diff. The foot decides: Decline, and Approve for a change that can be
// undone, or Hold to Confirm for one that cannot (a cancel with a refund).
// Once decided, the foot gives way to one quiet line saying what happened,
// and the tag follows. The stage's states: waiting, and decided.

type Decision = "waiting" | "approved" | "declined"

const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Instructors: UsersIcon,
  Assistant: MessagesIcon,
  Reports: BarChartIcon,
}

const nav: AppShellNavItem[] = Object.keys(stripIcons).map((label) => ({
  label,
  icon: stripIcons[label],
  active: label === "Assistant",
}))

const moves = [
  { lesson: "Beginner group, 6 students", from: "Sat 5 Dec, 09:00", to: "Sun 6 Dec, 09:00" },
  { lesson: "Beginner group, 5 students", from: "Sat 5 Dec, 11:30", to: "Sun 6 Dec, 11:30" },
  { lesson: "Improver group, 4 students", from: "Sat 5 Dec, 14:00", to: "Sun 6 Dec, 14:00" },
]

const emailBefore = "Your lesson on Saturday 5 December is confirmed. Meet at the beach hut at 09:00."
const emailAfter = "Your lesson on Sunday 6 December is confirmed. Meet at the beach hut at 09:00."

const tags: Record<Decision, { label: string; tone: "warning" | "success" | "destructive" }> = {
  waiting: { label: "Waiting for you", tone: "warning" },
  approved: { label: "Done", tone: "success" },
  declined: { label: "Declined", tone: "destructive" },
}

function AgentApprovalBlock({ state = "waiting", onStateChange }: { state?: string; onStateChange?: (state: string) => void }) {
  const start: Decision = state === "decided" ? "approved" : "waiting"
  const [move, setMove] = React.useState<Decision>(start)
  const [cancel, setCancel] = React.useState<Decision>(start)

  // The stage's toolbar sets both cards at once.
  const [startedAs, setStartedAs] = React.useState(start)
  if (startedAs !== start) {
    setStartedAs(start)
    setMove(start)
    setCancel(start)
  }

  const decide = (set: (decision: Decision) => void, decision: Decision, other: Decision) => {
    set(decision)
    if (other === "waiting") return
    // Both decided: the toolbar follows, and the cards keep what was chosen.
    setStartedAs("approved")
    onStateChange?.("decided")
  }

  return (
    <AppShell
      id="mare-agent-approval"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      header={
        <PageHeader look="toprow">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="min-w-0" aria-current="page">
                <span className="truncate">Assistant</span>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </PageHeader>
      }
    >
      <div className="mx-auto flex w-full max-w-140 flex-col gap-6">
        <Message align="end">
          <MessageContent>
            <Bubble align="end" variant="secondary">
              <BubbleContent>
                The swell drops on Saturday. Move Saturday&apos;s group lessons to Sunday, and cancel the 16:00 private, it is below the minimum.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>

        <Message>
          <MessageContent>
            <Bubble variant="ghost">
              <BubbleContent>Two changes to approve. Nothing happens until you decide.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>

        <Card>
          <CardHeader>
            <CardTitle>Move 3 lessons to Sunday</CardTitle>
            <CardDescription>15 students, 3 instructors, an email to each student</CardDescription>
            <CardAction>
              <Badge look="status" tone={tags[move].tone}>
                {tags[move].label}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Trace>
              <TraceCollapsible>
                <TraceCollapsibleTrigger>
                  <TraceLine>
                    <TraceIcon>
                      <AiSparkleFilledIcon />
                    </TraceIcon>
                    <TraceTitle>Checked 3 sources</TraceTitle>
                    <TraceDescription>2.1s</TraceDescription>
                  </TraceLine>
                </TraceCollapsibleTrigger>
                <TraceCollapsibleContent>
                  <Trace>
                    <TraceLine>
                      <TraceIcon>
                        <CloudRainIcon />
                      </TraceIcon>
                      <TraceTitle>Peniche forecast: 0.4m Sat, 1.2m Sun</TraceTitle>
                    </TraceLine>
                    <TraceLine>
                      <TraceIcon>
                        <CalendarIcon />
                      </TraceIcon>
                      <TraceTitle>3 group lessons on Sat 5 Dec</TraceTitle>
                    </TraceLine>
                    <TraceLine>
                      <TraceIcon>
                        <UsersIcon />
                      </TraceIcon>
                      <TraceTitle>Miguel, Ana and Pedro free on Sunday</TraceTitle>
                    </TraceLine>
                  </Trace>
                </TraceCollapsibleContent>
              </TraceCollapsible>
            </Trace>
            <div className="flex flex-col gap-2">
              {moves.map((each) => (
                <div key={each.from} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <Text variant="strong">{each.lesson}</Text>
                  <DiffValue from={each.from} to={each.to} />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <Text variant="quiet">Email to students</Text>
              <Diff before={emailBefore} after={emailAfter} />
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            {move === "waiting" ? (
              <>
                <Button variant="outline" onClick={() => decide(setMove, "declined", cancel)}>
                  Decline
                </Button>
                <Button onClick={() => decide(setMove, "approved", cancel)}>Approve</Button>
              </>
            ) : (
              <Text className="mr-auto">
                {move === "approved" ? "Moved at 18:42. 15 emails sent." : "Declined. Saturday stays as it is."}
              </Text>
            )}
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cancel the 16:00 private lesson</CardTitle>
            <CardDescription>Rodrigo Pinto, a refund to the card ending 4821</CardDescription>
            <CardAction>
              <Badge look="status" tone={tags[cancel].tone}>
                {tags[cancel].label}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Trace>
              <TraceCollapsible>
                <TraceCollapsibleTrigger>
                  <TraceLine>
                    <TraceIcon>
                      <AiSparkleFilledIcon />
                    </TraceIcon>
                    <TraceTitle>Checked 2 sources</TraceTitle>
                    <TraceDescription>0.8s</TraceDescription>
                  </TraceLine>
                </TraceCollapsibleTrigger>
                <TraceCollapsibleContent>
                  <Trace>
                    <TraceLine>
                      <TraceIcon>
                        <CalendarIcon />
                      </TraceIcon>
                      <TraceTitle>1 student booked; private lessons need 2</TraceTitle>
                    </TraceLine>
                    <TraceLine>
                      <TraceIcon>
                        <CreditCardIcon />
                      </TraceIcon>
                      <TraceTitle>Paid €90.00 on 28 Nov, refundable in full</TraceTitle>
                    </TraceLine>
                  </Trace>
                </TraceCollapsibleContent>
              </TraceCollapsible>
            </Trace>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <Text variant="strong">Booking</Text>
                <DiffValue from="Confirmed" to="Cancelled" />
              </div>
              <Separator />
              <div className="flex items-baseline justify-between gap-3">
                <Text variant="strong">Refund</Text>
                <DiffValue from="€0.00" to="€90.00" />
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-3">
                <Text variant="strong">Email</Text>
                <Text inline variant="quiet">
                  Cancellation and refund notice
                </Text>
              </div>
            </div>
            <Text variant="quiet">A refund cannot be taken back.</Text>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            {cancel === "waiting" ? (
              <>
                <Button variant="outline" onClick={() => decide(setCancel, "declined", move)}>
                  Decline
                </Button>
                <HoldToConfirm
                  tone="danger"
                  aria-label="Hold to cancel and refund €90.00"
                  doneLabel="Cancelled"
                  onConfirm={() => decide(setCancel, "approved", move)}
                >
                  Hold to cancel and refund
                </HoldToConfirm>
              </>
            ) : (
              <Text className="mr-auto">
                {cancel === "approved" ? "Cancelled at 18:43. €90.00 refunded." : "Declined. The lesson stays booked."}
              </Text>
            )}
          </CardFooter>
        </Card>
      </div>
    </AppShell>
  )
}

export { AgentApprovalBlock }
