"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

// A page as a tile draws it: 188 across. Everything on it keeps its share of
// the page as the page grows, so a tile reads the same at every width.
const page = 188

// Centres what it holds on the page, small: at three quarters of its size at
// most, inside a margin, and no taller than a third of the page. A frame of a
// whole screen (wide) runs nearly from edge to edge. Nothing shows until it
// has been measured, so nothing jumps.
function Fit({ wide = false, children }: { wide?: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  useEffect(() => {
    const outer = box.current
    const held = inner.current
    if (!outer || !held) return
    const fit = () => {
      if (!held.offsetWidth || !held.offsetHeight) return
      const share = outer.clientWidth / page
      setScale(share * Math.min(0.75, (wide ? 176 : 162) / held.offsetWidth, (wide ? 200 : 80) / held.offsetHeight))
    }
    const observer = new ResizeObserver(fit)
    observer.observe(outer)
    observer.observe(held)
    return () => observer.disconnect()
  }, [wide])
  return (
    <div ref={box} className="relative size-full">
      <div ref={inner} style={{ scale: scale ?? 1, opacity: scale === null ? 0 : 1 }} className="absolute top-1/2 left-1/2 w-max -translate-1/2">
        {children}
      </div>
    </div>
  )
}

export { Fit }
