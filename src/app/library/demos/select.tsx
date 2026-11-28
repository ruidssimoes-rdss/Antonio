import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Row } from "./row"

const modes = ["Ericeira", "Peniche, Baleal", "Costa da Caparica", "Carcavelos", "Nazaré", "Sagres"]

function SelectDemo() {
  return (
    <>
      <Row label="With a label">
        <Field className="w-80">
          <FieldLabel htmlFor="select-mode">School</FieldLabel>
          <Select defaultValue="Ericeira">
            <SelectTrigger id="select-mode" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {modes.map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {mode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </Row>
      <Row label="Plain and disabled">
        <Select defaultValue="Ericeira">
          <SelectTrigger aria-label="School" className="w-80">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {modes.map((mode) => (
              <SelectItem key={mode} value={mode}>
                {mode}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select defaultValue="Ericeira" disabled>
          <SelectTrigger aria-label="School, disabled" className="w-80">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {modes.map((mode) => (
              <SelectItem key={mode} value={mode}>
                {mode}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Row>
    </>
  )
}

export { SelectDemo }
