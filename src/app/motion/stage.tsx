"use client"

import { createContext, use, useEffect, useRef, useState, type ReactNode } from "react"

import { PauseCircleIcon, RefreshCcwIcon } from "@/components/site-icons"
import { ReducedMotionScope, useReducedMotion } from "@/components/ui/use-reduced-motion"
import { Detail, heading, Part, Rule, type Neighbour } from "@/app/system/detail"
import { anchor, Examples, iconButton } from "@/app/system/example"
import { Things, type Card } from "@/app/system/overview"
import { Table } from "@/app/system/table"
import { Tip } from "@/app/system/tip"

// Each Replay click counts up; a stage runs its behaviour on every new count.
// `only` is the number of the example this stage is drawn for.
const StageContext = createContext({ run: 0, reduced: false, only: 0 })

function useStage() {
  return use(StageContext)
}

// Runs `play` on each Replay, never on load. Whatever it returns is called
// before the next run or when the page goes, to stop timers.
function useReplay(play: () => void | (() => void)) {
  const { run } = useStage()
  const latest = useRef(play)
  useEffect(() => {
    latest.current = play
  })
  useEffect(() => {
    if (run === 0) return
    return latest.current()
  }, [run])
}

// One example of a behaviour, with Replay and Reduced motion among its tools.
// Reduced motion holds on this example only (and the popups it opens),
// through data-reduced-motion and ReducedMotionScope. When the system already
// asks for it the button is on and stays put.
function MotionExample({ name, title, code, list, only, children }: { name: string; title: string; code: string; list: string[]; only: number; children: ReactNode }) {
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const system = useReducedMotion()
  const label = system ? "Reduced motion, on in your system" : "Reduced motion"
  const shown = name || title
  return (
    <ReducedMotionScope reduced={reduced}>
      <StageContext value={{ run, reduced, only }}>
        <div data-motion-stage="" data-reduced-motion={reduced ? "" : undefined} className="contents [&_:has(>[data-example])]:contents">
          <Examples.Provider
            value={{
              list: list.map((each) => ({ name: each, code })),
              only,
              fallback: code,
              title,
              tools: (
                <>
                  <Tip label="Replay">
                    <button type="button" aria-label={`Replay ${shown}`} className={iconButton} onClick={() => setRun((count) => count + 1)}>
                      <RefreshCcwIcon />
                    </button>
                  </Tip>
                  <Tip label={label}>
                    <button
                      type="button"
                      aria-label={`${label}, ${shown}`}
                      aria-pressed={reduced || system}
                      aria-disabled={system}
                      className={`${iconButton} aria-pressed:bg-muted aria-pressed:text-foreground`}
                      onClick={() => !system && setReduced(!reduced)}
                    >
                      <PauseCircleIcon />
                    </button>
                  </Tip>
                </>
              ),
            }}
          >
            {children}
          </Examples.Provider>
        </div>
      </StageContext>
    </ReducedMotionScope>
  )
}

// A behaviour's first example at rest, for its card.
function MotionStill({ demos = [""], children }: { demos?: string[]; children: ReactNode }) {
  return (
    <StageContext value={{ run: 0, reduced: false, only: 0 }}>
      <Examples.Provider value={{ list: demos.map((name) => ({ name, code: "" })), only: 0, bare: true, fallback: "", title: demos[0] }}>{children}</Examples.Provider>
    </StageContext>
  )
}

// A behaviour's page: the piece's page, playing. Each example runs on its
// own; under them, what it does in words, and the pieces that use it.
function MotionPage({
  name,
  code,
  demos = [""],
  words,
  usedBy,
  previous,
  next,
  children,
}: {
  name: string
  code: string
  demos?: string[]
  words?: { head: string[]; rows: { name: string; text: string }[] }
  usedBy: Card[]
  previous?: Neighbour
  next?: Neighbour
  children: ReactNode
}) {
  const others = demos.slice(1)
  const example = (demo: string, index: number) => (
    <MotionExample key={demo} name={demo} title={name} code={code} list={demos} only={index}>
      {children}
    </MotionExample>
  )
  return (
    <Detail
      name={name}
      previous={previous}
      next={next}
      parts={[
        ...(others.length ? [{ id: "examples", name: "Examples" }] : []),
        ...others.map((demo) => ({ id: anchor(demo), name: demo })),
        ...(words ? [{ id: "rules", name: "Rules" }] : []),
        ...(usedBy.length ? [{ id: "used-by", name: "Used by" }] : []),
      ]}
    >
      {example(demos[0], 0)}
      {others.length > 0 && (
        <>
          <Rule />
          <h2 id="examples" className={heading}>
            Examples
          </h2>
          {others.map((demo, index) => example(demo, index + 1))}
        </>
      )}
      {words && (
        <Part name="Rules">
          <Table stack head={words.head} widths={[30, 70]} rows={words.rows.map((row) => ({ key: row.name, cells: [row.name, row.text] }))} />
        </Part>
      )}
      {usedBy.length > 0 && (
        <Part name="Used by">
          <Things cards={usedBy} />
        </Part>
      )}
    </Detail>
  )
}

export { MotionPage, MotionStill, useReplay, useStage }
