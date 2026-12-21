"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"

import { FootMenu, InstallBar, PromptBar } from "./foot"

// A whole screen, running, across the six columns beside the index, with the
// bars at its foot. It lives in a frame of its own, so its layout answers its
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
  // Offers the screen's states and widths at its foot.
  view?: boolean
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
  const now = states.length > 1 ? states.find(({ value }) => value === state)?.label : undefined
  return (
    <div className="flex min-w-0 flex-col gap-2.5 wide:col-span-6 wide:min-h-0">
      <h1 className="sr-only">{name}</h1>
      <div className="flex h-[78dvh] min-h-0 justify-center wide:h-auto wide:flex-1">
        <div style={{ maxWidth: shape.max }} className="relative size-full overflow-hidden rounded-md bg-background after:pointer-events-none after:absolute after:inset-0 after:rounded-md after:ring-1 after:ring-border after:ring-inset transition-[max-width] duration-move ease-drum motion-reduce:transition-none">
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
      <div className="grid shrink-0 gap-2.5 md:grid-cols-3">
        <InstallBar line={command} className={view ? undefined : "md:col-span-2"} />
        {view && (
          <FootMenu label="View" value={[now, now && width === "full" ? "" : shape.label].filter(Boolean).join(", ")}>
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
            <DropdownMenuGroup>
              <DropdownMenuLabel>Width</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={width} onValueChange={(next) => setWidth(String(next))}>
                {widths.map(({ value, label }) => (
                  <DropdownMenuRadioItem key={value} value={value}>
                    {label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </FootMenu>
        )}
        <PromptBar prompt={prompt} lines={lines} />
      </div>
    </div>
  )
}

export { ScreenView }
