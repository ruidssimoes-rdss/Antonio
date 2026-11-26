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
        <DialogTrigger render={<Button />}>New token</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New token</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="token-name">Name</FieldLabel>
              <Input id="token-name" defaultValue="neutral/control-hover" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="token-day">Day</FieldLabel>
                <Input id="token-day" defaultValue="#E1E1E1" />
              </Field>
              <Field>
                <FieldLabel htmlFor="token-night">Night</FieldLabel>
                <Input id="token-night" defaultValue="#353535" />
              </Field>
            </div>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button />}>Add token</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Row>
    <Row label="Confirmation, no close button">
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>
          Delete variant
        </DialogTrigger>
        <DialogContent showCloseButton={false} className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete variant?</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            This deletes Badge icon only and its 3 examples. This cannot be
            undone.
          </DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button variant="destructive" />}>
              Delete variant
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Row>
    </>
  )
}

export { DialogDemo }
