"use client"

import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

import { Row } from "./row"

function showWithAction() {
  const id = toast.add({
    title: "Token deleted",
    description: "neutral/control-hover was removed from Foundations.",
    actionProps: {
      children: "Undo",
      onClick() {
        toast.close(id)
        toast.add({ description: "neutral/control-hover is back." })
      },
    },
  })
}

function showPromise() {
  toast.promise(
    new Promise<{ name: string }>((resolve) => {
      window.setTimeout(() => resolve({ name: "Release 1.0" }), 2000)
    }),
    {
      loading: "Tagging Release 1.0",
      success: (data) => `${data.name} tagged.`,
      error: "Could not tag Release 1.0.",
    }
  )
}

function ToastDemo() {
  return (
    <>
    <Row label="Default">
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Library updated",
            description: "63 pieces now follow the stock theme.",
          })
        }
      >
        Show toast
      </Button>
    </Row>
    <Row label="Kinds">
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: "success",
            title: "Token saved",
            description: "neutral/control-hover is #E1E1E1 in Day mode.",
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
            title: "Release 1.0",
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
            title: "Night mode missing",
            description: "Card has no Night value for its border.",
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
            title: "Could not save token",
            description: "Check the name and try again.",
          })
        }
      >
        Error
      </Button>
    </Row>
    <Row label="With action">
      <Button variant="outline" onClick={showWithAction}>
        Delete token
      </Button>
    </Row>
    <Row label="Loading, then done">
      <Button variant="outline" onClick={showPromise}>
        Tag release
      </Button>
    </Row>
    <Toaster />
    </>
  )
}

export { ToastDemo }
