import type { ReactNode } from "react"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Text } from "@/components/ui/text"

import { ActionMenu, NestMenu, NestMenubar, ViewMenu } from "./corners-menu"
import { menubarNesting, piecePadding, radiusClamps, radiusFacts, radiusRows, twoXlPlaces } from "./corners-values"
import { MarkScope, Measure, type Reading } from "./page-marks"
import { CodeNotes, DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable, Stage } from "./page-parts"
import { theme } from "./theme"
import { CopyClass } from "./type-copy"

// The Corners page (Batch 34, from Rui's frame): a menu, a field row and a
// card with every corner read from the page; every radius in the code with
// its uses; nesting; do and don't; findings in the code; rules. Values come
// from globals.css, paddings from the pieces and uses from src, at build
// time.

// The corner drawing in the table: a top left corner at the step. Literal
// classes, so Tailwind sees them.
const cornerClass: Record<string, string> = {
  xs: "rounded-tl-xs",
  sm: "rounded-tl-sm",
  thumb: "rounded-tl-thumb",
  md: "rounded-tl-md",
  lg: "rounded-tl-lg",
  panel: "rounded-tl-panel",
  xl: "rounded-tl-xl",
  "2xl": "rounded-tl-2xl",
  "3xl": "rounded-tl-3xl",
  "4xl": "rounded-tl-4xl",
  full: "rounded-tl-full",
}

const realParts = ["row", "menu", "input", "button", "checkbox", "kbd", "switch", "radio", "badge", "avatar", "card"]

function RealPiece() {
  const readings: Reading[] = realParts.map((part) => ({ of: `[data-corner="${part}"]`, read: "radius", place: "corner", byValue: true }))
  return (
    <Measure readings={readings}>
      <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
        <ViewMenu />
        <div className="flex flex-col items-start gap-8">
          <div className="flex items-center gap-3">
            <Input aria-label="Guest name" placeholder="Guest name" data-corner="input" className="w-50" />
            <Button data-corner="button">Add guest</Button>
          </div>
          <div className="flex items-center gap-10">
            <Checkbox defaultChecked aria-label="Paid" data-corner="checkbox" />
            <Kbd data-corner="kbd">⌘K</Kbd>
            <Switch defaultChecked aria-label="Instructor view" data-corner="switch" />
            <RadioGroup defaultValue="one" aria-label="Lesson" className="w-fit">
              <RadioGroupItem value="one" aria-label="Morning" data-corner="radio" />
            </RadioGroup>
            <Badge look="status" tone="success" data-corner="badge">
              Paid
            </Badge>
            <Avatar data-corner="avatar">
              <AvatarFallback>TA</AvatarFallback>
            </Avatar>
          </div>
          <Card data-corner="card" className="w-70">
            <CardHeader>
              <CardTitle className="font-normal">Casa do Rio</CardTitle>
              <CardDescription>3 nights, € 420</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </Measure>
  )
}

function NestFigure({ demo, lead, text }: { demo: ReactNode; lead: string; text: string }) {
  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <Stage className="h-45 px-4">{demo}</Stage>
      <figcaption>
        <Text variant="reading">
          <span className="font-medium text-foreground">{lead}</span> {text}
        </Text>
      </figcaption>
    </figure>
  )
}

function Nesting() {
  const { radius } = theme()
  const pad = piecePadding()
  const outer = radius["radius-xl"]
  const inner = radius["radius-md"]
  const bar = menubarNesting()
  const barSum = bar.inner + bar.pad
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <NestFigure
        demo={
          <Measure
            className="pt-6 pr-14 pl-10"
            readings={[
              { of: '[data-corner="nest-bar"]', read: "radius", place: "corner", label: "outer" },
              { of: '[data-corner="nest-trigger"]', read: "radius", place: "bottom", label: "inner" },
            ]}
            gaps={[{ from: '[data-corner="nest-bar"]', fromEdge: "start", to: '[data-corner="nest-trigger"]', axis: "x", side: "start", offset: 12, label: "padding", insideFrom: true }]}
          >
            <NestMenubar />
          </Measure>
        }
        lead={`${bar.outer} outside, ${bar.inner} inside, ${bar.pad} between.`}
        text={`Menubar, ${bar.barClass} ${bar.padClass} around ${bar.triggerClass} triggers: the closest real piece to a tight nest. ${
          barSum === bar.outer ? `${bar.outer} = ${bar.inner} + ${bar.pad}.` : `${bar.inner} + ${bar.pad} is ${barSum}, ${Math.abs(barSum - bar.outer)} off the outer ${bar.outer}.`
        }`}
      />
      <NestFigure
        demo={
          <Measure
            className="pr-14 pl-10"
            readings={[
              { of: '[data-corner="nest-paper"]', read: "radius", place: "corner", label: "outer" },
              { of: '[data-corner="nest-row"]', read: "radius", place: "end", label: "inner" },
            ]}
            gaps={[{ from: '[data-corner="nest-paper"]', fromEdge: "start", to: '[data-corner="nest-row"]', axis: "x", offset: 12, label: "padding", insideFrom: true }]}
          >
            <NestMenu />
          </Measure>
        }
        lead={`${outer} = ${inner} + ${pad.menu}.`}
        text={`Menu, rounded-xl ${pad.menuClass}, around a rounded-md row. The two curves run parallel.`}
      />
      <NestFigure
        demo={<NestMenu rowClassName="rounded-xl" />}
        lead={`${outer} inside ${outer}.`}
        text="The inner curve is too round for the gap, so the corner pinches."
      />
      <NestFigure
        demo={
          <Card className="w-55">
            <Input aria-label="Guest name" placeholder="Guest name" />
          </Card>
        }
        lead="Past 8, it stops mattering."
        text={`A card's ${pad.cardClass} is wide enough that a ${inner} field inside it reads on its own.`}
      />
    </div>
  )
}

const listWords = (values: string[]) => (values.length < 2 ? values.join("") : `${values.slice(0, -1).join(", ")} and ${values.at(-1)}`)

function CornersPage() {
  const { radius } = theme()
  const mark = radius["radius-sm"]
  const control = radius["radius-md"]
  const container = radius["radius-xl"]
  const facts = radiusFacts()
  const clamps = radiusClamps()
  const table = radiusRows()
  const unused = table.filter((row) => row.unused).map((row) => row.token)
  const twoXl = twoXlPlaces()
  const pad = piecePadding()
  // b: md, lg, panel, xl and 4xl, in the frame's order (the theme's, panel last).
  const followOrder = table.map((row) => row.name).filter((name) => facts.follows.includes(name))

  return (
    <FoundationPage>
      <PageHead
        title="Corners"
        intro={`Three radii do the work: ${mark} for marks, ${control} for controls and rows, ${container} for anything that holds them. When one sits close inside another, the outer corner is the inner corner plus the padding.`}
        facts={[
          { label: "Working", value: `${mark}, ${control}, ${container}` },
          { label: "Tokens", value: `${facts.count} plus full` },
          { label: "Nesting", value: "outer = inner + pad" },
        ]}
      />

      <MarkScope>
        <Section title="In a real piece" caption="A menu, a field row and a card, as shipped. The tags are read from the computed corner. Hover one.">
          <Stage className="py-12">
            <RealPiece />
          </Stage>
        </Section>
      </MarkScope>

      <Section title="Every radius in the code" caption="From globals.css. Uses count rounded classes in src/components and src/app. Click a token to copy.">
        <SpecTable
          columns={[
            { label: <span className="sr-only">Corner</span> },
            { label: "Token" },
            { label: "px" },
            { label: "Where", wide: true },
            { label: "Note" },
            { label: "Uses", align: "end" },
          ]}
        >
          {table.map(({ name, token, px, where, note, unused: none, uses }) => (
            <SpecRow key={name}>
              <SpecCell className="py-2">
                <span aria-hidden="true" className={cn("block size-7 border-t border-l border-muted-foreground", cornerClass[name])} />
              </SpecCell>
              <SpecCell>
                <span className="block w-36">
                  <CopyClass value={token} />
                </span>
              </SpecCell>
              <SpecCell mono className="tabular-nums">
                <span className="block w-16">{px}</span>
              </SpecCell>
              <SpecCell wide className="text-muted-foreground">
                {where}
              </SpecCell>
              <SpecCell className={none ? "text-destructive-ink" : "text-muted-foreground"}>
                <span className="block w-52">{note}</span>
              </SpecCell>
              <SpecCell mono align="end" className="text-muted-foreground">
                {uses}
              </SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Nesting" caption="The rule only bites when the gap is small, as in menus, segmented controls and grouped buttons.">
        <Nesting />
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-42"
          doDemo={<ActionMenu />}
          doText={`A ${container} menu with ${pad.menu} padding and ${control} rows. Hover and selection marks fit the menu's curve.`}
          dontDemo={<ActionMenu wrong />}
          dontText={`A ${mark} menu with pill rows. The inside is rounder than the outside, and full is for avatars and dots.`}
        />
      </Section>

      <CodeNotes
        items={[
          `${listWords(facts.readsRadius.map((name) => `--radius-${name}`))} all read --radius. Button and Input (rounded-lg) and rows (rounded-md) are still one corner under two names.`,
          `--radius: ${facts.source} is the one source. Change it and ${listWords(followOrder)} follow.`,
          `Small controls clamp with rounded-[min(var(--radius-md),${clamps.caps[0]}px)] and ${listWords(clamps.caps.slice(1).map((cap) => `${cap}px`))}, ${clamps.places} places: Button xs and sm, Toggle, Toggle Group, Select, Native Select and the header tabs. ${clamps.resolved.length === 1 ? `${clamps.caps.length === 2 ? "Both" : "All"} resolve to ${clamps.resolved[0]}, so the clamp does nothing today.` : `They resolve to ${listWords(clamps.resolved.map(String))}.`}`,
          `${listWords(unused)} ${unused.length === 1 ? "has" : "have"} no uses. 2xl appears only in ${twoXl.every((path) => path.includes("library/miniatures")) ? "the Library miniatures" : listWords(twoXl)}.`,
        ]}
      />

      <Rules
        items={[
          `Pick by job: ${mark} for a mark, ${control} for a control or a row, ${container} for a container.`,
          `Close nesting adds up: outer equals inner plus padding. A ${pad.menu} padded menu around ${control} rows is ${container}.`,
          "Full is for things that are round by nature: avatars, radios, dots, tracks. Never a button.",
          `Do not add a radius. If ${mark}, ${control} and ${container} do not fit, the piece is in the wrong family.`,
        ]}
      />
    </FoundationPage>
  )
}

export { CornersPage }
