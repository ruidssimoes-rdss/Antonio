"use client"

import { useState, type ReactNode } from "react"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupCard, RadioGroupItem } from "@/components/ui/radio-group"
import { Rating, RatingDisplay } from "@/components/ui/rating"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Swatch, SwatchPicker, swatchSets } from "@/components/ui/swatch-picker"
import { Switch } from "@/components/ui/switch"
import { Text } from "@/components/ui/text"

// A scene is a piece at work: a small, real part of an app, at its real
// size, with the piece's own settings to hand. Turning a setting changes the
// scene and the code together, so what is copied is what is on screen. Every
// scene is 400 wide (the phone's width on a phone), sits straight on the
// ground and answers for real.

type Value = boolean | string
type Values = Record<string, Value>
type Control =
  | { key: string; label: string; start: boolean }
  | { key: string; label: string; start: string; options: { value: string; label: string }[] }

type SceneDef = {
  controls: Control[]
  Scene: (props: { values: Values; set: (key: string, value: Value) => void }) => ReactNode
  code: (values: Values) => string
}

const frame = "w-100 max-w-full"

const sizeControl: Control = {
  key: "size",
  label: "Size",
  start: "default",
  options: [
    { value: "default", label: "Default" },
    { value: "sm", label: "Small" },
  ],
}
const disabledControl: Control = { key: "disabled", label: "Disabled", start: false }

// JSX props from the settings that are not at their default.
const attrs = (list: (string | false | undefined)[]) => list.filter(Boolean).map((prop) => ` ${prop}`).join("")

function SwitchScene({ values, set }: { values: Values; set: (key: string, value: Value) => void }) {
  const size = values.size as "default" | "sm"
  const rest = ["Booking reminders", "Online payments", "Waitlist"]
  return (
    <div className={cn(frame, "divide-y divide-border")}>
      <div className="flex h-13 items-center justify-between">
        <Label htmlFor="scene-switch">Weather hold</Label>
        <Switch id="scene-switch" size={size} checked={values.on === true} onCheckedChange={(on) => set("on", on)} disabled={values.disabled === true} />
      </div>
      {rest.map((name, index) => (
        <div key={name} className="flex h-13 items-center justify-between">
          <Label htmlFor={`scene-switch-${index}`}>{name}</Label>
          <Switch id={`scene-switch-${index}`} size={size} defaultChecked={index < 2} disabled={values.disabled === true} />
        </div>
      ))}
    </div>
  )
}

const extras = [
  { id: "board", name: "Board hire", price: 12 },
  { id: "wetsuit", name: "Wetsuit hire", price: 8 },
  { id: "photos", name: "Photos from the beach", price: 25 },
  { id: "lunch", name: "Lunch on the beach", price: 14 },
]

function CheckboxScene({ values }: { values: Values }) {
  const [on, setOn] = useState(["board", "wetsuit"])
  const disabled = values.disabled === true
  const total = extras.filter(({ id }) => on.includes(id)).reduce((sum, { price }) => sum + price, 0)
  return (
    <div className={cn(frame, "divide-y divide-border")}>
      {values.all === true && (
        <div className="flex h-13 items-center gap-3">
          <Checkbox
            id="scene-check-all"
            disabled={disabled}
            checked={on.length === extras.length}
            indeterminate={on.length > 0 && on.length < extras.length}
            onCheckedChange={(all) => setOn(all ? extras.map(({ id }) => id) : [])}
          />
          <Label htmlFor="scene-check-all">All extras</Label>
        </div>
      )}
      {extras.map(({ id, name, price }) => (
        <div key={id} className="flex h-13 items-center gap-3">
          <Checkbox
            id={`scene-check-${id}`}
            disabled={disabled}
            checked={on.includes(id)}
            onCheckedChange={(checked) => setOn((now) => (checked ? [...now, id] : now.filter((other) => other !== id)))}
          />
          <Label htmlFor={`scene-check-${id}`} className="flex-1">
            {name}
          </Label>
          <span className="text-sm text-muted-foreground tabular-nums">€{price}</span>
        </div>
      ))}
      <div className="flex h-13 items-center justify-between text-sm font-medium">
        Total
        <RollingCounter value={total} format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }} />
      </div>
    </div>
  )
}

const refunds = [
  { value: "refund", title: "Refund €120 to the card", description: "Back in 3 to 5 days" },
  { value: "credit", title: "Keep €120 as credit", description: "For any lesson until June" },
  { value: "none", title: "No refund", description: "Inside 24 hours of the lesson" },
]

function RadioScene({ values }: { values: Values }) {
  const disabled = values.disabled === true
  return (
    <RadioGroup defaultValue="credit" aria-label="Money back" disabled={disabled} className={cn(frame, values.look === "plain" && "gap-0 divide-y divide-border")}>
      {refunds.map(({ value, title, description }) =>
        values.look === "plain" ? (
          <div key={value} className="flex h-13 items-center gap-3">
            <RadioGroupItem value={value} id={`scene-radio-${value}`} />
            <Label htmlFor={`scene-radio-${value}`} className="flex-1">
              {title}
            </Label>
          </div>
        ) : (
          <RadioGroupCard key={value} value={value} title={title} description={description} />
        )
      )}
    </RadioGroup>
  )
}

const takings: Record<string, { total: number; bars: number[] }> = {
  week: { total: 2840, bars: [18, 26, 22, 41, 58, 96, 88] },
  month: { total: 12480, bars: [62, 48, 71, 55, 83, 67, 74, 92, 58, 81, 69, 88] },
  year: { total: 148200, bars: [22, 28, 36, 48, 61, 84, 96, 92, 73, 52, 34, 26] },
}

function SegmentedScene({ values }: { values: Values }) {
  const [period, setPeriod] = useState("month")
  const { total, bars } = takings[period]
  return (
    <div className={cn(frame, "flex flex-col gap-6")}>
      <SegmentedControl
        aria-label="Period"
        value={period}
        onValueChange={setPeriod}
        size={values.size as "default" | "sm"}
        fullWidth={values.fullWidth === true}
        disabled={values.disabled === true}
      >
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
        <SegmentedControlItem value="year">Year</SegmentedControlItem>
      </SegmentedControl>
      <Text variant="figure">
        <RollingCounter value={total} format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }} />
      </Text>
      <div aria-hidden="true" className="flex h-32 items-end gap-1.5">
        {bars.map((bar, index) => (
          <span
            key={index}
            style={{ height: `${bar}%` }}
            className={cn("flex-1 rounded-xs transition-[height] duration-move ease-drum motion-reduce:transition-none", bar === Math.max(...bars) ? "bg-primary" : "bg-track")}
          />
        ))}
      </div>
    </div>
  )
}

const schools = ["Ericeira", "Peniche, Baleal", "Costa da Caparica", "Carcavelos", "Nazaré", "Sagres"]
const lessons = ["Beginner", "Improver", "Private"]
const hours = ["09:30", "11:00", "14:00", "16:00"]

function PlainSelect({ label, options, values, start = options[0] }: { label: string; options: string[]; values: Values; start?: string }) {
  const id = `scene-select-${label.toLowerCase()}`
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select defaultValue={start} disabled={values.disabled === true}>
        <SelectTrigger id={id} size={values.size as "default" | "sm"} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

function SelectScene({ values }: { values: Values }) {
  return (
    <div className={cn(frame, "grid grid-cols-2 gap-x-3 gap-y-5")}>
      <div className="col-span-2">
        <PlainSelect label="School" options={schools} values={values} />
      </div>
      <PlainSelect label="Lesson" options={lessons} values={values} start="Improver" />
      <PlainSelect label="Time" options={hours} values={values} start="11:00" />
      <div className="col-span-2 flex items-center justify-between border-t border-border pt-5">
        <span className="text-sm tabular-nums">Sat 5 Dec, €45</span>
        <Button disabled={values.disabled === true}>Book</Button>
      </div>
    </div>
  )
}

function SchoolOptions({ anchor }: { anchor?: React.RefObject<HTMLDivElement | null> }) {
  return (
    <ComboboxContent anchor={anchor}>
      <ComboboxEmpty>No schools found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  )
}

function ComboboxScene({ values }: { values: Values }) {
  const anchor = useComboboxAnchor()
  const disabled = values.disabled === true
  return (
    <div className={cn(frame, "flex flex-col gap-5")}>
      <Field>
        <FieldLabel>{values.many === true ? "Schools" : "School"}</FieldLabel>
        {values.many === true ? (
          <Combobox items={schools} multiple defaultValue={["Ericeira", "Nazaré"]} disabled={disabled}>
            <ComboboxChips ref={anchor}>
              <ComboboxValue>
                {(chosen: string[]) => (
                  <>
                    {chosen.map((school) => (
                      <ComboboxChip key={school}>{school}</ComboboxChip>
                    ))}
                    <ComboboxChipsInput aria-label="Schools" />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>
            <SchoolOptions anchor={anchor} />
          </Combobox>
        ) : (
          <Combobox items={schools} defaultValue="Ericeira" disabled={disabled}>
            <ComboboxInput aria-label="School" showClear={values.clear === true} disabled={disabled} className="w-full" />
            <SchoolOptions />
          </Combobox>
        )}
      </Field>
      <div className="flex items-center justify-between border-t border-border pt-5">
        <span className="text-sm text-muted-foreground">6 schools</span>
        <Button disabled={disabled}>Show lessons</Button>
      </div>
    </div>
  )
}

function SliderScene({ values }: { values: Values }) {
  const disabled = values.disabled === true
  return (
    <div className={cn(frame, "flex flex-col gap-10")}>
      <Slider
        key={String(values.range)}
        label="Lesson price"
        defaultValue={values.range === true ? [20, 80] : 45}
        format={(value) => `€${value}`}
        disabled={disabled}
      />
      <Slider
        label="Wetsuit size"
        defaultValue={50}
        marks={
          values.marks === true
            ? ["XS", "S", "M", "L", "XL"].map((label, index) => ({ value: index * 25, label }))
            : undefined
        }
        showValue={false}
        disabled={disabled}
      />
    </div>
  )
}

function RatingScene({ values }: { values: Values }) {
  const [score, setScore] = useState(4)
  return (
    <div className={cn(frame, "divide-y divide-border")}>
      <div className="flex items-center gap-3 pb-6">
        <Avatar size="lg">
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
        <span className="flex flex-1 flex-col gap-0.5 text-sm">
          <span className="font-medium">Miguel Costa</span>
          <span className="text-muted-foreground">Improver, Ericeira</span>
        </span>
        {values.readOnly === true ? (
          <RatingDisplay value={4.5} />
        ) : (
          <Rating aria-label="Rate the lesson" value={score} onValueChange={setScore} disabled={values.disabled === true} />
        )}
      </div>
      {[
        { name: "Sofia Nunes", value: 5 },
        { name: "Tomás Amaro", value: 4 },
        { name: "Leonor Santos", value: 4.5 },
      ].map(({ name, value }) => (
        <div key={name} className="flex h-13 items-center justify-between text-sm">
          {name}
          <RatingDisplay value={value} />
        </div>
      ))}
    </div>
  )
}

function SwatchScene({ values }: { values: Values }) {
  const accents = values.set === "accents"
  const options = accents ? swatchSets.accents : swatchSets.inks
  const [picked, setPicked] = useState<Record<string, string | null>>({})
  const rows = ["Group lessons", "Private lessons", "Board repairs"]
  return (
    <div className={cn(frame, "divide-y divide-border")}>
      {rows.map((name, index) => {
        const key = `${values.set}-${name}`
        const token = key in picked ? picked[key] : options[index % options.length].token
        return (
          <div key={name} className="flex h-15 items-center justify-between">
            <span className="flex items-center gap-2.5 text-sm">
              <Swatch token={token} className="size-3" />
              {name}
            </span>
            <SwatchPicker
              aria-label={`${name}, colour`}
              swatches={options}
              value={token}
              onValueChange={(next) => setPicked((now) => ({ ...now, [key]: next }))}
              none={values.none === true ? "No colour" : undefined}
              disabled={values.disabled === true}
            />
          </div>
        )
      })}
    </div>
  )
}

function ButtonScene({ values }: { values: Values }) {
  const size = values.size as "default" | "sm" | "lg"
  const disabled = values.disabled === true
  return (
    <div className={cn(frame, "flex flex-col gap-6")}>
      <div className="flex flex-col gap-1.5">
        <Text variant="title">Improver, Ericeira</Text>
        <Text variant="muted">Sat 5 Dec, 11:00, €45</Text>
      </div>
      <Separator />
      <div className="flex items-center gap-2">
        <Button variant={values.variant as "default" | "secondary" | "outline" | "ghost" | "destructive"} size={size} disabled={disabled}>
          Book the lesson
        </Button>
        <Button variant="ghost" size={size} disabled={disabled}>
          Move it
          <ChevronDownIcon data-icon="inline-end" />
        </Button>
      </div>
    </div>
  )
}

const scenes: Record<string, SceneDef> = {
  button: {
    controls: [
      {
        key: "variant",
        label: "Look",
        start: "default",
        options: [
          { value: "default", label: "Primary" },
          { value: "secondary", label: "Secondary" },
          { value: "outline", label: "Outline" },
          { value: "ghost", label: "Ghost" },
          { value: "destructive", label: "Destructive" },
        ],
      },
      {
        key: "size",
        label: "Size",
        start: "default",
        options: [
          { value: "sm", label: "Small" },
          { value: "default", label: "Default" },
          { value: "lg", label: "Large" },
        ],
      },
      disabledControl,
    ],
    Scene: ButtonScene,
    code: (v) => `import { Button } from "@/components/ui/button"

<Button${attrs([v.variant !== "default" && `variant="${v.variant}"`, v.size !== "default" && `size="${v.size}"`, v.disabled === true && "disabled"])}>Book the lesson</Button>`,
  },
  switch: {
    controls: [{ key: "on", label: "On", start: true }, sizeControl, disabledControl],
    Scene: SwitchScene,
    code: (v) => `import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

<div className="flex items-center justify-between">
  <Label htmlFor="weather-hold">Weather hold</Label>
  <Switch id="weather-hold"${attrs([v.size !== "default" && `size="${v.size}"`, v.on === true && "defaultChecked", v.disabled === true && "disabled"])} />
</div>`,
  },
  checkbox: {
    controls: [{ key: "all", label: "Select all", start: false }, disabledControl],
    Scene: CheckboxScene,
    code: (v) => `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
${
  v.all === true
    ? `
<div className="flex items-center gap-3">
  <Checkbox
    id="all"
    checked={on.length === extras.length}
    indeterminate={on.length > 0 && on.length < extras.length}
    onCheckedChange={toggleAll}${v.disabled === true ? "\n    disabled" : ""}
  />
  <Label htmlFor="all">All extras</Label>
</div>`
    : ""
}
<div className="flex items-center gap-3">
  <Checkbox id="board"${attrs(["defaultChecked", v.disabled === true && "disabled"])} />
  <Label htmlFor="board">Board hire</Label>
</div>`,
  },
  "radio-group": {
    controls: [
      {
        key: "look",
        label: "Look",
        start: "card",
        options: [
          { value: "card", label: "Card" },
          { value: "plain", label: "Plain" },
        ],
      },
      disabledControl,
    ],
    Scene: RadioScene,
    code: (v) =>
      v.look === "plain"
        ? `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup${attrs(['defaultValue="credit"', 'aria-label="Money back"', v.disabled === true && "disabled"])}>
  <div className="flex items-center gap-3">
    <RadioGroupItem value="refund" id="refund" />
    <Label htmlFor="refund">Refund €120 to the card</Label>
  </div>
  <div className="flex items-center gap-3">
    <RadioGroupItem value="credit" id="credit" />
    <Label htmlFor="credit">Keep €120 as credit</Label>
  </div>
</RadioGroup>`
        : `import { RadioGroup, RadioGroupCard } from "@/components/ui/radio-group"

<RadioGroup${attrs(['defaultValue="credit"', 'aria-label="Money back"', v.disabled === true && "disabled"])}>
  <RadioGroupCard value="refund" title="Refund €120 to the card" description="Back in 3 to 5 days" />
  <RadioGroupCard value="credit" title="Keep €120 as credit" description="For any lesson until June" />
  <RadioGroupCard value="none" title="No refund" description="Inside 24 hours of the lesson" />
</RadioGroup>`,
  },
  "segmented-control": {
    controls: [sizeControl, { key: "fullWidth", label: "Full width", start: true }, disabledControl],
    Scene: SegmentedScene,
    code: (v) => `import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

<SegmentedControl${attrs(['aria-label="Period"', 'defaultValue="month"', v.size !== "default" && `size="${v.size}"`, v.fullWidth === true && "fullWidth", v.disabled === true && "disabled"])}>
  <SegmentedControlItem value="week">Week</SegmentedControlItem>
  <SegmentedControlItem value="month">Month</SegmentedControlItem>
  <SegmentedControlItem value="year">Year</SegmentedControlItem>
</SegmentedControl>`,
  },
  select: {
    controls: [sizeControl, disabledControl],
    Scene: SelectScene,
    code: (v) => `import { Field, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Field>
  <FieldLabel htmlFor="school">School</FieldLabel>
  <Select${attrs(['defaultValue="Ericeira"', v.disabled === true && "disabled"])}>
    <SelectTrigger${attrs(['id="school"', v.size !== "default" && `size="${v.size}"`, 'className="w-full"'])}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="Ericeira">Ericeira</SelectItem>
      <SelectItem value="Nazaré">Nazaré</SelectItem>
      <SelectItem value="Sagres">Sagres</SelectItem>
    </SelectContent>
  </Select>
</Field>`,
  },
  combobox: {
    controls: [{ key: "many", label: "Pick many", start: false }, { key: "clear", label: "Clear button", start: false }, disabledControl],
    Scene: ComboboxScene,
    code: (v) =>
      v.many === true
        ? `import {
  Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent,
  ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxValue, useComboboxAnchor,
} from "@/components/ui/combobox"

const anchor = useComboboxAnchor()

<Combobox${attrs(["items={schools}", "multiple", v.disabled === true && "disabled"])}>
  <ComboboxChips ref={anchor}>
    <ComboboxValue>
      {(chosen: string[]) => (
        <>
          {chosen.map((school) => <ComboboxChip key={school}>{school}</ComboboxChip>)}
          <ComboboxChipsInput aria-label="Schools" />
        </>
      )}
    </ComboboxValue>
  </ComboboxChips>
  <ComboboxContent anchor={anchor}>
    <ComboboxEmpty>No schools found.</ComboboxEmpty>
    <ComboboxList>{(school: string) => <ComboboxItem key={school} value={school}>{school}</ComboboxItem>}</ComboboxList>
  </ComboboxContent>
</Combobox>`
        : `import {
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList,
} from "@/components/ui/combobox"

<Combobox${attrs(["items={schools}", 'defaultValue="Ericeira"', v.disabled === true && "disabled"])}>
  <ComboboxInput${attrs(['aria-label="School"', v.clear === true && "showClear"])} />
  <ComboboxContent>
    <ComboboxEmpty>No schools found.</ComboboxEmpty>
    <ComboboxList>{(school: string) => <ComboboxItem key={school} value={school}>{school}</ComboboxItem>}</ComboboxList>
  </ComboboxContent>
</Combobox>`,
  },
  slider: {
    controls: [{ key: "range", label: "Range", start: true }, { key: "marks", label: "Marks", start: true }, disabledControl],
    Scene: SliderScene,
    code: (v) => `import { Slider } from "@/components/ui/slider"

<Slider${attrs(['label="Lesson price"', v.range === true ? "defaultValue={[20, 80]}" : "defaultValue={45}", "format={(value) => `€${value}`}", v.disabled === true && "disabled"])} />${
      v.marks === true
        ? `

<Slider
  label="Wetsuit size"
  defaultValue={50}
  marks={[
    { value: 0, label: "XS" },
    { value: 25, label: "S" },
    { value: 50, label: "M" },
    { value: 75, label: "L" },
    { value: 100, label: "XL" },
  ]}${v.disabled === true ? "\n  disabled" : ""}
/>`
        : ""
    }`,
  },
  rating: {
    controls: [{ key: "readOnly", label: "Read only", start: false }, disabledControl],
    Scene: RatingScene,
    code: (v) =>
      v.readOnly === true
        ? `import { RatingDisplay } from "@/components/ui/rating"

<RatingDisplay value={4.5} />`
        : `import { Rating } from "@/components/ui/rating"

<Rating${attrs(['aria-label="Rate the lesson"', "defaultValue={4}", v.disabled === true && "disabled"])} />`,
  },
  "swatch-picker": {
    controls: [
      {
        key: "set",
        label: "Colours",
        start: "accents",
        options: [
          { value: "accents", label: "Accents" },
          { value: "inks", label: "Inks" },
        ],
      },
      { key: "none", label: "No colour", start: false },
      disabledControl,
    ],
    Scene: SwatchScene,
    code: (v) => `import { SwatchPicker, swatchSets } from "@/components/ui/swatch-picker"

<SwatchPicker${attrs(['aria-label="Colour"', v.set === "accents" ? "swatches={swatchSets.accents}" : undefined, v.none === true && 'none="No colour"', v.disabled === true && "disabled"])} />`,
  },
}

const startValues = (slug: string): Values => Object.fromEntries((scenes[slug]?.controls ?? []).map(({ key, start }) => [key, start]))

// The scene at rest, for the Finder: exactly what the page opens on.
function ScenePreview({ slug }: { slug: string }) {
  const { Scene } = scenes[slug]
  return <Scene values={startValues(slug)} set={() => {}} />
}

export { ScenePreview, scenes, startValues }
export type { Control, SceneDef, Value, Values }
