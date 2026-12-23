import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { CheckboxRows } from "./checkbox-rows"
import { Board, BoardGroup } from "./board"
import { Row } from "./row"

function CheckboxDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="States">
            <Checkbox aria-label="Off" />
            <Checkbox aria-label="On" defaultChecked />
            <Checkbox aria-label="Some" indeterminate />
          </BoardGroup>
          <BoardGroup name="Invalid">
            <Checkbox aria-label="Needed" aria-invalid="true" />
          </BoardGroup>
          <BoardGroup name="Disabled">
            <Checkbox aria-label="Disabled, off" disabled />
            <Checkbox aria-label="Disabled, on" defaultChecked disabled />
          </BoardGroup>
        </Board>
      </Row>
    <Row label="With a label">
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-wetsuit" defaultChecked />
        <Label htmlFor="checkbox-wetsuit">Include wetsuit hire</Label>
      </div>
    </Row>
    <Row label="Mark alone, the row is the checkbox" id="mark">
      <CheckboxRows />
    </Row>
    </>
  )
}

export { CheckboxDemo }
