"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"


const noop = () => () => {}

// How much of the screen's 1280 width the well shows. An app screen shows
// its left 880 (the nav and the start of the page), so its words are big
// enough to read; a screen with a centred column (sign in, a lesson's
// results) shows its middle 880; a site section that runs the full width
// (a nav, a footer, steps) is opened in a narrower window, 840 wide, so it
// lays itself out at that width and shows all of it at a size that reads.
// Each runs off the well's foot like a sheet.
const centred = new Set(["editorial-page", "sign-in", "questionnaire", "flashcards", "results"])
const whole = new Set(["faq", "feature-grid", "footer", "portfolio-home", "pricing", "project-page", "section-header", "site-hero", "site-nav", "steps"])
// Pricing keeps its three plans side by side only from 1024 up.
const frameOf = (slug: string) => (slug === "pricing" ? 1040 : whole.has(slug) ? 840 : 1280)
const shownOf = (slug: string) => (whole.has(slug) ? frameOf(slug) : 880)

// The block in a frame of its own (frameOf wide, 800 tall), shown across the well
// (shownOf), 20 in from the well's top and sides and running off its
// foot, inert and hidden from assistive tech. It follows the site's
// Day or Night.
// It loads once the tile comes within 600px of the panel's view, watched
// here rather than left to the browser's own lazy loading, which some
// browsers never wake inside a panel that scrolls on its own. It shows on
// the frame's hello, or on its load event if the hello was missed (the
// frame keeps itself hidden until it knows its theme, so neither way
// flashes Day in Night).
// With fit, the whole screen, centred in the well with nothing cut: a
// window 1100 wide, or a site section's own narrower one.
// With cover, an app screen grows until it reaches the foot of a tall well.
function BlockMiniature({ slug, state, fit: fits = false, cover = false }: { slug: string; state?: string; fit?: boolean; cover?: boolean }) {
  const frameWidth = fits && !whole.has(slug) ? 1100 : frameOf(slug)
  const well = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  const [ready, setReady] = useState(false)
  const [near, setNear] = useState(false)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === "dark" ? "dark" : "light"
  // The theme now, for a hello that comes after the frame was shown.
  const themeNow = useRef(theme)
  useEffect(() => {
    themeNow.current = theme
  }, [theme])

  useEffect(() => {
    const box = well.current
    if (!box) return
    const fit = () => setScale(fits ? Math.min(1, (box.clientWidth - 40) / frameWidth, (box.clientHeight - 40) / 800) : Math.max((box.clientWidth - 40) / shownOf(slug), cover && !whole.has(slug) ? (box.clientHeight - 20) / 800 : 0))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    return () => observer.disconnect()
  }, [slug, fits, cover, frameWidth])

  useEffect(() => {
    const box = well.current
    if (!box || near) return
    let root: HTMLElement | null = box.parentElement
    while (root && !/auto|scroll/.test(getComputedStyle(root).overflowY)) root = root.parentElement
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true)
      },
      { root, rootMargin: "600px 0px" }
    )
    observer.observe(box)
    return () => observer.disconnect()
  }, [near])

  // A block that focuses a field on load (Command palette) would take the
  // page's focus into the tile, and the keys with it, Cmd K among them.
  function giveFocusBack() {
    if (document.activeElement === frame.current) frame.current?.blur()
  }

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      const data: unknown = event.data
      if (typeof data === "object" && data !== null && "type" in data && data.type === "antonio-block-ready") {
        setReady(true)
        giveFocusBack()
        frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme: themeNow.current, state }, window.location.origin)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [state])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme, state }, window.location.origin)
  }, [ready, theme, state])

  const [src, setSrc] = useState<string | null>(null)
  if (mounted && resolvedTheme && near && src === null) setSrc(`/blocks/${slug}/preview?theme=${theme}${state ? `&state=${state}` : ""}`)

  return (
    <div ref={well} aria-hidden="true" className="pointer-events-none relative size-full overflow-hidden select-none">
      {src && scale !== null && (
        <div
          style={
            fits
              ? { scale, width: frameWidth, marginLeft: frameWidth / -2 }
              : { scale, width: frameWidth, left: cover && centred.has(slug) ? `calc(50% - ${640 * scale}px)` : centred.has(slug) ? 20 - ((1280 - shownOf(slug)) / 2) * scale : 20 }
          }
          className={cn(
            "absolute h-200 overflow-hidden border border-border",
            fits ? "top-1/2 left-1/2 -translate-y-1/2 rounded-xl" : "top-5 origin-top-left rounded-t-xl"
          )}
        >
          <iframe
            ref={frame}
            src={src}
            title=""
            tabIndex={-1}
            onLoad={() => {
              setReady(true)
              giveFocusBack()
            }}
            className={cn("size-full bg-background transition-opacity duration-quick ease-drum", ready ? "opacity-100" : "opacity-0")}
          />
        </div>
      )}
    </div>
  )
}

export { BlockMiniature }
