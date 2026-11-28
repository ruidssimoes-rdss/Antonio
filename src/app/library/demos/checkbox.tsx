import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { Row } from "./row"

function CheckboxDemo() {
  return (
    <>
    <Row label="Off, on, disabled">
      <Checkbox aria-label="Off" />
      <Checkbox aria-label="On" defaultChecked />
      <Checkbox aria-label="Disabled, off" disabled />
      <Checkbox aria-label="Disabled, on" defaultChecked disabled />
    </Row>
    <Row label="With a label">
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-wetsuit" defaultChecked />
        <Label htmlFor="checkbox-wetsuit">Include wetsuit hire</Label>
      </div>
    </Row>
    </>
  )
}

export { CheckboxDemo }
