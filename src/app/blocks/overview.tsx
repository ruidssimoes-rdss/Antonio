"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { Tile } from "@/components/tile"

type OverviewBlock = { slug: string; name: string; added?: string; updated?: string }

const noop = () => () => {}

// The block at 1280 by 800 in a frame of its own, scaled to fit the well
// inside 16px, inert and hidden from assistive tech. It loads once the tile
// comes near the viewport, and follows the site's Day or Night.
function BlockMiniature({ slug }: { slug: string }) {
  const well = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  const [ready, setReady] = useState(false)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === "dark" ? "dark" : "light"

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
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      const data: unknown = event.data
      if (typeof data === "object" && data !== null && "type" in data && data.type === "antonio-block-ready") setReady(true)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme }, window.location.origin)
  }, [ready, theme])

  const [src, setSrc] = useState<string | null>(null)
  if (mounted && resolvedTheme && src === null) setSrc(`/blocks/${slug}/preview?theme=${theme}`)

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
            loading="lazy"
            className={cn("size-full bg-background transition-opacity duration-quick ease-even", ready ? "opacity-100" : "opacity-0")}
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
      {items.map(({ slug, name, added, updated }) => (
        <li key={slug} className="min-w-0">
          <Tile href={`/blocks/${slug}`} name={name} tag={<ChangeTag added={added} updated={updated} />}>
            <BlockMiniature slug={slug} />
          </Tile>
        </li>
      ))}
    </ul>
  )
}

export { BlocksGrid }
