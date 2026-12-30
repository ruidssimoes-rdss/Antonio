"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import { cn } from "cn"

import { asChild, type AsChild } from "@/components/ui/as-child"
import { Button } from "@/components/ui/button"
import { useStageTheme, withStageTheme } from "@/components/ui/stage-theme"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger(props: AsChild<AlertDialogPrimitive.Trigger.Props>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...asChild(props)} />
  )
}

// The portal carries a Reduced motion scope, as Dialog's does.
function AlertDialogPortal({ className, ...props }: AlertDialogPrimitive.Portal.Props) {
  const stage = useStageTheme()
  const reducedScope = useReducedMotionAttribute()
  return (
    <AlertDialogPrimitive.Portal
      {...reducedScope}
      data-slot="alert-dialog-portal"
      className={withStageTheme(stage, className)}
      {...props}
    />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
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
  "max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-0 max-sm:max-h-[calc(100dvh-(--spacing(10)))] max-sm:max-w-none! max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:not-has-data-[slot=alert-dialog-footer]:pb-(--dialog-foot) max-sm:[--dialog-foot:max(--spacing(4),env(safe-area-inset-bottom))] max-sm:transition max-sm:duration-move max-sm:ease-even max-sm:data-starting-style:translate-y-10 max-sm:data-ending-style:translate-y-10 max-sm:data-ending-style:duration-leave max-sm:motion-reduce:translate-y-0! max-sm:motion-reduce:transition-opacity"

function AlertDialogContent({
  className,
  size = "default",
  phone = "sheet",
  ...props
}: AlertDialogPrimitive.Popup.Props & {
  // Under 640 (added): "sheet" comes up from the bottom edge, "center" keeps
  // the box in the window.
  phone?: "sheet" | "center"
  size?: "default" | "sm"
}) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-surface="overlay"
        data-size={size}
        className={cn(
          "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-(--spacing(8)))] w-full -translate-x-1/2 -translate-y-1/2 scroll-pb-24 flex-col gap-4 overflow-y-auto overscroll-contain rounded-xl has-data-[slot=alert-dialog-footer]:pb-0 bg-popover p-4 wrap-break-word text-popover-foreground shadow-paper transition-opacity *:shrink-0 duration-quick ease-drum data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-overlay data-ending-style:ease-even outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm",
          phone === "sheet" && bottom,
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "sticky bottom-0 -mx-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-popover bg-linear-to-b from-muted/50 to-muted/50 p-4 max-sm:pb-[var(--dialog-foot,--spacing(4))] group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "font-heading text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="alert-dialog-action"
      className={cn(className)}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AsChild<AlertDialogPrimitive.Close.Props> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      render={<Button variant={variant} size={size} />}
      {...asChild(props)}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
