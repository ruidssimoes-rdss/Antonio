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
      <Row label="At 14px">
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

      <Row label="At 28px">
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

      <Row label="Copy Button">
        <div className="flex items-center gap-4">
          <CopyButton value="MR-4820" label="Copy booking code" />
          <CopyButton value="MR-4820" showLabel />
        </div>
      </Row>
    </>
  )
}

export { AnimatedIconsStage }
