"use client"

import * as React from "react"
import { cn } from "cn"

const words = [
  "Command menu",
  "Buttons",
  "Day & Night",
  "Forms",
  "Data display",
  "Any space",
  "Selection",
  "Any interface",
]

// Fade by distance from the active word. Distance 5 is the hidden row that
// slides in or out at the edge.
const fade = [
  "text-foreground",
  "text-muted-foreground opacity-90",
  "text-muted-foreground opacity-75",
  "text-muted-foreground opacity-50",
  "text-muted-foreground opacity-25",
  "text-muted-foreground opacity-0",
]

function wrap(n: number) {
  return ((n % words.length) + words.length) % words.length
}

// "A system built for cohesion with" and a wrapping list of words. The row
// pitch comes from --pitch, set by the parent. The list position is an
// unbounded counter so every row keeps its key while it slides.
function RollingList() {
  const id = React.useId()
  const [position, setPosition] = React.useState(0)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    let lastEvent = 0

    // One step per gesture: a step fires only after 150ms with no wheel event.
    function onWheel(event: WheelEvent) {
      event.preventDefault()
      const now = performance.now()
      const quiet = now - lastEvent >= 150
      lastEvent = now
      if (!quiet || event.deltaY === 0) return
      setPosition((p) => p + Math.sign(event.deltaY))
    }

    node.addEventListener("wheel", onWheel, { passive: false })
    return () => node.removeEventListener("wheel", onWheel)
  }, [])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setPosition((p) => p + 1)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setPosition((p) => p - 1)
    }
  }

  const rows = []
  for (let offset = -5; offset <= 5; offset++) {
    const n = position + offset
    const distance = Math.abs(offset)
    const visible = distance <= 4
    rows.push(
      <div
        key={n}
        id={`${id}-${n}`}
        role={visible ? "option" : undefined}
        aria-selected={visible ? offset === 0 : undefined}
        aria-hidden={visible ? undefined : true}
        onClick={visible ? () => setPosition(n) : undefined}
        style={{ transform: `translateY(calc(var(--pitch) * ${offset}))` }}
        className={cn(
          "absolute top-0 left-0 whitespace-nowrap transition-[transform,opacity,color] duration-300 ease-out motion-reduce:transition-none",
          visible ? "cursor-default" : "pointer-events-none",
          fade[distance]
        )}
      >
        {words[wrap(n)]}
      </div>
    )
  }

  return (
    <div className="flex flex-col text-2xl leading-7 tracking-[-0.02em] sm:flex-row sm:gap-x-[0.25em] xl:text-[32px] xl:leading-9">
      <p className="text-foreground">A system built for cohesion with</p>
      <div
        ref={ref}
        tabIndex={0}
        role="listbox"
        aria-label="What António covers"
        aria-activedescendant={`${id}-${position}`}
        className="relative inline-grid self-start rounded-md outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:my-[calc(var(--pitch)*4)]"
        onKeyDown={onKeyDown}
      >
        {/* Holds the width of the longest word. */}
        {words.map((word) => (
          <span key={word} aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
            {word}
          </span>
        ))}
        {rows}
      </div>
    </div>
  )
}

export { RollingList }
