"use client"

import * as React from "react"
import { cn } from "cn"

import { PauseIcon, PlayIcon, RotateCwIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Toggle } from "@/components/ui/toggle"

// Listen Player: one short recording in a framed row, for listen and write.
// Play and pause, a Progress line for where it is, the time, a 0.75x toggle
// for a slower take and Play again. Give it src and it plays the file in
// its own audio element; without src (text to speech, a demo) it shows the
// controls and calls onPlay, and the app drives playing and value.

const time = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

const defaultLabels = { play: "Play", pause: "Pause", again: "Play again", slower: "Slower", played: "Played" }

function ListenPlayer({
  src,
  playing: playingProp,
  value: valueProp,
  duration: durationProp,
  onPlay,
  onPause,
  slower: slowerProp,
  onSlowerChange,
  slowRate = 0.75,
  labels: labelsProp,
  className,
}: {
  src?: string
  // Without src: the app says whether it plays, how far (0 to 100) and how long.
  playing?: boolean
  value?: number
  duration?: number
  onPlay?: () => void
  onPause?: () => void
  slower?: boolean
  onSlowerChange?: (slower: boolean) => void
  slowRate?: number
  labels?: Partial<typeof defaultLabels>
  className?: string
}) {
  const labels = { ...defaultLabels, ...labelsProp }
  const audio = React.useRef<HTMLAudioElement>(null)
  const [playingState, setPlaying] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const [length, setLength] = React.useState(0)
  const [slowerState, setSlowerState] = React.useState(false)
  const playing = playingProp ?? playingState
  const slower = slowerProp ?? slowerState
  const total = durationProp ?? length
  const value = valueProp ?? (total ? (at / total) * 100 : 0)

  React.useEffect(() => {
    if (audio.current) audio.current.playbackRate = slower ? slowRate : 1
  }, [slower, slowRate])

  const play = (fromStart = false) => {
    if (audio.current) {
      if (fromStart) audio.current.currentTime = 0
      void audio.current.play()
    }
    onPlay?.()
  }
  const pause = () => {
    audio.current?.pause()
    onPause?.()
  }

  return (
    <div data-slot="listen-player" className={cn("flex items-center gap-3 rounded-xl border p-2 pe-3", className)}>
      {src && (
        <audio
          ref={audio}
          src={src}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(event) => setAt(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setLength(event.currentTarget.duration)}
        />
      )}
      <Button size="icon" className="size-11 rounded-full [&_svg]:size-5" aria-label={playing ? labels.pause : labels.play} onClick={() => (playing ? pause() : play())}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </Button>
      <Progress value={value} aria-label={labels.played} className="flex-1" />
      {total > 0 && (
        <span className="text-sm whitespace-nowrap text-muted-foreground tabular-nums max-sm:hidden">
          {time((value / 100) * total)} / {time(total)}
        </span>
      )}
      <Toggle
        size="sm"
        pressed={slower}
        onPressedChange={(next) => {
          if (slowerProp === undefined) setSlowerState(next)
          onSlowerChange?.(next)
        }}
        aria-label={labels.slower}
      >
        {slowRate}×
      </Toggle>
      <Button variant="ghost" size="icon-sm" aria-label={labels.again} onClick={() => play(true)}>
        <RotateCwIcon />
      </Button>
    </div>
  )
}

export { ListenPlayer }
