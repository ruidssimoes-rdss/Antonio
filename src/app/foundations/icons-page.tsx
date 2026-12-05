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

function joinNames(names: string[]) {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
}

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
  const { names, kitCount, references, unused, grid, stroke, nonScaling, hidden, sizes, inButton, inRow, line, buttons } = values
  const count = names.length
  const short = (name: string) => name.replace(/Icon$/, "")
  const defaultSize = sizes.find(({ px }) => px === inButton.icon)
  const rowSize = sizes.find(({ px }) => px === inRow.icon)

  return (
    <FoundationPage>
      <PageHead
        title="Icons"
        intro={`One icon set, drawn on a ${grid} grid, strokes always ${stroke}px at any size. ${kitCount} come with the pieces in icons.tsx; the other ${count - kitCount} are the site's own. Each draws in two layers: the details sit at 40% at rest and lift on hover, and on an active control one part also fills. Import them by name, never paste an svg.`}
        facts={[
          { label: "Icons", value: count },
          { label: "Grid", value: grid },
          { label: "Stroke", value: `${stroke}${nonScaling ? ", non-scaling" : ""}` },
        ]}
      />

      <Section
        title="Every icon"
        caption={`Rendered from icons.tsx and site-icons.tsx, not redrawn. ${
          unused.length === 0
            ? "Every icon has a reference."
            : `${unused.length} ${unused.length === 1 ? "has" : "have"} no references: ${joinNames(unused.map(short))}.`
        }`}
      >
        <IconBrowser
          names={names}
          references={references}
          note="Click to copy the component. Numbers are references in src, imports included."
        />
      </Section>

      <Section
        title="Sizes"
        caption={`The stroke stays ${stroke}px as the icon grows: the Icon base's icon class sets vector-effect: non-scaling-stroke.`}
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
            text={`${inButton.icon} at ${inButton.gap} from the label, centred on the ${inButton.height} height. The side with the icon pads ${inButton.iconSide} instead of ${inButton.padding}.`}
          />
          <WithText
            title="In a row"
            demo={<RowInMenu />}
            text={`${inRow.icon} at ${inRow.gap} from the label, in ${inRow.colour}, so the words lead.`}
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
            text={`${inButton.icon} in a ${line} line box, centred on the x-height, never on the baseline.`}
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
            text={`An icon button names its action in aria-label, and a Tooltip shows the same words on hover and focus. ${buttons.named} of ${buttons.total} icon buttons in src carry a name.`}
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
                ? "Next to a word, the icon is decoration: the Icon base sets aria-hidden, so readers hear Paid once."
                : "Next to a word, the icon is decoration: give it aria-hidden, so readers hear Paid once."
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
          doText={`Icons from the set: ${grid} grid, ${stroke}px stroke, round ends, currentColor.`}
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
          dontText="A pasted 24 grid icon at 2px and a filled glyph. Both look heavier than every other icon on the page."
        />
      </Section>

      <Rules
        items={[
          "Import from @/components/icons. If an icon is missing, add it to the set; never paste an svg into a piece.",
          `${defaultSize?.px ?? inButton.icon} by default, ${rowSize?.px ?? inRow.icon} in rows and small buttons. Other sizes need a reason.`,
          "An icon on its own is a button with an aria-label and a Tooltip. An icon beside a word stays hidden from readers.",
          "Icons take currentColor. Colour them by their text, never on their own.",
        ]}
      />
    </FoundationPage>
  )
}

export { IconsPage }
