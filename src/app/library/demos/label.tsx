import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import { Row } from "./row"

function LabelDemo() {
  return (
    <>
      <Row label="With an input">
        <Field className="w-80">
          <Label htmlFor="label-token">Lesson name</Label>
          <Input id="label-token" placeholder="Beginner, Ericeira, 09:00" />
        </Field>
      </Row>
      <Row label="With a checkbox">
        <Field orientation="horizontal" className="w-80">
          <Checkbox id="label-night" defaultChecked />
          <Label htmlFor="label-night">Show weather holds</Label>
        </Field>
      </Row>
      <Row label="With a textarea">
        <Field className="w-80">
          <Label htmlFor="label-notes">Release notes</Label>
          <Textarea id="label-notes" placeholder="What changed in Maré 2.4?" />
        </Field>
      </Row>
      <Row label="Disabled">
        <Field className="w-80" data-disabled>
          <Label htmlFor="label-disabled">Lesson name</Label>
          <Input id="label-disabled" defaultValue="Beginner, Ericeira, 09:00" disabled />
        </Field>
      </Row>
    </>
  )
}

export { LabelDemo }
