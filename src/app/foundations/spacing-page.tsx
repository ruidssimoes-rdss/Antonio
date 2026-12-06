import { MarkScope } from "./page-marks"
import { DoDont, FoundationPage, PageHead, Rules, Section } from "./page-parts"
import { PairDemo, RealPiece, Rhythm, SpacingScale } from "./spacing-demo"
import { rhythmRows, spacingBase, spacingSteps } from "./spacing-values"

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

  return (
    <FoundationPage>
      <PageHead
        title="Spacing"
        intro={`${base}px base. Every step has a job.`}
        facts={[
          { label: "Base", value: `${base}px` },
          { label: "Steps", value: String(steps.length) },
          { label: "Class", value: `gap-2 is ${px("2")}px` },
        ]}
      />

      <MarkScope className="flex flex-col gap-10">
        <Section title="Scale" caption="Click to copy.">
          <SpacingScale steps={steps} base={base} />
        </Section>

        <Section title="In a real piece">
          <RealPiece steps={steps} base={base} />
        </Section>

        <Section
          title="Vertical rhythm"
          caption={
            descending
              ? "Each nested level takes a smaller step. No dividers needed."
              : `Each nested level takes a smaller step. No dividers needed. The legend's ${legend?.px}px breaks it.`
          }
        >
          <Rhythm rows={rows} base={base} />
        </Section>
      </MarkScope>

      <Section title="Do and don't">
        <DoDont
          doDemo={<PairDemo />}
          doText={`On scale: ${px("5")}px card padding, ${px("3")}px between fields, ${px("2")}px label to control.`}
          dontDemo={<PairDemo wrong />}
          dontText={`${px("3.5")}px and ${px("4.5")}px are off scale. A padded wrapper in a padded card makes ${stacked}px.`}
        />
      </Section>

      <Rules
        items={[
          "Use a scale step, never a value between. If nothing fits, pick a different step, not a new one.",
          "Space comes from the parent. gap on the container, no margins on children.",
          "Pad once. Content inside a card adds no padding.",
          "Related items sit closer. When in doubt, one step down inside, one step up outside.",
        ]}
      />
    </FoundationPage>
  )
}

export { SpacingPage }
