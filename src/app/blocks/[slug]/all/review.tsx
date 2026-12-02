"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"

import { MoonIcon, SunIcon } from "@/components/icons"
import { panelKinds, panelStates, scrolledOffset, type Panel, type PanelState } from "@/components/blocks/right-panels"
import { Button } from "@/components/ui/button"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { StageThemeProvider } from "@/components/ui/stage-theme"

// Every Right panel at once, for review: one row per kind (A to K), its five
// states side by side, each 360 by 760. App Shell does not export its aside's
// parts, so Frame copies the aside's head, body and foot classes exactly
// (src/components/ui/app-shell.tsx, the docked aside). The site's frame
// keeps this route in its shell, so the page covers the window from a
// portal to use its full width. Night unless switched; the switch is local.

const noop = () => () => {}

function Frame({ panel, state }: { panel: Panel; state: PanelState }) {
  const aside = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)

  // Scrolled: the same body, moved down by the block's set offset.
  useEffect(() => {
    const viewport = aside.current?.querySelector<HTMLElement>('[data-slot="scroll-progress-viewport"]')
    if (viewport && state === "scrolled") viewport.scrollTop = scrolledOffset
  }, [state])

  return (
    <div className="flex h-190 w-fit shrink-0 overflow-hidden rounded-r-xl border-y border-r border-border bg-sheet">
      <div ref={aside} aria-label={panel.title} role="complementary" className="flex w-(--size-aside) shrink-0 flex-col border-l border-border">
        <div
          data-slot="app-shell-aside-head"
          data-scrolled={scrolled || undefined}
          className="shrink-0 border-b border-transparent px-6 pt-10 pb-3.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none"
        >
          <div className="flex h-7 items-center gap-3">
            <h2 className="min-w-0 flex-1 truncate text-sm font-medium">{panel.title}</h2>
            {panel.control}
          </div>
        </div>
        <ScrollProgress
          className="min-h-0 flex-1"
          onScrollCapture={(event) => {
            const target = event.target
            if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport") setScrolled(target.scrollTop > 0)
          }}
        >
          <div className="px-6 pt-6 pb-6">{panel.children}</div>
        </ScrollProgress>
        {panel.foot && <div className="shrink-0 px-6 pt-3 pb-10">{panel.foot}</div>}
      </div>
    </div>
  )
}

function RightPanelsReview() {
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  if (!mounted) return null
  const label = theme === "dark" ? "Switch to Day" : "Switch to Night"

  return createPortal(
    <div data-review="right-panels" className={`${theme} fixed inset-0 z-50 overflow-auto bg-background text-foreground`}>
      <StageThemeProvider theme={theme}>
        <div className="flex w-max min-w-full flex-col gap-12 p-10">
          <div className="flex items-center justify-between gap-6">
            <h1 className="text-sm font-medium">Right panels, every state</h1>
            <Button variant="ghost" size="icon" aria-label={label} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </Button>
          </div>
          {panelKinds.map((kind) => (
            <section key={kind.value} data-kind={kind.value} aria-label={kind.name} className="flex flex-col gap-4">
              <h2 className="flex gap-4 text-sm font-medium">
                <span>{kind.letter}</span>
                <span>{kind.name}</span>
              </h2>
              <div className="flex gap-6">
                {panelStates.map((state, index) => (
                  <div key={state.value} className="flex flex-col gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {kind.letter}
                      {index + 1} {state.label}
                    </span>
                    <Frame panel={kind.panel(state.value)} state={state.value} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </StageThemeProvider>
    </div>,
    document.body
  )
}

export { RightPanelsReview }
