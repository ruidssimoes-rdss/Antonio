"use client"

import * as React from "react"

import {
  ArrowRightIcon,
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  SchoolIcon,
  SettingsIcon,
  StarIcon,
  SurfboardIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { FocusedColumn } from "@/components/ui/page-column"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Stepper, StepperItem } from "@/components/ui/stepper"
import { Text } from "@/components/ui/text"

// Onboarding checklist: a new Maré school's first run, in the App Shell
// (Strip), Overview chosen. One job: get the school ready to take its first
// booking. The top row: "Overview / Get started" and Hide checklist. Under
// it, centred and 480 wide: one line on why, how far setup is as a
// Progress ("3 of 6 done"), then the six steps as a vertical Stepper. Only
// the current step carries its action (and Skip); done steps say what was
// set, upcoming ones wait. Doing or skipping a step moves the checklist on;
// a skipped step comes back at the end. When every step is done, an Empty
// message says so, with the next place to go. Three states: start, halfway
// and done.

type ChecklistState = "start" | "halfway" | "done"

type Step = {
  id: string
  title: string
  // What the step asks, while it is not done.
  line: string
  // What was set, once done.
  doneLine: string
  action: string
}

const steps: Step[] = [
  {
    id: "school",
    title: "Add your school",
    line: "The beach, the meeting point and a photo of the hut.",
    doneLine: "Maré Peniche, Baleal north car park.",
    action: "Add school",
  },
  {
    id: "lessons",
    title: "Set lesson times",
    line: "When lessons start, how long they run and how many fit in a group.",
    doneLine: "09:00, 11:30 and 15:00, 90 minutes, up to 8.",
    action: "Set times",
  },
  {
    id: "prices",
    title: "Set prices",
    line: "A price per lesson for each level, and a pack of five.",
    doneLine: "From €45, pack of five €200.",
    action: "Set prices",
  },
  {
    id: "instructors",
    title: "Invite instructors",
    line: "Each gets their own lessons and students on their phone.",
    doneLine: "3 instructors invited.",
    action: "Invite instructors",
  },
  {
    id: "payouts",
    title: "Connect payouts",
    line: "The account lesson money is paid into, every Friday.",
    doneLine: "Account ending 4821.",
    action: "Connect account",
  },
  {
    id: "publish",
    title: "Publish the booking page",
    line: "Students can book once it is live. It can be hidden again at any time.",
    doneLine: "Live at mare.pt/peniche.",
    action: "Publish page",
  },
]

const startDone: Record<ChecklistState, number> = { start: 0, halfway: 3, done: steps.length }

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

// Each row's icon, for the folded sidebar.
const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Schools: SchoolIcon,
  Instructors: UsersIcon,
  Students: CircleUserIcon,
  Lessons: SurfboardIcon,
  Payouts: WalletIcon,
  Reviews: StarIcon,
  Messages: MessagesIcon,
  Reports: BarChartIcon,
}

function OnboardingChecklistBlock({
  state,
  onStateChange,
}: {
  state?: ChecklistState
  onStateChange?: (state: ChecklistState) => void
}) {
  const current = state ?? "halfway"
  // The order steps are worked in: a skipped step goes to the end.
  const [order, setOrder] = React.useState(() => steps.map((step) => step.id))
  const [done, setDone] = React.useState(() => new Set(steps.slice(0, startDone[current]).map((step) => step.id)))
  const [hidden, setHidden] = React.useState(false)

  // The stage's toolbar sets the state: start again from it.
  const [seen, setSeen] = React.useState(current)
  if (seen !== current) {
    setSeen(current)
    setOrder(steps.map((step) => step.id))
    setDone(new Set(steps.slice(0, startDone[current]).map((step) => step.id)))
    setHidden(false)
  }

  const ordered = order.map((id) => steps.find((step) => step.id === id)!)
  const next = ordered.find((step) => !done.has(step.id))
  const count = done.size
  const nav: AppShellNavItem[] = stripNav.map((label) => ({
    label,
    icon: stripIcons[label],
    active: label === "Overview",
  }))

  const complete = (id: string) => {
    const after = new Set(done).add(id)
    setDone(after)
    const reached: ChecklistState = after.size === steps.length ? "done" : after.size >= 3 ? "halfway" : "start"
    if (reached !== current && reached === "done") onStateChange?.(reached)
  }

  const skip = (id: string) => setOrder((now) => [...now.filter((each) => each !== id), id])

  return (
    <AppShell
      id="mare-onboarding"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Overview</BreadcrumbSection>
            <BreadcrumbItem>
              <BreadcrumbPage>Get started</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          {!hidden && next && <PageHeaderActions secondary={[{ label: "Hide checklist", onClick: () => setHidden(true) }]} />}
        </PageHeader>
      }
    >
      <section aria-label="Get started">
        <FocusedColumn>
          {!next || hidden ? (
            <Empty look="box">
              <EmptyHeader>
                <EmptyTitle>{next ? "Checklist hidden" : "Maré Peniche is ready for bookings"}</EmptyTitle>
                <EmptyDescription>
                  {next
                    ? `${steps.length - count} steps are left. The checklist comes back from Settings at any time.`
                    : "Every step is done and the booking page is live. Bookings show on the Overview as they come in."}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button variant="outline" onClick={() => (next ? setHidden(false) : undefined)}>
                  {next ? "Show checklist" : "Go to Bookings"}
                  {!next && <ArrowRightIcon data-icon="inline-end" />}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <Text variant="title">Get Maré Peniche ready</Text>
                  <Text>Six steps before the first student can book. Each can be changed later in Settings.</Text>
                </div>
                <Progress value={Math.round((count / steps.length) * 100)} getAriaValueText={() => `${count} of ${steps.length} steps done`}>
                  <ProgressLabel>Setup</ProgressLabel>
                  <ProgressValue>{() => `${count} of ${steps.length} done`}</ProgressValue>
                </Progress>
              </div>
              <Stepper orientation="vertical" aria-label="Setup steps">
                {ordered.map((step) => {
                  const isDone = done.has(step.id)
                  const isNext = step.id === next.id
                  return (
                    <StepperItem
                      key={step.id}
                      title={step.title}
                      description={isDone ? step.doneLine : step.line}
                      status={isDone ? "done" : isNext ? "current" : "upcoming"}
                    >
                      {isNext && (
                        <>
                          <Button onClick={() => complete(step.id)}>{step.action}</Button>
                          {step.id !== "publish" && (
                            <Button variant="ghost" onClick={() => skip(step.id)}>
                              Skip for now
                            </Button>
                          )}
                        </>
                      )}
                    </StepperItem>
                  )
                })}
              </Stepper>
            </>
          )}
        </FocusedColumn>
      </section>
    </AppShell>
  )
}

export { OnboardingChecklistBlock }
export type { ChecklistState }
