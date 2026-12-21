"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { AntonioMark } from "@/components/antonio-mark"
import { BlockMiniature } from "@/app/blocks/overview"
import { install } from "@/app/get-started/install"
import { PieceMini } from "@/app/library/miniatures"
import { patterns } from "@/app/patterns/patterns"

import { Command } from "./document"
import { ScenePreview, scenes } from "./scenes"
import type { Thing } from "./places"

// What the Finder's stage plays for the thing under the pointer: a piece's
// scene exactly as its page opens on it, or its miniature; a screen running;
// a drawing for a foundation or a motion page.

// Centres what it holds and grows it to at most max, 40 in from the stage's
// edges. Nothing shows until it has been measured, so nothing jumps.
function Fit({ max = 1, children }: { max?: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  useEffect(() => {
    const outer = box.current
    const held = inner.current
    if (!outer || !held) return
    const fit = () => {
      if (!held.offsetWidth || !held.offsetHeight) return
      setScale(Math.min(max, (outer.clientWidth - 80) / held.offsetWidth, (outer.clientHeight - 80) / held.offsetHeight))
    }
    const observer = new ResizeObserver(fit)
    observer.observe(outer)
    observer.observe(held)
    return () => observer.disconnect()
  }, [max])
  return (
    <div ref={box} className="relative size-full">
      <div
        ref={inner}
        style={{ scale: scale ?? 1, opacity: scale === null ? 0 : 1 }}
        className="absolute top-1/2 left-1/2 w-max -translate-1/2"
      >
        {children}
      </div>
    </div>
  )
}

const pageStarts: Record<string, string> = {
  rules: "starter-detail",
  canvas: "portfolio-home",
  reading: "long-read",
  learning: "lesson",
  business: "reconciliation",
  assistant: "agent-approval",
  marketing: "site-hero",
}

// Foundations and motion are drawn from the theme file, so the server draws
// them and hands them over.
function Preview({ thing, art }: { thing: Thing; art?: ReactNode }) {
  if (thing.kind === "piece") {
    return scenes[thing.slug] ? (
      <Fit>
        <ScenePreview slug={thing.slug} />
      </Fit>
    ) : (
      <Fit max={1.5}>
        <PieceMini slug={thing.slug} />
      </Fit>
    )
  }
  if (thing.kind === "block") return <BlockMiniature fit slug={thing.slug} />
  if (thing.kind === "pattern") {
    const pattern = patterns.find(({ slug }) => slug === thing.slug)
    return pattern ? <BlockMiniature fit slug={pattern.start} state={pattern.stage.kind === "block" ? pattern.stage.state : undefined} /> : null
  }
  if (art) return <Fit max={2}>{art}</Fit>
  if (pageStarts[thing.slug]) return <BlockMiniature fit slug={pageStarts[thing.slug]} />
  // The rest of Start: what you would take from it, or the mark.
  if (thing.href.startsWith("/get-started")) {
    return (
      <Fit>
        <div className="w-100">
          <Command line={install.setup[0]} />
        </div>
      </Fit>
    )
  }
  return (
    <Fit>
      <AntonioMark size={64} />
    </Fit>
  )
}

export { Preview }
