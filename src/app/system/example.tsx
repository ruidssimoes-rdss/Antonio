"use client"

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react"
import { useTheme } from "next-themes"

import { CopyIcon, CheckIcon, MoonIcon, SunIcon } from "@/components/icons"
import { useCopied } from "@/components/ui/copy-button"
import { StageThemeProvider } from "@/components/ui/stage-theme"
import { cn } from "cn"

import { Tip } from "./tip"
import { painted } from "./painted"

// One example on a piece's page: its name, the box it stands in, and its code
// in the same place as the preview. Every piece's page is made of these.

type ExampleCode = { name: string; code: string }
// The code of every example on the page, and which part of the page is being
// drawn: the first example stands above Installation, the others below it.
// `only` draws a single one, by its number; tools are icon buttons of the
// page's own, beside Night and Copy. bare draws what the example holds and
// nothing around it, for a card.
type ExamplesValue = { list: ExampleCode[]; part?: "first" | "rest"; only?: number; bare?: boolean; tools?: ReactNode; fallback: string; title: string }
const Examples = createContext<ExamplesValue | null>(null)

const still = () => () => {}
const anchor = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

const focus = "outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid"
const iconButton = cn("inline-flex size-7 shrink-0 items-center justify-center rounded-md text-quiet-foreground transition-colors duration-quick ease-even hover:bg-muted hover:text-muted-foreground pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-2 [&_svg]:size-4", focus)

function CopyIt({ value, label = "Copy" }: { value: string; label?: string }) {
  const { copied, copy } = useCopied()
  return (
    <Tip label={copied ? "Copied" : label}>
      <button type="button" aria-label={copied ? "Copied" : label} className={iconButton} onClick={() => void copy(value)}>
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </Tip>
  )
}

// Code, or with wrap a text to hand over, which runs on to the next line.
function CodeBlock({ children, wrap = false, className }: { children: string; wrap?: boolean; className?: string }) {
  return (
    <div className={cn("rounded-tile bg-muted p-2 inset-ring inset-ring-border", className)}>
      <pre tabIndex={0} dir="ltr" className={cn("site-sm h-full overflow-auto rounded-xl bg-background p-5 font-mono leading-6 shadow-md inset-ring inset-ring-border", wrap && "whitespace-pre-wrap", focus)}>
        {wrap ? children : painted(children)}
      </pre>
    </div>
  )
}

const tab =
  "site-sm relative rounded-lg px-3 py-2 font-strong text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-pressed:z-10 aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs aria-pressed:inset-ring aria-pressed:inset-ring-control-edge"

// The one switcher of a piece's page: what the box under it shows.
function Switcher<Value extends string>({ label, options, value, onValue }: { label: string; options: Record<Value, string>; value: Value; onValue: (value: Value) => void }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-lg bg-muted inset-ring inset-ring-border max-md:order-first">
      {(Object.keys(options) as Value[]).map((each) => (
        <button key={each} type="button" aria-pressed={value === each} onClick={() => onValue(each)} className={cn(tab, focus)}>
          {options[each]}
        </button>
      ))}
    </div>
  )
}

// The row above a box, and the box: the name on the left, unless it is the
// first of its page, which stands right under the page's own name and is only
// read out; the tools and the switcher on the right.
function ExampleFrame<Value extends string>({ name, id, first, tools, options, value, onValue, children }: { name: string; id?: string; first: boolean; tools: ReactNode; options: Record<Value, string>; value: Value; onValue: (value: Value) => void; children: ReactNode }) {
  return (
    <section id={anchor(name)} data-example="" className={cn("relative my-8 min-w-0 scroll-mt-24", first && "mt-0")}>
      {/* An address of its own that other pages link to. */}
      {id && id !== anchor(name) && <span id={id} className="absolute top-0 scroll-mt-24" />}
      <div className="flex flex-col gap-3 md:h-9 md:flex-row md:items-center md:justify-between">
        <h3 className={first ? "sr-only" : "site-md truncate font-strong"}>{name}</h3>
        <div className="flex items-center justify-between gap-3 md:ml-auto">
          <div className="flex items-center">{tools}</div>
          <Switcher label={`Show ${name} as`} options={options} value={value} onValue={onValue} />
        </div>
      </div>
      {children}
    </section>
  )
}

// Which of Day and Night a box shows, and the button that turns it over. The
// server does not know the theme: until the page runs, Day.
function useNight() {
  const { resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(still, () => true, () => false)
  const [flipped, setFlipped] = useState(false)
  const night = (mounted && resolvedTheme === "dark") !== flipped
  return { mounted, night, flipped, flip: () => setFlipped(!flipped) }
}

function NightButton({ name, night, onFlip }: { name: string; night: boolean; onFlip: () => void }) {
  return (
    <Tip label={night ? "Day" : "Night"}>
      <button type="button" aria-label={night ? `Show ${name} in Day` : `Show ${name} in Night`} className={iconButton} onClick={onFlip}>
        {night ? <SunIcon /> : <MoonIcon />}
      </button>
    </Tip>
  )
}

const views = { preview: "Preview", code: "Code" }

function Example({ name, id, children }: { name?: string; id?: string; children: ReactNode }) {
  const examples = useContext(Examples)
  const { night, flipped, flip } = useNight()
  const [view, setView] = useState<keyof typeof views>("preview")
  if (!examples) return null
  const { list, part, only, bare, tools, fallback, title } = examples
  const shown = name ?? title
  const at = Math.max(0, list.findIndex((each) => each.name === (name ?? "")))
  if (only === undefined ? (at === 0) !== (part === "first") : at !== only) return null
  if (bare) return <Examples.Provider value={null}>{children}</Examples.Provider>
  const code = list[at]?.code ?? fallback
  return (
    <ExampleFrame
      name={shown}
      id={id}
      first={at === 0}
      options={views}
      value={view}
      onValue={setView}
      tools={
        <>
          {tools}
          <NightButton name={shown} night={night} onFlip={flip} />
          <CopyIt value={code} label="Copy the code" />
        </>
      }
    >
      {view === "code" ? (
        <CodeBlock className="mt-3 h-80">{code}</CodeBlock>
      ) : (
        <div
          onClickCapture={(event) => {
            if (event.target instanceof Element && event.target.closest("a[href='#']")) event.preventDefault()
          }}
          className={cn("mt-3 rounded-tile text-foreground inset-ring inset-ring-border site-fabric", flipped && (night ? "dark" : "light"))}
        >
          <div className="flex min-h-80 flex-wrap items-center justify-center-safe gap-4 overflow-x-auto px-4 py-32 md:px-8">
            <StageThemeProvider theme={flipped ? (night ? "dark" : "light") : null}>
              <Examples.Provider value={null}>{children}</Examples.Provider>
            </StageThemeProvider>
          </div>
        </div>
      )}
    </ExampleFrame>
  )
}

export { anchor, CodeBlock, CopyIt, Example, ExampleFrame, Examples, focus, iconButton, NightButton, Switcher, useNight }
export type { ExampleCode }
