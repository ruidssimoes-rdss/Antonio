import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Row } from "./row"

function InputDemo() {
  return (
    <>
      <Row label="Default">
        <Input aria-label="Token name" placeholder="neutral/control-hover" className="w-80" />
        <Input aria-label="Token value" defaultValue="#E1E1E1" className="w-80" />
      </Row>
      <Row label="With a label">
        <Field className="w-80">
          <FieldLabel htmlFor="input-piece">Piece</FieldLabel>
          <Input id="input-piece" placeholder="Button" />
          <FieldDescription>The name shown in the Library.</FieldDescription>
        </Field>
      </Row>
      <Row label="Types">
        <Input aria-label="Search the Library" type="search" placeholder="Search the Library" className="w-80" />
        <Input aria-label="Tag date" type="date" className="w-80" />
        <Input aria-label="Release notes file" type="file" className="w-80" />
      </Row>
      <Row label="With a button">
        <div className="flex w-80 gap-2">
          <Input aria-label="Release tag" placeholder="Release 1.0" />
          <Button>Tag</Button>
        </div>
      </Row>
      <Row label="Disabled">
        <Input aria-label="Token name, disabled" defaultValue="neutral/control-hover" className="w-80" disabled />
      </Row>
      <Row label="Invalid">
        <Input aria-label="Token value, invalid" defaultValue="#E1E1E" aria-invalid="true" className="w-80" />
      </Row>
    </>
  )
}

export { InputDemo }
