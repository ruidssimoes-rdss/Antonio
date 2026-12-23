// Where the tiles of the ribbon are. It runs off both sides of the screen and
// turns as it goes: every tile shows its face, the middle one squarest. A
// tile's place on the ribbon is u, 0 in the middle, 1 for the next one along.

type Vector = [number, number, number]
type Matrix = number[] // three columns of three

const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (x: number) => {
  const t = clamp(x, 0, 1)
  return t * t * (3 - 2 * t)
}
const degrees = Math.PI / 180

const aboutX = (t: number): Matrix => [1, 0, 0, 0, Math.cos(t), Math.sin(t), 0, -Math.sin(t), Math.cos(t)]
const aboutY = (t: number): Matrix => [Math.cos(t), 0, -Math.sin(t), 0, 1, 0, Math.sin(t), 0, Math.cos(t)]
const aboutZ = (t: number): Matrix => [Math.cos(t), Math.sin(t), 0, -Math.sin(t), Math.cos(t), 0, 0, 0, 1]
const turned = (m: Matrix, [x, y, z]: Vector): Vector => [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z]
const times = (a: Matrix, b: Matrix): Matrix => [0, 3, 6].flatMap((i) => turned(a, [b[i], b[i + 1], b[i + 2]]))

const EYE = 7 // from the middle of the ribbon to the eye, in tile sides
const TILT = 13 * degrees // the whole ribbon climbs to the right

// The place of a tile at u, held out towards the viewer by `held`, 0 to 1. A
// tile's angle to the eye never passes 90 degrees, so no back ever shows.
function band(u: number, held: number) {
  const x = 0.33 * u + 0.92 * Math.tanh(u / 1.85)
  const z = 0.34 * Math.exp((-u * u) / 6) + held * 0.13
  const open = 27 + 36.5 * (1 - Math.exp((-u * u) / (1.7 * 1.7))) - 9.2 * held
  const yaw = open * degrees - 0.42 * Math.tanh(Math.atan2(x, EYE - z) / 0.42)
  const lean = 43.7 * Math.tanh(u / 3.2) * (1 - 0.5 * held) * degrees
  return { at: [x, held * 0.03, z] as Vector, yaw, lean }
}

export { aboutX, aboutY, aboutZ, band, clamp, degrees, ease, EYE, mix, TILT, times, turned }
export type { Matrix, Vector }
