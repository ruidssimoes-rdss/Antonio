"use client"

import * as React from "react"

import { TrashIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { ConfirmPopover, ConfirmPopoverContent, ConfirmPopoverTrigger } from "@/components/ui/confirm-popover"

import { Row } from "./row"

const initial = ["WINTER26", "BALEAL10", "FIRSTWAVE"]

function ConfirmPopoverDemo() {
  const [codes, setCodes] = React.useState(initial)
  return (
    <>
      <Row label="Delete from a row: focus lands on Cancel">
        <div className="flex w-md max-w-full flex-col gap-1">
          <ul aria-label="Discount codes" className="flex flex-col gap-0.5">
            {codes.map((code) => (
              <li key={code} className="flex h-9 items-center justify-between rounded-md pr-1 pl-2.5 text-sm hover:bg-muted">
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
                    onConfirm={() => setCodes((current) => current.filter((c) => c !== code))}
                  />
                </ConfirmPopover>
              </li>
            ))}
          </ul>
          {codes.length < initial.length && (
            <Button variant="link" className="self-start px-0" onClick={() => setCodes(initial)}>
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
