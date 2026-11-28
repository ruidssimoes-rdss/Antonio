import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

import { Row } from "./row"

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const

function PopoverDemo() {
  return (
    <>
      <Row label="Title and description">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Maré 2.4
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>Maré 2.4</PopoverTitle>
              <PopoverDescription>
                Tag due Fri 4 Dec. In review, with tide alerts and group bookings.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      </Row>
      <Row label="With a form">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Edit lesson
          </PopoverTrigger>
          <PopoverContent className="w-64" align="start">
            <PopoverHeader>
              <PopoverTitle>Beginner, Ericeira</PopoverTitle>
              <PopoverDescription>Set the times for Sat 5 Dec.</PopoverDescription>
            </PopoverHeader>
            <FieldGroup className="gap-4">
              <Field orientation="horizontal">
                <FieldLabel htmlFor="popover-day" className="w-1/2">
                  Start
                </FieldLabel>
                <Input id="popover-day" defaultValue="09:00" />
              </Field>
              <Field orientation="horizontal">
                <FieldLabel htmlFor="popover-night" className="w-1/2">
                  End
                </FieldLabel>
                <Input id="popover-night" defaultValue="10:30" />
              </Field>
            </FieldGroup>
          </PopoverContent>
        </Popover>
      </Row>
      <Row label="Sides">
        {sides.map((side) => (
          <Popover key={side}>
            <PopoverTrigger render={<Button variant="outline" className="capitalize" />}>
              {side}
            </PopoverTrigger>
            <PopoverContent side={side} className="w-40">
              Opens on the {side}.
            </PopoverContent>
          </Popover>
        ))}
      </Row>
      <Row label="Alignments">
        {aligns.map((align) => (
          <Popover key={align}>
            <PopoverTrigger
              render={<Button variant="outline" size="sm" className="capitalize" />}
            >
              {align}
            </PopoverTrigger>
            <PopoverContent align={align} className="w-40">
              Aligned to {align}.
            </PopoverContent>
          </Popover>
        ))}
      </Row>
    </>
  )
}

export { PopoverDemo }
