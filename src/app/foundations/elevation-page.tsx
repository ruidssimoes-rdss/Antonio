import type { ReactNode } from "react"
import { cn } from "cn"

import { Card, CardTitle } from "@/components/ui/card"

import { BookingMenu, ElevationRealPiece, GlassCompare, GlassTooltip } from "./elevation-demo"
import { elevationValues } from "./elevation-values"
import { DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable, Stage } from "./page-parts"

// The Elevation page (Batch 34, from Rui's frame): the levels in a real
// piece, each level's look, the values, glass, then Do and don't, the notes
// and the rules. Every value, use count and claim is read at build time
// (elevation-values.ts).

const pieceNames: Record<string, string> = {
  "alert-dialog": "Alert Dialog",
  chart: "the chart tooltip",
  "image-compare": "Image Compare",
  "navigation-menu": "Navigation Menu",
  tabs: "the Tabs indicator",
}
const nameOf = (piece: string) =>
  pieceNames[piece] ?? piece.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")

function Level({ name, text, classes, uses, children, className }: { name: string; text: string; classes: string; uses: string; children: ReactNode; className?: string }) {
  return (
    <Card className="min-w-0">
      <Stage className={cn("relative h-30 overflow-hidden", className)}>{children}</Stage>
      <div className="flex flex-col gap-3">
        <CardTitle>{name}</CardTitle>
        <p className="text-xs text-muted-foreground">{text}</p>
        <code className="font-mono text-xs text-muted-foreground">{classes}</code>
        <p className="text-xs text-muted-foreground tabular-nums">{uses}</p>
      </div>
    </Card>
  )
}

function Glass({ demo, name, piece, classes, text, className }: { demo: ReactNode; name: string; piece: string; classes: string; text: string; className?: string }) {
  return (
    <figure className="flex min-w-0 flex-col gap-5">
      <Stage className={className}>{demo}</Stage>
      <figcaption className="flex flex-col gap-1 text-sm leading-5 text-muted-foreground">
        <span>
          <span className="font-medium text-foreground">{name}</span>, {piece}:
        </span>
        <code className="font-mono text-xs">{classes}</code>
        <span>{text}</span>
      </figcaption>
    </figure>
  )
}

function ElevationPage() {
  const values = elevationValues()
  const { rows, blur, inkSteps, deeper, surfaceLighter, levels, overlayFiles, glass } = values

  const overlayOrder = ["dialog", "alert-dialog", "sheet", "drawer"]
  const overlays = [...overlayFiles].sort((a, b) => overlayOrder.indexOf(a) - overlayOrder.indexOf(b)).map(nameOf)

  const inkCaption = `Shadows use neutral grey, never pure black.${deeper && surfaceLighter ? " In Night they deepen and surfaces go one step lighter." : ""}`

  return (
    <FoundationPage>
      <PageHead
        title="Surfaces"
        intro="Four surfaces. Flat by default, Paper for floating surfaces, Overlay for modals over a scrim, Glass for tooltips."
        facts={[
          { label: "Surfaces", value: "Flat, Paper, Overlay, Glass" },
          { label: "Shadow", value: "--paper-shadow" },
          { label: "Ink", value: `antonio ${inkSteps.join(", ")}` },
        ]}
      />

      <Section title="In a real piece">
        <ElevationRealPiece
          lead="Three of the four in one piece, and the thumb shadow. One shadow each at most."
          levels={[
            { mark: "flat", name: "Flat", note: `Card: a 10% ring, ${levels.flat.shadow ? "and a shadow" : "no shadow"}` },
            { mark: "paper", name: "Paper", note: "Menu: popover, its border, paper shadow" },
            { mark: "glass", name: "Glass", note: `Tooltip: ${glass.tooltipFill}% fill, ${blur} blur, grain` },
            { mark: "thumb", name: "Thumb", note: "Slider thumb: thumb shadow" },
          ]}
        />
      </Section>

      <Section title="Levels">
        <div className="grid gap-6 md:grid-cols-3">
          <Level
            name="Flat"
            text="Cards, stat cards, tables. An edge, no shadow."
            classes={levels.flat.classes}
            uses={`${levels.flat.uses} uses of the ring`}
          >
            <Card className="h-18 w-30" />
          </Level>
          <Level
            name="Paper"
            text="Menus, selects, popovers, combobox lists."
            classes={levels.paper.classes}
            uses={`${levels.paper.uses} uses of shadow-paper`}
          >
            <div className="h-18 w-30 rounded-xl border border-popover-border bg-popover shadow-paper" />
          </Level>
          <Level
            name="Overlay"
            text={`${overlays.join(", ")}. Scrim behind, focus trapped.`}
            classes={levels.overlay.classes}
            uses={`${levels.overlay.uses} uses of bg-scrim`}
          >
            <span aria-hidden="true" className="absolute inset-0 bg-scrim" />
            <div className="relative h-18 w-30 rounded-xl bg-popover ring-1 ring-foreground/10" />
          </Level>
        </div>
      </Section>

      <Section title="Values" caption={inkCaption}>
        <SpecTable
          columns={[{ label: "Token" }, { label: "Day" }, { label: "Night" }, { label: "Uses", align: "end" }]}
        >
          {rows.map(({ token, day, night, uses }) => (
            <SpecRow key={token}>
              <SpecCell mono>{token}</SpecCell>
              <SpecCell mono wide className="w-1/2 text-muted-foreground">
                {day}
              </SpecCell>
              <SpecCell mono wide className="w-1/2 text-muted-foreground">
                {night.text}
              </SpecCell>
              <SpecCell align="end">{uses}</SpecCell>
            </SpecRow>
          ))}
        </SpecTable>
      </Section>

      <Section title="Glass">
        <div className="grid gap-6 md:grid-cols-2">
          <Glass
            demo={<GlassTooltip />}
            name="Glass"
            piece="the Tooltip"
            classes={glass.tooltipClasses}
            text={`Border at ${glass.tooltipBorder}%.`}
            className="h-45 pt-14 pb-6"
          />
          <Glass
            demo={<GlassCompare />}
            name="Labels on an image"
            piece="Image Compare"
            classes={glass.compareClasses}
            text={glass.compareThumb ? "The thumb takes the thumb shadow." : "The thumb has no shadow."}
            className="h-51"
          />
        </div>
      </Section>

      <Section title="Do and don't">
        <DoDont
          stageClassName="h-50"
          doDemo={<BookingMenu short />}
          doText="One paper shadow on what floats. The card below stays flat."
          dontDemo={
            <Card className="w-70 max-w-full shadow-2xl">
              <CardTitle>Private lesson, Ericeira</CardTitle>
              <div className="rounded-md bg-muted p-3 shadow-md">Sat 5 Dec, €90.00</div>
            </Card>
          }
          dontText="A heavy black shadow on a static card, with a filled box inside."
        />
      </Section>


      <Rules
        items={[
          "Flat by default. A shadow only if the surface floats over content.",
          "--paper-shadow for anything that floats. Never a stock shadow utility.",
          "Overlays dim the page with --scrim and trap focus. No second shadow.",
          "Glass for small, short-lived surfaces like tooltips. Never cards or panels.",
        ]}
      />
    </FoundationPage>
  )
}

export { ElevationPage }
