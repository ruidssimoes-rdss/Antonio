// António's theme generator. Four inputs, one theme, Day and Night:
//   accent    any hex colour; left out, the accent is António's ink
//   base      "neutral" (the default), "warm" or "cool": the greys' tint
//   contrast  "soft", "standard" (the default) or "high": how strong edges,
//             marks and muted text are
//   page      any light or dark hex colour for the page. A light one is Day's
//              page and Night takes its hue; a dark one is Night's page and
//              Day takes its hue. Cards, menus, the app frame, edges and every
//              word follow it
// With no inputs it returns António's own theme, value for value: the
// tokens below are globals.css's, and scripts/theme-parity.mjs fails the
// build when the two differ. There is no setting for how far an accent
// reaches. It always carries to Primary, the focus ring, the range, the
// selection, the current row and the marks (chart series, quiet marks), and
// never to text, surfaces, edges or the status colours. The page never
// changes the accent, only how light or deep it has to be to read.
// Every theme it returns passes the checks in checkTheme; one it cannot
// solve throws. No dependencies: the colour maths is here.

// ---- Colour maths: sRGB, OKLab and OKLCH ----------------------------------

const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)

function rgbToOklch({ r, g, b }) {
  const [lr, lg, lb] = [r, g, b].map((v) => toLinear(v / 255))
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: L, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 }
}

function oklchToLinear({ l, c, h }) {
  const A = c * Math.cos((h * Math.PI) / 180)
  const B = c * Math.sin((h * Math.PI) / 180)
  const l_ = (l + 0.3963377774 * A + 0.2158037573 * B) ** 3
  const m_ = (l - 0.1055613458 * A - 0.0638541728 * B) ** 3
  const s_ = (l - 0.0894841775 * A - 1.291485548 * B) ** 3
  return [4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_, -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_, -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_]
}

const inGamut = (linear) => linear.every((v) => v >= -0.0005 && v <= 1.0005)

// OKLCH to sRGB. A colour the screen cannot show loses chroma until it can:
// channels are never clipped, so the hue and lightness hold.
function oklchToRgb(colour) {
  let { c } = colour
  if (!inGamut(oklchToLinear({ ...colour, c }))) {
    let low = 0
    let high = c
    for (let i = 0; i < 24; i++) {
      const mid = (low + high) / 2
      if (inGamut(oklchToLinear({ ...colour, c: mid }))) low = mid
      else high = mid
    }
    c = low
  }
  const [r, g, b] = oklchToLinear({ ...colour, c }).map((v) => Math.round(Math.min(1, Math.max(0, toGamma(Math.min(1, Math.max(0, v))))) * 255))
  return { r, g, b, a: colour.a ?? 1 }
}

const hex2 = (v) => v.toString(16).padStart(2, "0")
export const toHex = ({ r, g, b }) => `#${hex2(r)}${hex2(g)}${hex2(b)}`
// A colour as the theme writes it: hex when solid, rgb with a whole percent
// when not.
export const toCss = (colour) => (colour.a === undefined || colour.a >= 0.999 ? toHex(colour) : `rgb(${colour.r} ${colour.g} ${colour.b} / ${Math.round(colour.a * 100)}%)`)

const number = (text, scale = 1) => (text.endsWith("%") ? (parseFloat(text) / 100) * scale : parseFloat(text))

// Reads a colour as written in a theme file: hex, rgb(), oklch(),
// oklch(from var(--x) l c h / a%) and var(--x, fallback). `lookup` gives a
// token's written value. Anything else reads as null: not checked, never a
// pass.
export function parseColour(value, lookup = () => undefined, depth = 0) {
  if (typeof value !== "string" || depth > 12) return null
  const text = value.trim().toLowerCase()
  let match = text.match(/^#([0-9a-f]{3,8})$/)
  if (match) {
    let digits = match[1]
    if (digits.length === 3 || digits.length === 4) digits = [...digits].map((d) => d + d).join("")
    if (digits.length !== 6 && digits.length !== 8) return null
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16))
    return { r, g, b, a: digits.length === 8 ? parseInt(digits.slice(6), 16) / 255 : 1 }
  }
  match = text.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/)
  if (match) {
    const found = lookup(match[1])
    return found !== undefined ? parseColour(found, lookup, depth + 1) : match[2] ? parseColour(match[2], lookup, depth + 1) : null
  }
  match = text.match(/^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)\s*(?:[/,]\s*([\d.]+%?))?\s*\)$/)
  if (match) {
    const [r, g, b] = match.slice(1, 4).map((v) => Math.round(number(v, 255)))
    return { r, g, b, a: match[4] === undefined ? 1 : number(match[4]) }
  }
  match = text.match(/^oklch\(\s*from\s+(var\([^)]*\)|#[0-9a-f]+)\s+l\s+c\s+h\s*(?:\/\s*([\d.]+%?))?\s*\)$/)
  if (match) {
    const from = parseColour(match[1], lookup, depth + 1)
    return from && { ...from, a: match[2] === undefined ? from.a : number(match[2]) }
  }
  // One colour a step lighter or darker by its own lightness: Primary's hover
  // and press in globals.css.
  match = text.match(/^oklch\(\s*from\s+(var\([^)]*\)|#[0-9a-f]+)\s+calc\(l \+ clamp\((-?[\d.]+), \(([\d.]+) - l\) \* 1000, (-?[\d.]+)\)\)\s+c\s+h\s*\)$/)
  if (match) {
    const from = parseColour(match[1], lookup, depth + 1)
    if (!from) return null
    const lch = rgbToOklch(from)
    const [low, turn, high] = match.slice(2).map(Number)
    return { ...oklchToRgb({ ...lch, l: lch.l + Math.min(high, Math.max(low, (turn - lch.l) * 1000)) }), a: from.a }
  }
  match = text.match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+%?)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)$/)
  if (match) return oklchToRgb({ l: number(match[1]), c: number(match[2], 0.4), h: parseFloat(match[3]), a: match[4] === undefined ? 1 : number(match[4]) })
  return null
}

const luminance = ({ r, g, b }) => 0.2126 * toLinear(r / 255) + 0.7152 * toLinear(g / 255) + 0.0722 * toLinear(b / 255)
// One colour laid over another.
export const over = (top, under) => ({ r: Math.round(top.r * top.a + under.r * (1 - top.a)), g: Math.round(top.g * top.a + under.g * (1 - top.a)), b: Math.round(top.b * top.a + under.b * (1 - top.a)), a: 1 })
// The WCAG 2 contrast ratio of a colour on a solid ground.
export function contrastRatio(foreground, background) {
  const top = luminance(foreground.a < 1 ? over(foreground, background) : foreground)
  const under = luminance(background)
  return (Math.max(top, under) + 0.05) / (Math.min(top, under) + 0.05)
}

// ---- António's theme, token by token ---------------------------------------
// Each line: Day, then Night. scripts/theme-parity.mjs holds this list to
// globals.css.

export const scale = {
  "antonio-50": "#fcfcfc", "antonio-100": "#f8f8f8", "antonio-150": "#f5f5f5", "antonio-200": "#efefef", "antonio-250": "#eaeaea",
  "antonio-300": "#e2e2e2", "antonio-350": "#d9d9d9", "antonio-400": "#cccccc", "antonio-450": "#bebebe", "antonio-500": "#adadad",
  "antonio-550": "#9b9c9c", "antonio-600": "#8e8e8e", "antonio-650": "#808080", "antonio-700": "#747575", "antonio-750": "#696969",
  "antonio-800": "#5e5e5e", "antonio-825": "#525353", "antonio-850": "#494949", "antonio-875": "#404040", "antonio-900": "#353535",
  "antonio-950": "#2b2b2b", "antonio-975": "#1f1f1f", "antonio-990": "#191919",
}

const tokens = {
  background: ["#ffffff", "#1f1f1f"],
  foreground: ["#202020", "#efefef"],
  card: ["#ffffff", "#2b2b2b"],
  "card-foreground": ["#202020", "#efefef"],
  sheet: ["#ffffff", "#2b2b2b"],
  popover: ["#ffffff", "#353535"],
  "popover-foreground": ["#202020", "#efefef"],
  primary: ["#0d0d0d", "#efefef"],
  "primary-foreground": ["#ffffff", "#111111"],
  secondary: ["rgb(0 0 0 / 6%)", "rgb(255 255 255 / 7%)"],
  "secondary-foreground": ["#202020", "#efefef"],
  muted: ["rgb(0 0 0 / 3%)", "rgb(255 255 255 / 4%)"],
  "muted-foreground": ["#646464", "#b4b4b4"],
  "quiet-foreground": ["#8e8e8e", "#808080"],
  mark: ["#202020", "#efefef"],
  accent: ["rgb(0 0 0 / 5%)", "rgb(255 255 255 / 9%)"],
  "accent-foreground": ["#202020", "#efefef"],
  destructive: ["#d13415", "#f66140"],
  "destructive-ink": ["#bc2f13", "#ff7a5c"],
  success: ["#218358", "#38a56d"],
  "success-ink": ["#1e764f", "#4cc284"],
  "warning-ink": ["#ad4200", "#fa852f"],
  "info-ink": ["oklch(0.48 0.147 250)", "oklch(0.78 0.115 250)"],
  info: ["oklch(0.54 0.147 250)", "oklch(0.704 0.115 250)"],
  warning: ["#cc4e00", "#f76b15"],
  cobalt: ["oklch(0.56 0.219 263)", "#88b0ff"],
  border: ["rgb(0 0 0 / 8%)", "rgb(255 255 255 / 9%)"],
  "raised-edge": ["var(--border)", "transparent"],
  "raised-shadow": ["0 0 #0000", "0 0 #0000"],
  "panel-edge": ["transparent", "var(--border)"],
  selection: ["oklch(from var(--cobalt) l c h / 18%)", "rgb(31 99 254 / 47%)"],
  input: ["var(--border)", "var(--border)"],
  ring: ["#202020", "#efefef"],
  "field-focus": ["#8e8e8e", "#808080"],
  halo: ["rgb(32 32 32 / 9%)", "rgb(239 239 239 / 9%)"],
  "control-edge": ["rgb(0 0 0 / 15%)", "rgb(255 255 255 / 17%)"],
  "mark-edge": ["#808080", "#808080"],
  "chart-1": ["#8e8e8e", "#e2e2e2"],
  "chart-2": ["#757575", "#cccccc"],
  "chart-3": ["#5e5e5e", "#adadad"],
  "chart-4": ["#494949", "#8e8e8e"],
  "chart-5": ["#353535", "#757575"],
  "chart-6": ["#adadad", "#5e5e5e"],
  "chart-7": ["#cccccc", "#494949"],
  "logo-1": ["var(--chart-5)", "var(--chart-1)"],
  "logo-2": ["var(--chart-3)", "var(--chart-3)"],
  "logo-3": ["var(--chart-1)", "var(--chart-4)"],
  "logo-4": ["var(--chart-6)", "var(--chart-6)"],
  "logo-5": ["var(--chart-7)", "var(--chart-7)"],
  "swatch-1": ["var(--chart-5)", "var(--chart-1)"],
  "swatch-2": ["var(--chart-3)", "var(--chart-3)"],
  "swatch-3": ["var(--chart-1)", "var(--chart-4)"],
  "swatch-4": ["var(--chart-6)", "var(--chart-6)"],
  "swatch-5": ["var(--chart-7)", "var(--chart-7)"],
  sidebar: ["var(--antonio-150)", "#1f1f1f"],
  "sidebar-hover": ["rgb(0 0 0 / 5%)", "rgb(255 255 255 / 9%)"],
  "sidebar-foreground": ["#202020", "#efefef"],
  "sidebar-primary": ["#0d0d0d", "#efefef"],
  "sidebar-primary-foreground": ["#ffffff", "#111111"],
  "sidebar-accent": ["rgb(0 0 0 / 10%)", "rgb(255 255 255 / 15%)"],
  "sidebar-accent-foreground": ["#202020", "#efefef"],
  "sidebar-border": ["var(--border)", "var(--border)"],
  "sidebar-ring": ["#202020", "#efefef"],
  selected: ["rgb(0 0 0 / 7%)", "rgb(255 255 255 / 12%)"],
  tooltip: ["#ffffff", "#353535"],
  "tooltip-foreground": ["#202020", "#efefef"],
  "tooltip-border": ["var(--border)", "var(--border)"],
  track: ["rgb(0 0 0 / 6%)", "rgb(255 255 255 / 7%)"],
  "popover-border": ["transparent", "transparent"],
  "popover-accent": ["rgb(0 0 0 / 5%)", "rgb(255 255 255 / 9%)"],
  "popover-selected": ["rgb(0 0 0 / 7%)", "rgb(255 255 255 / 12%)"],
  range: ["#0d0d0d", "#cccccc"],
  scrim: ["rgb(0 0 0 / 40%)", "rgb(5 5 5 / 60%)"],
  "on-scrim": ["#ffffff", "#ffffff"],
  "nav-glass": ["rgb(255 255 255 / 76%)", "rgb(58 55 53 / 68%)"],
  "nav-glass-hover": ["rgb(255 255 255 / 92%)", "rgb(92 88 86 / 72%)"],
  "nav-text": ["#1c1a19", "#ffffff"],
  "nav-pill": ["#1c1a19", "#f1efed"],
  "nav-ink": ["#ffffff", "#2a2624"],
  "clear-glass": ["rgb(255 255 255 / 64%)", "rgb(54 51 49 / 60%)"],
  "clear-glass-hover": ["rgb(255 255 255 / 82%)", "rgb(74 70 68 / 76%)"],
  "clear-ink": ["#1c1a19", "#f4f2f0"],
  "picture-foot": ["#231f1e", "#2d2827"],
  sunken: ["rgb(0 0 0 / 5%)", "rgb(5 5 5 / 40%)"],
  "on-sunken": ["#ffffff", "#3a3a3a"],
  "secondary-hover": ["rgb(0 0 0 / 9%)", "rgb(255 255 255 / 11%)"],
  "secondary-active": ["rgb(0 0 0 / 12%)", "rgb(255 255 255 / 13%)"],
  "primary-hover": ["oklch(from var(--primary) calc(l + clamp(-0.045, (0.3 - l) * 1000, 0.161)) c h)", "oklch(from var(--primary) calc(l + clamp(-0.097, (0.9 - l) * 1000, 0.045)) c h)"],
  "primary-active": ["oklch(from var(--primary) calc(l + clamp(-0.09, (0.3 - l) * 1000, 0.26)) c h)", "oklch(from var(--primary) calc(l + clamp(-0.168, (0.9 - l) * 1000, 0.09)) c h)"],
  disabled: ["rgb(0 0 0 / 6%)", "rgb(255 255 255 / 4%)"],
  "disabled-foreground": ["#bababa", "#6b6b6b"],
  "border-subtle": ["rgb(0 0 0 / 2%)", "rgb(255 255 255 / 4%)"],
  "destructive-subtle": ["rgb(255 32 0 / 3%)", "rgb(244 69 31 / 8%)"],
  "destructive-subtle-hover": ["rgb(245 43 0 / 9%)", "rgb(253 64 48 / 18%)"],
  "destructive-border": ["rgb(249 45 0 / 31%)", "rgb(251 71 33 / 45%)"],
  "success-subtle": ["rgb(5 250 108 / 19%)", "rgb(46 254 154 / 13%)"],
  "success-border": ["rgb(5 202 97 / 46%)", "rgb(44 253 153 / 32%)"],
  "info-subtle": ["rgb(10 127 254 / 11%)", "rgb(31 138 252 / 14%)"],
  "info-border": ["rgb(1 109 231 / 41%)", "rgb(39 141 254 / 48%)"],
  "warning-subtle": ["rgb(255 156 0 / 16%)", "rgb(250 112 12 / 16%)"],
  "warning-border": ["rgb(255 129 0 / 49%)", "rgb(255 126 18 / 38%)"],
  "cobalt-subtle": ["oklch(from var(--cobalt) l c h / 10%)", "rgb(31 100 254 / 39%)"],
  "cobalt-border": ["oklch(from var(--cobalt) l c h / 33%)", "rgb(65 125 255 / 68%)"],
  "cloth-frame": ["#ffffff", "#2b2b2b"],
  "cloth-ring": ["inset 0 0 0 1px #ededed", "inset 0 0 1.5px rgb(255 255 255 / 8%)"],
  "cloth-ring-hover": ["inset 0 0 0 1px #dcdcdc", "inset 0 0 0 1px rgb(255 255 255 / 12%)"],
  "cloth-dash": ["rgb(0 0 0 / 9%)", "rgb(255 255 255 / 10%)"],
  "cloth-inset": ["inset 0 1px 0 rgb(255 255 255 / 88%), inset 0 -1px 0 rgb(0 0 0 / 5%)", "inset 0 1px 0 rgb(255 255 255 / 6%), inset 0 -1px 0 rgb(0 0 0 / 44%)"],
  "cloth-well-top": ["#ffffff", "#343434"],
  "cloth-well-bottom": ["#ececec", "#242424"],
  "cloth-grain-opacity": ["0.09", "0.11"],
  "cloth-grain-blend": ["multiply", "screen"],
  "cloth-sheet": ["#ffffff", "#303030"],
  "cloth-sheet-ring": ["0 0 0 1px rgb(0 0 0 / 6%), 0 4px 12px -6px rgb(0 0 0 / 8%)", "0 0 0 1px rgb(255 255 255 / 7%)"],
}

// Tokens the generator leaves as globals.css has them: shadows, the bubble
// tints, which read Primary themselves, the cloth's grain settings, the
// sky, and the printed ticket, which is the same paper under any brand.
export const leftAlone = ["panel-shadow", "paper-shadow", "thumb-shadow", "nav-shadow", "clear-shadow", "float-corner", "bubble-tint", "bubble-tint-hover", "cloth-ring", "cloth-ring-hover", "cloth-inset", "cloth-sheet-ring", "cloth-grain-opacity", "cloth-grain-blend", "sky", "sky-foreground", "ticket", "on-ticket"]

// What never takes the base's tint: white that has to stay white, and the
// shades that sit over pictures.
const untinted = new Set(["on-scrim", "nav-glass", "nav-glass-hover", "nav-text", "nav-pill", "nav-ink", "clear-glass", "clear-glass-hover", "clear-ink", "picture-foot", "scrim", "primary", "primary-foreground", "primary-hover", "primary-active", "sidebar-primary", "sidebar-primary-foreground", "range", "ring", "sidebar-ring"])
// Hairlines: what contrast makes stronger or softer.
const edges = ["border", "input", "sidebar-border", "tooltip-border", "popover-border", "panel-edge", "border-subtle", "control-edge", "track"]

export const defaults = () => ({
  day: Object.fromEntries(Object.entries(tokens).map(([name, pair]) => [name, pair[0]])),
  night: Object.fromEntries(Object.entries(tokens).map(([name, pair]) => [name, pair[1]])),
})

export const bases = { neutral: null, warm: 75, cool: 255 }
export const contrasts = ["soft", "standard", "high"]

// A token's colour in one side of a theme, var() and all.
function reader(side) {
  const lookup = (name) => side[name.slice(2)] ?? scale[name.slice(2)]
  return (name) => parseColour(side[name], lookup)
}

const isGrey = ({ r, g, b }) => Math.max(r, g, b) - Math.min(r, g, b) <= 1

// The base's tint at a lightness: a whisper on the lightest steps, most in
// the middle, less again in the darkest.
const tintChroma = (l) => (l >= 0.95 ? 0.004 : l >= 0.5 ? 0.012 - ((l - 0.5) / 0.45) * 0.008 : 0.008 + (l / 0.5) * 0.004)

function tint(colour, hue) {
  if (colour.a < 1) {
    // A hairline or fill of black or white: the same weight, in the base's hue.
    const dark = colour.r + colour.g + colour.b < 384
    return { ...oklchToRgb(dark ? { l: 0.2, c: 0.03, h: hue } : { l: 0.97, c: 0.015, h: hue }), a: colour.a }
  }
  if (colour.r === 255 && colour.g === 255 && colour.b === 255) return colour
  const { l } = rgbToOklch(colour)
  return oklchToRgb({ l, c: tintChroma(l), h: hue })
}

// The lightness nearest `start` at which the accent passes: 4.5:1 on each
// ground, since it colours text too (calendars, outline badges), and 4.5:1
// under the better of the two inks.
function solveAccent({ hue, chroma, start, grounds, min = 0, max = 1, inks }) {
  for (let d = 0; d <= 1; d += 0.004) {
    for (const l of d === 0 ? [start] : [start + d, start - d]) {
      if (l < min || l > max) continue
      const colour = oklchToRgb({ l, c: chroma, h: hue })
      if (!grounds.every((ground) => contrastRatio(colour, ground) >= 4.5)) continue
      const ink = inks.map((value) => ({ value, ratio: contrastRatio(value, colour) })).sort((a, b) => b.ratio - a.ratio)[0]
      if (ink.ratio >= 4.5) return { colour, ink: ink.value, l }
    }
  }
  return null
}

// A mark in the accent's hue at a set lightness, moved the least it takes to
// reach 3:1 on the ground.
function solveMark({ hue, chroma, start, ground, towards }) {
  for (let d = 0; d <= 0.6; d += 0.004) {
    const colour = oklchToRgb({ l: start + d * towards, c: chroma, h: hue })
    if (contrastRatio(colour, ground) >= 3) return colour
  }
  return null
}

const alpha = (colour, a) => ({ ...colour, a })
const white = { r: 255, g: 255, b: 255, a: 1 }

function applyBase(side, hue) {
  const read = reader({ ...side })
  for (const name of Object.keys(side)) {
    if (untinted.has(name) || side[name].startsWith("var(")) continue
    const colour = read(name)
    if (colour && colour.a > 0 && isGrey(colour)) side[name] = toCss(tint(colour, hue))
  }
}

function applyContrast(side, level, night) {
  const read = reader({ ...side })
  const ground = read("background")
  const scaleBy = level === "high" ? 1.7 : 0.7
  for (const name of edges) {
    const colour = read(name)
    if (colour && colour.a > 0 && colour.a < 1) side[name] = toCss(alpha(colour, Math.max(0.01, Math.min(0.6, colour.a * scaleBy))))
  }
  // Towards the text colour: darker in Day, lighter in Night.
  const towards = night ? 1 : -1
  const move = (name, by, floor) => {
    const colour = read(name)
    const lch = rgbToOklch(colour)
    let moved = oklchToRgb({ ...lch, l: lch.l + by * towards })
    if (floor && contrastRatio(moved, ground) < floor) moved = colour
    side[name] = toCss(moved)
  }
  if (level === "high") {
    move("muted-foreground", 0.07)
    move("quiet-foreground", 0.07)
    move("mark-edge", 0.07)
    move("field-focus", 0.07)
  } else {
    // Soft never drops a mark under 3:1; text stays where it is.
    move("quiet-foreground", -0.03, 3)
    move("mark-edge", -0.03, 3)
  }
}

function applyAccent(day, night, accent, paged) {
  const given = rgbToOklch(accent)
  const inks = [white, parseColour(tokens["primary-foreground"][1])]
  const sides = [
    { side: day, night: false, start: given.l, chroma: given.c, max: 1 },
    // Night: the same hue, a step lighter and a little calmer, and never
    // lighter than António's own Night Primary.
    { side: night, night: true, start: Math.min(0.82, Math.max(0.62, given.l + 0.1)), chroma: given.c * 0.9, max: rgbToOklch(parseColour(tokens.primary[1])).l },
  ]
  const solved = []
  for (const { side, start, chroma, max, night: isNight } of sides) {
    const read = reader({ ...side })
    const ground = read("background")
    const answer = solveAccent({ hue: given.h, chroma, start, max, grounds: [ground, read("card"), read("sheet"), ...(paged ? [read("sidebar"), read("popover")] : [])], inks })
    if (!answer) throw new Error(`No ${isNight ? "Night" : "Day"} Primary passes for this accent`)
    solved.push({ ...answer, side, read, ground, isNight })
  }
  const deep = solved[0].colour
  for (const { colour, ink, l, side, read, ground, isNight } of solved) {
    const lch = { l, c: rgbToOklch(colour).c, h: given.h }
    const primary = toCss(colour)
    // Hover and press move away from the ink, so the words only get clearer.
    const away = ink === white ? (l > 0.3 ? -1 : 1) : 1
    for (const name of ["primary", "sidebar-primary", "ring", "sidebar-ring", "range", "cobalt", "mark"]) side[name] = primary
    for (const name of ["primary-foreground", "sidebar-primary-foreground"]) side[name] = toCss(ink)
    side["primary-hover"] = toCss(oklchToRgb({ ...lch, l: l + 0.045 * away }))
    side["primary-active"] = toCss(oklchToRgb({ ...lch, l: l + 0.09 * away }))
    // Tints. Night lays the deeper Day colour over the dark page, as
    // António's own Night tints do.
    side.selection = toCss(alpha(isNight ? deep : colour, isNight ? 0.45 : 0.18))
    side["cobalt-subtle"] = toCss(alpha(isNight ? deep : colour, isNight ? 0.37 : 0.1))
    side["cobalt-border"] = toCss(alpha(colour, isNight ? 0.65 : 0.33))
    // The current row: the accent as a wash, text on it still 4.5:1.
    let wash = isNight ? 0.2 : 0.12
    while (wash > 0.04 && contrastRatio(read("foreground"), over(alpha(colour, wash), ground)) < 4.5) wash -= 0.01
    for (const name of ["selected", "sidebar-accent", "popover-selected"]) side[name] = toCss(alpha(colour, wash))
    // Marks: the accent's hue at the grey marks' lightness, calmer than Primary.
    const quiet = rgbToOklch(read("quiet-foreground"))
    const mark = solveMark({ hue: given.h, chroma: Math.min(given.c * 0.55, 0.08), start: quiet.l, ground, towards: isNight ? 1 : -1 })
    if (!mark) throw new Error("No mark colour passes for this accent")
    side["quiet-foreground"] = toCss(mark)
    // Chart series keep their steps of lightness and take the hue. The mark
    // and the swatches, which read the series, are pinned to their greys.
    for (const name of Object.keys(side)) {
      if (/^(logo|swatch)-/.test(name)) side[name] = toCss(read(name))
    }
    for (let i = 1; i <= 7; i++) {
      const step = rgbToOklch(read(`chart-${i}`))
      side[`chart-${i}`] = toCss(oklchToRgb({ l: step.l, c: Math.min(given.c * 0.75, 0.12), h: given.h }))
    }
  }
}

// ---- The page ---------------------------------------------------------------

// Every surface follows the page by the steps António's own have. By Day they
// are all the page, and the app frame a step deeper; by Night each is lifted
// off the page by its own step, which is what shows a card there.
const daySurfaces = { background: 0, card: 0, sheet: 0, popover: 0, tooltip: 0, "cloth-frame": 0, "cloth-sheet": 0, "cloth-well-top": 0, sidebar: -0.029, "cloth-well-bottom": -0.055 }
const nightSurfaces = ["background", "card", "sheet", "popover", "tooltip", "sidebar", "cloth-frame", "cloth-sheet", "cloth-well-top", "cloth-well-bottom", "on-sunken"]

function applyPage(day, night, page) {
  const given = rgbToOklch(page)
  const light = contrastRatio(parseColour(tokens.foreground[0]), page) >= 8
  if (!light && given.l > 0.4) throw new Error("the page colour is neither light enough for Day nor dark enough for Night: use a lighter or a darker one, and keep this one as the accent")
  if (given.l < 0.14) throw new Error("the page colour is too close to black to lift a card off it: use a lighter one")
  const dayPage = light ? given : { l: 0.965, c: Math.min(given.c, 0.02), h: given.h }
  const nightPage = light ? { l: rgbToOklch(parseColour(tokens.background[1])).l, c: Math.min(given.c * 0.5, 0.03), h: given.h } : given
  for (const [name, step] of Object.entries(daySurfaces)) day[name] = step === 0 && light ? toHex(page) : toCss(oklchToRgb({ ...dayPage, l: dayPage.l + step }))
  const own = rgbToOklch(parseColour(tokens.background[1])).l
  for (const name of nightSurfaces) {
    const step = rgbToOklch(parseColour(tokens[name][1])).l - own
    night[name] = step === 0 && !light ? toHex(page) : toCss(oklchToRgb({ ...nightPage, l: nightPage.l + step }))
  }
}

// Words and marks, moved the least it takes to read on everything the page
// gives them to stand on: each surface, bare and under each fill.
const surfaces = ["background", "card", "sheet", "popover", "sidebar"]
const washes = ["muted", "secondary", "secondary-hover", "selected", "sidebar-accent", "popover-selected"]
const hues = ["destructive", "success", "warning", "info"]

function solveWords(side, isNight) {
  // António's own theme sets the bar: 4.5:1, or what the same pair has there
  // where a word on a strong tint has less, so its own page changes nothing.
  const read = reader(side)
  const own = reader(defaults()[isNight ? "night" : "day"])
  const bare = (from) => surfaces.map(from)
  const solve = (name, min, grounds) => {
    const start = read(name)
    const lch = rgbToOklch(start)
    const bars = grounds(own, own(name)).map((ground) => Math.min(min, contrastRatio(own(name), ground)))
    for (let d = 0; d <= 0.7; d += 0.004) {
      const colour = d === 0 ? start : oklchToRgb({ ...lch, l: Math.max(0, Math.min(isNight ? 0.95 : 1, lch.l + d * (isNight ? 1 : -1))) })
      if (!grounds(read, colour).every((ground, i) => contrastRatio(colour, ground) >= bars[i])) continue
      if (d > 0) side[name] = toCss(colour)
      return
    }
    throw new Error(`no ${isNight ? "Night" : "Day"} ${name} reads on this page colour`)
  }
  const on = (from, tints) => bare(from).flatMap((ground) => [ground, ...tints.map((tint) => over(tint, ground))])
  solve("muted-foreground", 4.5, (from) => on(from, washes.map(from)))
  for (const hue of hues) {
    solve(hue, 4.5, (from, colour) => on(from, [alpha(colour, 0.1)]))
    const [soft, strong] = isNight ? [0.2, 0.3] : [0.1, 0.2]
    solve(`${hue}-ink`, 4.5, (from) => on(from, [from(`${hue}-subtle`), ...(hue === "destructive" ? [from("destructive-subtle-hover")] : []), alpha(from(hue), soft), alpha(from(hue), strong)]))
  }
  solve("cobalt", 4.5, (from, colour) => on(from, [isNight ? from("cobalt-subtle") : alpha(colour, 0.1)]))
  solve("quiet-foreground", 3, (from) => on(from, ["muted", "secondary"].map(from)))
  for (const name of ["mark-edge", "field-focus"]) solve(name, 3, bare)
  // Quiet on purpose: as far from the page as on António's own.
  for (const name of ["disabled-foreground", ...[1, 2, 3, 4, 5, 6, 7].map((i) => `chart-${i}`)]) solve(name, 3, (from) => [from("background")])
}

// ---- The checks -------------------------------------------------------------

// Every pair a theme has to pass, Day and Night. `day` and `night` map token
// names (no dashes in front) to values as written. A value that cannot be
// read gives a check with ratio null and ok false: not checked.
export function checkTheme({ day, night }) {
  const out = []
  const ceiling = rgbToOklch(parseColour(tokens.primary[1])).l
  for (const [label, side] of [["Day", day], ["Night", night]]) {
    const read = reader(side)
    const pair = (name, top, under, min, layer) => {
      const [a, b] = [read(top), read(under)]
      const base = layer ? read(layer) : null
      const ground = a && b && (b.a < 1 ? (base ? over(b, base) : null) : b)
      const ratio = ground ? contrastRatio(a, ground) : null
      out.push({ side: label, name, pair: `--${top} on --${under}`, ratio: ratio === null ? null : Math.round(ratio * 100) / 100, min, ok: ratio !== null && ratio >= min })
    }
    pair("Primary's words", "primary-foreground", "primary", 4.5)
    pair("Primary on the page", "primary", "background", 4.5)
    pair("Primary on a card", "primary", "card", 4.5)
    pair("Primary on the app panel", "primary", "sheet", 4.5)
    pair("Focus ring", "ring", "background", 3)
    pair("Text", "foreground", "background", 4.5)
    pair("Muted text", "muted-foreground", "background", 4.5)
    pair("Muted text on a card", "muted-foreground", "card", 4.5)
    pair("Text on the current row", "foreground", "selected", 4.5, "background")
    pair("Marks", "quiet-foreground", "background", 3)
    pair("Primary's words on hover", "primary-foreground", "primary-hover", 4.5)
    pair("Muted text on the app frame", "muted-foreground", "sidebar", 4.5)
    pair("Muted text in a menu", "muted-foreground", "popover", 4.5)
    pair("Red text", "destructive", "background", 4.5)
    for (const hue of hues) pair(`${hue[0].toUpperCase()}${hue.slice(1)} words on their tint`, `${hue}-ink`, `${hue}-subtle`, 4.5, "card")
    if (label === "Night") {
      // By Night a card has no edge: the step up from the page is all that shows it.
      const [page, card, edge] = [read("background"), read("card"), read("raised-edge")]
      const step = page && card ? Math.round(Math.abs(rgbToOklch(card).l - rgbToOklch(page).l) * 1000) / 1000 : null
      out.push({ side: label, name: "Cards off the page", pair: "the step from --background to --card", ratio: step, min: 0.03, ok: Boolean(edge && edge.a > 0) || (step !== null && step >= 0.03) })
      const primary = read("primary")
      const l = primary ? Math.round(rgbToOklch(primary).l * 1000) / 1000 : null
      out.push({ side: label, name: "Night ceiling", pair: "--primary no lighter than António's Night Primary", ratio: l, min: Math.round(ceiling * 1000) / 1000, ok: l !== null && l <= ceiling + 0.001 })
    }
  }
  return out
}

// A page colour set by hand that the app frame does not follow: App Shell
// stands on --sheet and --sidebar, so the page alone changes nothing there.
export function strayPage({ day, night }, own = defaults()) {
  return [["Day", day, own.day], ["Night", night, own.night]].flatMap(([label, side, from]) => {
    const [now, was] = [reader(side), reader(from)]
    const moved = (name) => Boolean(now(name)) && toCss(now(name)) !== toCss(was(name))
    return moved("background") && !moved("sheet") && !moved("sidebar") ? [label] : []
  })
}

// ---- The generator ----------------------------------------------------------

export function generateTheme({ accent, base = "neutral", contrast = "standard", page } = {}) {
  if (!(base in bases)) throw new Error(`base is one of ${Object.keys(bases).join(", ")}`)
  if (!contrasts.includes(contrast)) throw new Error(`contrast is one of ${contrasts.join(", ")}`)
  const colour = accent === undefined || accent === null ? null : parseColour(accent)
  if (accent && (!colour || colour.a < 1 || !/^#/.test(accent.trim()))) throw new Error("accent is a hex colour, like #2f6af5")
  const ground = page === undefined || page === null ? null : parseColour(page)
  if (page && (!ground || ground.a < 1 || !/^#/.test(page.trim()))) throw new Error("page is a hex colour, like #f7f1e6")
  const { day, night } = defaults()
  const greys = { ...scale }
  // The greys take the page's own hue, unless a base is asked for.
  const hue = bases[base] ?? (ground && rgbToOklch(ground).c >= 0.004 ? rgbToOklch(ground).h : null)
  if (hue !== null) {
    for (const name of Object.keys(greys)) greys[name] = toCss(tint(parseColour(greys[name]), hue))
    // The Day frame reads the scale; carry its tinted step.
    day.sidebar = greys["antonio-150"]
    applyBase(day, hue)
    applyBase(night, hue)
  }
  if (ground) applyPage(day, night, ground)
  if (contrast !== "standard") {
    applyContrast(day, contrast, false)
    applyContrast(night, contrast, true)
  }
  // An accent with no colour in it is António's ink: nothing to carry.
  const coloured = colour && rgbToOklch(colour).c >= 0.02
  if (coloured) applyAccent(day, night, colour, Boolean(ground))
  if (ground) {
    solveWords(day, false)
    solveWords(night, true)
  }
  const checks = checkTheme({ day, night })
  const failed = checks.find((check) => !check.ok)
  if (failed) throw new Error(`${failed.side}: ${failed.name} (${failed.pair}) is ${failed.ratio}, under ${failed.min}`)
  return { day, night, scale: greys, checks, inputs: { accent: coloured ? toHex(colour) : null, base, contrast, page: ground ? toHex(ground) : null } }
}

// Only what differs from António's own theme, per side.
export function changed(theme) {
  const own = defaults()
  const pick = (side, from) => Object.fromEntries(Object.entries(side).filter(([name, value]) => value !== from[name]))
  return { day: pick(theme.day, own.day), night: pick(theme.night, own.night), scale: pick(theme.scale, scale) }
}

// The theme as a brand.css: imported after antonio.css, it holds only the
// tokens that differ. Its first line holds the inputs, so it can be made again.
export function brandCss(theme) {
  const { day, scale: greys } = changed(theme)
  // :root is as strong as .dark and this file comes last, so whatever Day
  // changes is written for Night too, even where Night keeps António's value.
  const night = Object.fromEntries(Object.entries(theme.night).filter(([name, value]) => name in day || value !== defaults().night[name]))
  const { accent, base, contrast, page } = theme.inputs
  const lines = (object) => Object.entries(object).map(([name, value]) => `  --${name}: ${value};`).join("\n")
  const again = ["antonio-ui add brand", accent && `--accent "${accent}"`, base !== "neutral" && `--base ${base}`, contrast !== "standard" && `--contrast ${contrast}`, page && `--page "${page}"`].filter(Boolean).join(" ")
  return `/* Made by: ${again}
   António worked these values out from the inputs above, Day and Night, and
   every pair passes its contrast check. Run the line again to change them;
   antonio-ui check reads this file whenever it runs. */

:root,
.light {
${[lines(greys), lines(day)].filter(Boolean).join("\n")}
}

.dark {
${lines(night)}
}
`
}

// A brand.css (or any CSS over the theme) read back into the two sides, over
// António's own values or the app's antonio.css.
export function readTheme(css, under = defaults()) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "")
  const day = { ...scale, ...under.day }
  const night = { ...scale, ...under.night }
  const blocks = [...text.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((block) => ({
    selectors: block[1].split(",").map((s) => s.trim()),
    found: Object.fromEntries([...block[2].matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()])),
  }))
  // In source order, as the browser reads it: :root is as strong as .dark,
  // so what a later :root sets holds in Night too until a .dark says otherwise.
  for (const { selectors, found } of blocks) {
    const root = selectors.includes(":root")
    if (root || selectors.includes(".light")) Object.assign(day, found)
    if (root || selectors.includes(".dark")) Object.assign(night, found)
  }
  return { day, night }
}
