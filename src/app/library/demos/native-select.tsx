import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

import { Row } from "./row"

const modes = ["Day", "Night", "Both"]

function ModeOptions() {
  return (
    <>
      <NativeSelectOption value="">Choose a mode</NativeSelectOption>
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
          <FieldLabel htmlFor="native-select-mode">Mode</FieldLabel>
          <NativeSelect id="native-select-mode" defaultValue="Day" className="w-full">
            <ModeOptions />
          </NativeSelect>
          <FieldDescription>Night follows the same tokens.</FieldDescription>
        </Field>
      </Row>
      <Row label="With groups">
        <NativeSelect aria-label="Piece" defaultValue="">
          <NativeSelectOption value="">Choose a piece</NativeSelectOption>
          <NativeSelectOptGroup label="Foundations">
            <NativeSelectOption value="colour">Colour</NativeSelectOption>
            <NativeSelectOption value="type">Type</NativeSelectOption>
            <NativeSelectOption value="spacing">Spacing</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Library">
            <NativeSelectOption value="button">Button</NativeSelectOption>
            <NativeSelectOption value="card">Card</NativeSelectOption>
            <NativeSelectOption value="select" disabled>
              Select
            </NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </Row>
      <Row label="Sizes">
        <NativeSelect size="sm" aria-label="Mode, small" defaultValue="Day">
          <ModeOptions />
        </NativeSelect>
        <NativeSelect aria-label="Mode, default" defaultValue="Day">
          <ModeOptions />
        </NativeSelect>
      </Row>
      <Row label="Disabled and invalid">
        <NativeSelect aria-label="Mode, disabled" defaultValue="Day" disabled>
          <ModeOptions />
        </NativeSelect>
        <NativeSelect aria-label="Mode, invalid" defaultValue="" aria-invalid="true">
          <ModeOptions />
        </NativeSelect>
      </Row>
    </>
  )
}

export { NativeSelectDemo }
