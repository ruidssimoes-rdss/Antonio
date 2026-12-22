"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

// Centres what it holds at its real size, and makes it smaller only when it
// would not fit. Nothing shows until it has been measured, so nothing jumps.
function Fit({ pad = 18, children }: { pad?: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  useEffect(() => {
    const outer = box.current
    const held = inner.current
    if (!outer || !held) return
    const fit = () => {
      if (!held.offsetWidth || !held.offsetHeight) return
      setScale(Math.min(1, (outer.clientWidth - pad * 2) / held.offsetWidth, (outer.clientHeight - pad * 2) / held.offsetHeight))
    }
    const observer = new ResizeObserver(fit)
    observer.observe(outer)
    observer.observe(held)
    return () => observer.disconnect()
  }, [pad])
  return (
    <div ref={box} className="relative size-full">
      <div ref={inner} style={{ scale: scale ?? 1, opacity: scale === null ? 0 : 1 }} className="absolute top-1/2 left-1/2 w-max -translate-1/2">
        {children}
      </div>
    </div>
  )
}

export { Fit }
