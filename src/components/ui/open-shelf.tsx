"use client"

import * as React from "react"
import { cn } from "cn"

import { useSize } from "@/components/ui/use-motion"

// Open Shelf: a grid of pictures where the one you press grows in its place
// and the others make room, so nothing covers anything and you never lose
// where it was. Its foot, with the price and the button, comes with it.
// Press it again, or press Escape, to fold it back. Up to nine pictures.
// Reduced motion: the grid changes at once.

type ShelfItem = { id: string; name: string; picture: string; foot?: React.ReactNode }

function OpenShelf({
  items,
  open: controlled,
  onOpenChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  items: ShelfItem[]
  open?: string | null
  onOpenChange?: (id: string | null) => void
}) {
  const [own, setOwn] = React.useState<string | null>(null)
  const open = controlled === undefined ? own : controlled
  const setOpen = (id: string | null) => {
    setOwn(id)
    onOpenChange?.(id)
  }
  const [ref, { width }] = useSize<HTMLDivElement>()
  const columns = width && width < 480 ? 2 : 3
  const rows = Math.ceil(items.length / columns)
  const at = items.findIndex(({ id }) => id === open)
  const tracks = (count: number, here: number, large: string, small: string) =>
    Array.from({ length: count }, (_, i) => `minmax(0, ${at < 0 ? "1fr" : i === here ? large : small})`).join(" ")
  return (
    <div
      ref={ref}
      data-slot="open-shelf"
      onKeyDown={(event) => event.key === "Escape" && open && setOpen(null)}
      style={{ gridTemplateColumns: tracks(columns, at % columns, "3.2fr", ".6fr"), gridTemplateRows: tracks(rows, Math.floor(at / columns), "4fr", ".7fr") }}
      className={cn("grid h-120 w-full gap-2 transition-[grid-template-columns,grid-template-rows] duration-theme ease-drum motion-reduce:transition-none", className)}
      {...props}
    >
      {items.map(({ id, name, picture, foot }) => {
        const on = open === id
        return (
          <div key={id} className="relative overflow-hidden rounded-xl">
            <button type="button" aria-expanded={on} aria-label={name} onClick={() => setOpen(on ? null : id)} className="absolute inset-0 outline-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={picture} alt="" draggable={false} className="size-full object-cover" />
            </button>
            {/* The ring stands over the picture, which would cover it. */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl ring-ring ring-inset [button:focus-visible+&]:ring-3" />
            {foot && (
              <div
                inert={!on}
                style={{ transitionDelay: on ? "150ms" : "0ms" }}
                className={cn(
                  "absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-lg bg-background p-1.5 pl-3 text-sm whitespace-nowrap transition-[opacity,translate] duration-move ease-drum motion-reduce:transition-none",
                  !on && "translate-y-3 opacity-0"
                )}
              >
                {foot}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export { OpenShelf }
export type { ShelfItem }
