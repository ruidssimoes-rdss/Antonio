"use client"

import NextLink from "next/link"
import { createContext, use, useEffect, useId, useRef, useState, type ReactNode } from "react"

import { RefreshCcwIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Switch } from "@/components/ui/switch"
import { ReducedMotionScope } from "@/components/ui/use-reduced-motion"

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
// pieces in the middle, the pieces that use the behaviour at the bottom. The
// switch forces reduced motion on this stage only (and the popups it opens),
// through data-reduced-motion and ReducedMotionScope.
function MotionStage({ usedBy, children }: { usedBy: UsedBy[]; children: ReactNode }) {
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  const switchId = useId()

  return (
    <div className="flex w-160 max-w-full flex-col gap-10">
      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" size="sm" onClick={() => setRun((count) => count + 1)}>
          <RefreshCcwIcon data-icon="inline-start" />
          Replay
        </Button>
        <div className="flex items-center gap-2">
          <Switch id={switchId} checked={reduced} onCheckedChange={setReduced} />
          <Label htmlFor={switchId}>Reduced motion</Label>
        </div>
      </div>

      <ReducedMotionScope reduced={reduced}>
        <StageContext value={{ run, reduced }}>
          <div data-reduced-motion={reduced ? "" : undefined} className="flex flex-col gap-8">
            {children}
          </div>
        </StageContext>
      </ReducedMotionScope>

      {usedBy.length > 0 && (
        <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
          <span className="text-muted-foreground">Used by</span>
          {usedBy.map(({ href, name }) => (
            <Link key={href} render={<NextLink href={href} />}>
              {name}
            </Link>
          ))}
        </p>
      )}
    </div>
  )
}

export { MotionStage, useReplay, useStage }
export type { UsedBy }
