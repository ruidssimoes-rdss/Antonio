import type { ReactNode } from "react"
import { cn } from "cn"

import { Card, CardTitle } from "@/components/ui/card"

import { BookingMenu, ElevationRealPiece, GlassCompare, GlassTooltip } from "./elevation-demo"
import { elevationValues } from "./elevation-values"
import { CodeNotes, DoDont, FoundationPage, PageHead, Rules, Section, SpecCell, SpecRow, SpecTable, Stage } from "./page-parts"

// The Elevation page (Batch 34, from Rui's frame): the levels in a real
// piece, each level's look, the values, glass, then Do and don't, the notes
// and the rules. Every value, use count and claim is read at build time
// (elevation-values.ts).

function list(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`
}

const pieceNames: Record<string, string> = {
  "alert-dialog": "Alert Dialog",
  chart: "the chart tooltip",
  "image-compare": "Image Compare",
  "navigation-menu": "Navigation Menu",
  "slide-to-confirm": "Slide to Confirm",
  tabs: "the Tabs indicator",
}
const nameOf = (piece: string) =>
  pieceNames[piece] ?? piece.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")

function Level({ name, text, classes, uses, children, className }: { name: string; text: string; classes: string; uses: string; children: ReactNode; className?: string }) {
  return (
    <Card className="min-w-0">
      <Stage className={cn("relative h-30 overflow-hidden px-4 py-0 max-md:px-4", className)}>{children}</Stage>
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
  const { rows, blur, inkSteps, mainInk, exceptions, deeper, surfaceLighter, levels, overlayFiles, glass, notes } = values
  const tooltipBlack = notes.blackStock.includes("tooltip")

  // In the code: each note is kept only while the code bears it out.
  const order = ["shadow-lg", "shadow-xl", "shadow-md", "shadow-sm", "shadow-2xs", "shadow-xs", "shadow-2xl"]
  const byShadow = order
    .map((shadow) => ({
      shadow,
      pieces: [...notes.stock.entries()].filter(([, shadows]) => shadows.includes(shadow)).map(([piece]) => nameOf(piece)),
    }))
    .filter(({ pieces }) => pieces.length > 0)
  const thumbOrder = ["slider", "slide-to-confirm", "image-compare"]
  const overlayOrder = ["dialog", "alert-dialog", "sheet", "drawer"]
  const overlays = [...overlayFiles].sort((a, b) => overlayOrder.indexOf(a) - overlayOrder.indexOf(b)).map(nameOf)
  const thumbs = [...notes.thumbPieces].sort((a, b) => thumbOrder.indexOf(a) - thumbOrder.indexOf(b)).map(nameOf)
  const codeNotes = [
    byShadow.length > 0 &&
      `Stock shadows sit where paper is meant: ${byShadow
        .map(({ shadow, pieces }, index) => `${list(pieces)}${index === 0 ? " use" : ""} ${shadow}`)
        .join(", ")}.`,
    values.scrimSame &&
      `--scrim is ${values.scrimAlpha}% in Night too. On ${values.nightBackground} it barely dims the page, so a Night overlay reads by its surface alone.`,
    notes.dialogRingNoShadow &&
      notes.sheetHasStock &&
      "Dialog uses a ring and no shadow; Sheet uses a stock shadow. The two overlays look different for no reason.",
    thumbs.length > 0 &&
      `The thumb shadow is on ${list(thumbs)} thumbs.${notes.switchThumbShadow ? "" : " The Switch thumb, the other thumb, has none."}`,
  ].filter((note): note is string => typeof note === "string")

  const inkCaption = `Shadows are drawn in antonio ${mainInk}, never black${
    exceptions.length > 0 ? ` (the ${list(exceptions)})` : ""
  }.${deeper && surfaceLighter ? " In Night they deepen and the surface itself gets a step lighter." : ""}`

  return (
    <FoundationPage>
      <PageHead
        title="Elevation"
        intro="Flat by default. Paper for things that float, a scrim for things that stop the page, and glass for the one surface that should not hide what is under it."
        facts={[
          { label: "Levels", value: "Flat, Paper, Overlay" },
          { label: "Shadow", value: "--paper-shadow" },
          { label: "Ink", value: `antonio ${inkSteps.join(", ")}` },
        ]}
      />

      <Section title="In a real piece" caption="A card with its menu open and a tooltip. Hover a level.">
        <ElevationRealPiece
          lead={`Four surfaces, one shadow each at most. ${
            tooltipBlack ? "Only the Tooltip's stock shadow-2xs, in Day, is black." : "Nothing is pure black."
          }`}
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
            text="Cards, stat cards, tables. Sits on the page, so it gets an edge and nothing else."
            classes={levels.flat.classes}
            uses={`${levels.flat.uses} uses of the ring`}
          >
            <Card className="h-18 w-30" />
          </Level>
          <Level
            name="Paper"
            text="Menus, selects, popovers, the combobox list. Floats over the page while you pick."
            classes={levels.paper.classes}
            uses={`${levels.paper.uses} uses of shadow-paper`}
          >
            <div className="h-18 w-30 rounded-xl border border-popover-border bg-popover shadow-paper" />
          </Level>
          <Level
            name="Overlay"
            text={`${overlays.join(", ")}. The page goes behind a scrim and focus is trapped.`}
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
              <SpecCell mono wide className={cn("w-1/2", night.unchanged && token === "--scrim" ? "text-destructive-ink" : "text-muted-foreground")}>
                {night.unchanged && token === "--scrim" ? `${day}, unchanged` : night.text}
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
            text={`Border at ${glass.tooltipBorder}%.${glass.beakMixed ? " The beak is mixed solid so it reads as one piece." : ""}`}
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
          doText="One paper shadow on the one thing that floats. The card under it stays flat."
          dontDemo={
            <Card className="w-70 max-w-full shadow-2xl">
              <CardTitle>Private lesson, Ericeira</CardTitle>
              <div className="rounded-md bg-muted p-3 shadow-md">Sat 5 Dec, €90.00</div>
            </Card>
          }
          dontText="A big black shadow on a card that does not move, with a filled box inside it. It floats over nothing."
        />
      </Section>

      {codeNotes.length > 0 && <CodeNotes items={codeNotes} />}

      <Rules
        items={[
          "Flat is the default. A surface earns a shadow only if it floats over other content.",
          "Use --paper-shadow for anything that floats. Never a stock shadow utility.",
          "An overlay dims the page with --scrim and traps focus. It does not add a second shadow.",
          "Glass is for small, short-lived surfaces, like a tooltip. Never a card or a panel.",
        ]}
      />
    </FoundationPage>
  )
}

export { ElevationPage }
