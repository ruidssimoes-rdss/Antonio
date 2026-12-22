"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"

import "@/app/landing/landing.css"
import type { createFilm } from "@/app/landing/film"
import { PageTransition } from "@/app/page-transition"
import { AntonioMark } from "@/components/antonio-mark"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// The front door: the mark, its film, the name and the way in. The film loads
// on its own after the page, and never where the system asks for less motion.
function Landing() {
  const mark = useRef<HTMLButtonElement>(null)
  const film = useRef<ReturnType<typeof createFilm> | null>(null)

  useEffect(() => {
    const button = mark.current
    if (!button || prefersReducedMotion(button)) return
    let left = false
    import("@/app/landing/film").then(
      ({ createFilm }) => {
        if (!left) film.current = createFilm(button)
      },
      () => delete button.dataset.opening
    )
    return () => {
      left = true
      film.current?.remove()
      film.current = null
    }
  }, [])

  return (
    <PageTransition>
      <main data-page-content="" className="grid h-dvh min-h-120 grid-rows-[4fr_auto_5fr] justify-items-center overflow-hidden">
        <ThemeToggle className="absolute top-4 right-4 z-1 pointer-coarse:top-2 pointer-coarse:right-2 pointer-coarse:size-11" />
        <button
          ref={mark}
          type="button"
          aria-label="António's logo. Play again"
          data-phase="IDLE"
          data-opening=""
          onClick={() => film.current?.play()}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse" && !film.current?.isPlaying()) film.current?.play()
          }}
          className="landing-mark row-start-2 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-24 focus-visible:ring-offset-background"
        >
          <AntonioMark size={288} />
        </button>
        <div className="relative z-1 row-start-3 flex flex-col items-center pt-12 text-center">
          <h1 className="site-xl font-strong">António</h1>
          <p className="text-muted-foreground pointer-coarse:site-md">A component library</p>
          <Button size="lg" nativeButton={false} render={<Link href="/catalogue" />} className="mt-5 pointer-coarse:h-11 pointer-coarse:px-5 pointer-coarse:site-md">
            Open the Catalogue
          </Button>
        </div>
      </main>
    </PageTransition>
  )
}

export { Landing }
