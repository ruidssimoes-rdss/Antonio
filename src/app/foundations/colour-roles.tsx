"use client"

import { useEffect, useRef, useState } from "react"

import { CopyButton } from "@/components/ui/copy-button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// The Colour page's roles table. Each role's contrast is measured here, in
// the browser, from the live tokens: a probe inside .light (Day) and one
// inside .dark (Night) read each token's computed colour, and a 1 by 1
// canvas paints the surface (the page first, so a see through colour or a
// tint is flattened over it) and then the text, and reads back the pixels.
// It runs again whenever the page's theme class changes.

type Pair = {
  // The colour read as text (or as a line, for edges).
  text: string
  // What it sits on: painted over the page.
  on: string
  // When set, on is a tint: that token at this share, Day and Night.
  tint?: { day: number; night: number }
  // The words under the ratio: what was measured.
  label: string
}

type Shown = { value: string; step: string }

type RoleRow = {
  role: string
  token: string
  use: string
  pair: Pair
  day: Shown
  night: Shown
}

type Mode = "day" | "night"

// WCAG relative luminance of an 8 bit sRGB colour.
function luminance([r, g, b]: number[]) {
  const channel = (value: number) => {
    const c = value / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function ratioOf(a: number[], b: number[]) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

function measure(probes: Record<Mode, HTMLElement | null>, rows: RoleRow[]) {
  const canvas = document.createElement("canvas")
  canvas.width = 1
  canvas.height = 1
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) return {}
  const results: Record<string, number> = {}
  for (const mode of ["day", "night"] as const) {
    const probe = probes[mode]
    if (!probe) continue
    const colourOf = (token: string) => {
      probe.style.color = `var(--${token})`
      return getComputedStyle(probe).color
    }
    const paint = (layers: { colour: string; alpha: number }[]) => {
      context.clearRect(0, 0, 1, 1)
      for (const { colour, alpha } of layers) {
        context.globalAlpha = alpha
        context.fillStyle = colour
        context.fillRect(0, 0, 1, 1)
      }
      context.globalAlpha = 1
      return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)]
    }
    for (const { token, pair } of rows) {
      const surface = [
        { colour: colourOf("background"), alpha: 1 },
        { colour: colourOf(pair.on), alpha: pair.tint ? pair.tint[mode] : 1 },
      ]
      const back = paint(surface)
      const front = paint([...surface, { colour: colourOf(pair.text), alpha: 1 }])
      results[`${mode}:${token}`] = ratioOf(front, back)
    }
    probe.style.color = ""
  }
  return results
}

function Value({ value, step }: Shown) {
  return (
    <span className="flex items-center gap-2">
      <span className="size-4 shrink-0 rounded-sm ring-1 ring-foreground/10 ring-inset" style={{ background: value }} />
      <span className="flex min-w-0 flex-col">
        <span className="whitespace-normal tabular-nums">{value.startsWith("#") ? value : step === "red" ? "Red" : value}</span>
        {step && step !== "red" && <span className="text-xs text-muted-foreground tabular-nums">{step}</span>}
      </span>
    </span>
  )
}

// Shown to one decimal, rounded down, so a ratio under 4.5 never reads 4.5.
function Ratio({ ratio }: { ratio: number | undefined }) {
  if (ratio === undefined) return <span className="min-h-4 text-xs" data-ratio="" />
  const shown = (Math.floor(ratio * 10) / 10).toFixed(1)
  return (
    <span className="min-h-4 text-xs tabular-nums" data-ratio={ratio.toFixed(4)}>
      {shown} <span className="text-muted-foreground">{ratio >= 4.5 ? "AA" : "below 4.5"}</span>
    </span>
  )
}

function ColourRoles({ rows }: { rows: RoleRow[] }) {
  const day = useRef<HTMLSpanElement>(null)
  const night = useRef<HTMLSpanElement>(null)
  const [ratios, setRatios] = useState<Record<string, number>>({})

  useEffect(() => {
    const run = () => setRatios(measure({ day: day.current, night: night.current }, rows))
    run()
    const observer = new MutationObserver(run)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] })
    return () => observer.disconnect()
  }, [rows])

  return (
    <>
      <span aria-hidden="true" className="hidden">
        <span className="light">
          <span ref={day} />
        </span>
        <span className="dark">
          <span ref={night} />
        </span>
      </span>
      <Table className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-44">Role</TableHead>
            <TableHead className="w-36">Day</TableHead>
            <TableHead className="w-36">Night</TableHead>
            <TableHead>Used for</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ role, token, use, pair, day: dayValue, night: nightValue }) => (
            <TableRow key={token} data-token={token} className="hover:bg-transparent">
              <TableCell className="py-2.5 align-top">
                <span className="flex items-start justify-between gap-2">
                  <span className="flex min-w-0 flex-col">
                    <span className="font-medium">{role}</span>
                    <span className="font-mono text-xs text-muted-foreground">--{token}</span>
                  </span>
                  <CopyButton value={`--${token}`} label={`Copy --${token}`} size="icon-xs" />
                </span>
              </TableCell>
              {(["day", "night"] as const).map((mode) => (
                <TableCell key={mode} data-mode={mode} className="py-2.5 align-top">
                  <span className="flex flex-col gap-1">
                    <Value {...(mode === "day" ? dayValue : nightValue)} />
                    <span className="pl-6">
                      <Ratio ratio={ratios[`${mode}:${token}`]} />
                    </span>
                  </span>
                </TableCell>
              ))}
              <TableCell className="py-2.5 align-top whitespace-normal text-muted-foreground">
                <span className="flex flex-col gap-1">
                  <span>{use}</span>
                  <span className="text-xs">{pair.label}</span>
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}

export { ColourRoles }
export type { Pair, RoleRow }
