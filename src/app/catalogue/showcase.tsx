"use client"

import * as React from "react"
import { cn } from "cn"

import { FileCodeIcon, ChevronDownIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { GlassMark } from "@/components/ui/glass-mark"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { Slider } from "@/components/ui/slider"

// A showcase card on the cloth look: the well holds one live piece, the
// claim sits under it in ink with the rest muted.
function Cloth({ lead, rest, className, children }: { lead: string; rest: string; className?: string; children: React.ReactNode }) {
  return (
    <article className={cn("cloth-frame flex min-w-0 flex-col", className)}>
      <div className="cloth-well flex min-h-70 flex-1 items-center justify-center">{children}</div>
      <p className="px-4 pt-4 pb-5 text-lead text-muted-foreground">
        <span className="font-medium text-foreground">{lead}</span> {rest}
      </p>
    </article>
  )
}

// Quiet code: grey throughout, ink only on what you would change.
type Line = { n?: number; mark?: "added" | "removed"; parts: (string | [string])[] }
const lines: Line[] = [
  { n: 212, parts: [["export function"], " Slider({"] },
  { n: 213, parts: ["  label,"] },
  { n: 214, parts: ["  marks,"] },
  { mark: "removed", parts: ["  stiffness ", ["= 420"], ","] },
  { n: 215, mark: "added", parts: ["  stiffness ", ["= 380"], ","] },
  { n: 216, parts: ["  damping ", ["= 28"], ","] },
  { n: 217, parts: ["  stretch ", ["= 0.12"], ","] },
  { n: 218, parts: ["}: SliderProps) {"] },
  { n: 219, parts: ["  ", ["const"], " reduced = useReducedMotion()"] },
  { n: 220, parts: ["  ", ["const"], " thumb = useSpring(value, { stiffness, damping })"] },
  { n: 221, parts: ["  ", ["const"], " sway = useSway(thumb, reduced)"] },
]

const swell = [38, 56, 74, 88, 70, 51, 36]

function Showcase() {
  const [bookings, setBookings] = React.useState(1186)
  const [open, setOpen] = React.useState(false)
  return (
    <section aria-label="Five live pieces" className="mb-16">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <Cloth className="lg:col-span-7" lead="Every line is yours." rest="Each piece is a file in your app, springs and all.">
          <div className="cloth-sheet">
            <div className="flex items-center gap-2 border-b py-2.5 pl-12 font-mono text-xs text-muted-foreground">
              <FileCodeIcon className="size-3.5" />
              components/ui/slider.tsx
            </div>
            <pre className="py-3 pl-10 font-mono text-xs leading-6 text-muted-foreground">
              {lines.map((line, i) => (
                <div key={i} className={cn("flex pr-4", line.mark === "removed" && "bg-destructive/8", line.mark === "added" && "bg-foreground/6")}>
                  <span className="w-10 shrink-0 pr-3 text-right tabular-nums opacity-60">{line.n ?? ""}</span>
                  <span className={cn("w-4 shrink-0", line.mark === "removed" && "text-destructive")}>{line.mark === "removed" ? "-" : line.mark === "added" ? "+" : ""}</span>
                  <span className={cn("whitespace-pre", line.mark === "removed" && "line-through decoration-destructive/40")}>
                    {line.parts.map((part, j) => (typeof part === "string" ? part : <span key={j} className="text-foreground">{part[0]}</span>))}
                  </span>
                </div>
              ))}
            </pre>
          </div>
        </Cloth>

        <Cloth className="lg:col-span-5" lead="Calm until touched." rest="Nothing moves on load. Point at the mark.">
          <GlassMark size={220} className="absolute inset-0" />
        </Cloth>

        <Cloth className="lg:col-span-4" lead="Physical where it counts." rest="Sliders sway and stretch. Drag the swell.">
          <div className="absolute inset-x-10 top-8 bottom-8 flex justify-between">
            {swell.map((value, i) => (
              <Slider key={i} orientation="vertical" defaultValue={value} aria-label={`Swell ${i + 1}`} className="h-full" />
            ))}
          </div>
        </Cloth>

        <Cloth className="lg:col-span-4" lead="Menus pour out." rest="They grow from their trigger on two springs.">
          <div className="cloth-sheet">
            <div className="flex items-center justify-between border-b pr-4 pl-12 py-2.5 text-xs text-muted-foreground">
              <span>Lessons</span><span>Ericeira</span>
            </div>
            <div className="py-4 pr-4 pl-12">
              <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
                <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
                  Sat 5 Dec
                  <ChevronDownIcon data-icon="inline-end" className="text-muted-foreground" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem>Move to Sunday</DropdownMenuItem>
                  <DropdownMenuItem>Message students</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">Hold every lesson</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </Cloth>

        <Cloth className="lg:col-span-4" lead="Numbers roll." rest="Figures turn over instead of jumping. Press +27.">
          <div data-register="site" className="flex flex-col items-center gap-4">
            <RollingCounter value={bookings} className="text-display weight-display" />
            <Button size="sm" variant="outline" onClick={() => setBookings((n) => n + 27)}>+27 bookings</Button>
          </div>
        </Cloth>
      </div>
    </section>
  )
}

export { Showcase }
