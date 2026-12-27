"use client"

// The examples of the pieces that live on another piece's page: each is a row
// that the page's own demo ends with.
import * as React from "react"

import { Face } from "@/components/faces"
import { LogOutIcon, MoonIcon, PencilIcon, SearchIcon, SettingsIcon, WavesIcon } from "@/components/icons"
import { AccountCard, AccountCardItem } from "@/components/ui/account-card"
import { AskScreen } from "@/components/ui/ask-screen"
import { Avatar } from "@/components/ui/avatar"
import { BendingCompare } from "@/components/ui/bending-compare"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { CopyMenu, CopyMenuPart } from "@/components/ui/copy-menu"
import { DayPlanner, type Plan } from "@/components/ui/day-planner"
import { Empty, EmptyContent, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { FaceRing } from "@/components/ui/face-ring"
import { Field, FieldLabel } from "@/components/ui/field"
import { FlipDots } from "@/components/ui/flip-dots"
import { markPath } from "@/components/ui/glass-mark"
import { Input } from "@/components/ui/input"
import { Keycap } from "@/components/ui/keycap"
import { LikeButton } from "@/components/ui/like-button"
import { MailEnvelope, type MailEnvelopeState } from "@/components/ui/mail-envelope"
import { MarkOnChain } from "@/components/ui/mark-on-chain"
import { MonthCards } from "@/components/ui/month-cards"
import { NoticePile } from "@/components/ui/notice-pile"
import { OpenShelf } from "@/components/ui/open-shelf"
import { OpeningColumns } from "@/components/ui/opening-columns"
import { PageFold } from "@/components/ui/page-fold"
import { PeopleChart } from "@/components/ui/people-chart"
import { PictureZoom } from "@/components/ui/picture-zoom"
import { PocketMagazine } from "@/components/ui/pocket-magazine"
import { PreviewMenu } from "@/components/ui/preview-menu"
import { PromptBox } from "@/components/ui/prompt-box"
import { RatingBar } from "@/components/ui/rating-bar"
import { RecordPlayer } from "@/components/ui/record-player"
import { ReturnChart } from "@/components/ui/return-chart"
import { RisingLines } from "@/components/ui/rising-lines"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ShelfSearch } from "@/components/ui/shelf-search"
import { ShopBar, useShopBar, type BagItem } from "@/components/ui/shop-bar"
import { ShortSteps } from "@/components/ui/short-steps"
import { SkyOrb, type SkyOrbState } from "@/components/ui/sky-orb"
import { SoundWheel } from "@/components/ui/sound-wheel"
import type { SoundName } from "@/components/ui/sounds"
import { SpringWheel } from "@/components/ui/spring-wheel"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { WorkingLine } from "@/components/ui/working-line"

import { large, picture, pictures, some } from "./pictures-sample"
import { Row } from "./row"

const face = (name: string, size?: "sm" | "lg") => (
  <Avatar size={size}>
    <Face name={name} />
  </Avatar>
)

const jobs = [
  { icon: SearchIcon, words: "Looking for free boards" },
  { icon: WavesIcon, words: "Reading the forecast" },
  { icon: PencilIcon, words: "Writing to the class" },
]

function WorkingLineExample() {
  const [at, setAt] = React.useState(0)
  React.useEffect(() => {
    const timer = window.setInterval(() => setAt((now) => (now + 1) % jobs.length), 3200)
    return () => window.clearInterval(timer)
  }, [])
  return (
    <Row label="Says what it is doing">
      <WorkingLine icon={jobs[at].icon}>{jobs[at].words}</WorkingLine>
    </Row>
  )
}

function AskScreenExample() {
  const [asked, setAsked] = React.useState<string | null>(null)
  return (
    <Row label="Where a conversation begins">
      <div className="relative h-120 w-full overflow-hidden rounded-xl border">
        <AskScreen
          title="What would you like to know?"
          suggestions={["Who is free on Friday?", "Which boards need work?", "Write to the 9:30 class"]}
          onSuggest={setAsked}
          composer={
            <PromptBox aria-label="Your question" placeholder="Ask about the school" onSend={setAsked} />
          }
        >
          {asked && (
            <div className="flex flex-col items-end gap-2">
              <Bubble align="end">
                <BubbleContent>{asked}</BubbleContent>
              </Bubble>
              <Button variant="ghost" onClick={() => setAsked(null)}>
                Start again
              </Button>
            </div>
          )}
        </AskScreen>
      </div>
    </Row>
  )
}

function NoticePileExample() {
  return (
    <Row label="What came while you were away">
      <NoticePile
        className="w-100 max-w-full"
        notices={[
          { id: "a", media: face("Leonor Santos"), title: "Leonor Santos", line: "Is there still room at 9:30?", time: "14 min" },
          { id: "b", media: face("Duarte Pereira"), title: "Duarte Pereira", line: "All 24 boards are fine", time: "1 h" },
          { id: "c", media: face("Marta Silva"), title: "Marta Silva", line: "Can I have Friday off?", time: "2 h" },
          { id: "d", media: face("Vasco Reis"), title: "Vasco Reis", line: "The van is back", time: "4 h" },
        ]}
      />
    </Row>
  )
}

function RatingBarExample() {
  const [value, setValue] = React.useState(0)
  return (
    <Row label="A bar for a phone">
      <RatingBar className="w-80 max-w-full" aria-label="How was the class" value={value} onValueChange={setValue} />
    </Row>
  )
}

function LikeButtonExample() {
  return (
    <Row label="With a count">
      <LikeButton count={128} aria-label="Like the print" />
      <LikeButton count={999} defaultPressed aria-label="Like the class" />
    </Row>
  )
}

function CopyMenuExample() {
  const text = "The sea was flat at seven and nobody minded. We drank coffee on the wall and waited for the wind."
  return (
    <Row label="Words, or words and pictures">
      <CopyMenu text={text} pictures={[large("clouds"), large("relief")]} className="w-100 max-w-full">
        <CopyMenuPart part="pictures" className="grid grid-cols-2 gap-2">
          {["clouds", "relief"].map((name) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={name} src={`/landing/${name}-l.webp`} alt="" className="aspect-square w-full rounded-lg object-cover" />
          ))}
        </CopyMenuPart>
        <CopyMenuPart part="words">
          <p className="text-body">{text}</p>
        </CopyMenuPart>
      </CopyMenu>
    </Row>
  )
}

function KeycapExample() {
  const [last, setLast] = React.useState("Press N")
  return (
    <Row label="Keys to press">
      <div className="flex items-center gap-3">
        <Keycap code="n" onPress={() => setLast("New booking")}>
          N
        </Keycap>
        <span role="status" className="text-body">
          {last}
        </span>
      </div>
    </Row>
  )
}

function SoundWheelExample() {
  const [sound, setSound] = React.useState<SoundName>("tap")
  return (
    <Row label="A wheel to pick one">
      <SoundWheel className="w-80 max-w-full" value={sound} onValueChange={setSound} />
    </Row>
  )
}

function SkyOrbExample() {
  const [state, setState] = React.useState<SkyOrbState>("quiet")
  const level = React.useCallback(() => 0.4 + 0.35 * Math.sin(performance.now() / 140) * Math.sin(performance.now() / 530), [])
  return (
    <Row label="A piece of sky to talk with">
      <div className="flex w-full flex-col items-center gap-6 py-4">
        <SkyOrb state={state} level={state === "listening" || state === "speaking" ? level : 0} />
        <SegmentedControl aria-label="What it is doing" value={state} onValueChange={(next) => setState(next as SkyOrbState)}>
          <SegmentedControlItem value="quiet">Quiet</SegmentedControlItem>
          <SegmentedControlItem value="listening">Listens</SegmentedControlItem>
          <SegmentedControlItem value="thinking">Thinks</SegmentedControlItem>
          <SegmentedControlItem value="speaking">Speaks</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </Row>
  )
}

function RecordPlayerExample() {
  return (
    <Row label="A record with a cover">
      <RecordPlayer className="w-80 max-w-full" src="/blocks/read-along/waves-marta.mp3" cover={picture("lenticular")} title="How waves are made" by="Marta Silva" />
    </Row>
  )
}

function MonthCardsExample() {
  return (
    <Row label="A month to look forward to">
      <MonthCards
        className="w-92 max-w-full"
        month={new Date(2026, 7, 1)}
        today={12}
        events={[
          { day: 5, title: "Beginners' class", time: "9:30 to 11:00", picture: large("clouds"), children: <p>Small waves, high tide at 11:20.</p> },
          { day: 13, title: "Board check", time: "8:00 to 9:00", picture: large("scratch"), children: <p>24 boards, 2 to repair.</p> },
          { day: 21, title: "Sunset class", time: "19:00 to 20:30", picture: large("lenticular"), children: <p>Bring a jumper, it cools fast.</p> },
          { day: 27, title: "Beach clean", time: "All morning", picture: large("wool"), children: <p>Gloves are in the van.</p> },
        ]}
      />
    </Row>
  )
}

const day: Plan[] = [
  { id: "a", time: "08:00", title: "Check the boards", done: true },
  { id: "b", time: "09:30", title: "Beginners' class", done: true },
  { id: "c", time: "12:15", title: "Lunch with Marta" },
  { id: "d", time: "17:00", title: "Sunset class" },
]

function DayPlannerExample() {
  const [plans, setPlans] = React.useState(day)
  const [recording, setRecording] = React.useState(false)
  const level = React.useCallback(() => 0.45 + 0.4 * Math.sin(performance.now() / 90) * Math.sin(performance.now() / 410), [])
  return (
    <Row label="Today, with a voice">
      <DayPlanner
        className="w-88 max-w-full"
        plans={plans}
        onDoneChange={(id, done) => setPlans((all) => all.map((plan) => (plan.id === id ? { ...plan, done } : plan)))}
        recording={recording}
        level={level}
        onRecord={() => setRecording(true)}
        onStop={() => {
          setRecording(false)
          setPlans((all) => (all.some(({ id }) => id === "e") ? all : [...all, { id: "e", time: "14:30", title: "Call the wetsuit people" }]))
        }}
      />
    </Row>
  )
}

function ShelfSearchExample() {
  return (
    <Row label="Search that opens onto shelves">
      <div className="h-88 w-full max-w-140">
        <ShelfSearch
          shelves={[
            { id: "boards", name: "Boards", picture: picture("scratch"), count: 24 },
            { id: "suits", name: "Wetsuits", picture: picture("goo"), count: 61 },
            { id: "classes", name: "Classes", picture: picture("clouds"), count: 40 },
            { id: "prints", name: "Prints", picture: picture("ceramic"), count: 18 },
            { id: "wax", name: "Wax", picture: picture("wool"), count: 7 },
            { id: "towels", name: "Towels", picture: picture("lenticular"), count: 32 },
            { id: "books", name: "Books", picture: picture("sketch"), count: 12 },
            { id: "gifts", name: "Gifts", picture: picture("gold-leaf"), count: 9 },
          ]}
          onPick={() => {}}
        />
      </div>
    </Row>
  )
}

function ShortStepsExample() {
  const [name, setName] = React.useState("")
  const [round, setRound] = React.useState(0)
  return (
    <Row label="A question at a time">
      <ShortSteps
        key={round}
        className="w-88 max-w-full"
        onDone={() => {
          setName("")
          setRound(round + 1)
        }}
        steps={[
          {
            label: "Name",
            ready: Boolean(name.trim()),
            content: (
              <Field>
                <FieldLabel htmlFor="short-name">Name of the class</FieldLabel>
                <Input id="short-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Sunset class" />
              </Field>
            ),
          },
          {
            label: "Time",
            content: (
              <Field>
                <FieldLabel htmlFor="short-time">When it starts</FieldLabel>
                <Input id="short-time" type="time" defaultValue="18:30" />
              </Field>
            ),
          },
          {
            label: "Places",
            content: (
              <Field>
                <FieldLabel htmlFor="short-places">How many can come</FieldLabel>
                <Input id="short-places" type="number" defaultValue={8} />
              </Field>
            ),
          },
        ]}
      />
    </Row>
  )
}

function PreviewMenuExample() {
  const [value, setValue] = React.useState<string[]>([])
  return (
    <Row label="Shows what each action does">
      <PreviewMenu
        label="A print of the sea"
        value={value}
        onValueChange={setValue}
        actions={[
          { id: "round", label: "Round it" },
          { id: "turn", label: "Turn it" },
          { id: "close", label: "Come closer" },
        ]}
        className="h-72 w-80 max-w-full"
      >
        {(shown) => (
          <span
            style={{ borderRadius: shown.includes("round") ? "50%" : "12px", rotate: shown.includes("turn") ? "-8deg" : "0deg" }}
            className="mx-auto block size-52 overflow-hidden transition-[border-radius,rotate] duration-move ease-spring motion-reduce:transition-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={large("lava")} alt="" style={{ scale: shown.includes("close") ? "1.7" : "1" }} className="size-full object-cover transition-[scale] duration-move ease-spring motion-reduce:transition-none" />
          </span>
        )}
      </PreviewMenu>
    </Row>
  )
}

function AccountCardExample() {
  const [quiet, setQuiet] = React.useState(false)
  return (
    <Row label="The person at its foot">
      <div className="flex h-80 w-64 items-end rounded-xl bg-sidebar p-2">
        <AccountCard media={face("António Ferreira")} name="António Ferreira" detail="Head of Product" className="w-full">
          <AccountCardItem>
            <SettingsIcon />
            Settings
          </AccountCardItem>
          <label className="flex h-9 items-center gap-2 px-2 text-sm pointer-coarse:h-11">
            <MoonIcon className="size-4" />
            Quiet until nine
            <Switch checked={quiet} onCheckedChange={setQuiet} className="ml-auto" />
          </label>
          <AccountCardItem>
            <LogOutIcon />
            Sign out
          </AccountCardItem>
        </AccountCard>
      </div>
    </Row>
  )
}

function FaceRingExample() {
  const [done, setDone] = React.useState(2)
  return (
    <Row label="A ring that means something">
      <div className="flex items-center gap-4">
        <FaceRing value={done} total={4} label={`${done} of 4 done today`}>
          {face("Inês Carvalho", "lg")}
        </FaceRing>
        <Button variant="secondary" onClick={() => setDone(done === 4 ? 0 : done + 1)}>
          {done === 4 ? "Start the day again" : "Tick one off"}
        </Button>
      </div>
    </Row>
  )
}

function PeopleChartExample() {
  return (
    <Row label="People against the pace">
      <div className="w-full max-w-160">
        <p className="pb-4 text-section font-medium">Inês is 26 points behind</p>
        <PeopleChart
          periods={["May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
          people={[
            { id: "marta", name: "Marta Silva", media: face("Marta Silva", "sm"), values: [18, 41, 62, 80] },
            { id: "miguel", name: "Miguel Costa", media: face("Miguel Costa", "sm"), values: [12, 30, 49, 66] },
            { id: "duarte", name: "Duarte Pereira", media: face("Duarte Pereira", "sm"), values: [20, 33, 52, 63] },
            { id: "ines", name: "Inês Carvalho", media: face("Inês Carvalho", "sm"), values: [9, 19, 30, 41] },
          ]}
        />
      </div>
    </Row>
  )
}

function ReturnChartExample() {
  return (
    <Row label="Who came back">
      <ReturnChart
        className="w-full max-w-160"
        marked="March"
        title={(cell) => (cell ? `${cell.value}% of ${cell.group.name} came back after ${cell.after === 1 ? "a month" : `${cell.after} months`}` : "March stays longest")}
        groups={[
          { name: "January", values: [100, 52, 38, 31, 27, 24] },
          { name: "February", values: [100, 55, 41, 35, 30] },
          { name: "March", values: [100, 71, 60, 55] },
          { name: "April", values: [100, 58, 44] },
          { name: "May", values: [100, 61] },
        ]}
      />
    </Row>
  )
}

function MailEnvelopeExample() {
  const [state, setState] = React.useState<MailEnvelopeState>("full")
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  const words = { full: "Three to answer", busy: "Answering", clear: "All answered" }
  return (
    <Row label="An envelope that empties">
      <Empty className="w-88 max-w-full">
        <EmptyHeader>
          <MailEnvelope state={state} />
          <EmptyTitle>{words[state]}</EmptyTitle>
        </EmptyHeader>
        <EmptyContent>
          <Button
            variant="secondary"
            disabled={state === "busy"}
            onClick={() => {
              if (state === "clear") return setState("full")
              setState("busy")
              timer.current = window.setTimeout(() => setState("clear"), 1600)
            }}
          >
            {state === "clear" ? "Fill it again" : "Answer them"}
          </Button>
        </EmptyContent>
      </Empty>
    </Row>
  )
}

const prints = [
  { id: "clouds", name: "Clouds print", price: 45 },
  { id: "ceramic", name: "Tile print", price: 60 },
  { id: "flowers", name: "Petal print", price: 45 },
  { id: "lenticular", name: "Blinds print", price: 55 },
  { id: "xray", name: "Shell print", price: 70 },
  { id: "blown", name: "Glass print", price: 55 },
] as const

function OpenShelfExample() {
  const [kept, setKept] = React.useState<string[]>([])
  return (
    <Row label="A shelf where one opens">
      <OpenShelf
        className="h-120 w-full"
        items={prints.map(({ id, name, price }) => ({
          id,
          name,
          picture: large(id),
          foot: (
            <>
              <span className="min-w-0 flex-1 truncate">{name}</span>
              <span className="tabular-nums">€{price}</span>
              <Button variant={kept.includes(id) ? "secondary" : "default"} onClick={() => setKept((all) => (all.includes(id) ? all.filter((each) => each !== id) : [...all, id]))}>
                {kept.includes(id) ? "In the bag" : "Take it"}
              </Button>
            </>
          ),
        }))}
      />
    </Row>
  )
}

function Goods({ onTake }: { onTake: (id: string) => void }) {
  const fly = useShopBar()
  return (
    <div className="grid h-full grid-cols-3 items-end gap-3 p-4 pt-20">
      {prints.slice(0, 3).map(({ id, name, price }) => (
        <div key={id} className="min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={large(id)} alt="" className="aspect-3/4 w-full rounded-lg object-cover" />
          <div className="flex items-center justify-between gap-2 pt-2 text-sm">
            <span className="truncate max-sm:hidden">{name}</span>
            <Button variant="secondary" aria-label={`Take the ${name}`} onClick={(event) => fly(event.currentTarget.parentElement!.previousElementSibling as HTMLElement, () => onTake(id))}>
              €{price}
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

function ShopBarExample() {
  const [bag, setBag] = React.useState<BagItem[]>([])
  const count = (id: string, to: (now: number) => number) =>
    setBag((all) => {
      const { name, price } = prints.find((each) => each.id === id)!
      const now = all.find((each) => each.id === id)
      const next = to(now?.count ?? 0)
      if (!now) return [...all, { id, name, price, picture: picture(id as "clouds"), count: next }]
      return all.flatMap((each) => (each.id !== id ? [each] : next ? [{ ...each, count: next }] : []))
    })
  return (
    <Row label="A shop, with its bag">
      <ShopBar
        className="h-120 w-full overflow-hidden rounded-xl bg-muted"
        logo="Maré"
        menus={[
          { label: "Prints", links: [{ label: "Sky", href: "#sky", picture: picture("clouds") }, { label: "Sea", href: "#sea", picture: picture("xray") }, { label: "Garden", href: "#garden", picture: picture("flowers") }] },
          { label: "Objects", links: [{ label: "Tiles", href: "#tiles", picture: picture("ceramic") }, { label: "Glass", href: "#glass", picture: picture("blown") }, { label: "Wool", href: "#wool", picture: picture("wool") }] },
        ]}
        bag={bag}
        onCountChange={(id, next) => count(id, () => next)}
        onPay={() => setBag([])}
      >
        <Goods onTake={(id) => count(id, (now) => now + 1)} />
      </ShopBar>
    </Row>
  )
}

function PictureZoomExample() {
  return (
    <Row label="Grows where it stands">
      <PictureZoom className="h-120 w-full" pictures={some("ceramic", "flowers", "xray", "blown", "lava", "gold-leaf")} />
    </Row>
  )
}

function BendingCompareExample() {
  return (
    <Row label="A line that gives">
      <BendingCompare className="h-96 w-full" before={{ src: large("sketch"), name: "Before" }} after={{ src: large("flowers"), name: "After" }} />
    </Row>
  )
}

function PageFoldExample() {
  return (
    <Row label="Turn the whole page">
      <PageFold className="h-120 w-full" pages={some("ceramic", "clouds", "flowers", "gold-leaf")} />
    </Row>
  )
}

function OpeningColumnsExample() {
  return (
    <Row label="Numbers that open">
      <OpeningColumns
        className="h-100 w-full"
        columns={[
          { value: "40", label: "classes a week", text: "Most start before nine, while the sea is still.", picture: large("clouds") },
          { value: "9", label: "teachers", text: "Four of them learnt here as children.", picture: large("wool") },
          { value: "24", label: "boards", text: "Shaped in Ericeira, mended in the yard.", picture: large("scratch") },
          { value: "1", label: "van", text: "It starts most mornings.", picture: large("lenticular") },
        ]}
      />
    </Row>
  )
}

function RisingLinesExample() {
  const [round, setRound] = React.useState(0)
  return (
    <Row label="One sentence, line by line">
      <div className="flex w-full flex-col items-start gap-6">
        <RisingLines key={round} text="We run the school so you can be in the water. Forty classes a week, nine people, and a van that starts most mornings.">
          Tomás Amaro
        </RisingLines>
        <Button variant="secondary" onClick={() => setRound(round + 1)}>
          Again
        </Button>
      </div>
    </Row>
  )
}

function FlipDotsExample() {
  const [word, setWord] = React.useState("9:30")
  return (
    <Row label="A word on turning discs">
      <div className="flex w-full flex-col gap-3">
        <FlipDots>{word}</FlipDots>
        <SegmentedControl aria-label="Which word" value={word} onValueChange={(next) => setWord(String(next))}>
          <SegmentedControlItem value="9:30">9:30</SegmentedControlItem>
          <SegmentedControlItem value="Maré">Maré</SegmentedControlItem>
          <SegmentedControlItem value="Full">Full</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </Row>
  )
}

function MarkOnChainExample() {
  return (
    <Row label="In gold, on a chain">
      <MarkOnChain path={markPath} label="The António mark on a chain" />
    </Row>
  )
}

function SpringWheelExample() {
  return (
    <Row label="Pictures on a wheel">
      <SpringWheel pictures={pictures.slice(0, 14).map(({ src, name }) => ({ src: src.replace(".webp", "-l.webp"), name }))} />
    </Row>
  )
}

function PocketMagazineExample() {
  return (
    <Row label="Short pieces, one after another">
      <PocketMagazine
        className="mx-auto"
        pieces={[
          {
            title: ["Low", "Tide"],
            by: "Ana Vieira",
            media: face("Ana Vieira", "sm"),
            picture: large("flowers"),
            minutes: 3,
            text: [
              "The garden behind the fort floods twice a year. Nobody planted it for that, but the flowers seem to know.",
              "We went at six in the morning with a flask and stayed until the water was at our knees.",
              "On the way back we stopped for bread. It is the kind of place that writes its hours on a stone and then moves the stone.",
              "That is all of it. See you on the sand.",
            ],
          },
          {
            title: ["Blue", "Hands"],
            by: "Tomás Amaro",
            media: face("Tomás Amaro", "sm"),
            picture: large("ceramic"),
            minutes: 4,
            text: [
              "It takes four days to make one tile and about a second to drop it.",
              "In the workshop on the hill they do both most weeks. The blue does not wash off until Sunday.",
              "Nobody there wears gloves. You cannot feel the glaze through them, and the glaze is the whole of the work.",
            ],
          },
        ]}
      />
    </Row>
  )
}

function EdgeTabsExample() {
  return (
    <Row label="Edges that follow">
      <Tabs defaultValue="water" className="w-96 max-w-full">
        <TabsList variant="edges">
          <TabsTrigger value="water">In the water</TabsTrigger>
          <TabsTrigger value="sand">On the sand</TabsTrigger>
          <TabsTrigger value="after">After</TabsTrigger>
        </TabsList>
        <TabsContent value="water">Eight people and two teachers, for ninety minutes.</TabsContent>
        <TabsContent value="sand">Twenty minutes of standing up on nothing.</TabsContent>
        <TabsContent value="after">Something hot, and your photographs.</TabsContent>
      </Tabs>
    </Row>
  )
}

function DuskToggleExample() {
  return (
    <Row label="A sky that turns">
      <ThemeToggle look="dusk" />
    </Row>
  )
}

export {
  AccountCardExample,
  AskScreenExample,
  BendingCompareExample,
  CopyMenuExample,
  DayPlannerExample,
  DuskToggleExample,
  EdgeTabsExample,
  FaceRingExample,
  FlipDotsExample,
  KeycapExample,
  LikeButtonExample,
  MailEnvelopeExample,
  MarkOnChainExample,
  MonthCardsExample,
  NoticePileExample,
  OpenShelfExample,
  OpeningColumnsExample,
  PageFoldExample,
  PeopleChartExample,
  PictureZoomExample,
  PocketMagazineExample,
  PreviewMenuExample,
  RatingBarExample,
  RecordPlayerExample,
  ReturnChartExample,
  RisingLinesExample,
  ShelfSearchExample,
  ShopBarExample,
  ShortStepsExample,
  SkyOrbExample,
  SoundWheelExample,
  SpringWheelExample,
  WorkingLineExample,
}
