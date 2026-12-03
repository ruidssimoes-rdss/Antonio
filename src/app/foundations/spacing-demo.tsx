"use client"

import { useCallback, useState } from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useCopied } from "@/components/ui/copy-button"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemTitle } from "@/components/ui/item"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

import { Measure, SideRow, useMark, useMarkOn, type Gap, type MeasuredGap } from "./page-marks"
import { ListAndStage, SideList, Stage } from "./page-parts"

// The Spacing page's live parts (Batch 34): the scale strip and its
// readout, the Notifications card with every gap measured from the page and
// the list built from those measurements, the vertical rhythm stage, and
// the Do and don't cards. Every mark is the gap's px, so a step, its rows
// and its redlines light together.

type Step = {
  step: string
  job: string
  px: number
  uses: number
  pieces: string[]
}
type RhythmRow = { step: string; job: string; px: number; where: string }

// A bar as wide as the step. Literal classes, so Tailwind sees them.
const bar: Record<string, string> = {
  "0.5": "w-0.5",
  "1": "w-1",
  "1.5": "w-1.5",
  "2": "w-2",
  "2.5": "w-2.5",
  "3": "w-3",
  "4": "w-4",
  "5": "w-5",
  "6": "w-6",
  "10": "w-10",
  "16": "w-16",
}

function Bar({ step, className }: { step: string; className?: string }) {
  return <span aria-hidden="true" className={cn("block h-1 bg-foreground transition-colors duration-quick", bar[step], className)} />
}

const focusRing =
  "outline-none -outline-offset-2 focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid"

// Scale ---------------------------------------------------------------------

function StepCell({ step, onCopy }: { step: Step; onCopy: (step: Step) => void }) {
  const { isOn, handlers } = useMark(String(step.px))
  return (
    <button
      type="button"
      aria-label={`${step.px}px, step ${step.step}, ${step.job}. Copy gap-${step.step}`}
      data-on={isOn || undefined}
      onClick={() => onCopy(step)}
      className={cn(
        "flex cursor-pointer flex-col items-start gap-3 border-r border-b border-border px-2.5 pt-7 pb-2.5 text-left transition-colors duration-quick data-on:bg-selected",
        focusRing,
      )}
      {...handlers}
    >
      <Bar step={step.step} className={isOn ? "bg-cobalt" : undefined} />
      <span className="flex w-full flex-col gap-2">
        <span className="flex items-baseline justify-between gap-2">
          <span className="text-sm leading-5 tabular-nums">
            {step.px}
            <span className="text-muted-foreground">px</span>
          </span>
          <span className="font-mono text-xs text-muted-foreground">{step.step}</span>
        </span>
        <span className="text-xs text-muted-foreground">{step.job}</span>
      </span>
    </button>
  )
}

function SpacingScale({ steps, base }: { steps: Step[]; base: number }) {
  const on = useMarkOn()
  const { copied, copy } = useCopied()
  const [last, setLast] = useState<Step | null>(null)
  const shown = steps.find((step) => String(step.px) === on)
  const copyStep = (step: Step) => {
    setLast(step)
    void copy(`gap-${step.step}`)
  }
  const rule = <span aria-hidden="true" className="h-3 w-px shrink-0 bg-border" />
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-md border border-border">
        <div className="-mr-px -mb-px grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 xl:grid-cols-13">
          {steps.map((step) => (
            <StepCell key={step.step} step={step} onCopy={copyStep} />
          ))}
        </div>
      </div>
      <div className="h-5 overflow-hidden text-sm leading-5 whitespace-nowrap">
        {shown ? (
          <p className="flex items-center gap-3">
            <span>{copied && last?.step === shown.step ? `Copied gap-${shown.step}` : shown.job}</span>
            {rule}
            <span className="font-mono text-xs">--spacing({shown.step})</span>
            {rule}
            <span className="text-muted-foreground">{shown.pieces.join(", ")}</span>
            {rule}
            <span className="text-muted-foreground">{shown.uses} uses in src/components</span>
          </p>
        ) : (
          <p className="text-muted-foreground">
            {/* One line at every width: below 640 the lead-in goes. */}
            <span className="max-sm:hidden">The step is the class number: </span>
            <code className="font-mono text-xs text-foreground">gap-2</code>,{" "}
            <code className="font-mono text-xs text-foreground">p-2</code> and{" "}
            <code className="font-mono text-xs text-foreground">--spacing(2)</code> are all {2 * base}px.
          </p>
        )}
      </div>
      <span aria-live="polite" className="sr-only">
        {copied && last ? `gap-${last.step} copied to the clipboard` : ""}
      </span>
    </div>
  )
}

// In a real piece -----------------------------------------------------------

const card = (part: string) => `[data-spacing="${part}"]`

// Every gap in the card. Redlines for the card's sides and the gaps down it
// sit on the right; the paddings inside along the left; the buttons' gap
// under them.
const cardGaps: Gap[] = (
  [
    {
      from: card("card"),
      fromEdge: "start",
      to: card("title"),
      axis: "y",
      job: "Card padding",
    },
    {
      from: card("title"),
      to: card("description"),
      axis: "y",
      job: "Title to description",
    },
    {
      from: card("header"),
      to: card("content"),
      axis: "y",
      job: "Between card parts",
    },
    {
      from: card("email-label"),
      to: card("email"),
      axis: "y",
      job: "Label to control",
    },
    {
      from: card("email"),
      fromEdge: "start",
      insideFrom: true,
      to: card("email"),
      toContent: true,
      axis: "x",
      side: "inline",
      job: "Inside the input",
    },
    {
      from: card("email-field"),
      to: card("digest-field"),
      axis: "y",
      job: "Field to field",
    },
    {
      from: card("digest-label"),
      to: card("digest"),
      axis: "y",
      job: "Label to control",
    },
    {
      from: card("digest-field"),
      to: card("mentions-field"),
      axis: "y",
      job: "Field to field",
    },
    {
      from: card("mentions-label"),
      to: card("mentions-hint"),
      axis: "y",
      side: "start",
      job: "Label to hint",
    },
    {
      from: card("content"),
      to: card("footer"),
      axis: "y",
      job: "Between card parts",
    },
    {
      from: card("cancel"),
      to: card("save"),
      axis: "x",
      offset: -18,
      job: "Button to button",
    },
    {
      from: card("footer"),
      to: card("card"),
      toEdge: "end",
      axis: "y",
      job: "Card padding",
    },
    {
      from: card("card"),
      fromEdge: "start",
      to: card("title"),
      axis: "x",
      side: "inline",
      job: "Card padding",
    },
  ] satisfies Gap[]
).map((gap) => ({ offset: 20, ...gap, byValue: true }))

function NotificationsCard() {
  return (
    <Card data-spacing="card" className="w-90 max-w-full">
      <CardHeader data-spacing="header">
        <CardTitle data-spacing="title">Notifications</CardTitle>
        <CardDescription data-spacing="description">Choose what reaches you, and when.</CardDescription>
      </CardHeader>
      <CardContent data-spacing="content">
        <FieldGroup className="gap-3">
          <Field data-spacing="email-field">
            <FieldLabel htmlFor="spacing-email" data-spacing="email-label">
              Email
            </FieldLabel>
            <Input id="spacing-email" type="email" defaultValue="tomas@mare.pt" data-spacing="email" />
          </Field>
          <Field data-spacing="digest-field">
            <FieldLabel htmlFor="spacing-digest" data-spacing="digest-label">
              Digest
            </FieldLabel>
            <Select defaultValue="Weekly, on Monday">
              <SelectTrigger id="spacing-digest" className="w-full" data-spacing="digest">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {digests.map((digest) => (
                  <SelectItem key={digest} value={digest}>
                    {digest}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal" data-spacing="mentions-field">
            <FieldContent>
              <FieldLabel htmlFor="spacing-mentions" data-spacing="mentions-label">
                Mentions only
              </FieldLabel>
              <FieldDescription data-spacing="mentions-hint">Skip the rest of the thread.</FieldDescription>
            </FieldContent>
            <Switch id="spacing-mentions" defaultChecked />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter data-spacing="footer">
        <Button variant="secondary" data-spacing="cancel">
          Cancel
        </Button>
        <Button data-spacing="save">Save</Button>
      </CardFooter>
    </Card>
  )
}

const digests = ["Daily, at 08:00", "Weekly, on Monday", "Never"]

type CardRow = { px: number; jobs: string[]; places: number }

// The list's rows, one per measured size, smallest first.
function rowsOf(measured: MeasuredGap[]): CardRow[] {
  const rows = new Map<number, CardRow>()
  for (const { value, job } of measured) {
    const row = rows.get(value) ?? { px: value, jobs: [], places: 0 }
    row.places += 1
    if (job && !row.jobs.includes(job)) row.jobs.push(job)
    rows.set(value, row)
  }
  return [...rows.values()].sort((a, b) => a.px - b.px)
}

function RealPiece({ steps, base }: { steps: Step[]; base: number }) {
  const [measured, setMeasured] = useState<MeasuredGap[]>([])
  const onMeasure = useCallback(
    (gaps: MeasuredGap[]) => setMeasured((before) => (JSON.stringify(before) === JSON.stringify(gaps) ? before : gaps)),
    [],
  )
  const rows = rowsOf(measured)
  const onScale = rows.filter((row) => steps.some((step) => step.px === row.px)).length
  const off = rows.length - onScale
  const lead =
    measured.length === 0
      ? ""
      : `${measured.length} gaps, ${onScale} of ${steps.length} steps, ${off === 0 ? "none off the scale" : `${off} off the scale`}.`
  return (
    <ListAndStage
      list={
        <SideList lead={<span className="block min-h-5">{lead}</span>}>
          {rows.map((row) => (
            <SideRow
              key={row.px}
              mark={String(row.px)}
              className="group grid grid-cols-[--spacing(9)_minmax(0,1fr)_auto] items-start gap-x-2"
            >
              <span className="font-mono text-xs leading-5 tabular-nums transition-colors duration-quick group-data-on:text-cobalt">
                {row.px}
              </span>
              <span className="flex flex-col gap-0.5">
                <span>{row.jobs.join(", ")}</span>
                <span className="text-xs text-muted-foreground">
                  {row.places} {row.places === 1 ? "place" : "places"} in this card
                </span>
              </span>
              <Bar step={String(row.px / base)} className="self-center group-data-on:bg-cobalt" />
            </SideRow>
          ))}
        </SideList>
      }
    >
      <Stage>
        <Measure gaps={cardGaps} onMeasure={onMeasure}>
          <NotificationsCard />
        </Measure>
      </Stage>
    </ListAndStage>
  )
}

// Vertical rhythm -----------------------------------------------------------

const rhythm = (part: string) => `[data-rhythm="${part}"]`

const rhythmGaps: Gap[] = (
  [
    { from: rhythm("account-title"), to: rhythm("profile") },
    { from: rhythm("profile-legend"), to: rhythm("profile-fields") },
    { from: rhythm("school-label"), to: rhythm("school") },
    { from: rhythm("school-field"), to: rhythm("contact-field") },
    { from: rhythm("profile"), to: rhythm("sessions") },
    { from: rhythm("sessions-legend"), to: rhythm("session") },
    { from: rhythm("account"), to: rhythm("billing") },
  ] satisfies Omit<Gap, "axis">[]
).map((gap) => ({ ...gap, axis: "y" as const, offset: 20, byValue: true }))

const legendClass = "font-normal text-muted-foreground"

function RhythmDemo() {
  return (
    <div className="flex w-100 max-w-full flex-col gap-10">
      <div data-rhythm="account" className="flex flex-col gap-6">
        <h3 data-rhythm="account-title" className="text-sm leading-5 font-medium">
          Account
        </h3>
        <FieldSet data-rhythm="profile">
          <FieldLegend variant="label" data-rhythm="profile-legend" className={legendClass}>
            Profile
          </FieldLegend>
          <FieldGroup data-rhythm="profile-fields" className="gap-3">
            <Field data-rhythm="school-field">
              <FieldLabel htmlFor="rhythm-school" data-rhythm="school-label">
                School name
              </FieldLabel>
              <Input id="rhythm-school" defaultValue="Maré Ericeira" data-rhythm="school" />
            </Field>
            <Field data-rhythm="contact-field">
              <FieldLabel htmlFor="rhythm-contact">Contact email</FieldLabel>
              <Input id="rhythm-contact" type="email" defaultValue="ericeira@mare.pt" />
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSet data-rhythm="sessions">
          <FieldLegend variant="label" data-rhythm="sessions-legend" className={legendClass}>
            Sessions
          </FieldLegend>
          <Item variant="outline" data-rhythm="session">
            <ItemContent>
              <ItemTitle>MacBook Pro, Lisbon</ItemTitle>
            </ItemContent>
            <ItemActions className="text-muted-foreground">This device</ItemActions>
          </Item>
        </FieldSet>
      </div>
      {/* The next section, fading out: only its start is shown. */}
      <div data-rhythm="billing" aria-hidden="true" className="opacity-40">
        <FieldSet>
          <FieldLegend variant="label" className={legendClass}>
            Billing
          </FieldLegend>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle className="font-normal">Pro, yearly</ItemTitle>
            </ItemContent>
            <ItemActions className="text-muted-foreground">Renews 1 March</ItemActions>
          </Item>
        </FieldSet>
      </div>
    </div>
  )
}

function Rhythm({ rows, base }: { rows: RhythmRow[]; base: number }) {
  return (
    <ListAndStage
      list={
        <SideList>
          {rows.map((row) => (
            <SideRow
              key={row.step}
              mark={String(row.px)}
              className="group grid grid-cols-[--spacing(9)_minmax(0,1fr)_auto] items-start gap-x-2"
            >
              <span className="font-mono text-xs leading-5 tabular-nums transition-colors duration-quick group-data-on:text-cobalt">
                {row.px}
              </span>
              <span className="flex flex-col gap-0.5">
                <span>{row.job}</span>
                <span className="text-xs text-muted-foreground">{row.where}</span>
              </span>
              <Bar step={String(row.px / base)} className="self-center group-data-on:bg-cobalt" />
            </SideRow>
          ))}
        </SideList>
      }
    >
      <Stage className="py-10">
        <Measure gaps={rhythmGaps} className="w-100">
          <RhythmDemo />
        </Measure>
      </Stage>
    </ListAndStage>
  )
}

// Do and don't --------------------------------------------------------------

const pair = (part: string) => `[data-pair="${part}"]`

function PairCard({ wrong = false }: { wrong?: boolean }) {
  const fields = (
    <>
      <Field data-pair="name-field" className={wrong ? "gap-3.5" : undefined}>
        <FieldLabel htmlFor={wrong ? "dont-name" : "do-name"} data-pair="name-label">
          Name
        </FieldLabel>
        <Input id={wrong ? "dont-name" : "do-name"} defaultValue="Tomás Amaro" data-pair="name" />
      </Field>
      <Field data-pair="role-field" className={wrong ? "gap-3.5" : undefined}>
        <FieldLabel htmlFor={wrong ? "dont-role" : "do-role"}>Role</FieldLabel>
        <Input id={wrong ? "dont-role" : "do-role"} defaultValue="Designer" />
      </Field>
    </>
  )
  return (
    <Card data-pair="card" className="w-70 max-w-full">
      {wrong ? (
        // The wrong way: a padded wrapper inside the padded card, and gaps
        // off the scale.
        <div className="flex flex-col gap-4.5 p-4">{fields}</div>
      ) : (
        <FieldGroup className="gap-3">{fields}</FieldGroup>
      )}
    </Card>
  )
}

function PairDemo({ wrong = false }: { wrong?: boolean }) {
  const tone = wrong ? ({ tone: "destructive" } as const) : {}
  const gaps: Gap[] = [
    {
      from: pair("card"),
      fromEdge: "start",
      to: pair("name-label"),
      axis: "x",
      side: "inline",
      offset: 20,
      tinted: wrong,
      ...tone,
    },
    {
      from: pair("name-label"),
      to: pair("name"),
      axis: "y",
      offset: 20,
      ...tone,
    },
    {
      from: pair("name-field"),
      to: pair("role-field"),
      axis: "y",
      offset: 20,
      tinted: wrong,
      ...tone,
    },
  ]
  return (
    <Measure gaps={gaps}>
      <PairCard wrong={wrong} />
    </Measure>
  )
}

export { PairDemo, RealPiece, Rhythm, SpacingScale }
export type { RhythmRow, Step }
