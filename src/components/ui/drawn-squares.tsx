"use client"

import * as React from "react"
import { cn } from "cn"

// Drawn Squares: four equal squares, each a promise with a small drawing that
// draws itself when you come to it. Four drawings come with it: tell, match,
// pay and plan. One is always drawn, so the square never looks unfinished.
// The names carry the meaning; the drawings are hidden from a screen reader.
// Reduced motion: a drawing is there or not, with nothing in between.

type SquareDrawing = "tell" | "match" | "pay" | "plan"

function DrawnSquares({ squares, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { squares: { title: string; drawing: SquareDrawing }[] }) {
  const [on, setOn] = React.useState(0)
  return (
    <div data-slot="drawn-squares" className={cn("grid aspect-square w-full max-w-120 grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border", className)} {...props}>
      {squares.map(({ title, drawing }, i) => (
        <button
          key={title}
          type="button"
          aria-pressed={on === i}
          onPointerEnter={() => setOn(i)}
          onFocus={() => setOn(i)}
          onClick={() => setOn(i)}
          className="relative flex flex-col justify-end bg-card p-4 text-left text-body outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <svg viewBox="0 0 120 90" fill="none" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="absolute inset-x-3 top-3 h-2/3 w-[calc(100%-1.5rem)]">
            <Drawing name={drawing} on={on === i} />
          </svg>
          {title}
        </button>
      ))}
    </div>
  )
}

const ease = "duration-theme ease-drum motion-reduce:transition-none"

function Drawing({ name, on }: { name: SquareDrawing; on: boolean }) {
  const line = (d: string, turn = 0) => (
    <React.Fragment key={d}>
      <path d={d} className="stroke-control-edge" />
      <path d={d} pathLength={1} strokeDasharray="1" strokeDashoffset={on ? 0 : 1} style={{ transitionDelay: on ? `${turn * 90}ms` : "0ms" }} className={cn("stroke-foreground transition-[stroke-dashoffset]", ease, !on && "opacity-0")} />
    </React.Fragment>
  )
  const lit = on ? "fill-foreground" : "fill-secondary"
  if (name === "tell")
    return (
      <>
        {[14, 34, 56, 76].map((y, k) => line(`M34 45C60 45 60 ${y} 88 ${y}`, k))}
        <circle cx="24" cy="45" r="10" className="fill-foreground" />
        {[14, 34, 56, 76].map((y, k) => (
          <circle key={y} cx="95" cy={y} r="6" style={{ transitionDelay: on ? `${260 + k * 90}ms` : "0ms" }} className={cn("transition-[fill]", ease, lit)} />
        ))}
      </>
    )
  if (name === "match")
    return [-16, 12, -8].map((off, k) => (
      <rect key={off} x="26" y={14 + k * 24} width="68" height="13" rx="6.5" style={{ translate: `${on ? 0 : off}px`, transitionDelay: `${k * 60}ms` }} className={cn("transition-[translate,fill]", ease, lit)} />
    ))
  if (name === "pay")
    return (
      <>
        <rect x="26" y="20" width="68" height="46" rx="6" className="stroke-control-edge" />
        <path d="M26 34H94" className="stroke-control-edge" />
        {line("M50 51L58 58L73 43", 1)}
      </>
    )
  return Array.from({ length: 20 }, (_, k) => {
    const [x, y] = [k % 5, Math.floor(k / 5)]
    return <rect key={k} x={22 + x * 16} y={12 + y * 18} width="12" height="14" rx="3" style={{ transitionDelay: on ? `${(x + y) * 50}ms` : "0ms" }} className={cn("transition-[fill]", ease, (k * 7) % 5 < 2 ? lit : "fill-secondary")} />
  })
}

export { DrawnSquares }
export type { SquareDrawing }
