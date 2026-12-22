"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"

import { InstallLine, PromptMenu, ViewMenu } from "./head-tools"
import { PageHead } from "./page-head"

// A whole screen, running, across the six columns beside the index, under the
// page's head with what shows, copies and installs it. It lives in a frame of its own, so its layout answers its
// own width. Page and frame talk by message (src/app/blocks/stage.tsx).

const noop = () => () => {}
const widths = [
  { value: "full", label: "Full", max: "100%" },
  { value: "tablet", label: "Tablet", max: "768px" },
  { value: "phone", label: "Phone", max: "390px" },
]

function ScreenView({
  name,
  src,
  state: fixed,
  states = [],
  view = false,
  named = false,
  command,
  prompt,
  lines,
}: {
  name: string
  // The frame's address, without its theme or state.
  src: string
  // The one state it opens in.
  state?: string
  states?: { value: string; label: string }[]
  // Offers the screen's states and widths.
  view?: boolean
  // A strip of tabs already shows its name on a small screen.
  named?: boolean
  command: string
  prompt: string
  lines: string[]
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === "dark" ? "dark" : "light"
  const [width, setWidth] = useState("full")
  const [state, setState] = useState(fixed ?? states[0]?.value)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      const data = event.data as { type?: string; state?: string } | null
      if (data?.type === "antonio-block-ready") setReady(true)
      if (data?.type === "antonio-block-state" && data.state) setState(data.state)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: "antonio-block", theme, state }, window.location.origin)
  }, [ready, theme, state])

  // The first address carries the theme and the state, so it paints right.
  const [first, setFirst] = useState<string>()
  if (mounted && resolvedTheme && !first) setFirst(`${src}?theme=${theme}${state ? `&state=${state}` : ""}`)

  const shape = widths.find(({ value }) => value === width) ?? widths[0]
  return (
    <>
      <PageHead name={name} named={named} className={cn(!named && "flex-wrap wide:flex-nowrap")}>
        <InstallLine line={command} className={named ? "flex-1 justify-between wide:mr-1 wide:flex-none" : "order-last w-full justify-between wide:order-none wide:mr-1 wide:w-auto"} />
        {view && (
          <ViewMenu>
            {states.length > 1 && (
              <DropdownMenuGroup>
                <DropdownMenuLabel>State</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={state} onValueChange={(next) => setState(String(next))}>
                  {states.map(({ value, label }) => (
                    <DropdownMenuRadioItem key={value} value={value}>
                      {label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            )}
            <DropdownMenuGroup className="hidden wide:block">
              <DropdownMenuLabel>Width</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={width} onValueChange={(next) => setWidth(String(next))}>
                {widths.map(({ value, label }) => (
                  <DropdownMenuRadioItem key={value} value={value}>
                    {label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </ViewMenu>
        )}
        <PromptMenu prompt={prompt} lines={lines} />
      </PageHead>
      <div className="flex h-[calc(100dvh-(--spacing(48)))] min-h-120 min-w-0 justify-center wide:col-span-6 wide:h-auto wide:min-h-0">
        <div style={{ maxWidth: shape.max }} className="relative size-full overflow-hidden site-card after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-border after:ring-inset transition-[max-width] duration-move ease-drum motion-reduce:transition-none">
          {first && (
            <iframe
              ref={frame}
              src={first}
              title={`${name}, running`}
              onLoad={() => setReady(true)}
              className={cn("size-full transition-opacity duration-quick ease-drum", ready ? "opacity-100" : "opacity-0")}
            />
          )}
        </div>
      </div>
    </>
  )
}

export { ScreenView }
