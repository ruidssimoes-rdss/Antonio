import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import { Board, BoardGroup } from "./board"
import { Row } from "./row"

function SwitchDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="States">
            <Switch aria-label="Off" />
            <Switch aria-label="On" defaultChecked />
          </BoardGroup>
          <BoardGroup name="Sizes">
            <Switch aria-label="Small" size="sm" defaultChecked />
            <Switch aria-label="Default size" defaultChecked />
          </BoardGroup>
          <BoardGroup name="Disabled">
            <Switch aria-label="Disabled, off" disabled />
            <Switch aria-label="Disabled, on" defaultChecked disabled />
          </BoardGroup>
        </Board>
      </Row>
    <Row label="With a label">
      <div className="flex items-center gap-2">
        <Switch id="switch-library" defaultChecked />
        <Label htmlFor="switch-library">Show in the app</Label>
      </div>
    </Row>
    </>
  )
}

export { SwitchDemo }
