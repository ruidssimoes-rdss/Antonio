"use client"

import * as React from "react"
import { cn } from "cn"

import { PauseIcon, PlayIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { clamp, prefersReducedMotion, toward, useDrag, useFrame } from "@/components/ui/use-motion"

// Record Player: a Listen Player with a face, for a recording that has a
// cover. The record peeks over the top of the card; pressed, it comes up
// whole, and a finger on it turns the recording back and forth, one turn
// being six seconds. The arrow keys move it five.
// Reduced motion: the record does not turn while it plays.

const turn = 6
const defaultLabels = { play: "Play", pause: "Pause", up: "Bring the record up", down: "Put the record back", hint: "Turn it to move through", of: "of" }
const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`
const angleOf = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (Math.atan2(y - h / 2, x - w / 2) * 180) / Math.PI

function RecordPlayer({
  src,
  cover,
  title,
  by,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "children"> & {
  src: string
  // The picture on the record's label.
  cover: string
  title: string
  by?: string
  labels?: Partial<typeof defaultLabels>
}) {
  const labels = { ...defaultLabels, ...given }
  const audio = React.useRef<HTMLAudioElement>(null)
  const disc = React.useRef<HTMLSpanElement>(null)
  const move = React.useRef({ angle: 0, pace: 0, from: null as number | null })
  const [playing, setPlaying] = React.useState(false)
  const [up, setUp] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const [length, setLength] = React.useState(0)

  // The recording can be ready before the page is, and then nobody heard how long it is.
  React.useEffect(() => {
    if (audio.current?.readyState) audio.current.load()
  }, [src])

  const seek = (seconds: number) => {
    if (!audio.current || !length) return
    audio.current.currentTime = clamp(seconds, 0, length - 0.05)
    setAt(audio.current.currentTime)
  }
  useFrame(disc, (dt) => {
    const it = move.current
    it.pace = toward(it.pace, playing && it.from === null && !prefersReducedMotion(disc.current) ? 360 / turn : 0, dt, 4)
    it.angle += it.pace * dt
    if (disc.current) disc.current.style.rotate = `${it.angle}deg`
  })
  const drag = useDrag({
    down: (it) => {
      if (up) move.current.from = angleOf(it)
    },
    move: (it) => {
      const from = move.current.from
      if (from === null) return
      const by = ((angleOf(it) - from + 540) % 360) - 180
      move.current.from = from + by
      move.current.angle += by
      seek((audio.current?.currentTime ?? 0) + (by / 360) * turn)
    },
    up: (_, moved) => {
      move.current.from = null
      if (!moved) setUp(!up)
    },
  })
  return (
    <div data-slot="record-player" className={cn("relative h-80 w-72 overflow-hidden rounded-2xl bg-card ring-1 ring-(--raised-edge)", className)} {...props}>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setAt(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setLength(event.currentTarget.duration)}
      />
      <div
        role="button"
        tabIndex={0}
        aria-pressed={up}
        aria-label={up ? labels.down : labels.up}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            setUp(!up)
          }
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault()
            seek(at + (event.key === "ArrowRight" ? 5 : -5))
          }
        }}
        {...drag}
        className={cn(
          "absolute top-0 left-1/2 size-58 -translate-x-1/2 cursor-grab touch-none rounded-full transition-[translate] duration-theme ease-spring outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing motion-reduce:transition-none",
          up ? "translate-y-4" : "-translate-y-1/2"
        )}
      >
        <span ref={disc} className="relative block size-full overflow-hidden rounded-full bg-[repeating-radial-gradient(circle,#262626_0_1.5px,#1c1c1c_1.5px_3px)]">
          <span className="absolute inset-0 bg-[conic-gradient(from_20deg,transparent_0_8%,rgb(255_255_255/13%)_13%,transparent_19%_58%,rgb(255_255_255/10%)_63%,transparent_69%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt="" draggable={false} className="absolute inset-[30%] size-[40%] rounded-full object-cover" />
          <span className="absolute inset-[48%] rounded-full bg-card" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-lead">{title}</p>
          <p className="truncate text-sm text-muted-foreground tabular-nums">{up ? labels.hint : `${by ? `${by}, ` : ""}${time(at)} ${labels.of} ${time(length)}`}</p>
          <div className="mt-2 h-0.5 overflow-hidden rounded-full bg-secondary">
            <div style={{ width: `${length ? (at / length) * 100 : 0}%` }} className="h-full rounded-full bg-foreground" />
          </div>
        </div>
        <Button size="icon" className="size-11 rounded-full [&_svg]:size-5" aria-label={playing ? labels.pause : labels.play} onClick={() => (playing ? audio.current?.pause() : void audio.current?.play())}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </Button>
      </div>
    </div>
  )
}

export { RecordPlayer }
