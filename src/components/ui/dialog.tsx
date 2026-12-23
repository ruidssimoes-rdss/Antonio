"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { asChild, type AsChild } from "@/components/ui/as-child"
import { Button } from "@/components/ui/button"
import { useStageTheme, withStageTheme } from "@/components/ui/stage-theme"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { XIcon } from "@/components/icons"

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: AsChild<DialogPrimitive.Trigger.Props>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...asChild(props)} />
}

// The portal carries a Reduced motion scope (a Motion stage's switch) to
// the overlay and the dialog, as Popover and Select do.
function DialogPortal({ className, ...props }: DialogPrimitive.Portal.Props) {
  const stage = useStageTheme()
  const reducedScope = useReducedMotionAttribute()
  return (
    <DialogPrimitive.Portal
      {...reducedScope}
      data-slot="dialog-portal"
      className={withStageTheme(stage, className)}
      {...props}
    />
  )
}

function DialogClose(props: AsChild<DialogPrimitive.Close.Props>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...asChild(props)} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-scrim transition-opacity duration-quick ease-drum data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-overlay data-ending-style:ease-even supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      {...props}
    />
  )
}

// On a phone it comes up from the bottom edge, as wide as the screen, where a
// thumb reaches it: it travels 40 and fades (only fades with reduced motion),
// and scrolls inside itself when it is taller than the window. The foot keeps
// clear of the phone's own bar (--dialog-foot).
const bottom =
  "max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-0 max-sm:max-h-[calc(100dvh-(--spacing(10)))] max-sm:max-w-none! max-sm:translate-x-0 max-sm:translate-y-0 max-sm:overflow-y-auto max-sm:overscroll-contain max-sm:rounded-b-none max-sm:pb-(--dialog-foot) max-sm:[--dialog-foot:max(--spacing(4),env(safe-area-inset-bottom))] max-sm:transition max-sm:duration-move max-sm:ease-even max-sm:data-starting-style:translate-y-10 max-sm:data-ending-style:translate-y-10 max-sm:data-ending-style:duration-leave max-sm:motion-reduce:translate-y-0! max-sm:motion-reduce:transition-opacity"

function DialogContent({
  className,
  children,
  showCloseButton = true,
  phone = "sheet",
  ...props
}: DialogPrimitive.Popup.Props & {
  // Under 640 (added): "sheet" comes up from the bottom edge, "center" keeps
  // the box in the window, for one that is placed by hand (Command).
  phone?: "sheet" | "center"
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-surface="overlay"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-(--spacing(8)))] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-paper transition-opacity duration-quick ease-drum data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-overlay data-ending-style:ease-even outline-none sm:max-w-sm",
          phone === "sheet" && bottom,
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-2 right-2"
                size="icon-sm"
              />
            }
          >
            <XIcon
            />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 max-sm:-mb-[var(--dialog-foot,--spacing(4))] max-sm:pb-[var(--dialog-foot,--spacing(4))] sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
