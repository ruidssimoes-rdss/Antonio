"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"

import "@/app/landing/landing.css"
import { PageTransition } from "@/app/page-transition"
import { AntonioMark } from "@/components/antonio-mark"
import { ArrowRightIcon } from "@/components/icons"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

const focus = "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"

// The front door: the mark in fourteen materials on a ring that turns, the
// name, and the way in. The ring loads on its own after the page.
function Landing() {
  const room = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const [main, ring] = [room.current, canvas.current]
    if (!main || !ring) return
    let left = false
    let made: { remove: () => void } | null = null
    const plain = () => main.setAttribute("data-plain", "")
    import("@/app/landing/ring").then(({ createRing }) => {
      if (left) return
      made = createRing(ring, prefersReducedMotion(ring))
      if (!made) plain()
    }, plain)
    return () => {
      left = true
      made?.remove()
    }
  }, [])

  return (
    <PageTransition>
      <main ref={room} data-page-content="" className="landing relative grid h-dvh min-h-80 place-items-center overflow-hidden">
        <AntonioMark size={192} className="landing-mark" />
        <canvas
          ref={canvas}
          tabIndex={0}
          role="img"
          aria-label="António's logo in fourteen materials, on tiles that stand in a ring. The arrow keys turn it, space holds it still."
          className="absolute inset-0 size-full outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        />
        <h1 className="pointer-events-none absolute top-5 left-5 flex items-center gap-2 site-md font-strong md:top-6 md:left-6">
          <AntonioMark tile size={32} />
          António
        </h1>
        <Link href="/catalogue" className={`group absolute right-5 bottom-5 flex items-center gap-1.5 site-md font-strong pointer-coarse:h-11 md:right-6 md:bottom-6 ${focus}`}>
          Catalogue
          <ArrowRightIcon className="size-4 transition-transform duration-(--duration-fast) ease-(--ease-drum) group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </main>
    </PageTransition>
  )
}

export { Landing }
