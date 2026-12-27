"use client"

import * as React from "react"

import { Face } from "@/components/faces"
import { BellIcon, CalendarIcon, SchoolIcon, UsersIcon } from "@/components/icons"
import { ActivityStrip } from "@/components/ui/activity-strip"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CallCard } from "@/components/ui/call-card"
import { DiscountCode, PriceCut, type Discount } from "@/components/ui/discount-code"
import { DropNote } from "@/components/ui/drop-note"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Job, JobTree, JobTreeRoot } from "@/components/ui/job-tree"
import { OpeningBar } from "@/components/ui/opening-bar"
import { PageLines } from "@/components/ui/page-lines"
import { PictureQuestions } from "@/components/ui/picture-questions"
import { PriceBuilder } from "@/components/ui/price-builder"
import { QuickQuestion } from "@/components/ui/quick-question"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { SetupPart, SetupView } from "@/components/ui/setup-view"
import { SiteFill, type SiteFound } from "@/components/ui/site-fill"
import { SlideToConfirm } from "@/components/ui/slide-to-confirm"
import { SpendingLimit } from "@/components/ui/spending-limit"

import { large } from "./pictures-sample"
import { Row } from "./row"

const face = (name: string) => (
  <Avatar>
    <Face name={name} />
  </Avatar>
)

function JobTreeDemo() {
  const [answer, setAnswer] = React.useState<string | null>(null)
  const [progress, setProgress] = React.useState(35)
  React.useEffect(() => {
    const timer = window.setInterval(() => setProgress((now) => (now >= 100 ? 100 : now + 5)), 900)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <Row label="One waits for an answer">
      <JobTree className="w-112 max-w-full">
        <JobTreeRoot icon={<CalendarIcon />}>Plan the August classes</JobTreeRoot>
        <Job name="Reading last year" state="done" note="212 bookings" />
        <Job name="Matching teachers" state={progress < 100 ? "working" : "done"} progress={progress} note={progress < 100 ? `${progress}%` : "Nine teachers"} />
        {answer ? (
          <Job name="Friday evenings" state="done" note={answer} />
        ) : (
          <Job name="Friday evenings" state="asking" note="Waits for you">
            <p className="text-sm">Marta is away on the 14th. Move her class or ask Miguel?</p>
            <div className="mt-3 flex gap-2">
              <Button onClick={() => setAnswer("Miguel takes it")}>Ask Miguel</Button>
              <Button variant="secondary" onClick={() => setAnswer("Moved to the 15th")}>
                Move it
              </Button>
            </div>
          </Job>
        )}
        <Job name="Writing to everyone" note={answer ? "Next" : "After Friday"} />
      </JobTree>
    </Row>
  )
}

function SpendingLimitDemo() {
  const [limit, setLimit] = React.useState(12)
  const [running, setRunning] = React.useState(true)
  return (
    <Row label="Three helpers and a limit">
      <SpendingLimit
        className="w-100 max-w-full"
        title="Assistant, August"
        status={running ? "Resets on the 1st" : "Paused"}
        spenders={[
          { label: "Bookings", amount: 4.2 },
          { label: "Messages", amount: 2.35 },
          { label: "Weather", amount: 0.9 },
        ]}
        limit={limit}
        max={20}
        running={running}
        onLimitChange={setLimit}
        onRunningChange={setRunning}
      />
    </Row>
  )
}

const checks = [
  { label: "Reading the forecast", result: "1.2 m, light wind" },
  { label: "Looking for free boards", result: "9 of 24" },
  { label: "Writing to the 9:30 class", result: "8 people" },
]

function ActivityStripDemo() {
  const [current, setCurrent] = React.useState(0)
  React.useEffect(() => {
    const timer = window.setInterval(() => setCurrent((now) => (now + 1) % (checks.length + 1)), 2400)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <Row label="At the top of a window">
      <div className="relative h-60 w-full max-w-120 overflow-hidden rounded-xl bg-muted">
        <ActivityStrip steps={checks} current={current} doneLabel="The 9:30 class is ready" />
      </div>
    </Row>
  )
}

function CallCardDemo() {
  const [joined, setJoined] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [camera, setCamera] = React.useState(false)
  const [seconds, setSeconds] = React.useState(754)
  const people = ["Marta Silva", "Miguel Costa", "Inês Carvalho", "Duarte Pereira"]
  React.useEffect(() => {
    const timer = window.setInterval(() => setSeconds((now) => now + 1), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <Row label="Join and leave">
      <CallCard
        className="w-88 max-w-full"
        title="Monday, before the first class"
        seconds={seconds}
        people={people.map((name) => ({ id: name, name, media: face(name) }))}
        talking={people[Math.floor(seconds / 4) % people.length]}
        joined={joined}
        onJoinedChange={setJoined}
        muted={muted}
        onMutedChange={setMuted}
        camera={camera}
        onCameraChange={setCamera}
        onShare={() => {}}
      />
    </Row>
  )
}

const school: SiteFound = {
  logo: "/landing/relief.webp",
  colours: ["#1f4e79", "#e8843f", "#fbf6ea", "#2b2b29"],
  values: { name: "Maré", what: "Surf school in Ericeira", phone: "+351 912 345 678", hours: "8:00 to 20:00, every day" },
}

function SiteFillDemo() {
  const [reading, setReading] = React.useState(false)
  const [found, setFound] = React.useState<SiteFound>()
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <Row label="From an address">
      <SiteFill
        className="w-100 max-w-full"
        defaultAddress="mare.example"
        fields={[
          { key: "name", label: "Name" },
          { key: "what", label: "What it is" },
          { key: "phone", label: "Phone" },
          { key: "hours", label: "Hours" },
          { key: "tax", label: "Tax number" },
        ]}
        found={found}
        reading={reading}
        onRead={() => {
          setReading(true)
          timer.current = window.setTimeout(() => {
            setReading(false)
            setFound(school)
          }, 1400)
        }}
        onClear={() => setFound(undefined)}
      />
    </Row>
  )
}

function DropNoteDemo() {
  return (
    <Row label="On a page">
      <div className="relative h-96 w-full max-w-160 overflow-hidden rounded-xl bg-muted">
        <DropNote onSend={() => {}} />
      </div>
    </Row>
  )
}

function QuickQuestionDemo() {
  const [round, setRound] = React.useState(0)
  const [open, setOpen] = React.useState(true)
  return (
    <Row label="From the top of a page">
      <div className="relative flex h-60 w-full max-w-160 items-end justify-center overflow-hidden rounded-xl bg-muted p-6">
        <QuickQuestion key={round} open={open} onOpenChange={setOpen} question="Was booking easy?" answers={["Yes", "Almost", "No"]} />
        {!open && (
          <Button
            variant="secondary"
            onClick={() => {
              setRound(round + 1)
              setOpen(true)
            }}
          >
            Ask again
          </Button>
        )}
      </div>
    </Row>
  )
}

function SlideToConfirmDemo() {
  const [round, setRound] = React.useState(0)
  return (
    <>
      <Row label="Slide it across">
        <div className="flex w-80 max-w-full flex-col items-center gap-3">
          <SlideToConfirm key={round} className="w-full" doneLabel="Calling the beach">
            Slide to call the beach
          </SlideToConfirm>
          <Button variant="ghost" onClick={() => setRound(round + 1)}>
            Start again
          </Button>
        </div>
      </Row>
      <Row label="Disabled">
        <SlideToConfirm disabled className="w-80 max-w-full" doneLabel="Paid">
          Slide to pay
        </SlideToConfirm>
      </Row>
    </>
  )
}

function DiscountCodeDemo() {
  const [applied, setApplied] = React.useState<Discount | null>(null)
  const [checking, setChecking] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <Row label="The code is SURF25">
      <div className="flex w-80 max-w-full flex-col gap-4">
        <div className="flex items-baseline justify-between text-body">
          <span>Five classes</span>
          <PriceCut price={160} off={applied ? 0.25 : 0} />
        </div>
        <DiscountCode
          applied={applied}
          checking={checking}
          failed={failed}
          onApply={(code) => {
            setChecking(true)
            setFailed(false)
            timer.current = window.setTimeout(() => {
              setChecking(false)
              if (code.trim().toUpperCase() === "SURF25") setApplied({ code: "SURF25", title: "25% off" })
              else setFailed(true)
            }, 700)
          }}
          onRemove={() => setApplied(null)}
        />
      </div>
    </Row>
  )
}

function PriceBuilderDemo() {
  return (
    <Row label="A day for a company">
      <PriceBuilder
        className="w-100 max-w-full"
        periods={[
          { id: "once", label: "Once", note: "for the day" },
          { id: "monthly", label: "Every month", note: "a month" },
        ]}
        amount={{ label: "People", min: 8, max: 40, step: 2 }}
        extras={[
          { id: "lunch", label: "Lunch on the beach" },
          { id: "photos", label: "Photographs" },
          { id: "van", label: "The van from Lisbon" },
        ]}
        defaultChoice={{ period: "monthly", amount: 16, extras: ["lunch"] }}
        price={({ period, amount, extras }) => amount * (period === "once" ? 38 : 31) + (extras.includes("lunch") ? amount * 9 : 0) + (extras.includes("photos") ? 120 : 0) + (extras.includes("van") ? 180 : 0)}
        says={({ amount }) => (amount > 24 ? "Two groups, four teachers, a whole beach" : amount > 12 ? "One group, two teachers, dry towels" : "A small group and Marta")}
        onSend={() => {}}
      />
    </Row>
  )
}

function SetupViewDemo() {
  const [name, setName] = React.useState("Maré")
  const [when, setWhen] = React.useState("morning")
  const [round, setRound] = React.useState(0)
  const classes = when === "morning" ? ["7:30", "9:30", "11:00"] : ["16:00", "17:30", "19:00"]
  return (
    <Row label="A school in three answers">
      <SetupView
        key={round}
        className="h-120 w-full @2xl/setup:h-96"
        onDone={() => setRound(round + 1)}
        steps={[
          { id: "name", question: "What is it called?", answer: <Input aria-label="Name of the school" value={name} onChange={(event) => setName(event.target.value)} />, zoom: 1.7, at: "0% 0%" },
          {
            id: "when",
            question: "When do you teach?",
            answer: (
              <SegmentedControl aria-label="When you teach" value={when} onValueChange={(next) => setWhen(String(next))}>
                <SegmentedControlItem value="morning">Mornings</SegmentedControlItem>
                <SegmentedControlItem value="evening">Evenings</SegmentedControlItem>
              </SegmentedControl>
            ),
            zoom: 1.4,
            at: "0% 60%",
          },
          { id: "all", question: "That is it", answer: <p className="text-body text-muted-foreground">You can change all of it later.</p> },
        ]}
      >
        <SetupPart step="name" className="flex items-center gap-2 border-b p-4">
          <SchoolIcon className="size-4" />
          <span className="text-body font-medium">{name || "Your school"}</span>
        </SetupPart>
        <SetupPart step="when" className="flex flex-col p-2">
          {classes.map((time, i) => (
            <Item key={time} size="sm">
              <ItemMedia>{[<UsersIcon key="a" />, <CalendarIcon key="b" />, <BellIcon key="c" />][i]}</ItemMedia>
              <ItemContent>
                <ItemTitle>{["Beginners", "Every week", "One to one"][i]}</ItemTitle>
              </ItemContent>
              <span className="text-sm text-muted-foreground tabular-nums">{time}</span>
            </Item>
          ))}
        </SetupPart>
      </SetupView>
    </Row>
  )
}

function PictureQuestionsDemo() {
  return (
    <Row label="Before you book">
      <PictureQuestions
        className="w-full"
        questions={[
          { question: "Do I need my own board?", answer: "No. A board and a wetsuit are part of every class.", picture: large("scratch") },
          { question: "What if it rains?", answer: "We go in the rain. If the sea is unsafe we move your class for free.", picture: large("clouds") },
          { question: "Can I bring my kids?", answer: "Yes, from the age of seven. Under twelve, one of you stays on the beach.", picture: large("flowers") },
          { question: "How do I cancel?", answer: "From your booking, up to a day before. The money is back within three days.", picture: large("light") },
        ]}
      />
    </Row>
  )
}

function OpeningBarDemo() {
  return (
    <Row label="Over a picture">
      <div className="relative h-120 w-full overflow-hidden rounded-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={large("clouds")} alt="" className="absolute inset-0 size-full object-cover" />
        <OpeningBar
          className="absolute inset-x-3 top-3"
          links={["Classes", "The team", "Prints", "Find us"].map((label) => ({ label, href: `#${label.toLowerCase().replace(" ", "-")}` }))}
          aside="Ericeira, 17°"
        />
      </div>
    </Row>
  )
}

const parts = [
  { id: "lines-arrive", title: "When to arrive", text: "Be there twenty minutes before. It takes five to find a wetsuit that fits and ten to get into it, and the van leaves on time." },
  { id: "lines-bring", title: "What to bring", text: "A towel, water and something warm for after. Leave rings and watches at home: the sea keeps what it is given." },
  { id: "lines-water", title: "In the water", text: "You stand where you can stand. Marta holds the board for the first three waves, and then she lets go without saying so." },
  { id: "lines-after", title: "After the class", text: "Rinse the suit, hang it by the waist and drink something hot. Your photographs come the same evening." },
]

function PageLinesDemo() {
  return (
    <Row label="Beside a page">
      <div className="relative h-88 w-full max-w-160 overflow-hidden rounded-xl border">
        <div tabIndex={0} role="region" aria-label="Before a class" className="no-scrollbar h-full overflow-y-auto p-6 pr-20 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
          {parts.map(({ id, title, text }) => (
            <section key={id} id={id} className="min-h-64">
              <h4 className="pb-2 text-section font-medium">{title}</h4>
              <p className="text-body text-muted-foreground">{text}</p>
            </section>
          ))}
        </div>
        <PageLines side="right" className="absolute top-1/2 right-3 -translate-y-1/2" parts={parts.map(({ id, title }) => ({ id, title }))} />
      </div>
    </Row>
  )
}

export {
  ActivityStripDemo,
  CallCardDemo,
  DiscountCodeDemo,
  DropNoteDemo,
  JobTreeDemo,
  OpeningBarDemo,
  PageLinesDemo,
  PictureQuestionsDemo,
  PriceBuilderDemo,
  QuickQuestionDemo,
  SetupViewDemo,
  SiteFillDemo,
  SlideToConfirmDemo,
  SpendingLimitDemo,
}
