"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { Tile } from "@/components/tile"

type OverviewBlock = { slug: string; name: string; description: string }

const noop = () => () => {}

// The block at 1280 by 800 in a frame of its own, scaled to fit the well
// inside 16px, inert and hidden from assistive tech. It follows the site's
// Day or Night.
// It loads once the tile comes within 600px of the panel's view, watched
// here rather than left to the browser's own lazy loading, which some
// browsers never wake inside a panel that scrolls on its own. It shows on
// the frame's hello, or on its load event if the hello was missed (the
// frame keeps itself hidden until it knows its theme, so neither way
// flashes Day in Night).
function BlockMiniature({ slug }: { slug: string }) {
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
    const fit = () => setScale(Math.min((box.clientWidth - 32) / 1280, (box.clientHeight - 32) / 800))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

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
        frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme: themeNow.current }, window.location.origin)
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme }, window.location.origin)
  }, [ready, theme])

  const [src, setSrc] = useState<string | null>(null)
  if (mounted && resolvedTheme && near && src === null) setSrc(`/blocks/${slug}/preview?theme=${theme}`)

  return (
    <div ref={well} aria-hidden="true" className="pointer-events-none relative size-full select-none">
      {src && scale !== null && (
        <div
          style={{ scale }}
          className="absolute top-1/2 left-1/2 h-200 w-320 origin-center -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-border"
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

// Three columns from 1024, two from 640, one below: blocks are screens, so
// their tiles are wider than the Library's.
function BlocksGrid({ items }: { items: OverviewBlock[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ slug, name, description }) => (
        <li key={slug} className="min-w-0">
          <Tile href={`/blocks/${slug}`} name={name} tag={<ChangeTag page={`/blocks/${slug}`} />} caption={description}>
            <BlockMiniature slug={slug} />
          </Tile>
        </li>
      ))}
    </ul>
  )
}

export { BlocksGrid }
