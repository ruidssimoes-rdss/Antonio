"use client"

import { useRef } from "react"

import { LayersIcon, LibraryIcon, type IconComponent } from "@/components/icons"
import { LayoutBentoIcon, MotionRingIcon } from "@/components/site-icons"
import { AnimatedIcon, type AnimatedIconName } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { Row } from "@/app/library/demos/row"

import { useReplay } from "./stage"

// Animated icons, the rule. What is live:
// the header's four tab icons, at their real 14px in a dock built like the
// header's and at 28px, each beside its static icon; and Copy Button's copy
// to capture swap, the real piece. Then where animated icons may go.

const tabs: { name: AnimatedIconName; label: string; Static: IconComponent }[] = [
  { name: "library", label: "Library", Static: LibraryIcon },
  { name: "layers", label: "Foundations", Static: LayersIcon },
  { name: "motion", label: "Motion", Static: MotionRingIcon },
  { name: "layout-bento", label: "Blocks", Static: LayoutBentoIcon },
]

const allowed = [
  "Header tab icons: each plays its gesture once when its tab is hovered or focused.",
  "Library and Blocks tiles when they wake: the play replaces today's 28 to 36 grow, never both.",
  "Empty state illustrations, only when the empty state appears because of something the person did (a search that finds nothing), never on page load.",
  "Result swaps: copy to capture, upload to done, loading to done. The loading itself stays the Spinner; only the done moment plays.",
]

const notAllowed = [
  "Sidebar and nav row icons.",
  "Icons inside buttons, inputs, menus and tables, except a result swap.",
  "Status and alert icons.",
  "Anything that loops on its own.",
]

function AnimatedIconsStage() {
  const small = useRef<HTMLDivElement>(null)
  const large = useRef<HTMLDivElement>(null)

  // Replay: a mouse rests on each tab icon's control in turn, 14px then
  // 28px, 200ms apart, so each plays its gesture once (none with reduced
  // motion, as the rule says).
  useReplay(() => {
    const controls = [small.current, large.current]
      .flatMap((box) => [...(box?.querySelectorAll("[data-slot=animated-icon]") ?? [])])
      .flatMap((svg) => svg.closest("a, button") ?? [])
    const timers = controls.map((control, i) =>
      window.setTimeout(() => control.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse", pointerId: 1, isPrimary: true })), i * 200)
    )
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  })

  return (
    <>
      <Row label="Header tab icons, 14px, in a dock like the header's">
        <div ref={small} className="flex flex-wrap items-center gap-6">
          <div className="flex h-7 items-center gap-0.5 rounded-lg border border-border p-0.5">
            {tabs.map(({ name, label }) => (
              <a
                key={name}
                href="#"
                aria-label={label}
                onClick={(event) => event.preventDefault()}
                className="inline-flex h-(--size-pill) min-w-6 items-center justify-center rounded-md px-2.5 text-foreground hover:bg-muted"
              >
                <AnimatedIcon name={name} className="size-3.5" />
              </a>
            ))}
          </div>
          <span className="text-sm text-muted-foreground">Static:</span>
          <div className="flex items-center gap-5 text-foreground">
            {tabs.map(({ name, Static }) => (
              <Static key={name} data-static-icon={name} className="size-3.5" />
            ))}
          </div>
        </div>
      </Row>

      <Row label="The same at 28px">
        <div ref={large} className="flex flex-wrap items-center gap-6">
          {tabs.map(({ name, label, Static }) => (
            <div key={name} className="flex items-center gap-2">
              <Button variant="ghost" size="icon-lg" aria-label={label} className="size-11">
                <AnimatedIcon name={name} className="size-7" />
              </Button>
              <Static data-static-icon={name} className="size-7 text-muted-foreground" />
            </div>
          ))}
        </div>
      </Row>

      <Row label="Copy Button: copy to capture">
        <div className="flex items-center gap-4">
          <CopyButton value="MR-4820" label="Copy booking code" />
          <CopyButton value="MR-4820" showLabel />
        </div>
      </Row>

      <Row label="Where they may go">
        <div className="flex w-full flex-col gap-3 text-sm">
        <p className="text-muted-foreground">
          One gesture per icon, played once on hover or focus, 300ms to 400ms on the drum and even curves. Never loops. Reduced motion: no motion at all.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h3 className="font-medium">Allowed</h3>
            <ul className="flex list-disc flex-col gap-1.5 pl-4 text-muted-foreground">
              {allowed.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-medium">Not allowed</h3>
            <ul className="flex list-disc flex-col gap-1.5 pl-4 text-muted-foreground">
              {notAllowed.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-muted-foreground">
          Live today: the header tabs and every copy to capture swap. Tiles and empty states have no gestures yet, so their icons stay still until they do.
        </p>
        </div>
      </Row>
    </>
  )
}

export { AnimatedIconsStage }
