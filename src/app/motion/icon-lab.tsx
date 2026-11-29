"use client"

import * as React from "react"

import { LayersIcon, LayoutBentoIcon, LibraryIcon, MotionRingIcon, type IconComponent } from "@/components/icons"
import { AnimatedCopyCheck, AnimatedIcon, type AnimatedIconName } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"

// Lab: animated icons (Batch 11, note 6). The proof set: the header's four
// tab icons at their real 14px, in a dock built like the header's, and at
// 28px, each beside its static icon; and the Copy Button's copy to check
// swap, inside a button made as Copy Button makes its own. The rule for
// where they may go is written here as a proposal, and nowhere else yet.

const tabs: { name: AnimatedIconName; label: string; Static: IconComponent }[] = [
  { name: "library", label: "Library", Static: LibraryIcon },
  { name: "layers", label: "Foundations", Static: LayersIcon },
  { name: "motion", label: "Motion", Static: MotionRingIcon },
  { name: "layout-bento", label: "Blocks", Static: LayoutBentoIcon },
]

// As Copy Button: ghost, icon or with its label, the tick for 1.5 seconds.
function LabCopyButton({ showLabel = false }: { showLabel?: boolean }) {
  const [done, setDone] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <Button
      variant="ghost"
      size={showLabel ? "default" : "icon"}
      aria-label={showLabel ? undefined : "Copy booking code"}
      className={showLabel ? undefined : "text-muted-foreground hover:text-foreground"}
      onClick={() => {
        void navigator.clipboard?.writeText("MR-4820").catch(() => {})
        setDone(true)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setDone(false), 1500)
      }}
    >
      <AnimatedCopyCheck done={done} data-icon={showLabel ? "inline-start" : undefined} />
      {showLabel && (done ? "Copied" : "Copy")}
    </Button>
  )
}

const allowed = [
  "Header tab icons.",
  "Library and Blocks tiles when they wake: the play replaces today's 28 to 36 grow, never both.",
  "Empty state illustrations, only when the empty state appears because of something the person did (a search that finds nothing), never on page load.",
  "Result swaps: copy to check, upload to done, loading to done. The loading itself stays the Spinner; only the done moment plays.",
]

const notAllowed = [
  "Sidebar and nav row icons.",
  "Icons inside buttons, inputs, menus and tables, except a result swap.",
  "Status and alert icons.",
  "Anything that loops on its own.",
]

function AnimatedIconsStage() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Header tab icons, 14px, in a dock like the header&apos;s</h2>
        <div className="flex items-center gap-6">
          <div className="flex h-7 items-center gap-0.5 rounded-lg border border-border p-0.5">
            {tabs.map(({ name, label }) => (
              <a
                key={name}
                href="#"
                aria-label={label}
                onClick={(event) => event.preventDefault()}
                className="inline-flex h-[22px] min-w-6 items-center justify-center rounded-md px-2.5 text-foreground hover:bg-muted"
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
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">The same at 28px</h2>
        <div className="flex flex-wrap items-center gap-6">
          {tabs.map(({ name, label, Static }) => (
            <div key={name} className="flex items-center gap-2">
              <Button variant="ghost" size="icon-lg" aria-label={label} className="size-11">
                <AnimatedIcon name={name} className="size-7" />
              </Button>
              <Static data-static-icon={name} className="size-7 text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium">Copy Button: copy to check</h2>
        <div className="flex items-center gap-4">
          <LabCopyButton />
          <LabCopyButton showLabel />
        </div>
      </section>

      <section className="flex flex-col gap-3 text-sm">
        <h2 className="font-medium">Where they may go (a proposal)</h2>
        <p className="text-muted-foreground">
          One gesture per icon, played once on hover or focus, 300 to 400 on the drum and even curves. Never loops. Reduced motion: no motion at all.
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
      </section>
    </div>
  )
}

export { AnimatedIconsStage }
