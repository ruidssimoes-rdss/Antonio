"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

// Confirm Popover: a small ask next to the button that started it, for a
// delete that is easy to reach but should not happen by accident. Focus
// lands on Cancel, so Enter right after the click does nothing harmful.
// Escape and a click outside also cancel.

const ConfirmPopover = Popover
const ConfirmPopoverTrigger = PopoverTrigger

function ConfirmPopoverContent({
  title,
  description,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  align = "center",
  side = "bottom",
}: {
  title: string
  description?: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  align?: "start" | "center" | "end"
  side?: "top" | "bottom" | "left" | "right"
}) {
  const cancel = React.useRef<HTMLButtonElement>(null)
  return (
    <PopoverContent align={align} side={side} initialFocus={cancel} className="w-64 gap-3 p-3">
      <PopoverHeader>
        <PopoverTitle>{title}</PopoverTitle>
        {description && <PopoverDescription>{description}</PopoverDescription>}
      </PopoverHeader>
      <div className="flex justify-end gap-2">
        <PopoverPrimitive.Close ref={cancel} render={<Button variant="outline" size="sm" />}>
          {cancelLabel}
        </PopoverPrimitive.Close>
        <PopoverPrimitive.Close render={<Button variant="destructive" size="sm" />} onClick={onConfirm}>
          {confirmLabel}
        </PopoverPrimitive.Close>
      </div>
    </PopoverContent>
  )
}

export { ConfirmPopover, ConfirmPopoverTrigger, ConfirmPopoverContent }
