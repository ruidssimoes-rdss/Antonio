"use client"

import * as React from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Toolbar: Base UI Toolbar with António's buttons and Toggle Groups inside.
// One Tab stop for the whole bar; the arrow keys move between its items.
// Put a ToolbarButton in a ToggleGroupItem's
// place with render, and use a ToolbarButton as a menu's trigger.
// variant="dock": the button under the pointer grows (see useDock).
// docked is for a task's screen (a test, an exam part): below 640 the bar
// runs the full width of the window at its bottom edge, clear of a phone's
// home bar, with controls 44 tall spread along it; from 640 it is the bar it
// always is. Leave room for it under the page's last line (pb-28).

// Dock magnification. The button under the pointer grows to 1.2; each step
// of one button further away keeps 40 percent of that (about 1.08, then
// 1.03), a smooth falloff by distance. Buttons grow from their centre, so
// the grown one stays inside the dock's outline (1.2 of 28 is 33.6, inside
// the bar's 36 less its border), and move apart so they never overlap; the
// bar widens by the same amount on both sides. Following the pointer: 150 on
// the drum curve; settling back: 300 on the drum curve.
const dockScale = 0.2
const dockFalloff = 0.4

const DockContext = React.createContext(false)

function useDock(root: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  React.useEffect(() => {
    const bar = root.current
    if (!enabled || !bar) return
    const backdrop = bar.querySelector<HTMLElement>("[data-slot=toolbar-dock-backdrop]")
    const items = () => Array.from(bar.querySelectorAll<HTMLElement>("[data-slot=toolbar-button]"))
    const hoverless = window.matchMedia("(hover: none)")

    const apply = (x: number | null, duration: string) => {
      const buttons = items()
      const transition = `transform var(${duration}) var(--ease-drum)`
      if (x === null) {
        buttons.forEach((button) => {
          button.style.transition = transition
          button.style.transform = ""
        })
        if (backdrop) {
          backdrop.style.transition = `left var(${duration}) var(--ease-drum), right var(${duration}) var(--ease-drum)`
          backdrop.style.left = "0px"
          backdrop.style.right = "0px"
        }
        return
      }
      // Rest positions: offsetLeft ignores transforms, so they never drift.
      const centres = buttons.map((button) => button.offsetLeft + button.offsetWidth / 2)
      const pitch = centres.length > 1 ? centres[1] - centres[0] : (buttons[0]?.offsetWidth ?? 28)
      const strengths = centres.map((centre) => dockFalloff ** (Math.abs(x - centre) / pitch))
      const extras = buttons.map((button, index) => strengths[index] * dockScale * button.offsetWidth)
      const total = extras.reduce((sum, extra) => sum + extra, 0)
      let before = 0
      buttons.forEach((button, index) => {
        const shift = before + extras[index] / 2 - total / 2
        before += extras[index]
        const strength = strengths[index]
        button.style.transition = transition
        button.style.transform = `translate(${shift}px, 0px) scale(${1 + dockScale * strength})`
      })
      if (backdrop) {
        backdrop.style.transition = `left var(${duration}) var(--ease-drum), right var(${duration}) var(--ease-drum)`
        backdrop.style.left = `${-total / 2}px`
        backdrop.style.right = `${-total / 2}px`
      }
    }

    const still = () => hoverless.matches || prefersReducedMotion(bar)

    let hovering = false
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || still()) return
      hovering = true
      apply(event.clientX - bar.getBoundingClientRect().left, "--duration-quick")
    }
    const leave = () => {
      hovering = false
      const focused = document.activeElement
      if (focused instanceof HTMLElement && bar.contains(focused) && focused.matches(":focus-visible") && !still()) {
        apply(focused.offsetLeft + focused.offsetWidth / 2, "--duration-move")
      } else {
        apply(null, "--duration-move")
      }
    }
    // Keyboard focus gives the focused button the hovered size.
    const focusIn = (event: FocusEvent) => {
      const target = event.target
      if (hovering || still() || !(target instanceof HTMLElement) || !target.matches(":focus-visible")) return
      const button = target.closest<HTMLElement>("[data-slot=toolbar-button]")
      if (button) apply(button.offsetLeft + button.offsetWidth / 2, "--duration-quick")
    }
    const focusOut = (event: FocusEvent) => {
      if (hovering) return
      if (!(event.relatedTarget instanceof Node) || !bar.contains(event.relatedTarget)) apply(null, "--duration-move")
    }

    bar.addEventListener("pointermove", move)
    bar.addEventListener("pointerleave", leave)
    bar.addEventListener("focusin", focusIn)
    bar.addEventListener("focusout", focusOut)
    return () => {
      bar.removeEventListener("pointermove", move)
      bar.removeEventListener("pointerleave", leave)
      bar.removeEventListener("focusin", focusIn)
      bar.removeEventListener("focusout", focusOut)
    }
  }, [root, enabled])
}

function Toolbar({
  className,
  variant = "default",
  docked = false,
  children,
  ref,
  ...props
}: ToolbarPrimitive.Root.Props & {
  variant?: "default" | "dock"
  // Below 640: full width, on the bottom edge of the window.
  docked?: boolean
}) {
  const root = React.useRef<HTMLDivElement | null>(null)
  const dock = variant === "dock"
  useDock(root, dock)
  return (
    <ToolbarPrimitive.Root
      ref={(element: HTMLDivElement | null) => {
        root.current = element
        if (typeof ref === "function") ref(element)
        else if (ref) ref.current = element
      }}
      data-slot="toolbar"
      data-variant={variant}
      data-docked={docked || undefined}
      className={cn(
        "flex w-fit items-center gap-1 rounded-lg p-1 data-[orientation=vertical]:flex-col",
        // Under a finger the bar stays as slim as it is, and each button
        // answers in the area around it.
        "[--size-control-text:--spacing(3.25)] [--size-control:--spacing(7)] **:data-[slot=toolbar-button]:relative **:data-[slot=toolbar-button]:touch-target",
        // The dock draws its bar on a layer behind the buttons, so the bar
        // can widen while they grow.
        dock ? "relative isolate items-end" : "border bg-background",
        docked &&
          "max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-20 max-sm:w-full max-sm:max-w-none max-sm:justify-between max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:px-3 max-sm:pt-1.5 max-sm:pb-[calc(--spacing(1.5)+env(safe-area-inset-bottom))] max-sm:shadow-none max-sm:[--size-control:--spacing(11)] max-sm:*:data-[slot=toolbar-separator]:hidden",
        className
      )}
      {...props}
    >
      {dock && (
        <span
          aria-hidden="true"
          data-slot="toolbar-dock-backdrop"
          className="absolute inset-y-0 left-0 right-0 -z-10 rounded-lg border bg-background"
        />
      )}
      <DockContext value={dock}>{children}</DockContext>
    </ToolbarPrimitive.Root>
  )
}

// A ghost Button at control height by default; render swaps in a Toggle
// Group item, a menu trigger or any other António control. tooltip shows
// the label above the button, as the header dock does.
function ToolbarButton({
  render,
  size,
  tooltip,
  className,
  ...props
}: ToolbarPrimitive.Button.Props & { size?: "default" | "icon"; tooltip?: string }) {
  const dock = React.use(DockContext)
  const button = (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      render={render ?? <Button variant="ghost" size={size} />}
      className={className}
      {...props}
    />
  )
  if (!tooltip) return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      {/* In a dock, clear of the grown button (3px higher) and the bar. */}
      <TooltipContent sideOffset={dock ? 14 : undefined}>{tooltip}</TooltipContent>
    </Tooltip>
  )
}

function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return <ToolbarPrimitive.Group data-slot="toolbar-group" className={cn("flex items-center gap-1", className)} {...props} />
}

function ToolbarSeparator({ className, ...props }: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn("mx-0.5 h-4 w-px shrink-0 bg-border data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-4", className)}
      {...props}
    />
  )
}

export { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator }
