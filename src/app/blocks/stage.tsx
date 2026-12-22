"use client"

import { useLayoutEffect, useState } from "react"
import { cn } from "cn"

import { StageThemeProvider } from "@/components/ui/stage-theme"

import { getBlock } from "./blocks"

// A block shows in a frame of its own (/blocks/<slug>/preview), so its
// breakpoints answer the frame's width, not the window's: at Phone the App
// Shell's sidebar and right panel are Sheets, as on a real phone. The page
// and the frame talk by message: the page sends the theme and the state, the
// frame says when it is ready and when the block moved to another state.

type Theme = "dark" | "light"

type ToFrame = { type: "antonio-block"; theme: Theme; state?: string }
type FromFrame = { type: "antonio-block-ready" } | { type: "antonio-block-state"; state: string }

// A block in a frame scrolls only inside the frame. The browser's own
// scrollIntoView also scrolls every page around the frame, so a block that
// brings a row into view as it opens (Command palette, Reconciliation)
// would pull the Blocks overview, or a block's own page, down to it.
function keepScrollInFrame() {
  if (window.parent === window) return
  Element.prototype.scrollIntoView = function (options?: boolean | ScrollIntoViewOptions) {
    const block = typeof options === "object" ? (options.block ?? "start") : options === false ? "end" : "start"
    const inline = typeof options === "object" ? (options.inline ?? "nearest") : "nearest"
    const shift = (near: number, far: number, boxNear: number, boxFar: number, align: ScrollLogicalPosition) =>
      align === "center"
        ? (near + far) / 2 - (boxNear + boxFar) / 2
        : align === "end"
          ? far - boxFar
          : align === "nearest"
            ? near < boxNear
              ? near - boxNear
              : far > boxFar
                ? far - boxFar
                : 0
            : near - boxNear
    for (let box = this.parentElement; box; box = box.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(box)
      const scrollsY = box.scrollHeight > box.clientHeight && /auto|scroll/.test(overflowY)
      const scrollsX = box.scrollWidth > box.clientWidth && /auto|scroll/.test(overflowX)
      if (!scrollsY && !scrollsX) continue
      const row = this.getBoundingClientRect()
      const area = box.getBoundingClientRect()
      if (scrollsY) box.scrollTop += shift(row.top, row.bottom, area.top, area.bottom, block)
      if (scrollsX) box.scrollLeft += shift(row.left, row.right, area.left, area.right, inline)
    }
  }
}

function isToFrame(data: unknown): data is ToFrame {
  return typeof data === "object" && data !== null && "type" in data && data.type === "antonio-block"
}

// Inside the frame: the block, in the theme and state the page asks for.
// Until the first message it keeps its first paint hidden, so a Night page
// never shows a Day flash.
function BlockFrame({ slug }: { slug: string }) {
  const block = getBlock(slug)
  const [theme, setTheme] = useState<Theme | null>(null)
  const [state, setState] = useState<string | undefined>(undefined)

  useLayoutEffect(() => {
    keepScrollInFrame()
    const params = new URLSearchParams(window.location.search)
    const asked = params.get("theme")
    // Read once before paint from the frame's own address.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(asked === "dark" ? "dark" : "light")
    setState(params.get("state") ?? undefined)
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !isToFrame(event.data)) return
      setTheme(event.data.theme)
      setState(event.data.state)
    }
    window.addEventListener("message", onMessage)
    window.parent?.postMessage({ type: "antonio-block-ready" } satisfies FromFrame, window.location.origin)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  if (!block) return null
  const { Block } = block

  return (
    <div className={cn("h-dvh overflow-auto bg-background text-foreground", block.brand && "brand-sample", theme ?? "invisible")}>
      <StageThemeProvider theme={theme}>
        {/* The block mounts once the address is read (before paint), so it
            opens on the state it was asked for: Pricing on Yearly shows the
            yearly prices still, with no roll from the monthly ones. */}
        {theme && (
          <Block
            state={state}
            onStateChange={(next) => {
              setState(next)
              window.parent?.postMessage({ type: "antonio-block-state", state: next } satisfies FromFrame, window.location.origin)
            }}
          />
        )}
      </StageThemeProvider>
    </div>
  )
}

export { BlockFrame }
