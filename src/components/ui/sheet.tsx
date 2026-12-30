"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { asChild, type AsChild } from "@/components/ui/as-child"
import { Button } from "@/components/ui/button"
import { useStageTheme, withStageTheme } from "@/components/ui/stage-theme"
import { XIcon } from "@/components/icons"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger(props: AsChild<SheetPrimitive.Trigger.Props>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...asChild(props)} />
}

function SheetClose(props: AsChild<SheetPrimitive.Close.Props>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...asChild(props)} />
}

function SheetPortal({ className, ...props }: SheetPrimitive.Portal.Props) {
  const stage = useStageTheme()
  return <SheetPrimitive.Portal data-slot="sheet-portal" className={withStageTheme(stage, className)} {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-scrim transition-opacity duration-quick data-ending-style:duration-overlay data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      {...props}
    />
  )
}

// The Close button's place: the top corner of what is on screen, however far
// a long sheet has scrolled. It is the last thing in the box, so it is pulled
// up from the end (a sticky top would let go after one screen), and drawn 48
// higher than it stands so it adds nothing to scroll to. It takes no room:
// the box's own gap and padding are given back. A box laid out as a grid
// keeps it in the corner of the page, as a grid gives a sticky part one row
// to move in.
const corner =
  "pointer-events-none sticky bottom-[calc(100%-(--spacing(12))+var(--box-pad))] z-10 mx-[calc(var(--box-pad)*-1)] mt-[calc(var(--box-gap)*-1)] h-0 shrink-0 -translate-y-12 [.grid>&]:absolute [.grid>&]:top-0 [.grid>&]:right-0 [.grid>&]:bottom-auto [.grid>&]:m-0 [.grid>&]:translate-y-0"

function boxRoom(classes: string) {
  const step = (name: RegExp) => classes.split(" ").findLast((each) => name.test(each))?.replace(/^\D+/, "") ?? "0"
  return { "--box-gap": `calc(var(--spacing) * ${step(/^gap-[\d.]+$/)})`, "--box-pad": `calc(var(--spacing) * ${step(/^p-[\d.]+$/)})` } as React.CSSProperties
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  closeLabel = "Close",
  floating = false,
  container,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left"
  // A left or right sheet that floats inside the window instead of sitting
  // on its edge (added): 16 in from the edges (8 on a phone), every corner
  // rounded 12, a border all round and the menu shadow. The calm frame's
  // contents panel (a reader).
  floating?: boolean
  // Where the sheet mounts (added): a box with a transform keeps it inside.
  container?: SheetPrimitive.Portal.Props["container"]
  showCloseButton?: boolean
  // The close button's name for screen readers (added): an app's own language.
  closeLabel?: string
}) {
  const classes = cn(
    "fixed z-50 flex scroll-pt-12 scroll-pb-24 flex-col gap-4 overflow-y-auto overscroll-contain bg-popover bg-clip-padding text-sm wrap-break-word text-popover-foreground transition duration-move ease-even data-ending-style:duration-leave motion-reduce:transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:max-h-[calc(100dvh-(--spacing(10)))] data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-10 data-[side=bottom]:data-starting-style:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:-translate-x-10 data-[side=left]:data-starting-style:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-10 data-[side=right]:data-starting-style:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:max-h-[calc(100dvh-(--spacing(10)))] data-[side=top]:border-b data-[side=top]:data-ending-style:-translate-y-10 data-[side=top]:data-starting-style:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    floating &&
      "rounded-xl border border-(--panel-edge) shadow-paper data-floating:data-[side=left]:inset-y-2 data-floating:data-[side=left]:left-2 data-floating:data-[side=left]:h-auto data-floating:data-[side=right]:inset-y-2 data-floating:data-[side=right]:right-2 data-floating:data-[side=right]:h-auto max-sm:data-floating:data-[side=left]:right-2 max-sm:data-floating:data-[side=left]:w-auto max-sm:data-floating:data-[side=right]:left-2 max-sm:data-floating:data-[side=right]:w-auto sm:data-floating:data-[side=left]:inset-y-4 sm:data-floating:data-[side=left]:left-4 sm:data-floating:data-[side=right]:inset-y-4 sm:data-floating:data-[side=right]:right-4",
    typeof className === "string" && className
  )
  return (
    <SheetPortal container={container}>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-surface="overlay"
        data-side={side}
        data-floating={floating || undefined}
        className={typeof className === "function" ? (state) => cn(classes, className(state)) : classes}
        {...props}
      >
        {children}
        {showCloseButton && (
          <div className={corner} style={boxRoom(classes)}>
            <SheetPrimitive.Close
              data-slot="sheet-close"
              render={
                <Button
                  variant="ghost"
                  className="pointer-events-auto absolute top-3 right-3 bg-popover"
                  size="icon-sm"
                />
              }
            >
              <XIcon
              />
              <span className="sr-only">{closeLabel}</span>
            </SheetPrimitive.Close>
          </div>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("sticky bottom-0 mt-auto flex flex-col gap-2 bg-popover p-4 pb-[max(--spacing(4),env(safe-area-inset-bottom))]", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
