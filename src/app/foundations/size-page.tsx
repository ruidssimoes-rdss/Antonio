import type { CSSProperties, ReactNode } from "react"
import { cn } from "cn"

import { CopyIcon, FilterLinesIcon, FolderIcon, MoreHorizontalIcon, PencilIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { MarkScope, Measure, type Reading } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecGroup, SpecRow, SpecTable, Stage } from "./page-parts"
import { HitTarget } from "./size-hit"
import { OpenMenu } from "./size-menu"
import { controlHeights, hitArea, namedSizes, offHeights, sizeSource, sizeTokenCount } from "./size-values"
import { theme } from "./theme"
import { CopyClass } from "./type-copy"

// The Size page (Batch 34, from Rui's frame): Button's four heights and the
// controls that share the default, measured from the page; the heights and
// every named size with their uses; hit areas, measured; density; do and
// don't; rules. Heights come from button.tsx, sizes from globals.css and
// uses from src, at build time.

const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"]

const buttonNames: Record<string, string> = { xs: "Extra small", sm: "Small", default: "Default", lg: "Large" }

const months = ["November", "December", "January"]
const filters = ["All", "Paid", "Due"]

function Group({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className={cn("flex flex-wrap items-center gap-x-16 gap-y-4", className)}>{children}</div>
    </div>
  )
}

function MonthSelect({ className }: { className?: string }) {
  return (
    <Select defaultValue="December">
      <SelectTrigger aria-label="Month" data-size-part="select" className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {months.map((month) => (
          <SelectItem key={month} value={month}>
            {month}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function RealPiece() {
  const { heights } = theme()
  const steps = controlHeights()
  const parts = [
    ...steps.map(({ step }) => `button-${step}`),
    "input",
    "select",
    "filter",
    "more",
    "row",
    "tabs",
    "switch",
    "checkbox",
  ]
  const readings: Reading[] = parts.map((part) => ({ of: `[data-size-part="${part}"]`, read: "height", byValue: true }))
  return (
    <Measure readings={readings}>
      <div className="flex flex-col gap-8 pr-10">
        <Group label={`Button, ${words[steps.length]?.toLowerCase() ?? steps.length} heights`}>
          {steps.map(({ step }) => (
            <Button key={step} size={step as "xs" | "sm" | "default" | "lg"} data-size-part={`button-${step}`}>
              {buttonNames[step] ?? step}
            </Button>
          ))}
        </Group>
        <Group label={`One row of controls shares ${heights.default}`}>
          <Input aria-label="Search bookings" placeholder="Search bookings" data-size-part="input" className="w-50" />
          <MonthSelect className="w-30" />
          <Button variant="secondary" data-size-part="filter">
            <FilterLinesIcon data-icon="inline-start" />
            Filter
          </Button>
          <Button variant="ghost" size="icon" aria-label="More" data-size-part="more">
            <MoreHorizontalIcon />
          </Button>
        </Group>
        <Group label="Rows and marks" className="items-start">
          <OpenMenu
            label="Booking"
            rowPart="row"
            rows={[
              { icon: <PencilIcon />, name: "Edit" },
              { icon: <CopyIcon />, name: "Duplicate" },
            ]}
          />
          <div className="flex flex-col items-start gap-4">
            <Tabs defaultValue="day">
              <TabsList data-size-part="tabs">
                <TabsTrigger value="day">Day</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
              </TabsList>
            </Tabs>
            <Switch defaultChecked aria-label="Instructor view" data-size-part="switch" />
            <Checkbox defaultChecked aria-label="Paid" data-size-part="checkbox" />
          </div>
        </Group>
      </div>
    </Measure>
  )
}

const places = [
  { icon: <FolderIcon />, name: "Lisbon" },
  { icon: <FolderIcon />, name: "Porto" },
  { icon: <FolderIcon />, name: "Faro" },
]

// The compact density the second box shows: one token changed on its box.
const compactRow = "26px"

function Density() {
  const { heights, size } = theme()
  const shipped = sizeSource("size-row")
  const shares =
    size["size-row"] === heights.default
      ? `As shipped. Rows share the ${heights.default} of the controls, so a row and a button line up.`
      : `As shipped. Rows are ${size["size-row"]}, the controls ${heights.default}.`
  const figure = (style: CSSProperties | undefined, value: string, text: string) => (
    <figure className="flex min-w-0 flex-col gap-3">
      <Stage>
        <div style={style}>
          <OpenMenu label="Move to" rows={places} />
        </div>
      </Stage>
      <figcaption className="flex items-baseline gap-4 text-sm leading-5 text-muted-foreground">
        <code className="shrink-0 font-mono text-xs">--size-row: {value}</code>
        <span>{text}</span>
      </figcaption>
    </figure>
  )
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {figure(undefined, shipped, shares)}
      {figure(
        { "--size-row": compactRow } as CSSProperties,
        compactRow,
        "A compact density is one token away: every menu, select and combobox row follows."
      )}
    </div>
  )
}

// The row Do and don't share: Do as the pieces make it, Don't with an input
// at h-8, the small Select and a button at h-9, local on purpose.
const dont = { input: "h-8", button: "h-9" }

function ControlRow({ wrong = false }: { wrong?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Input aria-label="Search" placeholder="Search" className={cn("w-45", wrong && dont.input)} />
      <Select defaultValue="All">
        <SelectTrigger aria-label="Status" size={wrong ? "sm" : "default"} className="w-27">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {filters.map((filter) => (
            <SelectItem key={filter} value={filter}>
              {filter}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button className={wrong ? dont.button : undefined}>New booking</Button>
    </div>
  )
}

const classPx = (className: string) => Number(className.slice(2)) * 4

function SizePage() {
  const { heights } = theme()
  const steps = controlHeights()
  const off = offHeights()
  const groups = namedSizes()
  const hit = hitArea()
  const def = heights.default
  const list = steps.map(({ px }) => px)
  const listWords = (values: number[]) => `${values.slice(0, -1).join(", ")} and ${values.at(-1)}`

  return (
    <FoundationPage>
      <PageHead
        title="Size"
        intro={`${words[steps.length] ?? steps.length} control heights. ${def} is the default, and everything in one row shares it. Every other fixed size has a name, so a density mode can change it in one place.`}
        facts={[
          { label: "Default", value: `${def}, h-${def / 4}` },
          { label: "Heights", value: list.join(", ") },
          { label: "Named", value: `${sizeTokenCount()} tokens` },
        ]}
      />

      <MarkScope>
        <Section title="In a real piece" caption="Measured from the page. Hover a height to see what shares it.">
          <Stage className="justify-start py-13">
            <RealPiece />
          </Stage>
        </Section>
      </MarkScope>

      <Section title="Control heights" caption="Buttons, inputs and tabs come in these four. Uses count the h class in src.">
        <SpecTable
          columns={[{ label: "Height" }, { label: "Class" }, { label: "Step" }, { label: "Job", wide: true }, { label: "Uses", align: "end" }]}
        >
          {steps.map(({ step, px, className, job, uses }) => (
            <SpecRow key={step}>
              <SpecCell mono className={cn("tabular-nums", step === "default" && "font-medium")}>
                <span className="block w-14">{px}</span>
              </SpecCell>
              <SpecCell mono>
                <span className="block w-24 text-muted-foreground">{className}</span>
              </SpecCell>
              <SpecCell mono>
                <span className="block w-16 text-muted-foreground">{step}</span>
              </SpecCell>
              <SpecCell wide className="text-muted-foreground">
                {job}
              </SpecCell>
              <SpecCell mono align="end" className="text-muted-foreground">
                {uses}
              </SpecCell>
            </SpecRow>
          ))}
          <SpecRow>
            <SpecCell mono className="tabular-nums text-destructive-ink">
              {off.map(({ px }) => px).join(", ")}
            </SpecCell>
            <SpecCell mono className="text-muted-foreground">
              {off.map(({ className }) => className).join(", ")}
            </SpecCell>
            <SpecCell mono className="text-muted-foreground">
              none
            </SpecCell>
            <SpecCell wide className="text-muted-foreground">
              Not a control height. Used by table heads, a sparkline and two drawings, and by two controls that break the rule:
              Navigation Menu&apos;s trigger and Inline Edit&apos;s title.
            </SpecCell>
            <SpecCell mono align="end" className="text-muted-foreground">
              {off.map(({ uses }) => uses).join(", ")}
            </SpecCell>
          </SpecRow>
        </SpecTable>
      </Section>

      <Section title="Named sizes" caption="Read with the variable form, h-(--size-row). Click to copy.">
        <SpecTable columns={[{ label: "Token" }, { label: "Value" }, { label: "Job", wide: true }, { label: "Uses", align: "end" }]}>
          {groups.map(({ label, rows }) => [
            <SpecGroup key={label} label={label} span={4} />,
            ...rows.map(({ name, px, job, uses }) => (
              <SpecRow key={name}>
                <SpecCell>
                  <span className="block w-52">
                    <CopyClass value={`--${name}`} />
                  </span>
                </SpecCell>
                <SpecCell mono className="tabular-nums">
                  <span className="block w-16">{px}</span>
                </SpecCell>
                <SpecCell wide className="text-muted-foreground">
                  {job}
                </SpecCell>
                <SpecCell mono align="end" className="text-muted-foreground">
                  {uses}
                </SpecCell>
              </SpecRow>
            )),
          ])}
        </SpecTable>
      </Section>

      <Section title="Hit targets" caption="Small marks get a bigger invisible area, so they are easy to hit without looking bigger.">
        <div className="grid gap-6 md:grid-cols-3">
          <HitTarget name="Checkbox" of="[data-slot=checkbox]" note={<code className="font-mono text-xs text-muted-foreground">{hit.classes}</code>}>
            <Checkbox defaultChecked aria-label="Paid" />
          </HitTarget>
          <HitTarget
            name="Switch"
            of="[data-slot=switch]"
            note={
              <p className="text-xs text-muted-foreground">
                {hit.switchToo ? "The same invisible after: area." : "No after: area."}
                {hit.radioToo ? " Radio does it too." : ""}
              </p>
            }
          >
            <Switch defaultChecked aria-label="Instructor view" />
          </HitTarget>
          <HitTarget
            name="Icon button"
            of="[data-slot=button]"
            note={<p className="text-xs text-muted-foreground">Above the 24 minimum of WCAG 2.2. Below 44, so on touch keep 8 between targets.</p>}
          >
            <Button variant="secondary" size="icon" aria-label="More">
              <MoreHorizontalIcon />
            </Button>
          </HitTarget>
        </div>
      </Section>

      <Section title="Density">
        <Density />
      </Section>

      <Section title="Do and don't" caption="Controls that sit in one row are one height.">
        <DoDont
          stageClassName="h-auto"
          doDemo={<ControlRow />}
          doText={`Input, select and button at ${def}. Their text and edges line up across the row.`}
          dontDemo={<ControlRow wrong />}
          dontText={`${listWords([classPx(dont.input), heights.sm, classPx(dont.button)])} side by side. The baselines drift, and ${classPx(dont.button)} is not a control height.`}
        />
      </Section>

      <Rules
        items={[
          `Start at ${def}. Go to ${heights.sm} or ${heights.xs} only inside dense panels, and to ${heights.lg} only for the one main action.`,
          "Everything in one row is one height.",
          "A fixed size that is not a control height gets a --size token with its job, never a number in a class.",
          "Small marks keep their after: hit area. Do not remove it to fix a layout.",
        ]}
      />
    </FoundationPage>
  )
}

export { SizePage }
