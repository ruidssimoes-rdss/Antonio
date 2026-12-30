"use client"

import * as React from "react"

import { PauseIcon, PlayIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Narrator, voiceLevels, type NarratorState, type NarratorTone } from "@/components/ui/narrator"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { boat } from "./pen-drawing"
import { SkyOrbExample } from "./relatives"
import { Row } from "./row"

const states: [NarratorState, string][] = [["speaking", "Speaking"], ["waiting", "Waiting"], ["quiet", "Quiet"]]
const tones: [NarratorTone, string][] = [["cobalt", "Cobalt"], ["ink", "Ink"], ["sea", "Sea"], ["dusk", "Dusk"]]
const recording = "/blocks/read-along/waves-marta.mp3"

function WithVoice() {
  const audio = React.useRef<HTMLAudioElement>(null)
  const levels = React.useRef<(seconds: number) => number>(null)
  const [playing, setPlaying] = React.useState(false)
  const level = React.useCallback(() => levels.current?.(audio.current?.currentTime ?? 0) ?? 0, [])
  const press = () => {
    if (playing) return audio.current?.pause()
    if (!levels.current) voiceLevels(recording).then((read) => { levels.current = read }, () => {})
    audio.current?.play().catch(() => setPlaying(false))
  }
  return (
    <div className="flex flex-col items-center gap-6">
      <Narrator state={playing ? "speaking" : "quiet"} level={level} size={224} />
      <Button variant="secondary" size="icon" aria-label={playing ? "Pause" : "Play"} onClick={press}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </Button>
      <audio ref={audio} src={recording} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
    </div>
  )
}

const paints: [string, string][] = [["#2b4a86", "Blue"], ["#b04b2b", "Brick"], ["#2f5743", "Green"], ["#ecd09a", "Sand"]]

function InChalk() {
  const [paint, setPaint] = React.useState(paints[0][0])
  return (
    <div className="flex flex-col items-center gap-6">
      <Narrator finish="chalk" drawing={boat} size={288} style={{ "--orb-1": paint } as React.CSSProperties} />
      <SegmentedControl size="sm" aria-label="Paint" value={paint} onValueChange={(value) => value && setPaint(value)}>
        {paints.map(([value, name]) => <SegmentedControlItem key={value} value={value}>{name}</SegmentedControlItem>)}
      </SegmentedControl>
    </div>
  )
}

function NarratorDemo() {
  const [state, setState] = React.useState<NarratorState>("speaking")
  const [tone, setTone] = React.useState<NarratorTone>("cobalt")
  return (
    <>
      <Row label="With a recording">
        <WithVoice />
      </Row>
      <Row label="States">
        <div className="flex flex-col items-center gap-6">
          <Narrator state={state} size={224} />
          <SegmentedControl size="sm" aria-label="State" value={state} onValueChange={(value) => value && setState(value as NarratorState)}>
            {states.map(([value, name]) => <SegmentedControlItem key={value} value={value}>{name}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>
      </Row>
      <Row label="Tones">
        <div className="flex flex-col items-center gap-6">
          <Narrator tone={tone} size={224} />
          <SegmentedControl size="sm" aria-label="Tone" value={tone} onValueChange={(value) => value && setTone(value as NarratorTone)}>
            {tones.map(([value, name]) => <SegmentedControlItem key={value} value={value}>{name}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>
      </Row>
      <Row label="In chalk, with a drawing">
        <InChalk />
      </Row>
      <SkyOrbExample />
    </>
  )
}

export { NarratorDemo }
