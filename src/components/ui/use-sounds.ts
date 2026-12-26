"use client"

import * as React from "react"

import { drawSound, RATE, sounds, type Sound, type SoundName } from "@/components/ui/sounds"

// Plays the sounds, and remembers on this device whether they are on. Each
// take is drawn once, a few milliseconds at a time after the page has settled,
// so a tap only has to start it.

// A sound held back by a sleeping audio context is dropped after this many
// milliseconds: late is worse than silent.
const LATE = 250

const DEFAULT_KEY = "antonio:sounds"

let context: AudioContext | null = null
let output: GainNode | null = null
let playing = 0
let busyUntil = 0
const buffers = new Map<Sound, (AudioBuffer | undefined)[]>()
const turns = new Map<Sound, number>()

const listeners = new Set<() => void>()
let storageKey = DEFAULT_KEY
let onByDefault = true
// Set when storage is blocked, so the switch still works for this visit.
let chosen: boolean | null = null

const soundOf = (sound: SoundName | Sound): Sound => (typeof sound === "string" ? sounds[sound] : sound)

// Call once, before the first sound, to keep the choice under the app's own
// key, or to start with sounds off.
function configureSounds(options: { storageKey?: string; defaultOn?: boolean }) {
  storageKey = options.storageKey ?? storageKey
  onByDefault = options.defaultOn ?? onByDefault
  chosen = null
  for (const listener of listeners) listener()
}

function soundsOn(): boolean {
  if (chosen !== null) return chosen
  if (typeof window === "undefined") return onByDefault
  try {
    const stored = window.localStorage.getItem(storageKey)
    return stored === null ? onByDefault : stored === "true"
  } catch {
    return onByDefault
  }
}

function setSoundsOn(on: boolean) {
  chosen = on
  try {
    window.localStorage.setItem(storageKey, String(on))
  } catch {}
  if (!on) hushSounds()
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  // Another tab changed the choice.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey && event.key !== null) return
    chosen = null
    if (!soundsOn()) hushSounds()
    listener()
  }
  listeners.add(listener)
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

// Makes the audio context. Null where the browser has no Web Audio.
function prepare(): AudioContext | null {
  if (context) return context
  if (typeof window === "undefined" || !window.AudioContext) return null
  try {
    context = new AudioContext({ latencyHint: "interactive" })
  } catch {}
  return context
}

// One take of a sound, drawn the first time it is asked for.
function bufferOf(audio: AudioContext, sound: Sound, take: number): AudioBuffer {
  let takes = buffers.get(sound)
  if (!takes) buffers.set(sound, (takes = []))
  let buffer = takes[take]
  if (!buffer) {
    const samples = drawSound(sound, take)
    buffer = audio.createBuffer(1, samples.length, RATE)
    buffer.copyToChannel(samples, 0)
    takes[take] = buffer
  }
  return buffer
}

function begin(audio: AudioContext, sound: Sound) {
  if (!output) {
    output = audio.createGain()
    output.connect(audio.destination)
  }
  const take = turns.get(sound) ?? 0
  turns.set(sound, (take + 1) % sound.takes)
  const source = audio.createBufferSource()
  source.buffer = bufferOf(audio, sound, take)
  source.connect(output)
  playing++
  source.onended = () => {
    playing--
  }
  source.start()
}

// Plays a sound by name, or one the app drew itself. Silent when sounds are
// off. Call it from the tap or key press that caused it.
function playSound(which: SoundName | Sound) {
  const sound = soundOf(which)
  const audio = soundsOn() ? prepare() : null
  if (!audio) return
  if (audio.state === "running") {
    begin(audio, sound)
    return
  }
  const asked = performance.now()
  audio
    .resume()
    .then(() => {
      if (soundsOn() && performance.now() - asked < LATE) begin(audio, sound)
    })
    .catch(() => {})
}

// Fades out whatever is sounding. Call it when speech or a recording starts.
function hushSounds() {
  if (!context || !output || playing === 0) return
  output.gain.setTargetAtTime(0, context.currentTime, 0.03)
  // The next sound gets a fresh output at full level.
  output = null
}

// For a sound that comes a moment after the tap, such as a shuffle once the
// cards are gathered. Browsers only let sound out inside a tap or key press,
// so call this in the tap. `ready` is drawn now, and nothing else is drawn
// for `busy` milliseconds, so the animation is not held up.
function wakeSounds({ ready, busy = 0 }: { ready?: SoundName | Sound; busy?: number } = {}) {
  const audio = soundsOn() ? prepare() : null
  if (!audio) return
  busyUntil = performance.now() + busy
  if (audio.state !== "running") void audio.resume().catch(() => {})
  if (ready) {
    const sound = soundOf(ready)
    bufferOf(audio, sound, turns.get(sound) ?? 0)
  }
}

// The switch: whether sounds are on, and its setter.
function useSoundsOn(): [boolean, (on: boolean) => void] {
  const on = React.useSyncExternalStore(subscribe, soundsOn, () => onByDefault)
  return [on, setSoundsOn]
}

// For the screen that plays them: draws its sounds ahead of time, and fades
// them out when the screen goes. Pass `ready` as a constant from outside the
// component. `after` is how many milliseconds the page gets to settle first.
function useSounds(ready: readonly (SoundName | Sound)[], { after = 1400 }: { after?: number } = {}) {
  const [on] = useSoundsOn()

  React.useEffect(() => {
    if (!on) return
    const waiting = ready.map(soundOf).flatMap((sound) => Array.from({ length: sound.takes }, (_, take) => ({ sound, take })))
    const next = () => {
      const wait = busyUntil - performance.now()
      if (wait > 0) {
        timer = window.setTimeout(next, wait)
        return
      }
      const one = waiting.shift()
      const audio = one && prepare()
      if (!one || !audio) return
      bufferOf(audio, one.sound, one.take)
      timer = window.setTimeout(next, 60)
    }
    let timer = window.setTimeout(next, after)
    return () => window.clearTimeout(timer)
  }, [on, ready, after])

  React.useEffect(() => hushSounds, [])
}

export { useSounds, useSoundsOn, playSound, wakeSounds, hushSounds, configureSounds }
