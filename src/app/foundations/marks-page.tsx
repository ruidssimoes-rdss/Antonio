import type { ReactNode } from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

import { MarksRealPiece } from "./marks-demo"
import { marksValues } from "./marks-values"
import { MarkScope } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable } from "./page-parts"
import { StateGrid, type StateColumn, type StateRow } from "./states-grid"

// The Marks page (Batch 34, from Rui's frame): a notifications card with
// every mark in it, each mark in every state, their anatomy read from
// checkbox.tsx, radio-group.tsx and switch.tsx, when a Switch and when a
// Checkbox, then Do and don't and the rules. Every cell is the real piece,
// held in its state (checked and readOnly). Keyboard focus cannot be held on
// a still page: the Focus cells carry the outline the unlayered Focus E rule
// draws, as local classes, as on the States page.

const keyboardOutline = "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"

// Two decimals, rounded down, as on the Colour and Focus pages.
const ratio = (value: number) => (Math.floor(value * 100) / 100).toFixed(2)

const none = <span className="text-sm text-muted-foreground">None</span>

const columns: StateColumn[] = [
  { key: "off", label: "Off" },
  { key: "on", label: "On" },
  { key: "indeterminate", label: "Indeterminate" },
  { key: "focus", label: "Focus" },
  { key: "disabled", label: "Disabled" },
  { key: "invalid", label: "Invalid" },
  { key: "invalid-on", label: "Invalid, on" },
]

type Held = { on?: boolean; indeterminate?: boolean; focus?: boolean; disabled?: boolean; invalid?: boolean }

const held: Held[] = [
  {},
  { on: true },
  { indeterminate: true },
  { on: true, focus: true },
  { disabled: true },
  { invalid: true },
  { on: true, invalid: true },
]

function HeldCheckbox({ on = false, indeterminate = false, focus, disabled, invalid }: Held) {
  return (
    <Checkbox
      aria-label="Booking emails"
      checked={on}
      indeterminate={indeterminate}
      readOnly
      tabIndex={-1}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={cn(focus && keyboardOutline)}
    />
  )
}

function HeldRadio({ on = false, focus, disabled, invalid }: Held) {
  return (
    <RadioGroup aria-label="Send them" value={on ? "now" : null} readOnly disabled={disabled} className="w-auto">
      <RadioGroupItem
        value="now"
        aria-label="As they happen"
        tabIndex={-1}
        aria-invalid={invalid || undefined}
        className={cn(focus && keyboardOutline)}
      />
    </RadioGroup>
  )
}

function HeldSwitch({ on = false, focus, disabled, invalid, size }: Held & { size?: "sm" }) {
  return (
    <Switch
      aria-label="Pause everything"
      size={size}
      checked={on}
      readOnly
      tabIndex={-1}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      className={cn(focus && keyboardOutline)}
    />
  )
}

// The Disabled column: an empty Checkbox and an on Radio and Switches, as drawn.
const disabledOn = (key: string, state: Held) => (key === "disabled" ? { ...state, on: true } : state)

const rows: StateRow[] = [
  { name: "Checkbox", cells: held.map((state, index) => <HeldCheckbox key={columns[index].key} {...state} />) },
  {
    name: "Radio",
    cells: held.map((state, index) =>
      state.indeterminate ? <span key="none">{none}</span> : <HeldRadio key={columns[index].key} {...disabledOn(columns[index].key, state)} />
    ),
  },
  {
    name: "Switch",
    cells: held.map((state, index) =>
      state.indeterminate ? <span key="none">{none}</span> : <HeldSwitch key={columns[index].key} {...disabledOn(columns[index].key, state)} />
    ),
  },
  {
    name: "Switch sm",
    cells: held.map((state, index) =>
      state.indeterminate ? (
        <span key="none">{none}</span>
      ) : (
        <HeldSwitch key={columns[index].key} size="sm" {...disabledOn(columns[index].key, state)} />
      )
    ),
  },
]

function joinNames(names: string[], last = "and") {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${last} ${names.at(-1)}`
}

function Choice({ title, demo, text }: { title: string; demo: ReactNode; text: string }) {
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      {demo}
      <p className="text-xs text-muted-foreground">{text}</p>
    </Card>
  )
}

// The Do and don't card: the same choices, as Checkboxes left of their
// labels, or as Switches right of them.
function CancelCard({ switches = false }: { switches?: boolean }) {
  const choices = [
    { key: "refund", label: "Refund the board hire", on: true },
    { key: "block", label: "Offer the slot again", on: false },
  ]
  return (
    <Card className="w-70 max-w-full">
      <CardHeader>
        <CardTitle>Cancel booking</CardTitle>
      </CardHeader>
      <FieldGroup className="gap-3">
        {choices.map(({ key, label, on }) =>
          switches ? (
            <Field key={key} orientation="horizontal">
              <FieldLabel htmlFor={`dont-${key}`}>{label}</FieldLabel>
              <Switch id={`dont-${key}`} defaultChecked={on} />
            </Field>
          ) : (
            <Field key={key} orientation="horizontal">
              <Checkbox id={`do-${key}`} defaultChecked={on} />
              <FieldLabel htmlFor={`do-${key}`}>{label}</FieldLabel>
            </Field>
          )
        )}
      </FieldGroup>
      <CardFooter>
        <Button variant="secondary">Back</Button>
        <Button variant="destructive">Cancel booking</Button>
      </CardFooter>
    </Card>
  )
}

function MarksPage() {
  const values = marksValues()
  const { checkbox, radio } = values
  const toggle = values.switch

  const anatomy: { mark: string; size: string; corner: string; made: ReactNode }[] = [
    {
      mark: "Checkbox",
      size: `${checkbox.size}, check ${checkbox.check}`,
      corner: `rounded-${checkbox.corner}, ${checkbox.cornerPx}`,
      made: (
        <>
          <code className="font-mono text-xs">mark-edge</code> edge at {ratio(values.edge.day)}:1 Day, {ratio(values.edge.night)}:1 Night; on is
          a primary fill with a primary-foreground {joinNames(checkbox.icons, "or")}
        </>
      ),
    },
    {
      mark: "Radio",
      size: `${radio.size}, dot ${radio.dot}`,
      corner: radio.round ? "rounded-full" : "",
      made: `The same edge; on is a primary fill with an ${radio.dot} primary-foreground dot`,
    },
    {
      mark: "Switch",
      size: `${toggle.width} by ${toggle.height}, thumb ${toggle.thumb}`,
      corner: `rounded-${toggle.corner}, thumb rounded-${toggle.thumbCorner}`,
      made: `Off is a mark-edge track with a background thumb${
        toggle.nightThumb ? ", muted-foreground in Night" : ""
      }. On is primary. Grows to ${toggle.grow} on hover in ${toggle.growMs}; the fill fades in ${toggle.fillMs}`,
    },
    {
      mark: "Switch sm",
      size: `${toggle.smWidth} by ${toggle.smHeight}, thumb ${toggle.smThumb}`,
      corner: 'size="sm"',
      made: "Dense rows and table cells only.",
    },
  ]

  return (
    <FoundationPage>
      <PageHead
        title="Selection"
        intro="Checkbox, Radio and Switch. Off is an edge, on is a Primary fill. Only the Switch acts on its own."
        facts={[
          { label: "Checkbox", value: `${checkbox.size}, r ${checkbox.cornerPx}` },
          { label: "Radio", value: `${radio.size}, ${radio.round ? "round" : "square"}` },
          { label: "Switch", value: `${toggle.width} by ${toggle.height}` },
        ]}
      />

      <Section title="In a real piece">
        <MarksRealPiece />
      </Section>

      <Section
        title="Every state"
        caption={`Disabled is ${checkbox.disabled}% opacity. Invalid adds a red edge and a ${checkbox.invalidRing}px red ring.`}
      >
        <MarkScope>
          <StateGrid columns={columns} rows={rows} />
        </MarkScope>
      </Section>

      <Section title="Anatomy">
        <SpecTable columns={[{ label: "Control" }, { label: "Size" }, { label: "Corner" }, { label: "Made of", wide: true }]}>
          {anatomy.map((row) => (
            <SpecRow key={row.mark}>
              <SpecCell className="font-medium">
                <span className="block w-32">{row.mark}</span>
              </SpecCell>
              <SpecCell mono>
                <span className="block w-30 whitespace-normal">{row.size}</span>
              </SpecCell>
              <SpecCell mono className="text-muted-foreground">
                <span className="block w-50 whitespace-normal">{row.corner}</span>
              </SpecCell>
              <SpecCell wide className="text-muted-foreground">
                {row.made}
              </SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Switch or Checkbox">
        <div className="grid gap-6 md:grid-cols-2">
          <Choice
            title="Switch: it happens now"
            demo={
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="choice-instant">Instant booking</FieldLabel>
                  <FieldDescription>Students book without asking first</FieldDescription>
                </FieldContent>
                <Switch id="choice-instant" defaultChecked />
              </Field>
            }
            text="Applies the moment it flips. No Save button."
          />
          <Choice
            title="Checkbox: it happens on Save"
            demo={
              <Field orientation="horizontal">
                <Checkbox id="choice-rules" defaultChecked />
                <FieldLabel htmlFor="choice-rules">I agree to the house rules</FieldLabel>
              </Field>
            }
            text="Part of a form, a consent or a multi-select. Nothing happens until the form is submitted."
          />
        </div>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto"
          doDemo={<CancelCard />}
          doText="Checkboxes in a form that saves on submit."
          dontDemo={<CancelCard switches />}
          dontText="Switches in a form. They look applied before the form is saved."
        />
      </Section>

      <Rules
        items={[
          "A Switch acts at once. If there is a Save button, use a Checkbox.",
          "Parent Checkbox is indeterminate when some children are on. Clicking it turns all on.",
          "Radios for 2 to 5 visible choices. More than 5 is a Select.",
          `Marks keep their ${checkbox.size}px size and hit area. Label on the right, also clickable.`,
        ]}
      />
    </FoundationPage>
  )
}

export { MarksPage }
