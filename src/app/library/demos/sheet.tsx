import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Row } from "./row"

const sheetSides = [
  { side: "top", name: "Top" },
  { side: "right", name: "Right" },
  { side: "bottom", name: "Bottom" },
  { side: "left", name: "Left" },
] as const

function SheetDemo() {
  return (
    <>
    <Row label="With a form">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>
          Edit lesson
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit lesson</SheetTitle>
            <SheetDescription>
              Changes apply to new bookings after saving.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="sheet-lesson-name">Name</FieldLabel>
                <Input
                  id="sheet-lesson-name"
                  defaultValue="Beginner, Ericeira"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="sheet-lesson-price">Price</FieldLabel>
                <Input id="sheet-lesson-price" defaultValue="€45.00" />
              </Field>
            </FieldGroup>
          </div>
          <SheetFooter>
            <SheetClose render={<Button />}>Save lesson</SheetClose>
            <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </Row>
    <Row label="No close button">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>
          Release notes
        </SheetTrigger>
        <SheetContent showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>Maré 2.4</SheetTitle>
            <SheetDescription>
              Tag due Fri 4 Dec. Web and iOS ship together.
            </SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </Row>
    <Row label="Floating">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>Contents</SheetTrigger>
        <SheetContent side="left" floating>
          <SheetHeader>
            <SheetTitle>Contents</SheetTitle>
            <SheetDescription>Instructor handbook, 20 pages.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </Row>
    <Row label="Sides">
      {sheetSides.map(({ side, name }) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>{name}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Tide and swell</SheetTitle>
              <SheetDescription>
                Heights and times for Ericeira, updated every hour.
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
    </Row>
    </>
  )
}

export { SheetDemo }
