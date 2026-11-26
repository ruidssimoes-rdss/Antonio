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
          Edit token
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit token</SheetTitle>
            <SheetDescription>
              Changes apply to Day and Night modes after you save.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="sheet-token-name">Name</FieldLabel>
                <Input
                  id="sheet-token-name"
                  defaultValue="neutral/control-hover"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="sheet-token-day">Day</FieldLabel>
                <Input id="sheet-token-day" defaultValue="#E1E1E1" />
              </Field>
            </FieldGroup>
          </div>
          <SheetFooter>
            <Button type="submit">Save token</Button>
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
            <SheetTitle>Release 1.0</SheetTitle>
            <SheetDescription>
              Tag due Fri 4 Dec. Foundations and Library ship together.
            </SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </Row>
    <Row label="Sides">
      {sheetSides.map(({ side, name }) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>{name}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Foundations</SheetTitle>
              <SheetDescription>
                Colour, type and spacing tokens used by every piece.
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
