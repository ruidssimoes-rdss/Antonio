import type { ReactNode } from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { FocusRealPiece } from "./focus-demo"
import { focusValues } from "./focus-values"
import { Tag } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable, Stage } from "./page-parts"

// The Focus page (Batch 34, from Rui's frame): the Tab order of a real
// dialog, the three indicators from the Focus E block in globals.css, their
// contrast computed from the shipped values, how overlays hold focus, then
// Do and don't and the rules. Keyboard focus cannot be held on a still page:
// the indicators carry the outline Focus E draws, or a field's focus edge
// and halo, as local classes, as on the States page.

const keyboardOutline = "outline-(length:--size-focus) outline-offset-1 outline-ring outline-solid"
const rowOutline = "outline-(length:--size-focus) -outline-offset-(--size-focus) outline-ring outline-solid"
const fieldFocus = "border-ring ring-3"

// Two decimals, rounded down, as on the Colour page.
const ratio = (value: number) => (Math.floor(value * 100) / 100).toFixed(2)

function Indicator({ demo, title, text, code }: { demo: ReactNode; title: string; text: string; code: string }) {
  return (
    <Card className="min-w-0 gap-3">
      <Stage className="mb-2 h-18 px-6 py-0 max-md:px-6">{demo}</Stage>
      <h3 className="font-medium">{title}</h3>
      <p className="leading-5 text-muted-foreground">{text}</p>
      <code className="font-mono text-xs break-all text-muted-foreground">{code}</code>
    </Card>
  )
}

function ExportPair({ dont = false }: { dont?: boolean }) {
  const figure = (label: string, className?: string) => (
    <figure className="flex flex-col items-center gap-1.5">
      <Button variant="secondary" tabIndex={-1} className={className}>
        Export
      </Button>
      <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
    </figure>
  )
  return (
    <div className="flex gap-6">
      {figure("After a click", dont ? "border-cobalt ring-3 ring-cobalt/40" : undefined)}
      {figure("After Tab", dont ? undefined : keyboardOutline)}
    </div>
  )
}

function OverlayStage() {
  const note = "md:absolute"
  return (
    <div className="relative grid place-items-center gap-2 overflow-hidden rounded-md border border-border bg-background px-6 pt-28 pb-16">
      <div inert className="absolute inset-x-0 top-0 flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <span className="font-medium">Instructors</span>
          <Button variant="secondary">Invite</Button>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="h-2 w-3/5 rounded-full bg-track" />
          <div className="h-2 w-4/5 rounded-full bg-track" />
          <div className="h-2 w-3/5 rounded-full bg-track" />
        </div>
      </div>
      <div className="absolute inset-0 bg-scrim" />
      <Dialog>
        <div className="relative grid w-80 max-w-full gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10">
          <DialogTitle>Invite an instructor</DialogTitle>
          <Input aria-label="Email" defaultValue="tomas@" tabIndex={-1} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" tabIndex={-1}>
              Cancel
            </Button>
            <Button tabIndex={-1}>Send invite</Button>
          </div>
          <DialogDescription>Tab from the last control wraps to the first. Shift Tab wraps back.</DialogDescription>
        </div>
      </Dialog>
      <ol className="contents">
        <li className={cn(note, "md:top-20 md:left-1/2 md:-translate-x-1/2")}>
          <Tag>1 Opens: focus moves into the dialog</Tag>
        </li>
        <li className={cn(note, "md:top-1/2 md:right-10 md:-translate-y-1/2")}>
          <Tag>2 Tab stays inside</Tag>
        </li>
        <li className={cn(note, "md:top-7 md:right-28")}>
          <Tag>3 Esc or Cancel: focus returns to Invite</Tag>
        </li>
      </ol>
    </div>
  )
}

function FocusPage() {
  const values = focusValues()

  return (
    <FoundationPage>
      <PageHead
        title="Focus"
        intro="Keyboard only, never after a click. One outline for things you press, one darker edge for things you type in, and the order follows the page."
        facts={[
          { label: "Width", value: `${values.width}, --size-focus` },
          { label: "Offset", value: values.offset },
          { label: "Colour", value: "--ring" },
        ]}
      />

      <Section
        title="In a real piece"
        caption="A dialog with the Email field focused. Numbers are the Tab order, read from the DOM. Hover one."
      >
        <FocusRealPiece />
      </Section>

      <Section
        title="Three indicators"
        caption="From the Focus E block in globals.css. It sits outside any layer, so it wins over the stock ring utilities."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <Indicator
            demo={
              <div className="flex items-center gap-3">
                <Button variant="secondary" tabIndex={-1} className={keyboardOutline}>
                  Export
                </Button>
                <Checkbox aria-label="Selected" defaultChecked tabIndex={-1} className={keyboardOutline} />
                <Tabs defaultValue="week">
                  <TabsList aria-label="View">
                    <TabsTrigger value="week" tabIndex={-1} className={keyboardOutline}>
                      Week
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            }
            title="Outline"
            text={`${values.outlineFor}. ${values.width} solid ring, ${values.offset} away from the edge.`}
            code={values.outline}
          />
          <Indicator
            demo={<Input aria-label="Student name" defaultValue="Tomás Amaro" tabIndex={-1} className={cn("w-45", fieldFocus)} />}
            title="Field"
            text={`${values.fieldFor}. The edge darkens to ${values.edgeToken} and a soft ${values.haloWidth}px halo grows outside, on any focus, a click included.`}
            code={values.fieldCode}
          />
          <Indicator
            demo={
              <Table className="w-auto">
                <TableBody>
                  <TableRow tabIndex={-1} data-hover="" className={cn("border-b-0", rowOutline)}>
                    <TableCell>MR-2041</TableCell>
                    <TableCell>Tomás Amaro</TableCell>
                    <TableCell>€90.00</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            }
            title="Row"
            text="A clickable table row. The same outline, drawn inside so the table frame never clips it."
            code={values.rowOffset}
          />
        </div>
      </Section>

      <Section title="Contrast" caption="A focus indicator needs 3:1 against what is next to it.">
        <SpecTable
          columns={[
            { label: "Indicator" },
            { label: "Tokens", wide: true },
            { label: "Day" },
            { label: "Night" },
            { label: "WCAG 2.2, 1.4.11", align: "end" },
          ]}
        >
          {values.contrast.map(({ name, tokens, values: [day, night], decorative }) => {
            const passes = Math.min(day, night) >= 3
            return (
              <SpecRow key={name}>
                <SpecCell>
                  <span className="block w-48">{name}</span>
                </SpecCell>
                <SpecCell mono wide>
                  {tokens}
                </SpecCell>
                <SpecCell mono className={cn(decorative && "text-muted-foreground")}>
                  <span className="block w-16">{ratio(day)}</span>
                </SpecCell>
                <SpecCell mono className={cn(decorative && "text-muted-foreground")}>
                  <span className="block w-16">{ratio(night)}</span>
                </SpecCell>
                <SpecCell align="end" className="text-muted-foreground">
                  {decorative ? "Decorative, the edge carries it" : passes ? "Passes 3:1" : "Below 3:1"}
                </SpecCell>
              </SpecRow>
            )
          })}
        </SpecTable>
      </Section>

      <Section
        title="Overlays trap focus"
        caption="Dialog, Alert Dialog, Sheet and Drawer are modal: focus moves in, stays in, and goes back. App Shell's takeover does the same with its own trapTab."
      >
        <OverlayStage />
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto"
          doDemo={<ExportPair />}
          doText="focus-visible: the ring appears for the keyboard and stays away for the mouse."
          dontDemo={<ExportPair dont />}
          dontText="A cobalt glow on click, and outline: none with nothing in its place for the keyboard."
        />
      </Section>

      <Rules
        items={[
          "Use focus-visible, never focus. A click should not leave a ring behind.",
          "Never remove the outline without a replacement that reaches 3:1.",
          "Tab order is DOM order. Do not use a positive tabindex to fix a layout.",
          "An overlay takes focus on open, keeps it while open, and returns it to the trigger on close. A confirm puts it on Cancel.",
        ]}
      />
    </FoundationPage>
  )
}

export { FocusPage }
