import { MapPinIcon } from "@/components/icons"
import { Field, FieldLabel, FieldTitle } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Board, BoardGroup } from "./board"
import { Row } from "./row"

const modes = ["Ericeira", "Peniche, Baleal", "Costa da Caparica", "Carcavelos", "Nazaré", "Sagres"]

function SelectDemo() {
  return (
    <>
      <Row label="All">
        <Board>
          <BoardGroup name="Kinds">
            <Select defaultValue="Ericeira">
              <SelectTrigger aria-label="School" className="w-50">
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
            <Select>
              <SelectTrigger aria-label="School, none chosen" className="w-50">
                <SelectValue placeholder="Choose a school" />
              </SelectTrigger>
              <SelectContent>
                {modes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select defaultValue="Nazaré">
              <SelectTrigger aria-label="School, with an icon" className="w-50">
                <MapPinIcon />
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
          </BoardGroup>
          <BoardGroup name="Sizes">
            <Select defaultValue="Ericeira">
              <SelectTrigger aria-label="School, small" size="sm" className="w-50">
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
            <Select defaultValue="Ericeira">
              <SelectTrigger aria-label="School, default size" className="w-50">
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
          </BoardGroup>
          <BoardGroup name="States">
            <Select>
              <SelectTrigger aria-label="School, needed" aria-invalid="true" className="w-50">
                <SelectValue placeholder="Choose a school" />
              </SelectTrigger>
              <SelectContent>
                {modes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select defaultValue="Sagres" readOnly>
              <SelectTrigger aria-label="School, read only" className="w-50">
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
              <SelectTrigger aria-label="School, disabled" className="w-50">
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
          </BoardGroup>
        </Board>
      </Row>
      <Row label="Quiet, in a row">
        <Field orientation="horizontal" className="w-80 items-center">
          <FieldTitle>School</FieldTitle>
          <Select defaultValue="Ericeira">
            <SelectTrigger look="quiet" aria-label="School">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {modes.map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {mode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </Row>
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
    </>
  )
}

export { SelectDemo }
