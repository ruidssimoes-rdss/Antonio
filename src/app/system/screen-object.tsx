"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { cn } from "cn"

import { MonitorIcon } from "@/components/icons"
import { SmartphoneIcon, TabletIcon } from "@/components/site-icons"

import { Choice, ObjectView, SettingRow, type Ref, type SourceFile } from "./object"

// A screen as an object: a whole app or site page, running. It fills the
// stage as one sheet, in a frame of its own so its layout answers its own
// width; its settings are that width and the state it is in. Page and frame
// talk by message, as src/app/blocks/stage.tsx says.

const noop = () => () => {}
const widths = { phone: 390, tablet: 768, full: undefined }
type Width = keyof typeof widths

function ScreenObject({
  slug,
  name,
  src,
  states,
  ...rest
}: {
  slug: string
  name: string
  // The frame's address, if it is not the screen's own preview.
  src?: string
  states?: { value: string; label: string }[]
  files: SourceFile[]
  command: string
  prompt: string
  related?: { title: string; list: Ref[] }
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const { resolvedTheme } = useTheme()
  const theme = resolvedTheme === "dark" ? "dark" : "light"
  const [width, setWidth] = useState<Width>("full")
  const [state, setState] = useState(states?.[0]?.value)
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
  if (mounted && resolvedTheme && !first) setFirst(`${src ?? `/blocks/${slug}/preview`}?theme=${theme}${state ? `&state=${state}` : ""}`)

  return (
    <ObjectView
      name={name}
      screen
      settings={
        <>
          {states && state && states.length > 1 && (
            <SettingRow label="State">
              <Choice label="State" value={state} options={states} onChange={setState} />
            </SettingRow>
          )}
          <div className="max-lg:hidden">
            <SettingRow label="Width">
              <Choice
                label="Width"
                value={width}
                options={[
                  { value: "phone", label: "Phone", icon: <SmartphoneIcon /> },
                  { value: "tablet", label: "Tablet", icon: <TabletIcon /> },
                  { value: "full", label: "Full width", icon: <MonitorIcon /> },
                ]}
                onChange={(next) => setWidth(next as Width)}
              />
            </SettingRow>
          </div>
        </>
      }
      {...rest}
    >
      <div
        style={{ maxWidth: widths[width] ? `${widths[width]}px` : "100%" }}
        className="system-sheet mx-auto size-full min-h-0 flex-1 overflow-hidden bg-background transition-[max-width] duration-move ease-drum motion-reduce:transition-none"
      >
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
    </ObjectView>
  )
}

export { ScreenObject }
