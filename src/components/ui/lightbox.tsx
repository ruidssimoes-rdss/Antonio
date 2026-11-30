"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { useStageTheme } from "@/components/ui/stage-theme"

// Lightbox: a Dialog that shows one item of a set at full size, with a
// caption, a count and Previous and Next. The arrow keys step through the
// set, Escape closes and focus goes back to the thumbnail that opened it.
// An item is any content: an image, or a document page drawn the same way.

type LightboxItem = {
  id: string
  title: string
  caption?: string
  content: React.ReactNode
}

type LightboxContext = { open: (index: number) => void }

const LightboxContext = React.createContext<LightboxContext | null>(null)

function Lightbox({ items, children }: { items: LightboxItem[]; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const item = items[index]
  const many = items.length > 1

  const step = React.useCallback(
    (by: number) => setIndex((current) => (current + by + items.length) % items.length),
    [items.length]
  )

  const context = React.useMemo<LightboxContext>(
    () => ({
      open: (next) => {
        setIndex(next)
        setOpen(true)
      },
    }),
    []
  )

  const stage = useStageTheme()
  return (
    <LightboxContext.Provider value={context}>
      {children}
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal className={stage}>
          <DialogPrimitive.Backdrop
            data-slot="lightbox-overlay"
            className="fixed inset-0 z-50 bg-background/90 duration-quick supports-backdrop-filter:backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 data-closed:duration-overlay data-open:ease-drum data-closed:ease-even"
          />
          <DialogPrimitive.Popup
            data-slot="lightbox-content"
            onKeyDown={(event) => {
              if (!many) return
              if (event.key === "ArrowRight") step(1)
              else if (event.key === "ArrowLeft") step(-1)
            }}
            className="fixed inset-0 z-50 grid grid-rows-[auto_minmax(0,1fr)_auto] gap-4 p-4 text-sm outline-none duration-quick sm:p-6 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 data-closed:duration-overlay data-open:ease-drum data-closed:ease-even"
          >
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="text-muted-foreground tabular-nums">
                {index + 1} of {items.length}
              </p>
              <DialogPrimitive.Close render={<Button variant="secondary" size="icon" aria-label="Close" />}>
                <XIcon />
              </DialogPrimitive.Close>
            </div>
            <div className="grid min-h-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
              {many ? (
                <Button variant="secondary" size="icon" aria-label="Previous" onClick={() => step(-1)}>
                  <ChevronLeftIcon />
                </Button>
              ) : (
                <span />
              )}
              {item && (
                <figure
                  key={item.id}
                  className="flex h-full min-h-0 flex-col items-center justify-center gap-3 animate-in fade-in-0 duration-quick"
                >
                  <div className="flex min-h-0 w-full flex-1 items-center justify-center [&>img]:max-h-full [&>img]:max-w-full [&>img]:rounded-xl [&>img]:object-contain [&>svg]:max-h-full [&>svg]:max-w-full">
                    {item.content}
                  </div>
                  <figcaption className="flex max-w-xl flex-col items-center gap-0.5 text-center">
                    <DialogPrimitive.Title className="font-medium text-foreground">{item.title}</DialogPrimitive.Title>
                    {item.caption && (
                      <DialogPrimitive.Description className="text-muted-foreground">{item.caption}</DialogPrimitive.Description>
                    )}
                  </figcaption>
                </figure>
              )}
              {many ? (
                <Button variant="secondary" size="icon" aria-label="Next" onClick={() => step(1)}>
                  <ChevronRightIcon />
                </Button>
              ) : (
                <span />
              )}
            </div>
            <span />
          </DialogPrimitive.Popup>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </LightboxContext.Provider>
  )
}

// A thumbnail that opens the Lightbox on its item.
function LightboxTrigger({
  index,
  className,
  ...props
}: React.ComponentProps<"button"> & { index: number }) {
  const context = React.useContext(LightboxContext)
  if (!context) throw new Error("LightboxTrigger must sit inside Lightbox.")
  return (
    <button
      type="button"
      data-slot="lightbox-trigger"
      onClick={() => context.open(index)}
      className={cn(
        "overflow-hidden rounded-xl ring-1 ring-border transition-opacity duration-quick hover:opacity-90",
        className
      )}
      {...props}
    />
  )
}

export { Lightbox, LightboxTrigger }
export type { LightboxItem }
