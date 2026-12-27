"use client"

import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

import { NoticePileExample } from "./relatives"
import { Row } from "./row"

function showWithAction() {
  const id = toast.add({
    title: "Booking cancelled",
    description: "Booking MR-4820 was removed from Sat 5 Dec.",
    actionProps: {
      children: "Undo",
      onClick() {
        toast.close(id)
        toast.add({ description: "Booking MR-4820 is back." })
      },
    },
  })
}

function showPromise() {
  toast.promise(
    new Promise<{ name: string }>((resolve) => {
      window.setTimeout(() => resolve({ name: "Maré 2.4" }), 2000)
    }),
    {
      loading: "Tagging Maré 2.4",
      success: (data) => `${data.name} tagged.`,
      error: "Could not tag Maré 2.4.",
    }
  )
}

// Three in a row, so the stack shows: hover or focus it to fan them out.
function sendThree() {
  toast.add({ type: "success", title: "Lesson saved", description: "Beginner, Ericeira, Sat 5 Dec at 9:00." })
  window.setTimeout(() => toast.add({ type: "info", title: "Instructor told", description: "Miguel Costa has the new time." }), 150)
  window.setTimeout(() => toast.add({ title: "6 students emailed", description: "The new start time is in their booking." }), 300)
}

function ToastDemo() {
  return (
    <>
    <Row label="Default">
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Timetable updated",
            description: "12 lessons now start 30 minutes later.",
          })
        }
      >
        Show toast
      </Button>
      <Toaster />
    </Row>
    <Row label="Kinds">
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "success",
            title: "Lesson saved",
            description: "Beginner, Ericeira is €45.00 per student.",
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "info",
            title: "Maré 2.4",
            description: "Tag due Fri 4 Dec.",
          })
        }
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "warning",
            title: "Weather hold",
            description: "Swell in Peniche is over 3 m on Sat 5 Dec.",
          })
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "error",
            title: "Could not save lesson",
            description: "Check the name and try again.",
          })
        }
      >
        Error
      </Button>
    </Row>
    <Row label="Stack, fans out on hover or focus">
      <Button variant="outline" onClick={sendThree}>
        Send three
      </Button>
    </Row>
    <Row label="With action">
      <Button variant="outline" onClick={showWithAction}>
        Cancel booking
      </Button>
    </Row>
    <Row label="Loading, then done">
      <Button variant="outline" onClick={showPromise}>
        Tag release
      </Button>
    </Row>
      <NoticePileExample />
    </>
  )
}

export { ToastDemo }
