import * as React from "react"
import { cn } from "cn"

// Spinner: six looks from Rui's picks board, Dots by default. Every look is
// drawn in currentColor, so it takes the text colour it sits in (Primary
// button text included), and scales with the size class (size-4 by default).
// --spinner-base is a look's own cycle in seconds; times are written against
// --spinner-scale, which reduced motion sets so every look keeps its shape and
// runs a 3s cycle instead of stopping.
const spinnerCss = `
[data-slot=spinner]{--spinner-base:1;--spinner-scale:1}
[data-spinner=ring]{--spinner-base:.7}
[data-spinner=pixels]{--spinner-base:1.2}
[data-spinner=arc]{--spinner-base:1.4}
@media (prefers-reduced-motion: reduce){[data-slot=spinner]{--spinner-scale:calc(3 / var(--spinner-base))}}
[data-reduced-motion] [data-slot=spinner]{--spinner-scale:calc(3 / var(--spinner-base))}
[data-slot=spinner] i{display:block;background:currentColor}
[data-spinner=ticks] i{position:absolute;left:46%;top:0;width:8%;height:28%;border-radius:2px;transform-origin:50% 178%;opacity:.15;animation:antonio-spinner-tick calc(var(--spinner-scale)*1s) linear infinite}
[data-spinner=ring] svg{animation:antonio-spinner-turn calc(var(--spinner-scale)*.7s) linear infinite}
[data-spinner=dots]{gap:12%}
[data-spinner=dots] i{width:20%;height:20%;border-radius:50%;animation:antonio-spinner-dot calc(var(--spinner-scale)*1s) var(--ease-even) infinite}
[data-spinner=bars]{gap:12%}
[data-spinner=bars] i{width:16%;height:70%;border-radius:2px;animation:antonio-spinner-bar calc(var(--spinner-scale)*1s) var(--ease-even) infinite}
[data-spinner=pixels]{display:inline-grid;grid-template-columns:repeat(3,24%);grid-template-rows:repeat(3,24%);gap:10%;place-content:center;place-items:stretch}
[data-spinner=pixels] i{border-radius:1px;animation:antonio-spinner-pixel calc(var(--spinner-scale)*1.2s) steps(1) infinite}
[data-spinner=arc] svg{animation:antonio-spinner-turn calc(var(--spinner-scale)*1.4s) linear infinite}
[data-spinner=arc] circle{animation:antonio-spinner-dash calc(var(--spinner-scale)*1.4s) var(--ease-even) infinite}
@keyframes antonio-spinner-tick{0%{opacity:1}100%{opacity:.15}}
@keyframes antonio-spinner-turn{to{transform:rotate(360deg)}}
@keyframes antonio-spinner-dot{0%,80%,100%{opacity:.2}40%{opacity:1}}
@keyframes antonio-spinner-bar{0%,100%{transform:scaleY(.4);opacity:.35}40%{transform:scaleY(1);opacity:1}}
@keyframes antonio-spinner-pixel{0%{opacity:1}33%{opacity:.15}66%{opacity:.5}}
@keyframes antonio-spinner-dash{0%{stroke-dasharray:1 60;stroke-dashoffset:0}50%{stroke-dasharray:40 60;stroke-dashoffset:-10}100%{stroke-dasharray:40 60;stroke-dashoffset:-56}}
`

type SpinnerVariant = "ticks" | "ring" | "dots" | "bars" | "pixels" | "arc"

// Each child's delay, stretched with the cycle under reduced motion.
const delay = (seconds: number): React.CSSProperties => ({
  animationDelay: `calc(var(--spinner-scale) * ${seconds}s)`,
})

const pixelOrder = [0, 5, 2, 7, 4, 1, 6, 3, 8]

function SpinnerShape({ variant }: { variant: SpinnerVariant }) {
  switch (variant) {
    case "ticks":
      return Array.from({ length: 12 }, (_, i) => (
        <i key={i} style={{ transform: `rotate(${i * 30}deg)`, ...delay((i - 12) / 12) }} />
      ))
    case "ring":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-full">
          <circle cx="12" cy="12" r="9" opacity=".15" />
          <circle cx="12" cy="12" r="9" pathLength={100} strokeDasharray="25 75" />
        </svg>
      )
    case "dots":
      return [0, 0.15, 0.3].map((d) => <i key={d} style={delay(d)} />)
    case "bars":
      return [0, 0.12, 0.24].map((d) => <i key={d} style={delay(d)} />)
    case "pixels":
      return pixelOrder.map((d, i) => <i key={i} style={delay(-d * 0.13)} />)
    case "arc":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="size-full">
          <circle cx="12" cy="12" r="9" />
        </svg>
      )
  }
}

function Spinner({
  variant = "dots",
  className,
  ...props
}: React.ComponentProps<"span"> & { variant?: SpinnerVariant }) {
  return (
    <span
      data-slot="spinner"
      data-spinner={variant}
      role="status"
      aria-label="Loading"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center",
        className
      )}
      {...props}
    >
      <style href="antonio-spinner" precedence="default">
        {spinnerCss}
      </style>
      <SpinnerShape variant={variant} />
    </span>
  )
}

export { Spinner }
export type { SpinnerVariant }
