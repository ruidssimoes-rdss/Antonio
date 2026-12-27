"use client"

import * as React from "react"
import { cn } from "cn"

import { CheckIcon } from "@/components/icons"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"

// Preview Menu: a Context Menu on a picture that shows what an action will do
// before it is done. Pointing at a row, or reaching it with the arrow keys,
// does it to the picture; leaving puts it back; pressing keeps it. The app
// draws the picture from the list of actions it is handed.
// It opens by a right click, a long press, a click or Enter.

type PreviewAction = { id: string; label: string; icon?: React.ReactNode }

function PreviewMenu({
  label,
  actions,
  value,
  onValueChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "value"> & {
  // What the picture is, for a screen reader.
  label: string
  actions: PreviewAction[]
  // The ids of the actions that are on.
  value: string[]
  onValueChange: (value: string[]) => void
  children: (shown: string[]) => React.ReactNode
}) {
  const [at, setAt] = React.useState<string | null>(null)
  const swap = (id: string) => (value.includes(id) ? value.filter((each) => each !== id) : [...value, id])
  return (
    <ContextMenu onOpenChange={(open) => !open && setAt(null)}>
      <ContextMenuTrigger asChild>
        <button
          type="button"
          data-slot="preview-menu"
          aria-label={label}
          aria-haspopup="menu"
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            const byKey = event.detail === 0
            event.currentTarget.dispatchEvent(
              new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: byKey ? box.left + box.width / 2 : event.clientX, clientY: byKey ? box.top + box.height / 2 : event.clientY })
            )
          }}
          className={cn("block outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          {...props}
        >
          {children(at === null ? value : swap(at))}
        </button>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        {actions.map(({ id, label: name, icon }) => (
          <ContextMenuItem
            key={id}
            aria-label={value.includes(id) ? `${name}, on` : undefined}
            closeOnClick={false}
            onFocus={() => setAt(id)}
            onBlur={() => setAt(null)}
            onClick={() => {
              onValueChange(swap(id))
              setAt(null)
            }}
          >
            {icon}
            {name}
            {value.includes(id) && <CheckIcon className="ml-auto" />}
          </ContextMenuItem>
        ))}
      </ContextMenuContent>
    </ContextMenu>
  )
}

export { PreviewMenu }
export type { PreviewAction }
