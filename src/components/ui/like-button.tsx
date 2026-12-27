"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cn } from "cn"

import { HeartIcon } from "@/components/icons"
import { RollingCounter } from "@/components/ui/rolling-counter"

// Like Button: a Toggle for a thing people like, with how many do. Pressed,
// the heart fills from its middle and gives a small spring, and only the
// digits that change roll. Taken back, it empties without any show.
// Reduced motion: the heart fills at once.

const likeCss = `
@keyframes antonio-like{0%{scale:.72}45%{scale:1.16}72%{scale:.96}}
[data-slot=like-button][data-pressed] [data-like=heart]{animation:antonio-like 400ms var(--ease-even)}
@media (prefers-reduced-motion:reduce){[data-slot=like-button] [data-like]{animation:none!important}}
[data-reduced-motion] [data-slot=like-button] [data-like]{animation:none!important}
`

function LikeButton({
  count,
  pressed: given,
  defaultPressed = false,
  onPressedChange,
  locale,
  className,
  "aria-label": ariaLabel = "Like",
  ...props
}: Omit<TogglePrimitive.Props, "children" | "className"> & {
  // How many like it, this person left out.
  count: number
  locale?: string
  className?: string
}) {
  const [inner, setInner] = React.useState(defaultPressed)
  const pressed = given ?? inner
  return (
    <TogglePrimitive
      data-slot="like-button"
      aria-label={ariaLabel}
      pressed={pressed}
      onPressedChange={(next, details) => {
        setInner(next)
        onPressedChange?.(next, details)
      }}
      className={cn(
        "inline-flex h-9 touch-target relative items-center gap-2 rounded-lg px-2.5 text-body outline-none transition-colors duration-quick hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <style href="antonio-like" precedence="default">
        {likeCss}
      </style>
      <span data-like="heart" className="relative size-5">
        <HeartIcon className={cn("size-5 transition-colors duration-quick", pressed && "text-destructive")} />
        <HeartIcon fill="currentColor" className={cn("absolute inset-0 size-5 text-destructive transition-[scale] duration-move ease-drum motion-reduce:transition-none", pressed ? "scale-100" : "scale-0")} />
      </span>
      <RollingCounter value={count + (pressed ? 1 : 0)} locale={locale} />
    </TogglePrimitive>
  )
}

export { LikeButton }
