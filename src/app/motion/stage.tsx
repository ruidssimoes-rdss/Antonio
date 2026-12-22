"use client"

import Link from "next/link"
import { createContext, use, useEffect, useRef, useState, type ReactNode } from "react"

import { PauseCircleIcon, RefreshCcwIcon } from "@/components/site-icons"
import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { ReducedMotionScope, useReducedMotion } from "@/components/ui/use-reduced-motion"
import { Tip } from "@/app/system/bars"
import { Canvas } from "@/app/system/canvas"
import { Code, Panel } from "@/app/system/panel"
import { DemoMenu, DemoStage } from "@/app/system/piece-object"

type UsedBy = { href: string; name: string }

// Each Replay click counts up; a stage runs its behaviour on every new count.
const StageContext = createContext({ run: 0, reduced: false })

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

// A behaviour's page: it runs on the canvas, Replay and Reduced motion at the
// canvas's corner, its code and the pieces that use it in the panel. Reduced
// motion holds on this canvas only (and the popups it opens), through
// data-reduced-motion and ReducedMotionScope. When the system already asks
// for it the toggle is on and stays put.
function MotionStage({ name, code, prompt, usedBy, children }: { name: string; code: string; prompt: string; usedBy: UsedBy[]; children: ReactNode }) {
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const [demos, setDemos] = useState<string[]>([])
  const [active, setActive] = useState(0)
  const system = useReducedMotion()
  const label = system ? "Reduced motion, on in your system" : "Reduced motion"

  return (
    <>
      <ReducedMotionScope reduced={reduced}>
        <StageContext value={{ run, reduced }}>
          <div data-motion-stage="" data-reduced-motion={reduced ? "" : undefined} className="contents [--demo-width:--spacing(160)]">
            <Canvas
              name={name}
              named
              tools={
                <>
                  <Tip label="Replay">
                    <Button variant="ghost" size="icon" aria-label="Replay" className="pointer-coarse:size-11" onClick={() => setRun((count) => count + 1)}>
                      <RefreshCcwIcon />
                    </Button>
                  </Tip>
                  <Tip label={label}>
                    <Toggle aria-label={label} className="size-7 px-0 pointer-coarse:size-11" pressed={reduced || system} disabled={system} onPressedChange={setReduced}>
                      <PauseCircleIcon />
                    </Toggle>
                  </Tip>
                </>
              }
              menu={demos.length > 1 && <DemoMenu demos={demos} active={active} onActive={setActive} />}
            >
              <DemoStage active={active} count={demos.length} onDemos={setDemos} onActive={setActive}>
                {children}
              </DemoStage>
            </Canvas>
          </div>
        </StageContext>
      </ReducedMotionScope>
      <Panel
        label={`${name}, code`}
        prompt={prompt}
        pages={[
          { value: "code", label: "Code", copy: code, body: <Code>{code}</Code> },
          ...(usedBy.length > 0
            ? [
                {
                  value: "used",
                  label: "Used by",
                  body: (
                    <ul className="-mx-2 text-sm">
                      {usedBy.map((piece) => (
                        <li key={piece.href}>
                          <Link href={piece.href} className="flex h-8 items-center rounded-sm px-2 outline-none pointer-coarse:h-11 hover:bg-tile-on focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid">
                            {piece.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]
            : []),
        ]}
      />
    </>
  )
}

export { MotionStage, useReplay, useStage }
