import { RocketIcon, Trash2Icon } from "@/components/icons"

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
          Publish release
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Publish Release 1.0?</AlertDialogTitle>
            <AlertDialogDescription>
              This tags Release 1.0 and publishes every Library page. People
              using the kit will see the change straight away.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Publish</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Row>
    <Row label="Small">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Switch to Night
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Switch to Night?</AlertDialogTitle>
            <AlertDialogDescription>
              Every sample on this page changes to Night mode.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay on Day</AlertDialogCancel>
            <AlertDialogAction>Switch</AlertDialogAction>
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
            <AlertDialogTitle>Tag Release 1.0 now?</AlertDialogTitle>
            <AlertDialogDescription>
              The tag is due Fri 4 Dec. Tagging early locks Foundations and the
              Library until the next release.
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
          Delete token
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete token?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes neutral/control-hover from Day and Night. This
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
