import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Row } from "./row"

function FieldDemo() {
  return (
    <>
      <Row label="With a label">
        <Field className="w-80">
          <FieldLabel htmlFor="field-name">Name</FieldLabel>
          <Input id="field-name" defaultValue="neutral/control-hover" />
          <FieldDescription>Lowercase, with slashes for groups.</FieldDescription>
        </Field>
        <Field className="w-80" data-disabled>
          <FieldLabel htmlFor="field-disabled">Name</FieldLabel>
          <Input id="field-disabled" defaultValue="neutral/control-hover" disabled />
        </Field>
      </Row>
      <Row label="Error">
        <Field className="w-80" data-invalid>
          <FieldLabel htmlFor="field-error">Name</FieldLabel>
          <Input id="field-error" defaultValue="neutral/control hover" aria-invalid="true" />
          <FieldError>Names cannot have spaces. Use a hyphen.</FieldError>
        </Field>
      </Row>
      <Row label="No label">
        <Input aria-label="Search tokens" placeholder="Search tokens" className="w-80" />
        <Input aria-label="Search tokens, disabled" placeholder="Search tokens" className="w-80" disabled />
      </Row>
    </>
  )
}

export { FieldDemo }
