"use client"

import NextLink from "next/link"
import { createContext, use, useEffect, useId, useRef, useState, type ReactNode } from "react"

import { RefreshCcwIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Switch } from "@/components/ui/switch"
import { ReducedMotionScope } from "@/components/ui/use-reduced-motion"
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
// pieces under them, the pieces that use the behaviour at the bottom. From
// 768 it takes the demo rows' three columns: every named part is a demo row
// (its name at the left), and anything without a name (the controls, a
// stage of one piece) sits in the demos column, so all of it shares one left
// edge. The switch forces reduced motion on this stage only (and the popups
// it opens), through data-reduced-motion and ReducedMotionScope.
function MotionStage({ usedBy, children }: { usedBy: UsedBy[]; children: ReactNode }) {
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const switchId = useId()

  return (
    <ReducedMotionScope reduced={reduced}>
      <StageContext value={{ run, reduced }}>
        <div
          data-reduced-motion={reduced ? "" : undefined}
          className="flex w-160 max-w-full flex-col gap-8 md:grid md:w-auto md:max-w-none md:grid-cols-[--spacing(40)_minmax(0,--spacing(160))_--spacing(40)] md:gap-x-6 md:*:[grid-column:2] md:*:data-[slot=demo-row]:[grid-column:1/-1]"
        >
          <div className="flex items-center justify-between gap-4 md:mb-2">
            <Button variant="outline" size="sm" onClick={() => setRun((count) => count + 1)}>
              <RefreshCcwIcon data-icon="inline-start" />
              Replay
            </Button>
            <div className="flex items-center gap-2">
              <Switch id={switchId} checked={reduced} onCheckedChange={setReduced} />
              <Label htmlFor={switchId}>Reduced motion</Label>
            </div>
          </div>

          {children}

          {usedBy.length > 0 && (
            <Row label="Used by">
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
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
