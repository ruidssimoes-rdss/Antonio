import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Row } from "./row"

const modes = ["Day", "Night", "Both"]

function SelectDemo() {
  return (
    <>
      <Row label="With a label">
        <Field className="w-80">
          <FieldLabel htmlFor="select-mode">Mode</FieldLabel>
          <Select defaultValue="Day">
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
        <Select defaultValue="Day">
          <SelectTrigger aria-label="Mode" className="w-80">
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
        <Select defaultValue="Day" disabled>
          <SelectTrigger aria-label="Mode, disabled" className="w-80">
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
