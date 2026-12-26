// Short interface sounds, drawn as samples in code, so there are no files to
// fetch. Round and toy-like: wooden mallets, bubbles that bend up or down, a
// whistle, and a brush of paper. All in C major pentatonic, so any two can
// overlap. Pure: no browser needed. use-sounds.ts plays them.

const RATE = 44100

type Samples = Float32Array<ArrayBuffer>

// One sound. `takes` is how many slightly different versions it has, so a
// sound heard often does not repeat itself exactly. `peak` is its loudest
// sample: speech peaks near 1, so sounds stay under half of that.
type Sound = {
  name: string
  seconds: number
  peak: number
  takes: number
  draw: (out: Samples, take: number) => void
}

// Hz by name. C4 is middle C.
const NOTES = {
  C3: 130.81,
  G3: 196,
  A3: 220,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  G4: 392,
  A4: 440,
  C5: 523.25,
  D5: 587.33,
  E5: 659.26,
  G5: 783.99,
  A5: 880,
  C6: 1046.5,
  D6: 1174.66,
  E6: 1318.51,
  G6: 1567.98,
} as const

const { C3, G3, A3, C4, D4, E4, G4, A4, C5, D5, E5, G5, A5, C6, D6, E6, G6 } = NOTES

// A small seeded generator, so a take always sounds the same.
function noise(seed: number): () => number {
  let state = seed * 2654435761 || 1
  return () => {
    state = (Math.imul(state ^ (state >>> 15), 2246822519) + 0x6d2b79f5) | 0
    return ((state ^ (state >>> 13)) >>> 0) / 2147483648 - 1
  }
}

// Paper: noise through a band-pass at `tone` Hz, rising for `rise` seconds and
// dying away over `fall`.
function brush(
  out: Samples,
  at: number,
  { tone, q, rise, fall, level, seed }: { tone: number; q: number; rise: number; fall: number; level: number; seed: number }
) {
  const next = noise(seed)
  const f = 2 * Math.sin((Math.PI * tone) / RATE)
  let low = 0
  let band = 0
  const from = Math.round(at * RATE)
  const length = Math.round((rise + fall * 6) * RATE)
  for (let i = 0; i < length && from + i < out.length; i++) {
    const t = i / RATE
    const high = next() - low - band / q
    band += f * high
    low += f * band
    out[from + i] += band * level * (t < rise ? t / rise : Math.exp(-(t - rise) / fall))
  }
}

// A wooden bar struck with a soft mallet: the note, its fourth partial for the
// wood, and a higher one for the knock.
function mallet(out: Samples, at: number, note: number, level: number, ring = 0.16) {
  const from = Math.round(at * RATE)
  const size = Math.min(out.length - from, Math.round(ring * 8 * RATE))
  for (let i = 0; i < size; i++) {
    const t = i / RATE
    const w = 2 * Math.PI * note * t
    const body = Math.sin(w) * Math.exp(-t / ring)
    // The wood and the knock are over long before the note is, so most
    // samples need one sine.
    const wood = t > ring * 1.4 ? 0 : Math.sin(3.93 * w) * Math.exp(-t / (ring * 0.18)) * 0.28
    const knock = t > 0.05 || note > 1000 ? 0 : Math.sin(9.2 * w) * Math.exp(-t / 0.006) * 0.12
    out[from + i] += (body + wood + knock) * level * Math.min(1, t / 0.002)
  }
}

// A bubble: a round tone that bends from pitch `a` to pitch `b`, `bend`
// seconds to get most of the way, over `length`.
function bubble(
  out: Samples,
  at: number,
  { a, b, bend, length, level }: { a: number; b: number; bend: number; length: number; level: number }
) {
  const from = Math.round(at * RATE)
  const size = Math.round(length * RATE)
  let phase = 0
  for (let i = 0; i < size && from + i < out.length; i++) {
    const t = i / RATE
    phase += (2 * Math.PI * (b + (a - b) * Math.exp(-t / bend))) / RATE
    const shape = Math.min(1, t / 0.004) * Math.pow(1 - i / size, 1.6)
    out[from + i] += (Math.sin(phase) + 0.24 * Math.sin(2 * phase)) * level * shape
  }
}

// Lips whistling: almost a pure tone gliding along `path` (seconds, then
// semitones over `note`), with a little breath around it.
function whistle(
  out: Samples,
  at: number,
  note: number,
  { path, length, level, seed }: { path: [number, number][]; length: number; level: number; seed: number }
) {
  const next = noise(seed)
  const from = Math.round(at * RATE)
  let phase = 0
  let low = 0
  let band = 0
  let leg = 0
  for (let i = 0; i < length * RATE && from + i < out.length; i++) {
    const t = i / RATE
    while (leg < path.length - 2 && t > path[leg + 1][0]) leg++
    const [start, a] = path[leg]
    const [end, b] = path[leg + 1]
    const part = Math.min(1, (t - start) / (end - start))
    const hz = note * Math.pow(2, (a + (b - a) * part * part * (3 - 2 * part)) / 12)
    phase += (2 * Math.PI * hz) / RATE
    const f = 2 * Math.sin((Math.PI * hz) / RATE)
    const high = next() - low - band / 5
    band += f * high
    low += f * band
    const swell = Math.min(1, t / 0.018) * Math.min(1, (length - t) / 0.04)
    out[from + i] += (Math.sin(phase) + 0.07 * Math.sin(2 * phase) + 0.09 * band) * swell * level
  }
}

// Something went right: a bubble swoops up and carries on into a whistle.
// Steady at the top: a slide that ends low sounds like a no, and a ringing
// note like a bell.
const success: Sound = {
  name: "success",
  seconds: 0.42,
  peak: 0.3,
  takes: 3,
  draw(out, take) {
    const note = [C4, D4, A3][take]
    bubble(out, 0, { a: note * 0.63, b: note * 1.78, bend: 0.07, length: 0.18, level: 0.85 })
    bubble(out, 0.13, { a: note * 1.3, b: note / 2, bend: 0.015, length: 0.12, level: 0.5 })
    const path: [number, number][] = [
      [0, 14],
      [0.09, 19],
      [0.15, 24],
      [0.24, 24],
    ]
    whistle(out, 0.13, note, { path, length: 0.24, level: 0.75, seed: 21 })
  },
}

// Not this time: two droopy bubbles, the second sinking. A shrug, not a buzzer.
const miss: Sound = {
  name: "miss",
  seconds: 0.75,
  peak: 0.32,
  takes: 2,
  draw(out, take) {
    const [first, second] = take ? [G4, D4] : [A4, E4]
    bubble(out, 0, { a: first * 1.25, b: first, bend: 0.03, length: 0.15, level: 0.8 })
    bubble(out, 0.16, { a: second * 1.3, b: second * 0.86, bend: 0.09, length: 0.34, level: 1 })
    mallet(out, 0.16, second, 0.3, 0.06)
  },
}

// A whole thing finished: a skipping tune over a round bass, and a last chord
// with a bubble popping on top.
const complete: Sound = {
  name: "complete",
  seconds: 2.4,
  peak: 0.38,
  takes: 1,
  draw(out) {
    const tune: [number, number][] = [
      [0, C5],
      [0.13, E5],
      [0.26, G5],
      [0.46, A5],
      [0.59, G5],
      [0.78, C6],
    ]
    for (const [at, note] of tune) mallet(out, at, note, 0.8, 0.15)
    const bass: [number, number][] = [
      [0, C3],
      [0.26, G3],
      [0.46, C4],
      [0.78, C3],
    ]
    for (const [at, note] of bass) bubble(out, at, { a: note * 1.5, b: note, bend: 0.012, length: 0.24, level: 0.6 })
    ;[E5, G5, C5].forEach((note, i) => mallet(out, 0.79 + i * 0.012, note, 0.45, 0.3))
    ;[E6, G6].forEach((note, i) => mallet(out, 1.02 + i * 0.09, note, 0.4 - i * 0.08, 0.2))
    bubble(out, 1.25, { a: 700, b: 1700, bend: 0.03, length: 0.07, level: 0.4 })
  },
}

// Stopped early: the tune turned round, on its way home.
const end: Sound = {
  name: "end",
  seconds: 1.3,
  peak: 0.32,
  takes: 1,
  draw(out) {
    ;[G5, E5, C5].forEach((note, i) => mallet(out, i * 0.13, note, 0.8, 0.15))
    bubble(out, 0.26, { a: C4, b: C3, bend: 0.02, length: 0.26, level: 0.6 })
    mallet(out, 0.26, E4, 0.3, 0.2)
  },
}

// The bubbles of the two riffles, one a card, climbing.
const CLIMB = [
  [C5, D5, E5, G5, A5, C6, D6],
  [E5, G5, A5, C6, D6, E6, G6],
]

// Cards shuffled twice over. The sound follows the picture, so it is made from
// the animation's own times: `riffle` is how long one riffle lasts, and
// `landings` is when each card of it lands, lowest first, for both riffles.
// All in milliseconds from the start. Seven cards a riffle at most.
function makeShuffle({ riffle, landings }: { riffle: number; landings: [number[], number[]] }): Sound {
  return {
    name: "shuffle",
    seconds: (2 * riffle) / 1000 + 0.15,
    peak: 0.3,
    takes: 2,
    draw(out, take) {
      for (const n of [0, 1] as const) {
        const start = (n * riffle) / 1000
        const seed = 100 + take * 50 + n * 20
        // The halves slide apart, then every card pops as it falls back, over
        // a flutter of paper, and the deck knocks square.
        brush(out, start + 0.01, { tone: 1500 + n * 150, q: 0.7, rise: 0.09, fall: 0.04, level: 0.22, seed })
        const uneven = noise(seed + 1)
        landings[n].forEach((ms, i) => {
          const at = ms / 1000 - 0.04
          const note = CLIMB[n][take && i % 2 ? i - 1 : i]
          bubble(out, at, { a: note * 0.6, b: note, bend: 0.008, length: 0.06, level: 0.55 + i * 0.03 })
          for (const part of [0, 0.5]) {
            brush(out, at + part * 0.028 + uneven() * 0.002, {
              tone: 2700 + uneven() * 400,
              q: 1,
              rise: 0.0015,
              fall: 0.006,
              level: 0.32 + uneven() * 0.06,
              seed: seed + 100 + i * 2 + part * 2,
            })
          }
        })
        mallet(out, Math.max(...landings[n]) / 1000 + 0.008, n ? C5 : G4, 0.6, 0.05)
      }
    },
  }
}

const shuffle = makeShuffle({
  riffle: 620,
  landings: [
    [434, 461.9, 489.8, 517.7, 545.6, 573.5, 601.4],
    [1054, 1081.9, 1109.8, 1137.7, 1165.6, 1193.5, 1221.4],
  ],
})

// The Soft family, for work apps: shorter, lower and quieter than the ones
// above. Felt for most, dry wood for the two that call someone back. No note
// is under A3 but where a bubble starts: lower ones vanish on small speakers.

// A felt-covered mallet: the note and a trace of its octave, with no knock.
function felt(out: Samples, at: number, note: number, level: number, ring: number) {
  const from = Math.round(at * RATE)
  const size = Math.min(out.length - from, Math.round(ring * 8 * RATE))
  for (let i = 0; i < size; i++) {
    const t = i / RATE
    const w = 2 * Math.PI * note * t
    const octave = 0.2 * Math.sin(2 * w) * Math.exp(-t / (ring * 0.4))
    out[from + i] += (Math.sin(w) * Math.exp(-t / ring) + octave) * level * Math.min(1, t / 0.006)
  }
}

// Several strikes that ring alike: seconds in, the note, how hard.
type Strike = [at: number, note: number, level: number]
const felts = (out: Samples, ring: number, strikes: Strike[]) => strikes.forEach(([at, note, level]) => felt(out, at, note, level, ring))
const woods = (out: Samples, ring: number, strikes: Strike[]) => strikes.forEach(([at, note, level]) => mallet(out, at, note, level, ring))

// A button pressed. Two versions, as it is heard the most.
const tap: Sound = {
  name: "tap",
  seconds: 0.13,
  peak: 0.247,
  takes: 2,
  draw(out, take) {
    felts(out, 0.028, [[0, take ? D4 : E4, 1]])
  },
}

// A switch turned on: a small step up.
const on: Sound = {
  name: "on",
  seconds: 0.15,
  peak: 0.242,
  takes: 1,
  draw(out) {
    felts(out, 0.034, [[0, C4, 0.6], [0.045, G4, 1]])
  },
}

// A switch turned off: the same step down.
const off: Sound = {
  name: "off",
  seconds: 0.15,
  peak: 0.252,
  takes: 1,
  draw(out) {
    felts(out, 0.034, [[0, G4, 0.6], [0.045, C4, 1]])
  },
}

// Something copied: one note, and its copy.
const copy: Sound = {
  name: "copy",
  seconds: 0.21,
  peak: 0.206,
  takes: 1,
  draw(out) {
    felts(out, 0.028, [[0, G4, 0.7], [0.07, G4, 1]])
  },
}

// A message sent: a bubble up and away.
const send: Sound = {
  name: "send",
  seconds: 0.34,
  peak: 0.275,
  takes: 1,
  draw(out) {
    bubble(out, 0, { a: G3, b: G4, bend: 0.05, length: 0.16, level: 0.5 })
    felts(out, 0.05, [[0.11, G4, 0.8]])
  },
}

// A message came in.
const receive: Sound = {
  name: "receive",
  seconds: 0.42,
  peak: 0.273,
  takes: 1,
  draw(out) {
    felts(out, 0.06, [[0, D4, 0.7], [0.09, G4, 1]])
  },
}

// Something needs a look: dry wood, so it stands out from the rest.
const notify: Sound = {
  name: "notify",
  seconds: 0.48,
  peak: 0.321,
  takes: 1,
  draw(out) {
    woods(out, 0.06, [[0, C4, 0.8], [0.12, G4, 1], [0.24, G4, 0.6]])
  },
}

// Saved, or went right: up, and steady at the top.
const saved: Sound = {
  name: "saved",
  seconds: 0.46,
  peak: 0.25,
  takes: 1,
  draw(out) {
    felts(out, 0.08, [[0, C4, 0.6], [0.07, E4, 0.7], [0.14, G4, 1]])
  },
}

// A long job finished: a short climb over a low note.
const done: Sound = {
  name: "done",
  seconds: 0.5,
  peak: 0.342,
  takes: 1,
  draw(out) {
    woods(out, 0.06, [[0, C4, 0.7], [0.07, E4, 0.7], [0.14, G4, 0.8], [0.23, C5, 1], [0.23, C4, 0.6]])
  },
}

// A step taken back: down, then back up.
const undo: Sound = {
  name: "undo",
  seconds: 0.32,
  peak: 0.284,
  takes: 1,
  draw(out) {
    bubble(out, 0, { a: A4, b: D4, bend: 0.035, length: 0.13, level: 0.6 })
    felts(out, 0.045, [[0.1, G4, 0.8]])
  },
}

// Something deleted: it sinks and lands.
const remove: Sound = {
  name: "remove",
  seconds: 0.36,
  peak: 0.257,
  takes: 1,
  draw(out) {
    bubble(out, 0, { a: A4, b: C4, bend: 0.05, length: 0.2, level: 0.6 })
    felts(out, 0.05, [[0.12, C4, 0.8]])
  },
}

// Check before going on: the same low pair, twice.
const warning: Sound = {
  name: "warning",
  seconds: 0.46,
  peak: 0.39,
  takes: 1,
  draw(out) {
    felts(out, 0.07, [[0, A3, 0.6], [0, E4, 0.7], [0.16, A3, 0.6], [0.16, E4, 0.8]])
  },
}

// It did not work: one step down.
const error: Sound = {
  name: "error",
  seconds: 0.44,
  peak: 0.346,
  takes: 1,
  draw(out) {
    felts(out, 0.06, [[0, G4, 0.8], [0.12, D4, 1]])
  },
}

const sounds = {
  success,
  miss,
  complete,
  end,
  shuffle,
  tap,
  on,
  off,
  copy,
  send,
  receive,
  notify,
  saved,
  done,
  undo,
  remove,
  warning,
  error,
}

type SoundName = keyof typeof sounds

// The samples of one take, at RATE, levelled to its peak and faded out at the
// end.
function drawSound(sound: Sound, take = 0): Samples {
  const out = new Float32Array(Math.round(sound.seconds * RATE))
  sound.draw(out, take)
  let top = 0
  for (const v of out) top = Math.max(top, Math.abs(v))
  if (top === 0) return out
  const fade = 0.08 * RATE
  for (let i = 0; i < out.length; i++) out[i] *= (sound.peak / top) * Math.min(1, (out.length - i) / fade)
  return out
}

export { sounds, makeShuffle, drawSound, brush, mallet, felt, bubble, whistle, noise, NOTES, RATE }
export type { Sound, SoundName, Samples }
