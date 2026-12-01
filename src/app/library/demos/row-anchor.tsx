"use client"

import { useEffect } from "react"

// With #id in the address, the stage scrolls to that demo row once it has
// its width (the wide stage zooms after mount); the window stays at the top.
// at "end" brings its foot into view instead of its top.
function RowAnchor({ id, at, hash = id }: { id: string; at: "start" | "end"; hash?: string }) {
  useEffect(() => {
    if (window.location.hash !== `#${hash}`) return
    const timer = window.setTimeout(() => {
      const element = document.getElementById(id)
      const viewport = element?.closest<HTMLElement>("[data-slot=scroll-progress-viewport]")
      if (!element || !viewport) return
      window.scrollTo(0, 0)
      const row = element.getBoundingClientRect()
      const box = viewport.getBoundingClientRect()
      viewport.scrollTop += at === "end" ? row.bottom - box.bottom + 24 : row.top - box.top - 24
    }, 300)
    return () => window.clearTimeout(timer)
  }, [id, at, hash])
  return null
}

export { RowAnchor }
