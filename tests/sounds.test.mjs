import assert from "node:assert/strict"
import { test } from "node:test"

import { drawSound, RATE, sounds } from "../src/components/ui/sounds.ts"

// The loudness of every take. A change here means a sound changed.
const LOUDNESS = {
  success: [0.1148, 0.1118, 0.1053],
  miss: [0.0659, 0.0653],
  complete: [0.0599],
  end: [0.0458],
  shuffle: [0.0549, 0.0561],
  tap: [0.0611, 0.0597],
  on: [0.06],
  off: [0.0699],
  copy: [0.0506],
  send: [0.0714],
  receive: [0.0607],
  notify: [0.068],
  saved: [0.0652],
  done: [0.0602],
  undo: [0.0779],
  remove: [0.0765],
  warning: [0.078],
  error: [0.0782],
}

const all = Object.values(sounds).flatMap((sound) => Array.from({ length: sound.takes }, (_, take) => ({ sound, take })))

test("every take reaches its peak, never past it, and ends in silence", () => {
  for (const { sound, take } of all) {
    const samples = drawSound(sound, take)
    const top = samples.reduce((max, v) => Math.max(max, Math.abs(v)), 0)
    assert.ok(Math.abs(top - sound.peak) < 0.001, `${sound.name} ${take} peaks at ${top}`)
    assert.ok(Math.abs(samples[samples.length - 1]) < 0.001)
    assert.ok(sound.peak < 0.5)
  }
})

test("the sounds are the ones that were approved", () => {
  for (const { sound, take } of all) {
    const samples = drawSound(sound, take)
    const loudness = Math.sqrt(samples.reduce((sum, v) => sum + v * v, 0) / samples.length)
    assert.ok(Math.abs(loudness - LOUDNESS[sound.name][take]) < 0.0002, `${sound.name} ${take} is ${loudness}`)
  }
})

test("a take is the same every time, and differs from the next", () => {
  for (const sound of Object.values(sounds)) {
    assert.deepEqual(drawSound(sound, 0), drawSound(sound, 0))
    if (sound.takes > 1) assert.notDeepEqual(drawSound(sound, 0), drawSound(sound, 1))
  }
})

test("success climbs and miss sinks", () => {
  // Pitch from the zero crossings of 60 ms.
  const pitch = (samples, at) => {
    const part = samples.subarray(Math.round(at * RATE), Math.round((at + 0.06) * RATE))
    let crossings = 0
    for (let i = 1; i < part.length; i++) if (part[i - 1] < 0 !== part[i] < 0) crossings++
    return crossings / 2 / 0.06
  }
  for (let take = 0; take < sounds.success.takes; take++) {
    const samples = drawSound(sounds.success, take)
    assert.ok(pitch(samples, 0.3) > 2 * pitch(samples, 0.01))
  }
  for (let take = 0; take < sounds.miss.takes; take++) {
    const samples = drawSound(sounds.miss, take)
    assert.ok(pitch(samples, 0.35) < pitch(samples, 0.02))
  }
})
