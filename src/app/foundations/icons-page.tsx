import type { ReactNode } from "react"
import { cn } from "cn"

import { CalendarIcon, CheckIcon, ClockIcon, DownloadIcon, MoreHorizontalIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"

import { IconBrowser } from "./icon-browser"
import { HeldTooltip, RowInMenu } from "./icons-demo"
import { iconsValues } from "./icons-values"
import { DoDont, FoundationPage, Lead, PageHead, Rules, Section, Stage } from "./page-parts"

// The Icons page (Batch 34, from Rui's frame): every icon in the set, the
// sizes in use, an icon beside text in a button, a row and a line, how an
// icon gets its name, then Do and don't and the rules. Every number is read
// at build time (icons-values.ts). The cobalt lines and outlines are
// annotation: the icon's box, and the centre line it sits on.

// A cobalt hairline through the middle of what it wraps: the line the icon
// and the words are centred on.
function CentreLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-flex", className)}>
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute -inset-x-1 top-1/2 h-px -translate-y-1/2 bg-cobalt/60" />
    </span>
  )
}

function WithText({ title, demo, text }: { title: string; demo: ReactNode; text: string }) {
  return (
    <Card className="min-w-0">
      <Stage className="h-22 px-4 py-0 max-md:px-4">{demo}</Stage>
      <div className="flex flex-col gap-2.5">
        <CardTitle>{title}</CardTitle>
        <p className="text-xs text-muted-foreground">{text}</p>
      </div>
    </Card>
  )
}

function Label({ demo, code, text }: { demo: ReactNode; code: string; text: string }) {
  return (
    <figure className="flex min-w-0 flex-col gap-5">
      <Stage className="h-40 flex-col gap-4">
        {demo}
        <code className="font-mono text-xs text-muted-foreground">{code}</code>
      </Stage>
      <Lead>{text}</Lead>
    </figure>
  )
}

// The Don't's icons, pasted in on purpose: a 24 grid download at a 2px
// stroke, and a filled glyph. Neither comes from the set.
function PastedDownload() {
  return (
    <svg data-icon="inline-start" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4">
      <path d="M12 3v12m-5-5 5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  )
}

function FilledMore() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-4">
      <circle cx="2.5" cy="8" r="1.75" />
      <circle cx="8" cy="8" r="1.75" />
      <circle cx="13.5" cy="8" r="1.75" />
    </svg>
  )
}

function IconsPage() {
  const values = iconsValues()
  const { names, references, grid, stroke, nonScaling, hidden, sizes, inButton, inRow, line } = values
  const count = names.length
  const defaultSize = sizes.find(({ px }) => px === inButton.icon)
  const rowSize = sizes.find(({ px }) => px === inRow.icon)

  return (
    <FoundationPage>
      <PageHead
        title="Icons"
        intro={`One set: ${grid}px grid, ${stroke}px stroke at every size. Two layers: details at 40% opacity, lifting on hover. One part fills on active controls.`}
        facts={[
          { label: "Icons", value: count },
          { label: "Grid", value: grid },
          { label: "Stroke", value: `${stroke}${nonScaling ? ", non-scaling" : ""}` },
        ]}
      />

      <Section title="Every icon">
        <IconBrowser
          names={names}
          references={references}
          note="Click to copy."
        />
      </Section>

      <Section
        title="Sizes"
        caption={`Stroke stays ${stroke}px at every size.`}
      >
        <ul className="grid divide-y divide-border overflow-hidden rounded-md border border-border md:grid-cols-5 md:divide-x md:divide-y-0">
          {sizes.map(({ className, px, job, uses }) => (
            <li key={className} className={cn("flex min-w-0 flex-col p-4", px === inButton.icon && "bg-muted")}>
              <span className="flex h-14 items-center">
                <CalendarIcon className={cn(className, "outline-1 outline-cobalt/50")} />
              </span>
              <span className="text-sm">{px}</span>
              <code className="mt-2 font-mono text-xs text-muted-foreground">{className}</code>
              <span className="mt-1.5 text-xs text-muted-foreground">{job}</span>
              <span className="mt-1.5 text-xs text-muted-foreground tabular-nums">
                {uses} explicit {uses === 1 ? "use" : "uses"}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="With text">
        <div className="grid gap-6 md:grid-cols-3">
          <WithText
            title="In a button"
            demo={
              <CentreLine>
                <Button variant="secondary">
                  <DownloadIcon data-icon="inline-start" />
                  Export
                </Button>
              </CentreLine>
            }
            text={`${inButton.icon}px icon, ${inButton.gap}px from the label, centred. The icon side pads ${inButton.iconSide}px, not ${inButton.padding}px.`}
          />
          <WithText
            title="In a row"
            demo={<RowInMenu />}
            text={`${inRow.icon}px icon, ${inRow.gap}px from the label, in ${inRow.colour}.`}
          />
          <WithText
            title="In a line of text"
            demo={
              <CentreLine>
                <span className="text-sm">
                  Meet at the tower at 8:45 <ClockIcon className="inline-block size-4 align-middle" /> see notes
                </span>
              </CentreLine>
            }
            text={`${inButton.icon}px in a ${line}px line, centred on the x-height, not the baseline.`}
          />
        </div>
      </Section>

      <Section title="Labels">
        <div className="grid gap-6 md:grid-cols-2">
          <Label
            demo={
              <HeldTooltip />
            }
            code={'<Button size="icon" aria-label="Delete booking">'}
            text="Icon buttons need an aria-label and a matching Tooltip."
          />
          <Label
            demo={
              <Badge variant="secondary">
                <CheckIcon data-icon="inline-start" />
                Paid
              </Badge>
            }
            code="aria-hidden on the svg"
            text={
              hidden
                ? "Beside a word, the icon is decorative and hidden from screen readers."
                : "Beside a word, the icon is decorative. Give it aria-hidden."
            }
          />
        </div>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-auto"
          doDemo={
            <div className="flex items-center gap-3">
              <Button variant="secondary">
                <DownloadIcon data-icon="inline-start" />
                Export
              </Button>
              <Button variant="ghost" size="icon" aria-label="More actions">
                <MoreHorizontalIcon />
              </Button>
            </div>
          }
          doText={`From the set: ${grid}px grid, ${stroke}px stroke, round ends, currentColor.`}
          dontDemo={
            <div className="flex items-center gap-3">
              <Button variant="secondary">
                <PastedDownload />
                Export
              </Button>
              <Button variant="ghost" size="icon" aria-label="More actions">
                <FilledMore />
              </Button>
            </div>
          }
          dontText="A pasted 24px icon at 2px stroke, and a filled glyph. Both too heavy."
        />
      </Section>

      <Rules
        items={[
          "Import from @/components/icons. If one is missing, add it to the set. Never paste an SVG.",
          `${defaultSize?.px ?? inButton.icon}px by default, ${rowSize?.px ?? inRow.icon}px in rows and small buttons. Other sizes need a reason.`,
          "A lone icon is a button with an aria-label and Tooltip. Beside a word, it is hidden from screen readers.",
          "Icons use currentColor. Colour the text, never the icon alone.",
        ]}
      />
    </FoundationPage>
  )
}

export { IconsPage }
