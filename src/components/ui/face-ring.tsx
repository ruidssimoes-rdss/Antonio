import * as React from "react"
import { cn } from "cn"

// Face Ring: a ring round an Avatar that means something: how much of today
// is done, how full a week is. It closes as the work does and turns to the
// success colour when it is whole. Never put it on for looks.
// label says it in words. Reduced motion: the ring steps.

function FaceRing({
  value,
  total,
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  value: number
  total: number
  // "2 of 4 done today"
  label: string
}) {
  const part = total ? Math.min(1, Math.max(0, value / total)) : 0
  return (
    <span data-slot="face-ring" role="img" aria-label={label} className={cn("relative inline-flex rounded-full p-1", className)} {...props}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
        <circle cx="32" cy="32" r="30.5" strokeWidth="2.5" className="stroke-control-edge" />
        <circle
          cx="32"
          cy="32"
          r="30.5"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${part * 100} 100`}
          className={cn("transition-[stroke-dasharray,stroke] duration-theme ease-drum motion-reduce:transition-none", part === 0 && "opacity-0", part === 1 ? "stroke-success" : "stroke-foreground")}
        />
      </svg>
      {children}
    </span>
  )
}

export { FaceRing }
