"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, useDrag, type Picture } from "@/components/ui/use-motion"

// Picture Row: a few pictures side by side in one frame. The open one has the
// room and its name; a finger drawn along the row, or a mouse over it, gives
// the room to the next. The pictures never squeeze: only more or less of
// each shows. Reduced motion: the row changes at once.

function PictureRow({ pictures, defaultOpen = 0, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { pictures: Picture[]; defaultOpen?: number }) {
  const [open, setOpen] = React.useState(defaultOpen)
  const drag = useDrag({ move: ({ x, w }) => setOpen(clamp(Math.floor((x / w) * pictures.length), 0, pictures.length - 1)) })
  return (
    <div data-slot="picture-row" {...drag} className={cn("flex h-80 w-full touch-pan-y gap-1.5 sm:gap-2", className)} {...props}>
      {pictures.map(({ src, name }, i) => (
        <button
          key={src}
          type="button"
          aria-pressed={open === i}
          aria-label={name}
          onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
          style={{ flexGrow: open === i ? 6 : 1 }}
          className="group/picture relative min-w-0 basis-0 overflow-hidden rounded-xl outline-none transition-[flex-grow] duration-theme ease-drum motion-reduce:transition-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" draggable={false} className="absolute top-0 left-1/2 h-full w-auto max-w-none min-w-full -translate-x-1/2 object-cover" />
          <span aria-hidden="true" className={cn("absolute inset-x-0 bottom-0 bg-linear-to-t from-scrim to-transparent p-3 pt-10 text-left text-[length:var(--text-body)] leading-(--text-body--line-height) whitespace-nowrap text-on-scrim transition-opacity duration-move", open !== i && "opacity-0")}>
            {name}
          </span>
          <span aria-hidden="true" className="absolute inset-0 rounded-xl ring-ring ring-inset group-focus-visible/picture:ring-3" />
        </button>
      ))}
    </div>
  )
}

export { PictureRow }
