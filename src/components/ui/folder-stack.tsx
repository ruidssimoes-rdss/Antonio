"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp, prefersReducedMotion, useFrame, useSize } from "@/components/ui/use-motion"

// Folder Stack: folders that slide up over each other as you scroll inside,
// each with its tab in a row of its own, so every title can be read and
// pressed at any time. For three or four things a place offers.
// A press on a tab goes to its folder. Reduced motion: it jumps there.

type StackFolder = { title: string; text: string; picture: string; colour: string }

const tab = 48
const edge = 14

function FolderStack({ folders, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & {
  // colour is the card the folder is cut from: a light one, its text is dark.
  folders: StackFolder[]
}) {
  const [root, { height }] = useSize<HTMLDivElement>()
  const scroller = React.useRef<HTMLDivElement>(null)
  const last = folders.length - 1
  const body = Math.max(200, height - edge * 2 - tab * folders.length)
  const step = body + 24
  // What is under the next folder's tab is cut away, so nothing shows through.
  useFrame(scroller, () => {
    const at = scroller.current?.scrollTop ?? 0
    scroller.current?.querySelectorAll<HTMLElement>("[data-inside]").forEach((inside, i) => {
      inside.style.clipPath = i < last ? `inset(0 0 ${Math.max(0, inside.offsetHeight - Math.max(0, step * (i + 1) - at))}px 0)` : "none"
    })
  })
  return (
    <div ref={root} data-slot="folder-stack" className={cn("relative h-120 w-full", className)} {...props}>
      <div ref={scroller} tabIndex={0} role="region" aria-label={folders.map(({ title }) => title).join(", ")} className="no-scrollbar absolute inset-0 overflow-y-auto rounded-xl px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
        <div style={{ height: height + step * last }} className="relative mx-auto max-w-160">
          {folders.map(({ title, text, picture, colour }, i) => (
            <div key={title} style={{ paddingTop: edge + i * (tab + step), zIndex: i }} className="pointer-events-none absolute inset-0">
              <section style={{ top: edge + i * tab }} className="light pointer-events-auto sticky text-foreground">
                <button
                  type="button"
                  onClick={() => scroller.current?.scrollTo({ top: i * step, behavior: prefersReducedMotion(scroller.current) ? "auto" : "smooth" })}
                  style={{ marginLeft: `${(i * 54) / Math.max(1, last)}%` }}
                  className="relative block h-12 w-[46%] rounded-t-lg text-left text-body outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <svg viewBox="0 0 160 48" preserveAspectRatio="none" aria-hidden="true" style={{ fill: colour }} className="absolute inset-0 size-full">
                    <path d="M0 48V12Q0 0 10 0H138Q146 0 149 8L160 48Z" />
                  </svg>
                  <span className="relative block truncate pr-6 pl-4">{title}</span>
                </button>
                <div style={{ background: colour, height: body + (last - i) * tab, marginTop: -0.5 }} className={cn("rounded-b-xl", i ? "rounded-t-xl" : "rounded-tr-xl")}>
                  <div data-inside className="flex size-full gap-4 p-4">
                    <p className="flex-1 text-section">{text}</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={picture} alt="" style={{ height: clamp(body - 32, 120, 600) }} className="w-2/5 self-start rounded-lg object-cover" />
                  </div>
                </div>
              </section>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { FolderStack }
export type { StackFolder }
