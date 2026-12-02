"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { createPortal } from "react-dom"

import { MoonIcon, SunIcon } from "@/components/icons"
import { panelFor, panelKinds, panelStates, scrolledOffset, type PanelKind, type PanelState } from "@/components/blocks/right-panels"
import { AppShellAsidePanel, type AppShellAsideWidth } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { StageThemeProvider } from "@/components/ui/stage-theme"
import { Text } from "@/components/ui/text"

// Every Right panel at once, for review: one row per kind (A to N), its
// seven states side by side, each at the kind's own width and 760 tall,
// drawn by App Shell's own AppShellAsidePanel. A state a kind does not have
// is an empty frame that says so. A last row, Widths, shows A1 at 280, 360,
// 480 and 560. The site's frame keeps this route in its shell, so the page
// covers the window from a portal to use its full width. Night unless
// switched; the switch is local.

const noop = () => () => {}

const widths: AppShellAsideWidth[] = [280, 360, 480, 560]

function Frame({ kind, state, width }: { kind: PanelKind; state: PanelState; width: AppShellAsideWidth }) {
  const frame = useRef<HTMLDivElement>(null)
  const unused = (state === "saved" && !kind.saved) || (state === "readonly" && !kind.readonly)

  // Scrolled: the same body, moved down by the block's set offset.
  useEffect(() => {
    const viewport = frame.current?.querySelector<HTMLElement>('[data-slot="scroll-progress-viewport"]')
    if (viewport && state === "scrolled") viewport.scrollTop = scrolledOffset
  }, [state])

  const panel = panelFor(kind, state)
  return (
    <div ref={frame} className="flex h-190 w-fit shrink-0 overflow-hidden rounded-r-xl border-y border-r border-border bg-sheet">
      <div role="complementary" aria-label={panel.title} className="flex border-l border-border">
        {unused ? (
          <div data-unused="" style={{ width }} className="flex items-center justify-center">
            <Text variant="quiet">Not used for this kind.</Text>
          </div>
        ) : (
          <AppShellAsidePanel aside={panel} width={width} />
        )}
      </div>
    </div>
  )
}

function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

function RightPanelsReview() {
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  if (!mounted) return null
  const label = theme === "dark" ? "Switch to Day" : "Switch to Night"
  const first = panelKinds[0]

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
                  <Labelled key={state.value} label={`${kind.letter}${index + 1} ${state.label}`}>
                    <Frame kind={kind} state={state.value} width={kind.width ?? 360} />
                  </Labelled>
                ))}
              </div>
            </section>
          ))}
          <section data-kind="widths" aria-label="Widths" className="flex flex-col gap-4">
            <h2 className="flex gap-4 text-sm font-medium">
              <span>Widths</span>
            </h2>
            <div className="flex items-start gap-6">
              {widths.map((width) => (
                <Labelled key={width} label={`A1 at ${width}`}>
                  <Frame kind={first} state="default" width={width} />
                </Labelled>
              ))}
            </div>
          </section>
        </div>
      </StageThemeProvider>
    </div>,
    document.body
  )
}

export { RightPanelsReview }
