import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import { Row } from "./row"

function SwitchDemo() {
  return (
    <>
    <Row label="Off, on, disabled">
      <Switch aria-label="Off" />
      <Switch aria-label="On" defaultChecked />
      <Switch aria-label="Disabled, off" disabled />
      <Switch aria-label="Disabled, on" defaultChecked disabled />
    </Row>
    <Row label="With a label">
      <div className="flex items-center gap-2">
        <Switch id="switch-library" defaultChecked />
        <Label htmlFor="switch-library">Show in Library</Label>
      </div>
    </Row>
    </>
  )
}

export { SwitchDemo }
