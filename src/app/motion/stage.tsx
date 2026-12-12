"use client"

import NextLink from "next/link"
import { createContext, use, useEffect, useId, useRef, useState, type ReactNode } from "react"

import { RefreshCcwIcon } from "@/components/site-icons"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Switch } from "@/components/ui/switch"
import { ReducedMotionScope, useReducedMotion } from "@/components/ui/use-reduced-motion"
import { Row } from "@/app/library/demos/row"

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

// A Motion page's stage: Replay and a Reduced motion switch at the top, the
// pieces under them, the pieces that use the behaviour at the bottom. Every
// part is a tile (Row), a nameless one for a stage of one piece, each
// demo at most 640 wide, as the Motion column was; the controls sit above
// the tiles on their left edge. The switch forces reduced motion on this stage only (and the popups
// it opens), through data-reduced-motion and ReducedMotionScope. When the
// system already asks for reduced motion the switch shows on and stays put,
// and says why: the stage cannot show the full motion there.
function MotionStage({ usedBy, still = false, children }: { usedBy: UsedBy[]; still?: boolean; children: ReactNode }) {
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const system = useReducedMotion()
  const switchId = useId()

  return (
    <ReducedMotionScope reduced={reduced}>
      <StageContext value={{ run, reduced }}>
        <div
          data-motion-stage=""
          data-reduced-motion={reduced ? "" : undefined}
          className="flex flex-col gap-4 [--demo-width:--spacing(160)]"
        >
          <div className={still ? "hidden" : "flex items-center justify-between gap-4 md:mb-2"}>
            <Button variant="outline" size="sm" onClick={() => setRun((count) => count + 1)}>
              <RefreshCcwIcon data-icon="inline-start" />
              Replay
            </Button>
            <div className="flex items-center gap-2">
              <Switch id={switchId} checked={reduced || system} disabled={system} onCheckedChange={setReduced} />
              <Label htmlFor={switchId}>{system ? "Reduced motion (on in your system settings)" : "Reduced motion"}</Label>
            </div>
          </div>

          {children}

          {usedBy.length > 0 && (
            <Row label="Used by">
              <p className="flex max-w-160 flex-wrap gap-x-3 gap-y-1 text-sm">
                {usedBy.map(({ href, name }) => (
                  <Link key={href} render={<NextLink href={href} />}>
                    {name}
                  </Link>
                ))}
              </p>
            </Row>
          )}
        </div>
      </StageContext>
    </ReducedMotionScope>
  )
}

export { MotionStage, useReplay, useStage }
