"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { Tag, useMark } from "./page-marks"

// The Layout page's map of this page: the site's App Shell as
// laid out now, measured from the page and drawn to scale, at most half
// size. Again on resize, on a sidebar fold and on theme change. Each region
// belongs to a row of the list beside it: hovering one marks the other.

type Box = { x: number; y: number; w: number; h: number }

type Measured = {
  win: { w: number; h: number }
  side: Box | null
  panel: Box
  header: Box
  content: Box
  pad: { top: number; left: number; right: number }
  page: Box
  shellPad: number
  gap: number | null
}

const boxOf = (element: Element | null): Box | null => {
  if (!element) return null
  const rect = element.getBoundingClientRect()
  return rect.width === 0 ? null : { x: rect.left, y: rect.top, w: rect.width, h: rect.height }
}

function measure(): Measured | null {
  const panel = boxOf(document.querySelector("[data-slot=app-shell-panel]"))
  const header = boxOf(document.querySelector("[data-slot=app-shell-top]"))
  const viewport = document.querySelector("[data-slot=app-shell-panel] [data-slot=scroll-progress-viewport]")
  const inner = viewport?.firstElementChild
  const content = boxOf(viewport ?? null)
  const column = boxOf(document.querySelector("[data-page-content]"))
  if (!panel || !header || !content || !column || !inner) return null
  const style = getComputedStyle(inner)
  const pad = { top: parseFloat(style.paddingTop), left: parseFloat(style.paddingLeft), right: parseFloat(style.paddingRight) }
  const side = boxOf(document.querySelector("[data-slot=app-shell-sidebar]"))
  // The page column from the top of the content, as it sits unscrolled.
  const page = { x: column.x, y: content.y + pad.top, w: column.w, h: content.y + content.h - (content.y + pad.top) }
  return {
    win: { w: document.documentElement.clientWidth, h: window.innerHeight },
    side,
    panel,
    header,
    content,
    pad,
    page,
    shellPad: Math.round(panel.y),
    gap: side ? Math.round(panel.x - (side.x + side.w)) : null,
  }
}

function Region({
  mark,
  box,
  scale,
  className,
  children,
}: {
  mark: string
  box: Box
  scale: number
  className?: string
  children?: ReactNode
}) {
  const { isOn, handlers } = useMark(mark)
  return (
    <div
      data-region={mark}
      data-on={isOn || undefined}
      className={cn("absolute transition-colors duration-quick", className)}
      style={{ left: box.x * scale, top: box.y * scale, width: box.w * scale, height: box.h * scale }}
      {...handlers}
    >
      {children}
    </div>
  )
}

function MapTag({ mark, at, children, place }: { mark: string; at: { x: number; y: number }; children: ReactNode; place: string }) {
  const { isOn, handlers } = useMark(mark)
  return (
    <span className={cn("absolute z-10 flex", place)} style={{ left: at.x, top: at.y }} {...handlers}>
      <Tag on={isOn}>{children}</Tag>
    </span>
  )
}

const bar = "h-1 rounded-xs bg-muted"

function ShellMap({ cap }: { cap: number }) {
  const root = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<{ measured: Measured; width: number } | null>(null)

  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const update = () => {
      const measured = measure()
      if (measured) setState({ measured, width: element.clientWidth })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    for (const selector of ["[data-slot=app-shell-panel]", "[data-slot=app-shell-sidebar]", "[data-page-content]"]) {
      const target = document.querySelector(selector)
      if (target) observer.observe(target)
    }
    const attributes = new MutationObserver(update)
    attributes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    const shell = document.querySelector("[data-slot=app-shell]")
    if (shell) attributes.observe(shell, { attributes: true, attributeFilter: ["data-folded"] })
    window.addEventListener("resize", update)
    return () => {
      observer.disconnect()
      attributes.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [])

  const m = state?.measured
  const scale = m && state ? Math.min(0.5, state.width / m.win.w) : 0.5

  return (
    <div ref={root} className="w-full">
      {!m && <div className="aspect-16/10 w-full" />}
      {m && (
        <div aria-hidden="true" className="relative mx-auto" style={{ width: m.win.w * scale, height: m.win.h * scale }}>
          <Region
            mark="shell"
            box={{ x: 0, y: 0, w: m.win.w, h: m.win.h }}
            scale={scale}
            className="rounded-md border border-border data-on:border-cobalt data-on:bg-cobalt-subtle"
          />
          {m.side && (
            <Region
              mark="sidebar"
              box={m.side}
              scale={scale}
              className="flex flex-col justify-center gap-1.5 rounded-xs bg-background px-2 data-on:outline-1 data-on:outline-cobalt"
            >
              {[60, 60, 60, 80, 60, 60, 60].map((width, index) => (
                <span key={index} className={bar} style={{ width: `${width}%` }} />
              ))}
            </Region>
          )}
          <Region
            mark="panel"
            box={m.panel}
            scale={scale}
            className="rounded-sm border border-border bg-background data-on:border-cobalt"
          />
          <Region
            mark="content"
            box={m.content}
            scale={scale}
            className="border-t border-transparent data-on:bg-cobalt-subtle"
          />
          <Region
            mark="gutters"
            box={{ x: m.content.x, y: m.content.y, w: m.pad.left, h: m.content.h }}
            scale={scale}
            className="data-on:bg-cobalt-subtle"
          />
          <Region
            mark="gutters"
            box={{ x: m.content.x + m.content.w - m.pad.right, y: m.content.y, w: m.pad.right, h: m.content.h }}
            scale={scale}
            className="data-on:bg-cobalt-subtle"
          />
          <Region
            mark="header"
            box={m.header}
            scale={scale}
            className="flex items-end justify-between gap-4 rounded-t-sm data-on:bg-cobalt-subtle"
          >
            <span className={cn(bar, "mb-1.5")} style={{ marginLeft: m.pad.left * scale, width: 160 * scale }} />
            <span
              className="mb-1 h-2.5 rounded-xs border border-border"
              style={{ width: 236 * scale, marginRight: (m.header.w / 2 - 236) * scale }}
            />
          </Region>
          <Region
            mark="page"
            box={m.page}
            scale={scale}
            className="flex flex-col gap-1.5 rounded-xs border border-dashed border-border p-2 data-on:border-solid data-on:border-cobalt"
          >
            <span className={bar} style={{ width: "30%" }} />
            <span className={bar} style={{ width: "50%" }} />
            <span className={bar} style={{ width: "40%" }} />
          </Region>

          {m.shellPad > 0 && (
            <MapTag mark="shell" at={{ x: 2, y: 2 }} place="">
              {m.shellPad}
            </MapTag>
          )}
          {m.side && (
            <MapTag mark="sidebar" at={{ x: (m.side.x + m.side.w) * scale - 4, y: (m.side.y + 8) * scale }} place="-translate-x-full">
              {Math.round(m.side.w)}
            </MapTag>
          )}
          {/* The gap's tag ends at the panel's edge; the gutters' tags sit
              inside the content's padding, on the same line. */}
          {m.gap !== null && (
            <MapTag mark="shell" at={{ x: m.panel.x * scale - 2, y: (m.panel.y + m.panel.h / 2) * scale }} place="-translate-x-full -translate-y-1/2">
              {m.gap}
            </MapTag>
          )}
          <MapTag
            mark="gutters"
            at={{ x: m.content.x * scale + 2, y: (m.panel.y + m.panel.h / 2) * scale }}
            place="-translate-y-1/2"
          >
            {Math.round(m.pad.left)}
          </MapTag>
          <MapTag
            mark="gutters"
            at={{ x: (m.content.x + m.content.w) * scale - 2, y: (m.panel.y + m.panel.h / 2) * scale }}
            place="-translate-x-full -translate-y-1/2"
          >
            {Math.round(m.pad.right)}
          </MapTag>
          <MapTag mark="page" at={{ x: (m.page.x + m.page.w) * scale - 4, y: m.page.y * scale + 4 }} place="-translate-x-full">
            max {cap}
          </MapTag>
        </div>
      )}
    </div>
  )
}

export { ShellMap }
