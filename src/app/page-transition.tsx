"use client"

import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState, ViewTransition, type ReactNode } from "react"

import { motionMs } from "@/components/ui/use-fluid-hover"

// The page content on screen (the overview's main, or a page's column).
function visibleContent() {
  return [...document.querySelectorAll<HTMLElement>("[data-page-content]")].find((el) => el.checkVisibility())
}

// Back and Forward: Next shows the page right away, inside the browser's
// popstate event, and React runs no view transition for it. So, just before,
// a still copy of the page on screen is laid over it; once the new page is in,
// the copy leaves and the page arrives with the same moves and timings.
let ghost: { element: HTMLElement } | null = null

function layGhost() {
  ghost?.element.remove()
  ghost = null
  const old = visibleContent()
  if (!old || typeof old.animate !== "function") return
  const { left, top, width } = old.getBoundingClientRect()
  const element = old.cloneNode(true) as HTMLElement
  element.removeAttribute("data-page-content")
  element.inert = true
  element.setAttribute("aria-hidden", "true")
  Object.assign(element.style, {
    position: "fixed",
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    margin: "0",
    zIndex: "30",
    pointerEvents: "none",
  })
  document.body.append(element)
  ghost = { element }
}

function playGhost() {
  const laid = ghost
  ghost = null
  if (!laid) return
  const { element } = laid
  // React ran a view transition after all: it moves the pages itself.
  if ((document as Document & { activeViewTransition?: unknown }).activeViewTransition) {
    element.remove()
    return
  }
  const styles = getComputedStyle(document.documentElement)
  const out = motionMs("--duration-overlay", 100)
  element.animate([{ opacity: 1 }, { opacity: 0 }], { duration: out, easing: styles.getPropertyValue("--ease-even"), fill: "forwards" }).finished.finally(() => element.remove())
  visibleContent()?.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: motionMs("--duration-quick", 150),
    delay: out,
    easing: styles.getPropertyValue("--ease-drum"),
    fill: "backwards",
  })
}

// Written while the new page renders, on purpose: an effect would run after
// React has already captured the old page.
function markPageNav(to: string) {
  const root = document.documentElement
  root.dataset.pageNav = "fade"
  root.dataset.pageNavTo = to
}

// Marks <html data-page-nav> for a page change, which globals.css turns into
// a fade: the tiles stay where they are and only what is on them changes. Next runs a navigation from a link, the sidebar or
// Cmd K as a React transition, and React starts the view transition when it
// commits; the old page is captured then, so the mark is set while the new
// page renders, before that. It goes once the change has finished. Nothing
// is marked on first load.
function PageNavMark() {
  const pathname = usePathname()
  const [shown, setShown] = useState(pathname)

  if (shown !== pathname) {
    setShown(pathname)
    markPageNav(pathname)
  }

  // The page on screen, for Back and Forward. The listener goes in the
  // capture phase, so it runs before Next's own.
  const current = useRef(pathname)
  useLayoutEffect(() => {
    current.current = pathname
    playGhost()
  }, [pathname])

  useEffect(() => {
    function onPopState() {
      if (window.location.pathname !== current.current) layGhost()
    }
    window.addEventListener("popstate", onPopState, true)
    return () => window.removeEventListener("popstate", onPopState, true)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.pageNavTo !== pathname) return
    // A later change keeps its own mark.
    const clear = () => {
      if (root.dataset.pageNavTo !== pathname) return
      delete root.dataset.pageNav
      delete root.dataset.pageNavTo
    }
    const { activeViewTransition } = document as Document & {
      activeViewTransition?: { finished: Promise<void> } | null
    }
    if (activeViewTransition) {
      activeViewTransition.finished.then(clear, clear)
      return
    }
    // null: no view transition ran. undefined: the browser cannot say, so
    // wait out the longest change (100 out, then 300 in).
    if (activeViewTransition === null) {
      clear()
      return
    }
    const timer = window.setTimeout(clear, 600)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return null
}

// A page's content: it leaves and arrives as one, as globals.css says.
function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  )
}

export { PageNavMark, PageTransition }
