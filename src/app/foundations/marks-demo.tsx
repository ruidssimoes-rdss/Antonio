"use client"

import { useId, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

import { MarkScope, Marked, SideRow } from "./page-marks"
import { ListAndStage, SideList, Stage } from "./page-parts"

// The Marks page's first section: a notifications card from real pieces,
// live. Each mark's mark is its state now (a Checkbox ticked by hand moves
// from "unchecked" to "checked"), so a row lights the marks in its state;
// hovering a mark lights its row. The parent Checkbox is worked out from its
// children: all on is checked, some is indeterminate, and a click turns them
// all on (or all off when all are on).

const children = [
  { key: "bookings", label: "New bookings", on: true },
  { key: "cancellations", label: "Cancellations", on: true },
  { key: "reviews", label: "Reviews", on: false },
]

function MarksRealPiece() {
  const id = useId()
  const [paused, setPaused] = useState(false)
  const [chosen, setChosen] = useState(() => children.map(({ on }) => on))
  const count = chosen.filter(Boolean).length
  const all = count === chosen.length
  const some = count > 0 && !all

  const markOf = (on: boolean) => (on ? "checked" : "unchecked")
  const parentMark = all ? "checked" : some ? "indeterminate" : "unchecked"

  const rows = [
    { mark: "switch", name: `Switch, ${paused ? "on" : "off"}`, note: "Applies at once" },
    { mark: "indeterminate", name: "Checkbox, indeterminate", note: "Some children chosen" },
    { mark: "checked", name: "Checkbox, checked", note: "Saved with the form" },
    { mark: "unchecked", name: "Checkbox, unchecked", note: "Edge only, mark-edge" },
    { mark: "radio", name: "Radio", note: "One of a few, saved with the form" },
  ]

  return (
    <MarkScope>
      <ListAndStage
        list={
          <SideList lead="A Switch that acts now, a parent Checkbox showing some, and a Radio pair, saved together.">
            {rows.map((row) => (
              <SideRow key={row.mark} mark={row.mark} className="flex items-baseline justify-between gap-3 py-2.5">
                <span>{row.name}</span>
                <span className="text-right text-xs text-muted-foreground">{row.note}</span>
              </SideRow>
            ))}
          </SideList>
        }
      >
        <Stage className="py-12">
          <Card className="w-95 max-w-full">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose what reaches you, and when.</CardDescription>
            </CardHeader>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={`${id}-pause`}>Pause everything</FieldLabel>
                <FieldDescription>Takes effect now, no need to save</FieldDescription>
              </FieldContent>
              <Marked mark="switch" inline className="flex">
                <Switch id={`${id}-pause`} checked={paused} onCheckedChange={setPaused} />
              </Marked>
            </Field>
            <Separator />
            <FieldGroup className="gap-3">
              <Field orientation="horizontal">
                <Marked mark={parentMark} inline className="flex">
                  <Checkbox
                    id={`${id}-emails`}
                    checked={all}
                    indeterminate={some}
                    onCheckedChange={() => setChosen(chosen.map(() => !all))}
                  />
                </Marked>
                <FieldLabel htmlFor={`${id}-emails`} className="font-medium">
                  Booking emails
                </FieldLabel>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {count} of {chosen.length}
                </span>
              </Field>
              <div className="flex flex-col gap-3 pl-6">
                {children.map((child, index) => (
                  <Field key={child.key} orientation="horizontal">
                    <Marked mark={markOf(chosen[index])} inline className="flex">
                      <Checkbox
                        id={`${id}-${child.key}`}
                        checked={chosen[index]}
                        onCheckedChange={(on) => setChosen(chosen.map((value, at) => (at === index ? on : value)))}
                      />
                    </Marked>
                    <FieldLabel htmlFor={`${id}-${child.key}`}>{child.label}</FieldLabel>
                  </Field>
                ))}
              </div>
            </FieldGroup>
            <FieldSet>
              <FieldLegend variant="label">Send them</FieldLegend>
              <RadioGroup defaultValue="now" className="gap-3">
                <Field orientation="horizontal">
                  <Marked mark="radio" inline className="flex">
                    <RadioGroupItem id={`${id}-now`} value="now" />
                  </Marked>
                  <FieldLabel htmlFor={`${id}-now`}>As they happen</FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <Marked mark="radio" inline className="flex">
                    <RadioGroupItem id={`${id}-daily`} value="daily" />
                  </Marked>
                  <FieldLabel htmlFor={`${id}-daily`}>Once a day, at 08:00</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>
            <CardFooter>
              <Button variant="secondary">Cancel</Button>
              <Button>Save</Button>
            </CardFooter>
          </Card>
        </Stage>
      </ListAndStage>
    </MarkScope>
  )
}

export { MarksRealPiece }
