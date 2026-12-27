"use client"

import * as React from "react"
import { cn } from "cn"

// Keycap: a key big enough to press, for showing a shortcut on a site or in a
// first tour. It goes down under the pointer and with the real key on the
// keyboard, and comes back up on its own. Kbd is the one for a line of text.
// Reduced motion: it changes shade and does not travel.

function Keycap({
  code,
  onPress,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "onClick"> & {
  // The key it stands for, as KeyboardEvent.key gives it: "n", "Shift".
  // Left out, it only answers the pointer.
  code?: string
  onPress?: () => void
}) {
  const [down, setDown] = React.useState(false)
  const root = React.useRef<HTMLButtonElement>(null)
  const press = React.useRef(onPress)
  React.useEffect(() => {
    press.current = onPress
  })
  React.useEffect(() => {
    if (!code) return
    const element = root.current
    let seen = false
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry?.isIntersecting ?? false
    })
    if (element) watch.observe(element)
    const same = (event: KeyboardEvent) => event.key.toLowerCase() === code.toLowerCase()
    const onDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (!seen || !same(event) || event.repeat || event.metaKey || event.ctrlKey || target.closest("input, textarea, select, [contenteditable=true]")) return
      setDown(true)
      press.current?.()
    }
    const onUp = (event: KeyboardEvent) => same(event) && setDown(false)
    const onBlur = () => setDown(false)
    window.addEventListener("keydown", onDown)
    window.addEventListener("keyup", onUp)
    window.addEventListener("blur", onBlur)
    return () => {
      watch.disconnect()
      window.removeEventListener("keydown", onDown)
      window.removeEventListener("keyup", onUp)
      window.removeEventListener("blur", onBlur)
    }
  }, [code])
  return (
    <button
      ref={root}
      type="button"
      data-slot="keycap"
      data-down={down || undefined}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      onPointerCancel={() => setDown(false)}
      onClick={onPress}
      className={cn("group/key relative h-20 min-w-20 rounded-2xl bg-control-edge pb-2 text-[length:var(--text-lead)] leading-(--text-lead--line-height) text-foreground outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <span className="flex h-full items-start rounded-2xl bg-card p-3 ring-1 ring-control-edge transition-transform duration-move ease-spring ring-inset group-data-down/key:translate-y-1.5 group-data-down/key:bg-muted group-data-down/key:duration-overlay group-data-down/key:ease-even motion-reduce:transform-none">{children}</span>
    </button>
  )
}

export { Keycap }
