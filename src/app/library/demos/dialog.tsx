import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Row } from "./row"

function DialogDemo() {
  return (
    <>
    <Row label="With a form">
      <Dialog>
        <DialogTrigger render={<Button />}>New instructor</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New instructor</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="instructor-name">Name</FieldLabel>
              <Input id="instructor-name" defaultValue="Miguel Costa" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="instructor-school">School</FieldLabel>
                <Input id="instructor-school" defaultValue="Ericeira" />
              </Field>
              <Field>
                <FieldLabel htmlFor="instructor-level">Teaches</FieldLabel>
                <Input id="instructor-level" defaultValue="Beginner" />
              </Field>
            </div>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button />}>Add instructor</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Row>
    <Row label="Confirmation, no close button">
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>
          Delete school
        </DialogTrigger>
        <DialogContent showCloseButton={false} className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete school?</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            This deletes Nazaré and its 3 instructors. This cannot be
            undone.
          </DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button variant="destructive" />}>
              Delete school
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Row>
    </>
  )
}

export { DialogDemo }
