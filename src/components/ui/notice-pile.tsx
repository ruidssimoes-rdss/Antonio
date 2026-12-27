"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Notice Pile: the notices that came while someone was away, as one pile on a
// page. It drops open one by one, the first first, and folds from the bottom.
// Toast is for what happens now; this is for what already did.
// Reduced motion: the pile opens and folds at once.

type Notice = { id: string; media?: React.ReactNode; title: React.ReactNode; line?: React.ReactNode; time?: React.ReactNode }

const row = 68
const noticePileLabels = { show: "Show {count}", fold: "Fold" }

function NoticePile({
  notices,
  open: given,
  onOpenChange,
  labels: words,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  // The newest first.
  notices: Notice[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
  labels?: Partial<typeof noticePileLabels>
}) {
  const labels = { ...noticePileLabels, ...words }
  const [inner, setInner] = React.useState(false)
  const open = given ?? inner
  const list = React.useId()
  const toggle = () => {
    setInner(!open)
    onOpenChange?.(!open)
  }
  return (
    <div data-slot="notice-pile" className={cn("flex w-full flex-col items-center", className)} {...props}>
      <ul
        id={list}
        onClick={open ? undefined : toggle}
        style={{ height: open ? notices.length * row : row + Math.min(notices.length - 1, 2) * 8 }}
        className={cn("relative w-full transition-[height] duration-theme ease-drum motion-reduce:transition-none", !open && "cursor-pointer")}
      >
        {notices.map((notice, i) => {
          const back = Math.min(i, 2)
          return (
            <li
              key={notice.id}
              inert={!open && i > 0}
              style={{
                zIndex: notices.length - i,
                transform: open ? `translateY(${i * row}px)` : `translateY(${back * 8}px) scale(${1 - back * 0.05})`,
                transitionDelay: `${(open ? i : notices.length - 1 - i) * 45}ms`,
              }}
              className={cn(
                "absolute inset-x-0 top-0 flex h-16 origin-bottom items-center gap-3 rounded-xl bg-card px-4 text-sm ring-1 ring-(--raised-edge) transition-[transform,opacity] duration-theme ease-spring motion-reduce:transition-none",
                !open && i > 2 && "opacity-0"
              )}
            >
              <span className={cn("contents *:transition-opacity *:duration-quick", !open && i > 0 && "*:opacity-0")}>
                {notice.media}
                <span className="min-w-0 flex-1 leading-5">
                  <span className="block truncate font-medium">{notice.title}</span>
                  {notice.line && <span className="block truncate text-muted-foreground">{notice.line}</span>}
                </span>
                {notice.time && <span className="shrink-0 text-xs text-muted-foreground">{notice.time}</span>}
              </span>
            </li>
          )
        })}
      </ul>
      {notices.length > 1 && (
        <Button variant="ghost" aria-expanded={open} aria-controls={list} onClick={toggle} className="mt-2">
          {open ? labels.fold : labels.show.replace("{count}", String(notices.length))}
          <ChevronDownIcon className={cn("transition-transform duration-move ease-even motion-reduce:transition-none", open && "rotate-180")} />
        </Button>
      )}
    </div>
  )
}

export { NoticePile, noticePileLabels }
export type { Notice }
