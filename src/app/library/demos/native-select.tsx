import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

import { Row } from "./row"

const modes = ["Beginner", "Improver", "Private"]

function ModeOptions() {
  return (
    <>
      <NativeSelectOption value="">Choose a lesson</NativeSelectOption>
      {modes.map((mode) => (
        <NativeSelectOption key={mode} value={mode}>
          {mode}
        </NativeSelectOption>
      ))}
    </>
  )
}

function NativeSelectDemo() {
  return (
    <>
      <Row label="With a label">
        <Field className="w-80">
          <FieldLabel htmlFor="native-select-mode">Lesson</FieldLabel>
          <NativeSelect id="native-select-mode" defaultValue="Beginner" className="w-full">
            <ModeOptions />
          </NativeSelect>
          <FieldDescription>Private lessons are one to one.</FieldDescription>
        </Field>
      </Row>
      <Row label="With groups">
        <NativeSelect aria-label="School" defaultValue="">
          <NativeSelectOption value="">Choose a school</NativeSelectOption>
          <NativeSelectOptGroup label="Near Lisbon">
            <NativeSelectOption value="ericeira">Ericeira</NativeSelectOption>
            <NativeSelectOption value="carcavelos">Carcavelos</NativeSelectOption>
            <NativeSelectOption value="caparica">Costa da Caparica</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Further out">
            <NativeSelectOption value="peniche">Peniche (Baleal)</NativeSelectOption>
            <NativeSelectOption value="nazare">Nazaré</NativeSelectOption>
            <NativeSelectOption value="sagres" disabled>
              Sagres
            </NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </Row>
      <Row label="Sizes">
        <NativeSelect size="sm" aria-label="Lesson, small" defaultValue="Beginner">
          <ModeOptions />
        </NativeSelect>
        <NativeSelect aria-label="Lesson, default" defaultValue="Beginner">
          <ModeOptions />
        </NativeSelect>
      </Row>
      <Row label="Disabled and invalid">
        <NativeSelect aria-label="Lesson, disabled" defaultValue="Beginner" disabled>
          <ModeOptions />
        </NativeSelect>
        <NativeSelect aria-label="Lesson, invalid" defaultValue="" aria-invalid="true">
          <ModeOptions />
        </NativeSelect>
      </Row>
    </>
  )
}

export { NativeSelectDemo }
