"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import "@/app/landing/landing.css"
import { PageTransition } from "@/app/page-transition"
import { AntonioMark } from "@/components/antonio-mark"
import { ArrowRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// The front door: the mark in thirty-one materials on a ribbon that twists
// past, the name, and the way in. The ribbon loads on its own after the page.
// Where it cannot be drawn, a still picture of it stands in.
function Landing() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [round, setRound] = useState(0) // a fresh canvas each time the graphics card lets go of one
  const [plain, setPlain] = useState(false)

  useEffect(() => {
    const ribbon = canvas.current
    if (!ribbon) return
    let left = false
    let made: { remove: () => void } | null = null
    const giveUp = () => !left && setPlain(true)
    const again = () => (round < 2 ? setRound(round + 1) : giveUp())
    import("@/app/landing/ribbon").then(({ createRibbon }) => {
      if (left) return
      made = createRibbon(ribbon, prefersReducedMotion(ribbon), again)
      if (!made) giveUp()
    }, giveUp)
    return () => {
      left = true
      made?.remove()
    }
  }, [round, plain])

  return (
    <PageTransition>
      <main data-page-content="" data-plain={plain || undefined} className="landing relative h-dvh min-h-80 overflow-hidden">
        <div role="img" aria-label="António's logo in many materials, on a ribbon of tiles." className="landing-still absolute inset-0" />
        {!plain && (
          <canvas
            key={round}
            ref={canvas}
            tabIndex={0}
            // the ring is for someone who came by keyboard, not for a click followed by any key
            onPointerDown={(event) => event.currentTarget.toggleAttribute("data-touched", true)}
            onBlur={(event) => event.currentTarget.toggleAttribute("data-touched", false)}
            role="img"
            aria-label="António's logo in thirty-one materials, on a ribbon of tiles. The arrow keys move it, Enter opens the tile in the middle into its layers, Escape closes it."
            className="absolute inset-0 size-full outline-none select-none focus-visible:not-data-touched:ring-2 focus-visible:not-data-touched:ring-ring focus-visible:not-data-touched:ring-inset"
          />
        )}
        <h1 className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 site-md font-strong md:top-6 md:left-6">
          <AntonioMark tile size={32} />
          António
        </h1>
        <Button size="xl" nativeButton={false} render={<Link href="/catalogue" />} className="absolute right-5 bottom-5 md:right-6 md:bottom-6">
          Catalogue
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </main>
    </PageTransition>
  )
}

export { Landing }
