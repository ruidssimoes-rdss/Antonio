"use client"

import * as React from "react"

import { TrashIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { ConfirmPopover, ConfirmPopoverContent, ConfirmPopoverTrigger } from "@/components/ui/confirm-popover"

import { Row } from "./row"

const initial = ["WINTER26", "BALEAL10", "FIRSTWAVE"]

function ConfirmPopoverDemo() {
  const [codes, setCodes] = React.useState(initial)
  const list = React.useRef<HTMLUListElement>(null)
  const restore = React.useRef<HTMLButtonElement>(null)

  // The row and its button go: focus moves to the next row's Delete, else the
  // one before, else Restore.
  const remove = (code: string) => {
    const at = codes.indexOf(code)
    const rest = codes.filter((c) => c !== code)
    const next = rest[at] ?? rest[at - 1]
    setCodes(rest)
    requestAnimationFrame(() => {
      const target = next ? list.current?.querySelector<HTMLElement>(`[aria-label="Delete ${next}"]`) : restore.current
      target?.focus()
    })
  }

  return (
    <>
      <Row label="Delete from a row: focus lands on Cancel">
        <div className="flex w-md max-w-full flex-col gap-1">
          <ul ref={list} aria-label="Discount codes" className="flex flex-col gap-0.5">
            {codes.map((code) => (
              <li key={code} className="flex h-7 items-center justify-between rounded-md pl-2.5 text-sm hover:bg-muted">
                {code}
                <ConfirmPopover>
                  <ConfirmPopoverTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${code}`}
                        className="text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <TrashIcon />
                  </ConfirmPopoverTrigger>
                  <ConfirmPopoverContent
                    align="end"
                    title={`Delete ${code}?`}
                    description="Bookings that used it keep their price."
                    onConfirm={() => remove(code)}
                  />
                </ConfirmPopover>
              </li>
            ))}
          </ul>
          {codes.length < initial.length && (
            <Button ref={restore} variant="link" className="self-start px-0" onClick={() => setCodes(initial)}>
              Restore the deleted codes
            </Button>
          )}
        </div>
      </Row>
      <Row label="From a text button">
        <ConfirmPopover>
          <ConfirmPopoverTrigger render={<Button variant="destructive" />}>Delete release</ConfirmPopoverTrigger>
          <ConfirmPopoverContent
            align="start"
            title="Delete Maré 2.4?"
            description="Its notes and tag go too. This cannot be undone."
            confirmLabel="Delete release"
            onConfirm={() => {}}
          />
        </ConfirmPopover>
      </Row>
    </>
  )
}

export { ConfirmPopoverDemo }
