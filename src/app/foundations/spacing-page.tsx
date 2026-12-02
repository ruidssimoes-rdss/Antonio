import { MarkScope } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section } from "./page-parts"
import { PairDemo, RealPiece, Rhythm, SpacingScale } from "./spacing-demo"
import { offScaleUses, rhythmRows, spacingBase, spacingSteps } from "./spacing-values"

// The Spacing page (Batch 34, from Rui's frame): the scale with each step's
// job and uses, a Notifications card with every gap measured from the page,
// the vertical rhythm of a settings page, do and don't, rules. The base,
// the px and the uses come from Tailwind's theme and src at build time.

function SpacingPage() {
  const base = spacingBase()
  const steps = spacingSteps()
  const rows = rhythmRows()
  const descending = rows.every((row, index) => index === 0 || row.px < rows[index - 1].px)
  const legend = rows.find((row) => row.job === "Legend to its fields")
  const px = (step: string) => Number(step) * base
  // The Don't card: a 4 wrapper inside the 5 card, gaps of 3.5 and 4.5.
  const stacked = px("5") + px("4")
  const stackedUses = offScaleUses(String(stacked / base))

  return (
    <FoundationPage>
      <PageHead
        title="Spacing"
        intro={`A short scale on a ${base}px base. Every step has a job, so gaps repeat and pages line up without measuring.`}
        facts={[
          { label: "Base", value: `${base}px` },
          { label: "Steps", value: String(steps.length) },
          { label: "Class", value: `gap-2 is ${px("2")}px` },
        ]}
      />

      <MarkScope className="flex flex-col gap-10">
        <Section title="Scale" caption="Hover a step to see where it lives. Click to copy.">
          <SpacingScale steps={steps} base={base} />
        </Section>

        <Section
          title="In a real piece"
          caption="Card, Field, Input, Switch and Button, as shipped. The redlines are measured from the page, not drawn."
        >
          <RealPiece steps={steps} base={base} />
        </Section>

        <Section
          title="Vertical rhythm"
          caption={
            descending
              ? "Each level down the page takes a smaller step, so nesting reads without dividers."
              : `Each level down the page takes a smaller step, so nesting reads without dividers. The legend's ${legend?.px} breaks it.`
          }
        >
          <Rhythm rows={rows} base={base} />
        </Section>
      </MarkScope>

      <Section title="Do and don't" caption="Off scale values and padding stacked on padding are the two ways gaps drift.">
        <DoDont
          doDemo={<PairDemo />}
          doText={`Steps from the scale: ${px("5")} inside the card, ${px("3")} between fields, ${px("2")} from label to control.`}
          dontDemo={<PairDemo wrong />}
          dontText={`${px("3.5")} and ${px("4.5")} are off the scale, and a padded wrapper inside a padded card makes ${stacked}, ${
            stackedUses === 0
              ? "which nothing else uses"
              : `which only ${stackedUses} other ${stackedUses === 1 ? "place uses" : "places use"}`
          }.`}
        />
      </Section>

      <Rules
        items={[
          "Use a step, never a value between steps. If nothing fits, the layout is asking for a different step, not a new one.",
          "Space comes from the parent. Use gap on the container, not margins on the children.",
          "Pad once. A card's padding is the only inset; what sits inside it adds none.",
          "Related things sit closer than unrelated things. When in doubt, go one step down inside and one step up outside.",
        ]}
      />
    </FoundationPage>
  )
}

export { SpacingPage }
