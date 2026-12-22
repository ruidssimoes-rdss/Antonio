"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "cn"

import { ArrowUpRightIcon } from "@/components/icons"
import { SmartphoneIcon } from "@/components/site-icons"

import { Detail, heading, Rule, type Neighbour } from "./detail"
import { anchor, CodeBlock, CopyIt, ExampleFrame, focus, iconButton, NightButton, useNight } from "./example"
import type { SourceFile } from "./files"
import { Install } from "./install"
import { Tip } from "./tip"

// A ready screen's page: the piece's page with a whole screen in every box.
// Each state of it is an example. A screen runs in a frame of its own, so its
// layout answers its own width; page and frame talk by message
// (stage.tsx, beside the blocks and the patterns).

type ScreenState = {
  name: string
  state?: string
  // What the box shows in place of the preview: its code, or its prompt.
  text: string
}

function Screen({ title, src, screen, first, other }: { title: string; src: string; screen: ScreenState; first: boolean; other: string }) {
  const { name, state, text } = screen
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const { mounted, night, flip } = useNight()
  const [view, setView] = useState<"preview" | "text">("preview")
  const [phone, setPhone] = useState(false)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const theme = night ? "dark" : "light"

  // It runs only near the window.
  useEffect(() => {
    const el = box.current
    if (!el || near) return
    const observer = new IntersectionObserver((entries) => entries.some(({ isIntersecting }) => isIntersecting) && setNear(true), { rootMargin: "600px 0px" })
    observer.observe(el)
    return () => observer.disconnect()
  }, [near, view])

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage(src.startsWith("/patterns/") ? { type: "antonio-pattern", theme, version: "after" } : { type: "antonio-block", theme, state }, window.location.origin)
  }, [ready, src, theme, state])

  // The first address carries the theme and the state, so it paints right.
  const address = `${src}?theme=${theme}${state ? `&state=${state}` : ""}`
  const [start, setStart] = useState<string>()
  if (mounted && near && !start) setStart(address)

  return (
    <ExampleFrame
      name={name}
      first={first}
      options={{ preview: "Preview", text: other }}
      value={view}
      onValue={(next) => {
        setReady(false)
        setStart(undefined)
        setView(next)
      }}
      tools={
        <>
          <Tip label="Phone">
            <button type="button" aria-label={`Show ${name} on a phone`} aria-pressed={phone} className={cn(iconButton, "aria-pressed:bg-muted aria-pressed:text-foreground max-md:hidden")} onClick={() => setPhone(!phone)}>
              <SmartphoneIcon />
            </button>
          </Tip>
          <Tip label="Open">
            <a href={address} target="_blank" rel="noreferrer" aria-label={`Open ${name} in a new tab`} className={iconButton}>
              <ArrowUpRightIcon />
            </a>
          </Tip>
          <NightButton name={name} night={night} onFlip={flip} />
          <CopyIt value={text} label={`Copy the ${other.toLowerCase()}`} />
        </>
      }
    >
      {view === "text" ? (
        <CodeBlock className="mt-3 h-80">{text}</CodeBlock>
      ) : (
        <div ref={box} className={cn("mt-3 flex h-160 justify-center rounded-tile site-fabric md:h-200", theme)}>
          <div className={cn("relative size-full overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-border", phone ? "max-w-97.5" : "rounded-tile")}>
            {start && (
              <iframe
                ref={frame}
                src={start}
                title={`${title}, ${name}`}
                onLoad={() => setReady(true)}
                className={cn("size-full transition-opacity duration-quick ease-drum", focus, ready ? "opacity-100" : "opacity-0")}
              />
            )}
          </div>
          {phone && <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring inset-ring-border" />}
        </div>
      )}
    </ExampleFrame>
  )
}

function ScreenPage({ name, src, screens, other = "Code", command, files, previous, next }: { name: string; src: string; screens: ScreenState[]; other?: string; command: string; files?: SourceFile[]; previous?: Neighbour; next?: Neighbour }) {
  const [first, ...rest] = screens
  const box = (screen: ScreenState) => <Screen key={screen.name} title={name} src={src} screen={screen} first={screen === first} other={other} />
  return (
    <Detail
      name={name}
      previous={previous}
      next={next}
      parts={[{ id: "installation", name: "Installation" }, ...(rest.length ? [{ id: "examples", name: "Examples" }] : []), ...rest.map((each) => ({ id: anchor(each.name), name: each.name }))]}
    >
      {box(first)}
      <Install command={command} files={files} />
      {rest.length > 0 && (
        <>
          <Rule />
          <h2 id="examples" className={heading}>
            Examples
          </h2>
          {rest.map(box)}
        </>
      )}
    </Detail>
  )
}

export { ScreenPage }
