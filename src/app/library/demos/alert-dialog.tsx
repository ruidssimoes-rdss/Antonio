import { Trash2Icon } from "@/components/icons"
import { RocketIcon } from "@/components/site-icons"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

import { Row } from "./row"

function AlertDialogDemo() {
  return (
    <>
    <Row label="Default">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Release Maré 2.4
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Release Maré 2.4?</AlertDialogTitle>
            <AlertDialogDescription>
              This ships Maré 2.4 on web and iOS. Students booking a lesson
              will see the new flow straight away.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Release</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Row>
    <Row label="Small">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Weather hold
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Hold Saturday in Ericeira?</AlertDialogTitle>
            <AlertDialogDescription>
              Every lesson on Sat 5 Dec moves to the next free slot.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep lessons</AlertDialogCancel>
            <AlertDialogAction>Hold</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Row>
    <Row label="With media">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Tag release
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <RocketIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Tag Maré 2.4 now?</AlertDialogTitle>
            <AlertDialogDescription>
              The tag is due Fri 4 Dec. Tagging early locks the booking flow
              and payouts until the next release.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Not yet</AlertDialogCancel>
            <AlertDialogAction>Tag release</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Row>
    <Row label="Destructive">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" />}>
          Delete booking
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete booking?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes the Private lesson for Tomás Amaro in Sagres. This
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Row>
    </>
  )
}

export { AlertDialogDemo }
