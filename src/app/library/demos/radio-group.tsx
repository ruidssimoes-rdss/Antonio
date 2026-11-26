import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { Row } from "./row"

const modes = ["Day", "Night", "Both"]

const starts = [
  { value: "foundations", name: "Foundations", description: "Tokens, type and spacing" },
  { value: "library", name: "Library", description: "All 63 pieces" },
  { value: "release", name: "Release 1.0", description: "Tag due Fri 4 Dec" },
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
        <RadioGroup defaultValue="Day" aria-label="Mode" className="w-fit">
          <ModeItems prefix="radio-default" />
        </RadioGroup>
      </Row>
      <Row label="With a legend">
        <FieldSet className="w-80">
          <FieldLegend>Mode</FieldLegend>
          <FieldDescription>Choose how the Library opens.</FieldDescription>
          <RadioGroup defaultValue="Night">
            <ModeItems prefix="radio-legend" />
          </RadioGroup>
        </FieldSet>
      </Row>
      <Row label="With descriptions">
        <RadioGroup defaultValue="library" aria-label="Start from" className="w-80">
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
      <Row label="Disabled and invalid">
        <RadioGroup defaultValue="Day" aria-label="Mode, disabled" disabled className="w-40">
          <ModeItems prefix="radio-disabled" />
        </RadioGroup>
        <FieldSet className="w-60">
          <FieldLegend>Mode</FieldLegend>
          <FieldDescription>Choose a mode to continue.</FieldDescription>
          <RadioGroup>
            <ModeItems prefix="radio-invalid" invalid />
          </RadioGroup>
        </FieldSet>
      </Row>
    </>
  )
}

export { RadioGroupDemo }
