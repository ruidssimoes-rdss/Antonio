"use client"

import { usePathname } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState, ViewTransition, type ReactNode } from "react"

import { motionMs } from "@/components/ui/use-glide-highlight"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Each section's sidebar order, Overview first, keyed by the section's path.
type SectionOrders = Record<string, string[]>

type PageNav = "forward" | "back" | "fade"

function placeOf(orders: SectionOrders, pathname: string) {
  for (const [section, hrefs] of Object.entries(orders)) {
    if (pathname === section || pathname.startsWith(`${section}/`)) {
      return { section, index: hrefs.indexOf(pathname) }
    }
  }
  return null
}

// Inside a section a page further down its list comes in from the right,
// one further up from the left, however it was reached (sidebar, Cmd K, a
// link, Back or Forward). Anything else fades.
function pageNavOf(orders: SectionOrders, from: string, to: string): PageNav {
  if (prefersReducedMotion()) return "fade"
  const a = placeOf(orders, from)
  const b = placeOf(orders, to)
  if (!a || !b || a.section !== b.section || a.index < 0 || b.index < 0) return "fade"
  return b.index > a.index ? "forward" : "back"
}

// The page content on screen (the overview's main, or a page's column).
function visibleContent() {
  return [...document.querySelectorAll<HTMLElement>("[data-page-content]")].find((el) => el.checkVisibility())
}

// Back and Forward: Next shows the page right away, inside the browser's
// popstate event, and React runs no view transition for it. So, just before,
// a still copy of the page on screen is laid over it; once the new page is in,
// the copy leaves and the page arrives with the same moves and timings.
let ghost: { element: HTMLElement; from: string } | null = null

function layGhost(from: string) {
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
  ghost = { element, from }
}

function playGhost(orders: SectionOrders, to: string) {
  const laid = ghost
  ghost = null
  if (!laid) return
  const { element, from } = laid
  // React ran a view transition after all: it moves the pages itself.
  if ((document as Document & { activeViewTransition?: unknown }).activeViewTransition) {
    element.remove()
    return
  }
  const styles = getComputedStyle(document.documentElement)
  const nav = pageNavOf(orders, from, to)
  const shift = nav === "forward" ? 1 : nav === "back" ? -1 : 0
  const out = motionMs("--duration-overlay", 100)
  element
    .animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: `${-shift * 8}px 0` }], {
      duration: out,
      easing: styles.getPropertyValue("--ease-even"),
      fill: "forwards",
    })
    .finished.finally(() => element.remove())
  visibleContent()?.animate([{ opacity: 0, translate: `${shift * 12}px 0` }, { opacity: 1, translate: "0 0" }], {
    duration: shift ? motionMs("--duration-move", 300) : motionMs("--duration-quick", 150),
    delay: out,
    easing: styles.getPropertyValue("--ease-drum"),
    fill: "backwards",
  })
}

// Written while the new page renders, on purpose: an effect would run after
// React has already captured the old page.
function markPageNav(nav: PageNav, to: string) {
  const root = document.documentElement
  root.dataset.pageNav = nav
  root.dataset.pageNavTo = to
}

// Marks <html data-page-nav> for a page change, which globals.css turns into
// the slide or the fade. Next runs a navigation from a link, the sidebar or
// Cmd K as a React transition, and React starts the view transition when it
// commits; the old page is captured then, so the mark is set while the new
// page renders, before that. It goes once the change has finished. Nothing
// is marked on first load.
function PageNavMark({ orders }: { orders: SectionOrders }) {
  const pathname = usePathname()
  const [shown, setShown] = useState(pathname)

  if (shown !== pathname) {
    setShown(pathname)
    markPageNav(pageNavOf(orders, shown, pathname), pathname)
  }

  // The page on screen, for Back and Forward. The listener goes in the
  // capture phase, so it runs before Next's own.
  const current = useRef(pathname)
  useLayoutEffect(() => {
    current.current = pathname
    playGhost(orders, pathname)
  }, [orders, pathname])

  useEffect(() => {
    function onPopState() {
      if (window.location.pathname !== current.current) layGhost(current.current)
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

// The landing and the rest of the site: going from one to the other, the
// whole page below the header leaves and arrives as one (a fade). Inside the
// site this stays put, and the pages' own transitions run.
function SiteTransition({ children }: { children: ReactNode }) {
  const landing = usePathname() === "/"
  return (
    <ViewTransition key={landing ? "landing" : "site"} enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  )
}

// A section's sidebar: it only fades, when it comes or goes.
function SidebarTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-side" exit="page-side" default="none">
      {children}
    </ViewTransition>
  )
}

export { PageNavMark, PageTransition, SiteTransition, SidebarTransition }
export type { SectionOrders }
