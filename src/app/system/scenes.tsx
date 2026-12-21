"use client"

import { useState, type ReactNode } from "react"
import { cn } from "cn"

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
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { SwatchPicker, swatchSets } from "@/components/ui/swatch-picker"
import { Switch } from "@/components/ui/switch"

// A scene is a piece on its own, at its real size, with its settings in the
// variants menu. Changing one changes the piece and the code together, so
// what is copied is what is on screen.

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
  return (
    <div className="flex items-center gap-3">
      <Switch id="scene-switch" size={values.size as "default" | "sm"} checked={values.on === true} onCheckedChange={(on) => set("on", on)} disabled={values.disabled === true} />
      <Label htmlFor="scene-switch">Weather hold</Label>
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
  const [on, setOn] = useState(["board"])
  const disabled = values.disabled === true
  if (values.all !== true)
    return (
      <div className="flex items-center gap-3">
        <Checkbox id="scene-check" defaultChecked disabled={disabled} />
        <Label htmlFor="scene-check">Board hire</Label>
      </div>
    )
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox
          id="scene-check-all"
          disabled={disabled}
          checked={on.length === extras.length}
          indeterminate={on.length > 0 && on.length < extras.length}
          onCheckedChange={(all) => setOn(all ? extras.map(({ id }) => id) : [])}
        />
        <Label htmlFor="scene-check-all">All extras</Label>
      </div>
      {extras.map(({ id, name }) => (
        <div key={id} className="flex items-center gap-3">
          <Checkbox
            id={`scene-check-${id}`}
            disabled={disabled}
            checked={on.includes(id)}
            onCheckedChange={(checked) => setOn((now) => (checked ? [...now, id] : now.filter((other) => other !== id)))}
          />
          <Label htmlFor={`scene-check-${id}`}>{name}</Label>
        </div>
      ))}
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
  const plain = values.look === "plain"
  return (
    <RadioGroup defaultValue="credit" aria-label="Money back" disabled={disabled} className={plain ? "w-auto" : frame}>
      {refunds.map(({ value, title, description }) =>
        plain ? (
          <div key={value} className="flex items-center gap-3">
            <RadioGroupItem value={value} id={`scene-radio-${value}`} />
            <Label htmlFor={`scene-radio-${value}`}>{title}</Label>
          </div>
        ) : (
          <RadioGroupCard key={value} value={value} title={title} description={description} />
        )
      )}
    </RadioGroup>
  )
}

function SegmentedScene({ values }: { values: Values }) {
  return (
    <div className={cn(values.fullWidth === true && frame)}>
      <SegmentedControl aria-label="Period" defaultValue="month" size={values.size as "default" | "sm"} fullWidth={values.fullWidth === true} disabled={values.disabled === true}>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
        <SegmentedControlItem value="year">Year</SegmentedControlItem>
      </SegmentedControl>
    </div>
  )
}

const schools = ["Ericeira", "Peniche, Baleal", "Costa da Caparica", "Carcavelos", "Nazaré", "Sagres"]
function SelectScene({ values }: { values: Values }) {
  return (
    <Field className="w-60">
      <FieldLabel htmlFor="scene-select">School</FieldLabel>
      <Select defaultValue="Ericeira" disabled={values.disabled === true}>
        <SelectTrigger id="scene-select" size={values.size as "default" | "sm"} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {["Ericeira", "Nazaré", "Sagres"].map((school) => (
            <SelectItem key={school} value={school}>
              {school}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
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
    <div className={values.many === true ? "w-80 max-w-full" : "w-60"}>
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
    </div>
  )
}

function SliderScene({ values }: { values: Values }) {
  const disabled = values.disabled === true
  return (
    <div className={frame}>
      {values.marks === true ? (
        <Slider
          key="marks"
          label="Wetsuit size"
          defaultValue={50}
          marks={["XS", "S", "M", "L", "XL"].map((label, index) => ({ value: index * 25, label }))}
          showValue={false}
          disabled={disabled}
        />
      ) : (
        <Slider key={String(values.range)} label="Lesson price" defaultValue={values.range === true ? [20, 80] : 45} format={(value) => `€${value}`} disabled={disabled} />
      )}
    </div>
  )
}

function RatingScene({ values }: { values: Values }) {
  if (values.readOnly === true) return <RatingDisplay value={4.5} />
  return <Rating aria-label="Rate the lesson" defaultValue={4} disabled={values.disabled === true} />
}

function SwatchScene({ values }: { values: Values }) {
  return (
    <SwatchPicker
      key={String(values.set)}
      aria-label="Colour"
      swatches={values.set === "accents" ? swatchSets.accents : swatchSets.inks}
      none={values.none === true ? "No colour" : undefined}
      disabled={values.disabled === true}
    />
  )
}

function ButtonScene({ values }: { values: Values }) {
  return (
    <Button
      variant={values.variant as "default" | "secondary" | "outline" | "ghost" | "destructive"}
      size={values.size as "default" | "sm" | "lg"}
      disabled={values.disabled === true}
    >
      Book the lesson
    </Button>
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

<div className="flex items-center gap-3">
  <Switch id="weather-hold"${attrs([v.size !== "default" && `size="${v.size}"`, v.on === true && "defaultChecked", v.disabled === true && "disabled"])} />
  <Label htmlFor="weather-hold">Weather hold</Label>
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
    controls: [sizeControl, { key: "fullWidth", label: "Full width", start: false }, disabledControl],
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
    controls: [{ key: "range", label: "Range", start: false }, { key: "marks", label: "Marks", start: false }, disabledControl],
    Scene: SliderScene,
    code: (v) => `import { Slider } from "@/components/ui/slider"

${
      v.marks === true
        ? `<Slider
  label="Wetsuit size"
  defaultValue={50}
  marks={[
    { value: 0, label: "XS" },
    { value: 25, label: "S" },
    { value: 50, label: "M" },
    { value: 75, label: "L" },
    { value: 100, label: "XL" },
  ]}
  showValue={false}${v.disabled === true ? "\n  disabled" : ""}
/>`
        : `<Slider${attrs(['label="Lesson price"', v.range === true ? "defaultValue={[20, 80]}" : "defaultValue={45}", "format={(value) => `€${value}`}", v.disabled === true && "disabled"])} />`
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

export { scenes, startValues }
export type { Control, SceneDef, Value, Values }
