import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupCard, RadioGroupItem } from "@/components/ui/radio-group"

import { Row } from "./row"

const modes = ["Beginner", "Improver", "Private"]

const starts = [
  { value: "ericeira", name: "Ericeira", description: "Beach break at Foz do Lizandro" },
  { value: "baleal", name: "Peniche, Baleal", description: "Sheltered bay, any wind" },
  { value: "caparica", name: "Costa da Caparica", description: "Long sandy beach near Lisbon" },
]

function ModeItems({ prefix, invalid }: { prefix: string; invalid?: boolean }) {
  return modes.map((mode) => (
    <Field key={mode} orientation="horizontal" data-invalid={invalid || undefined}>
      <RadioGroupItem value={mode} id={`${prefix}-${mode}`} aria-invalid={invalid || undefined} />
      <FieldLabel htmlFor={`${prefix}-${mode}`} className="font-normal">
        {mode}
      </FieldLabel>
    </Field>
  ))
}

function RadioGroupDemo() {
  return (
    <>
      <Row label="Default">
        <RadioGroup defaultValue="Beginner" aria-label="Lesson" className="w-fit">
          <ModeItems prefix="radio-default" />
        </RadioGroup>
      </Row>
      <Row label="With a legend">
        <FieldSet className="w-80">
          <FieldLegend>Lesson</FieldLegend>
          <FieldDescription>Choose a lesson for Sat 5 Dec.</FieldDescription>
          <RadioGroup defaultValue="Improver">
            <ModeItems prefix="radio-legend" />
          </RadioGroup>
        </FieldSet>
      </Row>
      <Row label="With descriptions">
        <RadioGroup defaultValue="baleal" aria-label="School" className="w-80">
          {starts.map((start) => (
            <FieldLabel key={start.value} htmlFor={`radio-start-${start.value}`}>
              <Field orientation="horizontal">
                <FieldContent>
                  <div className="font-medium">{start.name}</div>
                  <FieldDescription>{start.description}</FieldDescription>
                </FieldContent>
                <RadioGroupItem value={start.value} id={`radio-start-${start.value}`} />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </Row>
      <Row label="Card" id="card">
        <RadioGroup defaultValue="refund" aria-label="Money back" className="w-78">
          <RadioGroupCard value="refund" title="Refund €120 to the card" description="Back in 3 to 5 days" />
          <RadioGroupCard value="credit" title="Keep €120 as credit" description="For any lesson until June" />
          <RadioGroupCard value="none" title="No refund" description="Inside 24 hours of the lesson" />
        </RadioGroup>
      </Row>
      <Row label="Disabled and invalid">
        <RadioGroup defaultValue="Beginner" aria-label="Lesson, disabled" disabled className="w-40">
          <ModeItems prefix="radio-disabled" />
        </RadioGroup>
        <FieldSet className="w-60">
          <FieldLegend>Lesson</FieldLegend>
          <FieldDescription>Choose a lesson to continue.</FieldDescription>
          <RadioGroup>
            <ModeItems prefix="radio-invalid" invalid />
          </RadioGroup>
        </FieldSet>
      </Row>
    </>
  )
}

export { RadioGroupDemo }
