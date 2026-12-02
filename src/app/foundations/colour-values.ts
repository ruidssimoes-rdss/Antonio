import { theme } from "./theme"

// The Colour page's numbers, worked out at build time from globals.css: each
// role's Day and Night value as written in hex (oklch converted, var()
// followed), and WCAG contrast for a pair of roles, a tint flattened over the
// page first.

type Mode = "day" | "night"

type Rgba = { r: number; g: number; b: number; a: number }

const clamp = (value: number) => Math.min(1, Math.max(0, value))

// OKLCH to 8 bit sRGB, clipped to the sRGB gamut as the browser paints it.
function fromOklch(l: number, c: number, h: number): Rgba {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const linear = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ]
  const [r, g, bl] = linear.map((x) => {
    const v = clamp(x)
    return Math.round((v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055) * 255)
  })
  return { r, g, b: bl, a: 1 }
}

// A token's value with var() followed, through the mode's table and the scale.
function resolved(token: string, mode: Mode, depth = 0): string | undefined {
  const { day, night, scale } = theme()
  const table = mode === "day" ? day : night
  const value = table[token] ?? day[token] ?? (token.startsWith("antonio-") ? scale.find(({ step }) => `antonio-${step}` === token)?.hex : undefined)
  const link = value && /^var\(--([\w-]+)\)$/.exec(value)
  return link && depth < 8 ? resolved(link[1], mode, depth + 1) : value
}

function parse(value: string | undefined): Rgba | undefined {
  if (!value) return undefined
  const hex = /^#([0-9a-f]{6})$/i.exec(value)
  if (hex) {
    const n = parseInt(hex[1], 16)
    return { r: n >> 16, g: (n >> 8) & 255, b: n & 255, a: 1 }
  }
  const rgb = /^rgba?[(](\d+)[ ,]+(\d+)[ ,]+(\d+)(?:\s*[/,]\s*([\d.]+)(%?))?\)$/.exec(value)
  if (rgb) {
    const alpha = rgb[4] === undefined ? 1 : Number(rgb[4]) / (rgb[5] ? 100 : 1)
    return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]), a: alpha }
  }
  const oklch = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(value)
  if (oklch) return fromOklch(Number(oklch[1]), Number(oklch[2]), Number(oklch[3]))
  return undefined
}

const hexOf = ({ r, g, b }: Rgba) => `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`

// What the page shows for a role in a mode: the hex, or the value as written
// when it is see through (it carries an alpha).
function shownValue(token: string, mode: Mode) {
  const value = resolved(token, mode)
  const colour = parse(value)
  if (!colour) return value ?? ""
  return colour.a < 1 ? (value ?? "") : hexOf(colour)
}

// The scale step a role sits on in a mode, if it sits on one.
function stepOfRole(token: string, mode: Mode) {
  const colour = parse(resolved(token, mode))
  if (!colour || colour.a < 1) return undefined
  const hex = hexOf(colour)
  return theme().scale.find((step) => step.hex === hex)?.step
}

// Paint over: the top colour at its alpha (times share) on an opaque one.
function over(top: Rgba, under: Rgba, share = 1): Rgba {
  const a = top.a * share
  const mix = (x: number, y: number) => Math.round(x * a + y * (1 - a))
  return { r: mix(top.r, under.r), g: mix(top.g, under.g), b: mix(top.b, under.b), a: 1 }
}

function luminance({ r, g, b }: Rgba) {
  const channel = (value: number) => {
    const c = value / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

// WCAG contrast of a role on another, the surface laid on the page first
// (at share, for a tint such as the status badges' 10 percent).
function contrast(text: string, on: string, mode: Mode, share = 1) {
  const page = parse(resolved("background", mode))
  const fill = parse(resolved(on, mode))
  const ink = parse(resolved(text, mode))
  if (!page || !fill || !ink) return NaN
  const surface = over(fill, page, share)
  const front = over(ink, surface)
  const [light, dark] = [luminance(front), luminance(surface)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

// The lightest role value in a mode, by luminance, and the step it sits on.
function lightest(tokens: string[], mode: Mode) {
  let best: { token: string; hex: string; y: number } | undefined
  for (const token of tokens) {
    const colour = parse(resolved(token, mode))
    if (!colour || colour.a < 1) continue
    const y = luminance(colour)
    if (!best || y > best.y) best = { token, hex: hexOf(colour), y }
  }
  return best && { hex: best.hex, step: theme().scale.find(({ hex }) => hex === best.hex)?.step }
}

export { contrast, lightest, resolved, shownValue, stepOfRole }
export type { Mode }
