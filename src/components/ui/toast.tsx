"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon } from "@/components/icons"
import { Spinner } from "@/components/ui/spinner"
import { useStageTheme, withStageTheme } from "@/components/ui/stage-theme"
import { useMergedRefs } from "@/components/ui/use-genie"
import { prefersReducedMotion, useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"

// How long a toast stays when the app doesn't say: an error stays until it is
// closed, since five seconds is too short to read what went wrong and act on
// it, and one with an action (Undo) stays ten. The rest leave after five. An
// app's own timeout always wins.
type Timed = { type?: string; timeout?: number; actionProps?: unknown }
const unsaid = (options: Timed) => options.timeout === undefined
function lasting<T extends Timed>(options: T, type = options.type): T {
  if (!unsaid(options)) return options
  if (type === "error") return { ...options, timeout: 0 }
  if (options.actionProps) return { ...options, timeout: 10000 }
  return options
}
// An update that changes the kind sets the time again, so an error that turns
// into a success leaves as one.
function lastingUpdate<T extends Timed>(updates: T): T {
  return updates.type !== undefined && unsaid(updates) ? { ...lasting(updates), timeout: lasting(updates).timeout } : updates
}

type ToastManager = ReturnType<typeof ToastPrimitive.createToastManager>

function withLasting<T extends Pick<ToastManager, "add" | "update" | "promise">>(manager: T): T {
  const add: ToastManager["add"] = (options) => manager.add(lasting(options))
  const update: ToastManager["update"] = (id, updates) =>
    manager.update(id, typeof updates === "function" ? (previous) => lastingUpdate(updates(previous as never)) : lastingUpdate(updates))
  const promise: ToastManager["promise"] = (value, options) =>
    manager.promise(value, {
      ...options,
      error: (reason) => {
        const error = typeof options.error === "function" ? options.error(reason) : options.error
        return lasting(typeof error === "string" ? { description: error } : error, "error")
      },
    })
  return { ...manager, add, update, promise }
}

const createToastManager = ((...args) => withLasting(ToastPrimitive.createToastManager(...args))) as typeof ToastPrimitive.createToastManager

const useToastManager = (() => {
  const manager = ToastPrimitive.useToastManager()
  return React.useMemo(() => withLasting(manager), [manager])
}) as typeof ToastPrimitive.useToastManager

const toast = createToastManager()

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />
}

// The portal carries a Reduced motion scope, as Dialog's does.
function ToastPortal({ className, ...props }: ToastPrimitive.Portal.Props) {
  const stage = useStageTheme()
  const reducedScope = useReducedMotionAttribute()
  return (
    <ToastPrimitive.Portal
      {...reducedScope}
      data-slot="toast-portal"
      className={withStageTheme(stage, className)}
      {...props}
    />
  )
}

function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      // Over App Shell's bar or Glass Nav at the foot of a phone, or the page's button at the foot in its place.
      className={cn(
        "pointer-events-none fixed inset-x-4 bottom-4 z-50 [body:has([data-slot=app-shell-phone-footer])_&]:max-[64rem]:bottom-22 [body:has(nav[data-slot=glass-nav])_&]:max-md:bottom-24 [body:has(nav[data-slot=app-shell-dock])_&]:max-[42rem]:bottom-22 [body:has([data-slot=app-shell-dock-row])_&]:max-[80rem]:bottom-22 [body:has([data-slot=app-shell-dock-row]):has([data-slot=app-shell-phone-footer])_&]:max-[64rem]:bottom-38 print:hidden mx-auto w-auto max-w-sm outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

// Arriving: a small Genie out of the bottom right
// corner on two critically damped springs (no overshoot), as the Genie's
// front and back edges: the front (the toast's height) settles in about
// 180ms, the back (its width) in about 250ms.
const front = { k: 1296, c: 72 }
const back = { k: 676, c: 52 }

function springFrames() {
  const dt = 1 / 240
  let pf = 0
  let vf = 0
  let pb = 0
  let vb = 0
  const frames: { pf: number; pb: number }[] = [{ pf, pb }]
  for (let i = 1; i <= 120; i++) {
    for (let s = 0; s < 4; s++) {
      vf += (-front.k * (pf - 1) - front.c * vf) * dt
      pf += vf * dt
      vb += (-back.k * (pb - 1) - back.c * vb) * dt
      pb += vb * dt
    }
    frames.push({ pf, pb })
    if (1 - pf < 0.01 && 1 - pb < 0.01) break
  }
  frames.push({ pf: 1, pb: 1 })
  return frames
}

const pour = springFrames()
const pourMs = ((pour.length - 1) * 1000) / 60

// The back spring as a CSS easing, for the stack peel: the deck fans out and
// folds back on the same spring the toast arrives on.
const peel = `linear(${pour.map(({ pb }) => pb.toFixed(3)).join(", ")})`

// Height on the front spring and width on the back one, from the bottom
// right corner, fading in as it opens. Reduced motion: the fade alone (CSS).
function pourFromCorner(element: HTMLElement | null) {
  if (!element) return
  element.style.setProperty("--toast-peel", peel)
  element.style.setProperty("--toast-peel-duration", `${Math.round(pourMs)}ms`)
  if (prefersReducedMotion(element)) return
  element.animate(
    pour.map(({ pf, pb }) => ({
      scale: `${0.1 + 0.9 * pb} ${0.1 + 0.9 * pf}`,
      opacity: Math.min(1, pb / 0.45),
      transformOrigin: "100% 100%",
    })),
    { duration: pourMs, easing: "linear" }
  )
}

// The stack: toasts sit as a deck, each one further back 0.1 smaller and
// peeking 12px above the one in front (Base UI's data-expanded and
// --toast-index). Hovering or focusing the stack fans them out into a list
// with 12px gaps on the toast's own spring, and leaving folds them back. A
// toast arrives out of the corner (pourFromCorner) and leaves by sliding back
// out to the right, off the window's edge, 200 on the even curve (quicker
// than it came in), fading over the last 100; swiped,
// it travels off the way it was swiped. Reduced motion: nothing travels,
// toasts fade in and out and the fanned list shows at once.
function Toast({ className, ref, ...props }: ToastPrimitive.Root.Props) {
  const root = useMergedRefs(pourFromCorner, ref)
  return (
    <ToastPrimitive.Root
      ref={root}
      data-slot="toast"
      className={cn(
        "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-xl border border-popover-border bg-popover text-popover-foreground shadow-paper will-change-transform outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
        "[--gap:--spacing(3)] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:--spacing(3)] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
        "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_var(--toast-peel-duration,var(--duration-move))_var(--toast-peel,var(--ease-drum)),opacity_var(--duration-overlay)_var(--ease-even),height_var(--duration-quick)_var(--ease-even)] motion-reduce:[transition:opacity_var(--duration-quick)_var(--ease-even)] motion-reduce:data-starting-style:opacity-0 motion-reduce:data-ending-style:opacity-0",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "data-limited:opacity-0 data-starting-style:[transform:none]",
        "data-ending-style:opacity-0",
        // Leaving on its own (not swiped): back out to the right on translate,
        // which composes with the stack's transform (the stack's transform
        // loses its height while a toast leaves, so it cannot carry this).
        "motion-safe:not-data-[swipe-direction]:data-ending-style:[translate:calc(100%+--spacing(8))_0] motion-safe:not-data-[swipe-direction]:data-ending-style:[transition:translate_var(--duration-leave)_var(--ease-even),transform_var(--duration-leave)_var(--ease-even),opacity_var(--duration-overlay)_var(--ease-even)_var(--duration-overlay),height_var(--duration-quick)_var(--ease-even)]",
        "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        className
      )}
      {...props}
    />
  )
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-quick ease-drum data-behind:opacity-0 data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ToastAction({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(
        "relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <XIcon aria-hidden="true" />
      )}
    </ToastPrimitive.Close>
  )
}

// Status tones for the icon only, from the status tokens in globals.css.
const statusTone = {
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  error: "text-destructive",
}

function ToastIcon({ type }: { type: string | undefined }) {
  let icon: React.ReactNode = null

  if (type === "success") {
    icon = <CircleCheckIcon className={statusTone.success} aria-hidden="true" />
  }

  if (type === "info") {
    icon = <InfoIcon className={statusTone.info} aria-hidden="true" />
  }

  if (type === "warning") {
    icon = <TriangleAlertIcon className={statusTone.warning} aria-hidden="true" />
  }

  if (type === "error") {
    icon = <OctagonXIcon className={statusTone.error} aria-hidden="true" />
  }

  if (type === "loading") {
    icon = <Spinner variant="bars" aria-hidden="true" />
  }

  if (!icon) {
    return null
  }

  return (
    <span
      data-slot="toast-icon"
      className="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
    </span>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((toastItem) => (
    <Toast key={toastItem.id} toast={toastItem}>
      <ToastContent>
        <ToastIcon type={toastItem.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

function Toaster({
  children,
  toastManager = toast,
  ...props
}: ToastPrimitive.Provider.Props) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}
