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
// look "wave" is for a longer listen at the top of a page: a grey bar with
// no line, a round play button in the brand, the recording as a waveform
// that fills as it plays, and the time. Drag or press the waveform to move,
// or use the arrow keys on it (with src, or with onSeek). peaks are the
// recording's own levels, 0 to 1; without them it draws an even voice.
// playsLeft is for a test, where a recording can be heard a set number of
// times: the wave then says how many are left in place of the time, always
// plays from the start and cannot be moved or paused.
// rate is how fast it plays from the start (1 as recorded). A file that does
// not load says so in the waveform's or the line's place, the button tries
// it again, and onError tells the app; onPlay is only called once there is
// sound, so a play that failed is never counted.

const time = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

const defaultLabels = { play: "Play", pause: "Pause", again: "Play again", slower: "Slower", played: "Played", seek: "Place in the recording", left: "{n} left", failed: "The recording didn't load. Try again.", retry: "Try again" }

// An even voice: phrases that swell and fall.
const voice = Array.from({ length: 46 }, (_, at) => 0.22 + 0.68 * Math.abs(Math.sin(at * 1.7) * Math.cos(at * 0.43 + 0.6)))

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
  rate = 1,
  onError,
  look = "row",
  peaks,
  onSeek,
  playsLeft,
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
  // How fast it plays, 1 as recorded.
  rate?: number
  // The file did not load, or stopped loading: started says if it was playing by then.
  onError?: (started: boolean) => void
  look?: "row" | "wave"
  // The recording's levels for the waveform, 0 to 1, about 46 of them.
  peaks?: number[]
  // The waveform was moved, 0 to 100.
  onSeek?: (value: number) => void
  // How many times it may still be played (look wave). The app counts, on onPlay.
  playsLeft?: number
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

  // The file that failed, so a new one starts clean.
  const [failedSrc, setFailedSrc] = React.useState<string>()
  const failed = Boolean(src) && failedSrc === src
  const attempt = React.useRef(0)
  const started = React.useRef(false)
  const calls = React.useRef({ onPlay, onError })
  React.useEffect(() => {
    calls.current = { onPlay, onError }
  })

  const speed = slower ? slowRate : rate
  React.useEffect(() => {
    if (!audio.current) return
    // Loading again goes back to the default.
    audio.current.defaultPlaybackRate = speed
    audio.current.playbackRate = speed
  }, [speed, src])

  const fail = React.useCallback(() => {
    attempt.current++
    setPlaying(false)
    setFailedSrc(src)
    calls.current.onError?.(started.current)
    started.current = false
  }, [src])
  // A file can fail before the page is ready to hear it.
  React.useEffect(() => {
    if (audio.current?.error) fail()
  }, [fail])

  // The recording can be ready before the page is, and then nobody heard how long it is.
  React.useEffect(() => {
    if (audio.current?.readyState) audio.current.load()
  }, [src])

  const play = (fromStart = false) => {
    const sound = audio.current
    if (!sound) return onPlay?.()
    if (sound.error) sound.load()
    else if (fromStart) sound.currentTime = 0
    setFailedSrc(undefined)
    const now = ++attempt.current
    sound.play().then(
      () => {
        if (now !== attempt.current) return
        started.current = true
        calls.current.onPlay?.()
      },
      // A file that fails says so itself; a pause while it loads is no failure.
      () => now === attempt.current && setPlaying(false)
    )
  }
  const pause = () => {
    audio.current?.pause()
    onPause?.()
  }

  const seek = (next: number) => {
    if (audio.current && total) {
      audio.current.currentTime = (next / 100) * total
      setAt(audio.current.currentTime)
    }
    onSeek?.(next)
  }

  const sound = src && (
    <audio
      ref={audio}
      src={src}
      preload="metadata"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnded={() => {
        started.current = false
        setPlaying(false)
      }}
      onError={fail}
      onTimeUpdate={(event) => setAt(event.currentTarget.currentTime)}
      onLoadedMetadata={(event) => setLength(event.currentTarget.duration)}
    />
  )

  const failure = <span role="status" className={failed ? "min-w-0 flex-1 text-sm text-destructive-ink" : "sr-only"}>{failed && labels.failed}</span>

  if (look === "wave") {
    const bars = peaks ?? voice
    const now = time((value / 100) * total)
    const counted = playsLeft !== undefined
    return (
      <div data-slot="listen-player" data-look="wave" className={cn("flex items-center gap-3.5 rounded-4xl bg-(--listen-ground,var(--secondary)) p-2.5 pe-4.5 md:p-3 md:pe-5.5", className)}>
        {sound}
        <Button className="size-11.5 shrink-0 rounded-full p-0 [&_svg]:size-5" aria-label={failed ? labels.retry : playing && !counted ? labels.pause : labels.play} disabled={counted && (playing || playsLeft < 1)} onClick={() => (counted ? play(true) : playing ? pause() : play())}>
          {failed ? <RotateCwIcon /> : playing && !counted ? <PauseIcon /> : <PlayIcon />}
        </Button>
        {src && failure}
        <div hidden={failed} className="relative flex h-11 min-w-0 flex-1 items-center rounded-lg has-focus-visible:ring-3 has-focus-visible:ring-ring/50 [&[hidden]]:hidden">
          <div aria-hidden="true" className="flex h-8 w-full items-center justify-between gap-px overflow-hidden">
            {bars.map((level, at) => (
              <span
                key={at}
                className={cn("w-0.75 min-w-px shrink rounded-full", (at + 0.5) / bars.length <= value / 100 ? "bg-primary" : "bg-foreground/20")}
                style={{ height: `${Math.round(Math.min(1, Math.max(0.08, level)) * 100)}%` }}
              />
            ))}
          </div>
          {(src || onSeek) && !counted ? (
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(value)}
              onChange={(event) => seek(Number(event.currentTarget.value))}
              aria-label={labels.seek}
              aria-valuetext={`${now} / ${time(total)}`}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          ) : null}
        </div>
        {counted ? <span className="text-sm whitespace-nowrap text-muted-foreground tabular-nums">{labels.left.replace("{n}", String(playsLeft))}</span> : total > 0 && <span className="text-sm whitespace-nowrap text-foreground tabular-nums">{value > 0 ? now : time(total)}</span>}
      </div>
    )
  }

  return (
    <div data-slot="listen-player" className={cn("flex items-center gap-3 rounded-xl border p-2 pe-3", className)}>
      {sound}
      <Button size="icon" className="size-11 rounded-full [&_svg]:size-5" aria-label={failed ? labels.retry : playing ? labels.pause : labels.play} onClick={() => (playing ? pause() : play())}>
        {failed ? <RotateCwIcon /> : playing ? <PauseIcon /> : <PlayIcon />}
      </Button>
      {src && failure}
      {!failed && <Progress value={value} aria-label={labels.played} className="flex-1" />}
      {total > 0 && !failed && (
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
