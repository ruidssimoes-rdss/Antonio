"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronUpIcon } from "@/components/icons"

// Account Card: the person who is signed in, at the foot of a Sidebar. The
// card itself grows up into its menu, so the menu never covers who you are.
// Give it Account Card Items, or a label with a Switch in it.
// Escape and a press outside fold it. Reduced motion: it opens at once.

function AccountCard({
  media,
  name,
  detail,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  // The face: an Avatar.
  media: React.ReactNode
  name: string
  detail?: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const id = React.useId()
  React.useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => !root.current?.contains(event.target as Node) && setOpen(false)
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [open])
  return (
    <div
      ref={root}
      data-slot="account-card"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return
        setOpen(false)
        root.current?.querySelector<HTMLElement>("[aria-expanded]")?.focus()
      }}
      className={cn("overflow-hidden rounded-xl text-sm transition-[background-color,box-shadow] duration-move ease-even", open ? "bg-popover shadow-paper" : "bg-secondary", className)}
      {...props}
    >
      <div id={id} inert={!open} className={cn("grid transition-[grid-template-rows,opacity] duration-move ease-drum motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
        <div className="min-h-0 overflow-hidden">
          <div className="border-b p-1">{children}</div>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex h-14 w-full items-center gap-3 rounded-xl px-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        {media}
        <span className="min-w-0 flex-1">
          <span className="block truncate">{name}</span>
          {detail && <span className="block truncate text-muted-foreground">{detail}</span>}
        </span>
        <ChevronUpIcon className={cn("size-4 shrink-0 transition-[rotate] duration-move ease-drum motion-reduce:transition-none", open && "rotate-180")} />
      </button>
    </div>
  )
}

const row = "flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left outline-none hover:bg-popover-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0"
function AccountCardItem({ className, ...props }: React.ComponentProps<"button">) {
  return <button type="button" data-slot="account-card-item" className={cn(row, className)} {...props} />
}

export { AccountCard, AccountCardItem }
