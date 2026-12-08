"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"

import { ChevronDownIcon, ChevronsUpDownIcon } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
import { MenuGlide, useMenuGlide } from "@/components/ui/dropdown-menu"
import { SelectGroup, SelectItem, SelectLabel } from "@/components/ui/select"
import { growFromTrigger, useMergedRefs } from "@/components/ui/use-genie"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { useStageTheme } from "@/components/ui/stage-theme"

// Inline Select: a short list that opens where it is clicked, with the current
// choice right under the pointer, for picking a value in place (a cell, a
// word in a sentence). It is Select underneath (Base UI Select: listbox
// roles, typeahead, Arrow keys, Enter, Escape, the current item focused on
// open), with Select's own rows. Select can line its current row up with the
// trigger, but only with the trigger's box; InlineSelect anchors to the click point
// instead, a virtual element, and moves the list so the current row's
// centre sits on it. From the keyboard (Enter, Space or Arrow keys on the
// trigger) the point is the trigger's centre. It grows from that point
// (growFromTrigger in use-genie.ts): from 0.96 with a fade, in 150 and out 100.

const InlineSelect = SelectPrimitive.Root

// The trigger keeps the press point on itself (data-point-x and -y), where
// the list's anchor reads it; a key press clears it.
// look "text" (the default) reads like the text around it: no box until
// hovered, a dotted underline and a small chevron say it opens. look
// "button" reads as a button, for a title that opens a list (App Shell's
// phone switcher): a ghost Button's hover and open fill, the text in the
// text colour and a chevron after it.
function InlineSelectTrigger({
  className,
  children,
  onPointerDown,
  onKeyDown,
  look = "text",
  ...props
}: SelectPrimitive.Trigger.Props & { look?: "text" | "button" }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="inline-select-trigger"
      onPointerDown={(event) => {
        event.currentTarget.dataset.pointX = String(event.clientX)
        event.currentTarget.dataset.pointY = String(event.clientY)
        onPointerDown?.(event)
      }}
      onKeyDown={(event) => {
        delete event.currentTarget.dataset.pointX
        delete event.currentTarget.dataset.pointY
        onKeyDown?.(event)
      }}
      className={cn(
        look === "button"
          ? cn(buttonVariants({ variant: "ghost" }), "min-w-0 justify-start data-popup-open:bg-muted")
          : "-mx-1 inline-flex h-6 items-center gap-1 rounded-md px-1 text-sm whitespace-nowrap outline-none select-none hover:bg-accent data-popup-open:bg-muted [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {look === "button" ? (
        <>
          <span className="truncate">{children}</span>
          <ChevronDownIcon className="text-muted-foreground" />
        </>
      ) : (
        <>
          <span className="underline decoration-control-edge decoration-dotted underline-offset-4">{children}</span>
          <ChevronsUpDownIcon className="size-3 text-muted-foreground" />
        </>
      )}
    </SelectPrimitive.Trigger>
  )
}

const InlineSelectValue = SelectPrimitive.Value

function InlineSelectContent({ className, children, ref, ...props }: SelectPrimitive.Popup.Props) {
  const glide = useMenuGlide<HTMLDivElement>()
  const own = React.useRef<HTMLDivElement>(null)
  const popup = useMergedRefs(glide, own, ref)
  const stage = useStageTheme()
  const reducedScope = useReducedMotionAttribute()

  // The point to open at: the click, or the trigger's centre. Read each
  // time it is placed.
  const anchor = React.useCallback(
    () => ({
      getBoundingClientRect: () => {
        const trigger = document.querySelector<HTMLElement>("[data-slot=inline-select-trigger][data-popup-open]")
        const box = trigger?.getBoundingClientRect()
        const px = trigger?.dataset.pointX
        const py = trigger?.dataset.pointY
        const x = px ? Number(px) : box ? box.left + box.width / 2 : 0
        const y = py ? Number(py) : box ? box.top + box.height / 2 : 0
        return DOMRect.fromRect({ x, y, width: 0, height: 0 })
      },
    }),
    []
  )

  // Up by the current row's centre, so that row sits on the point, but
  // never past the window's top edge (8 clear): near the top, like a title
  // in a phone's bar, the list starts at the edge and the rows above the
  // current one stay on screen.
  const sideOffset = React.useCallback(() => {
    const list = own.current
    const row = list?.querySelector<HTMLElement>("[data-slot=select-item][data-selected]")
    if (!list || !row) return 0
    const pointY = anchor().getBoundingClientRect().y
    return Math.max(-(row.offsetTop + row.offsetHeight / 2), 8 - pointY)
  }, [anchor])

  return (
    <SelectPrimitive.Portal className={stage}>
      <SelectPrimitive.Positioner
        anchor={anchor}
        side="bottom"
        align="center"
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        collisionAvoidance={{ side: "none", align: "shift", fallbackAxisSide: "none" }}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          ref={popup}
          {...reducedScope}
          data-slot="inline-select-content"
          className={cn(
            "relative isolate z-50 max-h-(--available-height) min-w-36 overflow-x-hidden overflow-y-auto rounded-xl border border-popover-border bg-popover p-1.5 text-popover-foreground shadow-paper",
            growFromTrigger,
            className
          )}
          {...props}
        >
          <MenuGlide />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

const InlineSelectItem = SelectItem

// A titled group of rows, as Select's: the title is a group label, not a row.
function InlineSelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectGroup className={cn("p-0", className)} {...props} />
}

const InlineSelectGroupLabel = SelectLabel

export { InlineSelect, InlineSelectContent, InlineSelectGroup, InlineSelectGroupLabel, InlineSelectItem, InlineSelectTrigger, InlineSelectValue }
