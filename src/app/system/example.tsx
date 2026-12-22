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
type ExamplesValue = { list: ExampleCode[]; part: "first" | "rest"; fallback: string; title: string }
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

function CodeBlock({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("rounded-tile bg-muted p-2 inset-ring inset-ring-border", className)}>
      <pre tabIndex={0} dir="ltr" className={cn("site-sm h-full overflow-auto rounded-xl bg-background p-5 font-mono leading-6 shadow-md inset-ring inset-ring-border", focus)}>
        {painted(children)}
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

function Example({ name, id, children }: { name?: string; id?: string; children: ReactNode }) {
  const examples = useContext(Examples)
  const { resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(still, () => true, () => false)
  const [flipped, setFlipped] = useState(false)
  const [view, setView] = useState<"preview" | "code">("preview")
  if (!examples) return null
  const { list, part, fallback, title } = examples
  const shown = name ?? title
  const at = Math.max(0, list.findIndex((each) => each.name === (name ?? "")))
  if ((at === 0) !== (part === "first")) return null
  const code = list[at]?.code ?? fallback
  // The server does not know the theme: until the page runs, Day.
  const night = (mounted && resolvedTheme === "dark") !== flipped
  return (
    <section id={id ?? anchor(shown)} data-example="" className={cn("my-8 min-w-0 scroll-mt-24", part === "first" && "mt-0")}>
      <div className="flex flex-col gap-3 md:h-9 md:flex-row md:items-center md:justify-between">
        {/* The first example stands right under the page's name: its own is only read out. */}
        <h3 className={part === "first" ? "sr-only" : "site-md truncate font-strong"}>{shown}</h3>
        <div className="flex items-center justify-between gap-3 md:ml-auto">
          <div className="flex items-center">
            <Tip label={night ? "Day" : "Night"}>
              <button type="button" aria-label={night ? `Show ${shown} in Day` : `Show ${shown} in Night`} className={iconButton} onClick={() => setFlipped(!flipped)}>
                {night ? <SunIcon /> : <MoonIcon />}
              </button>
            </Tip>
            <CopyIt value={code} label="Copy the code" />
          </div>
          <Switcher label={`Show ${shown} as`} options={{ preview: "Preview", code: "Code" }} value={view} onValue={setView} />
        </div>
      </div>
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
    </section>
  )
}

export { anchor, CodeBlock, CopyIt, Example, Examples, focus, iconButton, Switcher }
export type { ExampleCode }
