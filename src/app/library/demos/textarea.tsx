import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

import { Row } from "./row"

function TextareaDemo() {
  return (
    <>
    <Row label="Fixed: holds its height, drag the corner to resize">
      <Textarea
        mode="fixed"
        className="max-w-sm"
        placeholder="What changed in this release?"
        aria-label="Release notes, fixed height"
      />
    </Row>
    <Row label="Auto grow: grows to 160px, then scrolls">
      <Textarea
        mode="grow"
        className="max-w-sm"
        aria-label="Release notes, grows with its text"
        placeholder="Type a few lines. It grows to 160px, then scrolls."
      />
    </Row>
    <Row label="With label and description">
      <Field className="max-w-sm">
        <FieldLabel htmlFor="textarea-notes">Release notes</FieldLabel>
        <Textarea
          id="textarea-notes"
          rows={4}
          defaultValue="Maré 2.4 adds tide alerts and group bookings at every school on the coast."
        />
        <FieldDescription>Shown in the app after the update.</FieldDescription>
      </Field>
    </Row>
    <Row label="Invalid">
      <Field className="max-w-sm" data-invalid>
        <FieldLabel htmlFor="textarea-invalid">Refund note</FieldLabel>
        <Textarea id="textarea-invalid" aria-invalid placeholder="Add a note" />
        <FieldError>Add a note before refunding booking MR-4820.</FieldError>
      </Field>
    </Row>
    <Row label="Disabled">
      <Field className="max-w-sm" data-disabled>
        <FieldLabel htmlFor="textarea-disabled">Release notes</FieldLabel>
        <Textarea
          id="textarea-disabled"
          disabled
          defaultValue="Maré 2.4 is tagged. Notes are locked."
        />
      </Field>
    </Row>
    </>
  )
}

export { TextareaDemo }
