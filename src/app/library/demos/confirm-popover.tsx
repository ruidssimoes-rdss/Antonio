"use client"

import * as React from "react"

import { TrashIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { ConfirmPopover, ConfirmPopoverContent, ConfirmPopoverTrigger } from "@/components/ui/confirm-popover"

import { Row } from "./row"

const initial = ["neutral/control-hover", "neutral/control", "neutral/border"]

function ConfirmPopoverDemo() {
  const [tokens, setTokens] = React.useState(initial)
  return (
    <>
      <Row label="Delete from a row: focus lands on Cancel">
        <div className="flex w-md max-w-full flex-col gap-1">
          <ul aria-label="Tokens" className="flex flex-col gap-0.5">
            {tokens.map((token) => (
              <li key={token} className="flex h-9 items-center justify-between rounded-md pr-1 pl-2.5 text-sm hover:bg-muted">
                {token}
                <ConfirmPopover>
                  <ConfirmPopoverTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${token}`}
                        className="text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <TrashIcon />
                  </ConfirmPopoverTrigger>
                  <ConfirmPopoverContent
                    align="end"
                    title={`Delete ${token}?`}
                    description="Pieces that use it fall back to the default grey."
                    onConfirm={() => setTokens((current) => current.filter((t) => t !== token))}
                  />
                </ConfirmPopover>
              </li>
            ))}
          </ul>
          {tokens.length < initial.length && (
            <Button variant="link" className="self-start px-0" onClick={() => setTokens(initial)}>
              Restore the deleted tokens
            </Button>
          )}
        </div>
      </Row>
      <Row label="From a text button">
        <ConfirmPopover>
          <ConfirmPopoverTrigger render={<Button variant="destructive" />}>Delete release</ConfirmPopoverTrigger>
          <ConfirmPopoverContent
            align="start"
            title="Delete Release 1.0?"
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
