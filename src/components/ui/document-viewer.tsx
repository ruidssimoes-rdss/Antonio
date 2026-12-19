"use client"

import * as React from "react"
import { cn } from "cn"

import { MaximizeIcon, RotateCwIcon, ZoomInIcon, ZoomOutIcon } from "@/components/icons"
import { Button, buttonVariants } from "@/components/ui/button"
import { Lightbox, LightboxTrigger } from "@/components/ui/lightbox"
import { TruncateLine } from "@/components/ui/truncate"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

// Document Viewer: a scanned document's pages, one under the other, with a
// toolbar pinned over them. The toolbar: the page count at the start, then
// Zoom out, the zoom (Fit at 100, the width the viewer has; a press goes
// back to Fit), Zoom in, Rotate (a quarter turn each press) and Full screen
// (every page in the Lightbox), then the app's own file tools (Replace,
// Open, Remove) after a thin rule. Under 320px wide the zoom buttons and
// the page count beside a name hide. Zoom runs from 50 to 300 in steps of 25.
// Pages sit on the white paper with a 1px border and corners 6, 16 apart;
// wider than the viewer, they scroll sideways. A page is any content (an
// image, or a canvas the app draws a PDF page on) with its own width and
// height, so turning it keeps its shape. Made for the docked aside of App
// Shell (width "half"): the toolbar sticks to the top of the aside's body.
// marks (added, for a record checked against its document): boxes drawn
// over a page in the page's own units, a figure that does not match, in
// the warning tone at 10 percent with a 1px edge. activeMark picks one: its
// fill and edge step up, and the viewer scrolls it to the middle of the
// view (smooth, at once with reduced motion), and says which page it is on.
// A mark turns with its page. onMarkSelect makes the marks buttons, so a
// press on the document picks the line it belongs to.

type DocumentPage = {
  id: string
  // The page's own size, for its shape; any unit, only the ratio counts.
  width: number
  height: number
  content: React.ReactNode
  // Read out, and the Lightbox caption: "Page 1".
  title?: string
}

const documentViewerLabels = {
  pages: "{count} pages",
  page: "1 page",
  zoomOut: "Zoom out",
  zoomIn: "Zoom in",
  fit: "Fit",
  resetZoom: "Zoom {zoom}%, back to fit",
  rotate: "Rotate",
  fullScreen: "Full screen",
  pageTitle: "Page {number}",
  markShown: "{label}, on page {number}",
}

// A box over a page, in the page's own units (as its width and height).
type DocumentMark = {
  id: string
  // The id of the page it sits on.
  page: string
  x: number
  y: number
  width: number
  height: number
  // Read out, and the button's name: "Leash 8ft, invoiced 10, received 8".
  label: string
}

type DocumentViewerLabels = Record<keyof typeof documentViewerLabels, string>

const zoomMin = 50
const zoomMax = 300
const zoomStep = 25

function fill(text: string, values: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? "")
}

const iconButton = "text-muted-foreground"
// Under 320px of its own width (a phone's aside) the toolbar keeps the
// name, Rotate, Full screen and the app's tools: the zoom buttons and the
// page count beside a name step out, as a phone zooms with two fingers.
const narrowHidden = "@max-xs/document-viewer:hidden"

function DocumentViewer({
  pages,
  name,
  tools,
  labels: labelsSet,
  marks,
  activeMark,
  onMarkSelect,
  className,
}: {
  pages: DocumentPage[]
  // The file's name (added), at the toolbar's start, cut in the middle so
  // its end and extension always show; the page count follows it.
  name?: string
  marks?: DocumentMark[]
  activeMark?: string | null
  onMarkSelect?: (id: string) => void
  // The app's file tools, after the rule: ghost icon buttons.
  tools?: React.ReactNode
  labels?: Partial<DocumentViewerLabels>
  className?: string
}) {
  const labels = { ...documentViewerLabels, ...labelsSet }
  const [zoom, setZoom] = React.useState(100)
  const [turns, setTurns] = React.useState(0)
  const ref = React.useRef<HTMLDivElement>(null)
  const [room, setRoom] = React.useState(0)
  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => setRoom(Math.floor(element.getBoundingClientRect().width))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // The picked mark comes to the middle of the view, after the pages are drawn.
  const reduced = useReducedMotion()
  React.useEffect(() => {
    if (!activeMark || room === 0) return
    const element = ref.current?.querySelector<HTMLElement>(`[data-mark="${CSS.escape(activeMark)}"]`)
    element?.scrollIntoView({ block: "center", inline: "center", behavior: reduced ? "auto" : "smooth" })
    // Only a new pick, or the first draw, moves the view; zoom and turns keep it where it is.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMark, room > 0])

  const shownMark = activeMark ? marks?.find((each) => each.id === activeMark) : undefined
  const shownPage = shownMark ? pages.findIndex((page) => page.id === shownMark.page) + 1 : 0
  const shown = shownMark && shownPage > 0 ? fill(labels.markShown, { label: shownMark.label, number: String(shownPage) }) : ""

  const sideways = turns % 2 === 1
  const titled = pages.map((page, index) => ({ ...page, title: page.title ?? fill(labels.pageTitle, { number: String(index + 1) }) }))

  return (
    <Lightbox items={titled.map((page) => ({ id: page.id, title: page.title, content: page.content }))}>
      <div data-slot="document-viewer" className={cn("@container/document-viewer flex min-w-0 flex-col", className)}>
        <div
          data-slot="document-viewer-toolbar"
          className="sticky top-0 z-10 flex h-12 shrink-0 items-center gap-1 border-b bg-sheet"
        >
          {name ? (
            <span className="flex min-w-0 flex-1 items-baseline gap-2">
              <TruncateLine cut="middle" className="font-medium">
                {name}
              </TruncateLine>
              <span className="shrink-0 text-sm text-muted-foreground tabular-nums @max-xs/document-viewer:hidden">
                {pages.length === 1 ? labels.page : fill(labels.pages, { count: String(pages.length) })}
              </span>
            </span>
          ) : (
            <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground tabular-nums">
              {pages.length === 1 ? labels.page : fill(labels.pages, { count: String(pages.length) })}
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            aria-label={labels.zoomOut}
            disabled={zoom <= zoomMin}
            onClick={() => setZoom(Math.max(zoomMin, zoom - zoomStep))}
            className={cn(iconButton, narrowHidden)}
          >
            <ZoomOutIcon />
          </Button>
          <Button
            variant="ghost"
            aria-label={zoom === 100 ? labels.fit : fill(labels.resetZoom, { zoom: String(zoom) })}
            onClick={() => setZoom(100)}
            className={cn("w-14 px-0 font-normal text-muted-foreground tabular-nums", narrowHidden)}
          >
            {zoom === 100 ? labels.fit : `${zoom}%`}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={labels.zoomIn}
            disabled={zoom >= zoomMax}
            onClick={() => setZoom(Math.min(zoomMax, zoom + zoomStep))}
            className={cn(iconButton, narrowHidden)}
          >
            <ZoomInIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label={labels.rotate} onClick={() => setTurns((turns + 1) % 4)} className={iconButton}>
            <RotateCwIcon />
          </Button>
          <LightboxTrigger
            index={0}
            aria-label={labels.fullScreen}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), iconButton, "rounded-md ring-0 hover:opacity-100")}
          >
            <MaximizeIcon />
          </LightboxTrigger>
          {tools && (
            <>
              <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />
              <div data-slot="document-viewer-tools" className="flex items-center gap-1 [&_button]:text-muted-foreground">
                {tools}
              </div>
            </>
          )}
        </div>
        <div ref={ref} className="overflow-x-auto pt-4">
          {room > 0 && (
            <div className="flex w-max min-w-full flex-col items-center gap-4">
              {titled.map((page) => {
                const ratio = page.height / page.width
                const width = Math.round((room * zoom) / 100)
                const height = Math.round(width * (sideways ? 1 / ratio : ratio))
                // The page's own box before turning, centred in the frame.
                const inner = sideways ? { width: height, height: width } : { width, height }
                return (
                  <figure
                    key={page.id}
                    aria-label={page.title}
                    data-slot="document-viewer-page"
                    className="relative shrink-0 overflow-hidden rounded-md border border-(--raised-edge) bg-card"
                    style={{ width, height }}
                  >
                    <div
                      className="absolute top-1/2 left-1/2 [&>canvas]:size-full [&>img]:size-full [&>img]:object-contain"
                      style={{ ...inner, transform: `translate(-50%, -50%) rotate(${turns * 90}deg)` }}
                    >
                      {page.content}
                      {marks
                        ?.filter((mark) => mark.page === page.id)
                        .map((mark) => {
                          const active = mark.id === activeMark
                          const Mark = onMarkSelect ? "button" : "span"
                          return (
                            <Mark
                              key={mark.id}
                              data-mark={mark.id}
                              data-slot="document-viewer-mark"
                              data-active={active || undefined}
                              {...(onMarkSelect
                                ? { type: "button" as const, "aria-label": mark.label, "aria-pressed": active, onClick: () => onMarkSelect(mark.id) }
                                : { "aria-hidden": true })}
                              className={cn(
                                "absolute rounded-sm bg-warning/10 ring-1 ring-warning/40 transition-[background-color,box-shadow] duration-quick ease-even outline-none motion-reduce:transition-none",
                                onMarkSelect && "cursor-pointer hover:bg-warning/20 focus-visible:ring-2 focus-visible:ring-ring",
                                active && "bg-warning/20 ring-2 ring-warning"
                              )}
                              style={{
                                left: `${(mark.x / page.width) * 100}%`,
                                top: `${(mark.y / page.height) * 100}%`,
                                width: `${(mark.width / page.width) * 100}%`,
                                height: `${(mark.height / page.height) * 100}%`,
                              }}
                            />
                          )
                        })}
                    </div>
                  </figure>
                )
              })}
            </div>
          )}
        </div>
        <span className="sr-only" aria-live="polite">
          {shown}
        </span>
      </div>
    </Lightbox>
  )
}

export { DocumentViewer, documentViewerLabels }
export type { DocumentMark, DocumentPage, DocumentViewerLabels }
